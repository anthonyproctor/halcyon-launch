#!/usr/bin/env python3
"""Hard spending guard for Gemini TTS renders (docs/BUDGET.md).

Gemini AI Studio has two meters that each stop a render mid-run when they run out:
  1. the monthly spend cap (https://aistudio.google.com/spend), which counts GROSS (about 2x what the batch discount bills), and
  2. the prepaid credit balance (https://aistudio.google.com/projects, "Tier N · Prepay" row), which is NET dollars.

  status                      read both meters live and cache the reading to ~/.cache/halcyon-gemini-tts/budget.json
  estimate <course> <chs>     net and gross cost of rendering those chapters (both editions), from usage.log history
  check <course> <chs>        status + estimate; exit 0 only if both meters have room for the job
                              exit 3 = a meter is short (says which, by how much, and the top-up or cap raise to finish)
                              exit 4 = a meter couldn't be read, or there is no cost history: that is a stop, never a pass
  <chs> is a chapter list like 10, 10,12 or 3-5.

The meters are read from the owner's logged-in Chrome through the CDP broker only (never a direct Chrome connection): each page opens
in a background tab, the text is read once the numbers render, and the tab is closed in a finally block. Nothing on those pages is
clicked and no setting is changed. Live readings and page text are written only under ~/.cache, never into this repo.

GEMINI_BUDGET_SKIP=1 skips `check` with a loud warning, for emergencies only.
"""
import base64, json, os, re, socket, statistics, sys, time
from datetime import datetime, timedelta

BROKER = os.environ.get("GEMINI_BUDGET_BROKER", "ws://127.0.0.1:9333/b")
SPEND_URL = "https://aistudio.google.com/spend"
PROJECTS_URL = "https://aistudio.google.com/projects"
CACHE_DIR = os.path.expanduser(os.environ.get("GEMINI_BUDGET_CACHE", "~/.cache/halcyon-gemini-tts"))
BUDGET_JSON = os.path.join(CACHE_DIR, "budget.json")
USAGE_LOG = os.path.join(CACHE_DIR, "usage.log")
MARGIN = 1.3            # estimate adds this once; check wants each meter to cover the (already margined) estimate
RECENT_DAYS = 60        # window for the fallback median and the gross/net ratio
DEFAULT_GROSS_RATIO = 2.0
PAGE_WAIT_S = 30
OK, SHORT, UNREADABLE = 0, 3, 4


class Unreadable(Exception):
    """A meter or the cost history couldn't be read. Callers must treat this as a stop."""


# ---------- page parsing (pure, unit tested on tests/fixtures/gemini_budget) ----------

MONEY = r"\$\s?([0-9][0-9,]*(?:\.[0-9]+)?)"


def _money(s):
    return float(s.replace(",", ""))


def parse_spend(text):
    """Spend page text -> {"cap_used", "cap_limit", "cap_headroom"} (gross dollars). Raises Unreadable."""
    i = (text or "").find("Monthly spend cap")
    if i < 0:
        raise Unreadable("spend page: no 'Monthly spend cap' section (not loaded, logged out, or the page changed)")
    m = re.search(MONEY + r"\s*/\s*" + MONEY, text[i:i + 600])
    if not m:
        raise Unreadable("spend page: found 'Monthly spend cap' but not the '$used / $cap' figures (no cap set, or the page changed)")
    used, cap = _money(m.group(1)), _money(m.group(2))
    if cap <= 0:
        raise Unreadable(f"spend page: cap reads ${cap:.2f}, which can't be right")
    return {"cap_used": used, "cap_limit": cap, "cap_headroom": round(cap - used, 2)}


def parse_projects(text):
    """Projects page text -> {"prepaid": net dollars, "credits_text": "..."} for the Prepay billing row(s). Raises Unreadable.
    "No credits" reads as $0. With several Prepay rows the smallest balance wins."""
    text = text or ""
    if "USAGE & BILLING" not in text and "Billing Tier" not in text:
        raise Unreadable("projects page: no billing table (not loaded, logged out, or the page changed)")
    starts = [m.end() for m in re.finditer(r"Tier\s*\d+\s*[·•\-]\s*Prepay", text)]
    if not starts:
        if re.search(r"Tier\s*\d+", text):
            raise Unreadable("projects page: billing tier isn't Prepay, so there is no prepaid meter this guard knows how to read")
        raise Unreadable("projects page: no 'Tier N · Prepay' billing cell found")
    found = []
    for s in starts:
        cell = text[s:s + 300]
        end = re.search(r"content_copy|\n\s*Tier\s*\d+|\nGeneral\n", cell)  # stop at the end of this table row
        cell = cell[:end.start()] if end else cell
        nc, m = cell.find("No credits"), re.search(MONEY, cell)
        if nc >= 0 and (not m or nc < m.start()):
            found.append((0.0, "No credits"))
        elif m:
            found.append((_money(m.group(1)), m.group(0)))
        elif "Action needed" in cell:  # seen 2026-12-19 after a credit purchase: no balance shown at all
            found.append((None, "Action needed"))
    if not found:
        raise Unreadable("projects page: Prepay row found but its credits cell shows neither 'No credits' nor a $ balance")
    if any(b is None for b, _ in found):
        return {"prepaid": None, "credits_text": "Action needed"}
    bal, raw = min(found)
    return {"prepaid": bal, "credits_text": raw}


# ---------- CDP over the broker (stdlib websocket; uses websocket-client when it's installed) ----------

class _MiniWS:
    """Just enough of RFC 6455 for CDP JSON text frames. No Origin header, like websocket-client's suppress_origin."""

    def __init__(self, url, timeout=60):
        m = re.match(r"ws://([^/:]+):(\d+)(/.*)?$", url)
        if not m:
            raise Unreadable(f"broker url {url!r} isn't ws://host:port/path")
        host, port, path = m.group(1), int(m.group(2)), m.group(3) or "/"
        self.s = socket.create_connection((host, port), timeout=timeout)
        key = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall((f"GET {path} HTTP/1.1\r\nHost: {host}:{port}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
                        f"Sec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n\r\n").encode())
        head = b""
        while b"\r\n\r\n" not in head:
            chunk = self.s.recv(4096)
            if not chunk:
                raise ConnectionError("broker closed during handshake")
            head += chunk
        head, self.buf = head.split(b"\r\n\r\n", 1)
        if b" 101 " not in head.split(b"\r\n", 1)[0]:
            raise ConnectionError("broker refused the websocket: " + head.split(b"\r\n", 1)[0].decode(errors="replace"))

    def _read(self, n):
        while len(self.buf) < n:
            chunk = self.s.recv(65536)
            if not chunk:
                raise ConnectionError("broker closed the connection")
            self.buf += chunk
        out, self.buf = self.buf[:n], self.buf[n:]
        return out

    def _frame(self, op, data):
        n = len(data); hdr = bytes([0x80 | op])
        hdr += bytes([0x80 | n]) if n < 126 else (bytes([0x80 | 126]) + n.to_bytes(2, "big") if n < 65536 else bytes([0x80 | 127]) + n.to_bytes(8, "big"))
        mask = os.urandom(4)
        self.s.sendall(hdr + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

    def send(self, text):
        self._frame(0x1, text.encode())

    def recv(self):
        msg = b""
        while True:
            b0, b1 = self._read(2)
            op, n = b0 & 0x0F, b1 & 0x7F
            if n == 126: n = int.from_bytes(self._read(2), "big")
            elif n == 127: n = int.from_bytes(self._read(8), "big")
            mask = self._read(4) if b1 & 0x80 else None
            data = self._read(n)
            if mask: data = bytes(b ^ mask[i % 4] for i, b in enumerate(data))
            if op == 0x8: raise ConnectionError("broker closed the websocket")
            if op == 0x9: self._frame(0xA, data); continue
            if op == 0xA: continue
            msg += data
            if b0 & 0x80: return msg.decode()

    def close(self):
        try: self._frame(0x8, b"")
        except OSError: pass
        self.s.close()


def _connect(url):
    try:
        import websocket  # websocket-client, when the venv has it
        return websocket.create_connection(url, suppress_origin=True, timeout=60)
    except ImportError:
        return _MiniWS(url)


def fetch_pages(pages, broker=BROKER, wait_s=PAGE_WAIT_S):
    """pages: {url: parse_fn}. Opens each url in a background tab through the broker, polls innerText until parse_fn succeeds
    or wait_s runs out, and ALWAYS closes the tab. Returns {url: text}; a page that never parses returns its last text."""
    try:
        ws = _connect(broker)
    except Exception as e:
        raise Unreadable(f"CDP broker at {broker} not reachable ({type(e).__name__}: {e}). Is Chrome up with the broker running?")
    n = [0]

    def call(method, params=None, sid=None):
        n[0] += 1; msg = {"id": n[0], "method": method, "params": params or {}}
        if sid: msg["sessionId"] = sid
        ws.send(json.dumps(msg))
        while True:
            r = json.loads(ws.recv())
            if r.get("id") == n[0]:
                if "error" in r: raise Unreadable(f"CDP {method} failed: {r['error']}")
                return r.get("result", {})

    out = {}
    try:
        for url, parse in pages.items():
            tid = None
            try:
                tid = call("Target.createTarget", {"url": url, "background": True})["targetId"]
                sid = call("Target.attachToTarget", {"targetId": tid, "flatten": True})["sessionId"]
                text, t0 = "", time.time()
                while time.time() - t0 < wait_s:
                    time.sleep(1.5)
                    v = call("Runtime.evaluate", {"expression": "document.body ? document.body.innerText : ''", "returnByValue": True}, sid)
                    text = (v.get("result") or {}).get("value") or ""
                    try:
                        parse(text); break
                    except Unreadable:
                        continue
                out[url] = text
            finally:
                if tid:
                    try: call("Target.closeTarget", {"targetId": tid})
                    except Exception as e: print(f"warning: couldn't close the {url} tab ({e})", file=sys.stderr)
    finally:
        try: ws.close()
        except Exception: pass
    return out


def _keep_unreadable(url, text):
    """Save the page text that failed to parse, under ~/.cache only, so a changed page can be fixed."""
    try:
        os.makedirs(CACHE_DIR, exist_ok=True)
        p = os.path.join(CACHE_DIR, "budget-unreadable-" + url.rstrip("/").rsplit("/", 1)[-1] + ".txt")
        with open(p, "w") as f: f.write(text or "")
        return p
    except OSError:
        return None


def read_meters(fetch=fetch_pages):
    """Both meters, live. Raises Unreadable naming the meter that failed."""
    try:
        texts = fetch({SPEND_URL: parse_spend, PROJECTS_URL: parse_projects})
    except Unreadable:
        raise
    except Exception as e:  # a dropped broker, a timeout: still a stop, with a plain reason
        raise Unreadable(f"reading the AI Studio pages through the CDP broker failed ({type(e).__name__}: {e})")
    r = {"time": datetime.now().astimezone().isoformat(timespec="seconds")}
    for url, parse in ((SPEND_URL, parse_spend), (PROJECTS_URL, parse_projects)):
        try:
            r.update(parse(texts.get(url, "")))
        except Unreadable as e:
            p = _keep_unreadable(url, texts.get(url, ""))
            raise Unreadable(f"{e}" + (f" (page text saved to {p})" if p else ""))
    return r


def save_reading(r):
    os.makedirs(CACHE_DIR, exist_ok=True)
    tmp = BUDGET_JSON + ".tmp"
    with open(tmp, "w") as f: json.dump(r, f, indent=1)
    os.replace(tmp, BUDGET_JSON)


def format_status(r):
    credits = "" if r.get("credits_text", "").startswith("$") else f'   (page says "{r.get("credits_text")}")'
    return (f"Gemini budget, read live {r['time']}\n"
            f"  Monthly spend cap (gross): used ${r['cap_used']:.2f} of ${r['cap_limit']:.2f}, headroom ${r['cap_headroom']:.2f}\n"
            + (f"  Prepaid credits (net):     ${r['prepaid']:.2f}{credits}" if r.get("prepaid") is not None else
               f"  Prepaid credits (net):     UNKNOWN{credits}; set GEMINI_BUDGET_PREPAID_ASSUME=<dollars> from a payment receipt to proceed"))


# ---------- cost history (usage.log) ----------

LINE = re.compile(
    r"^(?P<ts>\d{4}-\d\d-\d\d \d\d:\d\d:\d\d) gemini (?P<course>\S+) f(?P<ch>\d+)(?P<story>s?)(?P<prefetch> prefetch)? model=\S+ "
    r"calls=(?P<calls>\d+) cached=(?P<cached>\d+) .*?est_cost=\$(?P<net>[\d.]+)"
    r"(?: \(at standard rates \$(?P<gross>[\d.]+)\))? \(cache saved (?P<saved_tok>\d+) audio tokens, \$(?P<saved>[\d.]+)\)")


def parse_usage(lines):
    out = []
    for ln in lines:
        m = LINE.match(ln.strip())
        if not m: continue
        out.append({"ts": datetime.strptime(m["ts"], "%Y-%m-%d %H:%M:%S"), "course": m["course"], "ch": int(m["ch"]),
                    "story": bool(m["story"]), "net": float(m["net"]), "gross": float(m["gross"]) if m["gross"] else None,
                    "saved_gross": float(m["saved"]), "calls": int(m["calls"]), "cached": int(m["cached"])})
    return out


def gross_ratio(rows, now):
    """Observed gross/net over recent lines that log both (batch is half price, so about 2)."""
    rec = [r for r in rows if r["gross"] and r["net"] > 0 and r["ts"] >= now - timedelta(days=RECENT_DAYS)] or \
          [r for r in rows if r["gross"] and r["net"] > 0]
    net = sum(r["net"] for r in rec)
    return sum(r["gross"] for r in rec) / net if net > 0 else DEFAULT_GROSS_RATIO


def fresh_net(row, ratio):
    """What this line's pages cost with nothing cached: what was paid plus what the cache saved (logged at standard rates)."""
    return row["net"] + row["saved_gross"] / ratio


def parse_chapters(spec):
    chs = []
    for part in str(spec).split(","):
        part = part.strip()
        if not part: continue
        a, _, b = part.partition("-")
        if not a.isdigit() or (b and not b.isdigit()):
            raise ValueError(f"chapters {spec!r}: use a list like 10, 10,12 or 3-5")
        chs += list(range(int(a), int(b or a) + 1))
    if not chs: raise ValueError("no chapters given")
    return sorted(set(chs))


def estimate(course, chapters, rows, now=None):
    """Net and gross estimate for rendering these chapters, both editions (fN study + fNs story).
    fresh  = the chapter's latest study and story lines, as if nothing were cached (worst case; what check gates on).
    likely = what those same latest lines actually paid (cached takes make a re-render of unchanged pages nearly free).
    A chapter with no history uses the median fresh/likely per chapter over the course's recent chapters, then all courses."""
    now = now or datetime.now()
    if not rows:
        raise Unreadable(f"no usable lines in {USAGE_LOG}, so there is nothing to estimate from")
    ratio = gross_ratio(rows, now)
    latest = {}
    for r in rows:  # file order is time order; the last line per (course, chapter, edition) wins
        latest[(r["course"], r["ch"], r["story"])] = r

    def per_chapter(c, n):
        s, t = latest.get((c, n, False)), latest.get((c, n, True))
        if not (s and t): return None
        return {"fresh": fresh_net(s, ratio) + fresh_net(t, ratio), "likely": s["net"] + t["net"], "ts": max(s["ts"], t["ts"])}

    def median_over(courses):
        pcs = [per_chapter(c, n) for (c, n) in {(c, n) for (c, n, _) in latest} if c in courses]
        pcs = [p for p in pcs if p and p["ts"] >= now - timedelta(days=RECENT_DAYS)]
        if not pcs: return None
        return {"fresh": statistics.median(p["fresh"] for p in pcs), "likely": statistics.median(p["likely"] for p in pcs), "n": len(pcs)}

    detail, fresh, likely = [], 0.0, 0.0
    for n in chapters:
        p, how = per_chapter(course, n), f"ch{n} history (f{n} + f{n}s)"
        if not p:
            p = median_over({course}); how = f"median of {p['n']} recent {course} chapters" if p else ""
        if not p:
            p = median_over({c for (c, _, _) in latest}); how = f"median of {p['n']} recent chapters, all courses" if p else ""
        if not p:
            raise Unreadable(f"no cost history for {course} ch{n} or any recent chapter in {USAGE_LOG}")
        detail.append({"ch": n, "fresh": round(p["fresh"], 4), "likely": round(p["likely"], 4), "from": how})
        fresh += p["fresh"]; likely += p["likely"]
    net = fresh * MARGIN
    return {"course": course, "chapters": chapters, "ratio": round(ratio, 3), "margin": MARGIN,
            "fresh_raw": round(fresh, 4), "likely_raw": round(likely, 4),
            "net": round(net, 2), "likely_net": round(likely * MARGIN, 2),
            "gross": round(net * ratio, 2), "likely_gross": round(likely * MARGIN * ratio, 2), "detail": detail}


def load_rows(path=USAGE_LOG):
    try:
        with open(path) as f: return parse_usage(f)
    except OSError as e:
        raise Unreadable(f"can't read {path} ({e})")


def format_estimate(e):
    lines = [f"Estimate for {e['course']} chapters {','.join(map(str, e['chapters']))} (both editions), from usage.log:"]
    for d in e["detail"]:
        lines.append(f"  ch{d['ch']}: fresh ${d['fresh']:.2f} net, likely ${d['likely']:.2f} net  [{d['from']}]")
    lines += [f"  fresh (nothing cached), with {int(round((e['margin'] - 1) * 100))}% margin: ${e['net']:.2f} net, ${e['gross']:.2f} gross",
              f"  likely (cached takes reused, like the last render), with margin: ${e['likely_net']:.2f} net, ${e['likely_gross']:.2f} gross",
              f"  gross = net x {e['ratio']:.2f} (observed gross/net ratio in usage.log); check gates on the fresh figure"]
    return "\n".join(lines)


# ---------- decision ----------

def _cents_up(x):
    return int(x * 100 + 0.999999) / 100


def decide(reading, est):
    """-> (exit code, message). Pure: no I/O."""
    need_net, need_gross = est["net"], est["gross"]  # margin is already in the estimate (applied once)
    short = []
    if reading.get("prepaid") is None:
        assumed = os.environ.get("GEMINI_BUDGET_PREPAID_ASSUME", "")
        try:
            reading = dict(reading, prepaid=float(assumed))
        except ValueError:
            return UNREADABLE, ("STOP: the projects page shows 'Action needed' where the prepaid balance should be, so the balance "
                                "is unknown. Nothing was rendered.\n  If a payment receipt shows credits were bought, rerun with "
                                "GEMINI_BUDGET_PREPAID_ASSUME=<dollars still unspent>.")
    if reading["prepaid"] < need_net:
        gap = _cents_up(need_net - reading["prepaid"])
        short.append(f"PREPAID BALANCE IS SHORT. It has ${reading['prepaid']:.2f}; this job needs ${need_net:.2f} net "
                     f"(includes a {int(round((MARGIN-1)*100))}% margin). Short by ${gap:.2f}.\n"
                     f"    To finish the job: buy at least ${gap:.2f} in credits at {PROJECTS_URL} (Buy credits).")
    if reading["cap_headroom"] < need_gross:
        gap = _cents_up(need_gross - reading["cap_headroom"])
        new_cap = _cents_up(reading["cap_used"] + need_gross)
        short.append(f"MONTHLY SPEND CAP IS SHORT. Headroom is ${reading['cap_headroom']:.2f} (${reading['cap_used']:.2f} used of "
                     f"${reading['cap_limit']:.2f}); this job needs ${need_gross:.2f} gross (includes a {int(round((MARGIN-1)*100))}% margin). "
                     f"Short by ${gap:.2f}.\n"
                     f"    To finish the job: raise the cap from ${reading['cap_limit']:.2f} to at least ${new_cap:.2f} at {SPEND_URL} (Edit spend cap).")
    chs = ",".join(map(str, est["chapters"]))
    if short:
        return SHORT, f"STOP: not enough Gemini budget for {est['course']} chapters {chs}. Nothing was rendered.\n  " + "\n  ".join(short)
    return OK, (f"OK: Gemini budget covers {est['course']} chapters {chs}. Prepaid ${reading['prepaid']:.2f} >= ${need_net:.2f} net; "
                f"cap headroom ${reading['cap_headroom']:.2f} >= ${need_gross:.2f} gross.")


# ---------- CLI ----------

def cmd_status(fetch=fetch_pages):
    r = read_meters(fetch)
    save_reading(r)
    print(format_status(r)); print(f"  cached to {BUDGET_JSON}")
    return r


def main(argv=None, fetch=fetch_pages):
    argv = list(sys.argv[1:] if argv is None else argv)
    usage = "usage: gemini_budget.py status | estimate <course> <chapters> | check <course> <chapters>   (chapters: 10 | 10,12 | 3-5)"
    if not argv or argv[0] not in ("status", "estimate", "check") or (argv[0] != "status" and len(argv) != 3):
        print(usage, file=sys.stderr); return 2
    try:
        if argv[0] == "status":
            cmd_status(fetch); return OK
        course, chapters = argv[1], parse_chapters(argv[2])
        if argv[0] == "estimate":
            print(format_estimate(estimate(course, chapters, load_rows()))); return OK
        if os.environ.get("GEMINI_BUDGET_SKIP") == "1":
            bar = "!" * 78
            print(f"{bar}\n!!! GEMINI_BUDGET_SKIP=1: the Gemini spending guard is OFF for this run.\n"
                  f"!!! Neither the prepaid balance nor the monthly spend cap was checked. A meter that runs dry\n"
                  f"!!! will stop this render mid-run. Emergency use only.\n{bar}", file=sys.stderr)
            return OK
        est = estimate(course, chapters, load_rows())
        r = cmd_status(fetch)
        print(format_estimate(est))
        code, msg = decide(r, est)
        sys.stdout.flush(); print(msg, file=sys.stderr if code else sys.stdout)
        return code
    except ValueError as e:
        print(f"{e}\n{usage}", file=sys.stderr); return 2
    except Unreadable as e:
        print(f"STOP: Gemini budget can't be checked, so this counts as a fail, not a pass.\n  {e}", file=sys.stderr)
        return UNREADABLE


if __name__ == "__main__":
    sys.exit(main())

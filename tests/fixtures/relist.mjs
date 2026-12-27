// The first PMP book (pmp) was retired on 2026-12-22: courses.js retired:true takes it off every list. The tests of what a listed, started book
// looks like (its Library card, its Profile card, its picture choices) are written around its progress, so they serve courses.js with that one
// flag off. That also checks the promise that taking the flag off is all it takes to bring the book back. tests/retired_book.spec.mjs covers it retired.
// id: another retired book instead (No Cure, No Pay, taken down 2026-12-26).
export async function relist(target, id = "pmp") { // a page or a browser context
  await target.route(/\/courses\.js(\?.*)?$/, async r => {
    const u = new URL(r.request().url()), res = await r.fetch({ url: "http://localhost:4321/courses.js" + u.search }), was = await res.text(), now = was.replace(`{id:"${id}",retired:true,`, `{id:"${id}",`);
    if (now === was && new RegExp(`id:"${id}"[^\\n]*retired:true`).test(was)) throw new Error("relist didn't find the flag");
    await r.fulfill({ response: res, body: now });
  });
}

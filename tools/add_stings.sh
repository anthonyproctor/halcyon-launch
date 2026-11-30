#!/bin/zsh
# Wrap a whole-chapter or story-edition file with the open and close stings.
# AUDIO_V3=1 (docs/NARRATION_GATES.md "AUDIO_V3"): tools/master_v3.py instead, which adds room tone, the beat after the sting, and
# masters to about -19 LUFS, -3.5 dBTP, 44.1 kHz 192 kbps. Unset, this is the same command as always.
f=$1; tmp=${f%.mp3}.tmp.mp3
if [[ -n $AUDIO_V3 && $AUDIO_V3 != 0 ]]; then
  P=python3; [[ -x ${0:a:h}/../.ttsvenv/bin/python ]] && P=${0:a:h}/../.ttsvenv/bin/python
  exec $P ${0:a:h}/master_v3.py "$f"
fi
ffmpeg -loglevel error -y -i audio/sting-open.mp3 -i "$f" -i audio/sting-close.mp3 -filter_complex "[0:a]aresample=24000,volume=0.7[a];[1:a]aresample=24000[b];[2:a]aresample=24000,volume=0.7[c];[a][b][c]concat=n=3:v=0:a=1" -ac 1 -c:a libmp3lame -b:a 80k "$tmp" && mv "$tmp" "$f"

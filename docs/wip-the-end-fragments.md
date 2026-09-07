# WIP — 剧终（The End）compass instrumental

> Workshop capture 2026-09-02. Compass: Blackly《剧终（The End）》纯音乐. Original piece; do not retain reference melody. Create + Inspo first, Cover never.

## Reference Evidence

| Evidence                 | Value                                                                                                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/2661826481/source.mp3`                                                                                      |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/2661826481/manifest.json`                                                                                   |
| Agent context            | `.../2661826481/agent-context.md`                                                                                                                                |
| Audio SHA-256            | `df20197530b6ac35f8ce7395f3e26069163d58d781b9a0e2d27e12640b2ad821` (matches manifest)                                                                            |
| Format                   | MP3, 44.1 kHz, stereo, 181.823 s, 320 kbps                                                                                                                       |
| Catalog                  | Blackly · 剧终（The End）· album The end · 纯音乐                                                                                                                |
| Netease id               | 2661826481                                                                                                                                                       |
| Rights basis in manifest | `user-confirmed-owned-or-authorized`                                                                                                                             |
| How to use               | Try as Inspo / low Audio Influence, not Cover. If existing-recording match, Create prompt-only. Abstract attributes only. Style field: no artist or work titles. |

## Program analysis (not ear listening)

- Duration 3:01.82. Integrated loudness **−8.8 LUFS**, LRA **5.4 LU**, true peak **+0.5 dBFS**. Hot, compressed wall.
- Tempo estimate **~112 BPM**, stable.
- Tonal center estimate **D♯ minor / E♭ minor** (Krumhansl correlation; not a score).
- HPSS harmonic ~0.65 / percussive ~0.35 — there is a real beat, not solo piano.
- Band energy is bass-forward (20–150 Hz dominates).
- Energy architecture (RMS): short fade-in → high block **~0:19–1:15** → breakdown **~1:15–1:55** (more percussive, less mid) → second high block **~2:03–2:58** → abrupt cutoff.
- Mel spectrogram: dense mid layers + regular transients in the loud blocks; darker mid/high hole in the breakdown; sub-bass continuous.

## Adjacent catalog (agent note, not a uniqueness claim)

- `docs/songbook/emotional-electronic/still-beating.md` — emotional electronic with pulse + two-rise arc, different compass (Lifeline). Keep this song's face distinct.
- `docs/songbook/private-studies/after-the-last-silence.md` — piano/cello chamber. Do not reuse that palette as this song's face.
- Night-instrumentals lane is indoor piano/lounge. This compass is beat-driven cinematic electronic.

## Locked (from user + standing rules, 2026-09-02)

- Instrumental, original. Compass only; no Cover.
- Try reference audio (Inspo / AI ~25) first. If flagged existing-recording: prompt-only, no trim/pitch evade.
- First probe: up to 5 Creates, then user review before exploit.
- Music design: quality, hook, rise-and-fall. Creative latitude inside the locked spine.
- Model v5.5. Playwright path because Audio + Custom duration.

## Proposed probe identities (agent draft 2026-09-02, pending grill)

All five stay in an ending-credits emotional world unless user scatters the spine. Each is a different compositional face, not a tag swap.

1. **Last Frame** — closest: dark cinematic electronic, midtempo driving beat, bass wall, two-hump, last-frame cutoff. Hook = short synth-lead motif.
2. **House Lights** — piano-led ending theme with a restrained pulse (not After the Last Silence: 112 BPM, no cello face). Hook = 4–6 note piano motif.
3. **Cut to Black** — industrial-cinematic pulse, sharper transients, still melancholic not trailer-epic. Hook = rhythmic figure.
4. **After the Credits** — same BPM/bass-forward, night-drive after the theater empties. Hook = repeating bass/synth interval.
5. **Title Card** — song-form instrumental: intro–verse–chorus–break–final chorus–end. One original motif returns as the chorus. Quiet–swell–quiet must be written into Style or Suno will only stack.

## Grill locked 2026-09-02 (user: 全按推荐)

- Emotion spine: all five stay in last-scene / credits-roll feeling.
- Duration: Custom 3:30.
- All five identities fire this probe.
- Endings: Last Frame abrupt cutoff; the other four fade to empty.
- Create authorization: 5 Creates this round, then user review.

## Probe g001 — 2026-09-02

Compass upload via Add Audio hung on "Uploading Clip" after the description dialog; cancelled. Did not trim/pitch. Five prompt-only Creates, 50 credits, **9,870 → 9,820**. Custom 3:30, Instrumental, v5.5.

| Title             | Weirdness / SI | Pair                  |
| ----------------- | -------------- | --------------------- |
| Last Frame        | 56 / 76        | `8cd8add9` `c33e300b` |
| House Lights      | 65 / 75        | `28dc70bc` `3fd96a6f` |
| Cut to Black      | 54 / 78        | `b7fd1c07` `5b77c688` |
| After the Credits | 57 / 74        | `78ebf610` `b77c04b6` |
| Title Card        | 60 / 78        | `b04591a9` `f4f7d42a` |

## Result records

The five probe cards live under `docs/songbook/end-credits/`; the shared package manifest is `docs/songbook/end-credits/packages-p001.json`.

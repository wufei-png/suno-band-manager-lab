# e2-sodium-air

> **LATEST STATE: p002 full-Create repair rejected (too fast / stronger groove / mix shift). p003 Replace Section on g001 2:33–3:03 submitted. Listening pending.**
>
> Working title **Sodium Air**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 kept as parent                                   |
| Provider status            | g002 rejected; g003 Replace Section submitted                         |
| Listening status           | pending (g003 section pair vs g001 after 2:33)                        |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | e2-sodium-air                                                         |
| Working title              | Sodium Air                                                            |
| Lane                       | electronic-night · city ambient                                       |
| Format                     | Instrumental; original electronic city-night                          |
| Target duration            | 3:20–4:00                                                             |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover                |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

电子夜车道的城市空气：钠灯橙色、户外、垫铺宽。指南针是羽肿《City》——借城市电子垫和克制呼吸，**不保留原旋律**。清单权利是仅参考、不发行；只借温度。

并行原树有同指南针的 *City After Twelve*（近、室内晚间、街道空气当 lounge 城市夜）。这首更户外、更钠灯、脉冲更电子，钢琴完全不当主奏。不要写成第一轮 I5 的山坡风。

后续写**新原创**动机。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名或艺术家姓名。

## Core palette

- 宽电子垫，钠灯色，远处城市作为空气不是音效段子
- 脉冲比 E1 弱、比并行那首更电子、更户外
- 无人声；不要 boom-bap；不要钢琴独奏
- 不要写成 E1 的公路近光

## Reference Evidence

| Evidence                 | Value                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/451319227/source.mp3`               |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/451319227/manifest.json`            |
| Audio SHA-256            | `9010e54d9a0670e497f04ce00398d2469f265a064de731b5e826a15ace9fb44e`                        |
| Manifest SHA-256         | `9c032a8602a4d1eefe608d08a9aeeb0b54ab8d766eecbb3e7c92931ffcc4edfc`                        |
| Technical format         | MP3, 44.1 kHz, stereo, 253.151 s, ~320 kbps                                               |
| Catalog title / artist / album | City · 羽肿 · City                                                                  |
| Netease id               | 451319227                                                                                |
| Completeness             | Full file; duration matches catalog                                                       |
| Rights basis in manifest | `reference-only-not-for-release`。本文件不把它写成发行授权。                                |
| How to use               | Compass for city-night air only. Create, not Cover. Do not retain melody.                 |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 不写成并行树 *City After Twelve* 的近室内 lounge 城市
- 无人声、无钢琴独奏主奏、无大提琴
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首在电子夜分叉上的入口。不要写入 `docs/songbook/`。同指南针的并行曲是另一首歌，禁止复制其 palette。

同车道兄弟：

- `docs/songbook-electronic-night/electronic-night/e1-low-beam.md`
- `docs/songbook-electronic-night/electronic-night/e3-hanging-wire.md`
- `docs/songbook-electronic-night/electronic-night/e4-held-light.md`
- `docs/songbook-electronic-night/electronic-night/e5-pale-hour.md`

## Suno Package p001 — Sodium Air

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: outdoor sodium air]

[Verse: wide pads]

[Chorus: wider air]

[Verse 2: weak pulse]

[Final Chorus: wider air]

[Outro: outdoor fade]

[End]
```

Character count: 162 of 5000.

### Style of Music

electronic city-night ambient instrumental, streetlamp-orange outdoor air, wide electronic pads, weak pulse, outdoor city as air not effects, gentle held dynamics

Character count: 162 of 1000.

### Exclude Styles

vocals, piano lead, boom-bap

Character count: 28.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 64 |
| Style Influence | 66 |
| Audio Influence | 25 |
| Duration        | Custom 3:40 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): Instrumental, style, exclude, title, Custom **3:40**, Weirdness **64**, Style Influence **66**. Did not use the other session's 9222 create tab. Credits before this song: **1,230**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/451319227/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,230 → 1,220**. Pair (g001):

- https://suno.com/song/533c6e80-a85e-439b-92a2-a091b830428b
- https://suno.com/song/1dd5bfeb-8e73-49ca-9e7b-ad4ee3cf2339

Advanced v5.5, Instrumental, Custom 3:40, W64, SI66, no audio. No download. Listening pending.

## Probe Create p002 — tempo-lock repair — 2026-08-18

User: opening is a fast groove; after **2:33** the pulse slows and feels wrong. Keep the same tempo front to back. No other Sodium Air variants until this repair is verified.

Inspo: own upvoted g001 `533c6e80-a85e-439b-92a2-a091b830428b` via **+ Audio → Browse → Remix**, switched Cover → **Inspo (Pro): Take loose inspiration**, Audio Influence **20** (parent contains the sag). Instrumental, Custom **3:20**, Weirdness **48**, Style Influence **80**. Isolated Chrome 9223. Did not re-upload commercial compass.

Style change: fast driving electronic pulse, same tempo throughout, pulse in the final section; exclude half-time downtempo drop. Did not restore the original "weak pulse" language — the liked opening is the accident to keep.

Create submitted once. Credits **1,190 → 1,180**. Pair (g002 repair):

- https://suno.com/song/87e137a9-d569-45b9-9887-34081bbaa5aa
- https://suno.com/song/8765a509-f3ca-4363-abed-766343e6ff31

Listening: **rejected 2026-08-19**. User: groove too strong, whole-track BPM faster, instrument mix changed. Do not use these as parent. Parked.

## Probe Create p003 — Replace Section local repair — 2026-08-19

User: only fine-tune the broken part. Keep g001 opening identity (pulse, BPM, mix). Do not full-Create again.

Parent: upvoted g001 `533c6e80-a85e-439b-92a2-a091b830428b` (~3:40). Library → More → Edit → **Replace Section**. Isolated Chrome 9223. Did not touch 9222.

Region: **02:33.0 – 03:03.0** (30s; full 2:33→end is ~67s and drift-prone). Duration left **Auto**. Instrumental. Title `Sodium Air (Section)`.

Style kept the g001 outdoor pad language; dropped only `weak pulse` / `gentle held dynamics` for this region; added same-tempo / same-mix lock. Did **not** reuse p002's `fast driving electronic pulse`.

- Style: `electronic city-night ambient instrumental, streetlamp-orange outdoor air, wide electronic pads, outdoor city as air not effects, same tempo and pulse as the preceding bars, same pad and drum mix, no half-time, no ritardando`
- Exclude: `vocals, piano lead, boom-bap, half-time drop, faster tempo, heavier drums`
- Weirdness **45**, Style Influence **58**, Audio Influence **30**

Submitted once. Credits **1,100 → 1,090**. Pair (g003 section; UI also shows playbar ~3:47, tagged Section, "Extended from Sodium Air"):

- https://suno.com/song/7bfef0d2-9485-4675-b55a-fb36c31054ad
- https://suno.com/song/e924dba6-bbd9-4996-998a-bbad1537e5e6

Listen against g001, especially **2:33–3:03**: same BPM and pulse strength, same pad/drum mix, no faster, no heavier, no half-time. If the sag continues after 3:03, a second Replace on 3:03–end can wait until this pair is heard. Do not generate Sodium Air variants until this local repair is verified. Did not auto-commit a Whole Song pick.

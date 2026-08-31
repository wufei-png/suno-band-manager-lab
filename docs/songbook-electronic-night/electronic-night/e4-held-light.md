# e4-held-light

> **LATEST STATE: p002 three mutations submitted (own upvoted g001 Inspo). Listening pending.**
>
> Working title **Held Light**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g002 three mutations submitted (Inspo of upvoted g001)                |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | e4-held-light                                                         |
| Working title              | Held Light                                                            |
| Lane                       | electronic-night · soft electronic                                    |
| Format                     | Instrumental; original soft night electronic                          |
| Target duration            | 3:20–4:00（参考曲约 6:05；**不要**跟原曲时长走）                      |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover                |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

电子夜车道的余光：还被握着的一点暖，不是白昼。指南针是已下载的《柔和之光》remix——借软电子铺展和长呼吸，**不保留原旋律**。原曲名指向《やわらかな光》，泄漏风险按第一轮《Summer》同级处理：Audio Influence 必须低，旋律必须新。

参考曲超过六分钟；这首收在 3:20–4:00。不要写成 E1 的公路，也不要写成钢琴名曲翻奏。

后续写**新原创**动机。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名或艺术家姓名。

## Core palette

- 软合成垫，暖但不亮成白天；脉冲很轻
- 无人声；钢琴若出现只作一层光，不当独奏主题
- 比 E3 更暖，比 E5 更少「键的颗粒」
- 不要写成第一轮 I2 的阳光钢琴

## Reference Evidence

| Evidence                 | Value                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/2643543711/source.flac`              |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/2643543711/manifest.json`           |
| Audio SHA-256            | `f420b7290d3573a6c426bc3b2448abc35a0985f3598d37b3409355c1fb18ba1f`                        |
| Manifest SHA-256         | `045dcb2f4e69ff530e3a49c20386223e375f2dc2bbe88ac12007f2bb04469f77`                        |
| Technical format         | FLAC, 44.1 kHz, stereo, 365.029 s, ~730 kbps                                              |
| Catalog title            | 柔和之光 - やわらかな光(Remix)                                                            |
| Catalog artist           | （清单未记录）                                                                            |
| Netease id               | 2643543711                                                                                |
| Completeness             | Full file (not a 30 s preview). Catalog duration not recorded; file is complete-length.   |
| Rights basis in manifest | 未记录。本文件不把它写成已授权声明。                                                      |
| How to use               | Compass for soft electronic sustain only. Create, not Cover. Do not retain the reference melody. |

本地文件哈希与清单一致。清单 `audio.sha256` 与本地文件一致。

## Exclusions

- 不保留参考旋律（尤其不要复述やわらかな光主题）
- 不走 Cover / 高 Audio Influence
- 无人声、无钢琴名曲翻奏、无大提琴主导
- 不要写成 E1 夜航或第一轮 I2 白天暖钢琴
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。软长电子余光是这首的脸。原树第二批没有用这条指南针。名曲旋律风险与 I2 同类。

同车道兄弟：

- `docs/songbook-electronic-night/electronic-night/e1-low-beam.md`
- `docs/songbook-electronic-night/electronic-night/e2-sodium-air.md`
- `docs/songbook-electronic-night/electronic-night/e3-hanging-wire.md`
- `docs/songbook-electronic-night/electronic-night/e5-pale-hour.md`

## Suno Package p001 — Held Light

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: warm night glow]

[Verse: soft pads]

[Chorus: held light]

[Verse 2: soft pads]

[Final Chorus: held light]

[Outro: fade]

[End]
```

Character count: 152 of 5000.

### Style of Music

soft night electronic instrumental, held residual warm light, soft synth pads, very light pulse, piano as a light layer not a theme

Character count: 131 of 1000.

### Exclude Styles

vocals, solo piano theme, daylight piano

Character count: 40.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 58 |
| Style Influence | 74 |
| Audio Influence | 25 |
| Duration        | Custom 3:40 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): Instrumental, style, exclude, title, Custom **3:40**, Weirdness **58**, Style Influence **74**. Did not use the other session's 9222 create tab. Credits before this song: **1,210**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/2643543711/source.flac` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,210 → 1,200**. Pair (g001):

- https://suno.com/song/c1014bd8-686f-4f13-b2a6-3e9e4367329b
- https://suno.com/song/f03f3827-0cb5-4686-89c6-56b7de9dea2f

Advanced v5.5, Instrumental, Custom 3:40, W58, SI74, no audio. No download. Listening pending.

## Probe Create p002 — three mutations — 2026-08-18

User liked g001. Used the upvoted clip `c1014bd8-686f-4f13-b2a6-3e9e4367329b` (4 plays, 1 upvote) as Inspo, not Cover. Isolated Chrome 9223. No commercial compass re-upload. Keep piano as a layer, not a theme; no daylight piano.

| ID | Hypothesis | W / SI / AI | Duration |
| -- | ---------- | ----------- | -------- |
| p002a | Conservative: clearer pad sustain, no new piano melody | 56 / 73 / 25 | 3:40 |
| p002b | Targeted: slow held-chord swell vs static bed | 59 / 71 / 25 | 3:40 |
| p002c | Adventurous: warmer night-glow bloom, heartbeat pulse | 60 / 70 / 22 | 3:40 |

p002a credits **1,150 → 1,140**:

- https://suno.com/song/fcfe2016-cbbf-4a7e-b831-486497653d79
- https://suno.com/song/b0a2ca5c-db2a-43fb-8d6d-5b8f30a829e6

p002b credits **1,140 → 1,130**:

- https://suno.com/song/a7ea40fe-fbd6-470a-918d-d8a60f0b0ecd
- https://suno.com/song/75c1731f-3d22-4f7e-97ad-b2df372eff8e

p002c credits **1,130 → 1,120**:

- https://suno.com/song/4a8e7b2a-f6bc-4b2a-bfaa-8fb654151ec4
- https://suno.com/song/8c0d1736-a8f9-4987-8440-e085c1106991

No download. Listening pending vs g001.

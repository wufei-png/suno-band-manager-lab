# e1-low-beam

> **LATEST STATE: p001 g001 Create submitted (prompt-only). Listening pending.**
>
> Working title **Low Beam**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g001 submitted (prompt-only)                                          |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | e1-low-beam                                                           |
| Working title              | Low Beam                                                              |
| Lane                       | electronic-night · night-drive                                        |
| Format                     | Instrumental; original electronic night-drive                         |
| Target duration            | 2:30–3:10（参考曲约 1:41；**不要**跟原曲时长走）                      |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover                |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

电子夜车道的夜航：近光灯、路面、向前的脉冲。指南针是已下载的《Night Cruising》——借夜航电子的速度感和低灯，**不保留原旋律**，也不借动画原声带身份。参考曲短，这首要写成完整夜航，不要做成 1 分半贴片。

这不是第一轮的夜色钢琴，也不是《After the Last Silence》。不要钢琴独奏主奏，不要大提琴。

后续写**新原创**动机。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名、作品名或艺术家姓名。

## Core palette

- 合成低音和克制四拍脉冲；近光、公路，不是俱乐部
- 无人声、无哼唱；钢琴只作远处反光，不当主奏
- 比 E2 更有向前的拍，比 E3 更贴地
- 动态克制，不要预告片起落

## Reference Evidence

| Evidence                 | Value                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/1987948211/source.mp3`               |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/1987948211/manifest.json`            |
| Audio SHA-256            | `6832037c2ede62a0c7e76faab63e51ede45879e8a40b7adbd404f1928b9f8dae`                        |
| Manifest SHA-256         | `035c6f4c0132efcfabb4ea8298d86d1a5661b0656e850f65c8f499b40e3af29b`                        |
| Technical format         | MP3, 44.1 kHz, stereo, 101.378 s, ~320 kbps                                               |
| Catalog title / artist / album | Night Cruising · 牛尾憲輔 · Ping Pong (Original Soundtrack)                         |
| Netease id               | 1987948211                                                                                |
| Completeness             | Full file; duration matches catalog. Short piece; original must run longer.               |
| Rights basis in manifest | `user-confirmed-owned-or-authorized`                                                      |
| How to use               | Compass for night-drive pulse and low light only. Create, not Cover. Do not retain melody or OST identity. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、原声带主题
- 不走 Cover / 高 Audio Influence
- 无人声、无大提琴主导、无钢琴独奏主奏
- 不要写成 E2 的钠灯城市垫、E3 的漂浮、E5 的假黎明键
- Style 栏不写曲名、作品名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。夜航脉冲是这首的脸。原树第二批没有用这条指南针；不要把第一轮 I1–I5 的钢琴/lounge 写进来。

同车道兄弟：

- `docs/songbook-electronic-night/electronic-night/e2-sodium-air.md`
- `docs/songbook-electronic-night/electronic-night/e3-hanging-wire.md`
- `docs/songbook-electronic-night/electronic-night/e4-held-light.md`
- `docs/songbook-electronic-night/electronic-night/e5-pale-hour.md`

## Suno Package p001 — Low Beam

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: headlights, low beam]

[Verse: rolling pulse, synth bass]

[Chorus: fuller pulse]

[Verse 2: more space]

[Chorus: fuller pulse]

[Final Chorus: held road pulse]

[Outro: road thinning]

[End]
```

Character count: 214 of 5000.

### Style of Music

electronic night-drive instrumental, forward dim-headlight pulse, synth bass, restrained four-on-the-floor, night-road space, distant piano as reflection only

Character count: 158 of 1000.

### Exclude Styles

vocals, solo piano lead, trailer swells

Character count: 39.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 60 |
| Style Influence | 71 |
| Audio Influence | 25 |
| Duration        | Custom 2:50 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): Instrumental, style, exclude, title, Custom **2:50**, Weirdness **60**, Style Influence **71**. Did not use the other session's 9222 create tab. Credits before this song: **1,240**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/1987948211/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,240 → 1,230**. Pair (g001):

- https://suno.com/song/ac7dc32a-4e35-40e9-a2a8-65a6b0b2d332
- https://suno.com/song/d8bceeb0-fecd-4440-ac93-1f47d980fdfb

Advanced v5.5, Instrumental, Custom 2:50, W60, SI71, no audio. No download. Listening pending.

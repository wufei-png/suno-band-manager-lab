# e5-pale-hour

> **LATEST STATE: p001 g001 Create submitted (prompt-only). Listening pending.**
>
> Working title **Pale Hour**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g001 submitted (prompt-only)                                          |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | e5-pale-hour                                                          |
| Working title              | Pale Hour                                                             |
| Lane                       | electronic-night · late electronic keys                               |
| Format                     | Instrumental; original night electronic with keys as texture           |
| Target duration            | 3:10–3:50                                                             |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover                |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

电子夜车道的假黎明：天还没亮，键是一层雾，不是 lounge 钢琴床。指南针是 Shirfine《Illusionary Daytime》——借电子键的颗粒和薄脉冲，**不保留原旋律**，也不借曲名里的白天。

并行原树有同指南针的 *Borrowed Daylight*（琶音钢琴当和弦床 + 轻拍，夜色 lounge）。这首把钢琴从主脸上拿掉：电子键作纹理，拍更薄，时间停在夜里最后一小时。不要写成第一轮 I4 的黑胶爵士。

后续写**新原创**动机。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名或艺术家姓名。

## Core palette

- 电子键盘颗粒、薄脉冲；钢琴若出现只作雾，不要琶音主奏
- 仍是夜，假白，不要写成白天
- 无人声；不要 boom-bap，不要 nu-jazz 鼓当主脸
- 比 E4 更有键的边缘，比 E1 更少公路

## Reference Evidence

| Evidence                 | Value                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/28907016/source.mp3`                |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/28907016/manifest.json`             |
| Audio SHA-256            | `5927744ef21dd3d3b02df8366c7bc0117f818e4256544d9b694b53cd62c9c132`                        |
| Manifest SHA-256         | `4b27dd1f0cedf4f00531c8ac245003fd8e4755fb9a9328ff700a9d2976a12075`                        |
| Technical format         | MP3, 44.1 kHz, stereo, 250.667 s, ~320 kbps                                               |
| Catalog title / artist / album | Illusionary Daytime · Shirfine · Endless Daydream                                   |
| Netease id               | 28907016                                                                                  |
| Completeness             | Full file; duration matches catalog                                                       |
| Rights basis in manifest | `user-confirmed-owned-or-authorized`                                                      |
| How to use               | Compass for electronic-key haze only. Create, not Cover. Do not retain melody or daytime/lounge piano lead. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 不写成并行树 *Borrowed Daylight* 的琶音钢琴 lounge
- 不要白天、不要黑胶 boom-bap 主脸、不要大提琴
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首在电子夜分叉上的入口。不要写入 `docs/songbook/`。同指南针的并行曲是另一首歌，禁止复制其 palette。

同车道兄弟：

- `docs/songbook-electronic-night/electronic-night/e1-low-beam.md`
- `docs/songbook-electronic-night/electronic-night/e2-sodium-air.md`
- `docs/songbook-electronic-night/electronic-night/e3-hanging-wire.md`
- `docs/songbook-electronic-night/electronic-night/e4-held-light.md`

## Suno Package p001 — Pale Hour

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: pale key haze]

[Verse: key grain]

[Chorus: thin pulse]

[Verse 2: key grain]

[Final Chorus: thin pulse]

[Outro: still night]

[End]
```

Character count: 157 of 5000.

### Style of Music

late-night electronic instrumental, false-dawn still night, electronic keys as haze, thin pulse, fogged piano as texture

Character count: 120 of 1000.

### Exclude Styles

vocals, arpeggiated piano lounge, nu-jazz drums

Character count: 47.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 63 |
| Style Influence | 67 |
| Audio Influence | 25 |
| Duration        | Custom 3:30 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): Instrumental, style, exclude, title, Custom **3:30**, Weirdness **63**, Style Influence **67**. Did not use the other session's 9222 create tab. Credits before this song: **1,200**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/28907016/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,200 → 1,190**. Pair (g001):

- https://suno.com/song/150ad40d-9718-4b1b-a809-ef12e154a7f2
- https://suno.com/song/af90ed9a-acec-410b-bba8-753a24b24a6b

Advanced v5.5, Instrumental, Custom 3:30, W63, SI67, no audio. No download. Listening pending.

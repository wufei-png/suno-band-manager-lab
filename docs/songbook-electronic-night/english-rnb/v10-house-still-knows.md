# v10-house-still-knows

> **LATEST STATE: p001 g001 Create submitted (prompt-only). Listening pending.**
>
> Working title **The House Still Knows**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g001 submitted (prompt-only)                                          |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | v10-house-still-knows                                                 |
| Working title              | The House Still Knows                                                 |
| Lane                       | english-rnb（邻里：经典 00s，不在 Stevie 正中）                       |
| Format                     | English male vocal; original contemporary R&B                         |
| Target duration            | 3:10–3:40                                                             |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + low Audio Influence; not Cover                               |
| Vocal                      | Male, smooth English R&B; warmer pocket, after-the-people-left        |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

人声车道的经典 00s 邻居：人走了，房子还记得。英文唱。指南针是 Frankie J《If These Walls Could Talk》的制作温度——更暖、更现场口袋——只借温度，不借歌名、不借旋律、不借歌词。分类里有西班牙语标签，参考曲是英文；本曲也只写英文。

并行原树有同指南针的 *The Room Heard*（当晚房间听见争吵、尼龙吉他脸）。这首把时间推到之后：空房子、长记忆，尼龙不当主脸。不要写成 V4 的砂砾灵魂，也不要西语人声。

后续写**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 中速暖口袋，轻打击乐；吉他只作纹理，不要尼龙主奏
- 顺滑英文男声，胸腔；空间比并行那首更空、更残响
- 不要西班牙语演唱；不要写 if these walls could talk / the room heard
- 不要 V9 的干当代玻璃感

## Reference Evidence

| Evidence                       | Value                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------ |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/35416504/source.flac`     |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/35416504/manifest.json`   |
| Audio SHA-256                  | `cc36a156ebb6d690ae5c4ece9873141536a9340a486a86286e7b52944182c459`             |
| Manifest SHA-256               | `a76ac01e6c723492cb3a6e8cdad0f50022239554aae82ff0dbdecb25ce15f8b6`             |
| Technical format               | FLAC, 44.1 kHz, stereo, 246.944 s, ~1648 kbps                                  |
| Catalog title / artist / album | If These Walls Could Talk · Frankie J · If These Walls Could Talk              |
| Netease id                     | 35416504                                                                       |
| Completeness                   | Full file; duration matches catalog                                            |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                           |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.               |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不写成并行树 *The Room Heard* 的当晚争吵 + 尼龙主奏
- 不写 if these walls could talk；不要西语人声
- Style 栏不写艺术家姓名或参考曲名

## Parallel-session handoff

本文件是这首在电子夜分叉上的入口。不要写入 `docs/songbook/`。同指南针的并行曲是另一首歌，禁止复制其歌词或 palette。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v6-cut-the-line.md`
- `docs/songbook-electronic-night/english-rnb/v7-pulse-goes-quiet.md`
- `docs/songbook-electronic-night/english-rnb/v8-what-you-walk-past.md`
- `docs/songbook-electronic-night/english-rnb/v9-talking-at-glass.md`

## Suno Package p001 — The House Still Knows

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: still]
[Vocal Style: smooth]

[Verse 1]
People already left here
The hallway keeps their outline
Empty rooms hold memory
And the house still knows that shape

[Pre-Chorus]
This is after
Everyone gone

[Chorus]
The house still knows
The house still knows
The shape it held
The house still knows

[Verse 2]
The chairs still face where people sat
The air remembers how it sat
Nobody lives inside it now
The rooms still keep the argument

[Pre-Chorus]
This is after
Everyone gone

[Chorus]
The house still knows
The house still knows
The shape it held
The house still knows

[Bridge]
Not a live quarrel
Just the rooms that stay

[Final Chorus]
The house still knows
The house still knows
The shape it held
The house still knows

[End]
```

Character count: 738 of 5000.

### Style of Music

contemporary R&B, warmer 00s midtempo pocket, smooth English male chest vocal, light percussion, guitar as texture, empty-room reverb

Character count: 133 of 1000.

### Exclude Styles

Spanish vocals, nylon-guitar lead, choir

Character count: 40.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 51 |
| Style Influence | 76 |
| Audio Influence | 25 |
| Duration        | Custom 3:25 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): lyrics, style, exclude, title, Male, Write, Custom **3:25**, Weirdness **51**, Style Influence **76**. Did not use the other session's 9222 create tab. Credits before this song: **1,250**.

Tried compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/35416504/source.flac` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Upload did not complete: `fileChooser.setFiles` timed out at 30s (same class of failure as the parallel lounge tree's Frankie J FLAC). Did not trim, pitch-shift, or retry-evade. Create proceeded without the file.

Prompt-only Create submitted once. Credits **1,250 → 1,240**. Pair (g001):

- https://suno.com/song/68d64d2f-628c-42af-aebd-4414206b7d5a
- https://suno.com/song/96a2ea7a-2e0c-44bb-9b0e-ba6245946fc2

Advanced v5.5, Male, Write, Custom 3:25, W51, SI76, no audio. No download. Listening pending.

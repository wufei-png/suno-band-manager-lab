# v10-room-heard

> **LATEST STATE: p001 prompt-only Create submitted. Listening pending.**
>
> Working title **The Room Heard**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p001 generated prompt-only; listening pending |
| Provider status            | g001 submitted prompt-only; compass did not attach |
| Listening status           | g001 pair generated; listening pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | v10-room-heard |
| Working title              | The Room Heard |
| Lane                       | english-rnb |
| Format                     | English male vocal; original contemporary R&B |
| Target duration            | 3:10–3:40 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | Male, smooth English R&B; warmer live-leaning, not Spanish-language |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

这是人声车道从 Stevie 旁走的拉丁/现场邻居：房间里的话，英文唱。指南针是 Frankie J《If These Walls Could Talk》的制作温度——更暖、更现场口袋、尼龙吉他质地——只借温度，不借歌名、不借旋律、不借歌词。不要写 if these walls could talk。不要西语人声。也不要写成 V4 的砂砾有机灵魂。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 中速暖口袋，尼龙吉他纹理，轻打击乐
- 顺滑英文男声，胸腔，不像卧室气声
- 私密房间混音；不要西班牙语演唱

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/35416504/source.flac` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/35416504/manifest.json` |
| Audio SHA-256                  | `cc36a156ebb6d690ae5c4ece9873141536a9340a486a86286e7b52944182c459` |
| Manifest SHA-256               | `a76ac01e6c723492cb3a6e8cdad0f50022239554aae82ff0dbdecb25ce15f8b6` |
| Technical format               | FLAC, 44.1 kHz, stereo, 246.944 s |
| Catalog title / artist / album | If These Walls Could Talk · Frankie J · If These Walls Could Talk |
| Netease id                     | 35416504 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不要西语人声；不要 V4 风琴/砂砾，不要 V5 薄室内 alt
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。房间里的暖口袋是这首的脸。不要和纯音乐车道共享钢琴独奏当主脸。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/english-rnb/v1-bright-rnb.md`
- `docs/songbook/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook/english-rnb/v4-organic-soul.md`
- `docs/songbook/english-rnb/v5-alt-rnb.md`
- `docs/songbook/english-rnb/v6-fine-from-here.md`
- `docs/songbook/english-rnb/v7-quiet-proof.md`
- `docs/songbook/english-rnb/v8-one-more-beat.md`
- `docs/songbook/english-rnb/v9-still-short.md`

## Suno Package p001 — The Room Heard

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: warm]
[Verse 1]
The radiator ticks like it knows
The paint hairline by the door
We said the careful version first
Then we said a little more

[Pre-Chorus]
No crowd outside
No need to perform
This room keeps score
Without the storm

[Chorus]
The room heard
What we didn't dress
The room heard
The unmade rest
If plaster could
It wouldn't guess
The room heard
And it kept

[Verse 2]
Your jacket finds the same chair twice
The window takes the rain
We talk in half-finished sentences
And somehow stay

[Pre-Chorus]
No crowd outside
No need to perform
This room keeps score
Without the storm

[Chorus]
The room heard
What we didn't dress
The room heard
The unmade rest
If plaster could
It wouldn't guess
The room heard
And it kept

[Bridge]
I don't need the hallway talking
I don't need the street to know
If this place can hold the honest
That's enough to go

[Final Chorus]
The room heard
What we didn't dress
The room heard
The unmade rest
If plaster could
It wouldn't guess
The room heard
And it kept

[End]
```

Character count: 1015 of 5000.

### Style of Music

contemporary R&B, warm live-leaning midtempo, smooth English male vocal, nylon guitar texture, soft percussion, private-room mix

Character count: 128 of 1000.

### Exclude Styles

Spanish-language vocals, whispered bedroom vocal, dark trap

Character count: 59.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 52 |
| Style Influence | 78 |
| Audio Influence | 25 |
| Duration        | Custom 3:25 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: lyrics, style, exclude, title, Male, Write, Custom **3:25**, Weirdness **52**, Style Influence **78**. Credits before this song: **1,480**.

Tried compass upload `/Users/wufei2/Music/ai_music-reference-corpus/media/35416504/source.flac` via **+ Audio → Upload**. File chooser timed out (`TimeoutError: fileChooser.setFiles: Timeout 30000ms exceeded.`). No recording-match toast. Did not trim, pitch-shift, or retry-evade. Per standing rule, Create without that file.

Prompt-only Create submitted once. Credits **1,480 → 1,470**. Pair (g001):

- https://suno.com/song/ed00d949-3655-4e55-ac3a-2649811b532c
- https://suno.com/song/821c7f2c-1798-4328-89a6-44a54df2e52e

Advanced v5.5, Male, Write, Custom 3:25, W52, SI78, no audio. No download. Listening pending.

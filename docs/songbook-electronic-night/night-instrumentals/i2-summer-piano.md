# i2-summer-piano

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **Noon Window**. Compass upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.


## Status

| Field                      | Value                                                             |
| -------------------------- | ----------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                           |
| Working code               | i2-summer-piano                                                   |
| Working title              | Noon Window                                                          |
| Lane                       | night-instrumentals · piano family                                |
| Format                     | Instrumental; original piano-led piece                            |
| Target duration            | 3:00–3:40                                                         |
| Suno model                 | v5.5                                                              |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover            |
| Audio Influence (starting) | about 25                                                          |
| Authorization basis        | No Create authorization yet. Probe pair is v1 + i4. |

## Creative Direction

纯音乐车道的白天暖色：电影感，但不走《After the Last Silence》那种苦。指南针是已下载的菊次郎《Summer》斯坦威钢琴版——借暖触键、开阔音区和阳光感，**不保留原旋律**（这是名曲，泄漏风险高，Audio Influence 必须低）。

清单标题写的是钢琴版，不是电影原声带母带。演奏者在清单里未记录。

后续会话写**新原创**旋律。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名、电影名或艺术家姓名。

## Core palette

- 更暖的钢琴触键，音区可以比 I1 更开
- 极轻的暖色（一层木管或很薄的弦）只作阳光，不作高潮机器
- 白天、户外暖；不要 I1 的密室夜，不要 I3 的风里长句
- 无鼓、无人声；动态比 I1 更舒展，仍克制

## Reference Evidence

| Evidence                 | Value                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/1867107328/source.mp3`               |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/1867107328/manifest.json`            |
| Audio SHA-256            | `16b3321a4d5f694a67dcb28ab0530b7f0f6ffde3176c9e3d93b5971c382c6794`                        |
| Manifest SHA-256         | `ab9f4692329829fae6b86f0af6157b588a48e73183f218598656adf9c151e17a`                        |
| Technical format         | MP3, 44.1 kHz, stereo, 145.947 s, ~320 kbps                                               |
| Catalog title            | Summer (《菊次郎的夏天》电影主题曲斯坦威钢琴版)                                           |
| Catalog artist           | （清单未记录演奏者）                                                                      |
| Netease id               | 1867107328                                                                                |
| Completeness             | Full file (not a 30 s preview)                                                            |
| Rights basis in manifest | 未记录。本文件不把它写成已授权声明。                                                      |
| How to use               | Compass for warmth and space only. Create, not Cover. Do not retain the reference melody. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律（尤其不要复述 Summer 主题）
- 不走 Cover / 高 Audio Influence
- 不上传卡农、天空之城、River Flows、坂本、Call of Silence
- 无人声、无戏剧大提琴主导
- 不要写成 I1 的室内夜反复动机
- Style 栏不写曲名、电影名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。白天暖钢琴是这首的脸。薄暖色可以有，但不能长成 I5 的风景电子垫，也不能长成 I4 的 nu-jazz 鼓。

同车道兄弟：

- `docs/songbook-electronic-night/night-instrumentals/i1-night-piano.md`
- `docs/songbook-electronic-night/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook-electronic-night/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook-electronic-night/night-instrumentals/i5-windy-hill.md`


## Suno Package p001 — Noon Window

Lyrics: Instrumental section map (no sung vocals). Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: warm piano, daylight]

[Verse: open-register piano, original melody]

[Chorus: slightly brighter, thin sunlight color]

[Verse 2: still piano-led]

[Final Chorus: gentle unforced lift]

[Outro: warmth remains, no drums]

[End]
```

Character count: 248 of 5000.

### Style of Music

acoustic instrumental, grand piano, warm open-register daylight, outdoor air, original lyrical melody, gentle unforced dynamics, thin woodwind sunlight halo

Character count: 156 of 1000.

### Exclude Styles

drums, vocals, dark cello

Character count: 25.

| Control | Value |
|---|---|
| Model | v5.5 |
| Lyrics mode | Instrumental |
| Vocal gender | n/a (instrumental) |
| Weirdness | 44 |
| Style Influence | 78 |
| Audio Influence | 25 |
| Duration | Custom 3:20 |
| Voice / Inspo | None |
| Transport | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Compass upload flagged existing recording. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,810 → 1,800**. Pair (g001):

- https://suno.com/song/58c7e1e4-5232-4ea9-babc-898325430823
- https://suno.com/song/4a84396b-8557-48f8-864e-9f956d86c9c9

No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`58c7e1e4-5232-4ea9-babc-898325430823`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,720 → 1,710**. Pair (g002):

- https://suno.com/song/f9f2b7b7-9125-4b61-88a7-d71b2a61fbff
- https://suno.com/song/a0677e5e-c9f4-45eb-b757-3108612d9b56

Advanced v5.5, Instrumental, Custom 3:20, W44, SI78, Inspo AI25. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

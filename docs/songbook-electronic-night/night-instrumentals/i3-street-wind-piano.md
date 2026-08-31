# i3-street-wind-piano

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **Walking Air**. Compass upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.


## Status

| Field                      | Value                                                             |
| -------------------------- | ----------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                           |
| Working code               | i3-street-wind-piano                                              |
| Working title              | Walking Air                                                          |
| Lane                       | night-instrumentals · piano family                                |
| Format                     | Instrumental; original piano-led piece                            |
| Target duration            | 3:40–4:20（三首钢琴里可以略长）                                   |
| Suno model                 | v5.5                                                              |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover            |
| Audio Influence (starting) | about 25                                                          |
| Authorization basis        | No Create authorization yet. Probe pair is v1 + i4. |

## Creative Direction

纯音乐车道的风里走：长句、抒情、户外空气，但不是 I2 的阳光。指南针是已下载的《风居住的街道》无损文件——借长乐句和空气感，**不保留原旋律**。

演奏者在清单里未记录。参考曲约 4:46；我们的歌可以略长于 I1/I2，仍不要做成《After the Last Silence》那种 4:55 戏剧弧。

后续会话写**新原创**旋律。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名或艺术家姓名。

## Core palette

- 抒情钢琴，乐句比 I1 长，比 I2 少阳光
- 一点空气垫，像风，不是鼓，也不是弦乐高潮
- 步行感；户外，但偏清、偏薄
- 无鼓、无人声；动态有起伏，仍以钢琴为连续主奏

## Reference Evidence

| Evidence                 | Value                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/29539350/source.flac`                     |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/29539350/manifest.json`                   |
| Audio SHA-256            | `7cb195c90774e03a984f0f3b7bef8d31ea36b130927929cdc6b66036763fd4e4`                             |
| Manifest SHA-256         | `4f953e0bafc7f44a8eea093e6d46aac9c972da97f2cf4fdec907338add440d09`                             |
| Technical format         | FLAC, 44.1 kHz, stereo, 285.961 s, lossless                                                    |
| Catalog title            | 风居住的街道                                                                                   |
| Catalog artist           | （清单未记录演奏者）                                                                           |
| Netease id               | 29539350                                                                                       |
| Completeness             | Full file                                                                                      |
| Rights basis in manifest | 未记录。本文件不把它写成已授权声明。                                                           |
| How to use               | Compass for phrase length and air only. Create, not Cover. Do not retain the reference melody. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 不上传卡农、天空之城、River Flows、坂本、Call of Silence
- 无人声；空气垫不要变成 I5 的风景电子主脸
- 不要写成 I1 的密室反复，也不要写成 I2 的白天暖色
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。长句+风是这首的脸。不要把 I5 的宽电子垫写成主奏，也不要借用 I4 的黑胶鼓。

同车道兄弟：

- `docs/songbook-electronic-night/night-instrumentals/i1-night-piano.md`
- `docs/songbook-electronic-night/night-instrumentals/i2-summer-piano.md`
- `docs/songbook-electronic-night/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook-electronic-night/night-instrumentals/i5-windy-hill.md`


## Suno Package p001 — Walking Air

Lyrics: Instrumental section map (no sung vocals). Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: piano, outdoor air]

[Verse: long lyrical phrases, walking]

[Chorus: air pad like wind, piano still lead]

[Verse 2: longer line, muted outdoor]

[Final Chorus: gentle rise, no drums]

[Outro: walking air thins]

[End]
```

Character count: 241 of 5000.

### Style of Music

acoustic instrumental, lyrical continuous piano lead, strolling long phrases, light wind-like air pad, muted outdoor air, gentle dynamics

Character count: 137 of 1000.

### Exclude Styles

drums, vocals, boom-bap

Character count: 23.

| Control | Value |
|---|---|
| Model | v5.5 |
| Lyrics mode | Instrumental |
| Vocal gender | n/a (instrumental) |
| Weirdness | 58 |
| Style Influence | 72 |
| Audio Influence | 25 |
| Duration | Custom 4:00 |
| Voice / Inspo | None |
| Transport | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Compass upload flagged existing recording. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,800 → 1,790**. Pair (g001):

- https://suno.com/song/635ede9f-4bbb-45a2-9c1f-1bcc5cd61ecf
- https://suno.com/song/4c23457b-3b3c-44d2-9af5-0a242bb25752

No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`635ede9f-4bbb-45a2-9c1f-1bcc5cd61ecf`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,710 → 1,700**. Pair (g002):

- https://suno.com/song/a8e15e2a-9e1e-4c5b-9358-a5d0c2937407
- https://suno.com/song/f291d91d-cd99-4eb9-97e1-6a017520af88

Advanced v5.5, Instrumental, Custom 4:00, W58, SI72, Inspo AI25. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

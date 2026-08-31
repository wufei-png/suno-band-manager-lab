# i1-night-piano

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **Lamp Left On**. Compass upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.


## Status

| Field                      | Value                                                             |
| -------------------------- | ----------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                           |
| Working code               | i1-night-piano                                                    |
| Working title              | Lamp Left On                                                          |
| Lane                       | night-instrumentals · piano family                                |
| Format                     | Instrumental; original piano-led piece                            |
| Target duration            | 3:20–4:00                                                         |
| Suno model                 | v5.5                                                              |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover            |
| Audio Influence (starting) | about 25                                                          |
| Authorization basis        | No Create authorization yet. Probe pair is v1 + i4. |

## Creative Direction

纯音乐车道的室内夜：近、动机反复、关在房间里。指南针是已下载的《夜的钢琴曲五》——借触键、踏板、反复动机的亲密感，**不保留原旋律**。

这不是《After the Last Silence》。那首是钢琴+大提琴的戏剧室内乐，且仍在另一条实验里。这首不要大提琴，不要那种高潮机器。

后续会话写**新原创**动机。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名或艺术家姓名。

## Core palette

- 独奏或近独奏三角钢琴，近距离拾音，自然踏板
- 反复动机，关在室内夜；动态克制
- 无鼓、无人声、无哼唱、无合唱
- 无大提琴、无戏剧弦乐堆叠（那是另一首歌的脸）

## Reference Evidence

| Evidence                 | Value                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/3409693553/source.mp3`              |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/3409693553/manifest.json`           |
| Audio SHA-256            | `9cfc14199df37555f2b311d2fdb8dacd3a92e97c00b2b3ae0d234d5e061e4f4a`                       |
| Manifest SHA-256         | `d050ba9d85b73e1c57a275707ca13bb2d9340786fd1f44dbdcd8338745b72014`                       |
| Technical format         | MP3, 44.1 kHz, stereo, 156.891 s, ~192 kbps                                              |
| Catalog title            | 夜的钢琴曲五                                                                             |
| Catalog artist           | （清单未记录演奏者）                                                                     |
| Netease id               | 3409693553                                                                               |
| Completeness             | Full file (not a 30 s preview)                                                           |
| Rights basis in manifest | 未记录。本文件不把它写成已授权声明。                                                     |
| How to use               | Compass for touch and space only. Create, not Cover. Do not retain the reference melody. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 不上传卡农、天空之城、River Flows、坂本《Merry Christmas Mr. Lawrence》、Call of Silence
- 无人声、无大提琴主导
- 不要写成 I2 的白天暖色，也不要写成 I3 的长句户外风
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。室内夜+反复动机是这首的脸。不要和 I2/I3 共用同一套空间描述，不要借用 I4 的鼓点。

同车道兄弟：

- `docs/songbook-electronic-night/night-instrumentals/i2-summer-piano.md`
- `docs/songbook-electronic-night/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook-electronic-night/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook-electronic-night/night-instrumentals/i5-windy-hill.md`


## Suno Package p001 — Lamp Left On

Lyrics: Instrumental section map (no sung vocals). Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: close piano, night, sparse]

[Verse: repeating motif, natural pedal]

[Chorus: motif slightly fuller, still solo piano]

[Verse 2: quieter, indoor]

[Final Chorus: restrained lift, no drums]

[Outro: motif withdraws]

[End]
```

Character count: 245 of 5000.

### Style of Music

acoustic instrumental, solo grand piano, close-mic indoor night, repeating motif, natural pedal, restrained dynamics, intimate room

Character count: 131 of 1000.

### Exclude Styles

drums, vocals, cello lead

Character count: 25.

| Control | Value |
|---|---|
| Model | v5.5 |
| Lyrics mode | Instrumental |
| Vocal gender | n/a (instrumental) |
| Weirdness | 40 |
| Style Influence | 80 |
| Audio Influence | 25 |
| Duration | Custom 3:40 |
| Voice / Inspo | None |
| Transport | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Compass upload flagged existing recording. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,820 → 1,810**. Pair (g001):

- https://suno.com/song/948b8d9e-2618-4c4a-b80b-259751f7c4a8
- https://suno.com/song/fa82cd00-2ad3-47aa-a699-b835530c1993

No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`948b8d9e-2618-4c4a-b80b-259751f7c4a8`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,730 → 1,720**. Pair (g002):

- https://suno.com/song/82145ef4-dfcf-4beb-a3d8-5befa1350333
- https://suno.com/song/bbc5dc51-c2ba-4b62-8515-da3e0f1a9a92

Advanced v5.5, Instrumental, Custom 3:40, W40, SI80, Inspo AI25. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

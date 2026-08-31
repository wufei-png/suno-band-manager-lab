# i7-long-way-back

> **LATEST STATE: p001 prompt-only Create submitted. Listening pending.**
>
> Working title **The Long Way Back**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p001 generated prompt-only; listening pending |
| Provider status            | g001 submitted prompt-only; compass did not attach |
| Listening status           | g001 pair generated; listening pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | i7-long-way-back |
| Working title              | The Long Way Back |
| Lane                       | night-instrumentals · lounge path |
| Format                     | Instrumental; original chill lounge path |
| Target duration            | 2:50–3:25 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | n/a (instrumental) |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

纯音乐车道的安静路：走路吉他和钢琴，旅程感，不是街道长句风（那是 I3），也不是开阔的坡（那是 I5）。指南针是 Capo Productions《Journey》——借平静路上的 lounge，**不保留原旋律**。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 走路吉他+钢琴，暖贝斯，平静脉冲
- 室内路径；无人声、不要重鼓
- 不要独奏音乐会钢琴当唯一脸

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/16846088/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/16846088/manifest.json` |
| Audio SHA-256                  | `7a8f133a878521d61f06fa93449f63254947414e3fb2dafd2a6e9247e97b611c` |
| Manifest SHA-256               | `400a052a034f6fc59bf55899e8ed45d37217da53a2d64cc09b9d6645c9fdff2d` |
| Technical format               | MP3, 44.1 kHz, stereo, 180.201 s, ~320 kbps |
| Catalog title / artist / album | Journey · Capo Productions · Serenity |
| Netease id                     | 16846088 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 无人声
- 不要写成 I3 户外风或 I5 开阔垫
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。安静路上的 lounge 是这首的脸。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/night-instrumentals/i1-night-piano.md`
- `docs/songbook/night-instrumentals/i2-summer-piano.md`
- `docs/songbook/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook/night-instrumentals/i5-windy-hill.md`
- `docs/songbook/night-instrumentals/i6-borrowed-daylight.md`
- `docs/songbook/night-instrumentals/i8-city-after-twelve.md`
- `docs/songbook/night-instrumentals/i9-rain-on-glass.md`
- `docs/songbook/night-instrumentals/i10-again-later.md`

## Suno Package p001 — The Long Way Back

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: walking guitar, calm piano]

[Verse: journey pulse, warm bass]

[Chorus: path opens, still lounge]

[Verse 2: guitar and piano trade]

[Final Chorus: longer walk, no drums stacked]

[Outro: path thins]

[End]
```

Character count: 230 of 5000.

### Style of Music

chill lounge instrumental, walking guitar and piano, calm journey pulse, warm bass, indoor path

Character count: 95 of 1000.

### Exclude Styles

vocals, heavy drums, solo concert piano

Character count: 39.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 48 |
| Style Influence | 78 |
| Audio Influence | 25 |
| Duration        | Custom 3:10 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: style, exclude, title, Instrumental, Custom **3:10**, Weirdness **48**, Style Influence **78**. Credits before this song: **1,460**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/16846088/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,460 → 1,450**. Pair (g001):

- https://suno.com/song/c8c1509d-0393-45db-a973-4f127e611e3a
- https://suno.com/song/a1430d35-b004-4c41-a599-096c5a5e5b30

Advanced v5.5, Instrumental, Custom 3:10, W48, SI78, no audio. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

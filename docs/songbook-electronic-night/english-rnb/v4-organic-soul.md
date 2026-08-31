# v4-organic-soul

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **Soft Harm**. Compass upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.


## Status

| Field                      | Value                                                                                         |
| -------------------------- | --------------------------------------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                                                       |
| Working code               | v4-organic-soul                                                                               |
| Working title              | Soft Harm                                                                                      |
| Lane                       | english-rnb（邻里：有机男声灵魂，不在 Stevie 正中）                                           |
| Format                     | English male vocal; original organic soul                                                     |
| Target duration            | 3:30–4:10（参考曲约 7:06；**不要**跟原曲时长走）                                              |
| Suno model                 | v5.5                                                                                          |
| Provider operation         | Create + low Audio Influence; not Cover                                                       |
| Vocal                      | Male; grit and chest more than Stevie polish                                                  |
| Audio Influence (starting) | about 25 on the Kiwanuka file only                                                            |
| Authorization basis        | No Create authorization yet. Probe pair is v1 + i4. |

## Creative Direction

这是人声车道里从 Stevie 向旁走的第一步：有机男声灵魂。主音频指南针是 Michael Kiwanuka《Love & Hate》——真人编制、砂砾、空间可以大——只借编制和声底，不借 7 分钟高潮结构，不借旋律，不借歌词。

Paolo Nutini《Iron Sky》**只当文字质地**（砂砾、张力、嗓子的咬），**不上传**。不要把它写成钢琴颂歌，以免撞上纯音乐车道的钢琴脸。

后续会话写的是**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名。

## Core palette

- 真人鼓、贝斯（不是 808 主导）
- 风琴 / Hammond 类质地；弦乐只作光晕，不当主奏，也不做长篇史诗堆叠
- 男声更沙、更胸腔，少 V1–V3 的抛光
- 结构收在 3:30–4:10；允许一次清楚的升起，不要复制参考曲的长尾

## Reference Evidence

### Primary audio (upload compass)

| Evidence                       | Value                                                                                                                            |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/409004560/source.m4a`                                                       |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/409004560/manifest.json`                                                    |
| Audio SHA-256                  | `17a6addd3965201f4d02c158a955192efd97d6c9127f4c8d03eafd6cb255678e`                                                               |
| Manifest SHA-256               | `c1e71d89debcb04d6e44575f261651b02298c2bdff8439ca99c0d357e624aaa7`                                                               |
| Technical format               | M4A, AAC, 48 kHz, stereo, 426.282 s                                                                                              |
| Catalog title / artist / album | Love & Hate · Michael Kiwanuka, Wired Strings · Love & Hate                                                                      |
| Netease id                     | 409004560                                                                                                                        |
| Completeness                   | Full file. Manifest records a replaced 30 s preview (`source.mp3`). Use `source.m4a` only.                                       |
| Retrieval note                 | Manifest `provider` is bilibili (`BV1c34y167by`); duration matches the known song length. This is not claimed as a label master. |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                                                                             |
| How to use                     | Compass only. Create, not Cover. Do not retain melody, lyrics, or the 7-minute arc.                                              |

本地 `source.m4a` 哈希与清单一致。

### Text-only color (do not upload)

| Evidence                       | Value                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------- |
| Audio (do not upload)          | `/Users/wufei2/Music/ai_music-reference-corpus/media/28391491/source.m4a`    |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/28391491/manifest.json` |
| Audio SHA-256                  | `601ed4e57943ed352dd86a6f648b33f57c081fc5d1cec969c305b06f50be3ff5`           |
| Catalog title / artist / album | Iron Sky · Paolo Nutini · Caustic Love                                       |
| Role                           | Grit / tension in prose only. Not a second reference-audio upload.           |

## Exclusions

- 不保留任一首参考的旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不上传 Iron Sky
- 不把这首写成 Stevie 抛光 R&B，也不写成钢琴颂歌
- 不跟 7 分钟原曲时长或长尾高潮走
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。真人鼓和风琴是这首的脸；不要借给 V1–V3。不要把纯音乐车道的钢琴独奏当主奏。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v1-bright-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v5-alt-rnb.md`


## Suno Package p001 — Soft Harm

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: tender]
[Verse 1]
I can hold you like a Sunday
And still leave a mark
Your name is honey in the hallway
And thunder in the dark

[Pre-Chorus]
We don't need a villain
We don't need a saint
Just the truth of how we break
And how we wait

[Chorus]
It's a soft harm
The kind that stays
A gentle hand
A heavier day
I don't need a verdict
I don't need a crown
Just the room where love and trouble
Sit down

[Verse 2]
I keep reaching for the warmer word
Then I tell the colder one
Both of them are honest
Neither one can make this undone

[Pre-Chorus]
We don't need a villain
We don't need a saint
Just the truth of how we break
And how we wait

[Chorus]
It's a soft harm
The kind that stays
A gentle hand
A heavier day
I don't need a verdict
I don't need a crown
Just the room where love and trouble
Sit down

[Bridge]
If we last, it won't be pretty
If we don't, it won't be clean
I can love you with the lights on
And still know what the dark has been

[Final Chorus]
It's a soft harm
The kind that stays
A gentle hand
A heavier day
I don't need a verdict
I don't need a crown
Just the room where love and trouble
Sit down

[Outro]
A gentle hand
A heavier day
Love and trouble
Sit down

[End]
```

Character count: 1195 of 5000.

### Style of Music

organic soul, warm live-band intimacy, gritty chest male vocal, live drums and bass guitar, Hammond organ texture, small string halo, one rise then settle

Character count: 154 of 1000.

### Exclude Styles

808 trap drums, polished auto-tune pop vocal, trailer brass

Character count: 59.

| Control | Value |
|---|---|
| Model | v5.5 |
| Lyrics mode | Manual |
| Vocal gender | Male |
| Weirdness | 57 |
| Style Influence | 73 |
| Audio Influence | 25 |
| Duration | Custom 3:50 |
| Voice / Inspo | None |
| Transport | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Compass upload flagged existing recording. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,840 → 1,830**. Pair (g001):

- https://suno.com/song/a0259d8a-fe15-4896-b603-f8b994972e79
- https://suno.com/song/abc41658-9838-4d88-b24b-f1b58c44c771

No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`a0259d8a-fe15-4896-b603-f8b994972e79`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,750 → 1,740**. Pair (g002):

- https://suno.com/song/8cab6d61-fe8d-4179-a33d-0a9b6b978908
- https://suno.com/song/219c57dc-365f-46b9-9d93-e8468ff7bb87

Advanced v5.5, Male, Write, Custom 3:50, W57, SI73, Inspo AI25. No download. Listening pending.

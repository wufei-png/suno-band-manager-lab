# v7-quiet-proof

> **LATEST STATE: p001 prompt-only Create submitted. Listening pending.**
>
> Working title **The Quiet Proof**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p001 generated prompt-only; listening pending |
| Provider status            | g001 submitted prompt-only; compass did not attach |
| Listening status           | g001 pair generated; listening pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | v7-quiet-proof |
| Working title              | The Quiet Proof |
| Lane                       | english-rnb |
| Format                     | English male vocal; original contemporary R&B |
| Target duration            | 3:00–3:25 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | Male, smooth contemporary R&B; close, intimate, not showy |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

这是人声车道里「小处就能证明」的一首：亲密、近、不是拿到街上炫耀。指南针是 Stevie Hoang《Little Things》的制作温度——更成熟、更贴——只借温度，不借歌名、不借旋律、不借歌词。

不要写成 V1 的公开亮处，也不要踩 V3 的走廊灯/天气问句。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 近距离中速，软鼓，Rhodes / 暖键盘
- 男声贴、顺滑，少炫耀
- 小房间混音；钩子是「quiet proof」，不要写 little things

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/509330286/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/509330286/manifest.json` |
| Audio SHA-256                  | `9e743d85070cf4e8115156286a57614ddf0235f03a58c7d5ad5f67e8e7526dc6` |
| Manifest SHA-256               | `bf9982272d7f5ff387b658a2a45fdfaa5dbb07a4dd723383d0cf6cbe07ed6430` |
| Technical format               | MP3, 44.1 kHz, stereo, 252.427 s, ~320 kbps |
| Catalog title / artist / album | Little Things · Stevie Hoang · Undiscovered |
| Netease id                     | 509330286 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不把这首写成 V1 出门或 V6 的放下
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。小处亲密是这首的脸。不要和 V6 的决心或 V10 的房间窃听感复制粘贴乐器表。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/english-rnb/v1-bright-rnb.md`
- `docs/songbook/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook/english-rnb/v4-organic-soul.md`
- `docs/songbook/english-rnb/v5-alt-rnb.md`
- `docs/songbook/english-rnb/v6-fine-from-here.md`
- `docs/songbook/english-rnb/v8-one-more-beat.md`
- `docs/songbook/english-rnb/v9-still-short.md`
- `docs/songbook/english-rnb/v10-room-heard.md`

## Suno Package p001 — The Quiet Proof

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: close]
[Verse 1]
You fold the receipt along the crease
Like it matters how it sits
Two spoons in the same warm water
That's the whole of it

[Pre-Chorus]
No crowd
No speech
Just proof
In reach

[Chorus]
The quiet proof
Is how you stay
The quiet proof
Is Tuesday's plate
Not a show
Not a parade
The quiet proof
Is how you stay

[Verse 2]
You leave the speaker on the floor
So the next room can sleep
I learn your coffee by the sound
Before I even see

[Pre-Chorus]
No crowd
No speech
Just proof
In reach

[Chorus]
The quiet proof
Is how you stay
The quiet proof
Is Tuesday's plate
Not a show
Not a parade
The quiet proof
Is how you stay

[Bridge]
I used to want a louder kind
Something I could point to
Now I keep the smaller signs
And I point them back to you

[Final Chorus]
The quiet proof
Is how you stay
The quiet proof
Is Tuesday's plate
Not a show
Not a parade
The quiet proof
Is how you stay

[End]
```

Character count: 913 of 5000.

### Style of Music

contemporary R&B, close intimate midtempo, smooth near male vocal, soft drums, warm Rhodes keys, small-room mix

Character count: 111 of 1000.

### Exclude Styles

daylight guitar chops, dark trap 808s, choir

Character count: 44.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 51 |
| Style Influence | 79 |
| Audio Influence | 25 |
| Duration        | Custom 3:15 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: lyrics, style, exclude, title, Male, Write, Custom **3:15**, Weirdness **51**, Style Influence **79**. Credits before this song: **1,510**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/509330286/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,510 → 1,500**. Pair (g001):

- https://suno.com/song/83421253-918a-46c4-89bb-f1bf3328f870
- https://suno.com/song/1bd0ee63-a324-4d96-9cff-a1cf297ad16c

Advanced v5.5, Male, Write, Custom 3:15, W51, SI79, no audio. No download. Listening pending.

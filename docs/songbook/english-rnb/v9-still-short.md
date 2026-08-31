# v9-still-short

> **LATEST STATE: p002 quieter-drum Inspo Create submitted. Listening vs g001 pending.**
>
> Working title **Still Short**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p002 quieter-drum Inspo generated; listen vs g001 pending |
| Provider status            | g002 submitted; own g001 as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | v9-still-short |
| Working title              | Still Short |
| Lane                       | english-rnb |
| Format                     | English male vocal; original contemporary R&B |
| Target duration            | 2:35–3:05 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | Male; closer dry contemporary R&B chest; not whisper, not Kiwanuka grit |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

这是人声车道从 Stevie 旁走的当代邻居：差一口气，不是卧室 alt-R&B（那是 V5），也不是有机灵魂（那是 V4）。指南针是 Aamir《Never Enough》的制作温度——当代、略忧郁、干——只借温度，不借歌名、不借旋律、不借歌词。不要写 never enough。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 当代底鼓，弱音吉他，干室内混音
- 男声近、胸腔、不是气声主导
- 结构要紧，贴近参考曲长度，不要 V4 长弧

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/2622571512/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/2622571512/manifest.json` |
| Audio SHA-256                  | `436a7ff5b1f8250a0615bf86d50d18fef47639b009fb1331b06d8f6603f029d1` |
| Manifest SHA-256               | `71ff3721db46a4ad945c4756d1b803063d8b819c41bf99803afc650ce494a808` |
| Technical format               | MP3, 44.1 kHz, stereo, 183.750 s, ~320 kbps |
| Catalog title / artist / album | Never Enough · Aamir · Never Enough |
| Netease id                     | 2622571512 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不写成 V5 的薄气声或不发送，不写成 V4 的风琴大厅
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。当代「还差一点」是这首的脸。不要和 V10 的现场/尼龙吉他口袋复制粘贴。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/english-rnb/v1-bright-rnb.md`
- `docs/songbook/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook/english-rnb/v4-organic-soul.md`
- `docs/songbook/english-rnb/v5-alt-rnb.md`
- `docs/songbook/english-rnb/v6-fine-from-here.md`
- `docs/songbook/english-rnb/v7-quiet-proof.md`
- `docs/songbook/english-rnb/v8-one-more-beat.md`
- `docs/songbook/english-rnb/v10-room-heard.md`

## Suno Package p001 — Still Short

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: dry]
[Verse 1]
The playlist stops one song too soon
The charger dies at nine
I keep a tab I never send
And call that keeping time

[Pre-Chorus]
Almost there
Almost true
Always less
Than I meant to

[Chorus]
Still short
Of the whole of you
Still short
Of the night I drew
I fill the gap
With something new
Still short
And I do

[Verse 2]
Blue light counts a weaker bar
I tell it not to show
I can want a finished thing
And live with almost, though

[Pre-Chorus]
Almost there
Almost true
Always less
Than I meant to

[Chorus]
Still short
Of the whole of you
Still short
Of the night I drew
I fill the gap
With something new
Still short
And I do

[Bridge]
Not a speech about the missing
Just the measure in the dark
I can hold a smaller portion
And still feel the mark

[Final Chorus]
Still short
Of the whole of you
Still short
Of the night I drew
I fill the gap
With something new
Still short
And I do

[End]
```

Character count: 915 of 5000.

### Style of Music

contemporary R&B, melancholic modern groove, closer dry male chest vocal, contemporary kick, muted guitar, indoor mix

Character count: 117 of 1000.

### Exclude Styles

whispered bedroom vocal, Hammond organ, vinyl boom-bap

Character count: 54.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 54 |
| Style Influence | 76 |
| Audio Influence | 25 |
| Duration        | Custom 2:50 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: lyrics, style, exclude, title, Male, Write, Custom **2:50**, Weirdness **54**, Style Influence **76**. Credits before this song: **1,490**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/2622571512/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,490 → 1,480**. Pair (g001):

- https://suno.com/song/5e984368-847d-43c1-bc4e-03d5aa7b9ce3
- https://suno.com/song/95bc66b9-719d-4e36-bf09-c3727d3e92a0

Advanced v5.5, Male, Write, Custom 2:50, W54, SI76, no audio. No download. Listening pending.

## Suno Package p002 — Still Short (quieter drums)

Same lyrics as p001. User feedback: g001 drums hit too hard. Displaced `contemporary kick` with a recessed kick sitting behind the vocal. Own g001 as Inspo / Audio Influence 25, not Cover. Style prompt validated `pass`.

### Style of Music

contemporary R&B, melancholic modern groove, closer dry male chest vocal, soft recessed kick, quiet drums behind the vocal, muted guitar, indoor mix

Character count: 148 of 1000.

### Exclude Styles

whispered bedroom vocal, slamming kick, pounding drums

Character count: 54.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 54 |
| Style Influence | 78 |
| Audio Influence | 25 |
| Duration        | Custom 2:50 |
| Voice / Inspo   | Inspo of own g001 `5e984368-847d-43c1-bc4e-03d5aa7b9ce3` |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + Inspo) |

## Probe Create p002 — 2026-08-18

p002 quieter-drum package. Attached own *Still Short* via **+ Audio → Browse**, switched Cover → **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,360 → 1,350**. Pair (g002):

- https://suno.com/song/3b41828a-8029-46a8-b86f-117b640b7df8
- https://suno.com/song/1d3f183f-1e03-44c4-8aaa-df946fcabd26

Advanced v5.5, Male, Write, Custom 2:50, W54, SI78, Inspo AI25. No download. Listening vs g001 pending.

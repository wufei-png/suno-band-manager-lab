# v8-one-more-beat

> **LATEST STATE: p001 prompt-only Create submitted. Listening pending.**
>
> Working title **One More Beat**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p001 generated prompt-only; listening pending |
| Provider status            | g001 submitted prompt-only; compass did not attach |
| Listening status           | g001 pair generated; listening pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | v8-one-more-beat |
| Working title              | One More Beat |
| Lane                       | english-rnb |
| Format                     | English male vocal; original contemporary R&B |
| Target duration            | 2:50–3:20 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | Male, smooth contemporary R&B; urgent chest, present-tense |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

这是人声车道里「当下身体里的紧」：现在时、脉搏、不要事后后悔。指南针是 Stevie Hoang《Heart Stops Beating》的制作温度——更当代、更贴身体——只借温度，不借歌名、不借旋律、不借歌词。

不要写成 V2 的已经知道，也不要写 heart stops beating。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 中上速度、更紧的鼓、合成贝斯
- 胸腔男声、紧迫但仍是唱
- 近室内夜；钩子短：one more beat

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/2648009449/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/2648009449/manifest.json` |
| Audio SHA-256                  | `7f5515f94f0786160586d0505a5b017202a5d831d3037523553b593bafeea410` |
| Manifest SHA-256               | `9c01e930a3b3477d4c566fa7e489a4bdcc254362cc8db82b827d910651b37851` |
| Technical format               | MP3, 44.1 kHz, stereo, 189.225 s, ~320 kbps |
| Catalog title / artist / album | Heart Stops Beating · Stevie Hoang · Timeless |
| Netease id                     | 2648009449 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不把这首写成 V5 的克制不发送，或 V6 的已经没事
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。现在时的身体紧是这首的脸。不要和 V9 的「差一口气」共用同一套干室内 alt 味道。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/english-rnb/v1-bright-rnb.md`
- `docs/songbook/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook/english-rnb/v4-organic-soul.md`
- `docs/songbook/english-rnb/v5-alt-rnb.md`
- `docs/songbook/english-rnb/v6-fine-from-here.md`
- `docs/songbook/english-rnb/v7-quiet-proof.md`
- `docs/songbook/english-rnb/v9-still-short.md`
- `docs/songbook/english-rnb/v10-room-heard.md`

## Suno Package p001 — One More Beat

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: urgent]
[Verse 1]
Your pulse is loud against my wrist
The kitchen tile is cold
I count to four and start again
Like time might do what it's told

[Pre-Chorus]
Don't move yet
Don't speak yet
Let the room
Hold still

[Chorus]
One more beat
Stay in this
One more beat
Don't let it miss
If the night
Is only this
One more beat
Then this

[Verse 2]
The fridge hums like a second clock
Your shoulder finds my chest
I don't need a bigger night
I need this not to rest

[Pre-Chorus]
Don't move yet
Don't speak yet
Let the room
Hold still

[Chorus]
One more beat
Stay in this
One more beat
Don't let it miss
If the night
Is only this
One more beat
Then this

[Bridge]
I'm not asking for forever
I'm asking for the next
If the body keeps the promise
We can argue with the rest

[Final Chorus]
One more beat
Stay in this
One more beat
Don't let it miss
If the night
Is only this
One more beat
Then this

[End]
```

Character count: 906 of 5000.

### Style of Music

contemporary R&B, mid-up body pulse, urgent chest male vocal, tighter drums, synth bass, close indoor night

Character count: 107 of 1000.

### Exclude Styles

whispered vocals, sparse afterglow pads, choir

Character count: 46.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 53 |
| Style Influence | 77 |
| Audio Influence | 25 |
| Duration        | Custom 3:05 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: lyrics, style, exclude, title, Male, Write, Custom **3:05**, Weirdness **53**, Style Influence **77**. Credits before this song: **1,500**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/2648009449/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,500 → 1,490**. Pair (g001):

- https://suno.com/song/a6c21de3-b6ca-4c49-8964-7da1e587943f
- https://suno.com/song/835b3cc7-db41-438d-8187-b3f4147d1d9e

Advanced v5.5, Male, Write, Custom 3:05, W53, SI77, no audio. No download. Listening pending.

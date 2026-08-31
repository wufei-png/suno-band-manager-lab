# v7-pulse-goes-quiet

> **LATEST STATE: p001 g001 Create submitted (prompt-only). Listening pending.**
>
> Working title **Pulse Goes Quiet**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g001 submitted (prompt-only)                                          |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | v7-pulse-goes-quiet                                                   |
| Working title              | Pulse Goes Quiet                                                      |
| Lane                       | english-rnb                                                           |
| Format                     | English male vocal; original contemporary R&B                         |
| Target duration            | 2:50–3:20                                                             |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + low Audio Influence; not Cover                               |
| Vocal                      | Male, smooth contemporary R&B; stark chest, already-over, not urgent cling |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

人声车道里「身体先停」的一首：脉搏已经安静，嘴还没找到句子。指南针是 Stevie Hoang《Heart Stops Beating》的制作温度——更当代、贴身体——只借温度，不借歌名、不借旋律、不借歌词。

并行原树有同指南针的 *One More Beat*（现在时、再要一下脉搏、紧）。这首走反方向：已经停了，冷，承认，不要再求一拍，也不要写成第一轮 V2 的事后叙述。

后续写**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 中速偏紧的鼓，合成底盘，装饰少
- 胸腔男声，平、冷，不是恳求式的紧
- 近室内；钩子是安静下来，不要写 heart stops beating / one more beat
- 不要 V8 的旁观细节堆砌，不要 V6 的剪断动作

## Reference Evidence

| Evidence                       | Value                                                                            |
| ------------------------------ | -------------------------------------------------------------------------------- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/2648009449/source.mp3`      |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/2648009449/manifest.json`   |
| Audio SHA-256                  | `7f5515f94f0786160586d0505a5b017202a5d831d3037523553b593bafeea410`               |
| Manifest SHA-256               | `9c01e930a3b3477d4c566fa7e489a4bdcc254362cc8db82b827d910651b37851`               |
| Technical format               | MP3, 44.1 kHz, stereo, 189.225 s, ~320 kbps                                      |
| Catalog title / artist / album | Heart Stops Beating · Stevie Hoang · Timeless                                    |
| Netease id                     | 2648009449                                                                       |
| Completeness                   | Full file; duration matches catalog                                              |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                             |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.                 |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不写成并行树 *One More Beat* 的「再要一拍」
- 不写 heart stops beating
- Style 栏不写艺术家姓名或参考曲名

## Parallel-session handoff

本文件是这首在电子夜分叉上的入口。不要写入 `docs/songbook/`。同指南针的并行曲是另一首歌，禁止复制其歌词或 palette。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v6-cut-the-line.md`
- `docs/songbook-electronic-night/english-rnb/v8-what-you-walk-past.md`
- `docs/songbook-electronic-night/english-rnb/v9-talking-at-glass.md`
- `docs/songbook-electronic-night/english-rnb/v10-house-still-knows.md`

## Suno Package p001 — Pulse Goes Quiet

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: cold]
[Vocal Style: smooth]

[Verse 1]
The body went quiet first
My mouth has no sentence yet
Cold recognition lands here
The ending already set

[Pre-Chorus]
No reaching back
Already done

[Chorus]
Pulse goes quiet
No sentence yet
Pulse goes quiet
Already gone

[Verse 2]
I wait empty in the doorway
No word lined up for me to say
The air went still before I did
The moment already walked off

[Pre-Chorus]
No reaching back
Already done

[Chorus]
Pulse goes quiet
No sentence yet
Pulse goes quiet
Already gone

[Bridge]
I don't ask it to stay
It already went still

[Final Chorus]
Pulse goes quiet
No sentence yet
Pulse goes quiet
Already gone

[End]
```

Character count: 659 of 5000.

### Style of Music

contemporary R&B, stark already-over, cold restrained smooth male chest vocal, tighter drums, synth bass, sparse decoration, close indoor mix

Character count: 141 of 1000.

### Exclude Styles

urgent cling vocal, choir, daylight guitar chops

Character count: 48.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 55 |
| Style Influence | 75 |
| Audio Influence | 25 |
| Duration        | Custom 3:05 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): lyrics, style, exclude, title, Male, Write, Custom **3:05**, Weirdness **55**, Style Influence **75**. Did not use the other session's 9222 create tab. Credits before this song: **1,280**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/2648009449/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,280 → 1,270**. Pair (g001):

- https://suno.com/song/cbd7b69a-8496-41f7-90ac-2b16678f1559
- https://suno.com/song/b8f7e7e0-0549-4069-a70a-534fda7e148d

Advanced v5.5, Male, Write, Custom 3:05, W55, SI75, no audio. No download. Listening pending.

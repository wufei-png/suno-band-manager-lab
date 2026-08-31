# v9-talking-at-glass

> **LATEST STATE: p001 g001 Create submitted (prompt-only). Listening pending.**
>
> Working title **Talking at Glass**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g001 submitted (prompt-only)                                          |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | v9-talking-at-glass                                                   |
| Working title              | Talking at Glass                                                      |
| Lane                       | english-rnb（邻里：当代，不在 Stevie 正中）                           |
| Format                     | English male vocal; original contemporary R&B                         |
| Target duration            | 2:40–3:10                                                             |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + low Audio Influence; not Cover                               |
| Vocal                      | Male; dry contemporary chest; speech-adjacent verses, not whisper     |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

人声车道的当代邻居：话打在玻璃上，对方在自己的世界里。指南针是 Aamir《Never Enough》的制作温度——当代、略郁、干——只借温度，不借歌名、不借旋律、不借歌词。

并行原树有同指南针的 *Still Short*（自己还差一口气）。这首的缺口在对面听不见，不在自我不够。不要写成第一轮 V5 的卧室 alt-R&B，也不要写成 V4 的有机灵魂。

后续写**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 当代底鼓，干混音；吉他可以有，但不要弱音情歌扫弦当主脸
- 男声近、胸腔；主歌可以更像对着玻璃说，副歌仍是唱
- 结构要紧，贴近参考曲长度，不要 V4 长弧
- 不要写 never enough / still short

## Reference Evidence

| Evidence                       | Value                                                                            |
| ------------------------------ | -------------------------------------------------------------------------------- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/2622571512/source.mp3`      |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/2622571512/manifest.json`   |
| Audio SHA-256                  | `436a7ff5b1f8250a0615bf86d50d18fef47639b009fb1331b06d8f6603f029d1`               |
| Manifest SHA-256               | `71ff3721db46a4ad945c4756d1b803063d8b819c41bf99803afc650ce494a808`               |
| Technical format               | MP3, 44.1 kHz, stereo, 183.750 s, ~320 kbps                                      |
| Catalog title / artist / album | Never Enough · Aamir · Never Enough                                              |
| Netease id                     | 2622571512                                                                       |
| Completeness                   | Full file; duration matches catalog                                              |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                             |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.                 |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不写成并行树 *Still Short* 的自我不够
- 不写 never enough；不上传 Akon《Right Now (Na Na Na)》
- 不要 V5 薄气声主导，不要 V4 风琴砂砾
- Style 栏不写艺术家姓名或参考曲名

## Parallel-session handoff

本文件是这首在电子夜分叉上的入口。不要写入 `docs/songbook/`。同指南针的并行曲是另一首歌，禁止复制其歌词或 palette。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v6-cut-the-line.md`
- `docs/songbook-electronic-night/english-rnb/v7-pulse-goes-quiet.md`
- `docs/songbook-electronic-night/english-rnb/v8-what-you-walk-past.md`
- `docs/songbook-electronic-night/english-rnb/v10-house-still-knows.md`

## Suno Package p001 — Talking at Glass

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: closed]
[Vocal Style: smooth]

[Verse 1]
I talk and it hits glass
You stay in your own room
The words stop on the pane
They never make it through

[Pre-Chorus]
You don't hear
That's the miss

[Chorus]
Talking at glass
Talking at glass
You don't hear me
Talking at glass

[Verse 2]
You're in the room behind it
I watch my own mouth move twice
The pane takes every word
It gives me back the ice

[Pre-Chorus]
You don't hear
That's the miss

[Chorus]
Talking at glass
Talking at glass
You don't hear me
Talking at glass

[Bridge]
The glass is what I hit
You stay behind it still

[Final Chorus]
Talking at glass
Talking at glass
You don't hear me
Talking at glass

[End]
```

Character count: 675 of 5000.

### Style of Music

speech-adjacent verses with sung chorus, contemporary R&B, dry modern, dry chest male vocal, contemporary kick, guitar as texture, dry indoor mix

Character count: 145 of 1000.

### Exclude Styles

whispered bedroom vocal, choir, self-pity ballad

Character count: 48.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 61 |
| Style Influence | 72 |
| Audio Influence | 25 |
| Duration        | Custom 2:55 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): lyrics, style, exclude, title, Male, Write, Custom **2:55**, Weirdness **61**, Style Influence **72**. Did not use the other session's 9222 create tab. Credits before this song: **1,260**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/2622571512/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,260 → 1,250**. Pair (g001):

- https://suno.com/song/e58ab471-c48a-4f96-ac93-313ae943a3e6
- https://suno.com/song/d5052a82-820e-4924-b30c-25a907873bb0

Advanced v5.5, Male, Write, Custom 2:55, W61, SI72, no audio. No download. Listening pending.

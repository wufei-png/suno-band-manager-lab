# v8-what-you-walk-past

> **LATEST STATE: p001 g001 Create submitted (prompt-only). Listening pending.**
>
> Working title **What You Walk Past**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g001 submitted (prompt-only)                                          |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | v8-what-you-walk-past                                                 |
| Working title              | What You Walk Past                                                    |
| Lane                       | english-rnb                                                           |
| Format                     | English male vocal; original contemporary R&B                         |
| Target duration            | 3:10–3:40                                                             |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + low Audio Influence; not Cover                               |
| Vocal                      | Male, smooth contemporary R&B; observational, not sweet-intimate      |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

人声车道里「你踩过去的那些」：看见对方没接住的细节，距离比情歌更远一点。指南针是 Stevie Hoang《Little Things》的制作温度——更成熟、更贴——只借温度，不借歌名、不借旋律、不借歌词。

并行原树有同指南针的 *The Quiet Proof*（亲密、近、小处证明爱）。这首不是证明爱，是记下被走过的东西。不要写成那首的贴耳甜蜜，也不要写成第一轮 V1 的公开炫耀。

后续写**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 中速，鼓比 V7 更稀，键盘有一点暖但不要 Rhodes 情歌床
- 男声顺滑、清楚，像在指，不像在求
- 空间比 V7 略开；钩子是走过、没看见，不要写 little things / quiet proof
- 不要 V6 的剪断，不要 V7 的脉搏已停

## Reference Evidence

| Evidence                       | Value                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------ |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/509330286/source.mp3`     |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/509330286/manifest.json`  |
| Audio SHA-256                  | `9e743d85070cf4e8115156286a57614ddf0235f03a58c7d5ad5f67e8e7526dc6`             |
| Manifest SHA-256               | `bf9982272d7f5ff387b658a2a45fdfaa5dbb07a4dd723383d0cf6cbe07ed6430`             |
| Technical format               | MP3, 44.1 kHz, stereo, 252.427 s, ~320 kbps                                    |
| Catalog title / artist / album | Little Things · Stevie Hoang · Undiscovered                                    |
| Netease id                     | 509330286                                                                      |
| Completeness                   | Full file; duration matches catalog                                            |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                           |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.               |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不写成并行树 *The Quiet Proof* 的亲密证明
- 不写 little things
- Style 栏不写艺术家姓名或参考曲名

## Parallel-session handoff

本文件是这首在电子夜分叉上的入口。不要写入 `docs/songbook/`。同指南针的并行曲是另一首歌，禁止复制其歌词或 palette。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v6-cut-the-line.md`
- `docs/songbook-electronic-night/english-rnb/v7-pulse-goes-quiet.md`
- `docs/songbook-electronic-night/english-rnb/v9-talking-at-glass.md`
- `docs/songbook-electronic-night/english-rnb/v10-house-still-knows.md`

## Suno Package p001 — What You Walk Past

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Cliche detector: pass, 0 flags. Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: distant]
[Vocal Style: smooth]

[Verse 1]
The light I left is still on
The note waits on the counter
The coat I hung by the door
You walk past all three of them

[Pre-Chorus]
I'm pointing
Not proving

[Chorus]
What you walk past
What you walk past
I left it out
You don't look back

[Verse 2]
You pass the switch I left on
You pass the note left for you
You pass the sleeve on the hook
I watch you keep your distance

[Pre-Chorus]
I'm pointing
Not proving

[Chorus]
What you walk past
What you walk past
I left it out
You don't look back

[Bridge]
Not a proof of love
Just the things you miss

[Final Chorus]
What you walk past
What you walk past
I left it out
You don't look back

[End]
```

Character count: 695 of 5000.

### Style of Music

contemporary R&B, observational midtempo, clear pointing smooth male vocal, sparser drums, dry electric keys with slight warmth, slightly more open indoor space

Character count: 160 of 1000.

### Exclude Styles

sweet intimate Rhodes, choir, show-off guitar

Character count: 45.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Manual |
| Vocal gender    | Male |
| Weirdness       | 53 |
| Style Influence | 77 |
| Audio Influence | 25 |
| Duration        | Custom 3:25 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): lyrics, style, exclude, title, Male, Write, Custom **3:25**, Weirdness **53**, Style Influence **77**. Did not use the other session's 9222 create tab. Credits before this song: **1,270**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/509330286/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,270 → 1,260**. Pair (g001):

- https://suno.com/song/d8badd09-b149-4023-969c-5229d1e189e9
- https://suno.com/song/4538a1b4-891c-4d76-9688-fff31190db43

Advanced v5.5, Male, Write, Custom 3:25, W53, SI77, no audio. No download. Listening pending.

# v2-after-loss-rnb

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **After I Knew**. Compass upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.


## Status

| Field                      | Value                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                                                     |
| Working code               | v2-after-loss-rnb                                                                           |
| Working title              | After I Knew                                                                                    |
| Lane                       | english-rnb                                                                                 |
| Format                     | English male vocal; original contemporary R&B                                               |
| Target duration            | 2:30–3:00（比同车道其他歌更短）                                                             |
| Suno model                 | v5.5                                                                                        |
| Provider operation         | Create + low Audio Influence; not Cover                                                     |
| Vocal                      | Male, smooth contemporary R&B; closer, less showy                                           |
| Audio Influence (starting) | about 25                                                                                    |
| Authorization basis        | No Create authorization yet. Probe pair is v1 + i4. |

## Creative Direction

这是人声车道里「事后才看清」的一首：更当代、更短、更收。指南针是 Stevie Hoang《Until I Lost You》的制作温度——近年、空间更开、情绪在已经发生之后——只借温度，不借情节、不借旋律、不借歌词。

它和 V3 同专辑同源。**禁止**与 `v3-still-worry-rnb.md` 共用同一套速度、空间和乐器描述。这首走更当代的中速与略暗的开放空间；V3 走更近、更问句、更静。

后续会话写的是**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名。

## Core palette

- 鼓比 V1 更稀，底鼓更当代，少切分吉他
- 宽垫铺；少 2009 式亮合成器刺
- 男声更近、少炫耀，仍是唱，不是说
- 空间略暗、略短；结构要紧，不要拖成 V4 那种长弧

## Reference Evidence

| Evidence                       | Value                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------ |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/1985587752/source.mp3`    |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/1985587752/manifest.json` |
| Audio SHA-256                  | `9e41e08a3fda5bdc6c1fec5df7c0778126e90a846868d7f80fe5d09a83240c76`             |
| Manifest SHA-256               | `9557fd485a532ed9d3135c131c7d09347aa2cefd371a6be4c23141667b579287`             |
| Technical format               | MP3, 44.1 kHz, stereo, 151.907 s, ~320 kbps                                    |
| Catalog title / artist / album | Until I Lost You · Stevie Hoang · I Still Worry                                |
| Netease id                     | 1985587752                                                                     |
| Completeness                   | Full file; duration matches catalog                                            |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                           |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.               |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不把这首写成 V1 的出门炫耀，也不写成 V3 的未说完问句
- 不与 V3 共用同一套乐器表
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。若并行会话同时开 V3，先对读两份 Core palette，确认没有复制粘贴。不要把有机灵魂的真人鼓/风琴（V4）或 alt-R&B 的薄声（V5）写进这首。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v1-bright-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v4-organic-soul.md`
- `docs/songbook-electronic-night/english-rnb/v5-alt-rnb.md`


## Suno Package p001 — After I Knew

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: clear]
[Verse 1]
The voicemail still says both our names
I practice saying only mine
The city didn't change its corners
I just learned to read the signs

[Pre-Chorus]
I keep the map
I lost the way
The rooms are true
The talk is late

[Chorus]
After I knew
The quiet had a shape
After I knew
I stopped calling it wait
I kept the map
I lost the way
After I knew

[Verse 2]
I replay the almosts in the hallway
Then I let the almosts go
Not a speech, not a movie ending
Just a fact I finally know

[Chorus]
After I knew
The quiet had a shape
After I knew
I stopped calling it wait
I kept the map
I lost the way
After I knew

[Bridge]
Not a speech
Not a movie ending
Just a fact
I finally know

[Final Chorus]
After I knew
The quiet had a shape
After I knew
I stopped calling it wait
I kept the map
I lost the way
After I knew

[End]
```

Character count: 836 of 5000.

### Style of Music

contemporary R&B, modern sparse afterglow, closer restrained male vocal, sparse contemporary kick, wide pads, little guitar, slightly darker open space

Character count: 151 of 1000.

### Exclude Styles

bright guitar chops, whispered bedroom vocal, long epic arrangement

Character count: 67.

| Control | Value |
|---|---|
| Model | v5.5 |
| Lyrics mode | Manual |
| Vocal gender | Male |
| Weirdness | 54 |
| Style Influence | 77 |
| Audio Influence | 25 |
| Duration | Custom 2:45 |
| Voice / Inspo | None |
| Transport | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Compass upload flagged existing recording. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,860 → 1,850**. Pair (g001):

- https://suno.com/song/b632fe53-5d15-410f-9750-75517b885e5e
- https://suno.com/song/eaa7fd90-225f-4133-8ac5-51adf816e18c

No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`b632fe53-5d15-410f-9750-75517b885e5e`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,770 → 1,760**. Pair (g002):

- https://suno.com/song/97640729-feb2-4dc1-99c2-dd12c4dcc02d
- https://suno.com/song/e8395c7d-8b97-4f1e-b28b-1773d9d3f027

Advanced v5.5, Male, Write, Custom 2:45, W54, SI77, Inspo AI25. No download. Listening pending.

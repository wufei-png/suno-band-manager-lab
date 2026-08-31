# v3-still-worry-rnb

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **The Lights You Keep**. Compass upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.


## Status

| Field                      | Value                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                                                     |
| Working code               | v3-still-worry-rnb                                                                          |
| Working title              | The Lights You Keep                                                                                    |
| Lane                       | english-rnb                                                                                 |
| Format                     | English male vocal; original contemporary R&B                                               |
| Target duration            | 2:50–3:20                                                                                   |
| Suno model                 | v5.5                                                                                        |
| Provider operation         | Create + low Audio Influence; not Cover                                                     |
| Vocal                      | Male, smooth contemporary R&B; intimate, question-like phrasing                             |
| Audio Influence (starting) | about 25                                                                                    |
| Authorization basis        | No Create authorization yet. Probe pair is v1 + i4. |

## Creative Direction

这是人声车道里最近的一首：更问句，人走了还在惦记，但不做成哭腔叙事。指南针是 Stevie Hoang《I Still Worry》的制作温度——室内、惦记、细节——只借温度，不借情节、不借旋律、不借歌词。

它和 V2 同专辑同源。**禁止**与 `v2-after-loss-rnb.md` 共用同一套速度、空间和乐器描述。这首比 V2 更静、更近、鼓更少；V2 更当代、更短、空间更开。

后续会话写的是**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名。

## Core palette

- 比 V2 更静：轻刷或极简踢鼓，不要 V1 的切分，不要 V2 的当代底鼓重量
- Rhodes / 电钢作和声床；不要明亮合成器刺
- 男声近、气声可以多一点，仍是唱；乐句可以像问句，不要变成说唱或独白
- 空间是卧室/深夜，不要车载响度，也不要 V4 的大厅灵魂乐

## Reference Evidence

| Evidence                       | Value                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------ |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/1985586858/source.mp3`    |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/1985586858/manifest.json` |
| Audio SHA-256                  | `d8d7aa1addd00a8995ce936491a4645d42624f5aebcf79833f7964dffa4a3957`             |
| Manifest SHA-256               | `a5a630b7b7644b9a73cace12ff17ad1cad87e9ff09d01252746558886f442deb`             |
| Technical format               | MP3, 44.1 kHz, stereo, 180.890 s, ~320 kbps                                    |
| Catalog title / artist / album | I Still Worry · Stevie Hoang · I Still Worry                                   |
| Netease id                     | 1985586858                                                                     |
| Completeness                   | Full file; duration matches catalog                                            |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                           |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.               |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不把这首写成 V1 的亮、也不写成 V2 的「事后才看清」中速当代壳
- 不与 V2 共用同一套乐器表
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。若并行会话同时开 V2，先对读两份 Core palette。湿润残响可以有，但不要写成 V5 那种更干的 alt-R&B 室内乐。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v1-bright-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v4-organic-soul.md`
- `docs/songbook-electronic-night/english-rnb/v5-alt-rnb.md`


## Suno Package p001 — The Lights You Keep

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: intimate]
[Verse 1]
Do you still leave the hallway lamp
For nobody coming home
Do you still hum that off-key chorus
When the kitchen radio's on

[Pre-Chorus]
I still worry
In the small ways
Not the movie kind

[Chorus]
I still check the weather
Where you used to drive
If the lights you keep
Are still on tonight
If the lights you keep
Are still on tonight

[Verse 2]
I don't need the whole story back
I just notice what remains
A jacket on a chair that isn't
A name I don't say out loud
These days

[Pre-Chorus]
I still worry
In the small ways
Not the movie kind

[Chorus]
I still check the weather
Where you used to drive
If the lights you keep
Are still on tonight
If the lights you keep
Are still on tonight

[Bridge]
If you're fine, then I'll be quieter
If you're not, I won't pretend
I can miss you without calling
Still hope your lights are on
At the end

[Verse 3]
Do you still leave the hallway lamp
For nobody coming home
Do you still hum that off-key chorus
When the kitchen radio's on

[Final Chorus]
I still worry
In the small ways
Not the movie kind
If the lights you keep
Are still on tonight
If the lights you keep
Are still on tonight
Still on tonight

[End]
```

Character count: 1183 of 5000.

### Style of Music

contemporary R&B, intimate questioning mood, close airy sung male vocal, brushed minimal kick, vintage Rhodes bed, wet late-night bedroom space

Character count: 143 of 1000.

### Exclude Styles

punchy stadium drums, Hammond organ, bright synth stabs

Character count: 55.

| Control | Value |
|---|---|
| Model | v5.5 |
| Lyrics mode | Manual |
| Vocal gender | Male |
| Weirdness | 42 |
| Style Influence | 80 |
| Audio Influence | 25 |
| Duration | Custom 3:05 |
| Voice / Inspo | None |
| Transport | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Compass upload flagged existing recording. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,850 → 1,840**. Pair (g001):

- https://suno.com/song/ce581e55-e158-4603-a2d6-c3a6dda5c3d5
- https://suno.com/song/e4bee06d-fe7b-4152-8fc8-b99a4834b4f2

No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`ce581e55-e158-4603-a2d6-c3a6dda5c3d5`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,760 → 1,750**. Pair (g002):

- https://suno.com/song/6e7d00ab-5e50-4145-a8ba-c682f003e388
- https://suno.com/song/98a4e519-0716-4cea-a964-b8e35d38956d

Advanced v5.5, Male, Write, Custom 3:05, W42, SI80, Inspo AI25. No download. Listening pending.

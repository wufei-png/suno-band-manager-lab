# v1-bright-rnb

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **Let Them See**. Reference audio blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.

## Status

| Field                      | Value                                                                            |
| -------------------------- | -------------------------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                                          |
| Working code               | v1-bright-rnb                                                                    |
| Working title              | Let Them See                                                                     |
| Lane                       | english-rnb                                                                      |
| Format                     | English male vocal; original contemporary R&B                                    |
| Target duration            | 2:50–3:20                                                                        |
| Suno model                 | v5.5                                                                             |
| Provider operation         | Create + low Audio Influence; not Cover                                          |
| Vocal                      | Male, smooth contemporary R&B; confident, forward                                |
| Audio Influence (starting) | about 25                                                                         |
| Authorization basis        | User authorized two probe Creates (v1 + i4) on 2026-08-18. One Create per track. |

## Creative Direction

这是人声车道里最亮的一首：想把感情拿到亮处，有跳，不阴。指南针是 Stevie Hoang《Show You Off》的制作温度——早年、开放、炫耀式的开心——只借律动、亮度和男声位置，不借旋律、不借歌词、不借歌名情节。

后续会话写的是**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名。

## Core palette

- 中上速度、干净鼓组，底盘可以有轻 808，但不要做成黑暗 trap
- 明亮电吉他切分；清脆合成器点缀
- 顺滑男声靠前、自信，少气声、少卧室低语
- 空间偏亮、偏开放，像把人带出门，不像关在夜里

## Reference Evidence

| Evidence                       | Value                                                                       |
| ------------------------------ | --------------------------------------------------------------------------- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/1940393/source.mp3`    |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/1940393/manifest.json` |
| Audio SHA-256                  | `fcbc325a23319f1457dd0663d0c7837884c156da85b801548a3e9efdc40a1532`          |
| Manifest SHA-256               | `fd9088a9ab72b9f9c3bf7be6754493c8803547c7cee0b272b1add705ce049034`          |
| Technical format               | MP3, 44.1 kHz, stereo, 180.071 s, ~320 kbps                                 |
| Catalog title / artist / album | Show You Off · Stevie Hoang · Summer Love                                   |
| Netease id                     | 1940393                                                                     |
| Completeness                   | Full file; duration matches catalog                                         |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                        |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.            |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不把这首写成 V2/V3 的事后后悔或问句
- 不用试听片段当参考（本文件对应完整曲）
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。不要把 V2/V3 的稀鼓、暗垫、问句唱法写进这首。不要和纯音乐车道共享钢琴独奏或 nu-jazz 鼓点当主脸。

同车道兄弟：

- `docs/songbook/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook/english-rnb/v4-organic-soul.md`
- `docs/songbook/english-rnb/v5-alt-rnb.md`

## Suno Package p001 — Let Them See

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: proud]
[Verse 1]
When the streetlights catch your jacket
I forget to play it cool
Every doorway feels like Saturday
And I'm showing up for you

[Pre-Chorus]
The city keeps its windows open
We don't pick the quieter street
If somebody looks, I'm not hiding
I like walking next to me and you

[Chorus]
Let them see
How I look at you
Let them see
I don't need to hide

[Post-Chorus]
Take my hand in the open air
Let them see tonight

[Verse 2]
Your laugh is louder than the traffic
I keep matching it in time
We could take the long way home still
I just want you on my side

[Pre-Chorus]
The city keeps its windows open
We don't pick the quieter street
If somebody looks, I'm not hiding
I like walking next to me and you

[Chorus]
Let them see
How I look at you
Let them see
I don't need to hide

[Post-Chorus]
Take my hand in the open air
Let them see tonight

[Bridge]
I used to keep the good thing pocketed
Like a secret I could lose
Now I'd rather spend it in the daylight
If the whole block wants to watch
They can watch us

[Final Chorus]
Let them see
How I look at you
Let them see
I don't need to hide
Let them see
Let them see tonight

[Post-Chorus]
Take my hand in the open air
Let them see tonight

[End]
```

Character count: 1220 of 5000.

### Style of Music

contemporary R&B, bright outgoing mid-up groove, clean drums with light 808, bright electric guitar chops, crisp synth stabs, smooth confident forward male vocal, open daylight mix

Character count: 180 of 1000.

### Exclude Styles

whispered vocals, dark trap 808s, choir

Character count: 39.

| Control         | Value                                                                   |
| --------------- | ----------------------------------------------------------------------- |
| Model           | v5.5                                                                    |
| Lyrics mode     | Manual                                                                  |
| Vocal gender    | Male                                                                    |
| Weirdness       | 51                                                                      |
| Style Influence | 79                                                                      |
| Audio Influence | 25                                                                      |
| Duration        | Custom 3:05                                                             |
| Voice / Inspo   | None                                                                    |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: lyrics, style, exclude, title, Male, Write, Custom **3:05**, Weirdness **51**, Style Influence **79**. Credits before: **1,880**.

Uploaded compass audio `media/1940393/source.mp3` (_Show You Off_) via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,880 → 1,870**. Pair (g001):

- https://suno.com/song/d614f606-8a10-4470-baeb-6c7b3f62f537
- https://suno.com/song/5a6faab2-0e4a-4497-8382-ba28f8b8fb9e

Advanced v5.5, Male, Write, Custom 3:05, W51, SI79, no audio. Both later listed complete. No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`d614f606-8a10-4470-baeb-6c7b3f62f537`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,780 → 1,770**. Pair (g002):

- https://suno.com/song/25fcd05d-6b57-4703-bd96-7c237e4016c2
- https://suno.com/song/ee3c9f93-617f-40db-a269-95ca16db9ba8

Advanced v5.5, Male, Write, Custom 3:05, W51, SI79, Inspo AI25. No download. Listening pending.

## Suno Package p003 — Let Them See (city-pop Cover)

Same lyrics as p001. Style rewritten to the shared 交接带 kit. Cover of own g001 clip, not a commercial upload. Artist names are not in the style or exclude fields.

### Style of Music

city-pop night-drive groove, clean chorus guitar, electric piano, warm round bass, tight drums, light analog haze, slightly wet later-night space, mid-up bounce kept, smooth confident male vocal

Character count: 194 of 1000.

### Exclude Styles

slowed-and-reverb crush, mallsoft drone, chopped vocals, heavy trap 808s, EDM drop

Character count: 82.

| Control         | Value                                                                   |
| --------------- | ----------------------------------------------------------------------- |
| Model           | v5.5                                                                    |
| Lyrics mode     | Manual                                                                  |
| Vocal gender    | Male                                                                    |
| Weirdness       | 48                                                                      |
| Style Influence | 72                                                                      |
| Audio Influence | 70                                                                      |
| Duration        | Custom 3:05                                                             |
| Voice / Inspo   | Cover of own clip `d614f606-8a10-4470-baeb-6c7b3f62f537`                |
| Transport       | logged-in Chrome create page (duration + gender + Cover audio)          |

## Probe Create p003 — 2026-08-18

Authorized city-pop Cover probe. Attached own g001 clip via **+ Audio → Browse** library (`d614f606-8a10-4470-baeb-6c7b3f62f537`). Left condition as **Cover**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,420 → 1,410**. Pair (g003):

- https://suno.com/song/7c8a367d-08f4-4d14-a937-c4dbd5562555
- https://suno.com/song/9c7314f0-803e-41a0-8c48-a0357a30bcf6

Advanced v5.5, Male, Write, Custom 3:05, W48, SI72, Cover AI70. Both later listed complete. No download. Listening pending.

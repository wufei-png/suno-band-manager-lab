# i10-again-later

> **LATEST STATE: p001 prompt-only Create submitted. Listening pending.**
>
> Working title **Again, Later**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p001 generated prompt-only; listening pending |
| Provider status            | g001 submitted prompt-only; compass did not attach |
| Listening status           | g001 pair generated; listening pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | i10-again-later |
| Working title              | Again, Later |
| Lane                       | night-instrumentals · jazz lounge |
| Format                     | Instrumental; original jazz-lounge |
| Target duration            | 3:25–4:05 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | n/a (instrumental) |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

纯音乐车道的爵士 lounge：钢琴在口袋里，轻世界打击乐，走路贝斯。指南针是 MT1990《May I See U Again》——借晚间房间的爵士lounge，**不保留原旋律**。不要写成 I4 的黑胶信/boom-bap 主脸。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 口袋钢琴，轻世界打击乐，走路贝斯
- 深夜房间；无人声
- 不要 trap 808，不要独奏音乐会钢琴

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/547105576/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/547105576/manifest.json` |
| Audio SHA-256                  | `23d4e1f70c89360c32fca185a4d22e7a3a927440af80209eb48cd56f8b99e36c` |
| Manifest SHA-256               | `3dbfb1999d4a1d61933e9e73fc65ec81fe6147c53d2bf1ddae0479249a83f1bf` |
| Technical format               | MP3, 44.1 kHz, stereo, 274.460 s, ~320 kbps |
| Catalog title / artist / album | May I See U Again · MT1990 · May I See U Again |
| Netease id                     | 547105576 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 无人声
- 不要写成 I4 黑胶 boom-bap 或 I1 独奏夜
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。爵士lounge口袋是这首的脸。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/night-instrumentals/i1-night-piano.md`
- `docs/songbook/night-instrumentals/i2-summer-piano.md`
- `docs/songbook/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook/night-instrumentals/i5-windy-hill.md`
- `docs/songbook/night-instrumentals/i6-borrowed-daylight.md`
- `docs/songbook/night-instrumentals/i7-long-way-back.md`
- `docs/songbook/night-instrumentals/i8-city-after-twelve.md`
- `docs/songbook/night-instrumentals/i9-rain-on-glass.md`

## Suno Package p001 — Again, Later

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: warm piano, light lounge percussion]

[Verse: walking bass, late-night room]

[Chorus: jazz-lounge lift, piano still in the pocket]

[Verse 2: world-percussion color, restrained]

[Final Chorus: warmer room, no trap]

[Outro: bass remains, piano leaves]

[End]
```

Character count: 282 of 5000.

### Style of Music

warm jazz-lounge instrumental, piano in the pocket, light world percussion, walking bass, late-night room

Character count: 105 of 1000.

### Exclude Styles

vocals, trap 808s, solo-piano concert

Character count: 37.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 60 |
| Style Influence | 67 |
| Audio Influence | 25 |
| Duration        | Custom 3:45 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: style, exclude, title, Instrumental, Custom **3:45**, Weirdness **60**, Style Influence **67**. Credits before this song: **1,430**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/547105576/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,430 → 1,420**. Pair (g001):

- https://suno.com/song/f5c1fcd0-0be0-4386-97c7-80f72b9f5f93
- https://suno.com/song/07392841-ced0-4e25-b743-8588c07c05f4

Advanced v5.5, Instrumental, Custom 3:45, W60, SI67, no audio. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

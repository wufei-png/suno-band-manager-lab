# i8-city-after-twelve

> **LATEST STATE: p001 prompt-only Create submitted. Listening pending.**
>
> Working title **City After Twelve**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p001 generated prompt-only; listening pending |
| Provider status            | g001 submitted prompt-only; compass did not attach |
| Listening status           | g001 pair generated; listening pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | i8-city-after-twelve |
| Working title              | City After Twelve |
| Lane                       | night-instrumentals · city ambient |
| Format                     | Instrumental; original night-city ambient |
| Target duration            | 3:20–4:00 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | n/a (instrumental) |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

纯音乐车道的城市夜：近、街道空气、不是开阔的坡。指南针是羽肿《City》——借城市垫铺和克制脉冲，**不保留原旋律**。原曲清单权利是仅参考、不发行；我们只借温度写新原创。不要写成 I5 的户外风/山坡。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 近城市垫铺，远处街道空气，克制脉冲
- 室内晚间；无人声，不要 boom-bap
- 钢琴不当独奏主奏

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/451319227/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/451319227/manifest.json` |
| Audio SHA-256                  | `9010e54d9a0670e497f04ce00398d2469f265a064de731b5e826a15ace9fb44e` |
| Manifest SHA-256               | `9c032a8602a4d1eefe608d08a9aeeb0b54ab8d766eecbb3e7c92931ffcc4edfc` |
| Technical format               | MP3, 44.1 kHz, stereo, 253.151 s, ~320 kbps |
| Catalog title / artist / album | City · 羽肿 · City |
| Netease id                     | 451319227 |
| Completeness                   | Full file; duration matches catalog. Manifest rights: reference-only, not for releasing the source recording. |
| Rights basis in manifest       | `reference-only-not-for-release` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 无人声
- 不要写成 I5 田园开阔或 I1 独奏夜
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。城市夜垫铺是这首的脸。指南针文件仅参考，不发行原曲。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/night-instrumentals/i1-night-piano.md`
- `docs/songbook/night-instrumentals/i2-summer-piano.md`
- `docs/songbook/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook/night-instrumentals/i5-windy-hill.md`
- `docs/songbook/night-instrumentals/i6-borrowed-daylight.md`
- `docs/songbook/night-instrumentals/i7-long-way-back.md`
- `docs/songbook/night-instrumentals/i9-rain-on-glass.md`
- `docs/songbook/night-instrumentals/i10-again-later.md`

## Suno Package p001 — City After Twelve

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: urban pads, distant air]

[Verse: close night-city bed, restrained pulse]

[Chorus: pads widen, still indoor streets]

[Verse 2: quieter block, same city]

[Final Chorus: late-hour lift, no boom-bap]

[Outro: pads withdraw]

[End]
```

Character count: 252 of 5000.

### Style of Music

night-city ambient instrumental, close urban pads, distant street air, restrained pulse, indoor late hour

Character count: 105 of 1000.

### Exclude Styles

vocals, boom-bap drums, outdoor pastoral pads

Character count: 45.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 60 |
| Style Influence | 70 |
| Audio Influence | 25 |
| Duration        | Custom 3:40 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: style, exclude, title, Instrumental, Custom **3:40**, Weirdness **60**, Style Influence **70**. Credits before this song: **1,450**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/451319227/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,450 → 1,440**. Pair (g001):

- https://suno.com/song/157723e8-3d13-4b60-a01a-ffdab1f28db8
- https://suno.com/song/8e1e4a41-810a-4826-b7f0-25c4117c2280

Advanced v5.5, Instrumental, Custom 3:40, W60, SI70, no audio. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

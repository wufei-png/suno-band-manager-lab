# i6-borrowed-daylight

> **LATEST STATE: p002 quieter-drum Inspo Create submitted. Listening vs g001 pending.**
>
> Working title **Borrowed Daylight**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p002 quieter-drum Inspo generated; listen vs g001 pending |
| Provider status            | g002 submitted; own g001 as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | i6-borrowed-daylight |
| Working title              | Borrowed Daylight |
| Lane                       | night-instrumentals · piano-lounge branch |
| Format                     | Instrumental; original piano-led electronic lounge |
| Target duration            | 3:20–4:00 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | n/a (instrumental) |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

纯音乐车道这批的钢琴+轻拍：钢琴当和弦床，不是独奏音乐会，也不是 I4 的黑胶信。指南针是 Shirfine《Illusionary Daytime》——借琶音钢琴和轻拍的夜色lounge，**不保留原旋律**。这不是《After the Last Silence》。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 琶音钢琴作和弦床，轻软拍
- 室内夜、暖；无人声
- 不要大提琴，不要 I4 的黑胶 boom-bap 当主脸

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/28907016/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/28907016/manifest.json` |
| Audio SHA-256                  | `5927744ef21dd3d3b02df8366c7bc0117f818e4256544d9b694b53cd62c9c132` |
| Manifest SHA-256               | `4b27dd1f0cedf4f00531c8ac245003fd8e4755fb9a9328ff700a9d2976a12075` |
| Technical format               | MP3, 44.1 kHz, stereo, 250.667 s, ~320 kbps |
| Catalog title / artist / album | Illusionary Daytime · Shirfine · Endless Daydream |
| Netease id                     | 28907016 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 无人声、无大提琴主导
- 不要写成 I1 独奏夜或 I4 黑胶信
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。钢琴和弦床+轻拍是这首的脸。不要和 I7 的走路吉他或 I8 的城市垫铺复制粘贴。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/night-instrumentals/i1-night-piano.md`
- `docs/songbook/night-instrumentals/i2-summer-piano.md`
- `docs/songbook/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook/night-instrumentals/i5-windy-hill.md`
- `docs/songbook/night-instrumentals/i7-long-way-back.md`
- `docs/songbook/night-instrumentals/i8-city-after-twelve.md`
- `docs/songbook/night-instrumentals/i9-rain-on-glass.md`
- `docs/songbook/night-instrumentals/i10-again-later.md`

## Suno Package p001 — Borrowed Daylight

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: piano arpeggio, light beat]

[Verse: piano as chords, soft night pulse]

[Chorus: dreamy piano bed, beat a little wider]

[Verse 2: arpeggio returns, indoor]

[Final Chorus: warm lift, still no vocals]

[Outro: piano thins, pulse leaves]

[End]
```

Character count: 266 of 5000.

### Style of Music

piano-led electronic lounge instrumental, dreamy arpeggiated piano as chord bed, light soft beat, warm indoor night mix

Character count: 119 of 1000.

### Exclude Styles

vocals, vinyl boom-bap, cello lead

Character count: 34.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 58 |
| Style Influence | 70 |
| Audio Influence | 25 |
| Duration        | Custom 3:40 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: style, exclude, title, Instrumental, Custom **3:40**, Weirdness **58**, Style Influence **70**. Credits before this song: **1,470**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/28907016/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,470 → 1,460**. Pair (g001):

- https://suno.com/song/829b84c5-1797-4511-abcc-b84992484128
- https://suno.com/song/8c4c130c-a8e3-45c3-a9f4-518c072018d4

Advanced v5.5, Instrumental, Custom 3:40, W58, SI70, no audio. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

## Suno Package p002 — Borrowed Daylight (quieter drums)

Same instrumental identity as p001. User feedback: g001 beat/drums hit too hard. Displaced `light soft beat` with a barely-there brushed pulse behind the piano. Own g001 as Inspo / Audio Influence 25, not Cover. Style prompt validated `pass`.

### Style of Music

piano-led electronic lounge instrumental, dreamy arpeggiated piano as chord bed, barely-there brushed pulse behind the piano, warm indoor night mix

Character count: 147 of 1000.

### Exclude Styles

vocals, pounding drums, slamming kick

Character count: 37.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 58 |
| Style Influence | 74 |
| Audio Influence | 25 |
| Duration        | Custom 3:40 |
| Voice / Inspo   | Inspo of own g001 `829b84c5-1797-4511-abcc-b84992484128` |
| Transport       | playwright-cli attached to logged-in Chrome (duration + Instrumental + Inspo) |

## Probe Create p002 — 2026-08-18

p002 quieter-drum package. Attached own *Borrowed Daylight* via **+ Audio → Browse**, switched Cover → **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,350 → 1,340**. Pair (g002):

- https://suno.com/song/a73731c1-603d-4205-8516-3fcb09f9d287
- https://suno.com/song/1acd32fa-741f-4dc7-9623-865a6a9d0f1f

Advanced v5.5, Instrumental, Custom 3:40, W58, SI74, Inspo AI25. Instrumental mode hid the lyrics editor. No download. Listening vs g001 pending.

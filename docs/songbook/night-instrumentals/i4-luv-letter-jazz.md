# i4-luv-letter-jazz

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **Unsent Groove**. _Luv Letter_ upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.

## Status

| Field                      | Value                                                                            |
| -------------------------- | -------------------------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                                          |
| Working code               | i4-luv-letter-jazz                                                               |
| Working title              | Unsent Groove                                                                    |
| Lane                       | night-instrumentals · electronic jazz branch                                     |
| Format                     | Instrumental; original nu-jazz / letter-groove                                   |
| Target duration            | 3:20–4:00                                                                        |
| Suno model                 | v5.5                                                                             |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover                           |
| Audio Influence (starting) | about 25                                                                         |
| Authorization basis        | User authorized two probe Creates (v1 + i4) on 2026-08-18. One Create per track. |

## Creative Direction

纯音乐车道的电子爵士支线：信、黑胶、轻拍。指南针是 DJ OKAWARI《Luv Letter》——借 nu-jazz 鼓点、黑胶底和钢琴作和弦床的方式，**不保留原旋律**。

钢琴在这里不当独奏主奏（那是 I1–I3 的脸）。这首的脸是轻拍和室内怀旧。

后续会话写**新原创**乐思。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名。

## Core palette

- 轻 boom-bap / nu-jazz 鼓；暖贝斯；黑胶底噪可有、要克制
- 钢琴当和弦垫，不当反复动机独奏
- 可有弱化号角或采样纹理，不要萨克斯炫技
- 无人声；空间是室内的信，不是 I5 的山风

## Reference Evidence

| Evidence                       | Value                                                                                              |
| ------------------------------ | -------------------------------------------------------------------------------------------------- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/406232/source.mp3`                            |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/406232/manifest.json`                         |
| Audio SHA-256                  | `7765c9d18813c508ea1db680c8b73166fe81567382a21da778829ab0425d1b88`                                 |
| Manifest SHA-256               | `dac46cf70d477af9df1c2d7faaad6145a59c3e6b8f3052c76b3f3ab658d97534`                                 |
| Technical format               | MP3, 44.1 kHz, stereo, 268.613 s, ~320 kbps                                                        |
| Catalog title / artist / album | Luv Letter · DJ OKAWARI · Libyus Music Sound History 2004－2010                                    |
| Netease id                     | 406232                                                                                             |
| Completeness                   | Full file                                                                                          |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                                               |
| How to use                     | Compass for groove and interior space only. Create, not Cover. Do not retain the reference melody. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 无人声、无哼唱
- 钢琴不当 I1 式独奏主奏
- 不要写成 I5 的少鼓风景电子
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。轻拍+黑胶室内是这首的脸。I5 必须更宽、更少鼓。不要把这首的鼓借给人声车道。

同车道兄弟：

- `docs/songbook/night-instrumentals/i1-night-piano.md`
- `docs/songbook/night-instrumentals/i2-summer-piano.md`
- `docs/songbook/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook/night-instrumentals/i5-windy-hill.md`

## Suno Package p001 — Unsent Groove

Lyrics: Instrumental section map (no sung vocals). Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: vinyl, warm bass]

[Verse: light boom-bap, piano as chords]

[Chorus: groove, muted horn texture]

[Verse 2: pocket continues]

[Final Chorus: slightly wider groove]

[Outro: vinyl, bass remains]

[End]
```

Character count: 224 of 5000.

### Style of Music

nu-jazz instrumental, indoor nostalgic letter groove, light boom-bap, warm bass, restrained vinyl crackle, piano as chordal bed, muted horn texture

Character count: 147 of 1000.

### Exclude Styles

vocals, solo-piano concert performance, heavy trap 808s

Character count: 55.

| Control         | Value                                                                   |
| --------------- | ----------------------------------------------------------------------- |
| Model           | v5.5                                                                    |
| Lyrics mode     | Instrumental                                                            |
| Vocal gender    | n/a (instrumental)                                                      |
| Weirdness       | 60                                                                      |
| Style Influence | 67                                                                      |
| Audio Influence | 25                                                                      |
| Duration        | Custom 3:40                                                             |
| Voice / Inspo   | None                                                                    |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Upload test of compass audio `media/406232/source.mp3` (_Luv Letter_) via **+ Audio → Upload**. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,870 → 1,860**. Pair (g001):

- https://suno.com/song/6f29a16b-a1af-4455-b09b-555b85938466
- https://suno.com/song/0701b6a7-2300-4a36-9c70-fbc07c521b4a

Advanced v5.5, Instrumental, Custom 3:40, W60, SI67, no audio. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. Streaming at submit. No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`6f29a16b-a1af-4455-b09b-555b85938466`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,700 → 1,690**. Pair (g002):

- https://suno.com/song/e837f8d8-1d4b-48b3-8147-60a4ed9808dc
- https://suno.com/song/90e00fda-38a7-45b6-8ce2-629274ddbd84

Advanced v5.5, Instrumental, Custom 3:40, W60, SI67, Inspo AI25. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

## Suno Package p003 — Unsent Groove (city-pop Cover)

Style rewritten to the shared 交接带 kit. Cover of own g001 clip, not a commercial upload. Artist names are not in the style or exclude fields.

### Style of Music

city-pop night-drive groove, clean chorus guitar, electric piano, warm round bass, tight drums, light analog haze, slightly wet later-night space, mid-up bounce kept, instrumental, no vocals

Character count: 190 of 1000.

### Exclude Styles

slowed-and-reverb crush, mallsoft drone, chopped vocals, heavy trap 808s, EDM drop, vocals

Character count: 90.

| Control         | Value                                                                   |
| --------------- | ----------------------------------------------------------------------- |
| Model           | v5.5                                                                    |
| Lyrics mode     | Instrumental                                                            |
| Vocal gender    | n/a (instrumental)                                                      |
| Weirdness       | 48                                                                      |
| Style Influence | 72                                                                      |
| Audio Influence | 70                                                                      |
| Duration        | Custom 3:40                                                             |
| Voice / Inspo   | Cover of own clip `6f29a16b-a1af-4455-b09b-555b85938466`                |
| Transport       | logged-in Chrome create page (duration + Cover audio)                   |

## Probe Create p003 — 2026-08-18

Authorized city-pop Cover probe. Attached own g001 clip via **+ Audio → Browse** library (`6f29a16b-a1af-4455-b09b-555b85938466`). Left condition as **Cover** (`cover_clip_id` confirmed in the generate request). No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,410 → 1,400**. Pair (g003):

- https://suno.com/song/ab688f8d-45b6-4909-953d-12f099eaf2ac
- https://suno.com/song/215ca4ec-0edb-4827-895f-28004207665e

Advanced v5.5, Instrumental, Custom 3:40, W48, SI72, Cover AI70. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. Both later listed complete. No download. Listening pending.

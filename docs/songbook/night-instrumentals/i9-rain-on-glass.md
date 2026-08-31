# i9-rain-on-glass

> **LATEST STATE: p001 prompt-only Create submitted. Listening pending.**
>
> Working title **Rain on Glass**. Compass upload did not attach (recording-match or upload timeout); Create ran prompt-only. This file lives in `docs/songbook/` (night-piano / lounge slate 2). Do not write it into `docs/songbook-electronic-night/`.

## Status

| Field                      | Value |
| -------------------------- | ----- |
| Creative status            | p001 generated prompt-only; listening pending |
| Provider status            | g001 submitted prompt-only; compass did not attach |
| Listening status           | g001 pair generated; listening pending |
| Release status             | Private experiment; not release-cleared |
| Working code               | i9-rain-on-glass |
| Working title              | Rain on Glass |
| Lane                       | night-instrumentals · experimental lounge |
| Format                     | Instrumental; original experimental night lounge |
| Target duration            | 2:55–3:30 |
| Suno model                 | v5.5 |
| Provider operation         | Create + low Audio Influence; not Cover |
| Vocal                      | n/a (instrumental) |
| Audio Influence (starting) | about 25 |
| Authorization basis        | User authorized this 10-song slate's p001 Creates on 2026-08-18. One Create per track. |

## Creative Direction

纯音乐车道更实验的城市夜：玻璃、稀疏电钢琴、慢脉冲。指南针是 PPF《Tokyo love》——借湿润纹理和室内雨，**不保留原旋律**，也不借东京地名当标题情节。不要写成电影配乐堆叠，不要大提琴室内乐。

后续会话写的是**新原创**。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名或参考曲名。

## Core palette

- 湿玻璃质地，稀疏电钢琴，慢夜脉冲
- 室内雨；无人声
- 不要独奏三角钢琴音乐会，不要 boom-bap

## Reference Evidence

| Evidence                       | Value |
| ------------------------------ | ----- |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/3386803200/source.mp3` |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/3386803200/manifest.json` |
| Audio SHA-256                  | `0b9b2ef08779273c918acb763033c27241cf3200e7d165cc2e1291e3bfdc1b40` |
| Manifest SHA-256               | `8d30056d34fe76d591f1743730ef55ba0989f6187b3592b9e466b81ac0ddf393` |
| Technical format               | MP3, 48 kHz, stereo, 191.318 s, ~320 kbps |
| Catalog title / artist / album | Tokyo love · PPF · Tokyo Love |
| Netease id                     | 3386803200 |
| Completeness                   | Full file; duration matches catalog |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized` |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 无人声
- 不要写成 I8 的宽城市垫或 After the Last Silence 的大提琴
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。实验室内雨是这首的脸。 第一轮十首（v1–v5 / i1–i5）和《After the Last Silence》《只买一人份》都不进这首。电子夜分叉在 `docs/songbook-electronic-night/`，不要混写。

同车道兄弟：

- `docs/songbook/night-instrumentals/i1-night-piano.md`
- `docs/songbook/night-instrumentals/i2-summer-piano.md`
- `docs/songbook/night-instrumentals/i3-street-wind-piano.md`
- `docs/songbook/night-instrumentals/i4-luv-letter-jazz.md`
- `docs/songbook/night-instrumentals/i5-windy-hill.md`
- `docs/songbook/night-instrumentals/i6-borrowed-daylight.md`
- `docs/songbook/night-instrumentals/i7-long-way-back.md`
- `docs/songbook/night-instrumentals/i8-city-after-twelve.md`
- `docs/songbook/night-instrumentals/i10-again-later.md`

## Suno Package p001 — Rain on Glass

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: wet texture, sparse electric piano]

[Verse: slow night pulse, glass air]

[Chorus: experimental lounge, still quiet]

[Verse 2: sparser, indoor rain]

[Final Chorus: slight widen, no vocals]

[Outro: glass texture fades]

[End]
```

Character count: 250 of 5000.

### Style of Music

experimental night-lounge instrumental, wet glass textures, sparse electric piano, slow night pulse, indoor rain air

Character count: 116 of 1000.

### Exclude Styles

vocals, solo grand piano concert, boom-bap

Character count: 42.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 62 |
| Style Influence | 68 |
| Audio Influence | 25 |
| Duration        | Custom 3:15 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on the logged-in create page: style, exclude, title, Instrumental, Custom **3:15**, Weirdness **62**, Style Influence **68**. Credits before this song: **1,440**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/3386803200/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,440 → 1,430**. Pair (g001):

- https://suno.com/song/e966d346-098b-4f63-81dd-ce40a2b00dda
- https://suno.com/song/a69f16b5-5f8e-4ec8-90ae-b23c44c00ae7

Advanced v5.5, Instrumental, Custom 3:15, W62, SI68, no audio. Instrumental mode hid the lyrics editor, so the section map was not in the submitted prompt; style/exclude carried the package. No download. Listening pending.

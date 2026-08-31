# e3-hanging-wire

> **LATEST STATE: p001 g001 Create submitted (prompt-only). Listening pending.**
>
> Working title **Hanging Wire**. Lives in `docs/songbook-electronic-night/` only.

## Status

| Field                      | Value                                                                 |
| -------------------------- | --------------------------------------------------------------------- |
| Creative status            | p001 assembled; g001 submitted                                        |
| Provider status            | g001 submitted (prompt-only)                                          |
| Listening status           | pending                                                               |
| Release status             | Private experiment; not release-cleared                               |
| Working code               | e3-hanging-wire                                                       |
| Working title              | Hanging Wire                                                          |
| Lane                       | electronic-night · floating electronic                                |
| Format                     | Instrumental; original floating night electronic                      |
| Target duration            | 3:20–4:00                                                             |
| Suno model                 | v5.5                                                                  |
| Provider operation         | Create + Instrumental + low Audio Influence; not Cover                |
| Audio Influence (starting) | about 25                                                              |
| Authorization basis        | User authorized Create on 2026-08-18. One Create per song.            |

## Creative Direction

电子夜车道的悬挂：线还在晃，拍很弱。指南针是 Cymophane《Tassel》——借长音、漂浮电子，**不保留原旋律**，也不借 reggae / dub 弹跳（分类里有 reggae 标签，本曲不要那张脸）。

不要写成 E1 的公路脉冲，也不要写成第一轮 I4 的 nu-jazz 鼓。

后续写**新原创**动机。Suno 的 Style 栏只写分解后的乐器/空间描述，不要写曲名或艺术家姓名。

## Core palette

- 长合成音、轻不齐的悬挂感；底鼓极少或只作远处
- 无人声；不要 reggae 反拍、不要 dub 回声当主脸
- 比 E2 更空、更少城市叙事
- 动态平，不要预告片

## Reference Evidence

| Evidence                 | Value                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Audio                    | `/Users/wufei2/Music/ai_music-reference-corpus/media/357126/source.mp3`                   |
| Manifest                 | `/Users/wufei2/Music/ai_music-reference-corpus/media/357126/manifest.json`                |
| Audio SHA-256            | `58822b764d195432de10a7cd84cb00fc5fd00675e9837d3d5fea33e403fd5912`                        |
| Manifest SHA-256         | `f376dc764452d4edbe53430d0c8c375acc72098baf8c8e63772b72c2335063f7`                        |
| Technical format         | MP3, 44.1 kHz, stereo, 270.081 s, ~320 kbps                                               |
| Catalog title / artist / album | Tassel · Cymophane · Dulcet Series spring special collection                        |
| Netease id               | 357126                                                                                    |
| Completeness             | Full file; duration matches catalog                                                       |
| Rights basis in manifest | `user-confirmed-owned-or-authorized`                                                      |
| How to use               | Compass for floating electronic hang only. Create, not Cover. Do not retain melody or reggae bounce. |

本地文件哈希与清单一致。

## Exclusions

- 不保留参考旋律
- 不走 Cover / 高 Audio Influence
- 不要 reggae / dub 弹跳，不要 nu-jazz 鼓点
- 无人声、无钢琴独奏、无大提琴
- Style 栏不写曲名或艺术家姓名

## Parallel-session handoff

本文件是这首的入口。悬挂漂浮是这首的脸。原树第二批没有用这条指南针。

同车道兄弟：

- `docs/songbook-electronic-night/electronic-night/e1-low-beam.md`
- `docs/songbook-electronic-night/electronic-night/e2-sodium-air.md`
- `docs/songbook-electronic-night/electronic-night/e4-held-light.md`
- `docs/songbook-electronic-night/electronic-night/e5-pale-hour.md`

## Suno Package p001 — Hanging Wire

Lyrics: Instrumental section map (no sung vocals). Instrumental mode may hide the lyrics editor on Create; style/exclude carry the package. Style prompt validated `pass` (validate-prompt.py v1.2.0; suno_constants stubbed because shared module is absent in this environment). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Instrumental Intro: floating hang]

[Verse: long tones]

[Chorus: denser hang]

[Verse 2: thinner hang]

[Final Chorus: denser hang]

[Outro: rare kick fade]

[End]
```

Character count: 166 of 5000.

### Style of Music

floating night electronic instrumental, long synth tones, slight irregular hang, very weak pulse, rare distant kick, held sparse space

Character count: 134 of 1000.

### Exclude Styles

vocals, reggae dub bounce, piano lead

Character count: 37.

| Control         | Value |
| --------------- | ----- |
| Model           | v5.5 |
| Lyrics mode     | Instrumental |
| Vocal gender    | n/a (instrumental) |
| Weirdness       | 71 |
| Style Influence | 65 |
| Audio Influence | 25 |
| Duration        | Custom 3:40 |
| Voice / Inspo   | None |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Filled Advanced v5.5 on an isolated logged-in Chrome (port 9223, profile Chrome-AgentDebug-en-fork): Instrumental, style, exclude, title, Custom **3:40**, Weirdness **71**, Style Influence **65**. Did not use the other session's 9222 create tab. Credits before this song: **1,220**.

Uploaded compass audio `/Users/wufei2/Music/ai_music-reference-corpus/media/357126/source.mp3` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **1,220 → 1,210**. Pair (g001):

- https://suno.com/song/f9d4938f-d050-411d-98ee-872e1d6f6674
- https://suno.com/song/512cbdc8-2bea-4bf4-a82b-69a06dac62dc

Advanced v5.5, Instrumental, Custom 3:40, W71, SI65, no audio. No download. Listening pending.

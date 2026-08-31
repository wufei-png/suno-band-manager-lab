# v5-alt-rnb

> **LATEST STATE: p002 Inspo Create submitted (own g001, Audio Influence 25). Listening pending.**
>
> Working title **Catch Myself**. Compass upload blocked by recording-match; g002 uses own g001 as Inspo / Audio Influence 25.


## Status

| Field                      | Value                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| Creative status            | p002 generated with own g001 as Inspo; comparison listening pending |
| Provider status            | g002 submitted; own g001 attached as Inspo / AI 25, not Cover |
| Listening status           | g002 pair generated; listen vs g001 pending |
| Release status             | Private experiment; not release-cleared                                                     |
| Working code               | v5-alt-rnb                                                                                  |
| Working title              | Catch Myself                                                                                    |
| Lane                       | english-rnb（邻里：现代 alt-R&B，不在 Stevie 正中）                                         |
| Format                     | English male vocal; original modern alt-R&B                                                 |
| Target duration            | 2:50–3:20                                                                                   |
| Suno model                 | v5.5                                                                                        |
| Provider operation         | Create + low Audio Influence; not Cover                                                     |
| Vocal                      | Male; thinner, more modern, more indoor than V1–V3                                          |
| Audio Influence (starting) | about 25                                                                                    |
| Authorization basis        | No Create authorization yet. Probe pair is v1 + i4. |

## Creative Direction

这是人声车道里从 Stevie 向旁走的第二步：现代 alt-R&B。指南针是 Dhruv《double take》的制作温度——软、当代、室内、少 swing——只借声底和唱法位置，不借旋律、不借歌词。

仍是英文男声，仍能和前四首同盘，但不要写成抛光 UK R&B，也不要写成 V4 的有机灵魂大厅。

后续会话写的是**新原创**英文歌。Suno 的 Style 栏只写分解后的乐器/制作描述，不要写艺术家姓名。

## Core palette

- 软鼓；空气感吉他或轻键盘，不要 V1 的亮切分，不要 V4 的风琴
- 男声更薄、更现代、更室内；可以轻，但不要假声主导到女声观感
- 制作偏干，少 V3 的湿润残响
- 律动少 swing、多直行；时长贴近参考曲的紧凑，不要 V4 的长弧

## Reference Evidence

| Evidence                       | Value                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------ |
| Audio                          | `/Users/wufei2/Music/ai_music-reference-corpus/media/1369602061/source.m4a`    |
| Manifest                       | `/Users/wufei2/Music/ai_music-reference-corpus/media/1369602061/manifest.json` |
| Audio SHA-256                  | `5feec03e408177522be22fff7c50a01d6787910107452b6ac89997a45c23f75f`             |
| Manifest SHA-256               | `be11597c6ac1032307bcd12ccc71e847d23ac89618658db7780db8059acbdf13`             |
| Technical format               | M4A, AAC, 48 kHz, stereo, 175.978 s                                            |
| Catalog title / artist / album | double take · Dhruv · double take                                              |
| Netease id                     | 1369602061                                                                     |
| Completeness                   | Full file. Use `source.m4a` (not any leftover preview mp3).                    |
| Rights basis in manifest       | `user-confirmed-owned-or-authorized`                                           |
| How to use                     | Compass only. Create, not Cover. Do not retain melody or lyrics.               |

本地 `source.m4a` 哈希与清单一致。

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- 不把这首写成 Stevie 抛光 R&B，也不写成 V4 有机灵魂
- 不要假声/气声强到听成女声
- Style 栏不写艺术家姓名

## Parallel-session handoff

本文件是这首的入口。薄、干、当代是这首的脸；不要把这套写回 V1–V3。不要借用纯音乐车道的钢琴独奏或 nu-jazz 黑胶鼓。

同车道兄弟：

- `docs/songbook-electronic-night/english-rnb/v1-bright-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v2-after-loss-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v3-still-worry-rnb.md`
- `docs/songbook-electronic-night/english-rnb/v4-organic-soul.md`


## Suno Package p001 — Catch Myself

Lyrics: Manual English. Style prompt validated `pass` (validate-prompt.py v1.2.0). Artist names are not in the style or exclude fields. Audio Influence 25 is a compass setting, not Cover.

### Lyrics

```text
[Mood: intimate]
[Verse 1]
I almost pressed your name again
Then I put the phone face down
The song we skipped is playing somewhere
Two rooms over in this town

[Chorus]
I catch myself
On the second look
I catch myself
Closing out the thread
If I say your name
Too softly
I'll mean it
So I don't

[Verse 2]
Blue light on the ceiling
I rehearse a quieter no
I can want you in a small way
And still let the wanting go

[Chorus]
I catch myself
On the second look
I catch myself
Closing out the thread
If I say your name
Too softly
I'll mean it
So I don't

[Bridge]
Not a speech, not a midnight drive
Just a thumb above the send
I put the phone back on the table
I do not pick it up again

[Final Chorus]
I catch myself
On the second look
I catch myself
Closing out the thread
If I say your name
Too softly
I'll mean it
So I don't

[Outro]
So I don't
I catch myself
So I don't

[End]
```

Character count: 880 of 5000.

### Style of Music

alt-R&B, modern indoor hush, thinner dry indoor male chest vocal, soft drums, airy guitar and light keys, straight feel

Character count: 119 of 1000.

### Exclude Styles

Hammond organ, heavy swing shuffle, huge wet reverb

Character count: 51.

| Control | Value |
|---|---|
| Model | v5.5 |
| Lyrics mode | Manual |
| Vocal gender | Male |
| Weirdness | 55 |
| Style Influence | 75 |
| Audio Influence | 25 |
| Duration | Custom 3:05 |
| Voice / Inspo | None |
| Transport | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

## Probe Create p001 — 2026-08-18

Compass upload flagged existing recording. Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade. Per standing rule, Create without reference audio.

Prompt-only Create submitted once. Credits **1,830 → 1,820**. Pair (g001):

- https://suno.com/song/fbfb7a1b-a9a7-4876-9548-9348297e0447
- https://suno.com/song/0e80f384-4e6a-44c6-a25d-4287da4d0d45

No download. Listening pending.

## Probe Create p002 — 2026-08-18

Same p001 package. Attached own g001 clip via **+ Audio → Browse** library (`fbfb7a1b-a9a7-4876-9548-9348297e0447`), switched condition from Cover to **Inspo (Pro): Take loose inspiration — vibe, not specifics**, Audio Influence **25**. No commercial compass upload. No recording-match toast.

Create submitted once. Credits **1,740 → 1,730**. Pair (g002):

- https://suno.com/song/54ff51a9-1fa4-4886-831a-676caa7f649b
- https://suno.com/song/6edc5c0d-4b42-4ea0-8476-ccc4f5c6ff68

Advanced v5.5, Male, Write, Custom 3:05, W55, SI75, Inspo AI25. No download. Listening pending.

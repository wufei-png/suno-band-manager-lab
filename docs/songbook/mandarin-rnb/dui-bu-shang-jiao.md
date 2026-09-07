# mandarin-rnb — 对不上焦

> **LATEST STATE: p003 g001 submitted; further iteration abandoned 2026-08-31.**
>
> Working title **对不上焦**. Compass is 周杰伦《断了的弦》sonic pocket + 「接回去也不对」mechanism + 方文山级意象密度（不抄原词）。Original Mandarin vocal. Create + Inspo, not Cover. Style has no artist names.

## Status

| Field                      | Value                                                    |
| -------------------------- | -------------------------------------------------------- |
| Creative status            | p003 g001 parked; further iteration abandoned            |
| Provider status            | g001 submitted prompt-only after recording-match         |
| Listening status           | abandoned; no further listen/iterate on this track       |
| Release status             | Private experiment; not release-cleared                  |
| Working code               | mandarin-rnb / dui-bu-shang-jiao                         |
| Working title              | 对不上焦                                                 |
| Lane                       | mandarin-rnb                                             |
| Format                     | Mandarin male vocal; original early-2000s pop-R&B ballad |
| Target duration            | Custom 4:50                                              |
| Suno model                 | v5.5                                                     |
| Provider operation         | Create + low Audio Influence Inspo; not Cover            |
| Vocal                      | Male, generic selector; nasal hummed vocalise allowed    |
| Audio Influence (starting) | 25 if 伴奏 upload sticks                                 |
| Authorization basis        | User 同意 on p003 lyrics = authorize this Create         |
| Transport                  | playwright-cli (duration + gender + audio)               |

## Creative Direction

留下的人还在望，已经听出不对。夜色里隔着一层潮气：晚风把轮廓吹薄，灯在这一头，人在那一头亮了又散。第二段换成月光铺路——你走在光的深处，伸手捞到一捧雾。转折在桥：对上过的那一角，风里先消，望不回焦。

p003 起一句一乐句：主歌 7 字、前副歌 5 字、副歌 4+4 同属一拍。押韵：肩烟岸散 / 深沉 / 焦飘摇焦 / 路处雾糊 / 远散 / 角消眺焦。Suno 不能精确到逐字时间戳，靠字数齐、换行当换气、顶行 `lyrics begin at 0:12` 对齐进度。

指南针只借 2003 华语 R&B 小品的编制温度、以及《断了的弦》那种「隐喻当物理、画面当电影」的词密度。不借旋律、不借方文山原句、不借「哎哟」、不借「再怎么」钩子句法。p001 摄影器材/抽屉写实稿已作废。适当周式哼唱是声线，不是抄袭。

Style 栏不写艺术家姓名。禁用：弦/练/叶/山腰；一人份/伞/空位/外卖。

## Core palette

- 干净指弹吉他当脸；钢琴当床；克制小弦乐慢弓
- 指弹贝斯；中速真人轻鼓
- 华语男声靠前；句间鼻音哼鸣；副歌薄自叠
- 干房间，不要当代夜 R&B / Rhodes / 808

## Reference Evidence

| Evidence                              | Value                                                                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Vocal audio (do not prefer for Inspo) | `/Users/wufei2/Music/ai_music-reference-corpus/media/186011/source.m4a`                                                        |
| Backing audio (try Inspo first)       | `/Users/wufei2/Music/ai_music-reference-corpus/media/186013/source.m4a`                                                        |
| Manifest                              | `.../media/186013/manifest.json`                                                                                               |
| Classification                        | instrumental-reconstruction (FL Studio 扒带, not official stems)                                                               |
| Netease id                            | 186013 (backing) / 186011 (full vocal)                                                                                         |
| How to use                            | Compass only. Try backing as Inspo / AI 25, not Cover. If recording-match, Create prompt-only. Do not retain melody or lyrics. |

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- Style 栏不写艺术家姓名
- 不写成《只买一人份》的夜 R&B

## Parallel-session handoff

本文件是这首的入口。WIP：`docs/wip-dui-bu-shang-jiao-fragments.md`。兄弟纯音乐：`docs/songbook/emotional-electronic/still-beating.md`。

## Suno Package p003 — 对不上焦

Lyrics: Manual Mandarin, 一句一乐句 + 押韵（p001/p002 作废，全文在 WIP）。Style unchanged from p001.

### Lyrics

```text
lyrics begin at 0:12; instrumental only after 4:32

[Intro]
[Vocal Style: hummed, nasal]
mm
ah
mm
ah

[Verse 1]
[Energy: intimate]
晚风擦过你的肩
夜把轮廓吹成烟
我在灯火这一岸
看你一亮又散

[Pre-Chorus]
[Energy: building]
不是夜太深
是目光先沉

[Chorus]
[Vocal Style: close]
对不上焦 灯火远了飘
望了又望 人在光里摇
近在眼前 还是虚焦
对不上焦

[Verse 2]
[Energy: intimate]
月光铺成一条路
你走在光的深处
伸手去捞一捧雾
一步近了更模糊

[Pre-Chorus]
[Energy: building]
不是灯太远
是人先走散

[Chorus]
[Vocal Style: close]
对不上焦 灯火远了飘
望了又望 人在光里摇
近在眼前 还是虚焦
对不上焦

[Interlude]
[Vocal Style: hummed, nasal]
mm
ah
mm
ah

[Bridge]
[Energy: stripped, minimal]
对上过的那一角
风里先散又先消
我还在灯下远眺
知道望不回焦

[Final Chorus]
[Vocal Style: harmonized]
对不上焦 灯火远了飘
望了又望 人在光里摇
近在眼前 还是虚焦
对不上焦
望不回焦

[Outro]
[Vocal Style: hummed, nasal]
mm
ah
虚焦

[End]
```

Character count: 711 of 5000. source_hash `afd5b41c1b6d3585b6e74a3a3f8cb5a9637c1c06dce71f42a9864fc0a83e9a4f`.

### Style of Music

hummed-intro nasal Mandarin male vocalise between phrases, early-2000s Mandarin pop-R&B ballad, fingerpicked clean electric guitar lead, acoustic-piano bed with small string section slow bows, fingered electric bass and light live mid-tempo ballad drums, dry room, lazy sliding stacked self-harmonies

Character count: 300 of 1000.

### Exclude Styles

trap 808s, auto-tune pop vocal, trailer brass

Character count: 45.

| Control         | Value                                                                   |
| --------------- | ----------------------------------------------------------------------- |
| Model           | v5.5                                                                    |
| Lyrics mode     | Manual                                                                  |
| Vocal gender    | Male                                                                    |
| Weirdness       | 55                                                                      |
| Style Influence | 78                                                                      |
| Audio Influence | 25 (if Inspo attaches)                                                  |
| Duration        | Custom 4:50                                                             |
| Voice / Inspo   | Try backing `186013` as Inspo, not Cover. Stop if recording-match.      |
| Transport       | playwright-cli attached to logged-in Chrome (duration + gender + audio) |

### Wild Card

guitar-led early-2000s Mandarin pop-R&B ballad (same hummed vocalise; guitar even more the face).

## Probe Create p003 — 2026-08-31

Filled Advanced v5.5 on the logged-in create page: lyrics (p003, line breaks restored), style, exclude, title **对不上焦**, Male, Write, Custom **4:50**, Weirdness **55**, Style Influence **78**. Credits before this song: **9,890**.

Uploaded compass backing `/Users/wufei2/Music/ai_music-reference-corpus/media/186013/source.m4a` via **+ Audio → Upload**, intending Inspo / Audio Influence 25, not Cover. Did not use full-vocal `186011`.

Provider toast, verbatim:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

Did not trim, pitch-shift, or otherwise evade the match. Audio did not attach.

User standing rule (2026-08-18): if upload is not flagged as an existing recording, use reference audio; otherwise Create without it.

Prompt-only Create submitted once. Credits **9,890 → 9,880**. Pair (g001):

- https://suno.com/song/f0dfbfc9-e446-4491-bded-390f9bb087fa
- https://suno.com/song/60b6a6a2-85ef-466f-b032-e6a184852d1b

Batch `5fe69417-5548-4148-afe0-4c07d7b0149c`. Advanced v5.5, Male, Write, Custom 4:50, W55, SI78, no audio. No download.

Further iteration abandoned 2026-08-31. Work continues on Still Beating.

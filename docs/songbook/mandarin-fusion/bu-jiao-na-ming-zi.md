# mandarin-fusion — 不叫那名字

> **LATEST STATE: 2026-09-04 p001 Mandarin g001 + p002 English g002 submitted. Both unheard.**
>
> Working title **不叫那名字**. Compass is 周杰伦《以父之名》sonic pocket only (organ / wordless choir space / Mandarin sung-spoken / midtempo pulse). Original Mandarin male vocal; new hall-at-dawn story. Create, not Cover. Style has no artist names.

## Status

| Field                      | Value                                                       |
| -------------------------- | ----------------------------------------------------------- |
| Creative status            | p001 g001 + p002 g002 submitted; unheard                    |
| Provider status            | 2 Creates prompt-only (compass hung on first try)           |
| Listening status           | unheard (do not fake listen)                                |
| Release status             | Private experiment; not release-cleared                     |
| Working code               | mandarin-fusion / bu-jiao-na-ming-zi                        |
| Working title              | 不叫那名字                                                  |
| Lane                       | mandarin-fusion                                             |
| Format                     | Mandarin male vocal; original organ + hip-hop fusion        |
| Target duration            | Custom 4:05                                                 |
| Suno model                 | v5.5 / chirp-fenix                                          |
| Provider operation         | Create; prompt-only after hung compass upload; not Cover    |
| Vocal                      | Male; intimate R&B-tinged sung + rhythmic spoken verses     |
| Audio Influence (starting) | 22 if Inspo had stuck; did not stick                        |
| Authorization basis        | User authorized Mandarin Create, then English Create (`要`) |
| Transport                  | playwright-cdp-page on logged-in Chrome `run=HALL`          |
| Creates authorized         | 2                                                           |
| Creates spent              | 2 / 2                                                       |
| Credits                    | 9,770 → 9,750                                               |
| Ledger                     | `docs/explorer-runs/20260904-HALL.md`                       |

## Creative Direction

同戏剧温度（名、厅堂、雾、黎明），全新情节。钩子短句叠打：**我不叫那名字 / 雾散了 / 我也不喊**。

指南针只借编制：管风琴当床、无词圣咏当空间、国语唱/说、约 89 BPM hip-hop 脉搏、中段抽空。不借原词、原旋律、Ave Maria / Pie Jesu、父/祷告/圣堂叙事。

Style 栏不写艺术家姓名。

## Core palette

- 管风琴和声床；无词远距合唱当光晕，不当歌词
- 干踢鼓、克制 hi-hat；疏钢琴；低风琴踏板
- 华语男声靠前；主歌可唱可说；副歌唱出来
- 句间留白；Breakdown 抽空

## Reference Evidence

| Evidence    | Value                                                                   |
| ----------- | ----------------------------------------------------------------------- |
| Vocal audio | `/Users/wufei2/Music/ai_music-reference-corpus/media/186014/source.m4a` |
| Manifest    | `.../media/186014/manifest.json`                                        |
| Netease id  | 186014                                                                  |
| How to use  | Compass only. Tried + Audio Upload as Inspo / AI 22, not Cover. Hung.   |

## Exclusions

- 不保留参考旋律、歌词、礼文原文
- 不走 Cover / 高 Audio Influence
- Style 栏不写艺术家姓名
- 不要 trailer brass、EDM drop、autotune pop rap

## Parallel-session handoff

本文件是这首的入口。WIP：`docs/wip-bu-jiao-na-ming-zi-fragments.md`。Packages：`docs/explorer-runs/HALL-packages/`。

## Suno Package p001

Lyrics: Manual Mandarin, ST+CE+RA from Lyric Transformer (`complete_with_caveats`, non-Latin structure-only). Hook verbatim.

### Lyrics

```text
[Instrumental Intro]
[Instrument: organ]
[Mood: spacious, hollow]

[Verse 1]
[Vocal Style: hushed, sung]
厅里的灯还亮着
牌匾上是别人写的字
雾贴着石板不走
我把鞋留在门外

[Verse 2]
[Vocal Style: rhythmic spoken]
这名字开门
这名字关门
他们说跟我走
我只跟着回声

[Pre-Chorus]
[Energy: building]
我没有跪下
也没有抬头
钟只响了一声
就停了

[Chorus]
我不叫那名字
厅堂空着也亮着
雾散了
我也不喊
我不叫那名字
让它留在门上

[Verse 3]
[Vocal Style: sung]
走廊还是那么长
烛火自己晃
谁在窗边等一个回答
我把灯吹掉

[Verse 4]
[Vocal Style: rhythmic spoken]
开门的是名
关门的也是名
他们要我应一声
我把声音咬进牙龈
长桌还摆着空位
酒凉了也没人敬
谁在背后数我的过
那不是我的罪名
我只是不想
被一块木头决定

[Breakdown]
[Energy: stripped, sparse]

[Bridge]
黎明不问谁
石板还是湿的
我把那三个字
放回原处

[Final Chorus]
我不叫那名字
厅堂空着也亮着
雾散了
我也不喊
门开着
我走了

[Outro]
[Energy: minimal, fading to silence]
天刚亮
厅还空着

[End]
```

### Style Prompt (v5.5 Pro) — 417/1000

```text
dark Mandarin hip-hop, hall-at-dawn drama, intimate male Mandarin R&B lead, pipe organ harmonic bed, wordless distant choir vocalise, 89 BPM hip-hop pulse, spoken-sung verses, anthemic sung chorus, dry tight kick, restrained hats, sparse piano, low organ pedals, air between phrases, subtractive empty space, choir mixed as spatial halo, dynamic shifts, D minor with a lift, restrained string halo, wide dark hall mix
```

### Exclude Styles

`trailer brass, EDM drops, autotune pop rap`

### Settings as intended vs as shipped

| Field           | Intended       | Shipped on g001                             |
| --------------- | -------------- | ------------------------------------------- |
| Vocal gender    | Male           | Male (clicked in fill)                      |
| Lyrics Mode     | Manual / Write | Write                                       |
| Model           | v5.5           | v5.5                                        |
| Duration        | Custom 4:05    | Custom 4:05                                 |
| Weirdness       | 64             | **50** (ArrowRight slider set did not move) |
| Style Influence | 76             | **50** (same)                               |
| Audio Influence | 22 Inspo       | n/a — no audio attached                     |

Intended sliders were chosen fresh for this fusion (counter-genre Weirdness 60–70; verse-chorus SI 75–80). Transport failed to move the sliders; do not pretend g001 was heard at W64/SI76.

## Probe Create g001

Tried compass upload via **+ Audio → Upload** (`source.m4a`, ~14 MB). Dialog stayed on **Uploading Clip** for more than two minutes. No `This audio matches an existing recording` toast. Cancelled. Did not trim, pitch-shift, or retry-evade. Create ran prompt-only. No download.

| id   | identity         | title      | clip ids                                                                       | credits before |
| ---- | ---------------- | ---------- | ------------------------------------------------------------------------------ | -------------- |
| p001 | organ-hop-fusion | 不叫那名字 | `0c580e11-ad19-4ff6-9a00-6835871b5111`, `2d9a11e0-ac8b-4fe5-a48d-0c4961986b82` | 9,770          |

Batch `825e5d21-bc03-4681-bb2d-735b32363e55`. Listening pending vs compass.

## Suno Package p002 — English vocal

Same story, same fusion DNA. Sung in English. Submitted prompt-only as g002. Hook cluster on -air: bare / dare / there.

### Lyrics

```text
[Instrumental Intro]
[Instrument: organ]
[Mood: spacious]

[Verse 1]
[Vocal Style: hushed, sung]
The hall is still burning low
The plaque is in another hand
Fog pins the flagstones below
I leave my shoes where I stand

[Verse 2]
[Vocal Style: rhythmic spoken]
This name opens a door
This name seals it tight
They say walk with me
I follow the night

[Pre-Chorus]
[Vocal Style: sung]
[Mood: tense]
I didn't kneel
Didn't raise my head
The bell struck once
Then it went dead

[Chorus]
[Vocal Style: sung]
I don't call that name
The hall stays lit and bare
Fog is gone
I still don't dare
I don't call that name
Leave it hanging there

[Verse 3]
[Vocal Style: hushed, sung]
The hallway runs so long
The candle will not still
A window wants a word
I blow it out at will

[Verse 4]
[Vocal Style: rhythmic spoken]
The name that opens
The name that closes
They want my yes
I swallow the rest
Empty chairs in a row
The wine went cold, no toast
Someone lists my faults
That isn't my ghost
I just don't want
A plank of wood as host

[Breakdown]

[Bridge]
[Vocal Style: sung]
Dawn doesn't ask who
The stones are still wet
I lay those three letters
Back where they were set

[Final Chorus]
[Vocal Style: sung]
I don't call that name
The hall stays lit and bare
Fog is gone
I still don't dare
The door hangs open
I walk out of there

[Outro]
[Vocal Style: soft, sung]
Day just broke
The hall is still bare

[End]
```

### Style Prompt (v5.5 Pro) — 424/1000

```text
dark hip-hop sung in English, hall-at-dawn drama, intimate male R&B lead, pipe organ harmonic bed, wordless distant choir vocalise, 89 BPM hip-hop pulse, rhythmic spoken-sung verses, anthemic sung chorus, dry tight kick, restrained hats, sparse piano, low organ pedals, air between phrases, subtractive empty space, choir mixed as spatial halo, dynamic shifts, D minor with a lift, restrained string halo, wide dark hall mix
```

Exclude: `trailer brass, EDM drops, autotune pop rap`

### Settings shipped on g002

Male, Write, Custom **4:05**, Weirdness **64**, Style Influence **76**. Prompt-only. No audio.

## Probe Create g002

Prompt-only. Compass not retried (prior upload hung). Sliders set by focusing the control then Arrow keys (mouse clicks were swallowed by a leftover "Clear entire form?" dialog on the first attempt; that dialog was cancelled, then arrows landed).

| id   | identity            | title                | clip ids                                                                       | credits before |
| ---- | ------------------- | -------------------- | ------------------------------------------------------------------------------ | -------------- |
| p002 | organ-hop-fusion-en | Don't Call That Name | `53f3ce16-9090-432f-a1df-2d02696625ce`, `837a43bb-dbe9-49a5-979d-86b1b325014b` | 9,760          |

Batch `ea2c2b87-26c6-4f08-8e09-bac01bce32af`. Listening pending.

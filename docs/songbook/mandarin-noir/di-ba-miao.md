# mandarin-noir — 第八秒

> **LATEST STATE: 2026-09-04 p001 g001 submitted (unheard).**
>
> Working title **第八秒**. Compass is B 站翻唱《夜的第七章》sonic pocket only (cold piano / dark strings / Mandarin spoken-sung / midtempo hip-hop pulse). Original Mandarin male rap + female sung hook; new CCTV-night case. Create, not Cover. Style has no artist names.

## Status

| Field                      | Value                                                               |
| -------------------------- | ------------------------------------------------------------------- |
| Creative status            | p001 g001 submitted; unheard                                        |
| Provider status            | 1/1 Create prompt-only after compass matched existing-recording     |
| Listening status           | unheard (do not fake listen)                                        |
| Release status             | Private experiment; not release-cleared                             |
| Working code               | mandarin-noir / di-ba-miao                                          |
| Working title              | 第八秒                                                              |
| Lane                       | mandarin-noir                                                       |
| Format                     | Mandarin male dense narrative rap + female sung short hook          |
| Target duration            | Custom 3:52                                                         |
| Suno model                 | v5.5 / chirp-fenix                                                  |
| Provider operation         | Create; prompt-only after existing-recording; not Cover             |
| Vocal                      | Male selector; lyrics tag female chorus per-line                    |
| Audio Influence (starting) | 22 if Inspo had stuck; did not stick                                |
| Authorization basis        | User authorized one Create on 2026-09-04 (`可以，授权你直接create`) |
| Transport                  | playwright-cli + CDP on logged-in Chrome `run=N8`                   |
| Creates authorized         | 1                                                                   |
| Creates spent              | 1 / 1                                                               |
| Credits                    | 9,750 → 9,740                                                       |
| Ledger                     | `docs/explorer-runs/20260904-N8.md`                                 |

## Creative Direction

夜班监控室。便利店回放里女人走进来，灯管跳了一下，她抬头看镜头，嘴动了。硬盘只留前八秒。男声是后来把这段拖来拖去的人；女声是没被录进去的后半句。钩子短句叠打：**停在第八秒 / 后半句没有**。

指南针只借编制：冷钢琴、暗弦对位、指弹电贝斯、约 85 BPM hip-hop 脉搏、句间留白。不借原词、原旋律、1983/小巷/十二月/第七章。

Style 栏不写艺术家姓名。

## Core palette

- 冷干钢琴当脸；暗弦对位；指弹电贝斯
- 干踢鼓、克制 hi-hat；拨弦、定音鼓点缀
- 华语男声靠前密说；女声副歌唱实、短钩子
- 句间留白；Breakdown 抽空

## Reference Evidence

| Evidence    | Value                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------- |
| Vocal audio | `/Users/wufei2/Music/ai_music-reference-corpus/media/bilibili/BV1YP4y1p78Q/source.m4a`       |
| Manifest    | `.../media/bilibili/BV1YP4y1p78Q/manifest.json`                                              |
| Source      | Bilibili BV1YP4y1p78Q cover (大力滴滴滴), not original master                                |
| How to use  | Compass only. Tried + Audio Upload as Inspo / AI 22, not Cover. Existing-recording; dropped. |

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- Style 栏不写艺术家姓名
- 不要 trailer brass、EDM drop、autotune pop rap、screaming vocals

## Parallel-session handoff

本文件是这首的入口。WIP：`docs/wip-di-ba-miao-fragments.md`。Packages：`docs/explorer-runs/N8-packages/`。

## Suno Package p001

Lyrics: Manual Mandarin, ST+CE+RA from Lyric Transformer (`complete_with_caveats`, non-Latin structure-only). Hook verbatim.

### Lyrics

```text
[Mood: haunting]

[Instrumental Intro]
[Energy: sparse]

[Verse 1]
[Vocal Style: rhythmic spoken]
[Male] 灯管跳了一下
[Male] 她走进便利店的画面
[Male] 手里没有袋子 也没有付钱
[Male] 抬头的角度刚好对着镜头
[Male] 嘴动了八秒 画面切断
[Male] 磁头沙沙响 夜班只剩我
[Male] 像有人把后半句咬在牙齿后面

[Pre-Chorus]
[Energy: building]
[Vocal Style: rhythmic spoken]
[Male] 回放键按到底
[Male] 还是那八秒
[Male] 进度条拖到尽头
[Male] 尽头还是切断

[Chorus]
[Vocal Style: sung]
[Female] 停在第八秒
[Female] 后半句没有
[Female] 停在第八秒
[Female] 你往后拖也没有

[Verse 2]
[Vocal Style: rhythmic spoken]
[Male] 她不是在看货架 货架是空的
[Male] 她是在看我
[Male] 灯管再跳一次我暂停
[Male] 像素里那张嘴还张着
[Male] 硬盘写满了雪花 后半句被盖成噪点
[Male] 只听见电流贴着耳朵
[Male] 我把这段存了三份
[Male] 三份都在第八秒停住

[Chorus]
[Vocal Style: sung]
[Female] 停在第八秒
[Female] 后半句没有
[Female] 停在第八秒
[Female] 后半句没有

[Breakdown]
[Energy: stripped, minimal]
[Vocal Style: whispered]
[Male] 灯管
[Male] 跳了一下

[Bridge]
[Vocal Style: rhythmic spoken]
[Male] 我去到那家店
[Male] 灯管还在跳 门开着
[Male] 没有人 地上没有脚印
[Male] 镜头还对着空位子
[Male] 我对着空说
[Male] 你后半句是什么

[Final Chorus]
[Vocal Style: sung]
[Female] 停在第八秒
[Female] 后半句没有
[Female] 停在第八秒 (没有)
[Female] 灯管跳了一下
[Female] 人已经不在了

[Outro]
[Energy: minimal, fading to silence]
[Vocal Style: whispered]
[Male] 画面冻住
[Male] 我没有按播放

[End]
```

### Style Prompt (v5.5) — 664/1000

male Mandarin low close-miked rhythmic spoken-sung verses, female Mandarin sung chorus, dark narrative hip-hop, night-shift CCTV tension, 85 BPM hip-hop pulse, 4/4 with air between phrases, cold dry piano as the face, dark string ensemble in counterpoint, fingered electric bass, tight dry kick, restrained hats, sparse verse instrumentation, holes between rap phrases, short forward sung female hook, pizzicato punctuation, rare timpani accents, bell and vibraphone sparks, reverse-cymbal whoosh one-shots, subtractive breakdown of piano plus one high string harmonic, distant wordless-ah halo under sung chorus, wide dark hall mix with unused air, dynamic shifts

### Exclude Styles

trailer brass, EDM drop, autotune pop rap, screaming vocals

### Settings

- Vocal Gender: Male
- Lyrics Mode: Manual
- Weirdness: 63 — dual spoken/sung fusion; default 50 would polish it into sung-pop-with-strings
- Style Influence: 78 — keep piano/strings/pulse/gender split tight, below the ~80 plateau
- Audio Influence: 22 intended; not applied (compass blocked)

### Song Title

第八秒

## Probe Create p001

| Field     | Value                                                                                                                                                                                                      |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Batch     | `2ec9cce3-f8fd-4e4b-844e-9ff1b678e7e9`                                                                                                                                                                     |
| Clips     | [`25f38d44-4769-410b-82bc-924f03e475f4`](https://suno.com/song/25f38d44-4769-410b-82bc-924f03e475f4), [`87989abc-cbc9-45cf-b2b5-173513669ec6`](https://suno.com/song/87989abc-cbc9-45cf-b2b5-173513669ec6) |
| Audio     | prompt-only after existing-recording                                                                                                                                                                       |
| Listening | unheard                                                                                                                                                                                                    |

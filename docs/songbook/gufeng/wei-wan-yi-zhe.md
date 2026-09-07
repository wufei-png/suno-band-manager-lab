# gufeng — 未完一折

> **LATEST STATE: G1 explorer 5/5 Creates submitted prompt-only. Listening pending. Do not pretend clips were heard.**
>
> Working title **未完一折**. Compass is 邓寓君（等什么君）《辞九门回忆》sonic pocket only. Original Mandarin female vocal; new 戏台 story. Create, not Cover. Style has no artist names.

## Status

| Field                      | Value                                                                |
| -------------------------- | -------------------------------------------------------------------- |
| Creative status            | G1 explorer submitted; unheard                                       |
| Provider status            | 5/5 Creates prompt-only after recording-match                        |
| Listening status           | unheard (do not fake listen)                                         |
| Release status             | Private experiment; not release-cleared                              |
| Working code               | gufeng / wei-wan-yi-zhe                                              |
| Working title              | 未完一折                                                             |
| Lane                       | gufeng                                                               |
| Format                     | Mandarin female vocal; original 国风流行 ballad                      |
| Target duration            | Custom 3:35 (A/B) / 3:25 (C)                                         |
| Suno model                 | v5.5 / chirp-fenix                                                   |
| Provider operation         | Create; prompt-only after compass upload flagged; not Cover          |
| Vocal                      | Female; sung breathy; light traditional diction on chorus peaks only |
| Audio Influence (starting) | 25 if upload had stuck; did not stick                                |
| Authorization basis        | User authorized 5 first-round Creates on 2026-09-03                  |
| Transport                  | playwright-cli + page CDP on logged-in Chrome `run=G1`               |
| Creates authorized         | 5                                                                    |
| Creates spent              | 5 / 5                                                                |
| Credits                    | 9,820 → 9,770                                                        |
| Ledger                     | `docs/explorer-runs/20260903-G1.md`                                  |

## Creative Direction

走的人把最后一句留在台上，好让戏看起来还没散。钩子是短句叠打：**灯未落 / 人先走 / 这一折 / 我不唱完**。

指南针只借《辞九门回忆》的编制温度：半拍主歌、副歌抬升、古筝笛二胡、段间真留白、女声气声加一点传统咬字。不借原词、原旋律、原钩子句法。

Style 栏不写艺术家姓名。戏腔点到即止，避免滑成京剧戏仿。

## Core palette

- 古筝 / 笛当脸；二胡光晕；琵琶点缀
- 主歌几乎无鼓；副歌克制现代踢踩后回到静
- 华语女声靠前，唱不是耳语
- 句间真休息，不要把空隙填满

## Identities (this session)

1. **A 近指南针** — 国风流行 ballad；古筝+笛；半拍主歌；副歌鼓抬升。2 Creates。
2. **B 更空更现代** — 干近麦、延迟笛、几乎无鼓、长衰减。2 Creates。
3. **C 钩子更短更狠** — 副歌才有鼓、紧古筝固定音型、钩子咬死再留白。1 Create。

## Reference Evidence

| Evidence    | Value                                                                       |
| ----------- | --------------------------------------------------------------------------- |
| Vocal audio | `/Users/wufei2/Music/ai_music-reference-corpus/media/1352968308/source.m4a` |
| Manifest    | `.../media/1352968308/manifest.json`                                        |
| Netease id  | 1352968308                                                                  |
| How to use  | Compass only. Tried + Audio Upload as Inspo / AI 25, not Cover. Flagged.    |

## Exclusions

- 不保留参考旋律、歌词、钩子句法
- 不走 Cover / 高 Audio Influence
- Style 栏不写艺术家姓名
- 不写成京剧戏仿、动漫 OP、trap 808

## Parallel-session handoff

本文件是这首的入口。WIP：`docs/wip-gufeng-from-ci-jiu-men-fragments.md`。Packages：`docs/explorer-runs/G1-packages/`。

## Suno Package p001 — shared lyrics

Lyrics: Manual Mandarin, ST+WF from Lyric Transformer (`complete_with_caveats`, non-Latin structure-only). Hook verbatim.

### Lyrics

```text
[Intro]
[Vocal Style: hummed, airy]
mm
ah

[Half-Time]
[Verse 1]
更鼓未停
袖上还沾粉
镜子里的脸
不是要走的人

[Pre-Chorus]
帘一动
灯还亮
最后一句
放在台中央

[Chorus]
灯未落
人先走
这一折
我不唱完
灯未落
人先走
那一声
留在空台上

[Instrumental]
[Energy: stripped, minimal]

[Half-Time]
[Verse 2]
妆还在
人已侧身
他们在鼓掌
我走后门

[Pre-Chorus]
更还敲
我不回头
没说的那句
交给下一更

[Chorus]
灯未落
人先走
这一折
我不唱完
灯未落
人先走
那一声
留在空台上

[Bridge]
若有人问
戏散了没有
你就说
还在演
我把名字
留在水牌上
字会自己
淡下去

[Final Chorus]
灯未落
人先走
这一折
我不唱完
灯未落
人先走
空台还热
我已走远

[Outro]
[Vocal Style: hummed, airy]
mm
ah

[Fade Out]

[End]
```

### Settings (shared)

- Vocal Gender: Female
- Lyrics Mode: Manual / Write
- Model: v5.5

### Identity A — near compass

Style Prompt (v5.5 Pro) — 389/1000

```text
contemporary Mandarin folk-pop ballad, bittersweet night-theater mood, close sung breathy female Mandarin vocal with light traditional diction only on chorus peaks, guzheng and dizi lead with erhu halo and pipa accents, harmony-led halftime verses almost drumless, chorus lifts with restrained modern kick and snare then returning to quiet, large rests between phrases, radio-ready dry mix
```

Exclude: `Chinese opera, anime opening, autotune`
Weirdness 58 / Style Influence 78 / Custom 3:35

### Identity B — empty theater

Style Prompt (v5.5 Pro) — 279/1000

```text
sparse contemporary Mandarin folk-pop, empty night-theater mood, dry close sung female Mandarin vocal, long decaying guzheng with delayed dizi answers, almost no drums until a late thin chorus pulse, large rests and long decay tails, modern dry mix with few instruments far apart
```

Exclude: `Chinese opera, anime opening, lush pads`
Weirdness 68 / Style Influence 74 / Custom 3:35

### Identity C — short hook

Style Prompt (v5.5 Pro) — 263/1000

```text
contemporary Mandarin folk-pop, focused bittersweet hook, close sung female Mandarin vocal landing hook syllables hard then leaving rest, punchy sparse drums on chorus only, tight guzheng ostinato with pipa attack, dry attack-forward mix, hummed post-chorus motif
```

Exclude: `Chinese opera, anime opening, trap 808`
Weirdness 54 / Style Influence 80 / Custom 3:25

## Probe Create G1

Tried compass upload via **+ Audio → Upload** (`source.m4a`). Provider toast:

> This audio matches an existing recording
> Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.

No credits spent on the upload. All five Creates ran prompt-only. No download.

| id   | identity        | title       | clip ids                                                                       | credits before |
| ---- | --------------- | ----------- | ------------------------------------------------------------------------------ | -------------- |
| p001 | A-near-compass  | 未完一折 A1 | `84aff6d0-6076-45c3-9c80-00820475a9df`, `9edc2fdb-a0d5-491f-b94a-15284f42c1dd` | 9,820          |
| p002 | A-near-compass  | 未完一折 A2 | `90e09676-e5a4-4a43-8879-e92166f12a31`, `96024e87-0ad4-4d8f-85dd-a742d4495edf` | 9,810          |
| p003 | B-empty-theater | 未完一折 B1 | `0f9ce3a6-3281-49fc-a8e1-c379db58c72f`, `6d50fa46-250a-4082-a2bc-266cc7213f52` | 9,800          |
| p004 | B-empty-theater | 未完一折 B2 | `766b9b6a-957d-498b-96e2-b47bf575d283`, `eb1e87ff-100b-4358-9b5b-82b906994a5c` | 9,790          |
| p005 | C-short-hook    | 未完一折 C1 | `3199fa0e-d77f-4563-aa23-d611a4f6de2b`, `c587c659-b403-405a-ae9f-cd9b104d0575` | 9,780          |

Listening pending vs compass. After review, iterate the identity that earns it.

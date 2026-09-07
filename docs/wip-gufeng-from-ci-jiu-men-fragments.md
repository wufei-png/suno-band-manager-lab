# WIP — 古风指南针（辞九门回忆 compass）

> 工作码未定。指南针是邓寓君（等什么君）《辞九门回忆》授权参考音频。
> 只借抽象音乐属性；不保留原词、原旋律、原钩子句法。
> 捕获日期：2026-09-03

## Compass facts (source, not inference)

- 本地：`/Users/wufei2/Music/ai_music-reference-corpus/media/1352968308/source.m4a`
- 演唱：邓寓君（等什么君）翻唱，不是冰幽、解忧草原唱母带
- 原作词虫二颠；原作曲/编曲妖狐公子、唯子
- 时长 240.32s；AAC 48 kHz stereo；约 199 kb/s
- 用户标记：辞九门回忆（等什么君）
- 权利依据：manifest `user-confirmed-owned-or-authorized`
- agent-context：未经进一步授权不得移动/转码/覆盖/上传；本次用户已要求先走参考音频功能，若 existing-recording 则退回只借风格与乐器

## Program analysis (librosa, 2026-09-03) — 听音/程序推断，不是来源元数据

- 全局拍格 ~143.6 BPM；主歌/前奏/尾奏窗口常报 71.8（半拍感）。IBI 很稳（std 0.016s）。
- 调性相关：B minor 最强，其次 F# minor / D major。Chroma 峰在 F#。
- 谐波能量 0.733，打击能量 0.086：编制是旋律/和声主导，不是鼓主导。
- 频谱重心均值 1676 Hz：中高频不刺，古风弹拨+人声中段为主。
- 力度弧（相对峰值）：
  - 0–27s 前奏/制作信息区，逐步起来
  - 27–55s 主歌较收（约 -9 到 -12 dB）
  - 55–110s 副歌+中段抬升（约 -5 dB）
  - **110–125s 大留白**（掉到约 -13.6 dB，打击几乎没）
  - 135–164s 主歌二再收
  - 164–210s 副歌二再满
  - 215s 后长尾衰减，230s 后近静音
- Novelty 边界约：11.5 / 14.8 / 111.5 / 123.2 / 136.5 / 218.2 s
- 副歌段 presence(2–5k) 与 air 明显升高；主歌 bass/lowmid 占比更高、sub 更少

## Structural sketch from LRC timestamps (reference form only)

不抄原词。只记段落功能：

- ~0:00–0:27 制作信息/器乐入
- ~0:27 主歌：短句起，第三句拉长
- ~0:40 预副：门/口 对仗推进
- ~0:56 **钩子区**：超短句叠打，这是耳虫所在
- ~1:22 中段换画面（不是副歌重复）
- ~1:41–2:15 **长器乐留白**（约 34s）
- ~2:15 主歌二（画面换，句式同构）
- ~2:44 副歌二
- ~3:10 中段二（词变，功能同）
- ~3:30–4:00 收、留土/花意象后淡出

## Direction notes (pre-grill, agent)

- Create + 低 Audio Influence Inspo，不 Cover。
- 商业成名曲，existing-recording match 概率高；命中则 prompt-only。
- 目录核查：`docs/` 无古风/国风/戏腔既有条目。相对现有 songbook 是新领地。
- 音乐设计默认（待用户否定）：Mandarin 人声；半拍主歌 / 副歌抬升；短句 hook；段间真留白；戏腔点到即止（避免 Suno 滑成京剧戏仿）。
- 待问：人声性别；词的世界（新古风故事 vs 当代主题借音色）；第一轮 5 Create 的身份切法。

## Locked 2026-09-03 (user)

- 人声：女声
- 词：新古风故事（戏台/江湖气质，词曲全新）
- 第一轮 5 Create：3 个身份，约 2+2+1（A 近指南针 / B 更空更现代 / C 钩子更短更狠）
- 工作标题：**未完一折**
- 机制：走的人把最后一句留在台上，好让戏看起来还没散
- 禁用原曲可识别表达：戏子多秋、情深旧、衣冠老朽、黄泉、入得此门、误闯天家、佛前茶、二月花、重楼、胭脂楼

## Swing 1 — 未完一折 lyrics [agent] drafted 2026-09-03

```text
[Intro]
[Vocal Style: hummed, airy]
mm
ah

[Verse]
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

[Verse]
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
```

## Transformer pass (ST+WF) 2026-09-03

Metatag-only: numbered verses, `[Half-Time]` before verses, empty `[Instrumental]` + `[Energy: stripped, minimal]`, `[Fade Out]` `[End]`. Chinese lines and hook unchanged. `source_hash=323c4002b78ae4c1205b54ec0528cf1f65c3f7029e72cfc724a561820cb8b95f`.

## G1 Create 2026-09-03

Compass upload flagged existing-recording. 5 prompt-only Creates, 50 credits, **9,820 → 9,770**. Listening pending. Songbook: `docs/songbook/gufeng/wei-wan-yi-zhe.md`.

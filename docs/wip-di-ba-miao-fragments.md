# WIP — 第八秒

> **LATEST STATE: 2026-09-04 p001 g001 submitted prompt-only (compass existing-recording). Listening pending.**

## Locked direction (2026-09-04)

- Compass: `/Users/wufei2/Music/ai_music-reference-corpus/media/bilibili/BV1YP4y1p78Q/source.m4a`（B站翻唱《夜的第七章》，大力滴滴滴；非原版母带）
- 1A 男主歌说/唱 + 女声唱副歌（角色化，不是无词空间）
- 2A 夜里、有案子、全新案情（不碰 1983 / 小巷 / 十二月 / 第七章）
- 3A 密叙事说唱 + 短副歌钩子
- 4 按时长由前三点推定：Custom **3:52**
- 男声选择器 Male（主叙事是男 rap）；Style + 歌词 metatag 写明女声副歌。Suno 单性别滑杆可能把两人糊成一个——仍按 1A 试。
- v5.5 / chirp-fenix · 先试 Inspo / Audio Influence ~22；recording-match / 已有音频则撤文件走纯提示词
- 不裁切、不变调去躲检测
- Style 栏不写艺术家姓名
- 目标：好听、hook 短、句间留白、提示词写满

## Duration rationale (Mac, 2026-09-04)

3A 要两段密说唱才能把案子说完；1A 女声副歌至少落地两遍加一次终章，否则像客串；2A 要在第二段转向；用户要留白，所以前奏 + 一段抽空不能砍。3:20 会挤掉其中一层。参考本身 3:46。锁 **3:52**：比参考多几秒给女声进场，仍紧。

## Structural sketch — Mac, 2026-09-04

工作标题：**第八秒**

案情（全新，不借原曲侦探/1983巷）：夜班监控室。便利店回放里，一个女人走进画面，灯管跳了一下，她抬头看镜头，嘴动了。硬盘只肯留下前八秒，后半句被切断。男声是后来把这段拖来拖去的人；女声是那八秒里没被录进去的后半句——副歌由她唱。

钩子（女声，短，叠打）：

```text
停在第八秒
后半句没有
```

段落图（目标 3:52）：

```text
[Intro]           冷钢琴 + 弦乐缝 + 留白         ~0:14
[Verse 1]         男 密说唱 监控室 / 八秒画面     ~0:38
[Chorus]          女声 钩子叠打                   ~0:22
[Verse 2]         男 密说唱 转向：他听出她在看镜头 ~0:38
[Chorus]
[Breakdown]       抽空，只剩灯管和磁头             ~0:14
[Final Chorus]    女声钩子 + 男声低说垫一层
[Outro]           钢琴单音，画面冻住
```

禁用画面 / 句法（指南针污染）：一九八三年、小巷、十二月晴朗、第七章、打字机、福尔摩斯、如果邪恶是华丽残酷的乐章、原曲副歌长句、艺术家名。

禁用本仓库近作：厅堂/牌匾/以父之名温度（《不叫那名字》）；对焦/岸雾伞（《对不上焦》）。

编制口袋（抽象，非复刻）：~85 BPM，冷钢琴，电影弦乐对位，指弹电贝斯，克制 hip-hop 鼓，定音鼓点缀，拨弦，钟片，句间有洞。女声副歌唱实、靠前；男声偏低压着说。

## Source lyric swing — Mac, 2026-09-04

钩子锁定：停在第八秒 / 后半句没有。用户确认设计并授权一次 Create。

```text
第八秒

灯管跳了一下
她走进便利店的画面
手里没有袋子
也没有付钱
抬头的角度刚好对着镜头
嘴动了八秒
画面切断
回放键按到底
还是那八秒
磁头沙沙响
像有人把后半句咬在牙齿后面
夜班只剩我
进度条拖到尽头
尽头还是切断

停在第八秒
后半句没有
停在第八秒
你往后拖也没有

她不是在看货架
货架是空的
她是在看我
灯管再跳一次我暂停
像素里那张嘴还张着
硬盘写满了雪花
后半句被盖成噪点
音量开到最大
只听见电流贴着耳朵
我把这段存了三份
三份都在第八秒停住

灯管
跳了一下

我去到那家店
灯管还在跳
门开着
没有人
地上没有脚印
镜头还对着空位子
我对着空说
你后半句是什么

停在第八秒
后半句没有
停在第八秒
灯管跳了一下
人已经不在了

画面冻住
我没有按播放
```

## Transformed lyrics p001 — Lyric Transformer ST+CE+RA, 2026-09-04

status: complete_with_caveats · source_hash `c3340e028517f079df1508fd65166b6ec9fc07e4e83b966a35b21710f8a72686`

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

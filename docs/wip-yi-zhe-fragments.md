# WIP — 《这一折》

> **LATEST STATE: 2026-09-07 full 3 × 2 × 2 matrix submitted prompt-only (12 Creates, 24 candidates); listening pending.**
> This is a new experiment. The earlier `docs/wip-gufeng-from-ci-jiu-men-fragments.md`
> and `docs/songbook/gufeng/wei-wan-yi-zhe.md` are preserved as separate, unheard work.

## Reference boundary

- Compass audio: `/Users/wufei2/Music/ai_music-reference-corpus/media/1352968308/source.m4a`
- Use Suno Audio/Inspo first. If Suno reports an existing-recording match, remove the file and use only abstract style, instrumentation, structure, and emotional properties.
- Do not copy the reference song's lyrics, melody, hook syntax, identifiable vocal performance, artist name, or song title into prompts.

## User-confirmed direction — 2026-09-07

- Title: **《这一折》**
- Story: an ancient stage farewell between a female opera performer and her former onstage partner/lover; both remain alive, but the cause of separation stays unstated.
- Emotional posture: restrained acceptance, no blame and no pursuit.
- Imagery: red makeup, removing makeup, fading paint, empty stage; curtain, lamplight, rain, and the closing gong as supporting space.
- Language: verses lean classical; choruses become more direct and contemporary.
- Perspective: the verses avoid directly saying “你”; the chorus says “你” for the first time.
- Hook: earlier choruses use “我替你把这一折唱完”; the final chorus changes it to “我替你把这一生唱完”.
- Opening: empty-stage ambience only, no suona; close female vocal enters first.
- Suona: first appears after half of the first chorus hook as an answer to the vocal; later expands in the chorus.
- Structure: second chorus followed by 4–8 bars of instrumental space; final chorus reaches a full climax, then the accompaniment drops away for the final line.
- Target: 4:05, perceived 78–84 BPM, light low percussion/woodblock support, not continuous dense drums.
- Vocal space: close and relatively dry in verses, wider stage room in choruses, then close again for the final line.

## Authorized experiment matrix

All subsequent Create submissions for this song are authorized by the user.

- Vocal identity: (1) bright Beijing-opera dan/blue-green robe resonance; (2) Kunqu water-mill softness; (3) abstract hybrid of both.
- Suona direction: (B) penetrating chorus lift; (C) bright ceremonial contour against unresolved sad harmony.
- Production base: (A) traditional small ensemble; (C) traditional core with modern low-end and spacious filmic depth.
- Full matrix: 3 × 2 × 2 = 12 Creates, 120 credits, up to 24 candidates.
- Same narrative core and Hook across the matrix; lyrics may be lightly tailored per vocal identity for diction and line length.

## Draft 0 — original lyric source text

*Mac draft, created 2026-09-07 from the confirmed brief. This is source material for the formal Lyric Transformer pass, not yet the final Suno paste block.*

```text
台口的灯还亮着，雨声隔着帘慢慢落。
我卸下半面红妆，镜中只剩一张不肯谢幕的脸。
你曾和我并肩站在锣鼓里，把同一折唱到天明；
如今水牌换了位置，后台只留两双未收的靴。

我替你把这一折唱完。
你若听见，不必回头。

帘外的风吹散油彩，空席替我守着旧掌声。
锣声收在雨里，谁也不问这一折为何没有结局。
我把水袖叠好，把你的名字压进箱底，
不是忘了，只是这一台戏总要有人先退场。

我替你把这一折唱完。
你若听见，不必回头。

（器乐留白）

灯影摇到最后一更，台上台下都安静下来。
我仍站在旧位置，唱给那盏没有人的灯。
若这一生只剩一折，
我替你把这一生唱完。
```

## Formal pipeline record

- Lyric Transformer: canonical structured Mandarin lyrics plus three small vocal-identity variants, preserving the two Hook anchors.
- Style Prompt Builder: validated v5.5 prompts, exclusions, and fresh sliders for all 12 matrix cells.
- Provider: reference upload was rejected as an existing recording; all 12 authorized Creates ran prompt-only, with IDs, URLs, and credit reconciliation recorded below.

## Structured package capture — 2026-09-07

- Lyric Transformer canonical pass completed with caveat: Mandarin lyric mode is structure-only for syllable/rhyme/cliche analysis. Canonical source hash: `11e2e88261826304dbe670a33708f7a35191104d9b6863556c70240b3a4c3fda`.
- The final paste blocks below are three locally tailored variants derived from that canonical pass. They preserve the confirmed opening, first-half Hook suona entry, instrumental space, and final Hook.
- `validate-lyrics.py`: pass for all three variants; its shared constants import was temporarily supplied at runtime because the installed shared module lacks `SUNO_LYRICS_HARD_LIMIT` and `SUNO_LYRICS_QUALITY_BUDGET`. No skill file was modified.
- `section-length-checker.py`: pass, 12/12 sections, for all three variants.
- `validate-prompt.py`: pass for all 12 style/exclusion pairs. Only low-priority notices remain because the full prompt carries detail beyond the first 200 characters; essential genre, mood, vocal, and opening terms are front-loaded.
- At this capture point provider submission was pending; the later final provider reconciliation below records all 12 prompt-only Creates.

## Final Suno lyric paste blocks

### A — 旦角明亮穿透

```text
[Intro]
[Mood: empty stage, rain beyond curtain]
[Energy: stripped, minimal]
[Instrument: dry stage air, no suona]

[Verse 1]
[Mood: restrained, classical-leaning]
台口灯明
雨扣帘声
半面红妆
卸入镜中
曾共锣鼓
把一折唱至天明
今换水牌
后台只余两双未收的靴

[Pre-Chorus]
帘脚轻动
旧掌声未冷
未出口的半句
压在锣鼓之间

[Chorus]
[Mood: bittersweet]
[Instrument: suona answer]
我替你把这一折唱完
你若听见，不必回头
帘外风散，油彩渐淡
空席守着无人认领的掌声

[Verse 2]
[Mood: hushed, classical-leaning]
锣声沉入雨
曲终仍无问
水袖叠好
名字压进箱底
不是忘却
只是台上总有人先退
灯影一寸一寸冷下去
我把旧靴放回原处

[Pre-Chorus]
帘外无人应
台心还留着余温
未出口的半句
随最后一声木鱼沉

[Chorus]
[Mood: building, restrained]
[Instrument: suona answer]
我替你把这一折唱完
你若听见，不必回头
帘幕轻摇，旧色渐淡
空席仍替我收着掌声

[Instrumental]
[Energy: stripped, minimal]
[Instrument: guzheng, xiao, distant suona tail]

[Bridge]
[Energy: rising quietly]
最后一更
台上台下俱寂
我仍立旧位
唱向无人的灯
若此生只余一折
收锣一声，替沉默收场

[Final Chorus]
[Energy: massive, then release]
我替你把这一折唱完
你若听见，不必回头
帘幕将合，灯火渐远

[Breakdown]
[Energy: minimal, fading to silence]
[Vocal Style: soft, sung]
灯灭之后，空台无言
我替你把这一生唱完

[End]
```

### B — 昆曲水磨柔声

```text
[Intro]
[Mood: empty stage, rain beyond curtain]
[Energy: stripped, minimal]
[Instrument: dry stage air, no suona]

[Verse 1]
[Mood: restrained, classical-leaning]
台口的灯还亮着
细雨沿帘脚慢慢落
我把半面红妆卸下
让镜中人先替我谢幕
曾同一副水袖
在锣鼓深处唱到天明
今夜水牌换了位置
后台只剩两双未收的靴

[Pre-Chorus]
帘影轻轻一动
旧掌声还在远处盘旋
未说出口的半句
落在拍板与呼吸之间

[Chorus]
[Mood: bittersweet]
[Instrument: suona answer]
我替你把这一折唱完
你若听见，不必回头
帘外的风慢慢散了油彩
空席替我守着无人认领的掌声

[Verse 2]
[Mood: hushed, classical-leaning]
锣声沉进雨里
一折唱罢，仍无人问
我把水袖一寸一寸叠好
把名字藏进箱底的暗纹
不是忘却
只是台上总要有人先退
灯影沿着旧台阶冷下去
我仍把那双靴放回原处

[Pre-Chorus]
帘外无人应答
台心却还留着一点余温
未说出口的半句
随最后一声木鱼远去

[Chorus]
[Mood: building, restrained]
[Instrument: suona answer]
我替你把这一折唱完
你若听见，不必回头
帘幕在细雨中慢慢摇
空席仍替我收着旧掌声

[Instrumental]
[Energy: stripped, minimal]
[Instrument: guzheng, xiao, distant suona tail]

[Bridge]
[Energy: rising quietly]
最后一更，台上台下俱静
我还站在曾经并肩的位置
对着那盏无人认领的灯
把未完的气息慢慢唱尽
若此生只余一折
收锣一声，替沉默收场

[Final Chorus]
[Energy: massive, then release]
我替你把这一折唱完
你若听见，不必回头
帘幕将合，灯火渐远

[Breakdown]
[Energy: minimal, fading to silence]
[Vocal Style: soft, sung]
灯灭之后，空台无言
我替你把这一生唱完

[End]
```

### C — 抽象混合

```text
[Intro]
[Mood: empty stage, rain beyond curtain]
[Energy: stripped, minimal]
[Instrument: dry stage air, no suona]

[Verse 1]
[Mood: restrained, classical-leaning]
台口灯还亮着
雨声隔着帘落
我卸下半面红妆
镜里的人没有谢幕
曾和那人并肩站在锣鼓里
把一折唱到天明
如今水牌换了位置
后台只剩两双未收的靴

[Pre-Chorus]
帘子轻动
旧掌声还没有散
那句没说完的话
压在下一声锣之前

[Chorus]
[Mood: bittersweet]
[Instrument: suona answer]
我替你把这一折唱完
你若听见，不必回头
风吹淡了脸上的油彩
空席替我留下无人认领的掌声

[Verse 2]
[Mood: hushed, classical-leaning]
锣声落进雨里
曲终也没有人问
我把水袖叠好
把名字压进箱底
不是忘了
只是这一台戏总要有人先退
灯影一寸一寸远去
我把旧靴放回原处

[Pre-Chorus]
台下没有回声
台心却还留着余温
那句没说完的话
跟着最后一声木鱼沉下去

[Chorus]
[Mood: building, restrained]
[Instrument: suona answer]
我替你把这一折唱完
你若听见，不必回头
帘幕轻摇，旧色慢慢褪去
空席仍替我收着掌声

[Instrumental]
[Energy: stripped, minimal]
[Instrument: guzheng, xiao, distant suona tail]

[Bridge]
[Energy: rising quietly]
最后一更
台上台下终于安静
我还站在旧位置
唱给那盏没有人的灯
若这一生只剩一折
收锣一声，就让沉默收场

[Final Chorus]
[Energy: massive, then release]
我替你把这一折唱完
你若听见，不必回头
帘幕将合，灯火渐远

[Breakdown]
[Energy: minimal, fading to silence]
[Vocal Style: soft, sung]
灯灭之后，空台无言
我替你把这一生唱完

[End]
```

## Matrix manifest

| Code | Package ID | Cell | Lyric block | Weirdness / Style Influence |
|---|---|---|---|---|
| A1 | `A_dan-B_penetrating-A_traditional` | 旦角明亮穿透 / 唢呐穿透抬升 / 传统小编制 | dan | 52 / 80 |
| A2 | `A_dan-B_penetrating-C_modern_blend` | 旦角明亮穿透 / 唢呐穿透抬升 / 传统骨架现代融合 | dan | 60 / 76 |
| A3 | `A_dan-C_ceremonial-A_traditional` | 旦角明亮穿透 / 明亮仪式反衬悲 / 传统小编制 | dan | 58 / 78 |
| A4 | `A_dan-C_ceremonial-C_modern_blend` | 旦角明亮穿透 / 明亮仪式反衬悲 / 传统骨架现代融合 | dan | 65 / 74 |
| B1 | `B_kunqu-B_penetrating-A_traditional` | 昆曲水磨婉转 / 唢呐穿透抬升 / 传统小编制 | kunqu | 55 / 78 |
| B2 | `B_kunqu-B_penetrating-C_modern_blend` | 昆曲水磨婉转 / 唢呐穿透抬升 / 传统骨架现代融合 | kunqu | 62 / 74 |
| B3 | `B_kunqu-C_ceremonial-A_traditional` | 昆曲水磨婉转 / 明亮仪式反衬悲 / 传统小编制 | kunqu | 60 / 76 |
| B4 | `B_kunqu-C_ceremonial-C_modern_blend` | 昆曲水磨婉转 / 明亮仪式反衬悲 / 传统骨架现代融合 | kunqu | 68 / 72 |
| C1 | `C_hybrid-B_penetrating-A_traditional` | 戏腔与水磨融合 / 唢呐穿透抬升 / 传统小编制 | hybrid | 54 / 79 |
| C2 | `C_hybrid-B_penetrating-C_modern_blend` | 戏腔与水磨融合 / 唢呐穿透抬升 / 传统骨架现代融合 | hybrid | 61 / 75 |
| C3 | `C_hybrid-C_ceremonial-A_traditional` | 戏腔与水磨融合 / 明亮仪式反衬悲 / 传统小编制 | hybrid | 58 / 77 |
| C4 | `C_hybrid-C_ceremonial-C_modern_blend` | 戏腔与水磨融合 / 明亮仪式反衬悲 / 传统骨架现代融合 | hybrid | 64 / 74 |

## Exact style package records

#### A1 — `A_dan-B_penetrating-A_traditional`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, bright Beijing dan-style female vocal, crisp traditional diction, penetrating chorus peaks, traditional small ensemble, guzheng, xiao, pipa accents, erhu halo, light woodblock, natural stage-room mix, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, penetrating suona answers after half the hook, then blooms through the chorus, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `52% / 80%`

#### A2 — `A_dan-B_penetrating-C_modern_blend`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, bright Beijing dan-style female vocal, crisp traditional diction, penetrating chorus peaks, traditional guzheng and xiao core with subtle modern low-end pulse, spacious depth, wide low-mid room, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, penetrating suona answers after half the hook, then blooms through the chorus, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `55% / 76%`

#### A3 — `A_dan-C_ceremonial-A_traditional`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, bright Beijing dan-style female vocal, crisp traditional diction, penetrating chorus peaks, traditional small ensemble, guzheng, xiao, pipa accents, erhu halo, light woodblock, natural stage-room mix, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, bright ceremonial suona contour after half the hook against unresolved sad harmony, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `58% / 78%`

#### A4 — `A_dan-C_ceremonial-C_modern_blend`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, bright Beijing dan-style female vocal, crisp traditional diction, penetrating chorus peaks, traditional guzheng and xiao core with subtle modern low-end pulse, spacious depth, wide low-mid room, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, bright ceremonial suona contour after half the hook against unresolved sad harmony, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `64% / 74%`


## Intermediate provider execution log — 2026-09-07

- Reference upload was attempted first in Suno Audio. Suno returned: **This audio matches an existing recording**. The upload was dismissed; all Creates below are prompt-only and contain only abstract style, instrumentation, structure, and emotional properties.
- A1–B4 and C1–C2 submitted successfully: 10 Creates, 20 candidates.
- The displayed credit balance moved from 9,730 to 9,630 overall. Intermediate UI balances were asynchronously settled (one step showed -5 and a later step -15); the cumulative change is the expected 100 credits for 10 submitted Creates.
- The old window initially showed no evidence after the C3 click, and its guarded second attempt was blocked by a Cloudflare Turnstile overlay before the click. The new Suno window later loaded two C3 rows, confirming that the first click eventually queued successfully; C3 was not submitted twice.
- C4 was submitted from the user-provided new Suno window after the form was independently re-filled and verified. The final reconciliation below supersedes this intermediate snapshot.

| Code | Status | Displayed credits | Candidate links |
|---|---|---:|---|
| A1 | submitted | 9730 → 9720 | [1](https://suno.com/song/4107e2fb-9e8d-4104-a887-ead4cd403deb) / [2](https://suno.com/song/baf745d1-0229-4e2c-a397-ebf46f305e65) |
| A2 | submitted | 9720 → 9710 | [1](https://suno.com/song/32754f1b-faf6-4688-8360-b3269e699e3a) / [2](https://suno.com/song/f8f64314-20a8-45d1-89d4-5e662b1975f1) |
| A3 | submitted | 9710 → 9700 | [1](https://suno.com/song/e715c7f5-ea38-4b20-bc42-0da973e8c817) / [2](https://suno.com/song/625ad120-d1a9-4338-b1da-1c2e2b17f55c) |
| A4 | submitted | 9700 → 9690 | [1](https://suno.com/song/0db41150-86e9-465c-b2de-e82b6cd416af) / [2](https://suno.com/song/a26aaf11-cde3-4865-8e13-91379b4d1280) |
| B1 | submitted | 9690 → 9685 | [1](https://suno.com/song/93492fc2-38fc-442d-9333-5c7a9ec46cd8) / [2](https://suno.com/song/888025ea-fda0-40d7-834d-ee948366c642) |
| B2 | submitted | 9685 → 9675 | [1](https://suno.com/song/74e64adf-cb56-4f26-908c-c708cbd8847f) / [2](https://suno.com/song/e4fa0fbb-a56f-48b1-9011-5f7499f06107) |
| B3 | submitted | 9675 → 9665 | [1](https://suno.com/song/918b7d03-edbd-49bf-83ef-693d3c2ffc0a) / [2](https://suno.com/song/e6a12889-7818-4a0e-bebb-b766b091579f) |
| B4 | submitted | 9665 → 9650 | [1](https://suno.com/song/68219512-bcf2-4a71-bce0-cb68f787d796) / [2](https://suno.com/song/0b8efcf4-940e-4520-b8bf-e86362c9c514) |
| C1 | submitted | 9650 → 9640 | [1](https://suno.com/song/4c1559ec-d917-49e5-8071-c3f0bb219b30) / [2](https://suno.com/song/d86a57e0-fc75-4819-8a7a-03a0b1f29bbd) |
| C2 | submitted | 9640 → 9630 | [1](https://suno.com/song/1951bebe-31de-4366-8a27-3067d3dfa932) / [2](https://suno.com/song/d24b8b52-f332-4472-96aa-94ce9ff74a86) |
| C3 | submitted, later confirmed in new window | 9630 → 9620 | [1](https://suno.com/song/95edbffa-b248-4c5a-ae84-497f990f9db2) / [2](https://suno.com/song/2e1ca5ca-0bda-4229-9643-7ec1ad4471a9) |
| C4 | submitted, both play buttons enabled after generation wait | 9620 → 9610 | [1](https://suno.com/song/ae353004-0de7-4fee-abaf-347aa69572f3) / [2](https://suno.com/song/ed2ee46d-6312-4c7a-9925-2c6911d96917) |

## Final provider reconciliation — 2026-09-07

- The reference-audio path was rejected by Suno as an existing-recording match; all 12 Creates therefore remained prompt-only.
- The full 3 × 2 × 2 matrix is complete: 12 submitted Creates, 24 candidate clips, 9,730 → 9,610 displayed credits.
- C3 was confirmed asynchronously in the new Suno window rather than retried. C4 was submitted there with the verified 4:05 duration, Female vocal, and 64% / 74% sliders; both resulting Play buttons were enabled after a 30-second wait.


#### B1 — `B_kunqu-B_penetrating-A_traditional`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, delicate Kunqu water-mill female vocal, graceful legato, airy sustained phrasing, traditional small ensemble, guzheng, xiao, pipa accents, erhu halo, light woodblock, natural stage-room mix, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, penetrating suona answers after half the hook, then blooms through the chorus, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `55% / 78%`

#### B2 — `B_kunqu-B_penetrating-C_modern_blend`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, delicate Kunqu water-mill female vocal, graceful legato, airy sustained phrasing, traditional guzheng and xiao core with subtle modern low-end pulse, spacious depth, wide low-mid room, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, penetrating suona answers after half the hook, then blooms through the chorus, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `62% / 74%`

#### B3 — `B_kunqu-C_ceremonial-A_traditional`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, delicate Kunqu water-mill female vocal, graceful legato, airy sustained phrasing, traditional small ensemble, guzheng, xiao, pipa accents, erhu halo, light woodblock, natural stage-room mix, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, bright ceremonial suona contour after half the hook against unresolved sad harmony, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `60% / 76%`

#### B4 — `B_kunqu-C_ceremonial-C_modern_blend`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, delicate Kunqu water-mill female vocal, graceful legato, airy sustained phrasing, traditional guzheng and xiao core with subtle modern low-end pulse, spacious depth, wide low-mid room, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, bright ceremonial suona contour after half the hook against unresolved sad harmony, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `68% / 72%`

#### C1 — `C_hybrid-B_penetrating-A_traditional`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, hybrid Chinese operatic female vocal, crisp dan diction with water-mill legato, restrained and natural, traditional small ensemble, guzheng, xiao, pipa accents, erhu halo, light woodblock, natural stage-room mix, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, penetrating suona answers after half the hook, then blooms through the chorus, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `54% / 79%`

#### C2 — `C_hybrid-B_penetrating-C_modern_blend`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, hybrid Chinese operatic female vocal, crisp dan diction with water-mill legato, restrained and natural, traditional guzheng and xiao core with subtle modern low-end pulse, spacious depth, wide low-mid room, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, penetrating suona answers after half the hook, then blooms through the chorus, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `61% / 75%`

#### C3 — `C_hybrid-C_ceremonial-A_traditional`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, hybrid Chinese operatic female vocal, crisp dan diction with water-mill legato, restrained and natural, traditional small ensemble, guzheng, xiao, pipa accents, erhu halo, light woodblock, natural stage-room mix, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, bright ceremonial suona contour after half the hook against unresolved sad harmony, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `58% / 77%`

#### C4 — `C_hybrid-C_ceremonial-C_modern_blend`

- Style: `Mandarin guofeng folk-pop ballad, bittersweet ancient-stage farewell, hybrid Chinese operatic female vocal, crisp dan diction with water-mill legato, restrained and natural, traditional guzheng and xiao core with subtle modern low-end pulse, spacious depth, wide low-mid room, 82 BPM halftime feel, empty-stage opening with close dry voice before chorus-only suona entry, bright ceremonial suona contour after half the hook against unresolved sad harmony, light transition percussion, quiet-to-climax-to-dry-release arc`
- Exclude: `male vocals, Western bel canto, dense EDM drums`
- Weirdness / Style Influence: `64% / 74%`

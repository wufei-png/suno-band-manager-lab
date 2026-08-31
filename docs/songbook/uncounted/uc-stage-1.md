# uc-stage-1 — Standby Shaft

> **LATEST STATE: g004 submitted (mid-only unpulsed air). Listening pending vs 低音/间歇节奏.**
>
> Game BGM for 《未计入》 disaster stage 1 (常规应急). Isolated Chrome on debug port 9224.

## Status

| Field | Value |
| --- | --- |
| Creative status | p004 iterating; g001–g003 rejected for cheer / drums / horror-pulse |
| Provider status | g004 submitted once, prompt-only, Custom 2:10 requested |
| Listening status | g004 pair generated; listen pending |
| Release status | Game prototype audio; not Steam-cleared |
| Working code | uc_stage_1 |
| Working title | Standby Shaft |
| Lane | uncounted · stage bed |
| Format | Instrumental loop bed |
| Target duration | Custom 2:10 |
| Suno model | v5.5 |
| Provider operation | Create, prompt-only, Instrumental; not Cover |
| Authorization basis | 2026-08-19 campaign standing Create auth |

## Creative Direction

长时间待命的潮湿室内乐。强度均匀、可循环、给叠加轨留动态余量。中性应急紧张，不是恐怖、不是欢快、不是胜利主题，不是《After the Last Silence》的大提琴高潮。

## Exclusions

- 人声 / 合唱 / 赞美诗 / 哼唱
- 电影预告冲顶
- 鼓 / 低音轰鸣 / 时有时无的节奏格
- 大提琴主导高潮
- 恐怖 / 跳吓 / 鬼故事

## Suno Package p001 — Standby Shaft

Style prompt validated by style-prompt-builder (validate-prompt.py v1.2.0, status pass, 236/1000). Artist names are not in the style or exclude fields.

### Lyrics

Lyrics: Instrumental (no vocals). Advanced → Instrumental. No lyrics box.

### Style Prompt (v5.5)

236/1000 characters

```text
instrumental ambient game BGM, quiet damp-interior standby, even-level loopable bed, muted upright piano with a short indoor motif, distant drip pulse as texture, wet-concrete elevator-shaft air, dry empty-room mix with overlay headroom
```

### Exclude Styles

```text
vocals choir hymn humming, cinematic trailer swell, loop-breaking drums, cello-led climax
```

### Settings

| Control | Value |
| --- | ---: |
| Model | v5.5 |
| Lyrics mode | Instrumental |
| Weirdness | 40 |
| Style Influence | 80 |
| Audio Influence | n/a (prompt-only) |
| Duration | Custom 2:10 |

### Song Title

Standby Shaft

### Wild Card Variant — The Unexpected Take

```text
instrumental 1980s environmental ambient, damp-interior game BGM, quiet unfinished standby, prepared muted piano with a short indoor motif, distant drip as a soft clock pulse, analog-tape empty-room mix with overlay headroom, even-level loopable bed
```

Era/production shift into 1980s environmental tape plus prepared-piano attack. Not used for the authorized first Create.

## Provider Create g001

Isolated Chrome `Chrome-AgentDebug-game-bgm` on debug port **9224**. One Create. Credits **1,120 → 1,110**. Requested Custom 2:10; delivered shorter.

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g001-a | `fd2d08a5-09a0-4e91-8198-8131ae2fe4c9` | 2:02 | https://suno.com/song/fd2d08a5-09a0-4e91-8198-8131ae2fe4c9 |
| g001-b | `766e3006-f27a-41bb-989d-4336110a84e3` | 1:58 | https://suno.com/song/766e3006-f27a-41bb-989d-4336110a84e3 |

g001 rejected: too cheerful vs 中性应急紧张.

## Suno Package p002 — Standby Shaft

Prompt-only. No Inspo from g001. W40 / SI80. Custom 2:10. Instrumental.

### Style Prompt (v5.5)

325/1000 characters

```text
uneasy ambient, neutral emergency tension, flood-evacuation elevator-shaft standby, even-level loopable bed, ambiguous unresolved harmony, sparse felt-piano as damp indoor furniture with almost no melody, distant irregular wet-concrete drip as shaft texture, humid unfinished shaft air with overlay headroom, no tuneful motif
```

### Exclude Styles

```text
drums, cheerful major-key bounce, sad strings requiem, vocals choir, adventure hero theme
```

## Provider Create g002

Isolated Chrome 9224. One Create. Credits **1,090 → 1,080**. Prompt-only p002. No g001 Inspo.

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g002-a | `e7374dbd-7dac-4f07-a89a-edb2a2ecf4de` | 2:59 | https://suno.com/song/e7374dbd-7dac-4f07-a89a-edb2a2ecf4de |
| g002-b | `197ca4b5-dc97-49fe-9e39-7f250dea49ec` | 3:06 | https://suno.com/song/197ca4b5-dc97-49fe-9e39-7f250dea49ec |

g002 rejected: drums too heavy/obvious; horror atmosphere; density holes (comes and goes) also read as horror.

## Suno Package p003 — Standby Shaft

Prompt-only. No Inspo from g001/g002. W40 / SI80. Custom 2:10. Instrumental.

What changed vs p002: displace kick slot with drumless pad-and-air bed; drop `uneasy` / unresolved / irregular / sparse; front-load continuous even-level sustained tension; exclude horror/jump-scare/haunted with drums.

### Style Prompt (v5.5)

369/1000 characters

```text
instrumental ambient, continuous even-level loopable bed with sustained tension throughout, drumless pad-and-air bed, fluorescent-standby operational tension, felt-piano as damp indoor furniture with almost no melody, constant distant wet-concrete drip as shaft texture, even humid unfinished elevator-shaft air with overlay headroom, static unbroken density throughout
```

### Exclude Styles

```text
drums percussion kick snare, horror jump-scare haunted, cheerful major-key bounce, sad-strings requiem hero-theme
```

## Provider Create g003

Isolated Chrome 9224. One Create. Credits **1,070 → 1,060**. Prompt-only p003. Custom 2:10 requested; delivered ~2:08 / 2:09.

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g003-a | `e443f246-abd0-4d62-828c-b4835404c5e5` | 2:08 | https://suno.com/song/e443f246-abd0-4d62-828c-b4835404c5e5 |
| g003-b | `2c2bfeea-e145-465a-96e7-f27ba147689d` | 2:09 | https://suno.com/song/2c2bfeea-e145-465a-96e7-f27ba147689d |

g003 still horror: heavy low end + intermittent rhythmic feel.

## Suno Package p004 — Standby Shaft

Prompt-only. No Inspo from g003 (would copy bass + intermittent pulse). W40 / SI80. Custom 2:10. Instrumental.

What changed vs p003: displace sub/rumble with mid-high fluorescent air and thin mid-only weight; drop felt-piano attack-grid and drip-clock; front-load unpulsed operational tension; exclude sub-bass rumble + ostinato pulse drip-clock.

### Style Prompt (v5.5)

416/1000 characters

```text
instrumental ambient, unpulsed fluorescent-standby operational tension, drumless dry mid pad-and-air bed, mid-high fluorescent air occupying the full mix body with thin mid-only weight, continuous even-level loopable bed with sustained tension throughout, almost no melody, even unbroken humid unfinished elevator-shaft air with overlay headroom, static unbroken density throughout, no sub-bass weight, no low rumble
```

### Exclude Styles

```text
sub-bass rumble, horror jump-scare haunted, drums percussion kick, ostinato pulse drip-clock
```

### Wild Card Variant — The Unexpected Take

```text
instrumental institutional ambient, unpulsed fluorescent-standby operational tension, drumless ballast-hum dry mid furniture, mid-high air occupying the full mix body with thin mid-only weight, continuous even-level loopable bed with sustained tension throughout, almost no melody, even unbroken humid unfinished elevator-shaft air with overlay headroom, static unbroken density throughout, no sub-bass weight, no low rumble
```

Ballast-hum furniture. Not used for this Create.

## Provider Create g004

Isolated Chrome 9224. One Create. Credits **1,050 → 1,040**. Prompt-only p004. Custom 2:10 requested; delivered 3:00 / 3:00.

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g004-a | `d897eb47-e801-40b3-85b8-7e1a1f22c364` | 3:00 | https://suno.com/song/d897eb47-e801-40b3-85b8-7e1a1f22c364 |
| g004-b | `e5e77cee-c56c-4536-a2f6-527d5a043b3e` | 3:00 | https://suno.com/song/e5e77cee-c56c-4536-a2f6-527d5a043b3e |

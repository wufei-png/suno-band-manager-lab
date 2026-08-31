# lf-hall — Unused Hall

> **LATEST STATE: g004 submitted at 79 BPM target (measured ~103). Listening pending vs g002/g003 midpoint.**
>
> Game BGM for 《未死者葬仪社》 farewell-hall ritual bed. Isolated Chrome on debug port 9224.

## Status

| Field | Value |
| --- | --- |
| Creative status | p001 mood-anchor generated; pick after listening |
| Provider status | g001 submitted once, prompt-only, Custom 2:10 requested |
| Listening status | g001 pair generated; listen pending |
| Release status | Game prototype audio; not Steam-cleared |
| Working code | lf_hall |
| Working title | Unused Hall |
| Lane | living-funeral · ritual bed |
| Format | Instrumental loop bed |
| Target duration | Custom 2:10 |
| Suno model | v5.5 |
| Provider operation | Create, prompt-only, Instrumental; not Cover |
| Authorization basis | 2026-08-19: two mood anchors only (`uc_stage_1`, `lf_hall`) |

## Creative Direction

空房间礼仪：毡钢琴当家具而不是抒情主奏，木箱共鸣，停掉的管风琴气噪。拒绝赞美诗、合唱、神圣温暖。伦理上暧昧的假死仪式，不是礼拜。干、留白、可循环约 2:10。与《未计入》同一制作手感，但这首是未使用的木制告别厅，不是湿混凝土。

## Exclusions

- 合唱 / 赞美诗 / 福音
- 电影预告冲顶
- 温暖神圣管风琴
- 会撕开循环的鼓
- 抒情大提琴与 lounge jazz

## Suno Package p001 — Unused Hall

Style prompt from style-prompt-builder (263/1000). Manual safety checks passed (no artist names, no baroque/orchestral/cinematic/rock opera). Script import of `suno_constants` failed in this environment; equivalent checks recorded.

### Lyrics

Lyrics: Instrumental (no vocals). Advanced → Instrumental. No lyrics box.

### Style Prompt (v5.5)

263/1000 characters

```text
minimal ambient game BGM, unused farewell-hall ritual bed, hollow empty-room ceremony, sparse unresolved felt-piano furniture, wood-box body resonance, stopped-organ idle pipe-wind, dry close-miked unused-wood-hall mix, static seamless loop around two minutes ten
```

### Exclude Styles

```text
choir hymn gospel, cinematic trailer swell, warm sacred organ, loop-breaking drums, lyrical cello and lounge jazz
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

Unused Hall

### Wild Card Variant — The Unexpected Take

```text
minimal ambient game BGM, unused farewell-hall ritual bed, hollow empty-room ceremony, muted music-box tines with floorboard ticks, wood-box body resonance, stopped-organ idle pipe-wind, dry close-miked unused-wood-hall mix, static seamless loop around two minutes ten
```

Instrumentation flip to muted music-box. Not used for the authorized first Create.

## Provider Create g001

Isolated Chrome `Chrome-AgentDebug-game-bgm` on debug port **9224**. One Create. Credits **1,110 → 1,100**. Requested Custom 2:10; delivered ~2:59.

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g001-a | `3b519143-fcf2-4b8d-815e-34d8653b1b59` | 2:59 | https://suno.com/song/3b519143-fcf2-4b8d-815e-34d8653b1b59 |
| g001-b | `450c2296-7fa0-440e-b6ab-f7573c704c3e` | 2:59 | https://suno.com/song/450c2296-7fa0-440e-b6ab-f7573c704c3e |

g001 rejected: drums too heavy, atmosphere too sad.

## Suno Package p002 — Unused Hall

Prompt-only. No Inspo from g001. W40 / SI80. Custom 2:10. Instrumental.

### Style Prompt (v5.5)

348/1000 characters

```text
light dry minimal ambient game BGM, unused farewell-hall loop bed, wry slightly-wrong empty unused-ceremony-room with leftover corporate air, drumless off-kilter felt furniture-piano with too much room air, wood-box body resonance, stopped-organ idle air as unused texture not a hymn, dry unused-wood-hall mix, unmetered loop around two minutes ten
```

### Exclude Styles

```text
drums and percussion, sad strings, choir hymn gospel, cinematic trailer swell, lounge jazz
```

## Provider Create g002

Isolated Chrome 9224. One Create. Credits **1,080 → 1,070**. Prompt-only p002. No g001 Inspo.

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g002-a | `e6674db6-6751-4995-8929-031bc55aa70e` | 3:00 | https://suno.com/song/e6674db6-6751-4995-8929-031bc55aa70e |
| g002-b | `38fd5c4e-bc1b-46db-b65f-39e3336ed549` | 1:36 | https://suno.com/song/38fd5c4e-bc1b-46db-b65f-39e3336ed549 |

g002 direction kept (wry unused hall). User asked only to drop BPM to 70% of current.

Measured g002 felt pulse ~93 BPM (g002-a local median 92.3; g002-b 95.7). Target 70% ≈ 65 BPM. Prompt-only so Inspo would not pin the old pulse.

## Suno Package p003 — Unused Hall

Prompt-only. No Inspo. W40 / SI80. Custom 2:10. Instrumental.

What changed vs p002: triple-signal slow stack — unhurried minimal ambient + 65 BPM + unhurried sparse attacks / more space between notes / patient furniture-piano. Dropped `unmetered` (fights a locked pulse). Added dirge/requiem to hymn exclude because slow + unused-ceremony-room now pulls that from THIS prompt.

### Style Prompt (v5.5)

387/1000 characters

```text
slow unhurried light dry minimal ambient game BGM at 65 BPM, wry slightly-wrong unused farewell-hall, drumless patient felt furniture-piano with unhurried sparse attacks and more space between notes, empty unused-ceremony-room with leftover corporate air, wood-box body resonance, stopped-organ idle air as unused texture not a hymn, dry unused-wood-hall mix, loop around two minutes ten
```

### Exclude Styles

```text
drums and percussion, sad strings, choir hymn gospel dirge requiem, cinematic trailer swell, lounge jazz
```

### Wild Card Variant — The Unexpected Take

```text
slow unhurried light dry minimal ambient game BGM at 65 BPM, wry slightly-wrong unused farewell-hall, drumless patient unused-PA chime with unhurried sparse attacks and more space between notes, empty unused-ceremony-room with leftover fluorescent ballast air, wood-box body resonance, stopped-organ idle air as unused texture not a hymn, dry unused-wood-hall mix, loop around two minutes ten
```

Unused-PA chime / fluorescent ballast. Not used for this Create.

## Provider Create g003

Isolated Chrome 9224. One Create. Credits **1,060 → 1,050**. Prompt-only p003. Custom 2:10 requested; delivered ~2:08 / 2:09.

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g003-a | `fe28463e-1bf2-47fc-a08a-addb3e82e001` | 2:08 | https://suno.com/song/fe28463e-1bf2-47fc-a08a-addb3e82e001 |
| g003-b | `260b2485-8bcb-402a-b4e5-2b1be024ea93` | 2:09 | https://suno.com/song/260b2485-8bcb-402a-b4e5-2b1be024ea93 |

librosa on g003: both clips grid ~129.2 BPM (exactly 70% of g002-a's doubled 184.6 grid). Half of 129.2 = 64.6, i.e. the 65 BPM target if heard in half-time. Not a claim that felt pulse is 65 until listening.

User: take the midpoint of 70% and last time (g002 felt ~93) → **79 BPM**.

## Suno Package p004 — Unused Hall

Prompt-only. No Inspo. W40 / SI80. Custom 2:10. Instrumental.

What changed vs p003: 65 BPM → 79 BPM; dropped front-loaded `slow` / `unhurried` / sparse attacks; furniture-piano with moderate space between notes (less sparse than p003, more space than a 93 BPM walk).

### Style Prompt (v5.5)

347/1000 characters

```text
light dry minimal ambient game BGM at 79 BPM, wry slightly-wrong unused farewell-hall, drumless patient felt furniture-piano with moderate space between notes, empty unused-ceremony-room with leftover corporate air, wood-box body resonance, stopped-organ idle air as unused texture not a hymn, dry unused-wood-hall mix, loop around two minutes ten
```

### Exclude Styles

```text
drums and percussion, sad strings, choir hymn gospel dirge requiem, cinematic trailer swell, lounge jazz
```

### Wild Card Variant — The Unexpected Take

```text
light dry minimal ambient game BGM at 79 BPM, wry slightly-wrong unused farewell-hall, drumless patient muted wood-box mallet with moderate space between notes, empty unused-ceremony-room with leftover corporate air, wood-box body resonance, stopped-organ idle air as unused texture not a hymn, dry unused-wood-hall mix, loop around two minutes ten
```

Muted wood-box mallet. Not used for this Create.

## Provider Create g004

Isolated Chrome 9224. One Create. Credits **1,040 → 1,030**. Prompt-only p004. Custom 2:10 requested; delivered 1:21 / 1:32 (short).

| Clip | ID | Duration | URL |
| --- | --- | ---: | --- |
| g004-a | `5f8944e3-ea4b-4930-bcad-4b56009965e3` | 1:21 | https://suno.com/song/5f8944e3-ea4b-4930-bcad-4b56009965e3 |
| g004-b | `4ec051a8-d6c4-49fb-8386-f904fa0e0515` | 1:32 | https://suno.com/song/4ec051a8-d6c4-49fb-8386-f904fa0e0515 |

librosa on g004: both clips ~103.4 BPM (target 79). Faster than the 79 midpoint; sits between g002 felt ~93 and g003 grid 129. Duration came back short.

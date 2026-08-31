# WIP — drum-weak variants (2026-08-20)

Owner asked to weaken/remove drums on 8 existing clips and generate one variant each via playwright (not OpenCLI). Lyrics unchanged. Model v5.5. 8 Creates authorized, one click each.

## What Changed

- Style: kit / four-on-the-floor / soft drums / brushes / snaps removed or weakened; bass, Rhodes, guitar, or analog filter carry time.
- Exclude: kit/kick/trap restored as the live drift risk for this prompt only.
- Lyrics: unchanged.
- Side Street 03: drums **weakened** (still night disco). Fully drumless would collapse the genre.
- Collar Rest / Kitchen Fingerpick / Window Two Chairs were already sparse; this pass removes the remaining clock.

## Packages

Titles are new so clip recovery does not collide with the source pair.

### 1. 句号还没有 无鼓

- Source: https://suno.com/song/949213a2-9c11-4b91-91ab-5327574bbb9e
- Style: contemporary Chinese pop R&B, late-night indoor hush, close-mic dry forward male vocal, conversational sung chorus, drumless bass-and-guitar pulse around 92 BPM, warm electric guitar chops, light 808 sub
- Exclude: full drum kit, slamming kick, four-on-the-floor, trap drums
- W60 SI78 · Male · duration Auto
- Lyrics: original 句号还没有 / 说一半就停 body

### 2. Collar Rest Undrummed

- Source: https://suno.com/song/9d16269a-f98b-44f1-b34a-4b170b8c558c
- Style: contemporary R&B, body-close midtempo hush, dry chest male vocal, percussion-free Rhodes and sub bass carrying time, warm Rhodes electric piano, headphone-intimate mix
- Exclude: full drum kit, slamming kick, trap 808s, whispered bedroom vocal
- W44 SI71 · Male · Custom 3:12

### 3. 说一半就停 无鼓

- Source: https://suno.com/song/5f307c44-a542-4b02-8580-6bbe435ae5ac
- Style: contemporary Chinese pop R&B, late-night indoor mix, close-mic dry forward male vocal, spoken-sung verse almost talking, chorus with longer held notes, drumless bass-and-guitar pulse around 92 BPM, warm electric guitar chops, light 808 sub
- Exclude: full drum kit, slamming kick, four-on-the-floor, trap drums
- W61 SI72 · Male · duration Auto

### 4. Late Glow Undrummed

- Source: https://suno.com/song/0607a421-f45d-4ab2-8bda-e9d8c247eb99
- Style: contemporary R&B, drumless Rhodes-and-voice pocket around 92 BPM, smooth forward chest male vocal, warm Rhodes electric piano, amber indoor kitchen mix, little guitar, short repeated English hook
- Exclude: full drum kit, slamming kick, clean soft drums, trap drums
- W50 SI78 · Male · Custom 3:15

### 5. The Other Chair Undrummed

- Source: https://suno.com/song/b1b8b997-c430-49b2-b218-79d67276d547
- Style: english indie folk, unhurried close-miked english folk singer with tight stacked self-harmony overdubs, walking electric bass as the clock, drumless two-chair overdub mix, 84 BPM
- Exclude: full drum kit, dry brushed snare, slap bass, country twang
- W38 SI72 · no gender slider · duration Auto

### 6. Side Street 03 Undrummed

- Source: https://suno.com/song/54fc231b-5992-414e-8248-a9e38f3123b9
- Style: cool filtered night disco, bass as lead, analog low-pass filter as the pulse, English talk-sung male verse and short sung hook, minimal muted guitar, restrained minor seventh chords, machine-human withheld night mix, 118 BPM bass-led pocket
- Exclude: slamming kick, live disco kit, pounding four-on-the-floor, festival drop
- W63 SI67 · Male · duration Auto
- Honest: not fully drumless; kick slam removed, bass+filter keep the disco pulse.

### 7. Window Two Chairs Undrummed

- Source: https://suno.com/song/a4256b51-30ee-4c43-9224-bcc5ba2827a9
- Style: indie folk, mixed close-miked duo vocals, walking acoustic bass as the only clock, two chairs at a night window, unpolished intimate recording, sparse English lines, drumless night-window pocket
- Exclude: brush drums, full drum kit, kitchen solo guitar without walking bass, whispered ASMR
- W36 SI80 · no gender slider · duration Auto

### 8. Kitchen Fingerpick Drumless

- Source: https://suno.com/song/5a8c444f-0506-4a36-868a-834e6a18f344
- Style: indie folk, close-miked dry male vocal, fingerpicked single steel-string acoustic guitar in a small kitchen, guitar as the only pulse, drumless late-night indoor quiet, sparse short English lines, unpolished intimate recording
- Exclude: full drum kit, slamming kick, electric lead guitar, whispered ASMR
- W36 SI92 · Male · Custom 2:10

## Clip ledger

Credits **190 → 110** (8 Creates × 10). Transport: page-level CDP on Chrome-AgentDebug `:9222` after `playwright-cli attach` hung on the browser websocket. One click each. Audio not heard.

| #   | Title                       | Source clip                            | New clips                                                                      |
| --- | --------------------------- | -------------------------------------- | ------------------------------------------------------------------------------ |
| 1   | 句号还没有 无鼓             | `949213a2-9c11-4b91-91ab-5327574bbb9e` | `41e9d49b-92cc-4d9e-9984-e2949c0ec846`, `b1d93bdd-2a9f-41b1-bd69-27670b832ae4` |
| 2   | Collar Rest Undrummed       | `9d16269a-f98b-44f1-b34a-4b170b8c558c` | `7c653d46-c801-427b-8845-1884f01e2a3e`, `26f0b039-ef1e-41af-bb63-cea88b4be84a` |
| 3   | 说一半就停 无鼓             | `5f307c44-a542-4b02-8580-6bbe435ae5ac` | `b85c75f1-9eef-4ced-bb7a-10dc488bc014`, `a8e86061-c91f-45d5-b855-d898b0b5f90e` |
| 4   | Late Glow Undrummed         | `0607a421-f45d-4ab2-8bda-e9d8c247eb99` | `c53e69db-d7fa-4841-b638-532e5152e5d5`, `be2ace44-4f0c-4dcc-bbcc-a7c2586d72a3` |
| 5   | The Other Chair Undrummed   | `b1b8b997-c430-49b2-b218-79d67276d547` | `2bf9b03f-7874-48e0-8c31-54c19ec9fe86`, `9bafc83b-2223-4e92-a9c7-63bded9066ca` |
| 6   | Side Street 03 Undrummed    | `54fc231b-5992-414e-8248-a9e38f3123b9` | `db391a9b-47f1-4f90-b7e7-371e54cf9d39`, `c200ccab-f4b2-4568-90bc-6cce2cb927ca` |
| 7   | Window Two Chairs Undrummed | `a4256b51-30ee-4c43-9224-bcc5ba2827a9` | `a54e0749-df66-43d0-b5e1-ff4719d04e07`, `8de16176-ead4-4cea-8d05-9b8d7624a7c9` |
| 8   | Kitchen Fingerpick Drumless | `5a8c444f-0506-4a36-868a-834e6a18f344` | `365c769f-bebb-4d88-99b9-0fce916671de`, `51af27c4-1fce-43f6-b6d1-37c44bd67418` |

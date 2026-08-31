# f1-kitchen-one-am

> **LATEST STATE: B1 10/10 Creates submitted. Audio not heard. Credits 810 → 710.**
>
> Overnight explorer B1. English indie folk. Close-mic male vocal, one guitar, almost no drums, short lyrics. Not bright country, not R&B.

## Status

| Field               | Value                                                                       |
| ------------------- | --------------------------------------------------------------------------- |
| Creative status     | 10 unique packages submitted; identities I1→I2→I3                           |
| Provider status     | 10/10 Create pairs returned clip ids                                        |
| Listening status    | Not listened; clip ids only                                                 |
| Release status      | Private experiment; not release-cleared                                     |
| Working code        | f1-kitchen-one-am                                                           |
| Working title       | Kitchen One AM                                                              |
| Lane                | indie-folk                                                                  |
| Format              | English male vocal; original indie folk                                     |
| Target duration     | OpenCLI default on p001–p004; playwright Custom 2:10 + Male on p005–p010    |
| Suno model          | v5.5 / chirp-fenix                                                          |
| Provider operation  | Create, prompt-only                                                         |
| Vocal               | Close-miked dry male folk vocal                                             |
| Session             | B1 / run=B1                                                                 |
| Authorization basis | 2026-08-19 overnight: 10 Creates, one click each                            |
| Transport           | p001–p004 OpenCLI; p005–p010 playwright (OpenCLI CAPTCHA then exec timeout) |
| Credits             | 810 → 710 (100 spent)                                                       |

## Creative Direction

厨房一点：人还醒着，房子已经睡了。近麦男声对着洗碗池说话，一把吉他，几乎无鼓，短词。不是乡村亮面，不是 R&B。Style 栏不写艺术家姓名。

## Identities (this style family only)

1. **Kitchen leftover light** — A man at the sink after midnight; close-miked dry male folk vocal, one steel-string guitar in a small kitchen, almost no drums, short object-level English lines. (p001–p008)
2. **Kettle clicks, house asleep** — Same family, more guitar space, vocal even more careful; lyrics built around waiting for water and then not drinking it. (p009)
3. **Fridge light** — Still one guitar and close-mic male vocal; shorter refrain, more confessional, still almost no drums. (p010)

## Exclusions

- Bright country sheen
- Contemporary R&B / trap drums / 808
- Choir, cinematic strings, pop polish
- Artist names in Style / Exclude
- Do not write into `docs/songbook-electronic-night/`
- Do not copy B2 (`f2-two-chairs`) stacked vocals / walk bass / brushes

## Parallel-session handoff

This file is B1's entry. B2 lives at `docs/songbook/indie-folk/f2-two-chairs.md`.

## Clip ledger

| Create | Identity          | Hypothesis                                                        | Title                | Clip ids                                                                       | Credits | Decision        |
| ------ | ----------------- | ----------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------ | ------- | --------------- |
| p001   | I1 leftover light | baseline kitchen folk; steel-string; W0.36 SI0.80; OpenCLI        | Kitchen One AM       | `bb5a1070-4297-4fe5-ae12-6e973b60cde3`, `950d8cff-1a62-4923-a3ff-d360393463ca` | 10      | mutate          |
| p002   | I1 leftover light | nylon-string guitar + closer dry vocal                            | Kitchen Nylon Sink   | `d5d0906d-94eb-4351-a17a-f18460d9070e`, `8f5568b8-01a1-421d-a1e4-82d806403b2d` | 10      | mutate          |
| p003   | I1 leftover light | spoken-sung vocal + completely drumless                           | Kitchen Spoken Light | `d08c5c85-63ed-4c89-8dc4-57a62d0e96eb`, `5b03fe78-a8a4-4cf3-8532-9389716cda80` | 10      | mutate          |
| p004   | I1 leftover light | shorter verse-2 lyrics + W0.24                                    | Kitchen Short Note   | `5e81683a-20a0-476d-8057-053b4ff5aecd`, `9d55cf4f-fa31-45ee-9654-707c1a84be11` | 10      | mutate          |
| p005   | I1 leftover light | hushed vocal + spacious guitar long decay; playwright Male + 2:10 | Kitchen Guitar Space | `4fba1ad3-64c3-4e67-bb3a-f15807bb25a9`, `24c0207e-2297-4db9-a1e8-9aeb305bde6a` | 10      | mutate          |
| p006   | I1 leftover light | fingerpicked guitar + SI0.92                                      | Kitchen Fingerpick   | `920bb30b-2ff2-458a-8cdb-2916aac56860`, `5a8c444f-0506-4a36-868a-834e6a18f344` | 10      | mutate          |
| p007   | I1 leftover light | high-register capo steel-string                                   | Kitchen High Capo    | `5b8ea821-8370-44b4-89e2-61442bfa796f`, `1021f0b2-710c-40f6-a90e-650083ca0c60` | 10      | mutate          |
| p008   | I1 leftover light | through-composed lyrics + no chorus lift                          | Kitchen No Lift      | `8d050e94-f966-4a15-a12f-a7c00a20c865`, `9d17167e-63c1-4e56-a89c-a65bea5c7b15` | 10      | identity-switch |
| p009   | I2 kettle clicks  | new kettle-wait lyrics; careful vocal; more guitar space          | Kettle Clicks        | `a653c4bf-ce3f-4540-b6ff-51a604c51674`, `78110d62-af87-4270-9b7d-596876bc532d` | 10      | identity-switch |
| p010   | I3 fridge light   | new fridge lyrics; shorter refrain; confessional vocal            | Fridge Light         | `28409a88-1331-4a85-92da-7d0990e11e1f`, `220c4546-0c6e-465e-addf-37a5e7f12c82` | 10      | stop            |

I1 harvest (unheard; last line before identity switch): `8d050e94-f966-4a15-a12f-a7c00a20c865`, `9d17167e-63c1-4e56-a89c-a65bea5c7b15` plus baseline `bb5a1070-4297-4fe5-ae12-6e973b60cde3`, `950d8cff-1a62-4923-a3ff-d360393463ca`.

## Suno Package p001 — Kitchen leftover light

Hypothesis: baseline kitchen folk. Close-miked dry male vocal, one steel-string guitar, almost no drums, short kitchen-object lyrics. W0.36 SI0.80. Transport OpenCLI (male is in Style tags; no duration slider).

### Lyrics

```text
[Verse]
One in the morning
The tap still drips
I rinse the last cup
I don't sit down

[Chorus]
Kitchen light
On my hands
Nothing left
To put away

[Verse]
The kettle clicks
Then goes quiet
Your magnet stays
The note is gone

[Chorus]
Kitchen light
On my hands
Nothing left
To put away

[Outro]
I leave the light
```

Character count: 312 of 5000.

### Style of Music

indie folk, close-miked dry male vocal, single steel-string acoustic guitar in a small kitchen, almost no drums, sparse short English lines, late-night indoor quiet, unpolished intimate recording

Character count: 195 of 1000.

### Exclude Styles

bright country, contemporary R&B, trap drums, choir, cinematic strings, electric lead guitar, pop sheen, whispered ASMR

Character count: 119.

| Control         | Value                                                                          |
| --------------- | ------------------------------------------------------------------------------ |
| Model           | v5.5 / chirp-fenix                                                             |
| Lyrics mode     | Manual                                                                         |
| Vocal gender    | encoded in Style (OpenCLI cannot set slider)                                   |
| Weirdness       | 36                                                                             |
| Style Influence | 80                                                                             |
| Duration        | default (no custom slider)                                                     |
| Title           | Kitchen One AM                                                                 |
| Transport       | OpenCLI `--sd true`                                                            |
| Clip ids        | `bb5a1070-4297-4fe5-ae12-6e973b60cde3`, `950d8cff-1a62-4923-a3ff-d360393463ca` |

Later packages live under `docs/explorer-runs/b1-packages/p00N.json`.

## Morning listen (fill after 10 Creates)

Not listened. No champion. Suggested first pass, one pair per identity:

1. I1 baseline — Kitchen One AM — `bb5a1070-4297-4fe5-ae12-6e973b60cde3` / `950d8cff-1a62-4923-a3ff-d360393463ca`
2. I2 kettle — Kettle Clicks — `a653c4bf-ce3f-4540-b6ff-51a604c51674` / `78110d62-af87-4270-9b7d-596876bc532d`
3. I3 fridge — Fridge Light — `28409a88-1331-4a85-92da-7d0990e11e1f` / `220c4546-0c6e-465e-addf-37a5e7f12c82`

Then scan I1 mutations if a kitchen-object vocal+one-guitar take is worth keeping.

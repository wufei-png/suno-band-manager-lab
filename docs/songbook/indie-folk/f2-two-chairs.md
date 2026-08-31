# f2-two-chairs

> **LATEST STATE: B2 10/10 Creates submitted. Audio not heard. Credits 710 → 610.**
>
> Overnight explorer B2. English indie folk. Close-mic dual/stacked vocals, walking bass, brush drums. Not kitchen-solo B1, not bright country, not R&B.

## Status

| Field               | Value                                                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Creative status     | 10 unique packages submitted; identities I1→I2→I3                                                                       |
| Provider status     | 10/10 Create pairs returned clip ids                                                                                    |
| Listening status    | Not listened; clip ids only                                                                                             |
| Release status      | Private experiment; not release-cleared                                                                                 |
| Working code        | f2-two-chairs                                                                                                           |
| Working title       | Two Chairs Still Warm                                                                                                   |
| Lane                | indie-folk                                                                                                              |
| Format              | English dual/stacked vocals; original indie folk                                                                        |
| Target duration     | default (no Custom duration slider)                                                                                     |
| Suno model          | v5.5 / chirp-fenix                                                                                                      |
| Provider operation  | Create, prompt-only                                                                                                     |
| Vocal               | Close-miked stacked dual / two distinct voices / self-stack                                                             |
| Session             | B2 / run=B2                                                                                                             |
| Authorization basis | 2026-08-19: 10 Creates, one click each                                                                                  |
| Transport           | OpenCLI generate hung (navigate/list timeout, no pair). Playwright fill+click on Chrome-AgentDebug `run=B2` for all 10. |
| Credits             | 710 → 610 (100 spent)                                                                                                   |

## Creative Direction

两把椅子还对着：人没走，杯子已经凉了。近麦双人声或叠声，walk 低音，刷子鼓。不是 B1 的厨房单吉他几乎无鼓，不是乡村亮面，不是 R&B。Style 栏不写艺术家姓名。

## Identities (this style family only)

1. **Two chairs still warm** — Two people still sitting; close-miked stacked dual folk vocals, walking acoustic bass, brush drums, small-room table. (p001–p008)
2. **Empty third chair** — Same family; one close-mic voice stacked with itself; walking bass as the other line; lyrics around a chair we never pull in. (p009)
3. **Window two chairs** — Mixed close-mic duo at two night-window chairs; walking bass; brushes as the only clock. (p010)

## Exclusions

- Bright country sheen
- Contemporary R&B / trap drums / 808
- Choir, cinematic strings, pop polish
- Artist names in Style / Exclude
- Do not write into `docs/songbook-electronic-night/`
- Do not copy B1 (`f1-kitchen-one-am`) almost-no-drums single-guitar kitchen

## Parallel-session handoff

This file is B2's entry. B1 lives at `docs/songbook/indie-folk/f1-kitchen-one-am.md`.

## Clip ledger

| Create | Identity         | Hypothesis                                                             | Title                      | Clip ids                                                                       | Credits | Decision        |
| ------ | ---------------- | ---------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------ | ------- | --------------- |
| p001   | I1 still warm    | baseline stacked dual + walk bass + brushes; W0.36 SI0.80              | Two Chairs Still Warm      | `3fb52de7-a4d1-4e24-9283-271f13074538`, `7068c937-bf93-46ba-89c0-790f9b721fce` | 10      | mutate          |
| p002   | I1 still warm    | walking bass more forward; brushes quieter                             | Two Chairs Bass Forward    | `7c12a8c2-dbb4-4ad1-acd5-471215a69294`, `5de2c4f3-3fb1-4f79-8dfb-e88becaf75de` | 10      | mutate          |
| p003   | I1 still warm    | two distinct close-mic voices, call-and-response (not stacked doubles) | Two Chairs Two Voices      | `06909e36-040c-425d-b1c9-68d4e95b88e4`, `4ecf954a-84f8-4e47-9230-b7527b191af9` | 10      | mutate          |
| p004   | I1 still warm    | brushes as only timekeeper; no snare hits                              | Two Chairs Brush Time      | `8739df9c-a112-4c8a-b65b-ad452091a754`, `cdc28954-1243-4e52-802c-000e688546fc` | 10      | mutate          |
| p005   | I1 still warm    | W0.24 tighter adherence; same stacked dual + walk + brushes            | Two Chairs Tight Adherence | `3a704a59-98d1-424d-9c87-57183fb670b0`, `87e1f346-740c-4c64-9b46-6e10e9165f5d` | 10      | mutate          |
| p006   | I1 still warm    | spoken-sung stacked verses; sung stacked chorus                        | Two Chairs Spoken Stack    | `51244a9a-2706-4190-bb99-2795dba751e0`, `648f4257-42fa-47f1-9434-3d4c766bd565` | 10      | mutate          |
| p007   | I1 still warm    | more small-room air around stacked vocals                              | Two Chairs Room Air        | `2bdb0f72-2712-4bef-9374-d11fcf36b3ad`, `8dc177ba-af70-4a3e-97e3-485196bdf994` | 10      | mutate          |
| p008   | I1 still warm    | through-composed lyrics; no chorus lift                                | Two Chairs No Lift         | `c6d6b2f1-08cd-4a49-83c1-604060e981e7`, `99459b3d-0d2a-4183-a325-5197bb8bbd45` | 10      | identity-switch |
| p009   | I2 empty third   | self-stacked one voice; bass as the other person; empty-chair lyrics   | Empty Third Chair          | `c59467ac-e296-46e1-94fb-d16d1fd4ef97`, `0c5115dd-72ef-4478-9280-049f3024ec07` | 10      | identity-switch |
| p010   | I3 window chairs | mixed close-mic duo; brushes as only clock; window-chair lyrics        | Window Two Chairs          | `4de2d182-8a10-4bb1-947b-b2cb418a9005`, `a4256b51-30ee-4c43-9224-bcc5ba2827a9` | 10      | stop            |

I1 harvest (unheard; last line before identity switch): `c6d6b2f1-08cd-4a49-83c1-604060e981e7`, `99459b3d-0d2a-4183-a325-5197bb8bbd45` plus baseline `3fb52de7-a4d1-4e24-9283-271f13074538`, `7068c937-bf93-46ba-89c0-790f9b721fce`.

## Suno Package p001 — Two chairs still warm

Hypothesis: baseline two-chair indie folk. Close-miked stacked dual vocals, walking acoustic bass, brush drums. W0.36 SI0.80. Transport: OpenCLI hung; submitted via playwright (no duration/gender sliders).

### Lyrics

```text
[Verse]
Two chairs
Still facing
The cups went cold
We didn't stand

[Chorus]
Leave them
Where they are
The table knows
We stayed

[Verse]
Your coat
On the back rail
My keys
In the bowl

[Chorus]
Leave them
Where they are
The table knows
We stayed

[Outro]
Two chairs
Still warm
```

### Style of Music

indie folk, close-miked stacked dual vocals, walking acoustic bass, brush drums, small-room late-night table, unpolished intimate recording, sparse English lines

### Exclude Styles

bright country, contemporary R&B, trap drums, choir, cinematic strings, pop sheen, whispered ASMR, electric lead guitar, drumless kitchen solo guitar

| Control         | Value                                                                          |
| --------------- | ------------------------------------------------------------------------------ |
| Model           | v5.5 / chirp-fenix                                                             |
| Lyrics mode     | Manual                                                                         |
| Vocal gender    | not set (dual/stacked; no Male slider)                                         |
| Weirdness       | 36                                                                             |
| Style Influence | 80                                                                             |
| Duration        | default (no custom slider)                                                     |
| Title           | Two Chairs Still Warm                                                          |
| Transport       | playwright on `run=B2`                                                         |
| Clip ids        | `3fb52de7-a4d1-4e24-9283-271f13074538`, `7068c937-bf93-46ba-89c0-790f9b721fce` |

Later packages live under `docs/explorer-runs/b2-packages/p00N.json`.

## Morning listen (fill after 10 Creates)

Not listened. No champion. Suggested first pass, one pair per identity:

1. I1 baseline — Two Chairs Still Warm — `3fb52de7-a4d1-4e24-9283-271f13074538` / `7068c937-bf93-46ba-89c0-790f9b721fce`
2. I2 empty third — Empty Third Chair — `c59467ac-e296-46e1-94fb-d16d1fd4ef97` / `0c5115dd-72ef-4478-9280-049f3024ec07`
3. I3 window — Window Two Chairs — `4de2d182-8a10-4bb1-947b-b2cb418a9005` / `a4256b51-30ee-4c43-9224-bcc5ba2827a9`

Then scan I1 mutations if a stacked-dual + walk-bass + brushes take is worth keeping. Especially p003 (two distinct voices) vs stacked doubles.

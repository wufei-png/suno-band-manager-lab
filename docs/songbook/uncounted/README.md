# Uncounted — game BGM cue catalog

2D flood-evacuation elevator narrative. Runtime mix: current **stage bed** + optional **anteroom tint** + one **overlay**. Never more than three layers. Never tag 善良/官方 routes.

Suno titles are English working names. Godot IDs stay in the first column.

## Core 8

| ID | Suno title | Role | Status |
| --- | --- | --- | --- |
| `uc_title` | (pending) | Loopable menu | not generated |
| `uc_stage_1` | Standby Shaft | 常规应急 bed; mood anchor | g001 pair listening pending |
| `uc_stage_2` | (pending) | 回流警戒 | not generated |
| `uc_stage_3` | (pending) | 最低停靠线抬升 | not generated |
| `uc_stage_4` | (pending) | 最终封线 | not generated |
| `uc_overlay_tension` | (pending) | Stack on stages 1–3 | not generated |
| `uc_overlay_seal` | (pending) | Stack on stage 4 only; never with tension | not generated |
| `uc_coda` | (pending) | One unresolved ending; not two moral cues | not generated |

## Spatial tints (after core 15 first-pass)

| ID | Role |
| --- | --- |
| `uc_space_official` | 官方接驳前室 |
| `uc_space_residential` | 居住避难前室 |
| `uc_space_maintenance` | 维护/封存前室 |
| `uc_space_data` | 数据/设备前室 |

## Production constants

- Instrumental, v5.5, Custom 2:10, Weirdness 40, Style Influence 80
- Damp interior chamber music, quiet motif, industrial air as texture
- After the stage-1 anchor is approved: later uncounted cues use that clip as Inspo / Audio Influence 25

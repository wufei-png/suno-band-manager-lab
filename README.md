# suno-band-manager-lab

Personal lab for the Suno Band Manager — an AI-powered music production assistant workspace.

## Overview

This repo contains the working configuration and notes for managing a Suno band:
- **docs/** — songbooks, band profiles, feedback history, and explorer-run experiment packages (markdown + metadata)
- **_bmad/** — Band Manager tool configuration and agent memory
- **.agents/skills/** — controlled project mirrors of the public manual-only Suno skills
- **.cursor/skills/** — project-relative symlinks to the `.agents/skills/` mirrors
- **scripts/** — Python helper scripts (e.g. archive organization)
- **c1-form.yaml / d1-create.yaml** — package definition configs

## What is NOT tracked

- `suno-archive-*/` — the raw Suno archive (~2.1GB of mp3 audio + cover images) is kept **local only** (gitignored). Lyrics/metadata live inside it locally; the tracked `docs/` carries the curated, structured versions.
- `.playwright-cli/` — browser-automation debug artifacts (logs, page snapshots) are gitignored.
- Root-level `suno-*.yml`, `suno-audio-menu.png`, and `docs/explorer-runs/playwright.lock` — transient provider-UI snapshots and coordination state are kept local only.
- `.DS_Store`, `__pycache__/`, `_bmad-output/` — standard ignores.

## Structure

```
docs/               songbooks, band profiles, feedback history, explorer runs
.agents/skills/      controlled mirrors of public Suno skills
_bmad/              band manager config + memory
scripts/            python helpers
post_process/       post-processing notes
```

## Public Suno skills

[`suno-music-explorer`](https://github.com/wufei-png/skills/tree/main/skills/creative/suno-music-explorer) and [`suno-create`](https://github.com/wufei-png/skills/tree/main/skills/creative/suno-create) are maintained in `wufei-png/skills`. The copies under `.agents/skills/` are downstream mirrors; edit the public source first.

Refresh and verify both mirrors plus the Cursor symlinks from this checkout:

```bash
python3 scripts/sync_public_music_skills.py \
  --source /path/to/wufei-png/skills \
  --write
python3 scripts/sync_public_music_skills.py \
  --source /path/to/wufei-png/skills
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

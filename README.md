# suno-band-manager-lab

Personal lab for the Suno Band Manager — an AI-powered music production assistant workspace.

## Overview

This repo contains the working configuration and notes for managing a Suno band:
- **docs/** — songbooks, band profiles, feedback history, and explorer-run experiment packages (markdown + metadata)
- **_bmad/** — Band Manager tool configuration and agent memory
- **scripts/** — Python helper scripts (e.g. archive organization)
- **c1-form.yaml / d1-create.yaml** — package definition configs

## What is NOT tracked

- `suno-archive-*/` — the raw Suno archive (~2.1GB of mp3 audio + cover images) is kept **local only** (gitignored). Lyrics/metadata live inside it locally; the tracked `docs/` carries the curated, structured versions.
- `.playwright-cli/` — browser-automation debug artifacts (logs, page snapshots) are gitignored.
- `.DS_Store`, `__pycache__/`, `_bmad-output/` — standard ignores.

## Structure

```
docs/               songbooks, band profiles, feedback history, explorer runs
_bmad/              band manager config + memory
scripts/            python helpers
post_process/       post-processing notes
```

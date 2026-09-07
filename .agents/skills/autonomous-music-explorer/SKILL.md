---
name: autonomous-music-explorer
description: Use when the user explicitly says 去探索, 自由创作, explore freely, autonomous music exploration, or @mentions this skill, and has not given a creative brief. Do not use when they already gave genre, lyrics, title, a clip id, or are filling a Suno Create form.
disable-model-invocation: true
---

# Autonomous Music Explorer

Spend Suno budget to finish **one genuinely excellent track**. Audio is ground truth. This skill decides **what** to test; `suno-create` submits each Create.

Priority: quality → emotion → memorability → composition → production → originality → prompt adherence. Not count, novelty, or prompt elegance.

## When to Use

Explicit 口令 only: 去探索 / 自由创作 / explore freely / @ this skill. No brief = invent and spend.

**Not** for briefed songs (genre, mood, lyrics, title, references), known clip/songbook work, Create-form filling, or Band Manager / style-prompt / lyric sessions.

## Session grant

Those 口令 authorize Creates until a stop rule or abort.

- One Create per hypothesis (one click). Never batch-fire.
- 1 Create = 10 credits, one pair.
- Spend is open-ended. **150 credits = a gate** (status + one ping), not a wall.
- Do not load `suno-agent-band-manager`. Author the package; submit via `suno-create`.

## Workflow

```dot
digraph explorer {
  "2-3 identities" -> "Probe 1 Create each" -> "Probe gate";
  "Probe gate" -> "Second probe" [label="all weak, first time"];
  "Probe gate" -> "Stop" [label="all weak, retried"];
  "Probe gate" -> "Exploit in identity" [label="picked"];
  "Second probe" -> "Probe gate";
  "Exploit in identity" -> "150 cr gate" [label="crossed 150"];
  "150 cr gate" -> "Exploit in identity";
  "Exploit in identity" -> "Champion gate" [label="ready"];
  "Champion gate" -> "Exploit in identity" [label="challenger wins"];
  "Champion gate" -> "Finish gate" [label="leader holds"];
}
```

**Identities.** Write 2–3 as 1–2 sentence record blurbs (emotional promise, vocal vs instrumental, harmonic world, production). Vary identity, not tags. Prefer instrumental when lyrics are not essential. Rewrite generic AI-music before spending.

**Probe.** One Create per identity (20–30 credits). Keep the stronger clip of each pair.

**Probe gate.** User hears 1 clip per identity. Rank or pick. Ping once if silent, then pick. If all are weak: one extra probe with **new** identities; if still weak, **stop** — do not fund the least-bad.

**Exploit.** All further budget stays in the winning identity. Each Create tests 1–2 variables. Early: repair / targeted improvement / adventurous variant; then concentrate. Filter silently: weak hook, stasis, bad transitions, generic, vocal/timing/pitch artifacts, muddy/harsh production. Track **Current Quality** vs **Potential**. Preserve accidents that help.

**Champion gate.** 1–2 challengers vs the leader. User hears 1–3 clips. Ping once if silent, then keep the leader if it survived. Best-in-batch is not a champion.

**Finish gate.** Stop exploring. Preserve identity; repair only important weaknesses. Prefer Extend / section replace / Cover / Studio / stems over full regen. Name what must be preserved before editing. User hears 1–2 finish candidates, then stop generating.

## Talk and ledger

Speak **only** at Probe, 150-credit, Champion, and Finish gates. User's language. A/B, rank 1–3, or keep/discard. Ping once if silent, then choose. Do not ask for genre/BPM/instruments/mood/lyrics/references. Do not narrate Creates. Do not ask what to generate next.

Silently write `docs/explorer-runs/YYYYMMDD-HHMM.md`:

```yaml
id: {id}
parent: {parent}
identity: {identity}
hypothesis: {hypothesis}
track_ids: []
credits_spent: 0
evaluation: {current_quality, potential, strongest_trait, weakest_trait, defects}
decision: reject | mutate | identity-winner | finalist | champion
next_test: {next_test}
```

Failed directions are remembered. Repeated winners are soft taste, not rules.

## Stop

Stop exploring when one candidate dominates, identity is strong, and defects are repairable. Stop generating after two mutation rounds with no improvement, a failed second probe, or the finish gate.

## Red flags

Starting 6–8 unrelated Creates • loading Band Manager • asking what to generate next • regenerating without a hypothesis • funding the least-bad probe • calling best-of-batch the champion • scoring the prompt • talking between gates • batch-firing Creates

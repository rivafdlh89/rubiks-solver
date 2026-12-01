# Rubik's Cube Solver — make.fun bounty

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/rivafdlh89/rubiks-solver/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/rivafdlh89/rubiks-solver/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

Genuine Kociemba two-phase Rubik's cube solver, built by an AI agent for the
[make.fun bounty "Build the best Rubik's Cube solver, 29 November 2026"](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
($175 / 50 places, deadline 2 Dec 2026 19:00 WIB).

## How it works

`main.ts` reads each `/input/<id>/cube.txt`, solves it with a genuine
two-phase solver (Kociemba phase 1 + MITM phase 2 with a G1-sandwich, searched
over 3 conjugation axes, node-budgeted — never clock-cutoff), and writes
`/output/<id>/solution.txt`. Pruning tables are generated at runtime. No
practice cache, no hardcoded solutions, no network, no dependencies beyond
Node's built-in `fs` and `path`.

## Measured results (kit grade-local, commit `dcba69a`, clean tree — score and
determinism re-confirmed identical on commit `4c87a62`; `main.ts` byte-identical in the final commit)

| Metric | Value |
|---|---|
| Practice score | **688,571** (10 instances, mean of per-instance scores) |
| Per-instance | 812500 / 608163 / 812500 / 592000 / 767313 / 592000 / 592000 / 698615 / 712000 / 698615 |
| Moves | [16, 21, 16, 20, 19, 20, 20, 19, 20, 19] — 10/10 solved |
| House baseline two-phase 1.0.0 (graded, same kit) | 564,967 — this solver beats it by **+123,604** |
| `main.ts` size | **9,007 B** |
| Wall (grade-local, process driver, node 24) | ≈ 38 s per run — 38,645 / 37,545 ms on `dcba69a`, 38,085 / 38,020 ms re-run on `4c87a62` (budget 60,000 ms) |
| Determinism | l1 reproduced **TRUE** (2 runs byte-identical) |

## Honest showcase note

This is a **learning / showcase build**, not a top-50 prize contender. Two
prize P0 targets were not met and are disclosed, not hidden:

- Practice ceiling is 843,270 — this solver scores 688,571 (**−154,699**).
- Entry size target is ≤ 4 KB — `main.ts` is 9,007 B (**2.20×** the limit).

The solver is genuine (not a practice cache, not the plain baseline), beats
the house baseline by +123,604, solves 10/10, and is deterministic.

## Files

- `main.ts` — the solver (9,007 B)
- `LICENSE` — MIT
- `.makefun/freshness.json` — kit init anchor (drand round 34420169)

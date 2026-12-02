![make.fun](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)
[![rank](https://make.fun/badge/nonogram-solver-01-run-20261202/rahmad07/nonogram-solver/rank.svg)](https://make.fun/c/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=badge&utm_campaign=rank)
[![reward](https://make.fun/badge/nonogram-solver-01-run-20261202/rahmad07/nonogram-solver/reward.svg)](https://make.fun/c/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=badge&utm_campaign=reward)

# nonogram-solver

Deterministic Nonogram solver in plain Node.js (no dependencies) for the [make.fun bounty](https://make.fun/c/nonogram-solver-01-run-20261202): exact DP line solving, constraint propagation, probing, and line-branching DFS, node-budgeted (never wall-clock) so runs are byte-identical.

Usage: `node main.ts /input /output` — reads `/input/i001/puzzle.txt` … `/input/i010/puzzle.txt`, writes `/output/i001/solution.txt` … `/output/i010/solution.txt` (`#` filled, `.` empty).

Practice set: 5/10 solved (500,000 / 1,000,000), above the house line-guess baseline (200,000).

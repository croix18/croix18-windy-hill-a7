# A7 Unit 11 — the lesson bank from Cadence

Made by Windmill `tools/cadence_bank.py` from Cadence `60f1e7b02e5b` (build 29.28), tier "Grade 7 Accelerated", on 2026-12-01. Re-make it whenever Cadence or the plan changes; `--check` says whether this copy is current.

`cadence.json` — per Cadence lesson, the items a lesson practice set draws from (the page draws 8: 6 regular, 2 high rigor
when the lesson has them, never repeating on a device until the bank is used up). Every stem, choice, key and solution
line is Cadence's own, cut into prose and TeX by Cadence's converter; every figure is Cadence's SVG. `map.json` — every
lesson code of the unit on the plan, `cadence` or `whole-unit` with the reason. `BANK.sha256` — the two files' hashes.

| Plan code | Status | Cadence lessons | Items | Note |
|---|---|---|---|---|
| 11.01 | cadence | 11.1 | 60 |  |
| 11.02 | cadence | 11.2 | 60 |  |
| 11.03 | cadence | 11.3 | 60 | titles differ: 'One, none, infinitely many solutions' vs Cadence 11.3 'Solutions to Linear Equations' (title 0.33, benchmarks agree) |
| 11.04 | cadence | 11.4 | 60 |  |
| 11.05+06 | cadence | 11.5, 11.6 | 120 | titles differ: 'Systems: which points are solutions' vs Cadence 11.5 'Introduction to Systems of Two Linear Equations' (title 0.2, benchmarks agree) |
| 11.07 | cadence | 11.7 | 60 |  |
| 11.08 | cadence | 11.8 | 60 |  |
| 11.X | whole-unit | — | — | a test day: the whole practice test |

| Cadence lesson | Title | Items | Regular | Rigor |
|---|---|---|---|---|
| 11.1 | Solving Equations | 60 | 45 | 15 |
| 11.2 | Solving Equations with Variables on Both Sides | 60 | 45 | 15 |
| 11.3 | Solutions to Linear Equations | 60 | 45 | 15 |
| 11.4 | Solving Multi-Step Equations | 60 | 45 | 15 |
| 11.5 | Introduction to Systems of Two Linear Equations | 60 | 45 | 15 |
| 11.6 | Solutions to Systems of Equations | 60 | 45 | 15 |
| 11.7 | Solving Systems by Graphing | 60 | 45 | 15 |
| 11.8 | Solving Systems of Equations by Graphing for Real-World Contexts | 60 | 45 | 15 |

Days without a lesson code (the whole practice test): 2026-11-20 spiral; 2026-12-03 extra; 2026-12-08 extra.

Left out while drawing (counted over every seed walked, so a lesson still reaches its N): benchmark left out 880, not yet taught 296, ruling 43 23, words 210.
`explanation` — a key that is an explanation in words or a graph to draw (the page cannot check it); `words` — a key
whose value is a word or phrase; `select` — a choice the key names that the stem does not list; `ruling 43` — the stem
repeats a piece of mathematics the unit's lessons show or its paper test prints.

Ruling 43 read: l01.py, l02.py, l03.py, l04.py, l05.py, l07.py, l08.py, unit.py.

Not yet taught (`not_yet.json`): "slope", "intercept" — Unit 11 is taught before Unit 10 (ruling 52); "slope" and "y-intercept" are on no Unit 11 student page. `not yet taught` above counts the items that say one, left out. 26 kept items had one only in the figure's spoken label, which is cut back to the words before it. `benchmark left out`: MA.8.AR.4.2 — Cadence explains the number of solutions of a system by slope; with those items left out, what remained was "infinitely many solutions" nearly every time and "no solution" never. Waiting on Croix (1 Dec 2026): Cadence's wording, the unit's, or left out.

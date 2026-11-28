# A7 Unit 10 — Teacher copy (27 Nov 2026)

The student practice page plus the kit's teacher bar (`kit/teacher.js`). **Ruling 49: the Unit 10 test is a random set of the
practice page**, so there are no fixed forms: `gen_test.py` (kit `teacher_gen.py`) reads `a7/build/u10/unit.py`, finds the
practice test alone, and writes `test.js` with `random: true`. The bar pins Tests A and B, prints make-ups and all-multiple-choice
make-ups (from `Unit.choices`: a typed part's three named wrong answers; a line to graph's three named wrong lines, the four graphs
two by two under "Which graph shows the line?"), every key on its own page with its set number and check code. One period
(ruling 51): 16 questions, 20 points, the score tracker by benchmark (MA.8.AR.3.1 3, 3.2 5, 3.4 3, 3.5 5, 3.3 4).

Q8 and Q9(b) are lines the student graphs on a grid (the kit's `lgraph`): on paper each prints its line over the blank grid, the
keys draw the key's line (or its segment) in ink with its words, and the teacher copy shows the key's graph under the item.

This page holds the answer keys in its source: it is its own private file, never linked for students — Google Sites gets
`../A7 Unit 10 Practice Test.html` only. Build: `python3 gen_test.py`, then `python3 ../../kit/check/run.py .`. The test page,
from `a7/practice/u10/`: `node ../kit/check/pack.js .`, then `python3 ../kit/exam/build_exam.py .` (`A7 Unit 10 Test.html` and
`test_bundle/`, its own check passing). When `unit.py`'s practice paper changes, run `gen_test.py` again and rebuild.

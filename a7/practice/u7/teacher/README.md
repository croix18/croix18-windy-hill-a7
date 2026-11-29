# A7 Unit 7 — Teacher copy (28 Nov 2026; the Unit 7 review's rulings, 29 Nov)

The student practice page plus the kit's teacher bar (`kit/teacher.js`). **Ruling 49: the Unit 7 test is a random set of the
practice page**, so there are no fixed forms: `gen_test.py` (kit `teacher_gen.py`) reads `a7/build/u7/unit.py`, finds the
practice test alone, and writes `test.js` with `random: true`. The bar pins Tests A and B, prints make-ups and all-multiple-choice
make-ups (from `Unit.choices`: a typed part's three named wrong answers; Q1(b)'s three named wrong lines, the four graphs two by
two under "Which graph shows the relationship?"), every key on its own page with its set number and check code. One period: 15
questions, 20 points, the score tracker by benchmark (MA.7.AR.4.3 4, 4.2 4, 4.1 3, MA.8.AR.3.1 1, MA.7.AR.4.4 5, 4.5 3).

Q1(b) is a line the student graphs on a grid (the kit's `lgraph`): on paper it prints over the blank grid, the keys draw the key's
line in ink with its words, and the teacher copy shows the key's graph under the item.

This page holds the answer keys in its source: it is its own private file, never linked for students — Google Sites gets
`../A7 Unit 7 Practice Test.html` only. Build: `python3 gen_test.py`, then `python3 ../../kit/check/run.py .`. The test page,
from `a7/practice/u7/`: `node ../kit/check/pack.js .`, then `python3 ../kit/exam/build_exam.py .` (`A7 Unit 7 Test.html` and
`test_bundle/`, its own check passing). When `unit.py`'s practice paper changes, run `gen_test.py` again and rebuild.

**After the Unit 7 review** (29 Nov; `a7/reference/A7 Unit 7 Practice Page - Review Rulings.md`, proved in `../README.md`): the
paper prints what the page asks. Q14(a)'s answer line is "Plane A: ______ mph   Plane B: ______ mph" (ruling 29); Q8(b) says
"write none" (ruling 22), and Q8 is proportional in about 45% of sets (ruling 51; it was a third), (a)'s key then "Yes. …" and (b)'s "none", which the
all-multiple-choice paper offers (ruling 5); on that paper a Q1(b) key by the right edge is never the only line leaving there near
the top, and in about half the sets the key leaves by the top (rulings 8 and 9). The sets changed with the rulings, so the locks
were written fresh (`sets.lock.json` here and in `..`, `contentVersion` 1: the page has never been published).

**After the second look** (29 Nov, rulings 32–47): the paper's wrong answers come first (Q2's three graphs, Q3's three lines,
Q8(a)'s two rows tested), Q9's four are always the balanced four, Q5(b) reads its marked point from the other axis in two sets of
three, and Q2's four graphs print two by two (ruling 46). The sets changed again, so the locks were written fresh again.

**Two more** (29 Nov, rulings 48 and 49): Q8(a) shows the same four options in every set, the two rows' Yes told "Yes is right, but
two rows are not enough" where the table is proportional; Q2 draws its constant and the y-axis's step from a weighted table, so a
slope in grid squares that was often a key in earlier sets is oftener still a wrong line (remembering keys' slopes finds the
key in about a third of 20,000 sets). The sets changed, so the locks were written fresh.

**The third look** (29 Nov, rulings 50–57): Q8(a)'s two rows are any two that agree, and on the paper Q8(b)'s "none" carries a few
words ("none: the cost is proportional"); Q5(b)'s "before" option opens either way; Q11's help writes 9 ÷ 8 = 9/8; Q14's line
crosses at least half its grid; Q15's tub is a hot tub, and its amount asked is drawn apart from its graph. The sets changed, so
the locks were written fresh.

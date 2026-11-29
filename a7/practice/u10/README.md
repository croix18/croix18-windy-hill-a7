# A7 Unit 10 practice test (student page)

Built 27 Nov 2026 on the practice-test kit (`../kit/README.md`), which holds everything common to every unit's page: sets, the two
modes, one question at a time, the coach card, the help ladder, Try a similar one, scoring, saved progress, Print, the calculators,
scratch paper, and the checks that run in a real browser. Its two graph parts use the kit's part kind **`lgraph`** (a line the
student graphs on a grid: Croix chose "Plot on a grid", 27 Nov 2026), added to the kit in the same build.

- **Not published from the build session.** `python3 ../kit/check/run.py .` writes `unit-10-practice-test.html` (the claude.ai
  artifact body) and `A7 Unit 10 Practice Test.html` (the same page as one file, for the class website or Google Sites).
- **The teacher copy** (`teacher/`) is the student page plus the kit's teacher bar. Ruling 49: the Unit 10 test is a random set of
  this page (Tests A and B, make-ups, the all-multiple-choice make-up, the online test). Never on Google Sites.
- `node show_set.js 4821` prints one set with all its help, for reading it as a student does.
- **The review's rulings** (28 Nov 2026, `a7/reference/A7 Unit 10 Practice Page - Review Rulings.md`): every unit ruling is in
  (all but 19, 20, 26, 27 and 32's kit half, which are K's, in the kit vendored again at Windmill 929fcf7). Each one's change and
  proof is under "The review's rulings" below; the rows here say what the page does now.

## What it is

One page, **16 questions, 20 points**, five sections in the order and weights of the practice paper (`a7/build/u10/unit.py`,
`_sections(form="practice")`, the test's blueprint): Linear, and Also Proportional? 3 · Slope 5 · Graphing a Line 3 · Slope and
y-Intercept in Context 5 · Writing the Equation of a Line 4 — MA.8.AR.3.1, 3.2, 3.4, 3.5, 3.3. New numbers every set (`#set-4821`
opens set 4821). Every relationship is drawn as its slope and y-intercept first, then shown as a table, a graph, two points, a story
or an equation; `coach.js` works every key again from what is shown, and `u10_check.js` and `verify.py` a third and a fourth way.
Every stem is the paper's own question in its words (a marked constant in `u10_check.js` holds them to `unit.py`).

| Q | pts | family | what changes from set to set | the unit's named mistakes |
|---|---|---|---|---|
| 1 | 1 | `start0` | a table of a linear relationship, four pairs, **no pair for x = 0**; equal or unequal steps; the slope whole (1–12), or halves, thirds and quarters up to 4, the proportional tables and the rest drawing from one list of sizes and signs (ruling 13); about one set in four is proportional (y is 0 at x = 0); rising and falling in about equal shares (the review's ruling 43: the sign is the set's own, drawn once and kept through every retry; 50.0% rising over 20,000 sets), the rate's kind drawn once too (ruling 50), the x's from every row that fits (the most common row about 11% of sets), every y within ±60 (±80 for a rate of 8 or more). On the all-multiple-choice paper: the key, its y with the other answer, a named wrong y with the key's answer and another with the other answer — two say proportional, two do not (ruling 22) | one part, two boxes, one point: `y =` ▢ (a number, or the point (0, b)) and `Proportional?` ▢ (yes or no; "yes", "y", "no", "n" in any case; the keypad's Yes and No keys, kind `yn`, which **set** the box — the kit's `set: true` — so Yes then No reads "no"). The first pair's y taken as the start; gone back the wrong way (the rate added); gone back one step of the table; the change in y used as the rate; "a constant rate, so proportional" (the right y with yes); a y of 0 judged not proportional |
| 2 | 1 | `selProp` | select all: four equations (shuffled) and a description (last); two or three right; the right ones y = kx with k whole, a decimal, a fraction or negative, y = x or y = −x, y = x/q (spoken "x over 7", ruling 4); the wrong ones a number added first or last, a number subtracted, y = a(x + c) or y = a(x − c) (its reason says "subtracted", ruling 34); the description a rate alone, or a fee plus a rate | every wrong pick named on the first check by its reason ("A. A number added, written first: y is 10 when x is 0. A is not proportional.") |
| 3 | 1 | `graphProp` | four small graphs A–D, the same scales: the key (dots on a line through the origin, no dot at the origin, or a drawn line through it); a straight line that misses the origin; a curve through the origin (drawn, or as dots when the key is the drawn line: three rising dots with unequal steps); dots with a constant rate that are not on a line through the origin — rising in about three sets in four (the review's ruling 47) — never on a line a lesson draws or marks (the paper's y = 2x + 2 among them); the key's slope drawn evenly from those that fit (23% of sets the most common, y = x). Two are dots and two drawn; the key's place near even (about 25% each); no wrong graph in more than 10% of sets (ruling 11; the most common, 5.0% of 20,000) | each graph's own reason |
| 4 | 1 | `slope2` | two points, whole coordinates −9…9; the slope whole or ±p/q (q 2–5), negative in about half | the orders mixed (the sign); run over rise; stopped at the change in y; an x subtracted from a y |
| 5 | 1 | `slopeTab` | a table of four pairs, unequal steps in about half; the slope whole or ±p/q (q ≤ 4) | the orders mixed; run over rise; a change in y alone; the first pair's y divided by its x |
| 6 | 2 | `fallA`, `fallB` | a story graph that falls (a bathtub, a pool, a phone's battery, a generator's fuel, a lunch card, a bird feeder, a hot-air balloon, snow on a roof, a hiker going down, a block of ice), from (0, S) to where it reaches 0, or — in about one set in three (ruling 7) — rises (a fish tank filling, a sunflower, a puppy, a drone, a phone charging, rain in a barrel) to the grid's edge; the y-axis counting by 2 to 1,000 as the story's numbers need, 5 to 11 squares tall so every grid line carries its number, a charge never past 100 percent (ruling 46); two marked points on grid intersections. (a) the slope; (b) what it tells you, the paper's four options (added each unit / lost each unit — the key by the slope's sign / held at the start / units to lose or gain 1); the rate never 1 and never the start's size, so one option is true (ruling 2) | (a) squares counted up the side; the sign left out; x over y; stopped at the change in y; one point's y ÷ x; the y-intercept given. (b) each option's reason |
| 7 | 1 | `tri` | a line y = (a/b)x + c on a 0–10, 0–12 or 0–14 grid with one slope triangle: its (run, rise) drawn evenly from every shape 1–6 the grid allows, the lessons', the paper's and the glossary card's left out, then placed (ruling 8: 16 shapes, none in more than 8.1% of 20,000 sets); a larger triangle on the same line, off the grid, has a horizontal side H or a vertical side V, each in about half the sets: the other side. A run on the x-axis is numbered above it, inside the triangle (ruling 45) | the same amount added to both sides; the sides swapped; stopped at the scale factor |
| 8 | 1 | `graphLine` (`lgraph`) | "A line has the equation y = mx + b.", then the part's line "Graph the line on the grid."; a −6…6 grid (−7…7 or −8…8 only when −6…6 holds fewer than three of its grid points, numbered on every second line, ruling 49): m ±p/q (q 2–5) or whole, b whole; the key passes three or more grid points in the window in every set (ruling 15), and **the first move from the y-intercept to the right lands on the grid** (the lesson's method, 10.05) | the line drawn: the slope's sign lost; rise and run swapped; started on the x-axis, at (b, 0); the slope and the y-intercept traded; the sign of b lost. Not named: the kit's line for `start` or `slope` in the unit's words |
| 9 | 2 | `fillTab`, `graphStory` (`lgraph`) | a start and a constant change (a phone's battery, an icicle, a bucket of paint, a cooler's ice, a water jug, a plant, a kiddie pool, snowfall, a hiker climbing), the rate whole or a half. (a) the table, x = 0 and three more, four boxes, one point for all four. (b) the graph, a **domain** from x = 0 to where the amount reaches 0 (then 1–3 spare columns), or for a growing amount over the whole window, 6 to 10 across (the review's ruling 44: the question gives it no other end), with 1–3 spare lines above the top, drawn at random (ruling 21: the key ends at a corner in 0 of 20,000 sets), a charge's grid never past 100 percent (ruling 46), axes named as the paper's ("time in hours", "charge in percent") and counting by 1, 2, 5, 10, 100, 200 or 250; the help says a square's value and the numbers' step both where they differ (ruling 29), and Hint 3's check point is never one of (a)'s x-values (ruling 32) | (a) the rate added once from pair to pair; the rate taken the wrong way; each change added to the box before; the change written, not the amount. (b) the direction of the line; the start left off (or a fall drawn up from (0, 0)); one grid line a unit; the rate counted in squares; the start and the rate exchanged; squares counted as units; started one grid line high or low |
| 10 | 2 | `mean` (both parts) | c = mx + b in a money story with two decimals (a gym, a taxi, bowling, a phone plan's data, a craft class, parking, skating, an arcade card, a pottery class, a bike share, a laundromat), written b first (c = 1.50 + 3.50w) in about half the sets; (a) and (b) ask the equation's two numbers in the order written (ruling 7: (a) is the slope in 49.7% of 20,000 sets), never a slope of 1 or a y-intercept of 0, so each number asked is printed (ruling 17); each with the same four meanings in the paper's pattern (the start amount; the amount each adds; the number of …; the amount with one), written to similar lengths (ruling 30) | each meaning's reason |
| 11 | 2 | `storySlope`, `storyStart` | a story table with no pair for x = 0, three or four pairs, unequal steps (a pool filling, bamboo, a hiker, a kettle — its water at 100 °C or below, ruling 46 — a car's gas, a block of ice, snowfall, a truck); (a) the slope, its unit after the box ("miles per hour"); (b) the start, asked as the story asks it, its unit after the box | (a) stopped at the change in y; the first pair's y ÷ x; x over y; the sign. (b) the first pair's value as the start; gone back the wrong way; gone back 1 unit; gone back one step of the table; the slope given |
| 12 | 1 | `slopeMeaning` | **not F = 1.8C + 32** (ruling 43): an equation in a story that is not money (a spring, a plant, a hot-air balloon, a kettle, a diver, a block of ice, a hiker, snow, a phone's battery, a pump); positive and negative slopes, whole and decimal; the paper's four options — read as proportional, the slope read as the y-intercept, the key ("For every increase of 1 ounce, the length increases 0.25 inches"; *decreases* for a negative slope), and the sentence turned over — every one with the slope's size, *increases* or *decreases* carrying the direction (ruling 6), and its unit (ruling 35); never m = b, b = 0 or a slope of size 1, so one option is true (ruling 2) | each option's reason |
| 13 | 1 | `graphEq` | a line on −6…6 with b on the grid, two marked points, the slope whole or ±p/q (q ≤ 4), negative in about half | the slope upside down; its sign lost; m and b traded; b read off the x-axis; the other point's y as b |
| 14 | 1 | `tableEq` | a table of four pairs, a pair for x = 0 in about half; the slope whole or ±p/q (q ≤ 3) | upside down; the sign; traded; the first pair's y as b; the change in y as the slope; b solved for the wrong way |
| 15 | 1 | `pointsEq` | two points, neither on the y-axis, coordinates within ±15 | upside down; the sign; traded; a point's y as b; b solved for the wrong way |
| 16 | 1 | `storyEq` | two moments of a story (a bike rental, a tutor, a pool filling, a hiker, a plane coming down, a gift card, a water jug, a gym, snowfall, a phone's battery) → an equation in **the story's own letters**, every number from 1,000 with its comma (ruling 12); the box says `c =` | upside down; the sign; traded; one total divided by its number of hours (each moment); the start left off; a total as b; b solved for the wrong way; the letters swapped |

**The equations (Q13–Q16)** are read by the unit's own reader of a linear expression in one letter: 5/3x, (5/3)x, 5x/3, −x, 0.6x,
60 + 25w, terms in any order, and the whole equation typed ("y = 5/3x − 4", "c = 15h + 9"). Right is the same line exactly, in
slope-intercept form (b first is the same form). An equivalent expression not yet in that form (3/5(x − 5) + 1) is the kit's *Almost*
("That is the right line, but not in slope-intercept form yet"); the right line in the wrong letters, the same. A rounded slope
(1.67 for 5/3, or 1.7) is wrong with its own words. No ×: multiplication is a dot or parentheses everywhere. Since the review: a
thousands comma is dropped before reading (13,000, 1,000t; ruling 1), "$" and the unit words too (ruling 25); a whole number, a
space and a proper fraction is a mixed number (1 1/3x is (4/3)x; after a minus, −(1 + 1/3); ruling 3) — two numbers side by side
are a product nowhere on this page, so any other pair ("2 3", "2 5/3x") is not read: "I see two numbers with a space between
them"; a whole side in parentheses is the same line, and an equation with no y ("x = 5x + 5") is not read (ruling 14); point-slope
form, y − 4 = 2(x − 1) or y = 2(x − 1) + 4, is read: the right line is *Almost*, a named wrong line is wrong with its words
(ruling 18). Every number box reads a leading "+" as the number (ruling 16) and a thousands comma, as the kit's `readAns` does.

**The figures** (`fig.js`): every line drawn from its own m and b and clipped to the window (or a story's stretch); marked points
named with their coordinates where they sit on nothing else, on the point's own side, away from the other marked point, never over a dot (ruling 48); a slope triangle with its sides numbered; a story's axes named under
and over the plane as the paper sets them, counting by the paper's steps; four small graphs two by two on a phone and four across on
a wide screen; two-row tables "x | y" or the story's names, as the paper's. A grid square is at least 14 px at 390 px. In the dark every line, dot, number and name is 3:1 or more on the paper (the dots
have no outline in the paper's color: the kit's dark check counts such an outline as a mark at 1:1). A figure's dot has the class
`fdot`, never `pt`: `pt` is the kit's "1 pt" label, and the printed tests' check counted 31 labels for 20 parts while the dots had it. The `<svg>`
carries its window and scale, so the checks read every line, point, number and name back onto the question.

## The two graph parts (`lgraph`, the kit's contract in `/home/claude/lean/pt/PLAN.md`)

Q8 and Q9(b) are written to the contract: `{kind: 'lgraph', grid: {x, y, xs, ys, xn, yn, xname, yname}, line: {m, b}, domain?}`
with exact strings. The unit gives `judge.lgraph(part, which, answer, ctx)` (`coach.js` `lgLine`: the line the student drew is
matched against the named wrong lines first, "That is what you get if you …", else the unit's words for `points`, `start`, `slope`,
`domain`), the rungs (`help.js`: Hint 1, Hint 2 the first move with its Why, Hint 3 one move a line — for a story, **read the scales
first**, then the start, one move with the slope, a third point as the check — ending on "The line is drawn through (0, 1) and
(4, 2), across the grid" or "from (0, 8) to (8, 12), the edge of the grid", the kit drawing the key under it), the walkthrough, and
`choices(part)`, the named wrong lines `{m, b}` for the all-multiple-choice paper (each drawable on the part's own grid,
each different from the key and the others; no `domain` since ruling 20: every choice is drawn across the window). `keyText` and the key's words come from the kit (`Kit.LG.keyText`, `Kit.LG.keyHtml`;
the unit's own, written the contract's way, only where no kit is loaded). `u10_check.js` holds every part to the contract on its
own geometry and calls `Kit.LG.check(part)` (the kit is vendored: Windmill 163d58a on 27 Nov 2026, a5ee6a7 since 28 Nov, where
a `domain` only judges and draws the key and the student's own line crosses the window); every point the help tells a
student to place is a grid intersection on the key's line inside the window (and the domain). Before the kit was vendored, K's kit was copied into a scratch
folder beside a copy of this unit (27 Nov 2026): `u10_check.js` passed 3,000 sets with `Kit.LG.check`, `keyText` and `keyHtml`
(the kit's key words end with a full stop, which the check allows), and the kit's page check part Y (a line on a grid: taps, drags,
the keys, the judging, print, touch, dark) passed on Q8 and Q9(b), on the student page and the teacher copy (whose all-multiple-choice
paper drew the key and three named wrong lines for each, and whose test as drawn showed the student's points); `check/pack.js` passed
(1,200 parts over 60 sets), and `exam/build_exam.py` built `A7 Unit 10 Test.html` and `test_bundle/` with its check passing (the
pool, the same sheet on 12 tests, a whole test graded alike by `exam/server.js` and the page's judge). What failed there was the
kit's own checks assuming every box of a part reads a number, and a keypad key of one character. K's kit of 21:05 carries the
lead's rulings (boxes that do not fit one line wrap as even columns, a key with `set: true`, a counted wrong answer made from
`keyText`); copied unpatched beside this unit as it stands, all four commands passed (27 Nov 2026, 21:05–21:47): `run.py` on the
page ("ALL CHECKS PASSED — unit-10-practice-test.html built"; part T: Q1's two boxes one line at 390 and 1280 px, columns at 360),
`run.py` on the teacher copy ("ALL CHECKS PASSED — a7-unit-10-teacher.html built"), `pack.js` ("1200 parts over 60 sets, 20 kinds")
and `build_exam.py` ("TEST BUILT AND CHECKED — A7 Unit 10 Test.html"). In the worktree they wait for the kit to be vendored.

## The help (`help.js`, the kit's help standard)

Hint 1 (two or three sentences and a picture of the question's givens, never its answer), Hint 2 (the first move and its **Why:**),
Hint 3 (one move a line: Do, Why, the resulting line, ending in a check), the walkthrough (one question a step, options shuffled by
the kit, every wrong option's reason naming its misconception) and every named mistake as "That is what you get if you … ." The
unit's words throughout (Review Rulings, "One way of saying each thing"): "The rate is the slope, and the start is the y-intercept";
a table has **pairs** ("no pair for x = 0", "the first pair"; never "column" or "row" — the check fails either); "Go back to x = 0 at
the rate of change"; "the coefficient of x" (never "the number that multiplies x"); "An amount that goes down has a negative slope";
"substitute a point and solve for b"; money with two decimals. Every vocabulary word is tappable (slope, rise, run, rate of change,
linear relationship, proportional relationship, y-intercept, slope-intercept form, coefficient of x, slope triangle, origin). The
help's pictures are placed by one label placer (`fig.js` `helpPlane`): the axes' numbers and letters, then the slope triangle's two
names on the clear side of each side, then the points' names in the first clear place; a name with no clear place is left off (the
side keeps its color and line style, which the caption names; the points' coordinates are in the question). A name on a box (a
side's, a point's) is centered on a box that hugs it: the box is the text's own width in Lexend (`fig.js` `twL`, the font's
advance widths, Regular to weight 500 and Bold from 600 as the kit's fonts draw them) and an even 4 units each side, which is
3 to 7 px on the page (the kit's `check/help_page.js` part L allows 2 to 14 and measures it in Chromium). `u10_check.js` reads
every help picture of every set for labels past its edge, labels that touch, a label off its box's center or a box that does not
hug it, and table values wider than their cells.

### The glossary: a card for every term (27 Nov 2026; the contract is V's, `/home/claude/lean/pt/V.md`, "The glossary entry")

A tapped term opens its card (the kit's `Kit.X.card`, V's build, vendored with Windmill 163d58a). Every entry has `word`,
`def` (15 words or fewer, the lessons' own definitions: the vocabulary of 10.01, 10.02+03 and 10.05 and the Reference Sheet's
section 8), `more` (1–3 sentences, 60 words or fewer, grade 6.5 or below), `ex` (one worked example; a picture for rate of change,
linear relationship, proportional relationship, slope, rise, run, y-intercept and slope triangle), `watch`, `see`; `sym` where there
is a rule (rate of change, proportional relationship — written y = px, as the unit writes it — slope, slope-intercept form); `say` for
y-intercept and coefficient. **Every example's numbers are the card's own**: no lesson's, the review's or the paper's (not in
`shown.js`, nor on a line through its point pairs, its marked dots or its tables' pairs — y = 2x + 2 is the paper's Q3 dots), and no
question's on this page (`engine.js` `GLOSS_EX` keeps the page off every card line, point pair and slope triangle; `u10_check.js`
fails a set that asks one). `u10_check.js` proves every claim each example and Watch out makes with its own arithmetic (CARD FACTS:
22 claims, from "y goes up 3 for every 1 unit of x" to "the rise 3 becomes 6, not 8"), reads every card picture back (a plane's
lines from their coordinates onto the lines the card states, its marks on them; a table's pairs and brackets; the two triangles'
sides) and holds every Watch out to the lead's rule (below). The help standard ("How a unit carries it") asks for these proofs in a `cards_check.js`
among `unit.json`'s checks; here they are part of `u10_check.js`, which is the first of them, so a card and the questions it must
stay off are read by one file.

**Every Watch out** (the lead's rule of 27 Nov 2026, after Croix found the first one he read hard to understand): what to do, as an
instruction; then the right result next to the wrong one, joined by "not"; a reason only with "because" and its arithmetic; at most
two mistakes, two as two short items; no colon; plain verbs, no "it", and no "this" or "that" standing alone; each item 25 words or
fewer (the kit's `check/help.js` holds the same rule since Windmill 163d58a; its colon rule made slope's second item two sentences).
In plain text:

| term | Watch out |
|---|---|
| rate of change | Divide the change in y by the change in x. From (1, 9) to (3, 15), the rate of change is 6 ÷ 2 = 3, not 6. |
| linear relationship | Check y when x is 0 before you call a linear relationship proportional. In y = 6x + 2, y is 2, not 0. |
| proportional relationship | (1) Check that y is 0 when x is 0. In y = (2/3)x + 2, y is 2, not 0, so the relationship is not proportional. (2) Check for a straight line, not only a graph through (0, 0). A curve through (0, 0) is not proportional. |
| slope | (1) Put the change in y on top. From (2, 4) to (4, 7), the slope is 3/2, not 2/3. (2) Subtract both changes in the same order. (7 − 4) ÷ (4 − 2) = 3/2, not (7 − 4) ÷ (2 − 4) = −3/2. |
| rise | (1) Write a minus sign when the rise goes down. From (2, 5) to (4, 2), the rise is −3, not 3. (2) Read the scales first. On a y-axis that counts by 10, a rise of 2 squares is 20, not 2. |
| run | Put the run on the bottom. A rise of −3 and a run of 2 give a slope of −3/2, not −2/3. |
| y-intercept | (1) Read b on the y-axis, not the x-axis. y = 3x − 6 crosses the x-axis at (2, 0), but b is −6, not 2. (2) Keep the sign of b. In y = 3x − 6, b is −6, not 6. (Ruling 41: in y = 2x − 4, 2 was both the slope and where the line crosses the x-axis.) |
| slope-intercept form | Take the slope from the coefficient of x, even when b comes first. In y = 6 − 4x, the slope is −4, not 6. |
| coefficient of x | Keep the minus sign with the coefficient. In y = 9 − (1/2)x, the coefficient of x is −1/2, not 1/2. |
| slope triangle | Multiply both sides by the same number. When the run 5 becomes 10, the rise 3 becomes 6, not 8, because 5 · 2 = 10 and 3 · 2 = 6. |
| origin | Start a graph at the origin only when b is 0. y = 6x + 2 crosses the y-axis at (0, 2), not at (0, 0). |

## Ruling 43

The page never asks a line, two points, a table, a story, a curve or a slope triangle that a lesson (warm-ups, notes, examples and
Your Turns, boards, independent sets, banks), the review or the practice paper shows. `shown10.py` reads them out of the specs
themselves (`a7/build/u10/l01–l10.py`, `unit.py`): 394 lines, 421 point pairs, 95 tables, 105 stories (their numbers), 5 curves, 12
slope triangles, and the lines the planes draw and the dots they mark. Since ruling 31 the lines include the stories told in words,
two moments a line, number words too ("$86.00 after 2 weeks and $58.00 after 6 weeks", "Four sessions cost $110, and ten cost
$230"), and the line through every plane's marked points (the paper's Q3 dots, y = 2x + 2): R3's `moments.py` (in
`/home/claude/lean/pt/scratch-r3/scan/`) found 9 such lines missing from the frozen copy's `shown.js` and finds 17 of 17 in this one. `python3 shown10.py --emit` writes `shown.js`, which the
engine steers by; `u10_check.js` holds every set to `shown.js` from the printed words, and `verify.py` reads the specs again on its
own. The paper's stories (a tank that drains, a candle, pizza toppings, a tree, a van rental, Dana's savings) are not used. Re-run
`--emit` whenever a lesson changes.

## Variety (ruling 49)

Every part has at least 100 versions over set numbers 1–20,000 (`../kit/check/variety.js`); nothing is allowed under the floor.
The fewest are Q13 (235 versions), Q8 (261: lines whose three grid points and first move fit a −6…6 grid), Q7 (765, up from 213 with ruling 8's shapes), then Q12 (1,320) and Q9(a) (1,555); every other part has thousands. (The kit's `check/variety.js` over 20,000 set numbers, 28 Nov 2026, 16:00.)

## The review's rulings (28 Nov 2026)

`a7/reference/A7 Unit 10 Practice Page - Review Rulings.md`, rulings 1–53 (its 43 is the review's, about Q1's tables; the other
"ruling 43", PLAN.md's, keeps the lessons' own numbers off the page; 44–48 come from the second blind pass, on the page built at
10:02, 49–52 from the third, on the page built at 14:14, and 53 from the site's build, which refused the online test: its load took 434 ms of CPU). Every one is U's but 19, 26, 27, 51 and the kit halves of 49 and
20 and 32, which are K's (in the kit since Windmill 929fcf7; this page is built on a5ee6a7). "Prove" is the lead's word: a check
that fails on the page as it was and passes now. The page as it was is a copy of these sources taken before the first ruling
(`/home/claude/lean/pt/scratch-u/before/`) — for 43–48 the sources of the page built at 10:02 that the second blind pass read
(`/home/claude/lean/pt/scratch-u/before43/`); today's `u10_check.js` was run on it over 300 sets and today's `review_check.js` over
20,000 (2,000 for 43–48), and each failed as the last column says. On the page now each passes: `u10_check.js` over 3,000 sets, `review_check.js`
over 20,000, `plant_check.py` 103 plants of 103 — inside the kit's `run.py` on the page and on the teacher copy, then `pack.js`,
`build_exam.py` (with the kit's start-up gate: 32 ms of CPU, under its 60) and `help_page.js` on the teacher copy, one at a time (28 Nov 2026, 17:32–18:07, kit Windmill c87f948; every built
page holds these sources, and the test page's questions come from `test_bundle/`, whose unit files are these, byte for byte).

| ruling | the page now | the proof: the page as it was → now |
|---|---|---|
| 1 | every reader drops a comma between digit groups before it reads (13,000; 1,000t); "0,5" is still told to use a period | `u10_check` types every key of 1,000 or more with its commas: 77 unread in 300 sets → 0; two plants (the equation reader, the number boxes) |
| 2 | Q12 never has m = b, b = 0 or a slope of size 1; `clean()` rejects a set whose choice part holds a second true option (Q6(b), Q10, Q12) | `review_check` judges every option of every choice part from the set's printed numbers: 32 sets with two true options in 20,000 (R4's 32) → 0 |
| 3 | a whole number, a space and a proper fraction is a mixed number, in every reader (after a minus, its negative); any other two numbers side by side are not read — the page means a product nowhere | `u10_check` types every fractional key as a mixed number, and "1 2/3x" for a 2/3 slope: 239 wrong verdicts in 300 sets → 0; plants both ways (read as a product; only the whole part negative) |
| 4 | a fraction whose parts hold markup is said "x over 7"; a fraction typed with a slash in a step is said "over" too | `review_check`: 26,782 labels in 20,000 sets → 0; a plant |
| 5 | a slope slip is checked at one of the question's own points that the typed line misses | `u10_check` types a slope slip in every equation part: 150 checked at (0, b) in 300 sets ("gives 9, not 9") → 0 |
| 6 | every Q12 option says the slope's size, *increases* or *decreases* carrying the direction | `review_check`: 16,784 options with a minus sign in 20,000 sets (and 8,392 sets whose options did not read) → 0 |
| 7 | Q6 rises in one set in three; Q10 is written b first in half the sets and asked in the order written | `review_check`: Q6(b)'s key the amount lost in 100% → 65.0% (added 35.0%); Q10(a) the slope in 100% → 49.7% |
| 8 | Q7's (run, rise) evenly from every shape 1–6 the grid allows; the side given evenly | `review_check`: 8 shapes, one in 42.5% → 16, none over 8.1%; the horizontal side given in 60.2% → 50.0% |
| 9 | the slope line names the move to the key's next grid point, in the story's units | `u10_check`: 600 lines that name no move onto the grid in 300 sets → 0 |
| 10 | every description and label writes a negative with the minus sign | `review_check`: 20,000 sets (Q13's "x = -6 to 6") → 0 |
| 11 | Q3's wrong dots and curve vary their steps and scales | `review_check`: (1, 1), (2, 3), (3, 6) in 39.9% → the most common wrong graph 5.0% |
| 12 | a comma in every number from 1,000, everywhere (a fraction's top and bottom too, −1/1,300); no sentence starts with a numeral ("The answer, 9 − 8, …") | `review_check`: 545,275 in 20,000 sets → 0; `u10_check`: 6,248 in 300 → 0; a plant |
| 13 | Q1's proportional tables and the rest draw their rates from one list of sizes and signs | `review_check`: rate classes off the whole by up to 41.9 points → within 7.8 |
| 14 | "x = 5x + 5" is not read; "y = (5x + 5)" is right; a slope rounded to tenths gets the rounding line; two points on the y-axis get an up-and-down line's words; a yes/no box with both words is not read | `u10_check`: 741, 1,200 and 300 in 300 sets → 0 |
| 15 | Q8 holds three or more of its grid points in every set; a right fraction not in lowest terms gets "In lowest terms, −6/4 is −3/2." | `review_check`: 395 sets with two → 0; `u10_check`: 398 in 300 sets → 0 |
| 16 | a leading "+" is the number, in every box | `u10_check`: 1,347 Almost in 300 sets → 0; a plant |
| 17 | Q10 never has a slope of 1 or a y-intercept of 0 | `review_check`: 61 parts asking a number the equation does not print → 0 |
| 18 | point-slope form is read: the right line is Almost, a named wrong line wrong with its words | `u10_check`: 1,200 unread in 300 sets → 0 |
| 20 (the unit's half) | Q9(b)'s wrong lines carry no `domain` | `u10_check`: 1,542 in 300 sets → 0 |
| 21 | Q9(b)'s window has 1–3 spare columns and 1–3 spare lines, at random | `review_check`: the key ends at a corner in 68.7% → 0.0% (starts at one 27.1% → 0.0%); `u10_check`: 283 → 0 |
| 22 | Q1's four options split two and two, the flip second | `review_check`: 39,974 → 0; a plant |
| 23 | the yes/no reader's 60-character cap comes before any pattern | `u10_check` pastes 50,001 characters into every box of 40 sets: 680 pastes over 100 ms, up to 1,375 ms → none (the first fix capped after `[.!]+$` and still took 1.2 s; this proof found it) |
| 24 | a Hint step reads a number by the boxes' own path | `u10_check`: 47,294 in 300 sets → 0 |
| 25 | Q16 drops "$" and the unit words | `u10_check`: 128 unread in 300 sets → 0 |
| 28 | Q1's walkthrough multiplies, then subtracts; a fraction rate multiplies as a fraction | `u10_check`: 300 in 300 sets → 0 |
| 29 | a square's value and the numbers' step, both, where they differ; Q6's windows 5–11 squares, so each line carries its number and "counts by" is what is drawn | `u10_check`: 508 in 300 sets → 0; `review_check` holds every plane's description and Q6's words to its own numbers (60,000 planes) |
| 30 | Q10's four meanings written to similar lengths | `review_check`: Q10(a)'s key the one longest in 64.3% → no choice part's key the one longest or shortest in more than 25.1% |
| 31 | `shown10.py` reads moments told in words and the line through every plane's marked points | R3's `moments.py`: 9 lines missing → 17 of 17 in `shown.js`; `review_check`: 3,123 lines asked in 20,000 sets → 0; `verify.py` reads the specs itself |
| 32 (the unit's half) | Q9(b)'s Hint 3 never checks at one of (a)'s x-values | `u10_check`: 141 in 300 sets → 0 |
| 33 | no two questions share a subject, compared by subject (a story about two things holds both: a hose filling a fish tank) | `review_check` reads the subjects from the stems' words: 13,308 sets → 0 (and Q11, which held none, now does); a plant |
| 34 | "subtracted" when it is | `u10_check`: 272 in 300 sets → 0 |
| 35 | every Q12 option keeps its unit | `review_check`: 18,184 → 0; `u10_check`: 277 → 0 |
| 36 | axis numbers 15 units and labels 17 (`fig.css`), the plot 265 units (a story's 225) | measured in Chromium at 390 px as R3's `fontsize.cjs` does (`/home/claude/lean/pt/scratch-u/tools/fontsize.cjs`, 44 sets of the page as built at 14:14 on 28 Nov): axis numbers 9.4–10.1 px (R3) → 12.6 px or more, the labels 11–12 px → 14.5 px or more |
| 37 | no walkthrough step asks an operation with 0; a subtraction gets a subtraction hint | `u10_check`: 277 in 300 sets → 0 |
| 38 | no "=" between two equal writings | `u10_check`: 212 in 300 sets → 0 |
| 39 | "The cost with one topping is …" — the story's noun | `u10_check`: 1,800 in 300 sets → 0 |
| 40 | "The point (3, 0) is on the line, but it is where the line crosses the x-axis. The start is where it crosses the y-axis." | `u10_check`: 31 in 300 sets → 0 |
| 41 | y = 3x − 6: "b is −6, not 2", 2 where it crosses the x-axis, said so | `u10_check`'s CARD FACTS: the card as it was does not say it → it does |
| 42 | Hint 1's picture marks only (0, b); Hint 2 adds the move; Hint 3 draws the line (Q8, Q9(b), Q13) | `u10_check`: 2,400 in 300 sets → 0 |
| 43 | Q1's tables rise and fall in about equal shares: the sign is drawn once for the set, in a slot of its own, and kept through every retry (drawn with the rest, a rising table that ran past ±60 or onto a lesson's line could come back falling); the change across a table at most 44 whatever its start, so a steep rising table with a start is not turned away more than one without (the rate would tell the answer again) | `review_check`: a rising table in 36.2% of 2,000 sets → 50.0% of 20,000, ruling 13 still holding (every rate class within 1.4 points); `u10_check`: 109 of 300 → within 40–60% of 3,000; a plant (the sign drawn again on every retry) |
| 44 | Q9(b): a growing story's graph runs over the whole window, its domain 0 to the grid's right edge (Hint 3's "to (9, 70), the edge of the grid" is true); a falling story still ends where its amount reaches 0, with 1–3 spare columns after it; the line for a point past the end names only that end, which the student works out | `u10_check` and `review_check` judge every two of the key's grid points inside the window with the kit's judge and the unit's words: 747 failures in 300 sets and 4,349 wrong pairs in 2,000 → 88,631 pairs right in 3,000 and 593,352 in 20,000; a plant (the spare columns back) |
| 45 | Q7: a run on the x-axis has its number above it, inside the triangle, in the first place from the run's middle toward the right angle that clears the slanted side; the engine draws such a triangle only where one does (1.5 squares tall, two squares in) | `u10_check` reads every figure label as its ink against every axis number, and a run on the x-axis numbered inside: 19 in 300 sets → 0 of 36,000 labels (51 runs on the axis); `review_check`: 36 in 2,000 → 0 of 240,000; a plant |
| 46 | every story's numbers possible: a charge from 0 to 100 percent (Q6's windows and lines, Q9's start, grid and table), a kettle's water at 100 °C or below (Q11), every amount 0 or more | `review_check` holds every story's printed numbers — Q6's window and points, Q9's start, table and grid, Q11's table and start, Q12's start, Q16's moments: 223 impossible in 2,000 sets (106 °C, 154 °C, a charge axis to 120 percent) → 0 of 288,701; `verify.py` holds Q9's percent grids; a plant |
| 47 | Q3: the dots with a constant rate rise in about three sets in four; the key's slope drawn evenly (a dot key's slope first, from every window's, then a window it fits) | `review_check`: those dots rising 22.3% → 75.1%; the key the one straight rising graph 18.0% → 6.0%; the key's slope 1 in 40.5% → 23.3%; dot keys on y = x 65.3% → 33.8%; `u10_check`'s shares too; a plant |
| 48 | a point's name on its own side: of the places clear of lines, names and dots, first those whose box is nearer its own dot than any other by 10 units or more, then clear of the axes, then the old order; no name covers a dot | `u10_check` pairs each name with its nearest dot: 4 in 300 sets → 0 of 12,000 names; `review_check`: 22 in 2,000 → 0 of 80,000; a plant |
| 49 | a grid wider than −6…6 (Q8's −7…7 and −8…8) is numbered on every second line, both ways, and a story grid 12 or more squares across is numbered on every second line across; the kit's page check measures every gap (K's half) | `u10_check` and `review_check` measure, with the kit's own geometry (`Kit.LG.geom`: its squares, its numbers' places and widths), every gap between two axis numbers of a line graph: 355 under 2 units in 300 sets and 2,231 in 2,000 on the page built at 14:14 → 0 of 391,887 in 20,000; a plant |
| 50 | Q1's rate kind — whole (half), halves (15%), thirds (20%), quarters (15%) — is drawn once, in a slot of its own (`q1den`), as the sign is; a kind with no rate for the set's sign (no rising half: those are the lessons' lines) gives its share to the rest. The x's are drawn from every row that fits the change a table allows (44; 64 for a rate of 8 or more, every y within ±80), so a steep rate is never traded for a flatter one | `review_check` holds each sign's kinds to their drawn shares within 8 points: rising whole 9.5% and thirds 71.9%, falling halves 32.5%, on the page built at 14:14 → rising whole 58.4%, thirds 23.3%, quarters 18.3%; falling whole 49.6%, halves 14.8%, thirds 20.4%, quarters 15.2% (ruling 13 still holds: within 3.4 points); `u10_check`: a third in 50% of 300 → 22%; a plant |
| 52 | "A kiddie pool has 25 gallons of water in it." | `review_check`: no growing Q9 story says "holds": 234 in 2,000 sets → 0; a plant |
| 53 | no table is built as the unit loads: each is built the first time a set needs it, then kept, with the same contents in the same order — Q1's rates, Q3's lists (each window's own, made when a set first reads them; a set reads every window's dots of the key and its own window's other lists), Q6's, Q7's and Q9's for each story, the lines through the specs' marked points. The building is cheaper too: Q3's, Q6's and Q9's candidates are read in plain whole numbers first and their values made only for what is kept; a number's key is made once (a whole number's is its numeral); a glossary card's What it means, In symbols, Example and Watch out (its pictures) are made the first time the card is read; a typed answer's rule line is made only for a verdict that carries it | in a fresh Node, CPU time: `require('./unit.js')` 438–456 ms → 13 ms; with one `generate()` 448–466 ms → 30–49 ms over 60 sets (median 35; the target 60); the kit's start-up gate (`check/exam_startup.js`: the test bundle's load and the judging of its sample) 448 ms → 30 ms. `u10_check` measures both (the least of 5 fresh processes, sets 1, 4821 and 20000; under 20 and 100 ms) and fails on the page as it was (`/home/claude/lean/pt/scratch-u/old53/`: 412 ms and 447 ms); the locks: 600 sets unchanged, the page's and the teacher copy's; every table and 3,000 sets, with their help, compared with the page as it was: the same; 161,256 feedbacks (65,085 wrong, with the rule line) the same; the glossary, field by field, the same; a plant (every table built as the unit loads: the same tables, so only the time shows it) |

### After the Unit 7 review (29 Nov 2026): U10-1 to U10-3, and the second look's 38

`a7/reference/A7 Unit 7 Practice Page - Review Rulings.md`, "Unit 10 (published)". None changes a key, so the locks are unchanged;
the kit is Windmill afbd505 (vendored for Unit 7).

| ruling | the page | the proof |
|---|---|---|
| U10-1 | "+y = 3x + 2", "1y = 3x + 2" and "y + 0 = 3x + 2" are slope-intercept form: a shift of 0 is no shift (`engine.js`, `if (shift && shift.n !== 0n)`, as Unit 7's ruling 1) | Unit 7's `rulings7_check.js` readers; this page's checks pass |
| U10-2 | the slope working is one math span a step, "(200 − 800)/(4 − 1) = −600/3 = −200" as three, the "=" between them plain, so a phone's line wraps (`coach.js` `slopeEx`) | the kit's part W (`help_page.js`): 14,094 help lines on 26 set pages at 360 and 390 px, none wider than its box |
| U10-3 | a small graph 112 units across at most (an 8 by 8 graph was 164, and two across a 360 px phone drew its numbers at 11.4 px); a plane's point name past the plot's right edge costs its overhang, the two names try both orders, and a drawing still wider than 336 units is drawn again with its plot narrower by the difference, never so narrow that its numbers move to every second line (the words say how each axis counts, ruling 29): Q6 was 373.8 units at most, now 338.8 (5 of 20,000 sets; 12.9 px numbers at 360 px) | the kit's part Z (`figtext_page.js`) at 360, 390, 1280 and 1366 px over sets 1–40: the smallest axis number 12.7 px, the smallest label 14.4 px |
| 38 (the second look) | U10-2 held to the rest of the help: Q1's rate chain, "(−14 − (−7))/(4 − 2) = −7/2 = −3.5", and Q9(a)'s table working, "1,200 + 2(100) = 1,400", one math span a step, the "=" between them plain (`coach.js`, as `slopeEx`); and the other working lines of an expression and its value | R1's `exover.cjs`, every help line of sets 1–300 opened: 0 of 46,520 wider than its box at 360 px (119 before) and 0 at 390 (2 before); the kit's part W (afbd505) reads sets 1–300 at both |

## The checks (`python3 ../kit/check/run.py .` runs them, then the lock, the variety floor and the browser checks)

| | |
|---|---|
| `u10_check.js` | 3,000 sets read back from their printed words and drawn figures with its own reader and exact arithmetic (nothing of the engine's): the test's shape (titles and the tracker's points from `unit.py`; the marked constant holds each question's words to the paper's); every table, plane, slope triangle and small graph read back from its HTML and SVG (every line from its own m and b, every point and its name, every axis number and name inside the drawing — a story's y-axis name too, measured with the anchor its CSS gives it — none touching, a grid square 14 px or more); every key worked again and typed back in several forms; every named mistake typed, wrong and named; boxes left empty or holding words never a try; every worked line, Hint step, Why and reason read, every arithmetic claim in a sentence true; the unit's words (no "column", no "the number that multiplies x", no "step back"); no ×; ruling 43; the lines to graph to the kit's contract, their named wrong lines drawable and named, every point the help places on the grid, a story's Hint 2 reading the scales first; every help picture inside its edges, no two labels touching, every table value inside its cell; the glossary (fields, lengths, reading level, the Watch out rule, CARD FACTS, the cards' numbers their own, every card picture read back). Since the review it also types every key with its commas, a leading "+" and as a mixed number, a whole number before a proper fraction (never a product), the key in point-slope form and in parentheses, a slope slip in every equation part (its check at one of the question's own points), 50,001-character pastes in every box of 40 sets (each read in under 100 ms, the least of three tries), every Hint step's numbers by the boxes' path; judges every two of a line's key grid points inside its window with the kit's judge (44); reads every figure label as its ink against the axis numbers and a run on the x-axis numbered inside its triangle (45); pairs every point's name with its nearest dot (48); and counts Q1's rising tables (43) and Q3's rising dots and key slopes (47); and times the load (53): in a fresh Node, `require('./unit.js')` under 20 ms of CPU and that with one `generate()` under 100, the least of 5 fresh processes for each of sets 1, 4821 and 20000 (CPU time, which a busy machine does not stretch). Writes `dump.json` (1,500 sets) for `verify.py`. Last run (28 Nov 2026, in the kit's `run.py` on Windmill c87f948, 17:33): the load 13.7 ms of CPU, with one `generate()` 40.9 ms at most (53); 3,000 sets — 110,779 gaps between axis numbers 2 units or more (49), 88,631 pairs of key points right (44), 36,000 figure labels off the axis numbers (45; 51 runs on the x-axis), 12,000 names nearest their own dots (48), 205,940 keys typed back, 235,200 mistakes typed, 180,000 unreadable answers (5,120 of them pastes), 12,000 slope slips (11,612 checked at a point of the question's own; the rest are named mistakes), 3,814 whole numbers before a fraction, 251,549 worked lines, 234,948 Hint steps, 175,035 arithmetic claims in 1,960,063 texts, 9,000 planes, 12,000 small graphs, 15,000 tables, 6,000 lines to graph (27,791 named wrong lines), ruling 43 held on 67,458 questions, 11 glossary cards (22 claims proved): ALL CHECKS PASS. |
| `verify.py` | The sympy oracle over the rendered HTML of 1,500 sets: every key worked again its own way (a table's rate and its value at x = 0, the select-all's equations at x = 0, which of four graphs is a line through the origin, two points' slope, a story graph's slope and its meaning, a slope triangle scaled, the line to graph and its grid points, a story's table and segment, a money equation's meanings, a story table's slope and start, an equation's slope and what the key sentence says, a graph's, table's, two points' or story's equation); every worked line and Hint step; every paper wrong answer and wrong line; ruling 43 from the specs; the test's sections and points. Since the review it reads a rising Q6, Q9(b)'s window (a growing story's to the grid's edge, ruling 44; a charge's grid to 100 percent at most, 46) and Q10 written b first, and ruling 43's moments told in words from the specs. Last run (28 Nov 2026, in `run.py`): 1,500 sets, 27,000 keys worked again, 125,766 worked lines (57,587 claims) and 55,968 Hint steps read back, 79,855 paper wrong answers, 13,889 wrong lines to graph; ruling 43 from the specs (394 lines, 421 point pairs, 95 tables, 105 stories, 5 curves, 12 slope triangles), 0 hits; the test's 16 questions and 20 points matched: ALL SOUND. |
| `plant_check.py` | 103 planted errors, every one caught (28 Nov 2026, in `run.py` on Windmill c87f948; `review_check.js` on 300 sets is its fourth stage). The review's: every table built as the unit loads (53: the same tables, so only the load's time shows it), Q1's tables falling in two sets in three (43), a grid wider than −6…6 numbered on every line (49), Q1's rate a third in half the sets (50), the kiddie pool "holding" its water (52), a growing story's window with spare columns (44), a run on the x-axis numbered among the axis numbers (45), a kettle past boiling (46), Q3's rising dots without their lean (47), a point's name placed without its own side (48), a thousands comma refused by the equation reader and by the number boxes (ruling 1), a mixed number read as a product and only its whole part negative (3), a leading "+" not the number (16), Q11 with no subject (33), Q1's four options all one answer (22), a fraction's bottom without its comma (12), a slash fraction spoken "slash" (4). Before them: a wrong key in every question; judging (a rounded slope accepted, a named mistake marked right, an empty box a try, a wrong last box accepted, the form verdict lost, 'n' read as yes, 5/3x read as 5/(3x)); the lines to graph (a key point off the line, the key among its wrong lines, a wrong line that cannot be drawn, Q8's move off the grid, a story's Hint 3 ending at the wrong point, a story's Hint 2 not reading the scales first); the figures (a line a unit high, an axis numbered a step off, the triangle's rise numbered wrong, a point half a square off, the grid too small, Q3's dots a unit high, Q3's words leaving a dot out, a story's y-axis name off the card, the figures' dots in the kit's class `pt`); ruling 43 (the lessons' lines, Q4's points, Q7's triangle, the card's triangle, the cards' lines asked); the help (a Hint stating its answer, a division by multiplying, a check line's slope off, ×, a reason dropped, Hint 3 without its check, "1 units", Hint 2 repeating Hint 1, "column", "the number that multiplies x"); the help's pictures (the label placer off, Q3's captions on one line, a table's names column fixed at 58 units, the slope-triangle pair at a fixed scale, a label at its box's left edge, a label's box from 0.58 em a letter); the glossary (a definition over 15 words, an example's arithmetic false, a Watch out of three items, without "not", over 25 words, not saying what to do, with a vague "it", with a colon, with a lone "that", a wrong result that is not the mistake it names, a false claim, a picture of another line, a table of other pairs, triangles other than the words, a lesson's line as an example). |
| `mc_check.js` | 3,000 sets: three wrong answers for every typed part, in the key's shape, never the key, each a named mistake or (counted) a value one away; every graph part's three wrong lines different from the key and from one another, drawable on its grid. It reads a comma inside a fraction (−1/1,300). Last run (28 Nov 2026, in `run.py`): 36,000 typed parts, 104,100 wrong answers a named mistake and 3,900 a value one away; 6,000 lines to graph, 17,797 of their wrong lines the unit's named mistakes and 203 the kit's: ALL SOUND. |
| `review_check.js` | The review's rulings over 20,000 sets (the lead's proofs), from what each set prints — stems, figures, options, the parts' lines, Hints 1–3 and the walkthrough, the all-multiple-choice paper's options — with its own reader and exact arithmetic, never the engine's tags: every choice part's options judged true or false from the printed numbers, exactly one true and it the key (2); every fraction said "over" (4); no minus sign in Q12 (6); Q6(b) and Q10(a)'s keys (7); Q7's shapes (8); no hyphen for minus (10); Q3's wrong graphs (11); commas and no numeral first (12); Q1's rates by sign and size (13); Q8's three grid points (15); Q10's numbers printed (17); Q9(b)'s corners (21); Q1's two-and-two (22); every plane's "counts by" against its numbers (29); the key's length (30); R3's ten lines never asked (31); subjects (33); Q12's units (35). Since the second blind pass also: Q1 rising (43); every two of a line's key grid points right (44); every plane's labels off its axis numbers (45); every story's numbers possible (46); Q3's rising dots and key slopes (47); every name nearest its own dot (48). The shares across sets only from 2,000 sets up. Last run (28 Nov 2026, in `run.py` on Windmill c87f948): 10,410,062 texts, 4,361,918 spoken labels, 650,184 fractions, 15,211,408 sentences, 140,000 choice parts judged; Q6(b) added 35.0% / lost 65.0%; Q10(a) the slope 49.7%; Q7 16 shapes, the most 8.1%; Q3's most common wrong graph 6.5%; Q1 rising 50.0%, proportional 23.6%, every rate class within 3.4 points, its kinds rising whole 58.4% / thirds 23.3% / quarters 18.3% and falling whole 49.6% / halves 14.8% / thirds 20.4% / quarters 15.2%; Q9(b) at a corner 0.0%; a key the one longest or shortest at most 25.5%; 620,000 lines held to R3's ten; 143,189 subjects read; 593,352 pairs of key points right; 288,701 story numbers possible; Q3's constant-rate dots rising 75.1%, the key the one straight rising graph 6.0%, its most common slope 23.3%, dot keys on y = x 33.8%; 240,000 figure labels and 80,000 names read; 391,887 gaps between a line graph's axis numbers: ALL THE RULINGS HOLD. On the page as it was: 692,327 problems (20,000 sets); on the page built at 10:02, 4,635 (2,000 sets). |
| `show_set.js` | not a check: `node show_set.js 4821` prints one set with all its help. |

**After a lesson or the paper changes**, from `a7/practice/u10/`: `python3 shown10.py --emit`; compare `unit.py`'s practice paper
with `node show_set.js 4821` question by question and bring `engine.js`, `coach.js` and the marked constant in `u10_check.js` up to
date (`node u10_check.js 300 50` says which words no longer match); `cd teacher && python3 gen_test.py && cd ..`; if the page is
unpublished, delete `sets.lock.json` and `teacher/sets.lock.json`, else bump `contentVersion` in `unit.js`; then
`python3 ../kit/check/run.py .` and `python3 ../kit/check/run.py teacher`.

## Choices made in this build (the plan left them open)

- **Q1** is one part with two boxes and one point (the lead's ruling); the second box has its own keypad kind `yn`, whose two keys
  Yes and No set the box (`set: true`, the lead's ruling after the kit's keypad check showed that inserting "yes" at the caret makes
  "yesno"), and reads yes, y, no, n in any case; its placeholder is "yes/no" (the first, "yes or no", was cut off at 390 px). Q9(a)
  keeps its four labels ("0 hours: ▢"); the kit wraps boxes that do not fit one line as even columns (the lead's ruling). About one set in four
  is proportional (24% over 3,000 sets).
- **Q8's window** is −6…6 unless −6…6 holds fewer than three of the line's grid points (then −7…7 or −8…8, never larger), and only
  lines whose first move to the right from (0, b) lands on the grid are drawn (the lesson's method; about one line in eight was
  dropped: its help would have said "move to (3, 9)" on a −6…6 grid).
- **Q9(b)'s domain** ends where the amount reaches 0 (a falling story) or at the grid's right edge (a rising one); both ends are grid
  intersections, and the y-axis is numbered every line or every second line.
- **Q8's words**: the paper's "Graph y = −(3/4)x + 2 on the grid." is split in two — the stem states the line ("A line has the
  equation y = (1/4)x + 1.") and the part's line gives the instruction ("Graph the line on the grid."), as Q9(b)'s does. With the
  instruction in the stem, the screen and the worksheet printed it twice (the kit adds "Graph the line on the grid." to a graph
  part with no line), and the all-multiple-choice paper would have said "Graph …" over four graphs to choose from, which Croix ruled
  out on 14 Nov 2026 ("Which graph shows the line?" is that paper's line). The lead may prefer the paper's exact sentence; then
  `view.line` must give the part a line of its own that does not repeat it.
- **Q12** is the paper's question on other equations in stories that are not money, positive and negative slopes, whole and decimal
  (the lead's ruling); the formula F = 1.8C + 32 is never asked.
- **The glossary** follows the unit's letters (y = px) and gives every card a Watch out (the contract makes it "expected wherever
  there is a common mistake"; every term here has one). The slope-intercept form's definition starts "the form y = mx + b, …": the
  card capitalizes a definition's first letter, which would print "Y = mx + b".
- **The help pictures** keep the paper's look but are placed by one label placer, and the slope-triangle pair is drawn at a scale
  that fits (the larger triangle twice the small one): before this build a run of 4 or more put the larger triangle off the picture
  (Q7's Hint 1, and the card), Q3's captions ran together, and a point's name could cover a side's name.
- **Worked solutions of Q14–Q16** show the product before the move ("Multiply: 15(3) = 45", then 54 = 45 + b, then "Subtract 45
  from both sides"), so the number taken away is on the page.
- **With the review's rulings** (28 Nov 2026), where a ruling left the way open:
  - **Q6's windows are 5 to 11 squares tall**, never 12: ruling 36's larger numbers need a square of 19 units, and a story's plane
    225 units tall with 12 squares would number every second line while its description and its help said "the y-axis counts by
    2" (ruling 29). `review_check.js` holds every plane's words to its numbers.
  - **Ruling 40's words begin "The point (3, 0) is on the line, …"**: the lead's "(3, 0) is on the line, …" would start a sentence
    with a numeral (ruling 12).
  - **Commas inside points and fractions**: "(2, 1,200)", "−1/1,300", as ruling 12 reads "every number from 1,000 up"; the readers
    and `mc_check.js` read them.
  - **A subject is a thing, not a story**: a hose filling a fish tank is a hose and a tank, a cyclist is a bike as a bike rental
    is, a pot of water on a stove is the kettle's subject; `review_check.js` reads subjects from the stems' words with its own list.
  - **Q3's wrong dots** keep off the lines a lesson draws and the lines through its marked points (the paper's y = 2x + 2 among
    them), as ruling 31 asks; held to every line a lesson tells, the dots with a constant rate came down to a few.
  - **Q10's two parts are one family, `mean`**, each part's number its `which` (m or b): ruling 7 put the parts in the order the
    equation writes them, and two families in either order made two kinds of one question for the teacher's approvals (the kit's
    `famKey` read "meanM/meanB" or "meanB/meanM"); its keys are as they were.
  - **Q1's sign and rate kind are drawn in slots of their own** (`q1sign`, `q1den`), once a set, so a retry keeps them (the
    review's rulings 43 and 50); its x's are drawn from every row that fits, so nothing is retried for size. A rate of 8 or more
    may make a table reach ±80 (ruling 50's mix keeps whole rates at half the sets, and held to ±60 a rate of 10 or 11 fits only
    the x's 1, 2, 3, 4 — 41% of sets had that row). The other stories that start full (a bucket, a cooler, a jug) keep "holds"
    (ruling 52 is about a growing amount, whose "holds" reads as a limit). Rising
    tables' whole rates are 10, 11 and 12 and they have no halves, because y = mx for the smaller ones is a lesson's line (PLAN.md's
    ruling 43); falling ones are −1, −6 and −8 to −12, halves, thirds and quarters. Ruling 13 holds by sign and size.
  - **The locks**: the page has never been published (`a7/practice/u10/` is not in git), so `sets.lock.json` and
    `teacher/sets.lock.json` were deleted and written again by the kit at `contentVersion` 1, not bumped.

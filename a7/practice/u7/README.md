# A7 Unit 7 practice test (student page)

Built 28 Nov 2026 and reworked after the Unit 7 review on 29 Nov (its rulings 1–31, below) on the practice-test kit (`../kit/README.md`,
vendored at Windmill afbd505: K1, the box rows, K2–K6 of the review, part Y's pager step, and K7–K8 of the second look), which holds everything common to
every unit's page: sets, the two modes, one question at a time, the coach card, the help ladder, Try a similar one, scoring,
saved progress, Print, the calculators, scratch paper, and the checks that run in a real browser. It is modeled on Unit 10's page
(`../u10/`, finished and reviewed on 28 Nov), and every Unit 10 review ruling that is not about Unit 10's own stories is built in
from the start and proved (the table under "The review's rulings"); the Unit 7 review's own rulings have their table after it.

- **Not published from the build session.** `python3 ../kit/check/run.py .` writes `unit-7-practice-test.html` (the claude.ai
  artifact body) and `A7 Unit 7 Practice Test.html` (the same page as one file, for the class website or Google Sites).
- **The teacher copy** (`teacher/`) is the student page plus the kit's teacher bar. A random set of this page is the Unit 7 test
  (Tests A and B, make-ups, the all-multiple-choice make-up, the online test). Never on Google Sites.
- `node show_set.js 4821` prints one set with all its help, for reading it as a student does.
- **"slope" and "y-intercept" are on no page of Unit 7** (the unit's standing decision). The words for a line's steepness are
  the unit's: the constant of proportionality, the unit rate, "y for each 1 of x". `u7_check.js` fails any text, label, option,
  verdict or help line that says either word, and the line to graph's judge gives every kind of miss its own words, so the kit's
  fallback lines (which say "slope") are never shown.

## What it is

One page, **15 questions, 20 points**, six sections in the order and weights of the practice paper (`a7/build/u7/unit.py`, the
test's blueprint; titles and the tracker's points read from it by `u7_check.js`): Graphing Proportional Relationships
(MA.7.AR.4.3) 4 · The Constant of Proportionality (4.2) 4 · Is It Proportional? (4.1) 3 · Linear, and Also Proportional?
(MA.8.AR.3.1) 1 · Equations of Proportional Relationships (MA.7.AR.4.4) 5 · Comparing Proportional Relationships (4.5) 3. New
numbers every set (`#set-4821` opens set 4821). Every stem is the paper's question in its words (`u7_check.js` holds each one to
`unit.py`'s phrases). Every relationship is drawn as its constant first, then shown as a table, a graph, a story or an equation;
`coach.js` works every key again from what is shown, and `u7_check.js` and `verify.py` a third and a fourth way.

| Q | pts | family | what changes from set to set | the named mistakes |
|---|---|---|---|---|
| 1 | 2 | `costTab`, `graphCost` (`lgraph`) | "Deli turkey costs the same amount per pound, and 5 pounds cost $16.00." — 12 goods by the foot, the pound or the hour (twine, speaker cable, chain; deli turkey, trail mix, coffee beans, cheese; paddleboard, rowboat, bike and moving-truck rentals, guitar lessons), the price drawn first and evenly (no price in more than 12.5% of 20,000 sets, ruling 50's way), the given amount never 1. (a) the table, 0 and three amounts, three boxes, one point; (b) the line on a story grid from (0, 0), its domain the whole window (ruling 44), 1 to 3 spare lines above the line's end (ruling 21), axes counting by the window's steps, numbers on every second line where the grid is tall or wide | (a) the amount divided by the cost; the given cost taken as the cost of 1; the change in amount added; the cost of 1 written for 0. (b) the given cost taken as the cost of 1; a square up counted as $1.00; a square across as 1; a start at the cost of 1; every second line read as one square; the axes swapped |
| 2 | 1 | `graph4` | "The equation r = 0.55h gives the rain r, in centimeters, that falls in h hours. Which graph shows the relationship?" — 10 stories, four small graphs A–D on one set of axes, the y-axis counting by 0.2 to 5 (never 1): the key; the axes swapped; the scale ignored (in squares it looks like the equation and the key does not: the paper's point); the constant read as a start. The key's place even | each graph's own reason |
| 3 | 1 | `lines4` | "Four beetles each move at a constant speed. … Which line shows the beetle that travels 25 centimeters every 9 seconds?" — remote-control boats, wind-up toys, beetles, drones, skaters, go-karts, cyclists, ants (in millimeters); four lines through the origin on one grid, lettered A–D where each leaves the grid: the key; a every 1; the ratio turned over; a − b each unit; every one a speed its thing can go (the fastest, a every second, at most 12 to 50 of its units, ruling 46); 35 pairs a every b, windows 5 to 12 squares | each line's reason |
| 4 | 1 | `constTab` | a story table of four pairs, unequal steps, no pair for x = 1 (it would print the answer), the unit after the box ("beats per minute"); 8 stories, a heart's rate 56–96 | x ÷ y; the first pair's y; a difference |
| 5 | 2 | `constGraph`, `constMean` | the cost of peanuts, grass seed, potting soil, bananas, copper wire, string lights, gravel or felt by weight or length; **both axes scaled** (never by 1), two bare marked points on numbered lines. (a) the constant, "dollars per pound" after the box; (b) the paper's four meanings, shuffled — the cost before any is weighed, the cost of each unit (the key), the amount each dollar buys, the cost read at a marked point — one true (ruling 2) | (a) squares counted; the ratio turned over; a marked point's cost. (b) each option's reason |
| 6 | 1 | `constNeg` | "A table is shown. y is proportional to x." four pairs, x on both sides of 0, the constant negative, whole or a fraction (decision 5) | the sign lost; x ÷ y; the first pair's y |
| 7 | 1 | `selAll` | select all: two tables (A, B), two small graphs on one set of axes (C, D), two descriptions that name their two quantities (E, F); two or three right, the stem never says how many. Wrong: a table with a constant difference, or one pair off; a line that misses the origin, or a curve through it; a description with a start added. A proportional table and a constant-difference one go up evenly alike (ruling 13) | each wrong pick named by its own test; a right pick missed told so |
| 8 | 2 | `rowOffA`, `rowOffB` | the cost of muffins, postcards, cashews, paint, mulch, cheese, pretzels or chain: four pairs, one off. (a) the paper's four reasons ("No. Cost ÷ pounds is not the same for every pair."; "Yes. The cost goes up as …"; "Yes, because a ÷ b = c and d ÷ e = c." — one row tested; "No. The table does not start at 0."); (b) the cost that should change, a number, or "none" | (b) the odd pair's ratio taken as the constant; the table's cost kept; "none" (judged proportional) |
| 9 | 1 | `linProp` | two parallel lines on one grid, one through the origin, each with a marked point at the same x; which letter is proportional varies (A in 50.1% of 20,000 sets); the paper's four options shuffled | each option's reason |
| 10 | 1 | `eqTab` | the cost or amount of smoothies, paint, books, a bus, a shower, a museum, bread: four pairs → y = px in the story's letters | x ÷ y; the constant added; the first pair's y |
| 11 | 1 | `eqGraph` | a line from the origin through two marked points; the constant a fraction or a decimal (both right; a key that ends past two places is printed as its fraction) | x ÷ y; the constant added; a point's y; a point's x |
| 12 | 2 | `eqStory`, `eqSolve` | "… is paid the same amount for each hour …" (a sitter, a mower, bottling, a car, snow, ink): (a) the equation in the story's letters; (b) "the other way round", solved for x — from the student's own (a) (ruling 19) | (a) x ÷ y; the constant added; the total as the constant. (b) multiplied instead of dividing; subtracted; added |
| 13 | 1 | `tabEq` | "The equation f = 1.35h gives the fuel f …" (inches to centimeters, ounces to grams, a hike, paint, rain, feed, fuel): two y's from two x's and the last x found backward; three boxes, one point | multiplied for the last pair too; divided for the first two; added |
| 14 | 2 | `twoK`, `farther` | two speedboats, planes, trucks, helicopters, jets or race cars: A's table, B's graph (y-axis scaled); (a) two boxes ("Plane A: ▢ mph   Plane B: ▢ mph", the line asking in miles per hour), one point; (b) how many more miles the faster one goes in t hours, from the student's own (a) | (a) the boxes swapped; hours ÷ miles; a 3-hour point read as the constant; squares counted. (b) the difference for 1 hour; one distance only; the two added |
| 15 | 1 | `pastGrid` | a hot tub, a drone, bamboo, rain, a conveyor belt, a printer: a line through two marked points (bare dots on numbered lines), and the question asks past the grid's edge; each story's own rate, amount and time (a tub 2–12 gallons a minute and 80 gallons at most, a drone at most 400 feet, rain at most 12 millimeters an hour for at most 24 hours; ruling 46) | multiplied by the constant; stopped at the grid's edge; divided and stopped |

**The equations (Q10–Q12)** are read by Unit 10's equation reader cut down to proportional forms: c = 8.5n; y = (2/5)x, 0.4x,
2x/5; h = 0.05e, e/20, (1/20)e; the whole equation or the right side. Right is y = px in the question's letters; the right
relationship in other letters (y = 2.6x for c and n) is *Almost* with its words; a line with a start added is wrong with its
words ("Your equation has 3 added. A proportional relationship has nothing added at the start"); the constant alone, the letters
swapped and a rounded constant each have their own words. A thousands comma, "$" and the unit words are dropped before reading
(rulings 1 and 25); a whole number, a space and a proper fraction is a mixed number (2 1/2x is (5/2)x; after a minus, its
negative; ruling 3); a leading "+" is the number (ruling 16). No ×: multiplication is a dot or parentheses everywhere.

**The figures** (`fig.js`): every line drawn from its own constant and clipped to the window; lettered lines (A–D, each letter
where its line leaves the grid); marked points as bare dots on numbered grid lines (Q5, Q14, Q15: read off the grid) or with
their coordinates on their own side (ruling 48); story axes named and counting by their own steps, numbered on every line where
the widest number fits with 4 units to spare, else every second or fifth (ruling 49), and said so in the figure's words for a
screen reader (ruling 29); four small graphs two by two, never four across (one a row on a phone); Q7's two tables and two graphs; Q14's table beside its graph. A figure's
dot has the class `fdot`, never the kit's `pt`. The `<svg>` carries its window and scale, so the checks read every line, point,
number and name back onto the question.

## The line to graph (Q1(b), the kit's `lgraph`)

Written to the contract: `{kind: 'lgraph', grid: {x, y, xs, ys, xn, yn, xname, yname}, line: {m, b}, domain}` with exact
strings, b always 0. `judge.lgraph` (`coach.js` `lgLine`) matches the drawn line against the named wrong lines first ("That is
what you get if you …"), else gives the unit's words for `points`, `start` ("Your line does not pass through the origin …"),
`slope` (the line through the origin but not the given pair: said without the word) and `domain`; two points on the y-axis are
"on one up-and-down line" (ruling 14). The help's ladder is ruling 42's: Hint 1 marks only the origin on the question's own grid;
Hint 2 adds the given pair and the move to it; Hint 3 draws the line, its check point a grid point that is not one of (a)'s
x-values (ruling 32). `choices` gives three named wrong lines `{m, b}`, each a square or more from the key and drawable on the
grid, never with a `domain` (ruling 20).

## The help (`help.js`, the kit's help standard)

Hint 1 (at most three sentences of 25 words, and a picture of the question's givens, never its answer), Hint 2 (the first move
and its **Why:**), Hint 3 (one move a line, ending in a check), the walkthrough (one question a step, options shuffled by the kit,
every wrong option's reason, every step's hint the hint for its own one operation, never a step with a 0 in it) and every named
mistake as "That is what you get if you … .". The unit's words (Unit 7 Review Rulings, "Holds for every section"): "y ÷ x, the
same for every pair", "read the scales first", "nothing is added at the start", "isolate" and "solve for", money with two
decimals. Every term in Hint 1 is tappable.

### The glossary: a card for every term

Seven cards: proportional relationship, constant of proportionality, unit rate, origin, linear relationship, equation of a
proportional relationship, isolate (`say` for four of them). Each has `def` (15 words or fewer), `more` (grade 6.5 or below),
`ex` with a picture where it helps, `watch`, `see`, and `sym` where there is a rule. The constant is written p (y = px), as the
unit writes it; the card says "Some books write k." **Every example's numbers are the card's own** (`engine.js` `GLOSS_EX`:
y = 2.6x, $2.70 per pound, y = 7x + 2), no lesson's, the review's or the paper's, and the page never asks one; `u7_check.js`
proves each card's claims with its own arithmetic (CARD FACTS: 11 facts) and reads its pictures back. Every Watch out follows the
lead's rule of 27 Nov 2026 (what to do; the right result next to the wrong one, joined by "not"; two items at most; no colon; 25
words an item):

| term | Watch out |
|---|---|
| proportional relationship | (1) Divide y by x in every row, not only the first two. In (1, 2.6), (2, 5.2) and (3, 8), 8 ÷ 3 is not 2.6. (2) Check y when x is 0. In y = 7x + 2, y is 2, not 0, so the relationship is not proportional. |
| constant of proportionality | Divide y by x, not x by y. For the pair (2, 5.2), the constant is 5.2 ÷ 2 = 2.6, not 2 ÷ 5.2. |
| unit rate | Divide the cost by the pounds, not the pounds by the cost. $5.40 for 2 pounds is 5.40 ÷ 2 = 2.70 dollars per pound, not 2 ÷ 5.40. |
| origin | Follow a line to the y-axis, not only to its marked points. y = 7x + 2 meets the y-axis at (0, 2), not at (0, 0). |
| linear relationship | Check y when x is 0 before you call a linear relationship proportional. In y = 7x + 2, y is 2, not 0. |
| equation of a proportional relationship | Multiply by the constant, not add the constant. At $2.70 per pound, c = 2.7w, not c = w + 2.7. |
| isolate | Divide both sides by the constant, not multiply. From c = 2.7w, w = c ÷ 2.7, not w = 2.7c. |

## Ruling 43 (Unit 7's numbers stay off the page)

The page never asks a line, two points, a table, a story or a curve that a lesson, the Review or the practice paper shows.
`shown7.py` (on Unit 10's `shown10.py`) reads them out of the specs themselves (`a7/build/u7/l01–l07.py` and `unit.py`), moments
and rates told in words included ("4 yards cost $10.00", "$240 for 12 hours"): 166 lines, 146 point pairs, 81 tables, 76 stories,
1 curve, and what the planes draw (58 lines, 101 marked point pairs). `python3 shown7.py --emit` writes `shown.js`, which the
engine steers by; `u7_check.js` holds every set to it from the printed words, and `verify.py` reads the specs again on its own
(0 hits over 1,000 sets). Every linear table the specs show lies on a line the specs show (72 of 81 tables; the other 9 are not
linear), so the engine's table guard is a second guard: the line guard already keeps those tables off, and the plants prove the
line, story and point guards. Re-run `--emit` whenever a lesson changes.

## Variety

Every part has at least 100 versions over set numbers 1–20,000 (`../kit/check/variety.js`, inside `run.py`); the fewest are Q3
(277), Q9 (342), Q1(a) (380), Q5(a) (481) and Q5(b) (600), every other part more. Beyond the floor,
the lead's rule — no story, key position or constant of a question in more than about a quarter of sets where the family has
more — is held by `review_check.js` at 30% over 20,000 sets: the commonest is 25.7% (Q8(a)'s key in the fourth place). Stories
and constants are drawn once a set and kept through a few retries (`sticky` in `engine.js`), so a story whose numbers fit less
often is not crowded out; Q1's price is drawn before its story.

## The review's rulings (Unit 10's page, 28 Nov 2026)

`a7/reference/A7 Unit 10 Practice Page - Review Rulings.md`, rulings 1–53. Each one that is not about Unit 10's own stories is
built in; "proved" means a check that reads it from what each set prints passes over 20,000 sets (`review_check.js`) or 3,000
(`u7_check.js`), and a planted error that breaks it is caught (`plant_check.py`). 19, 26, 27, 51 and the kit halves of 20, 32 and
49 are the kit's (Windmill c87f948).

| ruling | the page | the proof |
|---|---|---|
| 1 | every reader drops a thousands comma (1,200; 3,760 in a step) | `review_check` types every key of 1,000 or more with its comma (389,708 keys typed with a comma, a + or as a mixed number); `u7_check` every step; a plant |
| 2 | exactly one true option in every choice part, the key; Q7's key exactly its true options | `review_check` judges every option from the printed numbers (120,000 choice parts); `u7_check` too; plants for Q3, Q5(b), Q7, Q8(a), Q9 |
| 3 | a mixed number is a mixed number, in a box and in an equation (2 1/2x) | `review_check` and `u7_check` type every fraction key as a mixed number; two plants |
| 4 | every fraction spoken "… over …" | `review_check`: 185,298 fractions in 3,898,172 spoken labels; a plant |
| 5 | a typed equation that misses is checked at one of the question's pairs; never "gives 9, not 9" | `review_check`: 352,796 mistyped equations and their words; `u7_check` reads each check line's arithmetic; a plant. (Every wrong line through the origin misses every given pair off it, so Unit 10's case cannot arise; the words are proved true) |
| 6 | no option holds a minus sign unless its key does | `review_check` |
| 7 | the choice parts' keys vary in place, not in name only | `review_check`'s shares: no key place over 25.7% |
| 8, 11, 47 | Unit 10's slope triangles and Q3 dots | not on this page; the lead's variety rule covers Q2's and Q7's graphs |
| 9 | every point the line to graph's help names is a grid point of its grid | `review_check`: 159,127 points |
| 10 | no hyphen for minus in any spoken label or figure description | `review_check`; `u7_check`; a plant |
| 12 | commas in every number of 1,000 or more (axis numbers too); no sentence starts with a numeral | `review_check`: 403,965 numbers and 14,301,759 sentences; a plant |
| 13 | Q7: a proportional table and a constant-difference table both go up evenly | `review_check`: 28,678 tables going up evenly |
| 14 | feedback says what was typed: "added", "alone", "swapped", "rounded", "an up-and-down line" | `review_check`, `u7_check`; plants |
| 15 | Q1(b): three or more of the line's grid points in its window | `review_check` |
| 16 | a leading "+" is the number, with no words under it | `review_check`; a plant |
| 17 | no help line names a number the page does not print; every bare dot on numbered lines | `review_check`: 239,626 Hint 1 numbers, 140,000 bare dots; `u7_check`; a plant |
| 18 | point-slope form | not on this page: every line is y = px |
| 20 (the unit's half) | Q1(b)'s wrong lines carry no `domain` | `u7_check` |
| 21 | Q1(b): 1–3 spare grid lines above the line's end | `review_check`, `u7_check`; a plant |
| 22 | Unit 10's yes/no options | not on this page; the all-multiple-choice paper's options are `mc_check.js`'s |
| 23 | every reader caps a paste at 60 characters before any pattern | `u7_check` pastes 50,001 characters into every box of 20 sets: none over 100 ms, none read |
| 24 | a walkthrough step reads its number as the boxes do ("(3.2)", "+3.2", "3,760", "3.2 units") | `u7_check`; a plant |
| 25 | "$" and the unit words dropped in every box | `u7_check` types every key with them; a plant |
| 28 | a step asks one operation, and its hint is that operation's hint, signs first | `u7_check` |
| 29 | how an axis counts: a square's value and the numbers' step, both, where they differ | `review_check`: 260,000 axes; `u7_check`; a plant |
| 30 | the key the one longest or shortest option in at most 30% of sets (the paper's typed parts too: a third wrong answer of the key's length where needed) | `review_check`: at most 16.1% (Q8(a)) |
| 31 | `shown7.py` reads moments told in words and the planes' marked points | `review_check`: 378,210 lines held; `verify.py` reads the specs itself; plants |
| 32 (the unit's half) | Q1(b)'s Hint 3 never checks at one of (a)'s x-values | `review_check`, `u7_check` (3,000 check points) |
| 33 | no two questions share a subject | `review_check` reads 258,838 subjects from the stems' words; a plant |
| 34 | "subtracted" when it is | `u7_check` (with 14) |
| 35 | every Q5(b) option keeps its thing's name | `review_check` |
| 36 | axis numbers 15 units, labels 17, the plot 255 units (a story's 225, Q14's 190); on a phone the small graphs one a row | measured in Chromium at 390 px (R3's `fontsize.cjs`, sets 4821, 88, 2, 82, 23, 13, 14, 107, 193, 500): the planes' numbers 15.4–16.8 px and labels 17.4–19.1 px; the small graphs' (Q2, Q7) numbers 14.8–15.4 px and labels 17.5–18.2 px (two by two they were 9.4 and 11.2 px) |
| 37 | no step with a 0 in it | `u7_check` |
| 38 | no "=" between two equal writings | `u7_check` |
| 39 | every count names its noun ("the cost of 0 hours is $0.00", "1 pound") | `u7_check` reads every text for a plural after 1 and for a count with no noun ("the cost of 3 is") |
| 40, 41 | Unit 10's x-intercept words; the y-intercept card | not on this page; every card's Watch out is held to the lead's rule (above) |
| 42 | Hint 1 marks only the origin, Hint 2 adds the given pair, Hint 3 draws the line | `u7_check`; a plant |
| 43 (the review's) | Unit 10's Q1 signs; here, each question's story and constant drawn once a set and kept through retries | `review_check`'s shares |
| 44 | Q1(b)'s domain the whole window; any two of the key's grid points right | `review_check`: 515,814 pairs judged right by the kit's judge; a plant |
| 45 | no figure label on an axis number | `review_check`: 180,381 labels |
| 46 | every story's numbers possible: a heart 56–96 beats a minute; Q14's vehicles; each of Q3's four lines a speed its thing can go; Q15's rate, amount and time; no negative amounts | `review_check` holds each to what its thing can do (wider than the engine's ranges); three plants |
| 48 | each point's name nearest its own dot | `review_check`: 60,381 names |
| 49 | no two axis numbers closer than 4 units (the page's planes and the line to graph's grid) | `review_check`: 1,647,499 gaps; two plants |
| 50 | Q1's price drawn evenly | `review_check`: the commonest price in 12.5% of sets (limit 15%) |
| 52 | Unit 10's kiddie pool | the words hold: "A fish tank has 8 gallons of water in it" |
| 53 | no table built as the unit loads: each the first time a set needs it | `u7_check`: `require('./unit.js')` 13.4 ms and one `generate()` 58.0 ms of CPU, the least of three fresh processes (limits 20 and 100); a plant (every table built at load: 45.7 ms, caught); `build_exam.py`'s start-up gate |

## The Unit 7 review's rulings (29 Nov 2026)

`a7/reference/A7 Unit 7 Practice Page - Review Rulings.md`, rulings 1–31. Every key was right; the work was three rare-input
reader faults, how much a student could learn without doing the math, and words that did not match their story or picture.
`rulings7_check.js` proves each as a number over set numbers 1–20,000 (the readers over 1–300); the reviewers' own scripts were run
again on the new page (R2's `a11y7.py`, R3's `scan.js`, `shape.py`, `game.py` and `r43tab.py`, R4's `focus7.js`), copied into the
builder's scratch folder. The figures below are the last run's.

| ruling | the page | the proof |
|---|---|---|
| 1 | "+y = kx", "1y = kx" and "y + 0 = kx" are y = kx (a zero shift), right in every equation part; "y − 2 = kx − 2" stays Almost | 3,600 typed right, 1,200 Almost, 0 wrong (300 sets) |
| 2 | "a = kx" (another letter) is Almost with its words; Q13's "a = …" in its own box is right | 1,200 Almost; 300 right |
| 3 | every money key under $1 typed in cents ("65 cents", "65¢") is right | 156 typed, 0 wrong |
| 4 | Q14(a): B's speed drawn from each vehicle's own range, then A's gap from those that keep A in range, for the side the set drew (no retry leans either) | per vehicle 8–14 B speeds, the commonest 7.7–14.7%; A the faster in 48.4–51.0% |
| 5 | Q8 is proportional in about 45% of sets since ruling 51 (it was 29%): (a)'s key "Yes. …", (b)'s "none"; option D "No, because the table does not start at 0." | Yes in 44.9%, "none" in exactly those 8,983 sets |
| 6 | Q5(b): dollars across in about a third, the key what one dollar buys; the window ends one to three squares past the second point | "The cost of each …" 66.5%, "… one dollar buys" 33.5% |
| 7 | Q9: a wrong option gives the key's reason with the other letter; the line through the origin A or B about evenly; Hint 2 a first move | A proportional in 50.1%; the reason in a wrong option in 20,000 of 20,000; R3's `game.py`: no wording only the key has |
| 8 | wrong lines drawn so the key holds no place by steepness; Q1(b) on the paper: a wrong line leaves by the right edge near the top too | the commonest place: Q1(b) 34.9%, Q2 37.8% (37.3% of the lines through the origin), Q3 33.5%; the key the only right-edge line near the top in 0 sets |
| 9 | Q1(b) by the top in about half the sets, 1–3 spare lines or columns evenly, its shapes spread | by the top 50.4%; spare 32.9/33.5/33.6%; 76 shapes, the commonest 5.1%; the blind strategies 12.5–24.7%; 1,014 versions |
| 10 | every part counted by what its answer is worked from | each part 100 versions or more (the fewest: Q6 107, Q4 124, Q10 130); Q1 33 prices; Q5's commonest constant 8.5%, never Q1's price; Q3 75 rates, its commonest b 18.3%; Q15 40 constants; Q6's commonest x's 8.0%; Q7's commonest curve 6.0% |
| 11 | `shown7.py` emits the line through the agreeing rows of every shown table and every rate told in words; the table guard refuses two shared pairs | 0 tables over 20,000 sets; R3's `r43tab.py` finds nothing |
| 12 | every help, walkthrough and wrong-pick line in the story's own quantities and nouns; every count names its noun | 0 "$" where the story is not money, 0 counts without their noun over 20,000 sets; two plants |
| 13 | a help picture numbers each axis as the question's grid does, draws its marked points, keeps both step labels, puts each name by its dot | 18,000 pictures, 30,000 dots, 12,000 steps, 17,427 names over 3,000 sets; three plants |
| 14 | Q12(b): a constant not whole ends at h = e ÷ 15.50, the key "h = e ÷ 15.50, or h = (2/31)e" (money two places: ruling 40); a whole one keeps h = (1/60)m | 9,505 sets not whole, 10,495 whole |
| 15 | every drawn line described the same way: through (0, 0), and where it leaves the grid (exact on numbered lines, else "about") | `u7_check` reads every line's words back; R2's `a11y7.py` (below) |
| 16 | Q2's and Q7's group labels built with `countWords` for each axis | `review_check` holds every `role=group` label to ruling 29 |
| 17 | Q2's four graphs two by two above 520 px (never four across), one a row below; axis numbers 12 px or more, labels 14 px | the lead's `figtext.js` and the kit's part Z (below) |
| 18 | every "a ÷ b = c" its own math, joined by commas, so the line wraps | the kit's part W at 360 and 390; 600,000 spans, each one division at most |
| 19–24 | "times" a dot; "/unit" read as "per unit"; Q8(b)'s unread words name none; "write none" on paper; "n5.15" Almost; the right relationship solved for the other letter told so | 746, 600, 300, 746 and 900 typed, 0 wrong |
| 25 | Q7: the graph that is not proportional a straight line that misses the origin in more than half; every kind of table carries decimals alike | a straight line in 60.4%; decimals 75.0–77.8% |
| 26 | no Hint 2 repeats Hint 1 | 400,000 Hint 2s |
| 27 | Q3's help names only points on its grid | 230,265 points |
| 28 | Q11 marks two points on its line, neither the origin, on grid points | 20,000 of 20,000 |
| 29 | Q14(a): "Plane A: ▢ mph   Plane B: ▢ mph", and this README says so | 20,000 of 20,000 |
| 30 | every point's name centered on its box | 200,000 names |
| 31 | R4's six real faults (Q4 + 0.5, Q6 − 1, Q8(b) + $0.10, Q12(b) from k + 1, Q14(a) B + 5, Q14(b) one hour more) in `plant_check.py` | each caught (with the other 86) |

### The second look (29 Nov 2026)

The rulings file's "second look" section, rulings 32–47 (37 is the kit's K7; the kit is Windmill afbd505, with K7 and K8). The
paper's wrong answers come first, and the key's place is balanced through the numbers drawn. `rulings7_check.js` proves each over
sets 1–20,000; the reviewers' own scripts were run again on the new page from copies in the builder's scratch folder (R4's
`corner.js`, `q2blind.js`, `focus7.js`; B1's `measure.js`; R3's `scan.js`, `shape.py`, `shape2.py`, `game.py`; R1's `exover.cjs`,
`printfig.cjs`, `time_node.cjs`; B2's `follow.cjs`, `tally.cjs`).

| ruling | the page | the proof |
|---|---|---|
| 32 | Q2: the paper's three wrong graphs in every set (the letters swapped, the scale ignored, k read as a start); the key the shallowest, the middle or the steepest of the lines through the origin by its k and the axis's step, each a third; the key and at least one wrong line through the origin cross a grid corner. Q3: the paper's three wrong lines in every set (a every 1, the ratio turned over, the numbers subtracted); the key second, third or fourth steepest by a and b (halves on an axis counting by 0.5), each a third; two wrong lines through a grid corner, in most sets all three. Q8(a): the paper's two rows tested in every set (ruling 48) | R4's `corner.js`: the line through a corner, ties split, 38.3% of the lines through the origin in Q2 (36.9% of all four), 27.7% in Q3; `q2blind.js`: the parallel pair never drawn, its R1 33.1%, R2 38.8%; `focus7.js`: the middle of three 33.1%; "not the steepest, then a corner" 38.6%; the paper's wrong answers in every set |
| 33 | Q9: always "A only, because its line passes through the origin.", "B only, …", "Both, because both are straight lines.", "Neither, because no point is marked at (0, 0)." | R3's `shape2.py`: the letter-once rule 0.0% |
| 34 | Q5(b): the option reading a marked point names it from the other axis in two sets of three ("The cost of 100 pounds of bananas", "The pounds of bananas $45 buys"), so the four open two and two | R3's `shape2.py`: the opening rule 33.4%; `game.py`: the key the one longest or shortest option 0.0% |
| 35 | Q8(b)'s can't-read line "Type a cost in dollars, or none."; every can't-read example (7, −3.5, 2/3, 5.5, 2 1/2, 0.5, y = 3x) the first of its own few that the part does not hold, and "divides by zero" in words | `rulings7_check`: none of 33,900 can't-read lines (300 sets) names a number its question prints or its answer |
| 36 | Q11: the first marked point to 6 squares each way, the second 2 to 4 times it, windows to 12 | 145 versions by its marked points (20,000 sets) |
| 38 | Unit 10's rate chain and its table's working one span a step | in `../u10/` |
| 39 | a rate in words a decimal only when it ends within two places, otherwise a fraction in lowest terms ("11/8 inches each second", "4/125 of a ton"); Q2's and Q15's equations so too (d = (45/16)t); a pair off by one in Q7 told by its product (7.3(4) = 29.2, not 29.3) | none in 20,000 sets |
| 40 | money two places in every line of a money question's help ("when e is 292.50", c = 7.40n) | none in 20,000 sets (the kit's arithmetic steps apart) |
| 41 | the flipped Q5: each item at its real prices (bananas $0.40–$1.20 a pound), the amount a dollar buys within two places, never Q1's number | every flipped set |
| 42 | no constant Q2's or Q13's equation prints is another question's answer; no two questions draw one line through one marked point | 0 and 0 (B2's `tally.cjs`: 0) |
| 43 | Q8's changed cost stays between its neighbors | 0 out of order |
| 44 | Q8(a)'s rising Yes is gone (ruling 48); a proportional table's two rows' Yes is told that Yes is right | every proportional set |
| 45 | Q3's things move at these speeds: wind-up toys (inches), beetles and ants (centimeters), drones (meters), model trains (feet), snails (millimeters), each with its slowest and fastest | every line within its thing's speeds |
| 46 | Q2's four graphs printed two by two (`fig.css`) | R1's `printfig.cjs` |
| 47 | the tables built in whole numbers, each place or thing when a set first needs it, their inner work in small functions (V8 compiled the whole loops for 17–111 ms of CPU); `storyShown` indexed by number | R1's `time_node.cjs`: the first generate() a median of about 40 ms, the worst under 60 |

### Two more (29 Nov 2026, 11:30)

| ruling | the page | the proof |
|---|---|---|
| 48 | Q8(a): the same four in every set — "Yes. Cost ÷ … is the same for every pair.", "No. Cost ÷ … is not the same for every pair.", the Yes with two rows tested and "No, because the table does not start at 0."; where the table is proportional the two rows' Yes is told "Yes is right, but two rows are not enough: every pair must give the same cost ÷ …" (the paper's D, the right answer for a wrong reason), where it is not the 0 row's No "No is right, but the reason is not valid: …" | `rulings7_check`: the four kinds in 20,000 of 20,000 sets, so which are shown tells nothing; a pick from them is right only as often as its kind is the key ("No. Cost ÷ …" 55.1%, ruling 51's share; "Yes. Cost ÷ …" 44.9%; the other two never) |
| 49 | Q2's constant and the y-axis's step drawn from a weighted table (`Q2T` in `engine.js`: 26 entries, 19 constants from 2/11 to 11/3, nine steps from 0.2 to 4), its weights annealed against R4's learned look within the grid's rules, each place a third | R4's `q2blind.js` on sets 1–20,000: the learned look 34.5% (it was 81.0%), the keys on 20 slopes in squares, a wrong line through the origin on one of them in 18,106 sets; R1 33.1%, R2 35.9%; `corner.js` 38.3%; `focus7.js` the middle of three 33.1%, the shallowest 33.3%, the steepest 33.6% |

A slope in squares cannot be the key and each wrong line equally often: a set's three lines through the origin rise k/s, k and
1/(ks) squares a square, and the key's is always the scale line's squared times the swapped line's. So the table does not balance
each slope; its weights make the slopes that are most often keys appear more often still as wrong lines, which the rule can read
only from many sets: on sets 1–2,000 (R4's default, learned on 1,000) it is right in 51.9%, and with a few hundred about 57%.
Widening further costs the rule: every one of the 34 constants the grid allows in at least 1% of sets brings it to about 57% on
20,000, so the table keeps 19 (18 before). The sets changed, so the locks were written fresh again.

### The third look (29 Nov 2026)

The rulings file's "third look" section, rulings 50–57; R4's `third.js`, R3's `shape2.py` (with ruling 52's rule added), B1's
`measure.js` and B2's `q14w.cjs` were run again from copies in the builder's scratch folder, and `rulings7_check.js` holds each.

| ruling | the page | the proof |
|---|---|---|
| 50 | Q8(a)'s two rows drawn at random among the rows that agree (any two of four in a proportional table) | each of the six pairs in 16.2–17.0% of proportional tables and 16.4–17.0% of the others; the best rule from the pair named gives (a)'s key in 55.1%, (b)'s row in 51.3% (the changed row is always one of the two not named, so a half is the floor); a plant |
| 51 | Q8 proportional in about 45% of sets; on the paper "none" in words, the one of ruling 58's three ("none: the cost is proportional", "… proportional to the number of postcards", "none: cost ÷ postcards is the same for every pair", each with its story's noun) nearest the length of the choices beside it, whether it is the key or not (ruling 30) | 44.9%, "none" in exactly those 8,983 sets; the key the one longest or shortest at most 28.6% (Q8(b) on the paper, 3,000 sets: the longer two wordings never fit, so "none: the cost is proportional" is the key's every time); `mc_check` holds each "none" to the three |
| 52 | Q5(b): the "before" option's quantity drawn apart — the amount before any money is spent, or the cost before any is bought — and the marked point read from the axis that opens unlike it, so the four open two and two in every set | the "before" option opens as the key does in 50.4%; R3's rule 50.4%, its mirror 49.6%, every one-shape rule at most 50.4%; a plant |
| 53 | Q11's worked division with its result: "9 ÷ 8 = 9/8" | 100,000 worked lines, none a division of numbers without its result |
| 54 | ruling 42 over every typed answer: each part's answer, each table cell, an equation's constant; a question whose answer a stem printed before is drawn again from its own next seeds | R4's `third.js`: 0 sets (it was 26) |
| 55 | Q14's graph B leaves by the right edge at half the height or more, or by the top with 1 to 3 columns to spare | B2's `q14w.cjs`: 0 of 1,000 under half the width (it was 36.3%); 20,000 of 20,000 across half each way |
| 56 | Q15: the constant, then its marked points, then a window, then the amount asked, each drawn evenly; the tub is a hot tub (up to 500 gallons: a bathtub's 80 left a graph with one amount), rain up to 300 millimeters | B1's `measure.js`: the commonest dot pair 4.5% (it was 10.7%); the commonest whole question 1.2% (it was 6.3%) |
| 57 | withdrawn by the lead: Node's compile cache would have saved in the measure, not on the page (the site's cold start has none) | `require('./unit.js')` left at about 19 ms, under ruling 53's 20; u7_check's least-of-seven probe as it was |

Ruling 52's 40% cannot be met with these four options: the two with no number and no "before" are the key and the turned-over
one, and the "before" option opens like one of them, so a rule that picks between those two by its opening is right half the
time whichever way it is drawn. A third option with no number and no "before", or one more opening, would be needed for 40%. The lead accepted the half: choosing between
those two is the question itself (which quantity is y, read from the axes); `rulings7_check` holds it at 52% over 20,000 sets,
the 50.4% reached plus room for sampling.
The sets changed, so the locks were written fresh again.

Unit 10's rulings U10-1 to U10-3 and the second look's 38 are in `../u10/` (the zero shift in `engine.js`; the slope working, the
rate chain and the table's working one step a span; the figures' text at 360 px), its locks unchanged.

## The checks (`python3 ../kit/check/run.py .` runs them, then the lock, the variety floor and the browser checks)

| | |
|---|---|
| `u7_check.js` | 3,000 sets read back from their printed words and drawn figures with its own reader and exact arithmetic: the test's shape and words from `unit.py`; every table, plane, small graph and label read back from its HTML and SVG; every key worked again and typed back in many forms (with $, unit words, commas, a leading +, a mixed number, a fraction not in lowest terms, the whole equation); every named mistake typed, wrong and named; Q7's picks; the line to graph by the kit's judge and `Kit.LG.check`; every Hint, step and card read for its arithmetic, its words and the help standard; follow-through (ruling 19); ruling 43; ruling 53's times. It writes 1,000 sets to `dump.json` |
| `verify.py` | the sympy oracle over those 1,000 sets: every key worked again its own way, every worked line and Hint step, every paper wrong answer and wrong line, ruling 43 from the specs, the test's sections and points |
| `plant_check.py` | 92 planted errors, a wrong key in every question, the judging, the readers, the figures, ruling 43 and the cards, the help, the review's rulings and ruling 53, the Unit 7 review's rulings 12, 13 and 31 (R4's six real faults), each caught (on a copy; `--dry` proves each plant applies) |
| `mc_check.js` | 3,000 sets: three wrong answers for every typed part in the key's shape, never the key, each a named mistake or a value near it; Q1(b)'s three wrong lines the unit's named mistakes, a square or more from the key |
| `review_check.js` | the review's rulings over 20,000 sets, from what each set prints, with its own reader (the table above) |
| `rulings7_check.js` | the Unit 7 review's rulings over 20,000 sets (the readers over 300), each as a number (the table below); `--sets` holds only each set's rules (`plant_check.py`'s run) |
| `show_set.js` | not a check: one set with all its help |

**After a lesson or the paper changes**, from `a7/practice/u7/`: `python3 shown7.py --emit`; compare `unit.py`'s practice paper
with `node show_set.js 4821` and bring `engine.js`, `coach.js` and the paper's phrases in `u7_check.js` up to date;
`cd teacher && python3 gen_test.py && cd ..`; if the page is unpublished, delete `sets.lock.json` and `teacher/sets.lock.json`,
else bump `contentVersion`; then `python3 ../kit/check/run.py .` and `python3 ../kit/check/run.py teacher`.

## Choices made in this build (the plan left them open)

- **Q1(b)'s grid** numbers every second line up the side when it has more than 8 squares, and every second line across when it is
  10 or more squares of 10 or more; the help says what the numbers count by (ruling 29). The given amount is never 1 (its cost
  would be the answer to the unit rate).
- **Q5's axes** never count by 1 (both scaled, the paper's point); its bare dots sit on numbered lines.
- **Q7** is two tables, two graphs and two descriptions; two or three right in the shares of `PAT7` (three right in half the sets).
- **Q8(a)'s options** are the paper's pattern in the unit's words: "No. Cost ÷ pounds is not the same for every pair." is the key.
  **Q8(b)** asks for the cost that should change, with "none" an answer (judged as "proportional", wrong with its words). On the
  all-multiple-choice paper each option names its row: "$27.90, the cost of 9 bags", since two rows can give the same cost.
- **Q10–Q12's key** prints a constant that ends past two places as its fraction (h = (1/32)e); a decimal is right either way.
- **Q14(a)** is two boxes labeled with the two names, each with its unit after it: "Plane A: ▢ mph   Plane B: ▢ mph" (the Unit 7
  review's ruling 29). The unit is short because "Speedboat B: ▢ miles per hour" is 294 px, wider than a phone's row of boxes
  (258 px at 360, 285 at 390); the line still asks "in miles per hour", the paper prints the same answer line, and a box reads
  "87 mph", "87mph" and "87 miles per hour" as 87. "1 mile per hour" in the singular where a wrong answer is 1.
- **Q14's speeds** differ by at least a step of the story's own size (4 miles per hour for boats, 30 for planes), so (b) is never
  a near-zero difference.
- **The glossary** writes the constant p (y = px), the unit's letter; its examples' numbers are the card's own (y = 2.6x, $2.70 per
  pound, y = 7x + 2).
- **The all-multiple-choice paper's typed parts**: where the three wrong answers that print are all shorter or all longer than the
  key, the third is a value near the answer of the key's length (ruling 30).
- **Q3's things** each have a top speed for the fastest of the four lines (ruling 46): swimmers became cyclists (a swimmer goes about 2 meters a
  second at most, and the lines run to 15), ants are timed in millimeters and beetles in centimeters.
- **Q15's stories** each have their own rate, amount and time; the hike became a printer (no hiking pace from 1.5 to 4 miles an
  hour fits a grid, a time past it within a day's hike, and stays off the lessons' lines).
- **Small graphs** (Q2's four, Q7's two): Q2's two by two above 520 px, never four across (the Unit 7 review's ruling 17: four
  across, a 1280 px Chromebook drew their numbers at 9.4 px), and at most 560 px for the four; on a phone one a row (Q2's at most
  250 px wide at 520 px and below, Q7's 230 px at 420 px and below), so their numbers read at 12 px or more at every width; their numbers sit on every line, or every second line where a line's height is under the text's
  (ruling 49), the y-axis name clear of the top number. A table's money row is mathematics like its other row (one typeface in a
  table).
- **Tables on a phone**: at 420 px and below the cells are tighter (15 px numbers, 5 px padding; below 380 px, 14 px and 4 px) and
  the names may wrap, so the paper's two-row table of four pairs fits a 360 px screen (before, Q8's and Q10's ran past it, to
  385 px): 0 of 2,700 tables over 300 sets past their figure at 360 and 390 px.
- **A row of boxes the kit fits on one line shrinks to fit**: the kit's own since K1 (Windmill 5c015c5, 28 Nov), so the rule
  `unit.css` carried for it (Q1(a)'s three boxes ran 122 px past the card from 800 px up) came out with the kit at ba15967.
- **The help's tables** (Hint 1's picture of the question's table) give each column the width of its own two values, then closer
  cells, then the names on two lines ("cost" over "($)"), so a picture is at most 300 units wide and no label is under 12.5 px on a
  390 px phone (the kit's `help_page.js`; before, Q1's and Q8's were 333 units and their labels 11.6 px).
- **Q12(b)'s walkthrough** asks first "How do you isolate h in your part (a) equation?" whether part (a) is right or not yet: the
  kit orders a step's options by its question, and the page's part (b) does not know part (a) is right until it is checked.
- **The locks**: the page has never been published, so `sets.lock.json` and `teacher/sets.lock.json` are written by the kit at
  `contentVersion` 1 — and written fresh on 29 Nov, as the Unit 7 review's rulings change the sets (rulings 4–11, 25, 28).

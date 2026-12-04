# A7 Unit 12 — Relations and Functions — Review Rulings

*4 December 2026. The unit as first built (branch `claude/a7-u12`, `bac17664`): gates 0 (330 items re-derived),
`unit_repeats.py` 0, a clean `build_all.py u12` at `checks: 0 findings`. Then the review wave of the lean workflow:
five blind solvers (the decks, the papers, the banks: 319 questions answered without the key) and three readers who
had not seen the unit written (a critic, a Barton reader, a FAST reader). This file is the lead's ruling on what they
found, file by file, in exact words; each fixer applies its own section and "Holds for every section".*

## What the review found

- **No key was wrong.** 319 answers against the keys: 278 agree by rule; 33 could not be compared by rule (sentences,
  two-part answers) and were read one by one — every one agrees; 7 "differ" rows are written descriptions that say
  what the key says in other words; 1 is the solver's slip (12.06 whiteboard 1: it answered 10 seconds; 10 + 30 = 40).
  One question (the Practice Test's 7) was not answered because the review's picture of it was missing (below).
- **Four pictures the review tools could not draw** (`figure_sheets.py`: "a line of this figure runs through its
  label"): 12.01 Example 2's worked slide, 12.04 Example 1's question slide, the Practice Test's question 7 and its
  key. **All four are drawn on the built pages** (the lead looked at each): the faults were in the review copies, not
  in the unit. Two of the labels are moved anyway (12.01, 12.04 below) so the tools draw them.
- **The readers:** 46 findings between them — one BLOCKER all three found (12.04 whiteboard 9: the graph never says
  what it measures), 13 MAJOR, the rest MINOR. Ruled below.
- **The lead's own look** (the slides the measuring tool marked, the papers' pages): five pictures in 12.06 too small
  to read, two notes slides in 12.08 with small planes, 12.04 Example 1's graph under the floor, a line of the 12.08
  set that begins with a comma, bank headings in 12.01 that number their questions.

## Holds for every section

1. Apply your section exactly as worded. Where a slide's room or a gate forces another wording or number, make the
   smallest change that keeps the ruling's intent and say so. Change nothing no ruling names.
2. Every keyed letter stays where it is (never run `shuffle_choices.py`). A changed number changes the item's `check`
   (from the mathematics), its steps, its `why`, its named errors and its figure. A cite names a line that exists on
   the slide it cites.
3. Sizes, measured on the BUILT deck with `python3 /home/claude/lean/look/slidefigs.py "out/u12/<deck>.pptx"`: no line
   marked `!!` on a question slide or its answer slide that a ruling of yours touches. A figure's room comes from the
   layout — fewer lines of words over it, `aspect`, a larger `inches` — never from smaller lettering.
4. The unit's wording (the plan's standing decisions and the card's rule 19) holds in everything you write: "Each
   input is paired with exactly one output."; a "no" names the input and its two outputs ("No: 2 is paired with −1
   and 7."); an interval is named by its x-values with their unit; "could" of every table; never f(x); the vertical
   line test is named in no question and no key. A bank `heading` names a group and never numbers its questions.
5. Stay off what other pages hold: the plan's "Reserved for the paper"; the Review's stories (a hot-air balloon, an
   elevator, a delivery van, a water bottle) and rules (y = 3x − 7, y = −2x + 9, y = x² + 4, y = 6x − 1, y = 2x − 6,
   y = (3/4)x, y = 8/x). After your last change run `python3 unit_repeats.py u12`: it must say 0.
6. Do not edit `u12/figs12.py`. A helper you need goes in your own file.

## 12.01 — `u12/l01.py`

1. **Example 2, question slide and worked slide** (the path (−2, 5), (3, 0), (6, 2)): set the label "(−2, 5)" to the
   right of its point, clear of the y-axis numbers and of the path, on both slides. Then
   `python3 figure_sheets.py u12 --out $HOME/figsheets` must draw every picture of 12.01 (no "COULD NOT DRAW" in its
   `items.txt` for `u12/l01.py`).
2. **Question Bank 12 and Additional Question Bank 12** (order is not an error: a key takes the values in any order).
   Bank: "Lia says the range of {(2, 10), (6, −4), (8, 10)} is {−4, 10, 10}. What did Lia do wrong? Write the range."
   Answer: "Lia wrote 10 twice. Each value is listed once. The range is {−4, 10}." Additional: "…is {0, 6, 6}…",
   "Omar wrote 6 twice. Each value is listed once. The range is {0, 6}."
3. **Bank headings, both banks:** "For questions 1 and 2, write the domain and the range of the relation." becomes
   "Write the domain and the range of each relation."; "For questions 4 and 5, use the mapping diagram." becomes "Use
   each mapping diagram."; "For questions 6, 7 and 8, use the graph." becomes "Use each graph."

Not taken: Notes II's ovals headed "Domain" and "Range" stay (the inputs' oval is the domain: that is the slide's
point). Notes I's three pictures stay at 16 pt (three in a row on a notes slide).

## 12.03 — `u12/l03.py`

1. **Example 2, worked slide:** add a last row, in these words: "No "depends" in the story? Ask which quantity is
   found from the other." (The Your Turn, the set, the banks and the test ask it of a story that does not say
   "depends"; this is the line that teaches it. The Your Turn stays as it is.) If the row does not fit, shorten the
   row above it, not this one.
2. **Whiteboard question 7** (the 12 read as "every wash is 12 minutes", so nothing varies): "A car wash with 12
   washing bays charges by the minute. The cost, c, in dollars, depends on the number of minutes, t." Ask: "Identify
   the independent variable." `unneeded="12"`. Answer unchanged.
3. **Whiteboard question 6, error C; Question Bank 11, error B; Additional Question Bank 11, error D** (the sideways
   U): each error names the two MARKED dots of its own picture — "a smooth curve taken for a function: 1 is paired
   with 2 and −2" for whiteboard question 6, and the same sentence with each bank picture's own marked pair.
4. **Independent Set question 5** (the path with a vertical piece): the answer stays "No: 1 is paired with 1 and −3."
   Its `why` says: "Any two outputs of the input 1 earn the point: on the vertical piece, 1 is paired with every value
   from −3 to 1."

Not taken: *the four-tables questions' options A and B do not separate two errors* (Barton) — the question is the
state's own released shape, each wrong table is wrong for one reason a student can state, and a table headed "y | x"
would add a trick the benchmark does not ask. *A vertical line in the banks' four-graph questions* (critic) — it
stays: it is the clearest graph that is not a function, and the bank mirrors whiteboard question 6. *Make the Your
Turn a "depends" story* (Barton) — the plan's Your Turn drops the cue on purpose; ruling 1 teaches the step first.

## 12.04 — `u12/l04.py`

1. **Whiteboard question 9 (Dev) — the BLOCKER.** The graph's y-axis reads "distance from home (meters)" on the
   question slide and the answer slide. Story row: "The graph shows Dev's distance from home versus time. Dev says it
   shows him walking up a hill, across and down." Bold row: "Is Dev correct? Explain what the graph shows." Answer
   line: "No. It shows his distance from home, not a hill." Steps: "0 to 10 minutes: walks 800 meters away from
   home", "10 to 25 minutes: stays 800 meters from home", "25 to 35 minutes: walks back home". The graph is at least
   2.2 in on its longer side and 1.3 in on its shorter (if "Write your answer in complete sentences." costs the room,
   the room wins).
2. **Notes II:** add one line, in these words: "A graph is not a picture of the path: it shows how a quantity
   changes." (It is what whiteboard question 9 asks.) If Notes II has no room, it goes on Notes I.
3. **Example 1 and its Your Turn — the answer says where.** Example 1's answer line: "From 0 to 2, from 2 to 3 and
   from 3 to 5 hours". Your Turn 1's: "From 0 to 4, from 4 to 9 and from 9 to 12 hours". (The worked rows and steps
   already say which is increasing, constant and decreasing.) Example 1's graph on its question slide is at least
   2.6 in on its longer side; set the labels at (0, 0) and (5, 0) clear of the path so `figure_sheets.py` draws it.
4. **Whiteboard question 5, option "From 8 to 2":** "From 8 to 2 feet" (the y-values, with their unit, like the other
   three). Question Bank 8 and Additional Question Bank 8: the y-value option takes its unit the same way.
5. **Whiteboard question 6, Question Bank 9, Additional Question Bank 9** (two options were one error, a neighboring
   piece included from either side). Whiteboard question 6: the option "From 2 to 8 minutes" becomes "At 6 liters",
   its error "the y-value named [Notes II: an interval is named by its x-values]". Bank 9 and Additional 9: the
   option whose error is the piece AFTER the level one included becomes the level piece's y-value with its unit ("At
   80 percent", or what that picture's level piece is), with the same error. The other options and every keyed
   letter stay.
6. **Whiteboard question 7, steps:** no step uses 135 or 110 (the question gives neither): "Comes down: decreasing
   for 25 minutes". The stem stays.
7. **Question Bank 4 and Additional Question Bank 4** (a submarine's depth drawn as an arch: "depth decreasing" means
   rising, a twist the first day does not need): the same curve and numbers as "a hawk's height above a field, in
   meters, versus time, in minutes" — stem "The graph shows a hawk's height above a field, in meters, versus time, in
   minutes. Over which interval is the height decreasing?", y-axis "height (meters)". Answers unchanged.
8. **Additional Question Bank 6:** "for 1 hour".
9. **Additional Question Bank 5:** its picture's lettering is the page's size (it measured 12.1 pt).
10. **Additional Question Bank, the two "Choose one" questions:** move each keyed option to another letter by hand
    (its errors follow their options), so the two banks do not share every keyed letter. Say the new letters.

Not taken: *Example 2 and its Your Turn's answer lines give every value and time* (three readers) — the worked rows
on those slides already give each piece with its times and values ("0 to 5 hours: falls from 100 to 40 percent"),
and the whole description does not fit an answer line; the lines stay. *Whiteboard question 7 and the banks' twins
give a landing time to subtract from* (FAST) — that needs "durations add", which is 12.06's; 12.04's question is
which part is decreasing, and the 30,000 is its extra number.

## 12.06 — `u12/l06.py`

1. **Your Turn 2 and Independent Set question 1 (the hot plate).** The grid runs from 0 to 120 degrees (the level
   piece at 100 is not on the grid's edge) on all four pictures: the Your Turn's question slide, its answer slide,
   the handout's empty grid and the key's graph. The handout's grid counts degrees by 10 and minutes by 1; its stem
   says so if it names the scales. On the slides: the story is at most two lines — "Handout, question 1: a hot plate
   at 20°C heats to 100°C in 4 minutes, stays at 100°C for 6 minutes, then cools to 40°C in 5 minutes." — and the
   bold row is "Graph its temperature versus time. Each change is at a constant rate." The grid on the question slide
   and the graph on the answer slide pass ruling 3 of "Holds for every section" (use `aspect` for a wide, short
   window); on the answer slide every corner's label sits beside its point. The handout's own stem keeps "at a
   constant rate" in its sentence.
2. **Whiteboard question 5 (the kettle):** the row of four graphs is lettered at 18 pt.
3. **Whiteboard question 8 (the plant):** the graph passes ruling 3 on the question slide and on the answer slide.
   The story is two rows and the bold row one: "The plant is ▢ cm tall. It grows at a constant rate for ▢ weeks" /
   "to 13 cm, and then stays that height for ▢ weeks." / "Complete the story of the plant's height." (boxes as the
   slide draws them now).
4. **Whiteboard question 7:** "…How many minutes after the start does the graph of its distance versus time end?"
5. **Whiteboard question 6, error C:** cite "[Notes I: read the graph from left to right]".
6. **Independent Set question 3 (the pitcher):** ounces, not cups, in the stem, on the grid and in the key ("An empty
   pitcher fills at a constant rate to 2 ounces in 4 seconds…"); the corner points do not change.
7. **Additional Question Bank 11 (the ferry):** the far point is 3 miles, not 6 — corner points (0, 0), (8, 3),
   (18, 3), (24, 0), the axis re-scaled to fit, the answer re-said ("…to 3 miles in 8 minutes, waits for 10 minutes,
   and then returns to the dock at a constant rate in 6 minutes.").
8. **Question Bank 7 and Additional Question Bank 7 (the roller coaster car):** the story says the car starts at the
   ground ("…climbs from the ground…").
9. **Question Bank 1 and Additional Question Bank 1:** "How many minutes after it starts does the ferry leave the
   island?"
10. **Question Bank 8 and Additional Question Bank 8 (the candle):** in each sketch the steeper piece is at least
    twice as steep as the other, so the difference is plain at print size.

Not taken: whiteboard question 6's option "0% 6 hours later" stays (it is the named error: the 6 read as a length of
time); whiteboard question 1's "At what time…" stays (the plan's wording; the solver's 10 was a slip).

## 12.07 — `u12/l07.py`

1. **Notes I:** add one line, in these words: "To find the input for an output, solve:  $2x - 5 = 7$,  so  $x = 6$."
   (Independent Set question 6 and both banks' question 8 ask it; Unit 11 taught the solving.) If Notes I has no
   room, shorten its last line; do not move the new one to another slide.
2. **Question Bank 2 and its Additional twin** (a coefficient on x² is in no note, example or whiteboard question):
   Bank 2 is y = x² + 9 at x = −3 (18); the Additional twin takes the same form, x² + c, with numbers of its own.
3. **Question Bank 11 and Additional Question Bank 11** (a subtracted x² is never shown): the tables are of
   y = x² − 10 and y = x² − 12; rebuild each table, its three wrong tables from the same three errors, and the checks.
4. **Every cite names a line the slide carries:** the errors of whiteboard questions 5 and 6 and of both banks'
   questions 10, 11 and 12 cite Example 1's worked line or Notes II's "(−2)² is 4" as each fits — not "substitute the
   input in parentheses", "sign and all", "multiply before subtracting" or "x² is x times x", which no slide says.

Not taken: *change whiteboard question 2 into the backwards question* (Barton) — the plan's pair (one thing changes:
a negative input) stays; ruling 1 teaches the backwards step. Whiteboard question 6's options "A", "B", "C", "D" stay
(the kit's form for four pictured options, as in Unit 10).

## 12.08 — `u12/l08.py`

1. **One way of saying it, in every answer of this file** (slides, set, banks). Constant: "Yes. The rate of change is
   always 3." Not constant: "No. The rate of change is 3, then 3, then 4." (So: Example 1 "Yes. The rate of change is
   always −2."; whiteboard question 7 "No. The rate of change is 40, then 80, then 160 dollars per week." if it fits
   one line, else without the unit.) The method line on Notes II stays word for word.
2. **Example 2 and its Your Turn:** the answer lines carry the reason — "Linear, and not proportional: y is 5 when x
   is 0." and "Linear, and not proportional: y is 9 when x is 0." If a line does not fit, the reason is the last
   worked row / step and the answer line stays.
3. **Notes II:** "Not constant, so it does not." becomes "Not constant, so it cannot."
4. **Notes I and Notes III:** each plane is at least 2.0 in on its longer side and 1.3 in on its shorter (they
   measured 1.2 to 1.8 in and 1.0 to 1.7 in). Take the room from the gaps and the margins, not from the words.
5. **Independent Set question 2:** no printed line begins with a comma. Stem: "Identify each equation as linear or
   nonlinear." with the five equations on a row of their own under it.

Not taken: whiteboard question 1's table (x 0, 1, 2, 3; y 4, 7, 10, 13) is 10.01's whiteboard question 1, asked
there for its rate of change — it is the plan's, and meeting a known table with a new question is retrieval.

## The papers — `u12/unit.py`

1. **The Practice Test, 1(c), key:** "No: 2 is paired with −1 and 7." (the unit's form). The `why` keeps the scoring.
2. **The Practice Test, 14(b), and the Review's twin (the equation with x² to tabulate and judge), keys:** print the
   scoring — "No. Any one of these earns the point: the rate of change is not constant (−2, then 1, then 4); x is
   squared, so the equation cannot be written as y = mx + b; its graph is not a straight line. A reason that uses
   only the change in y (−4, 1, 8) does not earn it: the steps in x are not equal." The Review's with its own
   numbers.
3. **The Review, question 1** (it must rehearse the test's 1(c) and a repeated input): the relation is
   {(5, −2), (−4, 6), (7, −2), (5, 3)}; (a) {−4, 5, 7}; (b) {−2, 3, 6}; and a new part (c) "Is the relation a
   function? Explain." — "No: 5 is paired with −2 and 3."
4. **The Review, the story's independent and dependent variable** (the van's gallons and miles can each be found
   from the other): "A delivery van's driver earns \$3 for each package delivered. The driver earns e dollars for
   delivering k packages. Complete the sentence…" Key: k; e.
5. **The Review, the graph to describe in writing, key:** add the scoring line "Full credit: each piece's direction
   (rises, stays, falls) with its time interval. The values at the corners are welcome and not required."
6. **The Review, the select-all of equations:** the option y = 3x − 7 (the rule the Review tabulates three questions
   earlier) becomes y = 6x − 1; it stays a keyed option.
7. **The Review, the linear function that is not proportional:** y = 2x − 6 in place of y = 5x − 5 (its four
   statements were the test's 16 with one digit changed, the same point (1, 0) and all). Key: "…because y is −6 when
   x is 0"; the last option: "…because its graph passes through (3, 0)", its error re-said.
8. **The Review, Same Surface, Different Deep (part d needs a row the table did not have):** the table is x −4, 0, 4,
   12; y −3, 0, 3, 9. (a) {−4, 0, 4, 12}; (b) unchanged; (c) "Yes. The rate of change is 3/4 between every pair of
   rows." (3/4, 3/4, 6/8); (d) "Yes. y is 0 when x is 0." The figure follows.
9. **Cites:** the errors of the Review's and the test's select-all of increasing intervals cite the line 12.04–12.05
   carries — "[Vocabulary, 12.04–12.05: constant — the graph is horizontal]" — not "Notes I … constant is a
   horizontal piece".
10. **The Reference Sheet, linear or not, from a table:** "A table shows only some of the pairs, so a table with a
    constant rate of change could represent a linear function." and "Not constant, so the table cannot represent a
    linear function."

Not taken: *the test's 8(a) options show the x-values 8(b) asks for* (FAST) — (b) still asks which piece falls, and
the options are the graph's five pieces; noted for Croix with the blueprint. *Two options of the select-all are the
same error* (Barton) — a select-all lists the graph's five pieces and each box is judged on its own. *The test's 9,
graph B, starts above 0* (FAST) — it must: its error is the hover put first, and a hover at height 0 lies on the
axis; the plan's "As built" says so. *Completing a table and reading a value are outside the benchmark's verb*
(FAST, for the record) — the plan's call, two of twenty points, already put to Croix.

## As built — where the unit differs from the plan

- The test's question 9: graphs A, C and D start at (0, 0); B (the hover put first) starts at the hover's height.
- The Review has four sections: 12.07's two shapes (a table from an equation, a graph read both ways) stand between
  the F.1.3 section and "Is it linear?", so the line "You will learn this section's ideas in class on Monday." stands
  over the last section alone.
- The Reference Sheet carries no pictures (the kit's reference blocks are words, tables and vocabulary): the relation
  four ways, a function's yes and no in each form, and increasing, decreasing and constant are tables.
- On slides, several of the plan's sentences are shortened to keep a graph on its slide at a readable size; each
  builder's list is in `NOTES.md`.

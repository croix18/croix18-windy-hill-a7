# A7 Unit 7 Practice Page — Review Rulings (the lead, 29 Nov 2026)

The page was built to Unit 10's page rulings and reviewed on a frozen copy (`/home/claude/lean/pt/review7/`, built 28 Nov
23:22 on kit 98128f2) by six reviewers: B1 and B2 solving ten sets blind, R2 with an oracle of its own, R4 on the mathematics
and fairness, R1 on every surface, R3 as the product. **Every key is right**: 100 of 100 parts blind, 40,000 parts against
R2's oracle, 320,000 keys and 120,000 choice parts against R4's. What the review found is how much a student can learn without
doing the mathematics, three rare inputs judged wrongly, and words that do not match their story or picture.

Each ruling says what to change and how to prove it. Where a number below cannot be met inside the grid rules, report the best
reached and why; never loosen another ruling to meet one. Kit rulings (K) go to the kit's builder in Windmill; U10 is Unit 10's.

## Blockers (rare inputs)

1. **"+y = 3.2x", "1y = 3.2x" and "y + 0 = 3.2x" get "Almost … not as one term yet"** (R1; every equation part; an Almost
   scores 0 at Finish). `engine.js` line 318, `if (shift)`: a zero shift is a rational object, always truthy. **Fix:** test
   the shift for zero. **Prove:** the three forms right in every equation part of 300 sets; "y − 2 = 3x" still Almost.
2. **"a = 5.15n" is marked right** (R1; every equation part), and Q13's "a = 2025" in the box "a when g = 6:" is not read.
   `UNITW` drops the article "a", and with it the letter. **Fix:** drop "a" and "an" only before a word, never a letter that
   stands as a quantity. **Prove:** "a = 5.15n" Almost (another letter) and Q13's "a = 2025" right, over 300 sets.
3. **"30 cents" for $0.30 is marked wrong** (R4, set 4 Q5(a)): "cents" is dropped as a unit word, leaving 30 dollars.
   **Fix:** in a money box, "cents" and "¢" are hundredths of a dollar ("30 cents", "30¢" → 0.30). **Prove:** every money key
   under $1 typed in cents is right over 300 sets.

## Majors

4. **Q14(a): Graph B's speed is fixed by vehicle** (B1, B2, R3: planes and jets always 400, race cars 200, trucks 75; 18
   B graphs in 2,000 sets; for planes A is always the faster; helicopters never appear). **Fix:** B's speed drawn from a range
   for each vehicle, as A's is, with its dots on numbered lines and its window filling the plot (R3: a plane's graph is a strip
   97 px wide in a 358 px card); A the faster in about half of each vehicle's sets; helicopters reachable, or out of the README.
   **Prove:** at least 6 B speeds for each vehicle, none in over 20% of its sets; A faster in 40–60% of each vehicle's sets.
5. **Q8 is never proportional** (R2, R3, R4: (a)'s key is "No. …" and (b) is never "none" in every set). **Fix:** the table is
   proportional in about a third of sets; (a)'s key is then "Yes. Cost ÷ … is the same for every pair." and (b)'s is "none",
   which the all-multiple-choice paper offers. In the same change, option D becomes "No, because the table does not start at
   0." (R4: as printed it is two true sentences). **Prove:** the Yes key in 28–40% of sets, "none" in exactly those.
6. **Q5(b)'s key is always "The cost of each … of …"** (R3, R4). **Fix:** in about a third of sets the graph puts dollars
   across and the amount up the side (decision 4: either quantity may be y), and the key is what one dollar buys ("The pounds
   of … one dollar buys"). The window ends close past the second marked point, so the line crosses at least half the grid each
   way (R3: in 46% it spans half its grid at most). **Prove:** each key form in at least 25% of sets.
7. **Q9's key is the only option that says "passes through the origin"** (R3, R4). **Fix:** one wrong option gives the key's
   reason with the other letter ("B only, because its line passes through the origin."), and the line through the origin is A
   or B about evenly. Hint 2 gives a first move instead of repeating Hint 1. **Prove:** each letter's line proportional in
   40–60% of sets; R3's `game.py` finds no wording only the key has.
8. **The key's place among the lines gives it away** (R3, R4). Q3: the key is never the steepest or second steepest (the
   paper's own key is the second steepest). Q2: the key is the middle of the three lines through the origin in 81%, never the
   shallowest. The all-multiple-choice Q1(b): the key is the only line leaving by the right edge within three lines of the top
   in 76–79%. **Fix:** draw the wrong lines so the key holds no place by steepness in over 40% of sets, the paper's shape
   included; in the all-multiple-choice Q1(b), at least one wrong line also leaves by the right edge near the top, or the key
   leaves by the top (ruling 9). **Prove:** R3's `shape.py` and R4's `focus7.js` on the new page.
9. **Q1(b) can be answered without reading a scale** (R4: 13 line shapes in grid squares, one in 46.2% of sets; the origin and
   "1 across, 1 up" or "1 across, 2 up" right in 93.7%; the key always leaves by the right edge). **Fix:** ruling 21 whole —
   the line leaves by the top in about half the sets, the spare lines or columns (1 to 3) drawn evenly, the shapes spread.
   **Prove:** no shape in over 15% of sets and no blind strategy right in over 30% (R4's `focus7.js`); Q1(b)'s versions
   counted by its line and grid at 100 or more.
10. **Many versions are the same question** (R4, B2, R3). Count every part by what its answer is worked from — a graph part by
    its line and grid, Q5(a) by its marked points, a constant by its value — and make each part reach 100 versions so counted.
    Also: Q1's price at least 20 values (it has 9, and ruling 11 takes $3.20 away); Q5's constant spread (five values cover
    73%; none over 10%) and never the set's Q1 price (6.1% now); Q3's rates at least 50, its b spread (11 in 63% now; none
    over 25%), and each thing given a slowest speed as well as a fastest (a cyclist at 0.36 meters a second; ruling 46); Q15
    at least 40 constants; Q6's x-values in no pattern over 25% (−10, −5, 5, 10 in 57%); Q7's curves none over 10% of sets.
    **Prove:** the variety check counts this way, and prints each part's count and its commonest value's share.
11. **Ruling 43 misses three of the paper's and lessons' relationships** (R3): y = 3.2x (the paper's Q8 gas, l07's "2
    pounds for $6.40"), y = 5.2x (the Review's cherries), y = 0.35x (l04 EX1); 37.6% of sets ask one of them, and 5.4% show
    two rows of their tables (set 536 Q1; set 3981 Q8 is the paper's own Q8 with two of its rows). **Fix:** `shown7.py` emits
    the line through the agreeing rows of every shown table, a table with one row off included, and every rate told in words;
    the table guard refuses a table sharing two non-zero pairs with a shown one; re-emit `shown.js`. **Prove:** R3's
    `r43tab.py` finds nothing over 20,000 sets, and `verify.py` reads these from the specs on its own.
12. **Q7 explains a gallons story in dollars** (R3, set 611: "$17 is added at the start, so the total is not $4 times the
    number"; 23.7% of sets). **Fix:** every help, walkthrough and wrong-pick line in the story's own quantities and nouns ("17
    gallons are in the tank at the start, so the gallons are not 4 times the number of minutes"), and every count names its
    noun (ruling 39; Q12(a), set 17: "That is for 6 lawns."). **Prove:** a check over 20,000 sets for "$" in a story that is
    not money and for a count with no noun, with a plant for each.
13. **Q1(b)'s Hints 1 and 2 contradict their picture** (R3, set 611: "on every second line, count by $150" over a picture
    numbered on every line; 200 of 207 sets). **Fix:** a help picture numbers each axis exactly as the question's grid does,
    draws the marked points its words name, keeps both step labels, and puts each label by its own dot (R3: Q5(a) and Q15
    pictures drop the dots and "2 tons"; Q1(b)'s "(0, 0)" sits two squares above its dot). **Prove:** a check compares each
    help picture's numbered lines and dots with the words and the question over 3,000 sets; a plant.
14. **Q12(b)'s help asks for 1 ÷ 15.5 = 2/31** (R3, B2: "Dividing by 15.5 is the same as multiplying by what?"; 48.5% of
    sets). **Fix:** when the constant is not a whole number, the help ends at h = e ÷ 15.5 (the paper's first form) with no
    reciprocal step, and the key prints "h = e ÷ 15.5, or h = (2/31)e". A whole constant keeps the lessons' h = (1/60)m.
15. **A screen reader gets nothing for some lines** (B1, B2, R1: in Q3, 86% of sets leave one or two lines only "drawn", while
    the key always gets its points; B1, R2: Q2's words say "(10, 80/27)"). **Fix:** every drawn line in every figure is
    described the same way: through (0, 0) when it passes there, and the point where it leaves the grid, exact on numbered lines
    and otherwise to a tenth with "about". No line is only "drawn"; no slash in spoken words (ruling 4). **Prove:** R2's
    `a11y7.py` over 2,000 sets on the new page.
16. **Q2's and Q7's group labels say an axis "counts by" one square when the numbers step by two** (R2; ruling 29; Q2 in
    1,719 of 2,000 sets). **Fix:** both labels built with `countWords` for each axis; `review_check.js` holds every
    `role=group` label to ruling 29.
17. **Q2's four graphs are too small at 1280 px** (B2: axis numbers under 12 px in 28 of 41 sets, 9.4 px at worst; the test is
    taken on Chromebooks). **Fix:** ruling 36's floors — axis numbers at least 12 px, the labels a student reads at least 14
    px — at every width the checks use: 360, 390, 760, 1024, 1280 and 1366. Draw Q2's four two by two when the card is wider
    than about 600 px. **Prove:** measure the rendered page over 40 or more sets at each width
    (`/home/claude/lean/pt/scratch-lead/figtext.js` does it).
18. **On a phone, Q8(a)'s Hint 2 hides the pair that differs** (R1: the line scrolls sideways with no cue; set 1 at 360 hides
    "72.80 ÷ 8 = 9.10", the visible part being option B's own wrong reasoning; Q8(a) Hint 3, Q10 Hints 2–3, Q14(a) Hints 2–3
    and Q1(a) Hint 3 hide up to 66%, the constant itself in some). **Fix:** each "a ÷ b = c" its own math, joined by plain
    commas, so the line wraps (or one to a line). **Prove:** no help line scrolls sideways at 360, 390 or 1280 over 300 sets.

## Minors

19. **"y = 3.2 times x"** gets "Use one letter on the right side: x." (R1). **Fix:** "times" is a multiplication dot.
20. **A unit with a slash is not read** ("75 beats/minute", "$31.25/ton", R1). **Fix:** "/unit" is read as "per unit".
21. **Q8(b)'s unreadable words never mention "none"** (R1). **Fix:** "Type a cost, like 18.30, or none."
22. **Q8(b) says 'type "none"' on paper** (R1: worksheet p. 7, Test A p. 6). **Fix:** "write", as the paper says.
23. **"n5.15" is marked right** (R2). The kit's rule is that a number after a letter is never the same. **Fix:** Almost, with
    "Write the number before the letter: 5.15n."
24. **The right relationship solved for the other letter is told "you swapped the letters"** (R4: Q10, Q11, Q12(a); "n =
    c/7.4"). **Fix:** "That is the right relationship, solved for n. This part asks for c = …". It stays not right.
25. **Q7's graphs and tables can be told apart by look** (R4; rulings 47 and 13: in 60.6% of sets no graph needs the origin
    test; constant-difference tables are always whole numbers). **Fix:** in at least half the sets the graph that is not
    proportional is a straight line that misses the origin (the paper's graph D); every kind of table carries decimals at
    about the same rate.
26. **Two Hint 2s repeat Hint 1** (R3: Q5(b), and Q9 in ruling 7). **Fix:** Hint 2 gives a first move.
27. **Q3's help names points off the grid** (R3, set 611: "through (20, 9)" on a grid that ends at 10 seconds; 63.8%).
    **Fix:** name only points on the grid; otherwise work the rate ("9 meters every 20 seconds: 0.45 meters each second").
28. **Q11 marks one point** where the paper marks two, (5, 2) and (10, 4), and the README says two (B1, R3; 98% of sets).
    **Fix:** mark two points on the line, neither the origin, on grid points.
29. **Q14(a)'s unit** (R2: the README says the unit is printed after the second box; the page prints none). **Fix:** the page
    prints the paper's answer line, and the README says what the page does.
30. **Q9's label boxes are not centered on their text** (R3).
31. **R4's six real-fault plants** (Q4 + 0.5, Q6 − 1, Q8(b) + $0.10, Q12(b) from k + 1, Q14(a) B + 5, Q14(b) one hour more) go
    into `plant_check.py`, so the read-back route is proved as well as the refusal.

## The kit (Windmill, its builder)

- **K1. A row of boxes reaches past its card** (S, 28 Nov): kit.css keeps a box at its input's 7.5rem, while bxFit fits rows
  at 4.5rem; part T compared with the screen. Fix in progress. When it lands, the last rule of `u7/unit.css` comes out.
- **K2. A definition that starts with math is capitalized** (R3: the card reads "Y = px, with p …"; `explain.js` `lead()`).
  **Fix:** a definition that starts with math keeps its letter as written.
- **K3. A help line can scroll sideways with no cue** (R1, ruling 18). **Fix:** `help_page.js` fails a help line wider than its
  box at 360 and 390 px. Run it on Unit 10 and Unit 7.
- **K4. Two walkthrough steps read oddly** (R3): "To find 75 · 10, work out 1 · 75, then put one 0 on the end." and "Count back
  from 750 by 700." **Fix:** "75 · 10: write 75, then put one 0 on the end." and a place-value step for a subtraction like 750 −
  700 (7 hundreds take away 7 hundreds leaves 50).
- **K5. The all-multiple-choice paper spreads Q1 over four pages** (R1: a page with the head alone, then the stem and (a),
  then "b. Which graph shows the relationship?" alone, then the four graphs). **Fix:** the four graphs fit about half a page
  by height as well as width (numbers on every second line rather than smaller), a part's line stays with its graphs, and
  only the stem keeps with the section name. **Prove:** Unit 7's Test A and five make-ups; Unit 10's paper the same or better.
- **K6. Figure text is measured at 390 px only** (ruling 17). **Fix:** the page checks measure every figure's text at 360,
  390, 1280 and 1366 against ruling 36's floors. Unit 10's live page measures 12.5 px at least at 390, 1280 and 1366.

## Unit 10 (published)

- **U10-1. The same fault as ruling 1** (`u10/engine.js` line 325): "+y = 3x + 2", "1y = 3x + 2" and "y + 0 = 3x + 2" are read
  as not in slope-intercept form, an Almost that scores 0. Unit 10's test is Thu 28 Jan, so no student has been graded on it.
  **Fix:** the same, with Unit 10's chain run again (the locks unchanged), and republished with Unit 7 on Croix's word.
- **U10-2. Unit 10's help lines scroll sideways on a phone** (K3's new check, 29 Nov: 23 lines over 26 set pages at 360 and
  390 px — the slope fractions in Hint 3 of Q6(a), Q11(a) and Q16 and in Hint 2 of Q16; set 1 Q6(a), "(200 − 800)/(4 − 1) =
  −600/3 = −200", is 227 px in a 179 px box, so the slope itself is hidden). **Fix:** as ruling 18 — each step its own math,
  so the line wraps. **Prove:** part W passes.
- **U10-3. Unit 10's figure text at 360 px** (K6's new check: Q3's numbers 11.4 px and names 13.6 px, Q6's numbers 11.7 px and
  point labels 13.3 px; 390, 1280 and 1366 pass). **Fix:** ruling 36's floors at 360 too. **Prove:** part Z passes.

The kit is ba15967 (K1 in 5c015c5, K2–K6 in ba15967, branch claude/practice-kit-27nov). When M7 next vendors it, part Z will
flag M7 Unit 7's circle graphs and Unit 10's number lines at 360 px (the kit's cgraph and nline numbers among them), so M7's
next republish carries that work.

## After

The fixer applies every ruling, takes in K1–K6 when they land (vendoring the kit again), and runs the chain once. Then the
reviewers run their own scripts again on a new frozen copy (R2's oracle and `a11y7.py`, R3's scans, R4's `focus7.js` and
variety counts), and B1 and B2 solve new sets blind.

## The second look (29 Nov, on `/home/claude/lean/pt/review7b/`, built 06:37 on kit a27ce25)

Every key is right again (100 of 100 parts blind; 40,000 against R2's oracle; 320,000 against R4's), and the reviewers' own
numbers hold rulings 1–7, 9–31 and K1–K6, and U10-1 and U10-3. Two notes on the wording above: ruling 1's "y − 2 = 3x still
Almost" is Unit 10's case; on this page a start added is wrong with "has 2 added", as it should be. Ruling 9's spare lines may
include a half where the line leaves between grid lines. What the second look found:

### Majors
32. **Q2 and Q3 can still be answered from the look of the graphs, and ruling 8 was met by dropping the paper's wrong
    answers** (R4, B1, R3). Q2: the key is the only line through the origin that crosses a grid corner (that rule is right in
    92.8% of sets); it is the middle of three origin lines, or the shallower of two, in 68.3%; where a start-added line runs
    parallel to the key (31%), the one through the origin is always the key. Q3: "not the steepest, then a line through a grid
    corner" is right in 66.0%. Meanwhile Q3 shows the paper's three wrong lines ("a every 1", the ratio turned over, the two
    numbers subtracted) together in only 4.2% of sets, Q2's axes-swapped graph is gone in 29.6%, and Q8(a)'s "Yes, because"
    with two rows tested is gone in every set. **Fix:** the paper's wrong answers come first — Q3's three and Q2's in every
    set where the window can show them, Q8(a)'s two-rows option in every set that is not proportional (in a proportional set
    its Yes would be right). Balance the key through the numbers drawn (the constant, a and b, the scales), never by
    swapping the paper's wrong answers out: with "a every 1" always there, Q3's key is never the steepest, so its other three
    places should each be near a third. Two of Q3's wrong lines, and at least one of Q2's wrong lines through the origin,
    cross a grid corner in every set; where Q2 has a start-added line, it takes a wrong line's rate in about half the sets.
    **Prove:** R4's `corner.js` and `q2blind.js`, B1's `measure.js` and R3's `shape.py` on the new page — no rule read from
    the figure alone (the corner, the place by steepness, the parallel pair, "not the steepest, then a corner", "middle of
    three, shallower of two") right in over 40% of sets, and the share of sets showing all of the paper's wrong answers.
33. **Q9: the key is the only "… only" option whose letter appears once in 51.1% of sets** (R3; a student who never looks is
    right in about 76%). **Fix:** always the balanced four: "A only, because its line passes through the origin.", "B only,
    because its line passes through the origin.", "Both, because both are straight lines.", "Neither, because no point is
    marked at (0, 0)."
34. **Q5(b): the wording still gives the key in every set** (R3: three options open alike, one says "before any", one carries
    a number; the key is the third). **Fix:** in about half the sets the option that reads a marked point names it from the
    other axis ("The cost of 100 pounds of bananas"), so the openings split two and two. **Prove:** R3's `game.py`, no rule
    from wording over 40%.
35. **Q8(b)'s can't-read line names the table's first cost** ("Type a cost, like 15.80, or none."), which is the cost that has
    to change in 18.7% of sets — on the test, typing nonsense points to the answer (R2, R1). **Fix:** "Type a cost in dollars,
    or none." A check: no can't-read line names a number the question prints.
36. **Q11 has 86 versions by its marked points and 48 constants** (R4; ruling 10's floor is 100). **Fix:** wider marked points
    (i and j to 8, windows to 12, more scales, or any grid corner of the line as the second point).
37. **On a short window a graph's text falls under ruling 36's floors** (R1, the kit: lgraph caps a grid at about two thirds of
    the window's height; at 1366 × 650, a Chromebook's browser, Unit 7's Q1(b) shows 10.5 px numbers and Unit 10's Q9(b) 9.2
    px). **Fix (K7):** a grid never scales its text under the floors — the page scrolls instead — and part Z measures at 1366 ×
    650 and 360 × 640 as well.
38. **U10-2 did not hold** (R1: over 300 sets, 119 of Unit 10's help lines are wider than their box at 360 px and 2 at 390 —
    Q1's Hint 3 cuts −1.25 to "−1.2", Q9(a)'s Hint 3 shows "1,200 + 2(100) = 1,40"; coach.js's rate chain and fillTab were
    not split as slopeEx was). Part W saw none, because it opens the Hints on 13 sets. **Fix:** split them the same way;
    **K8:** part W reads every help line of enough sets to see them (R1's `exover.cjs` reads every rung over 300).

### Minors
39. **Rates to four or five decimals** (R3: "0.5625 meters each second", "d = 2.8125t"). **Fix:** a rate in words is a decimal
    only when it ends within two places; otherwise a fraction in lowest terms ("9/16 of a meter each second").
40. **Money with one decimal** (R3: "when e is 292.5"). **Fix:** money with two decimals in every line.
41. **The flipped Q5** (R3, B1, B2): prices of $0.15–$0.48 for every item (bananas at $0.15 a pound); a key that never ends in
    22.6% of sets (25/12 pounds per dollar, where 2.08 is marked wrong); and its number can equal Q1's (12 of 5,000).
    **Fix:** each flipped item priced in its real range (ruling 46), its amount per dollar ending within two places, and the
    number Q5 asks for never Q1's.
42. **One question can print another's answer** (B2: 5.0% of sets — Q2's or Q13's printed equation carries the constant
    another question asks for; Q11 and Q15 draw the same line with the same points in 0.9%). **Fix:** no printed constant is
    another question's answer in the set, and no two questions draw the same line with the same marked points.
43. **Q8's changed cost can break the costs' order** (B2, R4: 9 postcards cost more than 11; 2–3% of "No" tables). **Fix:** the
    changed cost stays between its neighbors.
44. **Q8(a), a proportional table: "Yes, because the cost goes up…" is never told that Yes is right** (R4). **Fix:** "Yes is
    right, but the reason is not valid: …".
45. **Q3's things are still slow for what they are** (B2: every cyclist and go-kart under 3 meters a second; a skater 0.55, a
    remote-control boat 0.27). **Fix:** things that move at these speeds (walkers, robot vacuums, toy cars, snails), or windows
    where a cyclist's real speed fits; ruling 46.
46. **Q2's four graphs print four across** (R1: numbers down to 7.7 pt; `u7/fig.css` line 52). **Fix:** two by two in print;
    every printed figure's numbers at least 9 pt (ruling 26).
47. **The first generate() got slower** (R1: median 71–79 ms, worst 102 ms over seven fresh processes; it was 54). **Fix:** index
    the new filters (`shownLine`, `q3pool`, `bareOK`, `storyShown`): a median under 60 ms and a worst under 100.

### After the second look
The fixer applies 32–47 and U10-2; the kit's builder K7 and K8. Then a third look, narrower: B1 and B2 on new sets, R4 and
R3 on their scripts for 32–36 and 41–45, R1 on 37, 38, 46 and 47, R2's oracle once more.

### What the kit's new checks find on the other published units (the kit builder's survey, 29 Nov, afbd505)
Each unit's next republish carries this; none of it is a wrong key. Part W counts help lines wider than their box over sets
1–300 at 360 and 390 px; part Z counts figure text under ruling 36's floors over 40 sets at six window sizes. Parts T and Y
fail nowhere. Logs: `/home/claude/lean/pt/scratch-k/k26/logs/survey`.
- **A7 Unit 11 (in class now):** W 1,433 lines (Q14(a) Hint 3 in every set; Q3, Q4, Q5: "Start 6(m − 3) = −2/3(6m + 12)" loses
  its last term at 360); Z 36 (Q14's graph 7.0 px numbers at 360 × 640).
- **A7 Unit 6:** W 2,798 (Q4(a) in every set: "c² = 5² + 12² = 25 + 144 = 169" hides the 169); Z 42 (Q8 9.8 px).
- **M7 Unit 7:** W 4,036 (Q2(b)'s line hides its answer, 17); Z 9 (the circle graphs' labels 10.1 px; the kit's degree numbers).
- **M7 Unit 10:** W 1,042 (Q14–Q17's choice lines); Z 6 (number lines 11.4 px at 360 × 640; the kit's nline 11.9).
- **M7 Unit 13:** W 10,238 (Q1(a)'s sum loses "= 451"); Z 27 (chart labels 9.9 px).
- **M7 Unit 4:** W 369 (Q16(b)); page.js stopped earlier in part B (My misses, "Try a similar one"), not diagnosed.
- **M7 Unit 5:** W none; Z 18. **M7 Unit 9:** W 4,506 (a hairline: 239 px in 237); page.js passes.

### Two more, from the fixer's own residuals (29 Nov, 11:30)
48. **Q8(a)'s options tell the case** (S): with ruling 32's two-rows option only in sets that are not proportional, and the
    "Yes. Cost ÷ … is the same for every pair." option only in proportional ones, which options are shown gives the key.
    **Fix:** the same four in every set — "Yes. Cost ÷ … is the same for every pair.", "No. Cost ÷ … is not the same for
    every pair.", the Yes with two rows tested, and "No, because the table does not start at 0." The right answer for a reason
    that does not hold is wrong, as the paper's own D is ("the right answer for a wrong reason"), and its words say so: "Yes is
    right, but two rows are not enough: every pair must give the same cost ÷ …". This replaces ruling 32's parenthesis.
    **Prove:** the four kinds in 20,000 of 20,000 sets; no rule from which options are shown right in over 40%.
49. **Q2's key has a learned look** (S, from R4's script: remembering across sets which slopes in grid squares were keys is
    right in 81.0%; Q2 has 18 constants once the lessons' are off). **Fix:** draw Q2's constants and scales so that each slope
    in squares appears as the key and as a wrong line about equally, and widen the constants where the grid allows. **Prove:**
    the learned-look rule at 40% or less, with ruling 32's five rules still at 40% or less.

## The third look (29 Nov, on `/home/claude/lean/pt/review7c/`, built 14:08 on kit afbd505)

Every key is right a third time (200 of 200 parts blind on ten new sets; 320,000 keys and 120,000 choice parts against R4's
oracle). Rulings 32, 33, 35–47 and 49 hold by the reviewers' own numbers; the engineer and both blind solvers said go. Two
reviewers said no-go, each for one thing: rulings 50 and 52. Ruled as it stands: Q3's key is never the steepest line (the
paper's "a every 1" line always is; the other three places are a third each), and Q2's learned look (34.5% over 20,000 sets).

50. **[Major] Q8(a)'s two-rows option points at the changed cost** (R4: it always names the first two rows that agree, so when
    it skips row 1 or row 2 — 35.9% of sets — the table is not proportional and the skipped row is (b)'s answer; set 8).
    **Fix:** the two rows are drawn at random among the rows that agree (any two of the four in a proportional table).
    **Prove:** each pair of rows about equally often in each kind of table; no rule from which rows are named gives (a)'s key
    in over 60% of sets or (b)'s row in over 50%.
51. **[Major] Q8's share (the lead; this replaces ruling 5's 28–40%).** Always answering "No. Cost ÷ … is not the same for
    every pair." is right in 71% of sets. **Fix:** the table is proportional in 40–50% of sets. **Prove:** the share; "none" in
    exactly those sets.
52. **[Major] Q5(b): the wording still gives the key** (R3: the "before any …" option always opens with the key's quantity, so
    "the option with no number and no 'before' that opens like the 'before' option" is the key in every set; set 13013).
    **Fix:** the "before" option's quantity is drawn apart from the others', so in about half the sets it opens like the
    turned-over option ("The cost before any gravel is bought"). **Prove:** R3's `shape2.py` with this rule added — no rule from
    wording right in over 40%.
53. **[Minor] Q11's Hints 2 and 3 show a division with no result** ("[9 ÷ 8]", sets 333, 9339, 17117; R3). **Fix:** Hint 3
    writes "9 ÷ 8 = 9/8", as Q5 and Q15 do; Hint 2 may stop at the division, written as words and math, never in brackets.
54. **[Minor] Ruling 42 misses table cells and Q8(b)'s cost** (R4: 26 of 20,000 sets — set 744's Q2 prints "s = 2.75h" and
    Q13's table answer is 2.75; set 874's Q13 prints "r = 3.8h" and Q8(b)'s answer is $3.80). **Fix:** the cross-check covers
    every typed answer in the set.
55. **[Minor] Q14's Graph B often fills under half its window** (B2: in 36% of sets the line leaves by the top before half the
    width; sets 8888 and 18000). **Fix:** the window's width is where the line meets the top plus 1 to 3 spare columns, or the
    line leaves by the right edge; the line crosses at least half the grid each way in every set.
56. **[Minor] Q15 repeats whole** (B1: "A faucet fills a tub … 80 gallons" with dots (3, 20) and (6, 40), key 12, in 6.3% of
    sets; that dot pair in 10.7%). **Fix:** the asked amount drawn apart from the graph; no whole Q15 in over 1.5% of sets and
    no dot pair in over 6%.
57. **[Minor] `require('./unit.js')` sits at 18.5–19.1 ms against ruling 53's 20** (R1). **Fix:** if a cheap saving exists,
    take it (a median under 16 ms); otherwise leave it and say so.

### After the third look's fixes (the lead, 29 Nov, 16:20)
- **52 stands at a half.** With the "before" option drawn apart, a rule from wording can only choose between the key and the
  turned-over option ("the cost of each pound" or "the pounds one dollar buys"), and is right in 50.4%. Choosing between
  those two is the question: it is decision 4, which quantity is y, read from the axes. Accepted.
- **50 stands at its floor** for (b)'s row (51.3%: the changed row is one of the two not named; the student still divides).
- **51 on the paper:** "none" is printed with words as long as the options beside it ("none: the cost is proportional"),
  key or not, to keep ruling 30. Accepted.
- **57 is withdrawn.** Node's compile cache made `require('./unit.js')` 10 ms, but ruling 53 measures Node as a stand-in
  for the test's cold start on the site, which has no such cache: the saving was in the measure, not the page. The cache
  comes out; the load stays near 19 ms under its 20 ms limit.
- **Q15's stories:** the tub is a hot tub (up to 500 gallons), rain goes to 300 mm. Accepted.

## The last look (29 Nov, on `/home/claude/lean/pt/review7d/`, built 17:02)

Every key right a fourth time (100 of 100 parts blind on five new sets; 320,000 keys and 120,000 choice parts against R4's
oracle); rulings 50–56 hold by the reviewers' own numbers, 32 and 49 did not move. The product, the mathematics and the blind
solver said go. One wording fix:

58. **[Minor] Q8(b)'s "none" key is worded five ways, three not in the unit's voice** (R3, B1: "none: all are proportional",
    "none: each cost is proportional", "none: it is all in proportion" — a single cost is not proportional; the cost is
    proportional to the number of items). **Fix:** vary the length by the noun, never the claim: "none: the cost is
    proportional", "none: the cost is proportional to the number of postcards", "none: cost ÷ postcards is the same for every
    pair". Ruling 30 still holds on the paper. The sets do not change.

Noted and left: a proportional Q8 table may start at 1 item (it gives nothing away in a yes-or-no part); Q1(b)'s top grid
line may carry no number where the numbers sit on every second line.

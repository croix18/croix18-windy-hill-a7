# A7 Unit 10 practice page — the review's rulings (the lead, 28 Nov 2026)

The page (`a7/practice/u10/`, 16 questions, 20 points; a random set of it is the Unit 10 test) was reviewed on a frozen
copy built at midnight on Windmill 163d58a: two blind solvers (B1 sets 4821, 777, 15000, 3, 9999; B2 sets 12345, 20000, 1,
6060, 432), R4 (the mathematics and fairness), R2 (an oracle of its own), R1 (the engineer) and R3 (the product). Their
reports are in `/home/claude/lean/pt/scratch-<id>/`. **The blind solvers agreed with every key: 200 of 200 parts, all
marked right on the page.** R4 worked 380,000 keys again from each part's givens: 0 disagree.

Every finding is ruled **Fix**, **Fix as ruled** (a different fix from the one proposed) or **No change** (with the reason).
"Prove" means a check that fails on the page as it was and passes after.

## Blockers — a right answer marked wrong, a wrong one right, or two right options

1. **Q16 refuses a thousands comma** (B2; set 6060: "−1000t + 13,000" → "Use a period for a decimal point"). **Fix:** the
   equation reader drops a comma between digit groups ("13,000", "1,000t") before it reads, as the number boxes already do;
   the decimal-comma message only for a comma not followed by exactly three digits ("0,5"). Prove: every key typed back with
   its commas in `u10_check.js`; a plant in `plant_check.py`. Every reader of the unit, not only Q16.
2. **Q12 has two true options when m = b** (R4; 32 sets, the hiker story, set 612: e = 500h + 500, option C true). **Fix:** no
   Q12 with m = b; and `clean()` rejects any Q12 set where an option other than the key is true. Prove: for every choice part
   of the page, over 20,000 sets, each option judged true or false from the set's own numbers, exactly one true (a new check).
3. **A mixed number in an equation is read as a product** (R4; set 6 Q15, "y = 1 1/3x + 2" read as slope 1/3; set 1 Q14
   "y = 1 2/3x + 9" marked right for (2/3)x + 9). **Fix as ruled:** wherever the unit reads a number, a whole number, a space and
   a proper fraction is the mixed number w + r/d (after a minus, −(w + r/d)), as the kit's `readAns` reads it: "1 1/3x + 2" is
   (4/3)x + 2 and right for that key. Two numbers side by side otherwise stay a product only where the page means one (none on
   this page: say so in the README). Prove: every fractional key typed back as a mixed number; plants for both directions.

## Majors

4. **Q2's x-over-q options are spoken "y equals x7"** (B1, B2; a third of sets). **Fix:** `speakH` reads a fraction whose
   numerator holds markup ("x over 7"); `show_set.js` too. Prove: every `.fr` in any label or description is spoken with
   " over ", over 20,000 sets.
5. **"Check with (0, 9): your equation gives 9, not 9."** (R4; 56,519 of 58,315 slope slips in sets 1–3,000). **Fix:** the
   check point is always one of the question's own given points that the typed line misses — never (0, b), never a point the
   line passes through. Prove: no coach line says "gives v, not v".
6. **Q12's minus signs only on wrong options** (R4; 8,392 sets: "At 0 minutes, the depth of the diver is −1.5 feet."). **Fix:**
   every option uses the slope's size, with "increases"/"decreases" carrying the direction, as the key already does; no option
   describes an impossible amount. Prove: in 20,000 sets no Q12 option holds a minus sign unless the key does.
7. **Q6(b) and Q10 vary in name only** (R4: Q6(b)'s key is "loses" in 20,000 of 20,000 sets; Q10(a) is always the slope).
   **Fix as ruled:** Q6's story rises in about one set in three (a tank filling, a plant growing — the slope positive, (b)'s
   key the "added each" option); the rest fall as the paper's does. Q10's equation is written b first (c = 1.50 + 3.50w) in
   about half the sets, and (a) and (b) ask the numbers in the order written. Prove: Q6(b)'s key varies (each of two keys in
   at least 25% of sets); Q10(a)'s key is the slope in 40–60% of sets.
8. **Q7's triangles repeat** (B2; 3 across and 4 up in 43% of sets, only 8 shapes). **Fix:** the triangle's (run, rise) drawn
   evenly from every shape the grid allows (1–6 each, the lessons', the paper's and the glossary's shapes left out by
   `shown.js`), then placed; the side given (horizontal or vertical) evenly too. Prove: at least 15 shapes, none in more than
   12% of 20,000 sets.
9. **Q9(b)'s slope line moves off the grid** (R4; set 6: "go down 3 and right 1" on a y-axis counting by 2). **Fix:** the line
   names the move to the key's next grid point, in the story's units: "From (0, 24), go down 6 liters and right 2 minutes, to
   (2, 18)." Prove: every lgraph coach line's move lands on a grid intersection of the part's own grid.

## Minors

10. **Q13's figure description uses a hyphen for minus** (B1: "x = -6 to 6"). **Fix:** every figure description and label
    writes negatives with the unit's minus sign. Prove: no "-" before a digit in any aria text over 20,000 sets.
11. **Q3's wrong dots repeat** (B2; (1, 1), (2, 3), (3, 6) in 38% of sets). **Fix:** the not-proportional dots and the curve
    vary (other steps, other scales); no wrong graph in more than 10% of sets.
12. **Number style in Q16's stems** (B2: "10,000 feet … 6000 feet"; "4 months cost $179, …"). **Fix:** commas in every number
    from 1,000 up, everywhere on the page; no sentence starts with a numeral.
13. **Q1's rate gives the yes/no away** (R4: whole rates 8–12 only in proportional tables; a falling table proportional 49% of
    the time, a rising one 10%). **Fix:** proportional and non-proportional tables draw their rates from the same sizes and
    signs. Prove: by rate size and sign, the proportional share within 10 points of the overall one.
14. **Feedback words that are false** (R4). **Fix each:** "x = 5x + 5" is not "the right line" — an equation with no y is
    unread ("Start with y =."); "y = (5x + 5)" is right (parentheses around the whole side change nothing); a slope rounded to
    tenths gets the rounding line, as hundredths do; two points on the y-axis get words about an up-and-down line, not "Your
    line starts at (0, 10)"; a yes/no box holding both words is unread.
15. **Thin spots** (R4). **Fix:** Q8 always has at least three of the line's grid points in its window (no set with two).
    **No change:** an unsimplified fraction ("−6/4") stays right — equivalent forms are right (kit rule); if the kit shows a
    note on a right answer, add "In lowest terms, −6/4 is −3/2."; if not, leave it. Q12's and Q7's real variety rise with
    rulings 6 and 8.

## From R2 (an oracle of its own: 2,000 sets, 40,000 parts, 0 keys disagree; 134,944 judged cases, 0 wrong answers right)

16. **[Blocker] Q1: "+13" in the y box is Almost — on the test, 0 points** (set 9999; every set whose y is positive). **Fix:**
    a leading "+" is the number, as the kit says (`kit/README.md`, "a leading `+`"), in Q1 and in every number box of the unit
    (the same shape test gives "+40" in Q7 the words "finish the arithmetic" under its ✓). Prove: every number key typed back
    with a leading "+" in `u10_check.js`, right with no Almost words; a plant.
17. **[Major] Q10(a) asks the meaning of "1", which the equation does not print** (7 sets, the arcade card: 4898 "c = g +
    2.75"). **Fix:** no slope of 1 (and no y-intercept of 0) in Q10; every number a Q10 part asks about is printed in its
    equation. Prove: over 20,000 sets, each Q10 part's number appears in the printed equation.
18. **[Minor] Q13, Q15, Q16: "y − 4 = 2(x − 1)" is "can't read"** while "2(x − 1) + 4" is Almost. **Fix:** read an equation of the
    form y − y1 = m(x − x1) (and y = m(x − x1) + y1) and give it the Almost line for the right line not yet in slope-intercept
    form; wrong lines in that form are judged wrong with their words.

## From R1 (the engineer: every screen, the keyboard, touch, print, the teacher copy, the test as drawn)

**In the kit** (Windmill, `lgraph.js` and `ui.js`; builder K):

19. **[Major] On a phone, a scroll swipe on a story grid's axis numbers places a point** (set 4821 Q9(b), 390 px: a thumb on
    the "4" swipes up, the page does not move, a third point lands at (0, 10) and the right graph becomes Not right). The touch
    zone (the grid plus 0.6 of a square) covers the numbers on a story grid in most sets. **Fix:** the zone ends before the
    axis numbers (a margin of min(0.6 square, about 10 px)); part Y swipes a story grid's numbers too, at 360 and 390.
20. **[Major] A wrong line is cut off where the key ends** (set 1 Q9(b): (0, 50) and (1, 45) stop in mid-air at (4, 30),
    telling the student where the graph ends; 10.6% of sets; on the test as drawn too). **Fix:** the student's own line is
    drawn across the window, clipped to it (a story's window starts at (0, 0), so a falling line ends at the x-axis); a
    `domain` is for judging and for drawing the KEY only. On the all-multiple-choice paper all four graphs are drawn alike,
    across the window — no choice drawn as a shorter segment. (Amends the contract's "only between the domain's ends".)
26. **[Minor] The four-graph choices print their numbers at 7.9 pt.** **Fix:** the same 9 pt floor the blank grids have.
27. **[Minor] At 360 the Yes/No keys sit over the y box, and are spoken "Insert yes".** **Fix:** a keypad sits above the
    focused box's own row; a `set: true` key is spoken by its label ("Yes").

**In the unit** (builder U):

21. **[Major] Q9(b)'s window is cut to fit the key** (every falling key starts at the top-left corner or one line below and
    ends at the bottom-right corner in 8,853 of 10,977 sets; on the all-multiple-choice paper the key is the only graph ending
    at a corner in 68% of sets). **Fix:** 1–3 spare columns past the end and 1–3 spare grid lines above the top, drawn at
    random. Prove: the key ends at a corner in under 15% of sets.
22. **[Major] Q1 on the all-multiple-choice paper gives "Proportional?" away or never tests it** (proportional sets: the key is
    the only "proportional" option; 13,652 sets: all four say "not proportional"). **Fix:** the four options split two and two
    on the yes/no — the flip second, one wrong y paired with the other answer. Prove it over 20,000 sets.
23. **[Minor] The Yes/No reader has no length cap** (a 50,001-character paste costs a second under Node, as the site's grader
    runs it). **Fix:** the 60-character cap every other reader has.
24. **[Minor] Hint steps refuse answers the boxes accept** ("(−3)", "7.", "−(3/2)", "4.50 dollars", and the step then says
    "Type just a number"). **Fix:** a step reads numbers by the boxes' own path.
25. **[Minor] Q16's money stories refuse "$" and unit words** ("c = 26n + $75" is unread; "26n + 75 dollars" gets "Use one
    letter on the right side", which is false). **Fix:** drop "$" and the unit words as the number boxes do.
    And with ruling 20: Q9(b)'s wrong lines (`choices`) carry no `domain`.

## From R3 (the product: 15 sets read whole at 390 px, light and dark; every key matched; "calm and handsome")

Already ruled: R3's 3 (= 9), 4 (= 21), 10 (= 17), 16 and 17 (= 12, which covers every number on the page, the walkthrough's
steps included).

28. **[Major] Q1's walkthrough misleads when the rate is negative** (set 102: "What is 2 − 6(−1.5)?", then "The signs are
    different, so the answer is negative … Then subtract that from 2", which gives −7 again and calls 11 negative; for thirds,
    "Multiply 6 by 2/3 one digit at a time"). **Fix:** two steps, as Q11(b) has: first 6(−1.5), then 2 − (−9); a fraction
    rate multiplies as a fraction (6 · 2/3 = 4). Prove: every walkthrough step's own hint, followed, gives the step's answer.
29. **[Major] Q9(b) says the y-axis "counts by" one square's value when the numbers are on every second line** (69% of sets;
    set 98: numbers 0, 2, 4 … 14, "the y-axis counts by 1"; set 3 tells a student "they count by 1"). **Fix:** where a square
    and the numbers differ, say both: "Each square up the side is 1 inch; the numbers, on every second line, count by 2."
30. **[Major] Q10(a)'s key is the unique longest option in 64% of sets** (always, in 7 of the 11 stories). **Fix:** the four
    meanings written to similar lengths in every story. Prove, for every choice part on the page over 20,000 sets: the key is
    the unique longest option in at most 30% of sets, and the shortest in at most 30%.
31. **[Major] Ruling 43 misses lesson stories told in words, and the paper's y = 2x + 2** (moments such as "$86.00 after 2
    weeks", "Four sessions cost $110": nine in l04, l07, l10; 354 of 20,000 sets ask one — set 998 Q16 is l10's tutor,
    c = 20s + 30; set 4738 l04's bike rental; set 5807 l04's gift card; set 4172 Q10 l07's taxi, c = 3d + 5.50; set 159 Q1 holds
    l04's bike-rental pairs. And y = 2x + 2, the paper's Q3 graph D, asked about 1,900 times in 20,000 sets). **Fix:**
    `shown10.py` reads moments in words, number words included, and the line through every plane's marked points; re-emit
    `shown.js`. Prove: R3's `moments.py` (in `/home/claude/lean/pt/scratch-r3/`) finds nothing on the page, and verify.py reads the
    specs for these on its own.
32. **[Major] Q9(b)'s Hint 3 gives Q9(a) away, and (a) still earns its point** (set 98: "10 + 6(0.5) = 13, so (6, 13)" and the
    line drawn; then (a) typed is "✓ Correct on the first try"). **Fix in the unit:** Hint 3's check point is never one of (a)'s
    x-values. **Fix in the kit** (K): help opened on a part counts as help on every part of the same question not yet answered.
33. **[Minor] Two questions in a set share a subject** (35% of sets; set 486: Q11's snow is 2 inches at noon, Q12's snow is
    d = 2h + 17 after noon; Q6 and Q9 share a subject in 3.6% of sets though the plan forbids it). **Fix:** no two questions in a
    set share a subject — compared by subject (snow, a phone's battery), not by story id.
34. **[Minor] Q2: "The parentheses hold a number added: 5(x − 2) = 5x − 10."** **Fix:** "subtracted" when it is.
35. **[Minor] Q12's turned-over option drops its unit in 9 of 10 stories**, so the key is the only "For every increase" option
    ending in a unit. **Fix:** every option keeps its unit, as the paper's do.
36. **[Minor] The unit's figure text is small at 390 px** (Q6, Q7, Q13 axis numbers 9.4–10.1 px; the labels a student needs,
    "(7, 600)" and the triangle's sides, 11–12 px; Q8 and Q9's are 14–16 px). **Fix:** at 390 px, axis numbers at least 12 px
    and the labels a student reads at least 14 px. Prove by measuring the rendered page, as R3's `fontsize.cjs` does.
37. **[Minor] "What is 2 − 0?" gets "Count on from 2 by 0."** **Fix:** no walkthrough step asks an operation with 0 (skip it);
    a subtraction step gets a subtraction hint.
38. **[Minor] Worked lines repeat a fraction** ("= 5/2 = 5/2", 161 of 300 sets). **Fix:** never an "=" between two equal
    writings.
39. **[Minor] "The cost with one is 1.75(1) + 5.50 = 7.25" never says one what.** **Fix:** "with one topping" — the story's noun.
40. **[Minor] Q8 with slope −1: the walkthrough calls "(3, 0), on the x-axis" wrong as though it were off the line** (set
    19306; it is on y = −x + 3). **Fix:** every option's why is true: "(3, 0) is on the line, but it is where the line crosses
    the x-axis. The start is where it crosses the y-axis."
41. **[Minor] The y-intercept card's Watch out, "y = 2x − 4 … b is −4, not 2"**, guards against an unclear mistake (2 is both the
    slope and the x-intercept). **Fix:** y = 3x − 6: "b is −6, not 2", 2 being where the line crosses the x-axis, said so.

## The lead's own (from looking at the page, 28 Nov)

42. **[Major] Q8's Hint 1 draws the question's own line** — the whole answer at the first rung (set 4821's neighbors: "For y =
    ½x + 3: start at (0, 3), then up 1 and right 2", with the line drawn). **Fix:** Hint 1's picture marks only the start,
    (0, b), on the y-axis, with the words for the slope's move; Hint 2 adds the move to the second point; Hint 3 draws the line.
    The same ladder for Q9(b) and Q13's help where they draw the question's own line.

43. **[Minor] Q1's tables fell in about two sets in three after ruling 13** (the builder's own doubt). **Fix:** they rise and fall
    in about equal shares (each 40–60% of sets), the rates still drawn alike for proportional and not.

## The second blind pass (28 Nov, on the fixed page built 10:02: B1 sets 2468, 13579, 7, 17171, 999; B2 sets 11111, 5432,
## 88, 19999, 3141)

B1: 100 of 100 parts agree; the mixed number, the thousands comma, the leading + and the point-slope Almost all behave as
ruled. B2: 98 of 100 — and one more Blocker. Both noted that `engine.js` had moved on (ruling 43) after that build, so the
page, the teacher copy and the test must be rebuilt together and Q1 solved blind again.

44. **[Blocker] Q9(b), every rising story: the graph is judged against an end the question never gives** (set 88, a kiddie
    pool and a hose: (0, 25) and (9, 70) draw the right line and get "a point is past the end of the story … from 0 to 7
    minutes"; (0, 25) and (2, 35), the same line, get ✓; 42% of sets; Hint 3 says "to (7, 60), the edge of the grid" when the
    edge is at 9). **Fix as ruled:** a rising story's graph runs over the whole window — its domain is 0 to the grid's right
    edge, and Hint 3, the key and every line say so truly. A falling story still ends where its amount reaches 0, which a
    student works out. No feedback ever names an end the question does not give. Prove: in every set, any two of the key's
    grid points inside the window are right.
45. **[Major] Q7: a triangle whose run lies on the x-axis prints its label in the row of axis numbers** (set 27: "0 1 4 3 4
    5"; 5.4% of sets). **Fix:** that label goes above the side, inside the triangle; the check tests every figure label against
    the axis numbers.
46. **[Minor] Q11: a kettle above boiling** (set 88: 58, 82, 106, 154 °C; 4.3% of sets). **Fix:** every kettle value at 100 or
    below — and every story's numbers possible for its thing.
47. **[Minor] Q3 often needs no origin check** (the key the only straight rising graph in 18% of sets; key dots on y = x in
    65%). **Fix:** the constant-rate dots rise in most sets; the key's slope varies.
48. **[Minor] Q6: a point's name sits by the other point** (set 88: "(4, 40)" over the (2, 30) dot). **Fix:** a point's name
    goes on the side away from the other marked point; the check pairs each name with its nearest dot.

## The third blind pass (28 Nov, on the page rebuilt 14:14: B1 sets 88, 3141, 27, 24, 5432; B2 sets 8, 15151, 60, 12000, 777)

**200 of 200 parts agree three ways** (the solver's working, the page, `show_set.js`); every ruling from 1 to 48 holds where
the solvers looked, and the teacher copy gives the page's keys for 405 sets. Four Minors:

49. **Q8 on a −8…8 grid: the negative x-axis numbers run together** ("−8−7−6−5…", gaps under a pixel; 7.6% of sets, and
    −7…7 in 4.2%). **Fix:** a grid wider than −6…6 numbers every second line; the kit's page check measures the gap between
    every pair of axis numbers on every grid kind.
50. **Q1's rate is a third in 46% of sets, not the intended 20%** (retries drop whole rates; rising tables use fractions in
    91%). **Fix:** the rate's denominator is drawn once in its own slot, as ruling 43's sign is, so the intended mix holds for
    rising and falling tables alike.
51. **Axis numbers of 1,000 or more have no comma** (set 12000 Q9(b): "1000, 1200"; the live line "(8, 1400)"), though the rest
    of the page writes "1,000". **Fix (kit):** every number the graph shows or speaks carries the page's thousands comma;
    `keyText` keeps its plain form.
52. **"A kiddie pool holds 25 gallons of water"** reads as its capacity. **Fix:** "A kiddie pool has 25 gallons of water in it."

## At publishing (28 Nov, 4:40 pm, after Croix's "Publish it")

53. **[Blocker for the online test] Unit 10's engine builds its tables when it loads — 434 ms of CPU** (every other unit's
    whole test bundle loads in 9–22 ms). The site's build refused it: all published bundles together must load and judge in
    600 ms (Cloudflare's start-up limit is 1 s), and with Unit 10 they took 772. The same work ran on every student's phone
    as the page opened. **Fix:** no table is built at load; each is built the first time a generator needs it, unchanged in
    contents and order (every set's questions the same, the lock unchanged), and built cheaper. **The kit's half:**
    `build_exam.py` refuses a bundle whose load and sample judging pass 60 ms CPU.

## The list is complete

Kit (K): 19, 20, 26, 27, 32's kit half. Unit (U): every other ruling. When both are in, the kit is vendored again and every
check runs once, end to end; then the parts that changed are solved blind again.

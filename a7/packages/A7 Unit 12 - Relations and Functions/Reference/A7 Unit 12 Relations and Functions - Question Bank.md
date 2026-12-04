# Question Bank — Unit 12: Relations and Functions

The question-bank commentary for every lesson in the unit: how each bank varies, what the
audit against Math Nation found, what changed from the book, and the answers.

**This is not a handout.** It is the reference behind the lesson plans, read once when the unit is planned.
The printed keys in each lesson's `Keys` folder are generated from the same specs.

## 12.01  Relations; Domain and Range

*MA.8.F.1.1*

**Variation.**  Whiteboard questions 1 and 2 ask the domain and then the range of one relation, so only the question changes; 3 breaks the pattern with a range of one value; 4 reads a graph of points; 5 votes on a path's domain and 6 on a mapping diagram's pairs; 7 carries the team's 11 players as the extra number; 8 runs backwards from a range; 9 is written. The set: ordered pairs, a table to pairs and to a mapping diagram, a mapping diagram with an input of two arrows, a graph of points with one x-value twice, then the break, a path whose turn is its highest point, and a missing output.

**Read this once, when you plan the unit.**

- Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, §12.01+02). Math Nation was read for scope and test item shapes only, and nothing is taken from it.
- Today's words are relation, input, output, domain, range and mapping diagram; they are used every day of the unit. A domain or a range is a list in braces, each value once, from least to greatest, or, for a path, an inequality with two closed ends. The word function is not said today: 12.03 asks whether each input is paired with exactly one output.
- The Independent Set's question 2 prints an empty mapping diagram with the values in the ovals; the student draws the arrows, and the key draws them.

**What the audit against Math Nation found.**

- Every domain and range is rebuilt by sympy's checks at build time from the pairs, each value once, least to greatest; every path's inequality from its corner points; every mapping diagram, graph and path is drawn by u12/figs12.py from the same pairs, and the diagram refuses a value written twice or a value with no arrow.

**What changed from the book.**

- Math Nation 12 was read for scope and test item shapes only; the lesson is built from the benchmark and the unit's plan.

**Question Bank answers.**  
1. Domain {−4, 2, 6, 8}; range {−6, 0, 4, 10}  2. Domain {−6, 0, 2, 10}; range {−8, 4}  3. Domain {−6, −2, 4, 8}; range {−4, 0, 6}  4. {(−8, 6), (−2, −4), (4, 6), (14, 0)}  5. Domain {0, 2, 8}; range {−6, 4, 10}  6. Domain {−4, −2, 0, 2}; range {−4, −2, 2, 4, 6}  7. Domain −2 ≤ x ≤ 6; range −4 ≤ y ≤ 6  8. Domain −4 ≤ x ≤ 2; range −2 ≤ y ≤ 6  9. k = 10  10. D D  11. B B  12. Lia wrote 10 twice. Each value is listed once. The range is {−4, 10}.

**Question Bank – Additional answers.**  
1. Domain {−8, −2, 4, 10}; range {−2, 0, 6, 12}  2. Domain {−10, 4, 6, 8}; range {−6, 2}  3. Domain {−8, −4, 2, 12}; range {−2, 0, 10}  4. {(−10, −2), (2, 8), (6, 8), (12, 4)}  5. Domain {−6, 4, 10}; range {−8, 2, 12}  6. Domain {−4, −2, 0, 2}; range {−4, −2, 2, 4}  7. Domain −6 ≤ x ≤ 4; range −4 ≤ y ≤ 4  8. Domain −6 ≤ x ≤ 2; range −6 ≤ y ≤ 2  9. k = 14  10. D D  11. A A  12. Omar wrote 6 twice. Each value is listed once. The range is {0, 6}.

---

## 12.03  Is It a Function?

*MA.8.F.1.1*

**Variation.**  Boards 1 and 2 change one input, so that a function becomes a relation that is not one; 3 and 4 move to a mapping diagram and a graph. The votes at 5 and 6 put the named errors side by side, and 6 breaks the pattern with a straight line that is not a function. Board 7 carries an extra number, 8 runs backwards and 9 is written. The Independent Set breaks the pattern at question 5, a path with a vertical piece.

**Read this once, when you plan the unit.**

- Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, section 12.03, standing decisions 4, 5, 7 and 13). Every "no" names the input and its two outputs, and every "yes" says that each input is paired with exactly one output.
- Notes III draws one dashed vertical line as a picture of one input and names the vertical line test once, in parentheses, because IXL uses the name. No question and no key gives it as a reason: the reason is always two points with the same x-value.
- Whiteboard question 6's vertical segment is the unit's one non-function that is a straight line. A pair written twice is on no page.

**What the audit against Math Nation found.**

- Every "is it a function" key is checked at build time by counting the outputs of each input from the pairs; every graph's pairs are checked on the path or curve that draws them; every range is built from the pairs.

**What changed from the book.**

- Written from the plan's section 12.03; no Math Nation lesson is reproduced.

**Question Bank answers.**  
1. Yes: each input is paired with exactly one output.  2. No: 1 is paired with 3 and −1.  3. No: 1 is paired with 3 and −3.  4. No: 3 is paired with 7 and 9.  5. Yes: each input is paired with exactly one output.  6. Yes: each input is paired with exactly one output.  7. No: −1 is paired with −1 and 5.  8. Independent: n, the number of people. Dependent: c, the cost in dollars.  9. Independent: w, the number of weeks. Dependent: h, the height in centimeters.  10. A A  11. D D  12. (5, 7)  13. No. Each input, −3, 1 and 7, is paired with exactly one output. Two inputs may share an output.

**Question Bank – Additional answers.**  
1. Yes: each input is paired with exactly one output.  2. No: 5 is paired with 1 and 9.  3. No: 9 is paired with 5 and 1.  4. No: 7 is paired with 1 and 3.  5. Yes: each input is paired with exactly one output.  6. Yes: each input is paired with exactly one output.  7. No: 1 is paired with −1 and 5.  8. Independent: k, the number of notebooks. Dependent: t, the cost in dollars.  9. Independent: t, the number of minutes. Dependent: g, the gallons in the tank.  10. B B  11. C C  12. (−3, 2)  13. No. Each input, 5, 7, 9 and 11, is paired with exactly one output. Two inputs may share an output.

---

## 12.04  Describing Graphs: Increasing, Decreasing, Constant

*MA.8.F.1.3*

**Variation.**  Whiteboard questions 1 and 2 read one graph, and only the question changes (constant, then decreasing). The pattern breaks at question 3, which has two increasing intervals, and question 4 is the day's only curve. Questions 5 and 6 are the two votes, question 7 is a written description with the plane's height as the extra number, question 8 runs backwards from two points and the kinds of the pieces, and question 9 is written. The Independent Set gives a matching grid, a graph that starts by decreasing, a select-all on a five-piece graph, a curve, a description and a graph to describe.

**Read this once, when you plan the unit.**

- The 43-minute day (Wed 3 Feb). The kit's timing table must total 53, so the table is the full lesson, and the cut is under Materials in the Lesson Plan: whiteboard question 8 first, then question 7. Neither cut is a vote, and question 4 (the only curve) stays.
- Standing decision 8 holds every page: continuous functions of real-world quantities, read from left to right; an interval is named by its x-values with their unit, never by its y-values and never past the graph's ends. Where one piece meets the next, the corner belongs to both, and no question turns on it. A smooth curve appears only where the answer is increasing or decreasing.
- Example 2 is the only place before whiteboard question 9 where writing a description of a graph (the benchmark's clarification) is taught, so it is not cut. 'Steeper means faster' is lesson 12.06's and is not said today.

**What the audit against Math Nation found.**

- Every interval is re-derived by sympy at build time from the slopes of the pieces between its corner points, and each answer is checked to be the whole interval: the pieces just outside it are of another kind. Every arc is checked by the sign of its derivative on the graph's own x-values, and every marked point on an arc is checked on its equation. Every graph is drawn from its corner points by u12/figs12.py, which refuses a corner off the grid.

**What changed from the book.**

- Built from the benchmark, the B1G-M and the unit's Lesson Outlines, §12.04+05, with the plan's numbers for the warm-up, the Notes, the Examples and the nine whiteboard questions.

**Question Bank answers.**  
1. From 3 to 7 days.  2. From 6 to 9 hours.  3. From 2 to 3 hours and from 6 to 7 hours.  4. From 4 to 8 minutes.  5. Constant from 0 to 3 minutes; increasing from 3 to 6 minutes; decreasing from 6 to 10 minutes.  6. 4 hours.  7. y = 6  8. A A  9. C C  10. 0 to 3 minutes: constant.  3 to 5 minutes: decreasing.  5 to 8 minutes: increasing.  11. B, D B, D  12. The charge falls from 90 percent to 20 percent in the first 4 hours. It stays at 20 percent from hour 4 to hour 6, and it rises to 60 percent from hour 6 to hour 8.

**Question Bank – Additional answers.**  
1. From 2 to 8 days.  2. From 5 to 9 hours.  3. From 1 to 3 hours and from 5 to 7 hours.  4. From 5 to 10 minutes.  5. Constant from 0 to 2 minutes; increasing from 2 to 6 minutes; decreasing from 6 to 9 minutes.  6. 3 hours.  7. y = 9  8. C C  9. B B  10. 0 to 4 minutes: constant.  4 to 6 minutes: decreasing.  6 to 9 minutes: increasing.  11. B, D B, D  12. The charge falls from 100 percent to 50 percent in the first 5 hours. It stays at 50 percent from hour 5 to hour 7, and it rises to 90 percent from hour 7 to hour 9.

---

## 12.06  Sketching Graphs from Descriptions

*MA.8.F.1.3*

**Variation.**  Whiteboard questions 1 and 2 ask two times from one story, one thing changed; 3 names the endpoints of a one-piece story; 4 names where a two-piece story ends. Questions 5 and 6 are votes, on four graphs of a story and on four stories of a graph. The pattern breaks at 7, which carries the bus's 40 passengers as the extra number; 8 runs backwards, from a graph to its story; 9 is written. The set: question 1 drawn in class, then a story that starts by decreasing, a pitcher with two rising pieces at different rates, a choice of four graphs, the time each part of a story ends, and a graph whose story is written.

**Read this once, when you plan the unit.**

- Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, §12.06, standing decisions 8, 9 and 10). No new vocabulary: the words increasing, decreasing, constant and interval are from 12.04–05.
- The whiteboards choose, read and name points; nobody draws a graph on a whiteboard. Right after Example 2, hand out the Independent Set: Your Turn 2 is its question 1 (the hot plate), and every student draws it on the handout's grid while you circulate. The key draws each graph on the student's own grid.
- A story's four graphs have named axes, no numbers and no grid; the answer slide shows the right graph alone.

**What the audit against Math Nation found.**

- Every piece's direction is checked by sympy as the sign of its rate of change, computed from the corner points the figure draws; every time is checked as the durations added; every "faster" is checked as the larger rate in size.
- Every graph with numbers is drawn by u12/figs12.py from its corner points, which it refuses off the grid.

**What changed from the book.**

- Whiteboard question 9 asks students to write a description, the unit's verb, where the outline said "describe".

**Question Bank answers.**  
1. 40 minutes  2. (0, 8) and (2, 0)  3. (16, 0)  4. (0, 12), (5, 42) and (8, 42)  5. Kai's  6. Straight pieces through (0, 80), (6, 50), (8, 80) and (12, 60)  7. Straight pieces through (0, 0), (30, 60), (40, 60) and (45, 0)  8. B B  9. A A  10. 3 hours  11. A ferry travels away from the dock at a constant rate to 4 miles in 10 minutes, waits for 6 minutes, and then returns to the dock at a constant rate in 10 minutes.  12. B, E B, E

**Question Bank – Additional answers.**  
1. 45 minutes  2. (0, 6) and (3, 0)  3. (23, 0)  4. (0, 15), (4, 35) and (10, 35)  5. Ben's  6. Straight pieces through (0, 90), (5, 60), (7, 90) and (13, 70)  7. Straight pieces through (0, 0), (20, 40), (35, 40) and (40, 0)  8. D D  9. D D  10. 4 hours  11. A ferry travels away from the dock at a constant rate to 3 miles in 8 minutes, waits for 10 minutes, and then returns to the dock at a constant rate in 6 minutes.  12. B, C B, C

---

## 12.07  Functions from Equations, Tables and Graphs

*MA.8.F.1.2*

**Variation.**  Whiteboard questions 1 to 3 substitute into a rule: a positive input, then one thing changes (a negative input), then a squared negative input. Question 4 reads a graph at a point that is not marked. Questions 5 and 6 are votes on a negative input in a subtraction rule and on four tables of one x² rule. Question 7 carries the driver's hours as the extra number. The pattern breaks at question 8, which reads the graph backwards, from y to x, where the first piece never reaches the output. Question 9 is written. The set runs a fraction rule, an x² rule, a graph read for y, then for x, a table from a graph, and breaks the pattern at question 6, an equation run backwards.

**Read this once, when you plan the unit.**

- Built from the benchmark and the B1G-M first (the unit's Lesson Outlines, §12.07, standing decisions 6 and 11). This is the bridge day: before a class can judge whether a function is linear, it must move between the three forms. A state-named misconception is not connecting a table to the graph of the same function; Notes II says the one sentence that answers it.
- Tables stand up, x beside y, so that a table's rows are the graph's points. Every graph a student reads is a path with closed endpoints, and every value read from it is at a lattice point of the grid: board 4 and Independent Set questions 3 and 5 read a point that is not marked.
- The Unit Review goes home today. Its last section (is it linear?) is taught on Monday in Lessons 12.08–09.

**What the audit against Math Nation found.**

- Every output is re-derived by sympy at build time from its rule; every value read from a path is re-derived from the piece of the path whose x-values hold it, and every value of x read backwards is checked to be the only one on the path; every graph is drawn by u12/figs12.py, which refuses a corner off the lattice and a guide to a point not on the graph.

**What changed from the book.**

- Math Nation 12 was read for scope and test item shapes only; the lesson is built from the benchmark and the unit's plan.

**Question Bank answers.**  
1. 7  2. 18  3. 1, 4, 7, 10  4. 9, 6, 5, 14  5. 5  6. x = 2  7. 8, 6, 4, 6  8. x = 6  9. A 4-hour rental costs \$29.  10. B B  11. D D  12. A, C, E A, C and E

**Question Bank – Additional answers.**  
1. −17  2. 22  3. 4, 1, −2, −5  4. 16, 8, 7, 11  5. 2  6. x = 3  7. 1, 5, 9, 6  8. x = 7  9. Five weeks cost \$75.  10. C C  11. B B  12. A, C, D A, C and D

---

## 12.08  Is It Linear?

*MA.8.F.1.2*

**Variation.**  Whiteboard questions 1 and 2 use one table with one output changed. The pattern breaks at question 3, where the steps in x are unequal and the changes in y are 2, 4 and 6, yet the rate of change is 2 between every pair of rows. Question 4 moves to equations and question 5 to graphs. Question 6 is a vote on four reasons for one table, question 7 is a story with an extra number, question 8 runs backwards to a missing output, and question 9 is written. The Independent Set moves from graphs to equations, then to a table with equal steps that is not linear, a table with unequal steps that could be, a proportional function and a missing output.

**Read this once, when you plan the unit.**

- A table is always asked with "could": a table shows only some of the pairs. The rate of change is found between each pair of rows, so a table with unequal steps in x is decided by the rate of change, not by the change in y.
- Notes III closes with the line x = 3: it is straight, but it is not a function at all, because it pairs the input 3 with every output. It is one line of the notes and is not on the test.

**What the audit against Math Nation found.**

- Every table's rate of change is computed by sympy at build time between each pair of neighboring rows; a table that could be linear is checked to have one rate and to lie on its line, and a table that is not linear is checked to have more than one rate.
- Every equation called linear is checked to have a second derivative of 0 in x, so it can be written as y = mx + b, and every equation called nonlinear is checked not to. Every proportional function is checked to give y = 0 at x = 0, and every function that is not proportional to give another value.

**What changed from the book.**

- Nothing was taken from Math Nation; the lesson follows the unit's Lesson Outlines, section 12.08+09.

**Question Bank answers.**  
1. Yes. The rate of change is always 9.  2. No. The rate of change is 1, then 3, then 5.  3. Yes. The rate of change is always 4.  4. No. Its graph is not a straight line.  5. A, D, E A, D, E  6. It is linear and proportional: y is 0 when x is 0.  7. It is linear, and not proportional: y is 7 when x is 0.  8. A A  9. C C  10. 11  11. Yes. The rate of change is always 25 dollars per month.  12. No. The rate of change is 2, then 4.

**Question Bank – Additional answers.**  
1. Yes. The rate of change is always 6.  2. No. The rate of change is 1, then 7, then 19.  3. Yes. The rate of change is always 5.  4. No. Its graph is not a straight line.  5. B, D, E B, D, E  6. It is linear and proportional: y is 0 when x is 0.  7. It is linear, and not proportional: y is 4 when x is 0.  8. D D  9. B B  10. 8  11. Yes. The rate of change is always 20 dollars per month.  12. No. The rate of change is 6, then 18.

---

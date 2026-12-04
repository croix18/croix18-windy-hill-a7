# figs12 — how to call Unit 12's figures (read this, not the source)

**Load it** at the top of a spec (its own name, so no other unit's `figs` is handed to you):
```python
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as Fr
import figs12 as figs; S = figs.slide      # S(spec, inches=, pt=, reserve=): a plane sized for a slide
```
figs12 is figs10 copied whole: every figs10 call (`u10/FIGS10.md`) works and draws the same.
**Placing it.** A plane on a slide: `S(figs.plane(..., inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.75)`. A mapping,
table, matching grid or mixed row is sized in ems: `figs.fit(X, pt=18, reserve=0.75)` on a slide, bare (pt 9.5) on
paper. Key: `fig=` the student's, `fig_key=` the key's. Question slides: 18 pt; a graph >= 2.6 in (a row of four: 2.2).
**Room:** a figure on a slide is redrawn at the room's width with its letters kept at pt — 11.6 in across a slide,
5.2 in beside an answer slide's steps. `fit` refuses a slide figure wider than 11.6 in. A board with a row of four
(graphs or tables) gives `fig_a` = the right one alone (10.05's C5A). Two lines of words leave a graph ~2.3 in. Look: `figure_sheets.py u12`.

## Functions added (Unit 12)
- `plane(..., paths=(), vlines=(), guides=(), grid=True, numbers=True)` + everything figs10's plane takes; `curves=` also takes `curve(...)`.
- `path(corners, label=False, dots=True, color=None, lattice=True, names=None)` — straight pieces, a closed dot at every corner and end; `label=True` prints coordinates; `names` one per corner: None coords, "" bare, "text" or ("text", where). Vertical piece allowed. Paths are solid blue, orange, green, purple in order (after any lines).
- `curve(kind, a=1, h=0, k=0, c=None, x=(lo, hi) or y=(lo, hi), marks=(), ends=True)` — "U": y = a(x − h)² + k; "sideways": x = a(y − k)² + h; "recip": y = c/x. `marks` (x, y) bare, (x, y, None) with coordinates.
- `vline(x, text="", dash=None, span=None)` — with text ("x = 3") a solid graph line; without, a dashed red marker of one input.
- `guides=[(x, y), ...]` — dashed red from the x-axis up to that point of the graph and across to the y-axis.
- `sketch(corners, xname="time", yname="distance from home", xr=(0, 10), yr=(0, 8), dots=False, **plane-args)` — a story's graph: no numbers, no grid.
- `mapping(pairs, inputs=None, outputs=None, heads=("Input", "Output"), arrows=True, pt=9.5, span=5.0)`; `mapping_pair(pairs, **kw)` → (no arrows, arrows). Values default to least-to-greatest; give `inputs=`/`outputs=` for another order.
- `graphs4(window, contents, letters="ABCD", gap=None, pt=18, inches=14.0)` — `window` = shared plane args (xr, yr, step, xname…); `contents` = four dicts.
- `vtable(xs, ys, head=("x", "y"), title=None, pt=9.5)`; `tables4(tables, letters="ABCD", head=, pt=18)`; `match_grid(..., marks=None)`; `match_pair(rows, cols, marks, pt=9.5)` → (empty, marked).
- `fit(spec, pt=9.5, unit=1.0, reserve=None)` — lettering pt, one unit = `unit` ems; `grow(plane, k)` — cells k ems in a row with a diagram or table. `pair` keeps paths, curves, vlines, guides off the empty grid.

## One call for each kind
```python
# 1. mapping diagram; two side by side (12.03 Notes I); the handout's without arrows and its key
M1 = figs.fit(figs.mapping([(2, 4), (5, 0), (7, 4), (9, 6)]), pt=18, reserve=0.75)
M2 = figs.fit(figs.row([figs.mapping([(1, 4), (2, 4), (3, 9)]), figs.mapping([(1, 4), (1, 6), (3, 9)])], gap=3.0,
                       titles=["A function", "Not a function"]), pt=18, reserve=0.75)
MG, MK = figs.mapping_pair([(-5, 6), (-1, 10), (3, -2), (8, 6)])                     # fig=MG, fig_key=MK
# 2. a relation's graph: bare dots (labels: (x, y, None))
R = S(figs.plane((-5, 5), (-4, 5), points=[(-4, 1, ""), (-2, 3, ""), (0, 3, ""), (1, -2, ""), (3, 0, ""), (3, 4, "")],
                 inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.75)
# 3. paths: four quadrants labelled; a context; reading guides; one input marked; two paths
P1 = S(figs.plane((-4, 7), (-1, 6), paths=[figs.path([(-2, 5), (3, 0), (6, 2)], label=True)], inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.75)
P2 = S(figs.plane((0, 10), (0, 10), xname="minutes", yname="gallons", paths=[figs.path([(0, 0), (3, 6), (7, 6), (10, 0)], label=True)],
                  inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.75)
P3 = S(figs.plane((0, 9), (0, 10), paths=[figs.path([(0, 1), (3, 7), (8, 9)])], points=[(1, 3, ""), (2, 5, "")],
                  guides=[(2, 5), (8, 9)], inches=4.6, pt=18), inches=4.6, pt=18, reserve=0.75)
P4 = S(figs.plane((-1, 7), (-3, 4), paths=[figs.path([(0, 0), (1, 2), (4, -2), (6, 3)])], vlines=[figs.vline(4)], inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.75)
P5 = S(figs.plane((0, 8), (0, 8), xname="minutes", yname="gallons", paths=[figs.path([(0, 0), (2, 6)]), figs.path([(0, 0), (6, 6)])],
                  inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.75)
#    flat window: plane((0, 20), (0, 60), ys=10, xstep=5, ystep=1, aspect=2.2, ...)
# 4. curves; the segment from (2, −3) to (2, 4) is a path; the line x = −2 is a vline
U = S(figs.plane((-3, 3), (-2, 4), curves=[figs.curve("U", 1, 0, -1, x=(-2, 2), marks=[(-2, 3), (-1, 0), (0, -1), (1, 0), (2, 3)])],
                 inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.75)
#    down U: curve("U", -1, 0, 4, x=(-2, 2)); sideways: curve("sideways", 1, 0, 0, y=(-2, 2), marks=[...]); y = 12/x: curve("recip", c=12, x=(1, 12))
#    the ball: plane((0, 5), (0, 10), aspect=0.5, xname="time (seconds)", yname="height (feet)", curves=[figs.curve("U", -2, 2, 9, x=(0, 4))])
V = figs.plane((-4, 5), (-4, 5), paths=[figs.path([(2, -3), (2, 4)])], vlines=[figs.vline(-2, "x = −2")], inches=3.2)
# 5. four graphs, one window; a story's four (named axes, no numbers, no grid; break a long y-name in two)
G4 = S(figs.graphs4(dict(xr=(-4, 4), yr=(-4, 4), step=2),
                    [dict(paths=[figs.path([(-3, -2), (-1, 2), (1, 0), (3, 3)])]), dict(points=[(-2, 1, ""), (0, 3, ""), (0, -1, ""), (3, 2, "")]),
                     dict(curves=[figs.curve("sideways", 1, -3, 0, y=(-2, 2))]), dict(paths=[figs.path([(2, -3), (2, 4)])])]),
       inches=14.0, pt=18, reserve=0.75)
SW = dict(xr=(0, 10), yr=(0, 8), grid=False, numbers=False, xname="time", yname="distance\nfrom home")
G4S = S(figs.graphs4(SW, [dict(paths=[figs.path(c, dots=False)]) for c in ([(0, 0), (4, 6), (7, 6), (9, 0)], [(0, 0), (2, 6), (5, 6), (10, 0)],
                                                                         [(0, 0), (3, 6), (6, 6), (9, 8)], [(0, 0), (3, 6), (6, 0), (9, 0)])]),
        inches=14.0, pt=18, reserve=0.75)
#    the answer slide: fig_a = S(figs.row([the right plane, inches=4.2, pt=18], titles=["A"], inches=4.2, pt=18), inches=4.2, pt=18, reserve=0.9)
# 6. four tables (slide: built at 18 pt; paper: pt=9.5); answer slide: fig_a = figs.fit(figs.vtable([...], [...], title="A"), pt=18, reserve=0.9)
T4 = figs.fit(figs.tables4([([1, 3, 5, 7], [4, 0, 4, 6]), ([1, 3, 1, 5], [4, 0, 0, 6]), ([1, 1, 5, 7], [4, 0, 4, 6]), ([3, 3, 3, 3], [4, 0, 6, 8])]),
              pt=18, reserve=0.75)
GR, GK = figs.pair((0, 60), (0, 450), xs=5, ys=50, xname="minutes", yname="temperature (°F)",
                   paths=[figs.path([(0, 100), (10, 400), (35, 400), (55, 100)], label=True)], inches=4.6)   # 7. empty grid, key
# 8. matching grid (paper): fig=MR, fig_key=MRK; on a slide figs.fit(MRK, pt=18, reserve=0.75)
MR, MRK = figs.match_pair(["0 to 4 minutes", "4 to 15 minutes", "15 to 20 minutes"], ["constant", "increasing", "decreasing"],
                          ["increasing", "constant", "decreasing"])
# 9. side by side on a notes slide (16 pt): table, diagram, graph; three small graphs; lines beside curves
W1 = figs.fit(figs.row([figs.vtable([-2, 0, 1, 4], [3, 1, 3, -1]), figs.mapping([(-2, 3), (0, 1), (1, 3), (4, -1)], span=4.0),
                        figs.grow(figs.plane((-3, 5), (-2, 4), points=[(-2, 3, ""), (0, 1, ""), (1, 3, ""), (4, -1, "")]), 1.5)], gap=2.5), pt=16, reserve=0.75)
W3 = figs.fit(figs.row([figs.plane((-1, 7), (-2, 6), points=[(1, 2, ""), (3, 5, ""), (3, -1, ""), (6, 4, "")]),
                        figs.plane((-1, 5), (-3, 3), curves=[figs.curve("sideways", 1, 0, 0, y=(-2, 2), marks=[(1, 1), (1, -1), (4, 2), (4, -2)])]),
                        figs.plane((-1, 5), (-1, 5), lines=[(1, 0, "")])], gap=2.5), pt=16, unit=1.3, reserve=0.75)
W4 = figs.fit(figs.row([figs.plane((-4, 4), (-4, 4), step=2, lines=[(2, -3), (-1, 0), (0, 4)]),
                        figs.plane((-3, 3), (0, 9), ystep=3, curves=[figs.curve("U", 1, 0, 0, x=(-3, 3))]),
                        figs.plane((0, 12), (0, 12), xs=2, ys=2, curves=[figs.curve("recip", c=12, x=(1, 12))])], gap=3.0,
                       titles=[None, "y = x²", "y = 12/x"]), pt=16, unit=1.3, reserve=0.75)   # planes in a row: give step=
```
**Refused**: a path corner off the lattice (`lattice=False` allows) or the plane, or twice in a row; a curve mark not on its curve; a point "on" no line, path or curve; a guide's point on none; a mapping value
written twice, a pair given twice, a value with no arrow; a vline off the plane; `fit` wider than 11.6 in on a slide;
and the kit's own — a line through a label, two labels on each other.
**Does not fit:** a matching grid on a board's ANSWER slide (beside steps, 5.2 in) only at 9 pt — keep the grid on paper
or the question slide. A row of four on an answer slide: give `fig_a` the right one alone. A label the auto-placer sets
badly (the (0, 0) corner of a rising path; marked points beside a guide): place it with `names`/`where`, or leave it bare.

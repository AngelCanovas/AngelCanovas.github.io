# Visual review — design plan and rationale (2026-12-10)

Baseline: `origin/main` 68278ce builds; captures at 1440/1024/768/390 in both
themes for the portfolio and the online CV (plus `/es/` and `/cv/fr/` spot
checks). No horizontal overflow at any width. Screenshots are review evidence
kept outside the repository; this note records the decisions they support.

## What already works

- The hero answers fast: availability, name, role, one proof sentence, two
  calls to action and the four figures are all present without JavaScript.
- The sidebar index, the editorial section-title grid (heading left, lede
  under a rule on the right) and the light, print-safe CV sheet already read
  as a specific person's document, not a template.
- Four visual styles (original/editorial/technical/noir) share geometry, so
  presentation changes must not depend on the currently selected style.

## What reads weak or generic

- The availability rule stops at 30rem while the value proposition, actions
  and role use wider measures: the hero text column has no single edge, so
  the top of the page looks unfinished at desktop widths.
- The stack line under the role wraps to a short orphan second line at
  desktop widths because its measure differs from the lines around it.
- The tertiary hero link ("see selected work") is a ~30px touch target next
  to 44px buttons; several small controls (theme/lang toggles, CV language
  options, portfolio filters) sit at 40px or below.
- On screen the CV sheet widens to 820px, giving ~105-character lines against
  the 45–75 the stylesheet itself documents for reading.
- Counting figures and date ranges use proportional numerals, so the stat
  numbers jitter while counting and period columns do not align.

## Design plan

Colour (existing validated tokens, kept deliberately — the identity is an
asset, not a starting point to discard):

| Name       | Light     | Dark      | Role                              |
| ---------- | --------- | --------- | --------------------------------- |
| Paper      | `#f6f3eb` | `#191a18` | page background                   |
| Ink        | `#232720` | `#f4f0e5` | headings                          |
| Body slate | `#41433c` | `#d1cec4` | text                              |
| Clay       | `#a4422b` | `#e5a086` | accent ink                        |
| Clay deep  | `#963d28` | `#963d28` | filled buttons                    |
| Rule       | `#cbc7b8` | `#45483d` | hairlines that structure sections |

Type: Raleway 700 for display/headings (tight tracking, large), Roboto
Variable for body and UI. No new families, weights or remote fonts.

Layout: one hero text measure (40rem) for availability, role, stack line,
value proposition and actions; section rhythm and the sidebar index stay.
On the CV, one reading measure (~700px sheet) governs screen; print keeps
its own full-width rules untouched.

Principles:

1. Proof before decoration — figures and calls to action stay visible
   without JavaScript, scroll or animation; nothing is hidden behind a
   reveal to look premium.
2. Spend boldness in one place — the original contour/noir hero linework is
   the memorable element and stays exactly as authored; everything around
   it becomes quieter and more disciplined (measure, rhythm, targets).
3. Structure must encode information — rules mark real sections, tabular
   numerals belong to real numbers and dates, larger targets belong to
   real controls. No decorative numbering, eyebrows or card chrome added.
   The CV sheet measure is capped on screen instead of stretching to the
   viewport; print keeps its own rules.

Alternatives considered and rejected (not built): a full re-skin with new
background/accent values (would break the validated noir/print identity for
novelty alone); a global zero-radius broadsheet treatment (already exists as
the noir mode; globalising it would flatten the other three styles); a
portfolio card-grid redesign (the featured-first composition and DOM
contracts work; hierarchy problems here are measure and rhythm, not cards).

## Integration notes

- This branch changes presentation only: no copy, facts, translations, PDFs,
  ATS text or structured data.
- Known item owned by the companion fixes branch, deliberately not duplicated
  here: the technical-style stat-suffix colours and the undefined
  `--mono-font` token. Merge that branch first, then rebase this one.

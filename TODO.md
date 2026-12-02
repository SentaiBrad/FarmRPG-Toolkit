# To-do

Tracked copy, started 2026-12-02. The release to-do in docs/RELEASE-TODO.md is not tracked; move these there
(or keep this file) as preferred.

## Bugs

- [ ] **Seed picker breaks on a second click (Grape Juice Vat, "Select Seeds").** Click the seed box
  ("Sunflower (5432)") so its list appears, then click the box again: it breaks completely. Check the same box on
  the farm page, since both go through `face()` / `faceSelect()` in `farmrpg-toolkit.user.js`.
- [ ] **The seed sort button sends the player back a page (Grape Juice Vat).** Clicking the sort icon next to
  "Select Seeds" navigates back one page instead of opening the sort list. The control is built in `sortControl()`
  (`.frx-crop-sort`) and is put inside the row's title; it only stops `click` from spreading, so the row's own
  handler is the first thing to check (not confirmed).

## Audit

- [ ] **Style guide audit of the whole script.** The Toolkit's own UI on the Grape Juice Vat page (the "This Vat
  use: about 554 Sunflower · 4,971 / 5,460 · about 65 would go over your cap · Mastery 10.1K / 100K" line, the
  "Longest grow time that fits under your cap" line, the sort control) does not follow the style guide: fonts,
  sizes, colours and layout. Go through every feature's own UI against the style guide and fix what doesn't match,
  starting with this page.

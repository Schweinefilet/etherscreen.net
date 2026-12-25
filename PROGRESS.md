# Progress

The memory of the work described in GOAL.md. Read this first, then `BACKLOG.md`.

## Where it stands

- Branch `goal`. `main` is untouched. The owner merges.
- M0 done.
- Next: M1, repair.

## How the work goes

1. Write entries in the form described in `tools/ENTRY-FORM.md`, in a scratch file.
2. `node tools/entry.mjs check file` opens every source and looks for each quote word for word. Fix what it lists.
3. `node tools/entry.mjs add file` writes `data/` and `evidence/`.
4. `node build.mjs`, `node goal.mjs`, commit.

Helpers get `tools/RESEARCH-BRIEF.md`. No more than three at a time.

Test tools live outside the repo in `~/.etherscreen-tools`: puppeteer-core, axe-core and the saved text of every source that was read.

## Decisions

- The owner asked for less cleverness than GOAL.md section 6 allows: no catchphrases, no quips as one-liners, no paragraphs that explain how careful the site is. That wins. One-liners are now plain facts with a source.
- `tools/read.mjs` says it is a program. Sites that refuse programs are not read another way, which rules out the Wood Library-Museum, the Royal College of Anaesthetists, Springer, JAMA and some others. Claims that rested on them get another source or go.
- Terms and events are rows on one page each, with an anchor for every row. They have ledgers but no pages of their own, because a page with two sentences on it helps nobody.
- The word range covers the one-liner and the body together.
- Each quote in the ledger is matched by a program against the saved text of the page. Nobody types "checked" by hand.

## Gates that were changed, and why

None.

## Old faults

| Fault | What | Closed by |
| --- | --- | --- |
| 1 | Sources hang on the entry | |
| 2 | Sources read through a summary | |
| 3 | Weak sources, the ether screen entry | |
| 4 | Case files not on records | |
| 5 | Every page behind a # | |
| 6 | No violet or green drugs | |
| 7 | One survey behind the map | |
| 8 | Missing fields, narrow history | |
| 9 | No About, corrections or method | |
| 10 | No pictures | |

# etherscreen.net

A history and reference site about anesthesiology. Drugs, people, a short list of kit, case files, a timeline, terms and slang, access, and death rates. Work goes on the `main` branch. The public site builds from `live` only on an owner approved release.

It is a static site. `node build.mjs` turns the files in `data/` and `evidence/` into finished pages in the folder dist. There is nothing to install. The dist folder is not kept in git, so run the build after a fresh clone. `node build.mjs --serve` builds and then serves it at http://localhost:8080.

The full brief is `GOAL.md`. The state of the work is in `PROGRESS.md`, the leads in `BACKLOG.md`, and what only the owner can do in `NEEDS-OWNER.md`.

## Where things are

- `data/` holds everything a reader reads. `drugs.js`, `people.js`, `kit.js`, `techniques.js`, `ideas.js`, `cases.js`, `places.js`, `documents.js`, `culture.js`, `myths.js`, `countries.js`, `fields.js`, `job.js`, `hard.js`, `events.js`, `terms.js` and `news.js` are the entries. `causes.js` holds the case categories. `sources.js` holds every link under a short key, with a grade from A to D. `pictures.js` lists the files in `img/` used on entries, with dimensions, alt text, captions, credits, licenses and source pages. `figures.js` holds the numbers in the charts. `workforce.js` holds the numbers behind the map and `world.js` the country outlines, made by `tools/make-map.mjs`. `site.js` holds the pages about the site itself. `old-links.json` maps the old # addresses to the new ones.
- `evidence/` holds one ledger per entry: each sentence, its source, an exact quote and the date. It is not published.
- `js/` holds the scripts that run in the reader’s browser, `css/site.css` is the look, `css/drug.css` is what only the drug pages need, `img/drape.webp` is the cloth and the bar in the header, made by `tools/make-drape.sh`, and `fonts/` holds the one font.
- `tools/` holds the workshop:
  - `tools/lib.mjs` says what the sections are and holds the style rules
  - `tools/read.mjs` opens a source and keeps its text, `tools/fulltext.mjs` searches old books, and `tools/entry.mjs` checks, writes and verifies entries
  - `tools/news.mjs` is the daily news check, and `tools/news-test.mjs` tries to fool it
  - `tools/links.mjs` asks every source whether it still answers, and `tools/online.mjs` runs that and the quote check in one go on a machine that can open websites
  - `tools/ENTRY-FORM.md` describes the form for writing entries and `tools/RESEARCH-BRIEF.md` is the brief for a research helper
  - `tools/views.mjs`, `tools/views-extra.mjs` and `tools/card.mjs` draw the pages and the preview cards. A card is the page’s title on `tools/card-cloth.png`, with letters from `tools/glyphs.json`, made by `tools/make-glyphs.mjs`
  - `tools/make-icons.py` makes the ground of the cards, `favicon.svg` and the phone icon from the full size render that `tools/make-drape.sh` leaves in its work folder
  - The optional local script tools/make-waves.mjs (untracked) draws waveforms and writes their data and evidence files.
  - `tools/structure.mjs` fetches the structure of a drug from PubChem into `data/structures.js` and draws it, and `tools/ring-layout.py` lays sugammadex out as an open ring. `check.mjs` counts the atoms of each drawing against its formula
  - `tools/make-drape.sh` makes the header’s cloth: `tools/drape-sim.mjs` hangs a sheet from the bar, `tools/drape-render.py` lights it with Blender’s path tracer, and `tools/drape-pack.py` packs the picture and the pose. `js/drape.js` lays the same cloth over the picture as a live one that can be pulled. The picture stays for readers without scripts or WebGL 2, or with reduced motion
  - `tools/review.mjs` draws random claims for a review and keeps the log in the folder reviews
  - `tools/browser.mjs` runs the browser checks
  - `tools/preview.mjs` packs every page into a phone preview for a viewer with no real addresses, and `tools/preview-check.mjs` tries it at 320, 390 and 400 pixels

## Drug numbers

The figures are on `main` and `live`. No anesthesiologist has read them yet. Run `node tools/numbers.mjs import ~/Downloads/drug-numbers-ten.json` with the current file name. This replaces `data/numbers.js` and `evidence/_numbers.json` and adds new addresses to `data/sources.js`. Run `node tools/links.mjs` for new addresses. The importer reports ignored keys. Review any spec sheet differences in `NEEDS-OWNER.md`.

`tools/number-views.mjs` builds the comparisons and static sort orders. `tools/drug-view.mjs` builds the drug pages. `data/number-text.js` holds what those pages say in place of the import’s working notes, one row per route where a figure has several, the wording of each disagreement, and under `values` the figures worded by hand. After an import `check.mjs` asks for that file to be read again. `node tools/drug-pages-check.mjs <older build>` holds the drug pages against an older copy of `dist/`, with `--lists` for every merged or reworded line and `--shots <folder>` for screenshots. The open data files keep the original figures, units and quotations. In numbers, only the studied text may describe what subjects received. Gate 2 checks quotes against the same saved pages as the entry ledgers and reports study doses outside their field.

## Add or change an entry

1. Write it in the form that `tools/ENTRY-FORM.md` describes, in a scratch file.
2. `node tools/entry.mjs check file` opens every source and looks for each quote. `node tools/entry.mjs add file` does that and then writes the entry and its ledger.
3. Run `node check.mjs`, `node build.mjs` and `node goal.mjs`.

## The daily news check

`.github/workflows/news.yml` runs every morning on GitHub’s computers. It reads three FDA feeds and PubMed, and works from `live`. Claude gets the text of the pages it kept, with no tools and no access to the repository, and may write one item or none. `tools/news.mjs` then refuses an item with a quote that is not on the page, a number, name or drug that its quotes do not hold, a dropped “not” or “may”, a dose, or advice. A second Claude reads each sentence against its quotes. What is left is checked once more in a part that never sees Claude’s key, built, and run through the gates that need no browser.

- For two weeks from the first item, and until the owner has said yes to one, every item is a pull request to `live`. Merge puts it on the site. Close turns it down for good.
- After that it publishes by itself. Anything with a person, a death, the law or misuse in it still waits.
- Each item is its own file in `data/news/` with its ledger in `evidence/`. `node tools/news.mjs undo <name>` takes one off, and so does Run workflow with the name in the undo box.
- It then merges `live` into `main`. So fetch before you push, and never write its items into `data/news.js`.
- GitHub reads the clock from the workflow file on `main`. Change that file in both places.
- It stops at three items in seven days, and while three wait for a yes.
- `node tools/news.mjs test` tries it on saved pages and on items made to fool it.

## Checks

`node check.mjs` checks the data. `node goal.mjs` prints the 16 gates of `GOAL.md` section 10, and `node goal.mjs --selftest` shows that each gate catches a planted fault. The browser gates need Chrome and two packages kept outside the repo. The top of `tools/browser.mjs` says how to set them up.

## House rules

- History and reference only. No medical advice. Standard published doses are allowed in the dose part of a drug, each on a grade A source.
- No claim without a source that was opened and quoted in the ledger. If two sources disagree, say so in `disagree`.
- Selective, not exhaustive. It is not a catalog of gas machines.
- Dry voice, short sentences, no dashes as punctuation, no catchphrases.

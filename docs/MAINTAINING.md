# etherscreen.net

A history and reference site about anesthesiology: drugs, people, kit, case files, a timeline, terms and slang, who has access to anesthesia, and death rates.

It is a static site with nothing to install. The texts are in `data/`, and one command turns them into finished pages.

```
node build.mjs            makes the site in the folder dist
node build.mjs --serve    the same, then shows it at http://localhost:8080
node check.mjs            looks for mistakes in the data
```

To rebuild on every save while you edit:

```
node --watch-path=data --watch-path=js --watch-path=css --watch-path=tools build.mjs --serve
```

Work goes on the branch `main`. The public site builds from `live`, and only the owner decides on a release.

## I want to change …

| What | Where |
| --- | --- |
| The text or a fact of an entry | `node tools/entry.mjs edit drug-ether`, or the file in `data/` and then `node tools/entry.mjs sync` |
| A new entry | Write it as `tools/ENTRY-FORM.md` describes, then `node tools/entry.mjs add file` |
| A term or a date on the timeline | `data/terms.js`, `data/events.js`, then `node tools/entry.mjs sync` |
| The label or address of a source | `data/sources.js` |
| About, corrections, what changed, disclaimer and the other texts on the site itself | `data/site.js` |
| The menus, the footer, the site name | `tools/pages/shell.mjs` |
| How a page is put together | `tools/pages/`, one file for each kind of page |
| Colors, type, spacing | `css/site.css` for every page, `css/drug.css` for the drug pages, `css/list.css` for the lists, the timeline, the drug numbers and Compare, `css/map.css` for the access map, `css/feed.css` for the feed as a browser shows it |
| Search, menus on a phone, link previews, the light and dark switch | `js/site.js` |
| Sorting and filtering a table, and the address that keeps both | `js/table.js` |
| What the search understands by LMA, MH or RSI | `data/abbreviations.js` |
| The access map, Compare, the front page of the day | `js/map.js`, `js/compare.js`, `js/home.js` |
| The words around a drug figure | `data/number-text.js` |
| The numbers in the charts and on the map | `data/figures.js`, `data/workforce.js` |
| A picture and its caption | `img/` and `data/pictures.js` |

### How a text looks in data/

One sentence on each line, an empty line between paragraphs. The line breaks do not show on the page.

```
body: `
  The first sentence, with a link to [[drug-ether|ether]].
  This one is in the same paragraph.

  This one starts the next.
`,
```

A link gives the kind and the id of the entry, then the words to show. Short texts may stay on one line in quotes.

### Why a text needs `sync`

Every sentence has its source and an exact quote in `evidence/`, in one file for each entry. `check.mjs` fails when the two differ. `node tools/entry.mjs sync` copies your new wording over and prints each changed sentence with its quote, so that you can see whether the quote still says it. A sentence without a source stays out until you add one with `edit`. In that form the evidence stands under the sentence:

```
Used on a patient for the first time in 1964.
  = ket | the first human anesthetic dose was administered on August 3, 1964
```

### After a change

1. `node check.mjs` and `node build.mjs`.
2. `npx prettier@3 --write .` if you changed code or styles. It leaves `data/` alone.
3. `node goal.mjs` prints the 16 gates before a release. Some open Chrome and take minutes.

## What is in data/

| Files | What they hold |
| --- | --- |
| `data/drugs.js`, `data/people.js`, `data/kit.js`, `data/cases.js`, `data/techniques.js`, `data/ideas.js`, `data/fields.js`, `data/job.js`, `data/places.js`, `data/documents.js`, `data/culture.js`, `data/myths.js`, `data/hard.js`, `data/countries.js` | Entries, each with a page of its own |
| `data/terms.js`, `data/events.js`, `data/news.js` | Rows that share a page |
| `data/causes.js` | The categories of the case files |
| `data/abbreviations.js` | Abbreviations and the words the search box looks for in their place |
| `data/sources.js` | Every source under a short key: label, address, grade from A to D |
| `data/open-data.js` | The open data: title, version and DOI, and for each table its license or owner and the meaning of each column |
| `data/same.js` | The sources that are one document at two addresses. They count once in the header and on the Sources page |
| `data/pictures.js` | The files in `img/` with alt text, caption, credit and license |
| `data/figures.js`, `data/workforce.js` | The numbers in the charts and behind the map |
| `data/number-text.js` | What the drug pages say in place of the working notes of the import: routes, the wording of a disagreement, and under `values` the figures worded by hand |
| `data/site.js` | The pages about the site. `archived: true` takes one off the site and keeps its text |

Made by a program, so do not edit them by hand:

| File | Made by |
| --- | --- |
| `data/numbers.js` | `node tools/numbers.mjs import file` |
| `data/structures.js` | `node tools/structure.mjs get id number` |
| `data/waveforms.js` | `node tools/make-waves.mjs` |
| `data/world.js` | `tools/make-map.mjs` |
| `data/news/` | The daily news check |
| `data/old-links.json` | Kept from the first version of the site, for its old # addresses |

## Drug pages with more to say

/drugs/propofol/ is the gold standard, and the other drug pages are being brought up to it. `node tools/gold.mjs` lists which ones are there. A box may be empty only when `evidence/_study-searches.json` says what was opened and why nothing was written, and `--selftest` plants faults. The template keeps the same boxes and names, with a few more for what else there is to say (owner’s decision, December 30, 2026). No quizzes, reading levels, pearls or “high yield”, and no list of section links. A drug without an entry in `data/study.js` has only the usual boxes. The sentences in `STUDY` stay out of Compare, Drug numbers, search and the public JSON and CSV.

`STUDY_NOTES` in `data/study.js` holds the title of the box on a drug’s own major hazard (`hazard`) and a line beside the dose that leads to “Where the sources disagree” (`dose`). Propofol’s hazard box keeps its older address `pris`. The drawing of falling plasma levels appears only for a drug with both sentences `early-fall` and `long-fall`.

The keys of `sections` in `tools/pages/drug.mjs` are the addresses of the boxes in reading order, and `shared` says which stand side by side. A box with no text is left out. Everything is drawn in page order, so the footnotes count up.

### The sentences

- The order in `STUDY` is the order on the page. Sentences of a section run on in one paragraph until one has `para: true`. Write them so that they read as prose.
- `section: "glance"` puts a sentence in the Summary. Nothing is folded away, warnings least of all.
- `related` names a case or myth by its full id. It becomes “See also” at the foot of the box.
- Organ rows use `label`, `direction`, `text`, optional `observation` for a measurement, and `context`. Choose `group` from `organ` for a drug effect, `drug` for altered handling or `pregnancy`. Copy direction, observation and context into the evidence row.

These pages preload a subset of the existing Archivo face with the letters of the masthead and of all drug names. When adding a drug with a new letter, regenerate it. The current file was made with FontTools and Brotli outside the build.

```
pyftsubset fonts/archivo-800.woff2 --text='.ABCDEFGHIKLMNOPRSTVXabcdefghiklmnoprstuvxyz ' --flavor=woff2 --output-file=fonts/archivo-study.woff2
```

### Study citations

Put public page, table and section references in `STUDY_LOCATORS` in `data/study.js`, keyed by drug and source. Keep exact excerpts in the ledgers. The source number is shared, but each marker links to its own return address within the source item. CSS shows the return link for the active fragment. The study test follows repeated references with and without JavaScript at 320 pixels.

### Safety and dosing

The propofol dose keeps its original sentences and units. In the drug ledger the first row of each dose paragraph carries a display `heading` and a qualification in `note`. The note cites the paragraph's grade A evidence. Keep product and revision discrepancies visible in `disagree`.

`tools/study-safety.mjs` checks the dates and evidence for study notes and dosing, including supplemental quotes. The study browser test checks the printed units, citation destinations, review notices and visibility of warnings. Clinical review remains outstanding.

### Adding claims

`node tools/study.mjs check file` and `add file` do steps 1 and 2 from one text file for each drug, together with the doses and the figures. `tools/STUDY-FORM.md` describes the form and `tools/STUDY-BRIEF.md` is the brief for a research helper. `node tools/study.mjs show ketamine` prints a drug that is there.

1. In `STUDY`, use the permanent drug id as key. Each sentence has a unique lowercase `id` (letters, digits, hyphens), a `section`, a short plain-text `text` and one `source` key from `data/sources.js`. Its address is #study-ID. The sections dose, related and sources are written by the generator.
2. Open the current primary or authoritative source. Verify the wording, including the heading, population, route and timing. Omit unsupported claims. In the corresponding study ledger (see `evidence/study-propofol.json`), put the claim id in `part`, use type `claim`, repeat the exact text and source key and supply an exact quote of at most 25 words and the actual verification date as `checked` in YYYY-MM-DD format. Extra excerpts from that source go in `also`. The page gives the latest of these dates. No date, automated check or commit establishes clinician review. Document the reviewer, date and precise scope before changing a review notice.
3. To move an existing cited sentence, set `section` on its ordinary drug ledger row. Only body or works rows can move, to adverse, indications or chemistry. Keep the original text and citations. Keep adjacent sentences together when one depends on another. Leave doses solely in the original dose field with grade A evidence and retain the review warning. Check moved rows again after entry edits.
4. Run the checks below from the repo root with the browser dependencies described below. Read any sync output against the quotes. Check the keyboard, source returns, print and the older drug with no dose. Compare the generated drug exports and Compare data against a baseline. The last command limits the browser checks to two pages. Omit PAGES for the full run.

```
node tools/entry.mjs sync
node check.mjs
node build.mjs
node tools/study-test.mjs
PAGES=drugs/propofol/index.html,drugs/tsusensan/index.html OLD=1 node goal.mjs
```

## The rest of the repo

- `evidence/` holds the sources and quotes behind each sentence. It is not published.
- `js/` runs in the reader’s browser and `fonts/` holds the one font.
- `reviews/` keeps the logs of the reviews. `docs/log.md` keeps the notes of earlier sessions.
- `GOAL.md` is the full brief, `PROGRESS.md` says where the work stands, `BACKLOG.md` holds the leads, `NEEDS-OWNER.md` lists what only the owner can do, and `AGENTS.md` has the rules for coding agents.

| Tools | What they do |
| --- | --- |
| `tools/pages/` | The page templates. `tools/pages/index.mjs` lists them |
| `tools/lib.mjs` | Reads the data, names the sections and holds the style rules |
| `tools/entry.mjs`, `tools/ENTRY-FORM.md` | Changes entries together with their evidence |
| `tools/read.mjs`, `tools/fulltext.mjs`, `tools/RESEARCH-BRIEF.md` | Opens a source and keeps its text, searches old books, and the brief for a research helper |
| `tools/links.mjs`, `tools/online.mjs` | Asks every source whether it still answers. The second also checks the quotes and **pushes to `main` by itself** |
| `tools/numbers.mjs`, `tools/drug-pages-check.mjs` | Imports the drug numbers, and holds the drug pages against an older build |
| `tools/structure.mjs`, `tools/ring-layout.py` | Fetches and draws the structure of a drug. The second lays sugammadex out as an open ring |
| `tools/card.mjs`, `tools/card-cloth.png`, `tools/glyphs.json`, `tools/make-glyphs.mjs` | The preview card of each page, its cloth and its letters |
| `tools/make-drape.sh`, `tools/drape-sim.mjs`, `tools/drape-render.py`, `tools/drape-pack.py` | The cloth in the header: hung, lit with Blender and packed. `js/drape.js` lays a live one over the picture |
| `tools/make-icons.py` | The ground of the cards and the icons. It still draws the old `favicon.svg` |
| `tools/news.mjs`, `tools/news-test.mjs` | The daily news check, and a test that tries to fool it |
| `tools/study.mjs`, `tools/STUDY-FORM.md`, `tools/STUDY-BRIEF.md` | Writes the longer part of a drug page with its evidence, and the brief for a helper |
| `tools/gold.mjs` | Which drug pages have the depth of propofol |
| `tools/study-draw.mjs` | Run with a seed and drug ids. Writes the batch review to standard output, including every dose, figure, numerical study claim and up to 20 other study claims per drug. |
| `tools/review.mjs` | Draws random claims for a review and logs the answers. `--study` adds claims from the longer drug pages, `--only` draws from some drugs |
| `tools/header-test.mjs` | Holds the count line in the header against `data/` on every page, and measures it at four widths |
| `tools/open-data.mjs`, `tools/open-data-test.mjs` | Packs the open data for Zenodo with its license, dictionary and citation, and opens the package to check every file |
| `tools/browser.mjs` | The checks that need Chrome |
| `tools/preview.mjs`, `tools/preview-check.mjs` | Packs the site into a phone preview, and tries it at three widths |
| `tools/make-waves.mjs` | Holds the drawings, sentences and quotes of the Waveforms page, and writes its data file and a ledger for each drawing |

## Setting up a machine

- Node 22 or newer and git. `pdftotext` (from poppler) for sources that are PDFs.
- For the checks in a browser: `mkdir -p ~/.etherscreen-tools && cd ~/.etherscreen-tools && npm install puppeteer-core axe-core`. On a machine with no Chrome add `@sparticuz/chromium`. The top of `tools/browser.mjs` says more.
- The text of each source is kept in the cache folder inside that tools folder, which is not in git. A machine without it reports quotes as “not on this machine”. If a machine cannot reach the web, `--offline` with `check` or `add` keeps a quote with the mark `unmatched`, and `node tools/entry.mjs verify` settles it later.

## Checks

`node goal.mjs` prints the 16 gates of `GOAL.md` section 10, `node goal.mjs --only=9,10` runs some of them, and `node goal.mjs --selftest` shows that each one catches a planted fault. Run `node build.mjs` first, because the gates read its output.

`node tools/drug-pages-check.mjs folder` compares the drug pages with an older copy of the build. `--lists` prints every merged or reworded line and `--shots folder` takes screenshots.

## Drug numbers

Propofol uses the endpoint keys in `timing` in `tools/numbers.mjs`. Its former onset, duration and half_life keys have changed. Keep the time unit in `unit` and the conditions in `context`. All three views append that context to the figure, including after a wording change. The import check requires context for infusion awakening and terminal half-life. Preserve the matching quotes in `evidence/_numbers.json`.

Numbers keeps the old half-life address in name order. The Timing column and the separate Compare rows are descriptive. Other drugs retain the half-life their sources report, including any qualifications and disagreements. A converted sorting value in an older export does not establish comparability. Only clearance, steady-state distribution volume and protein binding are candidates for ranking, subject to the unit, study and class checks in `tools/pages/numbers.mjs`.

The claims `early-fall` and `long-fall` say in words what the propofol drawing shows. Its lines have no calibration. Run `node tools/pk-test.mjs` after building to check the drawing and the three views.

`node tools/numbers.mjs import file` replaces `data/numbers.js` and `evidence/_numbers.json` and adds new addresses to `data/sources.js`. It reports the keys it ignores and lists differences from the facts of a drug in `NEEDS-OWNER.md`. Run `node tools/links.mjs` for the new addresses. `check.mjs` then asks for `data/number-text.js` to be read again. The open data files keep the original figures, units and quotations. In numbers, only the studied text may describe what subjects received.

## The open data

The page /data/ gives out 20 tables. 18 are under CC BY 4.0, the entry texts inside them included, and `numbers` and `workforce` are not, because their contents belong to others. `data/open-data.js` says which is which and why. A new table, or a new column in an old one, needs its line there, or gate 16 fails.

`build.mjs` writes `CITATION.cff`, `docs/DATA-DICTIONARY.md` and the Zenodo steps in `NEEDS-OWNER.md` from that file. Do not edit those three by hand. `README.md`, `LICENSE`, `LICENSE-DATA` and the page in `data/site.js` are written by hand. Gate 16 reads the names of the tables out of each of them and out of the package, and fails when one disagrees.

`node tools/open-data.mjs` builds the site and packs the open tables in `release/`, which is not in git. `node tools/open-data-test.mjs` does the same and checks the result. Neither uploads anything. Once the owner has a DOI, it goes in `doi` in `data/open-data.js` and nowhere else. Change `version` and `date` there when a new package goes out.

## The daily news check

`.github/workflows/news.yml` runs every morning on GitHub’s computers. It reads three FDA feeds and PubMed, and works from `live`. Claude gets the text of the pages it kept, with no tools and no access to the repository, and may write one item or none. `tools/news.mjs` then refuses an item with a quote that is not on the page, a number, name or drug that its quotes do not hold, a dropped “not” or “may”, a dose, or advice. A second Claude reads each sentence against its quotes. What is left is checked once more in a part that never sees Claude’s key, built, and run through the gates that need no browser.

- For two weeks from the first item, and until the owner has said yes to one, every item is a pull request to `live`. Merge puts it on the site. Close turns it down for good.
- After that it publishes by itself. Anything with a person, a death, the law or misuse in it still waits.
- Each item is its own file in `data/news/` with its ledger in `evidence/`. `node tools/news.mjs undo <name>` takes one off, and so does Run workflow with the name in the undo box.
- It then merges `live` into `main`. So fetch before you push, and never write its items into `data/news.js`.
- GitHub reads the clock from the workflow file on `main`. Change that file in both places.
- It stops at three items in seven days, and while three wait for a yes.
- `node tools/news.mjs test` tries it on saved pages and on items made to fool it.

## House rules

- History and reference only. No medical advice. Standard published doses are allowed in the dose part of a drug, each on a grade A source.
- No claim without a source that was opened and quoted in the ledger. If two sources disagree, say so in `disagree`.
- Selective, not exhaustive. It is not a catalog of gas machines.
- Dry voice, short sentences, no dashes as punctuation, no catchphrases.

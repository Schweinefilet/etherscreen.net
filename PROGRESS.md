# Progress

The memory of the work described in GOAL.md. Read this first, then `BACKLOG.md`.

## Where it stands, December 25, 2026

M0 is done and tagged `m0`. M1 is under way and far from done. The page build that belongs to M2 already works. M3 to M10 have not been started. No later tag exists, because no later milestone is complete.

`node goal.mjs`, run for the commit that closed gate 3 (2fd90b8) after `node build.mjs`:

```
PASS   1 Data          All good. 42 drugs, 25 people, 6 kit, 15 case files, 72 events, 15 terms, 259 sources.
FAIL   2 Ledger        163 to fix. 285 claims and 1 voice sentences. 0 quotes matched word for word against the page, 408 not on this machine
PASS   3 Sources       88 entries, 0 excused
FAIL   4 Backlog       360 to fix. 342 leads. drug 42/75, person 25/60, kit 6/16, case 15/30, tech 0/16, idea 0/14, field 0/11, job 0/9, place 0/20, doc 0/25, myth 0/14, culture 0/18, hard 0
FAIL   5 Old faults    18 to fix. 0 of 25 people worked mainly in the United States or Britain
PASS   6 Addresses     88 pages, 254 old links (62 s)
FAIL   7 Links         259 to fix. 17151 internal links. Sources:
FAIL   8 Web of links  89 to fix. 231 links between 88 entries
PASS   9 Browser       265 pages opened at 3 widths, light and dark, 1590 times in all
PASS  10 Access        34 pages of every type, then the keyboard walk
PASS  11 Weight        heaviest entry page 97 KB (drugs/ether/index.html)
FAIL  12 Style         28 to fix. 8,958 words
PASS  13 Pictures      0 pictures, shown 0 times
FAIL  14 People        45 to fix. 0 living or recently dead people in 15 cases
FAIL  15 Review        1 to fix.
PASS  16 Site pages
GATES 8/16 PASS
```

Gate 13 passes only because there are no pictures yet.

`node goal.mjs --selftest` ended with `SELFTEST 16/16 CAUGHT`.

## M1 repair log

- December 25, turn 1. Started on the fetched tip 37e31f6. PubMed 20693870 returned its abstract with access to the private tools cache. All 18 existing screen quotes matched here.
- Safety pass before integrating the first six drugs. Removed weapon details from the Moscow case and timeline. Both now rest on the judgment. Pancuronium now covers the early trial and drug history. Retired the unused citations to the composition study and execution article. No entry was removed. An Irish license withdrawal alone cannot establish global status. Use the new Not confirmed status where current use is unclear.
- Case lists now round trip as JSON through the entry tool. Coordination of care is the first cause. Finish the categories as records are read. Site pages now say checks are in progress. The first browser run saw only 189 files after a 265 page build. Rebuilding restored all 265. Check the file count before reading a result.
- `b22590e` added the build and site pages. Gate 6 passed on all 254 old links. No milestone review yet.

- First drug batch. Repaired tsusensan, morphine, ether, nitrous, chloroform and cocaine. Read the helper quotes in their original context and verified with the entry tool. The name in Hanaoka’s case report was Mafutsusan. Keep the id tsusensan. Use that name and the JSA source when repairing his profile and event. The Hektoen student essay now has grade D. Ether still has limited use. Long’s date is his own case. The Australian timeline describes an earlier dental case. The FDA record for Goprelto dates to 2017. No universal claim about approval of all nasal products.
- Score after this batch was 7/16. Gate 10 now walks the ether footnotes. The complete run opened 265 pages 1,590 times. Gate 2 has 170 missing ledgers and 209 quotes matched. A second short build produced 207 files. The next run restored 265. Investigate concurrent builds and verify actual pages before reporting success.

- Second drug batch (`2eeb102`: procaine, cyclopropane, thiopental, trichloroethylene, tubocurarine, lidocaine), reviewed on December 25 in the cloud. Every sentence was read against its stored quote. Five sources were opened again and agreed (McGill, the Canadian society, the Science Museum, the Norwegian history, the Association of Anaesthetists). Others could not be opened from there (PubMed, the Royal Society of Chemistry, Érudit, the end of the Mayo page and of the Australian timeline). Changed: the two accounts of who gave the curare in Montreal are now both told, a German license date for procaine was cut because it is not the date the drug arrived, “origin” no longer mixes places with plants, and the German survey has its year.
- One-liners and closing jokes on drugs, people, kit, cases, terms and events are now plain facts taken from the entries’ own text. They have the entry’s sources but no claim-level quotes until each entry is repaired.
- Rapacuronium and cipepofol rewritten with ledgers, on grade A papers and the US regulation. That closed gate 3. Their quotes are marked `unmatched` because this machine cannot open websites. Run `node tools/entry.mjs verify` on one that can.
- The owner follows on a private preview. After each batch: `node tools/preview.mjs folder`, `node tools/preview-check.mjs folder`, then publish the folder to the same private page.
- Work stops at each newly passing gate until the owner says go. Score: 8/16 (1, 3, 6, 9, 10, 11, 13, 16).

## Done

- The 16 gates and their self-test, the entry tool, the source reader and the research brief.
- The ether screen entry (`kit-screen`), rebuilt on seven sources with a full ledger. All 18 quotes match locally.
- The build: a page for every entry, footnotes, search, preview cards, preview images, compare, family trees, reports, country pages, feed, sitemap, open data, print, redirects from the old # addresses. 265 pages.
- The pages about, method, corrections, changes, disclaimer and data.
- Two names were taken out by the owner’s decision: the nurse in `case-murphey` and the girl in `case-sudbury`. Do not put either back, in text, titles, sources or addresses. Five sources whose addresses hold the nurse’s name were dropped for that reason.

## Half done, and in which files

- `data/cases.js`, `data/events.js`, `data/sources.js`: the 15 case files were corrected on December 25 in a separate check that read the sources through a tool that summarizes. The corrected text is in. All except Moscow still need a ledger, a cause, a field and a list of people, so gates 2, 5 and 14 fail on it.
- `case-murphey`: some sentences rest on the five dropped sources, so its three listed sources do not back every sentence. Not backed yet: the powder and liquid warning, the second nurse’s testimony, the hospital’s silence, the anonymous tip, the 2019 change to the death record, the first charge, the license, the 2025 appeal and the end of probation. Find sources without the name in the address, or cut. The federal inspection report `cmsVandy` is grade A and covers the scan, the override, the drug, the monitoring and the medical examiner.
- `tools/views-extra.mjs`: the Access and Death rates pages have lost their old prose, which was full of remarks about method. New text belongs in data/pages.js as entries `access`, `mortality` and `labels`, with ledgers. That file does not exist yet.
- `js/map.js` can show doctors, everyone, or the change since 2016, but `data/workforce.js` holds a 2016 figure only where the new survey has none.

## Not reviewed, treat as unproven

- All drugs except those in the M1 repair log (15 of 42 have ledgers). Three helpers were checking them on another machine. The one with drugs 15 to 28 stopped partway, and nobody reviewed its output. None of that earlier work is in the repo.
- The 25 people, the five kit entries other than the screen, the 72 events, 15 terms and 5 news items. Some closing jokes may be left in the texts. The owner wants them gone.

## The next three steps

1. Repair the 42 drugs in `data/drugs.js`, about six at a time, through `tools/entry.mjs`: open the sources, write plain text, add spec sheets where a source gives them. Next are neostigmine, xenon, succinylcholine, halothane, bupivacaine and methoxyflurane.
2. Do the same for people, kit, cases, terms, events and news. Give each case a cause (data/causes.js), a field and a list of the people it names.
3. Write the check that fills evidence/_links.json (gate 7: each source answered, archived or gone, with a date), run the M1 review of 40 claims, fix the misses, tag `m1` and go on to M2.

## Setting up a machine

- Node 22 or newer. `pdftotext` (from poppler) for sources that are PDFs. git.
- For the browser gates: `mkdir -p ~/.etherscreen-tools && cd ~/.etherscreen-tools && npm install puppeteer-core axe-core`. On a machine with no Chrome add `@sparticuz/chromium`.
- `tools/browser.mjs` looks for Chrome at the path in `CHROME`, then at the usual Mac and Linux places, then uses that package. `ETHERSCREEN_TOOLS` moves the tools folder.
- `tools/read.mjs` needs plain access to the web. The text of each source is kept in the cache folder inside the tools folder, which is not in git. A machine without it reports quotes as “not on this machine”.
- Run `node build.mjs` after a clone. The dist folder is not in git, because the home page changes with the day.

## How the work goes

1. Write entries in the form described in `tools/ENTRY-FORM.md`, in a scratch file.
2. `node tools/entry.mjs check file` opens every source and looks for each quote word for word. Fix what it lists.
3. `node tools/entry.mjs add file` writes `data/` and `evidence/`.
4. `node build.mjs`, `node goal.mjs`, commit, push.

Helpers get `tools/RESEARCH-BRIEF.md`. No more than three at a time. Check their quotes before their work goes in.

If a machine cannot reach the web from its shell, `--offline` with `check` or `add` keeps each quote with the mark `unmatched`. Gate 2 fails on those until `node tools/entry.mjs verify` has found the words on the page.

## Sites that refuse programs

The Wood Library-Museum, the Royal College of Anaesthetists (rcoa.ac.uk), link.springer.com, jamanetwork.com, nature.com BMJ and NCBI Books and some others. Do not go around them. 32 cited sources are at the Wood Library-Museum alone, and the claims that rest on them need another source or have to go. What does answer programs: the National Library of Medicine’s own service for PubMed and PMC (`tools/read.mjs` uses it), Europe PMC search and archive.org.

## Decisions

- The owner asked for less cleverness than GOAL.md section 6 allows: no catchphrases, no quips as one-liners, no paragraphs that explain how careful the site is. That wins. One-liners are now plain facts with a source.
- Terms and events are rows on one page each, with an anchor for every row. They have ledgers but no pages of their own, because a page with two sentences on it helps nobody.
- The word range covers the one-liner and the body together.
- Each quote in the ledger is matched by a program against the saved text of the page. Nobody types “checked” by hand.
- The dist folder was taken out of git on December 25.

## Gates that were changed, and why

- Gate 2 is stricter: a quote marked `unmatched` counts as a fault.
- `check.mjs` was rewritten for the new layout. It read index.html, which the build replaced, and it knew only the first sections. It now checks every section and holds the full style rules.
- The old links in gate 6 are opened six at a time. The check on each is the same.

## Old faults

| Fault | What | Closed by |
| --- | --- | --- |
| 1 | Sources hang on the entry | |
| 2 | Sources read through a summary | |
| 3 | Weak sources, the ether screen entry | |
| 4 | Case files not on records | |
| 5 | Every page behind a # | b22590e |
| 6 | No violet or green drugs | |
| 7 | One survey behind the map | |
| 8 | Missing fields, narrow history | |
| 9 | No About, corrections or method | b22590e |
| 10 | No pictures | |

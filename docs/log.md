# Log

The old notes of PROGRESS.md, moved here on December 26, 2026 as they were. They say what was done, not what comes next. File names and commands are the ones of their time: the page templates `tools/views.mjs`, `tools/views-extra.mjs`, `tools/drug-view.mjs` and `tools/number-views.mjs` are now the folder `tools/pages/`, and the branch `goal` is now `main`.

## One layout for every page, December 26, 2026

At the owner’s ask the whole site was read for uneven formatting and misplaced facts, then made uniform and released to `live`.

- Lists: one table for all kinds, the name first, then the year, the first sentence of the entry last. Every list has its one line of introduction and sorts.
- Entries: the box on the right is called Facts on every page. Long lists fold and give the number left, and nothing is cut off without a word. Teachers and students show on both people. Terms, dates and waveforms carry the same small source numbers as the entries.
- Countries: all 153 use the entry layout. One without a written history gets two sentences worked out from its figures. Figures from the 2016 survey are marked in the rankings. `fromSource` in `data/workforce.js` names the source for Japan and Tanzania.
- Drugs: every page has the same section order, also the ones without numbers. The year is the first patient or volunteer where a source gives one, which moved 17 drugs. Carfentanil and etidocaine are gone, not unconfirmed. Every restricted or gone drug has a sourced reason.
- Drug figures: `tidy()` in `tools/drug-view.mjs` gives American spelling, % and one form for each unit. `values` in `data/number-text.js` holds the 37 figures that no rule puts right. The import, its ledger and the downloads keep the words of the sources. Read `values` again after an import.
- Compare: one row order, the order of the drug page. “Not found” is only for what was looked for, and “Not listed” is for the rest.
- Timeline: the kind Failure is gone. The kinds are listed at the top of `data/events.js`.
- Sources: 1,536 labels follow one pattern, and 65 cut titles were completed.
- Errors fixed on the way are on the corrections page.
- Left as they are: entries that overlap, because ids are permanent, the groups of the menu, and routes for curare, remifentanil and gantacurium, because no source was found.
- Released to `live` at 6c21aa3. All 16 gates, the self-test and the preview check passed, and every address in the public sitemap answered.
- The ether page weighs just under 150 KB. Gate 11 reads 158 KB when the browser happens to fetch the tab icon inside the count, so run it by itself before believing a failure.

## Drug page layout, December 26, 2026

All 86 drug pages share one template, `tools/drug-view.mjs`. The order is name and facts, a Summary strip, how it works, dose, disagreements, numbers, organs, history, related and sources. The owner dropped the bar of section links and named the strip Summary.

The import and its ledger did not change. `data/number-text.js` holds the reader’s wording of 276 working notes and the Studied in column. A figure’s route is read from its own words, which misled for five figures. Their routes are set by hand under `routes`. Read that list again after an import. `tools/drug-pages-check.mjs` compares the pages with an older build and measures them.

- The drug pages have their own stylesheet, `css/drug.css`, so the other pages do not carry it. The build strips comments and indents from both stylesheets. Preview cards are looked up by the address of the link.
- At the owner’s ask the about page says who made the site in one line, and the lines on how entries were written and on the charts are gone.
- At the owner’s ask the syringe label on a drug page shows the class and the year, as on the home page, in place of Date and Initials. A line runs under the headings of the Summary.
- At the owner’s ask the heading row and the group rows of the tables have background colors of their own. The ether page is just under the 150 KB limit, so anything added to it or to the shared files needs something taken out.
- The gates stand at 16 of 16. At the owner’s ask `drug-layout` was joined into `main` and released to `live` on December 26, 2026.

## Drug numbers, corrected file, December 26, 2026

The figures are on `main` and `live`. No anesthesiologist has read them yet. The corrected import from ~/Downloads/drug-numbers-54.json replaces the ten drug sample. It added 90 sources. Removed the three unused keys dayton83, greenblatt84 and pfizerRoc. The build has 543 pages and 1,536 sources. The importer ignored file.note, file.organ_note, file.corrections, units.note, units.columns, drug.formula, drug.subclass and drug.note.

All 980 quotes survived the import and JSON export unchanged. The original review counts are in NEEDS-OWNER.md. A separate check against this Mac’s cache matched 236 and lacked the text for 744. These counts overlap the original review. The ledger now checks the supporting source for lidocaine pKa even though the value says “not found”. The importer flagged nitrous MAC because the imported text includes both atmospheres and percent.

The first board found five older cipepofol excerpts that crossed cells in Table 1 of the FDA label. Split them into exact passages without changing the entry. The four sorted tables exceeded 150 KB. Moved repeated mobile labels into CSS and checked the table with scripts off at 320 and 1280 pixels. Skipped tools/online.mjs because it pushes to main. Ran tools/links.mjs on numbers only. 1,535 sources answered and one had an archived copy. All 16 gates passed. The heaviest page was 148 KB.

## Drug numbers, first sample, December 26, 2026

This work was done on `numbers` and is now on `main` and `live`. Started from b795d11 and fast forwarded numbers to include the link checks in 323cc43.

From ~/etherscreen-numbers run `node tools/numbers.mjs import ~/Downloads/drug-numbers-54.json` with the replacement file name. Then build again. The ten drug sample has 186 rows and 148 quoted values. The boxes, static table, Compare and both downloads use the same import. MAC and blood gas appear in Numbers when present. Differences go to NEEDS-OWNER.md. Organ rows use direction. Timing uses the route in the row or its evidence, then the drug route. The four sort orders have static links. Values limited to a class sort within that class. Unranked figures follow ranked ones. Blanks come last.

The file supplied five search references without a quoted value. Kept the full bibliography. A numeric reference absent from the list was PubMed 8122251. Opened it and matched the Hoshi quote. The importer requires a saved matching record before adding a new numeric reference. Ignored file.note, file.corrections, file.organ_note, units.note, units.columns and drug.formula. Each comparison gives its own unit. The weight basis comes from the file. The existing spec sheet supplies the formula.

The original values, units and quotes stay intact. The pages keep amounts in study context. The downloads preserve the original units and quotations even where these contain amounts. Notes flagged as possible doses stay out of the downloads and page text. Gate 2 reports doses outside studied in the input. See NEEDS-OWNER.md before use.

The board went from 14 of 16 to 15 of 16. Links passed. Ledger still fails on five cipepofol quotes and 14 new findings. Three further excerpts from one bupivacaine paper were unavailable. No target changed. The self-test caught the plain line dose and all 16 original faults. Checked the ten ids in all four places, every exported value, unit, study group and quote, all four sort orders with scripts off and both widths on Numbers, propofol, sevoflurane and ether. Tested invalid imports, source collisions, optional lists, a spec conflict and repeat imports in a copy. The full browser run opened 543 pages at three widths in both themes. The heaviest entry was 144 KB.

## Current handoff, December 26, 2026

After an outside review of the live site, released to `live` on December 26, 2026 at the owner’s ask (790366c): a line under every dose says that no anesthesiologist has reviewed it. Propofol names the infusion syndrome in its text and has the label’s doses for older, sicker and younger patients and for sedation. The cipepofol entry, its event and its news item now rest on the FDA label, letter and approvals list, and Xtalks and Drugs.com are gone. The method page says what the second readers did, with 19 samples, 920 claims and 78 misses, and that they were AI models. Teasers of case files open with the summary line, so none leaves out the death. The today panel no longer says that nothing is logged. The four pages of plain text about the site run in two columns on a wide screen. About names Keith Duong, and About and Corrections give corrections@etherscreen.net, both at the owner’s ask. The new quotes were read through a tool that tidies text, so run `node tools/online.mjs` and `node tools/links.mjs` on the Mac. Gate 7 fails until then on labCyp, fdaNovel26, cypLetter and hu26.

All 16 gates passed on main. Fresh Sonnet sample 582030 found one miss in 80. The reader opened the saved source texts in four batches of 20. Fixed the propofol sentence and logged the correction at index 48 in reviews/review-2026-12-26-site-1798271622011.json. No review answers changed. The full board checked 538 pages at three widths in both themes. The heaviest entry was 142 KB. The ledger matched 9,060 quotations and reported five unavailable locally. The local waveform script is still untracked. No release to live.

Seed 767926 was unusable for scoring. The independent reader confirmed it reversed the meaning of more for all 80 rows. The log preserves those answers, including 77 flags. Its actual overstatement notes were for draw rows 13, 62 and 71. Fixed the judgments about fitness, the wartime interval and the duration of teaching. Tightened 11 other rows and citations. No credit taken for this sample. Subsequent readers get explicit boolean definitions and must open every source through the local reader.

The full board passed 15 of 16. Only gate 15 failed. Fresh Sonnet review 783749 found two wrong in 80. Fixed both in reviews/review-2026-12-26-site-1798270494709.json. Long now describes ether frolics without calling them parties. Ibn Sina gives the historical explanation without judging it. The gate counts the original two misses. The owner then authorized further independent draws until gate 15 passes.

Both earlier misses from 364514 are fixed. Pulled d6e694e after the full board. Gates 9, 10 and 16 passed on the combined checkout. Weight varied between runs, with ether at 152 KB once. Repacked all ten originals to under 9 KB each. Gates 11 and 13 passed with the heaviest entry at 142 KB. The optional local tools/make-waves.mjs remains untracked. Links checked, 1,427 answered and one archived.

Ten pictures in cfb6b4f. Source excerpts are in evidence/_pictures.json. The Ether Dome photograph was resized. Left out the Morton replica because the museum credit and the federal rights statement do not clearly agree. Site sample 78652 had seven misses. Corrected unsupported details in three fields, a job, a drug and a biography. Split 144 abbreviated quotations into verified passages and kept the original OCR in the screen quote. The reviewer used saved copies of the pages. The second sample is complete. The untracked tools/make-waves.mjs predates this work.


M1, sample seven drawn with seed 667808. Read the latest log below before using older counts. The sixth review fixes are in 51580f9. Checked the ASA timeline around 223 claims. Where the source gives only initials, a workplace, an animal study or the year of a report, the revised entries keep those limits. Added the missing years to quotes. On mobile the document links now wrap beside their section labels. The 26 documents are already in data/documents.js. Do not add docs.txt again.

Next, log the independent review of draw-m1.json. Resolve every miss and look for similar slips. With at most one wrong, tag M1. Then check the existing M2 work before its own review. Work goes on `main`. The branch `goal` was joined into it on December 26, 2026.

## Release, December 25, 2026, 11:13 PM Eastern

The owner asked for the site as it stands to go public. `live` moved from 584cc4d to 2e4d322, a plain step forward on `goal`. Gates 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 13, 14 and 16 and the preview check passed on it in the cloud (gate 2 could not match quotes there, since the saved pages are on the Mac). All 537 addresses in the public sitemap were opened afterward and answered. The commit just before the release brought the About and What changed pages up to date.

Left by the owner for the next session on his Mac:

1. Pictures (gate 5, old fault 10).
2. Reviews (gate 15). M3 had 6 wrong in 40 and M4 had 2. Those are fixed. Both need a new sample. The three rereads of the newest pages (batches 11 to 13) were cut off.
3. Waveforms, text for the access and death rates pages, and halothane in a family tree.

Also open: gate 7 wants `node tools/links.mjs` run again on the Mac for five new PubMed sources (tianRoc, delboyRapa, targHalo, fregert79, biscop00). Their PubMed records were opened in the cloud and exist. The name of the nurse in the Murphey case stood in a note in reviews/ and was taken out. Keep it out of review notes too.

This release does not cover later commits. Push to `live` again only when the owner asks.

## Historical snapshot, December 25, 2026

M0 is done and tagged `m0`. M1 waits only for its review: the first four samples of 40 claims had 5, 5, 4 and 6 wrong. Each time all were fixed and relatives were looked for. After the fourth, every sentence not yet read by a reviewer was read against the words round its quote, and all faults found were fixed. A fifth sample had 3 wrong, all fixed, so M1 is still open and needs a sixth. Drugs, people, kit, cases, techniques, ideas, places, culture and terms are over their targets. They still need links in, waveforms, family trees and their own reviews. The job, countries, fields, hard history, documents, myths and pictures are not in yet, and events need 128 more.

`node goal.mjs`, run in four parts at the same time after `node build.mjs`:

```
PASS   1 Data          All good. 86 drugs, 74 people, 16 kit, 15 case files, 17 techniques, 72 events, 81 terms, 912 sources.
PASS   2 Ledger        3420 claims and 2 voice sentences. 4611 quotes matched word for word against the page (59 s)
PASS   3 Sources       208 entries, 0 excused
FAIL   4 Backlog       161 to fix. 342 leads. drug 86/75, person 74/60, kit 16/16, case 15/30, tech 17/16, idea 0/14, field 0/11, job 0/9, place 0/20, doc 0/25, myth 0/14
FAIL   5 Old faults    4 to fix. 37 of 74 people worked mainly in the United States or Britain
PASS   6 Addresses     280 pages, 254 old links (99 s)
PASS   7 Links         41141 internal links. Sources: 1101 answered, 1 archived
FAIL   8 Web of links  130 to fix. 1008 links between 280 entries
PASS   9 Browser       461 pages opened at 3 widths, light and dark, 2766 times in all (97 s)
PASS  10 Access        46 pages of every type, then the keyboard walk
PASS  11 Weight        heaviest entry page 138 KB (drugs/sugammadex/index.html)
PASS  12 Style         39,688 words
PASS  13 Pictures      0 pictures, shown 0 times
PASS  14 People        17 living or recently dead people in 15 cases
FAIL  15 Review        3 to fix. review-2026-12-25-m1-1798234421058.json: 40 claims, 4 wrong, seed 919453
PASS  16 Site pages
```

12 of 16 pass.

## Handed over on December 25, 2026

The owner gave the work to the next agent. `live` was moved to 584cc4d at 12:43 PM Eastern on his word, and the public site was opened afterward: the cloth and the corrected pages show. Anything after that commit is on `goal` only.

The owner’s decisions so far, which win over GOAL.md:

1. Standard doses are allowed in the `dose` part of a drug, each on a grade A source. How a drug works goes in `works`.
2. The nurse in `case-murphey` and the girl in `case-sudbury` stay unnamed everywhere.
3. The line under the site name and the site description are “The ultimate anesthesiology site.” and nothing more.
4. No quips, no catchphrases, no paragraphs on how careful the site is.
5. `live` is the public site. Push there only when he asks for a release.
6. The cloth in the header belongs to another session of his, which also commits to `goal`. Fetch before each push and leave `js/drape.js` and the drape tools alone.
7. Every drug entry gets its molecular formula and its skeletal structure. It can be small, inside the existing entry, and needs no box of its own. Done for the first 42 on December 25.
8. The preview card and the tab icon looked cheap (December 25). Both were remade from the cloth of the header. The clips are gone from them too.

How structures work. `node tools/structure.mjs get <id> <PubChem number>` stores the record in `data/structures.js`, and the build draws it. `spec.formula` and `spec.form` hold the formula and the form that is drawn, each with a quote. `check.mjs` counts the atoms and fails when a drug has no structure. `node tools/structure.mjs verify` compares every record with PubChem again. Sugammadex is the one drawing whose layout is not PubChem’s, because that one folds over itself: `tools/ring-layout.py` sets PubChem’s atoms on a circle and refuses the result unless it reads back as the same isomer. The Liang paper on cipepofol says the drug has two chiral centers. The molecule has one, as PubChem shows, so that paper is not used for its form.

How cards and icons work. `tools/make-icons.py` needs the work folder of `tools/make-drape.sh`. The build sets each title on `tools/card-cloth.png` and writes a JPEG of about 100 KB. Finished cards are kept in the temporary folder of the machine, so a second build is quick. The home page’s card used to be blank because its title was empty.

## Work log, December 25, 2026, second session

- 30 drugs added, so 72 of 75. Four new label classes (vasopressor, anticholinergic, antiemetic, benzodiazepine antagonist) with colors from the Australian statement of 2017. The old source for label colors, a sample page of ASTM D4774, is gone from the web, so it was replaced.
- 32 countries have a second source for their number of doctors, from Eurostat. Its figures are older, from 2009 to 2016, and the text says so.
- `tools/ring-layout.py` now also lays out vasopressin.
- `tools/review.mjs` draws the claims for a review and keeps the log.
- Doubts kept on purpose: the lipid emulsion dose rests on a case report that repeats the American guideline. The date propanidid was withdrawn rests on one paper of 2025.

## M1 repair log

- December 25, turn 1. Started on the fetched tip d29491e. PubMed 20693870 returned its abstract with access to the private tools cache. All 18 existing screen quotes matched here.
- Safety pass before integrating the first six drugs. Removed weapon details from the Moscow case and timeline. Both now rest on the judgment. Pancuronium now covers the early trial and drug history. Retired the unused citations to the composition study and execution article. No entry was removed. An Irish license withdrawal alone cannot establish global status. Use the new Not confirmed status where current use is unclear.
- Case lists now round trip as JSON through the entry tool. Coordination of care is the first cause. Finish the categories as records are read. Site pages now say checks are in progress. The first browser run saw only 189 files after a 265 page build. Rebuilding restored all 265. Check the file count before reading a result.
- `dced840` added the build and site pages. Gate 6 passed on all 254 old links. No milestone review yet.

- First drug batch. Repaired tsusensan, morphine, ether, nitrous, chloroform and cocaine. Read the helper quotes in their original context and verified with the entry tool. The name in Hanaoka’s case report was Mafutsusan. Keep the id tsusensan. Use that name and the JSA source when repairing his profile and event. The Hektoen student essay now has grade D. Ether still has limited use. Long’s date is his own case. The Australian timeline describes an earlier dental case. The FDA record for Goprelto dates to 2017. No universal claim about approval of all nasal products.
- Score after this batch was 7/16. Gate 10 now walks the ether footnotes. The complete run opened 265 pages 1,590 times. Gate 2 has 170 missing ledgers and 209 quotes matched. A second short build produced 207 files. The next run restored 265. Investigate concurrent builds and verify actual pages before reporting success.

- Second drug batch (`acd72de`: procaine, cyclopropane, thiopental, trichloroethylene, tubocurarine, lidocaine), reviewed on December 25 in the cloud. Every sentence was read against its stored quote. Five sources were opened again and agreed (McGill, the Canadian society, the Science Museum, the Norwegian history, the Association of Anaesthetists). Others could not be opened from there (PubMed, the Royal Society of Chemistry, Érudit, the end of the Mayo page and of the Australian timeline). Changed: the two accounts of who gave the curare in Montreal are now both told, a German license date for procaine was cut because it is not the date the drug arrived, “origin” no longer mixes places with plants, and the German survey has its year.
- One-liners and closing jokes on drugs, people, kit, cases, terms and events are now plain facts taken from the entries’ own text. They have the entry’s sources but no claim-level quotes until each entry is repaired.
- Rapacuronium and cipepofol rewritten with ledgers, on grade A papers and the US regulation. That closed gate 3. Their quotes are marked `unmatched` because this machine cannot open websites. Run `node tools/entry.mjs verify` on one that can.
- The owner follows on a private preview. After each batch: `node tools/preview.mjs folder`, `node tools/preview-check.mjs folder`, then publish the folder to the same private page.
- Until the handover, work stopped at each newly passing gate for the owner’s word. The next agent does not have to. Score after gate 8: 11/16 (1, 3, 6, 8, 9, 10, 11, 12, 13, 14, 16).
- Gate 14, December 25: the last eleven case files were rewritten from sources, each with its list of people and a cause. Every case file now has a ledger. The two Thai rescuers in the cave case, the staff in the Logsdail case and the nurses in the Las Vegas case stay unnamed. The Las Vegas case names the clinic’s owner, whose convictions were upheld except for one. The Hutter theory in Woolley and Roe was left out, because its page can’t be read by programs.
- Gate 8, December 25: every entry has two links in and two out, and every event links to an entry. The last twelve people and the cuff and capnograph pages that still carried old text were rewritten from sources, so all 88 entries have a ledger. Cut because no source that programs can open backs it: the dog’s name and the public tank in the cuff story, Luft, Elam and Smalhout on the capnograph page, Macintosh’s birth name and escapes, Smith’s age and presidency, the part Severinghaus played for Aoyagi. The capnograph is dated by 1978, when the Netherlands made it a standard. Smith’s birth year was searched for and not found, so his entry has an `order` that only places him in lists. 
- Gate 2, December 25: all 72 events, 15 terms and 5 news items were rewritten with ledgers, so every claim on the site has a source and a quote. Dates corrected on the way: the FDA approved sevoflurane on June 7, 1995, not June 6, and Macintosh’s blade came out on February 13, 1943. Xenon in 1951 and the WHO’s removal of halothane in 2025 now give only the year, because the sources do. No source from the Wood Library-Museum is cited any more. What is left of gate 2 is the word for word check of 1,563 waiting quotes, which this machine cannot do.
- `tools/online.mjs` does everything that needs open websites in one command: it runs `entry.mjs verify`, runs the new `tools/links.mjs` for gate 7, and pushes `evidence/` to `goal`. The owner runs it on his Mac: `cd ~/etherscreen.net && git switch goal && git pull && node tools/online.mjs`. What did not match is then listed in `evidence/_unmatched.txt`.
- Spec sheets, December 25, at the owner’s request: 169 empty fields were filled, each with a source. 345 of 396 fields now hold a value. 17 were searched for and not found, and `evidence/_searches.json` says where. The other 34 have not been looked up or do not apply, such as a WHO listing for mafutsusan, and their rows are left out of the page. “Earliest found” in First patient means the earliest report we came across, not a claim that it was the first. The Orange Book dates for etomidate, midazolam and vecuronium come from a copy of the FDA data (grade C). Replace them with the FDA page when it can be opened. The MAC values for old inhaled drugs come from a veterinary school table of human values (grade C).
- The line under the site name and the site description are both “The ultimate anesthesiology site.” by the owner’s word. Do not add to it.
- First run of `tools/online.mjs` on the owner’s Mac, December 25: 1,155 quotes matched, 408 did not, and 10 sources gave no answer. Most misses had three causes. Papers that PubMed Central shows but does not hand out as a file, two-column PDFs read across the columns, and quotes copied through a tool that tidies text. `read.mjs` now reads PDFs in reading order too, opens a page in Chrome when its text only appears there, and uses the Internet Archive for a page that is gone. `verify` gives the closest words on the page for each miss, and takes them over when they are nearly the same, with the same numbers. Read every one of those against its sentence before trusting it.
- Second run of `tools/online.mjs` (c43d9ff), December 25: 129 quotes matched, 69 took the page’s own words, 204 were left, and gate 7 passed. The 69 were read against their sentences and all hold. For the 204, no source that gave trouble is relied on any more. PubMed Central stops our Chrome with a browser check on papers it does not hand out as a file, so nine papers are now cited at Europe PMC, which gives out the PDF. Scilit refuses, so fourteen papers are cited at PubMed. The Murray opinion is cited at HallApproved. Nothing left to check needs the Internet Archive.
- Third run (5d17d3c), December 25: 125 matched, 102 left. Europe PMC (75 quotes) and BioWorld (2) refuse programs, so both are gone from the sources. PubMed’s records without an abstract (23 quotes) failed through a fault in `read.mjs`: it took a short record for an empty page and asked a site that refuses. Fixed. One PubMed Central scan was dropped too. Cutting alone would have emptied Snow, Ibsen, dexmedetomidine, naloxone and Vivi Ebert, so 21 entries were rewritten on PubMed abstracts, three open PubMed Central papers and pages that had already answered the owner’s Mac. 109 quotes and 16 sources wait for the next run of `tools/online.mjs`, together with whatever the next gate adds. A quote that is matched in one entry now counts in every entry that uses the same source and words.
- What readers lose by it: the dates April 7, 1853 (now 1853) and 27 of 31 deaths in Copenhagen, Snow’s 5,000 anesthetics, petaline, Hewett and Savage 1964, naloxone in Italy, Dalrymple on Simpson, the phase 1 trials of cipepofol. The phase 1 paper on cipepofol that our PubMed search found was retracted in 2021. Do not cite it.
- The live cloth in the header draws in software at about one picture a second where there is no graphics card, and slows the whole page. The cloud machine is one such, so `browser.mjs` turns WebGL off there and tests the still picture. The live cloth was opened there by hand at 390 and 1280 pixels and works. For readers without a graphics card, `failIfMajorPerformanceCaveat: true` in `getContext` in `js/drape.js` would keep the still picture. Left to the session that owns the cloth.
- Facts that changed with better sources, December 25: dantrolene was made by Snyder’s group in 1967, and Keith Ellis worked out how it acts and sent it to Harrison (Anesthesiology, 2017). The old text said that Ellis found it. Halothane was made in 1951, not 1955. MAC became a standard in a 1965 paper, and the 1963 paper gave a method for matching the strength of two drugs. Enflurane is dated by 1972, when it was approved. Cut because no source that programs can open backs it: Macintosh’s talk with Nuffield at the golf club, the pills crushed before dantrolene could be injected, the count of five deaths under rapacuronium, Scott Smith’s sense of smell, Bier’s wine and cigars.
- The cloud browser can open many sites that the shell there cannot, among them PubMed’s `efetch` address, which gives several abstracts at once. Read new sources there before citing them. It cannot open the Internet Archive.
- Sources that refuse programs were replaced: the Greener paper on Academia, Plarr’s Lives, FindLaw, CourtListener, Justia, Becker’s, CSIRO, SAGE, Core, DrugBank, Paperity, Otago. Cut with them: Louise Speers and the second mouse study on isoflurane, 156 operations by Hanaoka, Simpson’s view of Greener’s death, Goodman Levy’s cats, the first midazolam report. Not one of these is known to be wrong. We could not check them.
- Gate 12: 28 short entries rewritten from sources that were opened, sentence by sentence (12 drugs, 13 people, 3 kit) plus the Melbourne, bupivacaine and Murphey cases. Their quotes are `unmatched` until `verify` runs on a machine with web access.
- Owner’s decision, December 25, 9:44 AM: drugs may carry a standard dose from a label or a primary paper, and how the drug works. The parts are `works` and `dose` on a drug. A dose sentence needs a grade A source, in the entry tool and in gate 3. Doses anywhere else still fail gate 12. Doses on 39 of 42 drugs: no grade A dose was found for mafutsusan, cyclopropane or trichloroethylene. Mechanisms on 39: none found for trichloroethylene, enflurane or desflurane. The 17 drugs that still carried old text were rewritten from sources in the same batch, so every drug has a ledger.
- Going live: the owner asked for the site at etherscreen.net on December 25. Branch `live` holds what is public. Cloudflare builds it with `node build.mjs` and serves only `dist/` (`wrangler.jsonc`). Cloudflare watches `live`, so every push to it is a public release. Push there only when the owner asks for one. Move `live` forward only to a commit of `goal` whose build, gates 1, 3, 6, 9, 10, 11, 12, 16 and preview check pass.
- Family trees has no page until one drug has a sourced parent. The report tables for country, maker and WHO list appear once enough drugs hold the field.

- Third review of M1, December 25: 4 of 40 wrong. Two were hedges or negatives made too wide (vecuronium, hydromorphone). Two were names or years that the stored quote did not hold (Woolley and Roe, halothane in 1977). A script then compared every name and number on the site with its quotes, and those that no quote held with the whole page cited. That left about 90 to read by eye. All but the ones fixed hold. All WHO list lines were compared with the full 2025 list too.
- Fourth review of M1, December 25: 6 of 40 wrong. The slips were a pronoun that pointed at the wrong danger (1939 letter), a dropped “probably” (Isabella Herb), a final count given as the reason a trial stopped, two claims to a first that other sources dispute (curare 1942, ultrasound 1992) and a guideline for childbirth stated for everyone. All six are fixed. Lists of every sentence with the same marks were read by eye (195 firsts, 103 trials and years, 87 patient groups, 75 hedges, 413 very short quotes, 16 dose routes) and about 35 more were corrected. Before the fifth sample every other sentence is read against the words round its quote.
- Batch of 90 entries: 17 techniques, 49 people, 10 kit, 14 drugs. Links to Fields pages that do not exist yet were taken out and wait in a list outside the repo: put a link to `field-childbirth`, `field-children`, `field-war`, `field-pain`, `field-heart` and `field-intensive-care` into people and techniques when those pages exist.
- Dropped people: Hewitt, Botsford, Rovenstine, Mushin, Elam, Morris and Shang Deyan, for lack of sources that open. 37 of 74 people are based in the United States or Britain, which is the limit. Add one from elsewhere before the next from either.
- The Sudbury case now rests on the debates of the Ontario legislature of March and May 1974 as well (grade A).
- Batch of 72 entries: 15 ideas, 15 cases, 23 places and 19 on culture. `data/causes.js` has three new keys: `untreated`, `consent` and `supply`. Dropped from culture: “The House of God” and “Hits Under Ether”, with reasons in the backlog. The Chesterfield hospital in `place` entries is taken to be the old Royal.
- Reading of every sentence no reviewer had seen: about 2,750 rows. 112 sentences said more than their page and 63 had a quote that did not carry the whole sentence. All were fixed. The common faults were the year of printing given as the year of the event, a patient group or a cap on the total dose left out, “most”, “first” or “half” without backing, and quotes cut too short. Two of the worst: maximum doses of lidocaine without their caps, and an ether study placed in Malta that was done in Uganda.
- Fifth M1 review (seed 188382): 3 of 40 wrong. A claim about where pain clinics began that went past its page (`idea-pain`), a single study told as the total of people treated by a year (`drug-dexmedetomidine`), and a first name no page gives together with a dropped limit to long infusions (`drug-etomidate`). All fixed. Not yet done: the search for relatives. Look at every “Earliest found” line for an older report in PubMed, and at the first names in `first-names-to-source.txt` (below).

## Handed over in the evening of December 25, 2026

Drafts, tools and notes that are not in git lie in `~/.etherscreen-tools/handoff/` on the owner’s Mac. None of the drafts has been read by the main agent. Read them sentence by sentence against their quotes before `node tools/entry.mjs add`.

- `events.txt`: 79 events, January to May, checked by the program. `events-leads.md`: dates and source keys for June to December, and doubts.
- `countries.txt`: 6 of 30 countries, checked by the program. `countries-notes.md`: sources for the other 24 or more, and doubts.
- `docs.txt`: 26 of 29 documents, checked by the program. `docs-notes.md`: which lead is which entry, the three not written, doubts, and two places where `person-bier`, `tech-spinal` and `person-morton` may be wrong now.
- `me/my/`: search results for the 16 myths (`o1.txt` to `o3.txt`), not yet read.
- `me/relink.txt`: links to Fields pages, to be put back once those pages exist.
- `first-names-to-source.txt`: about 15 first names that stand on none of the pages their entry cites. Find a page or use the surname alone.
- `me/`: small tools. `push.sh "message"` checks, builds, commits and pushes. `gates.sh` runs the gates in four parts. `edit.py` changes sentences in entries, `mark.py` marks backlog rows, `find.mjs` searches open papers, `ctx2.sh` prints rows with their quotes, `prog.py` writes the gate list here.

## Done

- The 16 gates and their self-test, the entry tool, the source reader and the research brief.
- The ether screen entry (`kit-screen`), rebuilt on seven sources with a full ledger. All 18 quotes match locally.
- The build: a page for every entry, footnotes, search, preview cards, preview images, compare, family trees, reports, country pages, feed, sitemap, open data, print, redirects from the old # addresses. 265 pages.
- The pages about, method, corrections, changes, disclaimer and data.
- Two names were taken out by the owner’s decision: the nurse in `case-murphey` and the girl in `case-sudbury`. Do not put either back, in text, titles, sources or addresses. Five sources whose addresses hold the nurse’s name were dropped for that reason.

## Half done, and in which files

- `data/cases.js`, `data/events.js`, `data/sources.js`: the 15 case files were corrected on December 25 in a separate check that read the sources through a tool that summarizes. The corrected text is in. They now have ledgers. 
- `case-murphey` was rewritten on the inspection report, NPR, WPLN and the APSF statement. What those do not back was cut.
- `tools/views-extra.mjs`: the Access and Death rates pages have lost their old prose, which was full of remarks about method. New text belongs in data/pages.js as entries `access`, `mortality` and `labels`, with ledgers. That file does not exist yet.
- `js/map.js` can show doctors, everyone, or the change since 2016, but `data/workforce.js` holds a 2016 figure only where the new survey has none.

## Not reviewed, treat as unproven

- Entries from M4, M5 and M8 were read once against their sources by the reader described in the repair log, but have no milestone review yet.

## December 25 plan, superseded by current handoff

1. Finish the search for relatives of the fifth review’s misses, then draw a sixth M1 sample of 40 for a fresh reader. With at most one wrong, tag `m1`, then review M2 to M5 the same way.
2. Read and add the drafts of events, countries and documents, finish those three lists, then write myths, the job, hard history and the eleven Fields pages.
3. Links in for new entries (gate 8), waveforms, family trees, pages `access`, `mortality` and `labels`, map switches, about 60 pictures.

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

- Owner’s decision, December 25: the header’s cloth was remade to look and feel real, which replaces “do not redesign it” in GOAL.md for the cloth. It holds only the bar, the cloth and the site name. The owner had the clips taken out, so the cloth hangs from the bar itself. The header keeps its 214 pixels. The sheet is 360 long and hangs on behind the site. It is a simulation and a path tracer, no AI picture. It moves when touched, gives one short stir on load and then sleeps. The build strips comments and indents from `js/drape.js` for gate 11.
- The owner asked for less cleverness than GOAL.md section 6 allows: no catchphrases, no quips as one-liners, no paragraphs that explain how careful the site is. That wins. One-liners are now plain facts with a source.
- Terms and events are rows on one page each, with an anchor for every row. They have ledgers but no pages of their own, because a page with two sentences on it helps nobody.
- The word range covers the one-liner and the body together.
- Each quote in the ledger is matched by a program against the saved text of the page. Nobody types “checked” by hand.
- The dist folder was taken out of git on December 25.

## Gates that were changed, and why

- Gates 1 and 12 accept a person without a birth year when the life line says “Dates not found” and an `order` is set. The year used to sort Scott Smith had no source we could open, and the page gave it to search engines as fact.
- Gate 2 is stricter: a quote marked `unmatched` counts as a fault.
- `check.mjs` was rewritten for the new layout. It read index.html, which the build replaced, and it knew only the first sections. It now checks every section and holds the full style rules.
- The old links in gate 6 are opened six at a time. The check on each is the same.

## Old faults

| Fault | What | Closed by |
| --- | --- | --- |
| 1 | Sources hang on the entry | b607232 |
| 2 | Sources read through a summary | 468e563 |
| 3 | Weak sources, the ether screen entry | dced840 |
| 4 | Case files not on records | 0344271 |
| 5 | Every page behind a # | dced840 |
| 6 | No violet or green drugs | 27bd8f4 |
| 7 | One survey behind the map | 27bd8f4 |
| 8 | Missing fields, narrow history | 087a8a5 |
| 9 | No About, corrections or method | dced840 |
| 10 | No pictures | cfb6b4f |

Recovery, turn 1. Saved 26 documents and review six. Dated the sponge entry by the linked Juvin and Desmonts paper (2000). M1 still open.

## December 26 recovery, M1

Saved the interrupted batch in e7aa160. Review six (seed 468139) had two misses in 40. Both fixed. Roofthooft and colleagues support Brownridge's report in 1981 without placing it in England. US 4,401,124 was filed in 1981 and granted in 1983. The first full run passed 7/16. Fixed the sponge quote length, checked 36 new sources, varied the Meyer opening, documented documents.js and kept the section label wide enough beside long document titles. Gates 2, 7, 9, 12 and 16 all passed on rerun, including 2,928 page loads. That leaves 4, 5, 8 and 15. The old summary above predates the documents. Two readers checked 223 ASA-only claims against the cached timeline. Apply their findings (/tmp/asa-a.txt and /tmp/asa-b.txt) before sample seven. No release.

### Review seven, M1

Full scoreboard 12/16 after the ASA pass, failures 4, 5, 8 and 15. Seed 667808 had six misses in 40. Fixed all six and related claims. The FDA approval package confirms July 2, 2020. Separated availability and marketing from approval for enflurane and propanidid, checked the other press dates and current ownership statements, corrected the Pagés claim on the epidural page too, supported both meanings of MAC and removed Merkel’s unsupported given name. Gate 7 saw a missing page once, then passed after rebuilding 488 pages. Sample eight drawn with seed 184945. Log it next. M2 audit leads: search returns a nonexistent waveforms page, skips 19 section pages and lands on the whole timeline. The data page omits many exports. Check the feed and the return links too.

### Review eight, M1

Seed 184945 had ten misses, all corrected. A fresh reader has sample nine, seed 422814. Rechecked 26 document bylines and reviewed related recovery, memory, awareness and nausea endpoints. Fixed six other entries. Added catalog records for the Letheon circular and Bier's paper. Reread the seven screen sources, tightened the account and dated Herb’s article to March 3, 1917 from the issue. Gate 2 matched 6,148 quotations and gates 3, 7, 12 and 14 passed. The browser build occasionally loses a file during a check, then shows all 488 on inspection. Run a fresh build before repeating. Last full run 12/16. Review nine is next.

### Review nine, M1

Seed 422814 had ten misses. Corrected the definitions of scavenging and baricity, removed an inference about a mask, corrected adverse event wording and strengthened support for molecular drawings. Two independent passes covered the 23 places and all 72 events. Fixed ownership and location statements, publication and announcement dates and the comparison group in the Beecher and Todd study, including on the related pages. No change to the threshold. Next is sample ten, seed 649597. Last full run 12/16, gates 4, 5, 8 and 15 open.

## December 25 and 26, 2026, the claim read

Dates in review file names are UTC. The local date is December 25.

- Every claim on the site was read once against its source, in ten batches, with one written standard. Three helpers read at a time and each edit was looked over before it went in. All 86 drugs, 74 people, 16 kit, 30 cases, 17 techniques, 15 ideas, 23 places, 26 documents, 19 culture entries, the first 16 countries, the 231 events, the terms and the news are done. The 14 countries added last were written straight from their sources and get their own reading.
- Batches 4 to 10 changed about 560 sentences or quotes. The common faults: a sentence that says a little more than its page, a quote that is true but does not show the point, a figure without its group or year.
- The cuts between e7aa160 and 0dc2a25 were compared one by one. Each true fact was put back with a source where one was found, among them how scavenging works. Not put back, because no page was found: Gebauer’s full name, Max Sadove’s first name, “American” for the eye surgeons who tried tetracaine, Lillehei’s link from child to adult.
- 159 events and 30 country pages added. `event` stands at 231 of 250.
- M2: search now lists only pages that exist, with the section pages in it. The data page lists every download. The feed and the return links are repaired.
- `goal.mjs` reads its own built copy. The live preview rebuilds `dist` while the gates run, and files went missing under them. `--copy` prints where the copy is. No gate got easier.
- The case on the Sudbury hospital is called “The gas lines in Sudbury”. The old title described another accident.

Points that rest on thin support, for the list of least trusted pages:

- Gordh’s date of death and the founding of the Wood Library-Museum rest on Wikipedia.
- The death mask behind Resusci Anne rests on one memorial article.
- Scott Smith rests mostly on a podcast page.
- The Swindon case rests on two news reports that differ.
- Approval dates for vecuronium, etomidate and midazolam rest on a commercial copy of FDA data.
- Several first uses, and some technique entries, rest only on the timeline of the Australian society.
- “A low MAC means a strong drug” rests on WikiDoc, and minute ventilation partly on a veterinary page.
- Benzocaine has two years in its sources, 1888 and 1890. Eger’s book has 1974 and 1975.
- Ethiopia’s population figure is the source’s own and looks high.

### Review ten, M1

Seed 756164 had four misses, all fixed: a route with no source for surgery, a sign in anatomy stated as certain, a film's release given as the year it was made, and a title a man held only later. Then every spec row on route, first patient, maker, origin and reason for leaving was read again for the same slips, and every film date. Nine entries changed. Three inhaled agents no longer say that they are sold as an even mixture, which the page only implied.

### Review eleven, M1

Seed 120658 had two misses, both the same slip: an event that says what a drug is, citing an approval page that does not. All approval events were read again. Six got a second quote. The claims the reader called close to the line were tightened too. One more sample is needed.

16 myths added, all on the backlog. Two rest on hospital and teaching pages because no study was found: telling secrets, and why patients count backward.

### Review twelve, M1 passed

Seed 377600 had one miss in 40, a condition left out of Hickman’s letter. Fixed. M1 is within its limit and is tagged `m1`.

## December 26, 2026, the daily news check

- Built at the owner’s ask, with a trial of two weeks in which every item waits for the owner. README.md says how it works, NEEDS-OWNER.md what the owner still has to set.
- `node tools/news.mjs test` passes 55 of 55: two good items go through, 24 bad ones are refused for the right reason, and the whole way from draft to site, undo and merge into `goal` runs in a copy against a stand-in for GitHub.
- First run on GitHub, December 25, 11:48 PM local time: every part finished in a minute. The FDA feeds and PubMed answered and gave five pages to look at. The Anesthesia Patient Safety Foundation refuses programs there (403), so it was taken out and is not tried another way.
- Not tried yet, because the key is not there: a real answer from Claude.
- Left out: the FDA list of shortages, because its records have no page of their own to link to, and Newswise, whose rules bar programs from its feed.
- On the home page Drug of the day now stands above Formulary status and Today in anesthesia history.
- Later the same day, at the owner’s ask, Drug of the day and Person of the day traded places: the person is under the news, the drug heads the right column.

## December 26, 2026, two branches

- At the owner’s ask `goal` was joined into `main`, which is now where the work goes, and `live` stays the public site. Older notes here that say `goal` mean `main`.
- At the owner’s ask the history was rewritten so that every commit is the owner’s. No file changed. The commit ids in these notes are the new ones, and the tags m0, m1 and m2 sit on the same steps as before.

## December 26, 2026, new favicon

- At the owner’s ask `favicon.svg` was replaced by a plainer “e” and released to `live`. `tools/make-icons.py` still draws the old one and would write over it, and `apple-touch-icon.png` is still the old design.

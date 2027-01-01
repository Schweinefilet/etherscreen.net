# Progress

Where the work stands and what comes next. The brief is `GOAL.md`, the leads are in `BACKLOG.md`, what only the owner can do is in `NEEDS-OWNER.md`, and how the repo is laid out is in `docs/MAINTAINING.md`. The notes of every earlier session are in `docs/log.md`.

## The open data can be cited, January 1, 2027

/data/ states the license of each table, says how to cite them and gives a BibTeX and a RIS file. `node tools/open-data.mjs` packs them for Zenodo, and `NEEDS-OWNER.md` has the steps with every field filled in. Everything comes from `data/open-data.js`.

Defaults taken without asking:

- All 20 tables were read for the work of others. 18 are under CC BY 4.0. `workforce` is left out because its figures are those of the survey of the World Federation of Societies of Anaesthesiologists, and `numbers` because each figure stands beside the words of its label or paper. Both stay on the page, marked with their owners, and are not in the package.
- The other tables hold our own sentences. What they repeat word for word from a source are titles, names and short quotations in quotation marks. The license says that those belong to their authors.
- The license covers the 18 tables and the entry texts inside them, wherever those texts appear (owner’s decision, January 1, 2027, in full knowledge that it cannot be taken back). The drug page studies, the rest of the site’s text, the code and the pictures keep their terms. Under each table on /data/ is a citation to paste. Gate 16 reads the names of the tables out of the page, the README, `LICENSE`, `LICENSE-DATA`, `CITATION.cff` and the package, and fails when one disagrees.
- Title “etherscreen.net open data: tables on the history and practice of anesthesiology”, version 1.0.0, January 1, 2027, no affiliation and no ORCID.
- No DOI is shown until `doi` in `data/open-data.js` has one. The test tries it in memory with 10.5555, the prefix for examples.
- The table of sources has a new column, `same_as`, for the 24 second addresses.

## The count line in the header, January 1, 2027

The line reads drugs, sources, people and cases, and the sources link to /sources/. Every number is counted from `data/` at build time.

Defaults taken without asking:

- The brief said 3,711 sources. That is the number of addresses. 24 of them are a second address of a document that is already listed, such as the PubMed record and the full text of one paper, so the site has 3,687 sources. `data/same.js` names the pairs, `check.mjs` refuses a new pair that is not in it, and the Sources page gives both links on one line. Two editions of a label are still two sources.
- Three pairs look alike but could not be proven the same and count as two: `taheri` and `taheri99`, `labSuz` and `dmSuz`, `tetraLab` and `dmTtc`.
- The whole line needs 440 px beside the longest date. So the cases go at 460 px and the people at 380. A phone of 390 px shows drugs, sources and people, and one of 360 shows drugs and sources.
- The link has no underline until the pointer or the keyboard is on it, so the cloth looks as it did.
- `node tools/header-test.mjs` holds the line against the data, plants six faults and measures the line in Chrome. Gate 16 runs the first part.

## All drug pages up to propofol, started December 30, 2026

The goal is the layout and depth of /drugs/propofol/ on the other 97 drug pages. The site has 100 drugs since December 31, 2026, when heparin and aprotinin joined. `node tools/gold.mjs` prints the count. `docs/MAINTAINING.md` has the rules, `tools/STUDY-FORM.md` the form and `tools/STUDY-BRIEF.md` the brief for helpers.

| Batch | Drugs | State |
| --- | --- | --- |
| Template | propofol, ketamine | done, ketamine checked with batch 1 |
| 1 | etomidate, methohexital, esketamine, cipepofol, midazolam, remimazolam | done, 521 rows checked by two fresh agents, 2 wrong and 17 imprecise, all fixed |
| 2 | diazepam, lorazepam, flumazenil, naloxone, dexmedetomidine, droperidol | done, 491 rows checked, 2 wrong and 40 imprecise, corrected in [the batch log](reviews/batch-02.md) |
| 3 | fentanyl, remifentanil, sufentanil, alfentanil, morphine, hydromorphone | done, 461 rows checked, 33 imprecise and none wrong, corrected in [the batch log](reviews/batch-03.md) |
| 4 | succinylcholine (sux), rocuronium, vecuronium, atracurium, cisatracurium, mivacurium | done, 437 rows checked, 1 wrong and 17 imprecise, corrected in [the batch log](reviews/batch-04.md) |
| 5 | glycopyrrolate, atropine, scopolamine, neostigmine, sugammadex | done, 363 rows checked, 7 imprecise and none wrong, corrected in [the batch log](reviews/batch-05.md) |
| 6 | sevoflurane, desflurane, isoflurane | done, 265 rows checked, 8 imprecise and none wrong, same log |
| 7 | lidocaine, bupivacaine, ropivacaine | done, 265 rows checked, 1 wrong and 7 imprecise, corrected in [the batch log](reviews/batch-07.md) |
| 8 | phenylephrine, ephedrine, norepinephrine, epinephrine | done, 277 rows checked, 20 imprecise and none wrong, corrected in [the batch log](reviews/batch-08.md) |
| 9 | meperidine, methadone, buprenorphine, oliceridine | done, 306 rows checked, 1 wrong and 15 imprecise, corrected in [the batch log](reviews/batch-09.md) |
| 10 | chloroprocaine, mepivacaine, prilocaine, articaine | done, 338 rows checked, 17 imprecise and none wrong, corrected in [the batch log](reviews/batch-10.md) |
| 11 | tetracaine, benzocaine, procaine, cocaine, cinchocaine | done, 353 rows checked, 25 imprecise and none wrong, corrected in [the batch log](reviews/batch-11.md) |
| 12 | vasopressin, esmolol, nicardipine | done, 236 rows checked, 12 imprecise and none wrong, corrected in [the batch log](reviews/batch-12.md) |
| 13 | ondansetron, dexamethasone, chlorpromazine, dantrolene | done, 312 rows checked, 2 wrong and 22 imprecise, corrected in [the batch log](reviews/batch-13.md) |
| 14 | ketorolac, nitrous, suzetrigine | done, 245 rows checked, 9 imprecise and none wrong, same log |
| 15 | tranexamic-acid, oxytocin, magnesium-sulfate, lipid-emulsion, oxygen, xenon | done, 446 rows checked, 24 imprecise and none wrong, corrected in [the batch log](reviews/batch-15.md) |
| 16 | rapacuronium, gantacurium | done with batch 18, corrected in [the batch log](reviews/batch-18.md) |
| 17 | curare, gallamine, decamethonium, etidocaine, cyclopropane, trichloroethylene, fluroxene, divinyl-ether | done, 400 rows checked, 8 wrong and 49 imprecise, corrected in [the batch log](reviews/batch-17.md) |
| 18 | chloroform, ethylene, tribromoethanol, ethyl-chloride, tsusensan, phencyclidine, carfentanil, amylocaine | done, with batch 16 526 rows checked, 3 wrong and 34 imprecise, corrected in [the batch log](reviews/batch-18.md) |
| 19 | pancuronium, physostigmine, edrophonium | done, 195 rows checked, 1 wrong and 12 imprecise, corrected in [the batch log](reviews/batch-19.md) |
| 20 | thiopental, halothane, enflurane | done, 230 rows checked, 1 wrong and 19 imprecise, same log |
| 21 | ether, methoxyflurane, althesin, propanidid | done, 278 rows checked, 17 imprecise and none wrong, corrected in [the batch log](reviews/batch-21.md) |
| 22 | heparin, aprotinin | new drugs, done, 220 rows checked, 3 wrong and 26 imprecise, corrected in [the batch log](reviews/batch-22.md) |

**December 30, batch 3.** Gold 20/98. Morphine and hydromorphone distinguish the preparations and routes behind their figures. The volume after a bolus of morphine and the apparent volume of alfentanil no longer stand for steady state. Alfentanil has a measured steady-state volume and a duration for a single bolus. Sufentanil has separate epidural and intravenous endpoints. The remifentanil table with midazolam needed its own values. The six pages link directly to the US National Helpline for substance use, with the evidence in their study ledgers. The study and PK tests passed. Inspected the six pages in Chromium. No clinical review or release.

**December 30, batch 4.** The previous agent stopped at its usage limit with five forms written. A study of 60 patients found raised histamine in 5 of 40 on cisatracurium, so the page no longer says that it releases none. `tools/study.mjs` keeps a figure in Compare when only its description changes. No clinical review or release.

**December 30, batches 5 and 6.** Gold 34/98. A sedation dose of isoflurane rested on a withdrawn Irish licence and now rests on the current Swedish text. No clinical review or release.

**December 31, taken over by a new session.** The session before stopped at its usage limit. A sentence in the history of lidocaine now says “students of medicine”, because the study test refuses the words “medical student” everywhere. The fact and the source are the same.

**December 31, batches 7 and 8.** Gold 41/98. The study test ran on all 41 drugs and the PK test passed. 16 gates passed with the browser on these seven drugs. Looked at the seven pages in Chromium. No clinical review or release.

**December 31, batch 9.** Gold 45/98. The dose of meperidine before an operation is now 50 to 100 mg, from section 2.3 of the current label. The volume of distribution of buprenorphine was that of a depot and is now that of the intravenous drug. 16 gates passed with the browser on these four drugs, and the study and PK tests passed. No clinical review or release.

**December 31, batch 10.** Gold 49/98. The spinal dose of prilocaine rests on the UK label for Prilotekal and not on a hospital series. Figures with several parts now have their unit after the first part, on seven pages. “See also” lists a page once. 16 gates passed with the browser on eight drugs, and the study and PK tests passed. No clinical review or release.

**December 31, batches 11 and 12.** Gold 57/98. Vasopressin has the lower ceiling of the Swedish text for Empressin beside the US label. The half-life of cinchocaine is under Not found. A form can now say how a figure is printed (`print=`), because adding a drug again had thrown away wording made by hand. Two quotes of ondansetron were repaired after its label was read again. 16 gates passed with the browser on these eight drugs, and the study and PK tests passed. No clinical review or release.

**December 31, a cloud session.** Gold 65/98. This session began at the owner’s ask with the limited, unconfirmed and former drugs, to stay clear of the drafts of batches 13 to 15 on the owner’s Mac. It fetches before every push. Its shell cannot open websites. PubMed and PubMed Central were read through a connector that saves each record word for word, and the quotes of batch 17 were matched against those copies. Gate 7 counts a record saved the same day as answered. The connector leaves out reference lists and copyright lines, so three older quotes from such parts count as not on this machine. Drugs whose standing dose cites a label or another website wait for a machine that can open it (batch 19). 16 gates passed with the browser on the eight drugs of batch 17, and the study and PK tests passed. An onset called only “rapid” goes under Not found, as rule 6 asks. No clinical review or release.

**December 31, the cloud session stopped.** Gold 65/98. Safety checks stopped the reading of batches 16 and 18 and part of the writing of amylocaine, so none of those forms is on the site. They need a fresh reader first. On all pages 15 of 16 gates passed there. Gate 2 failed on eight older quotes of ether, phencyclidine and amylocaine. They come from author lines, a citation line, a reference list and a copyright line, which the connector’s copies leave out. The study test passed on all 65 drugs. The last review of 80 claims has not been drawn.

**December 31, batches 13 to 15.** Gold 78/98. This session runs on the owner’s Mac and can open websites. Six papers of batch 17 refuse programs, so their quotes are matched only by the cloud session. The report on divinyl ether of 1937 is now cited at its PubMed record, which can be read here. Duration of xenon and onset of lipid emulsion said Epidural, which was how the patients were numbed and not the route of the drug. A form should give every onset and duration a `route=`, because the page otherwise guesses it from the text. No clinical review or release.

**December 31, at the owner’s ask.** The README is now a short page for visitors, and the guide to the repo is `docs/MAINTAINING.md`. Gate 16 reads the guide. The box “Who gets an anesthesiologist” on the front page draws five other countries at each visit, one from each fifth of the list of 147 with a figure from the 2024 survey.

**December 31, an interim check in the cloud.** Gold 84/98, with no drug added. Two fresh readers checked 80 random claims whose sources are on PubMed, and rated 1 wrong and 15 imprecise. All are corrected in [the interim log](reviews/interim-2026-12-31.md), with two more seen beside them. It does not stand for the last review. A safety check stopped the second reading of the corrections of batch 17, so that is still to do. Nothing was written on batches 16, 18 and 21. On all pages 15 of 16 gates passed there, and the study and PK tests passed on all 84 drugs. Gate 2 failed on quotes from author lines, a reference and a caption that the connector’s copies leave out, in seven ledgers that this session did not write and in one line of vasopressin that was there before, so run it on the owner’s Mac. No clinical review or release.

**December 31, two new drugs, written in the cloud at the owner’s ask.** The site has 100 drugs. The new ones are heparin and aprotinin, both at full depth, so gold is 86/100. They were chosen from the owner’s list of drugs still to come because both belong to heart and vascular surgery, both could be sourced word for word from PubMed and neither needs a drawing from PubChem. Protamine was tried first, a safety check stopped it, and it is not on the site. `tools/gold.mjs` prints 79 in the cloud, because seven older pages rest on logged searches in pages that only the owner’s Mac has saved. On all pages 15 of 16 gates passed there. Gate 2 failed on three older quotes, of phencyclidine and tranexamic acid, that stand in parts of a page the connector leaves out. The study and PK tests passed. After this the owner asked for main to go live.

**December 31, batch 21, on the owner’s Mac.** Gold 93/100. All 16 gates passed on all pages before the work began, gate 2 among them. Althesin and propanidid joined this batch, and chloroform moved to batch 18. 16 gates passed with the browser on these pages, and the study and PK tests passed. No clinical review or release.

**December 31, batches 16 and 18, on the owner’s Mac.** Gold 100/100. Every drug has a longer page. A fresh reader went over the corrected sentences of batch 17 and found none wrong. The doses of heparin and aprotinin were set beside the current US label and the European product text, and the label’s doses were added. Where a newly read source disagrees with an old date on ethylene and ethyl chloride, the page gives both. The MAC and the blood gas figure of chloroform under Facts come from a table for veterinary use, and the numbers list them as not found for that reason. 16 gates passed with the browser on the changed pages, and the study test passed on all 100 drugs and the PK test passed. No clinical review or release.

**December 31, the claims read again in the cloud.** The last review ran on this day and did not pass: 6 of 80 random claims said more than their source, and one is allowed. The six are fixed. The claims were then read for the same fault, at first on the owner’s Mac and then in the cloud, where about 6,770 claims of 69 drugs were read by a stricter brief and the 1,987 that rest on PubMed alone a second time. 364 entries changed, the 23 of part 6 among them, and 8 were plainly wrong. [The log](reviews/sweep-2026-12-31.md) has the details. Two trial draws of 80 from the PubMed claims found 4 and then 2 that failed, with 3 and 7 borderline. They are not logged as reviews, because labels do not open there. On all pages 14 of 16 gates passed there, and the study test on all 100 drugs and the PK test passed. Gate 15 fails until a new draw passes. Gate 2 failed on author lines, dates, tables and papers of which the connector holds only the abstract. No quote that this session added is among them. No clinical review or release.

**December 31, the checking continued on the owner’s Mac.** The old part 6 edits are in a git stash and were not committed. Gate 2 passes here on all pages: every quote whose page is saved matches, and 77 quotes have no saved page. The 60 quotes that failed in the cloud were only missing there. The 67 label questions are settled. 23 sentences changed, and most of the others got the excerpt they lacked. The doses of heparin and aprotinin had already been set beside the labels with batch 18. [The log](reviews/sweep-2026-12-31.md) has the corrections.

The claims of the 23 drugs that the cloud session left out were read, 1,700 of them, and 150 changed. The claims on labels of the other 77 drugs were read beside the label, the relaxants and seven opioids twice. Draw 1 of 80 claims (seed 938009) found 2 wrong, and one is allowed. Both were fixed, and 1,652 claims of the same two shapes and 1,523 that rest on PubMed alone were read again. Draw 2 (seed 419129), by a new reader, found none wrong. It is the last review. No clinical review or release.

**Next.** The drug pages are done as far as source checks go. Two claims of propofol, `block` and `resistance`, rest on pages of Europe PMC that answered 403 when they were opened again, so they were compared with their excerpts only. The old part 6 edits wait in a git stash on the owner’s Mac and can be dropped. What is open stands under “Next and open” below.

**December 30, resumed.** The previous review stopped before returning any answers. A new reader checked the same 491 rows. The new tool `tools/study-draw.mjs` reproduced the draw byte for byte. The trial count for dexmedetomidine and the denominator for droperidol were wrong. The log lists every correction. Opening the morphine label also exposed a PDF transcription mismatch and an epidural figure credited to the intravenous label. The latter comes from the Duramorph label. The study and PK tests passed and the six pages were inspected in Chromium. The full baseline passed 16 gates. The batch browser run covered those six drugs. All 16 passed across the batch run and the rerun of gates 2 and 16. Gate 2 matched 13,332 quotes and lacked 604 locally. No clinical review or release.

**Template.** The line on the age limit, the hazard box and the drawing of falling levels no longer belong to propofol alone. The font subset has the letters of all drug names. `tools/study-test.mjs` runs over every drug with a longer page and `tools/review.mjs` draws from their ledgers. The built page of propofol was the same to the byte after the template change. The quote repair then changed one source line and the date of the last check. The five failing quotes were exact, but from the full paper in PMC and not from its abstract, so the sentence now cites the paper (`apfel04full`). Gate 2 passes.

**Defaults taken.** Boxed warnings, contraindications and controlled status go in Warnings. An empty box is logged in `evidence/_study-searches.json` and is left off the page. The last review will have scope `site`, as gate 15 asks, with 80 claims from the new ledgers drawn first (`--study=80`) and more from the rest of the site.

**Gate 16.** The owner asked on December 30, 2026 for the gate to be fixed. Open data stays archived. While `data/site.js` says so, the gate asks that its text is kept, that `dist/data/` is gone and that no page links to it. Without `archived: true` it asks for the page as before, and no other page may be archived. It caught four planted faults: the files back in place, a link to the page, the kept text removed and an empty About page. All 16 gates pass.

**Route words.** At the owner’s ask on December 30, 2026 all drug pages, propofol too, name a route by its standard term: intravenously, intramuscularly, subcutaneously, per os, rectally, as an infusion. `plainRoute()` in `tools/lib.mjs` has the words that `check.mjs` and `tools/study.mjs` refuse. The doses and sources did not change. The other pages of the site keep their plain words.

**Corrections.** Lorazepam: the longer half-life in kidney disease was that of its inactive breakdown product. Flumazenil: withdrawal and seizures stood as a finding in adults, but the quote was about animals. Naloxone: the half-life was that of an intramuscular autoinjector, and the date of the patent is now under the disagreements. Droperidol and fentanyl: a volume was compared as if at steady state. Remifentanil: the onset row held the half-time between blood and brain. Remimazolam: the Onset row said that people lose consciousness at 1.6 minutes. The label gives that as how long they were unconscious, and the row now gives the time to the deepest sedation. Cipepofol: the page said the label’s doses stop at a body mass index of 40 and that no US label existed. The label of May 2026 has a dose above 40. Esketamine: the only half-life was that of the nasal spray, and the injection now has its own. Etomidate: the doses cite the current label. Methohexital: the duration row had no time in it. Midazolam: the pressure in the spinal fluid was measured in people without a mass or injury in the skull, and the row says so. Ketamine: the Organs row said it is not recommended in pregnancy, from the 2022 label. The label of March 2026 no longer says so, and the row now gives what it does say.

## Drug of the day first on a phone, December 31, 2026

At the owner’s ask, a screen of up to 700 pixels shows Drug of the day above Anesthesia news. `css/site.css` sets the order and `js/home.js` moves the box, so that the keyboard and a screen reader meet it first too. Wider screens are as they were. Looked at it in WebKit at 320, 390 and 1280 pixels, light and dark, and all 254 old # addresses still lead to their pages. Gates 1 to 5, 7, 8 and 12 to 16 passed. Gates 6, 9, 10 and 11 need puppeteer-core and axe-core, which this cloud session did not have, so run them on the Mac. Released to `live`.

## Open data is back, December 31, 2026

At the owner’s ask the Open data page is on the site again, with its menu link and 20 tables as JSON and CSV under `/data/`. `archived: true` is gone from `data/site.js`. All 16 gates passed on all pages, and the study and PK tests passed. The owner asked for everything on `main` to go live with it. No clinical review.

## The feed in a browser, December 31, 2026

At the owner’s ask `/feed.xml` opens as a page in the look of the site and no longer as raw XML. `css/feed.css` styles it, and the links are XHTML inside the texts of the feed, which Atom allows. There is no XSLT, because browsers are dropping it, and no script, so the page follows the device for light and dark and not the switch in the footer.

## The Waveforms page, December 30, 2026

At the owner’s ask the script `tools/make-waves.mjs` was finished and is in git, and `/waveforms/` is built from it. The page is in the Practice menu and has 12 drawings made in code: six capnograms, three arterial lines, two trains of four and burst suppression. It says that they are drawings and not recordings. 14 new sources, all opened, and all 41 quotes were found word for word on December 30. Thirteen of the 14 were read as abstracts only, as their labels say.

Reading the sentences against the sources changed four things. The asthma study gave the inhaled drug to 13 people, not 24. The guidelines say “should”, not “has to”. The drawing of narrowed airways went flat at the top and now climbs to the end. The heartbeats no longer drop straight down where they join. Gate 2 now reads the waveform ledgers too.

No anesthesiologist has looked at the drawings. 14 of 16 gates passed, with the browser gates on all pages. Gate 2 still fails on the apfel04 quotes and gate 16 on the archived Open data page, as before. No release.

## Shorthand on the drug pages, December 30, 2026

At the owner’s ask the Facts of a drug have a row “Clinical and research shorthand”, such as PPF for propofol (`spec.short`). 92 drugs have one. A shorthand counts when at least two PubMed abstracts print it in brackets after the name. The list was made from Europe PMC, the most used first, and each shorthand has one paper with the quote in the ledger. PPF stands first for propofol at the owner’s ask, although PRO is about as common. Amylocaine, divinyl ether, fluroxene, gantacurium and propanidid say “Not found”. Mafutsusan is a mixture and has no row. The abbreviation MS was left out for morphine and magnesium sulfate, because it can mean either. DEX stands for both dexmedetomidine and dexamethasone in papers. The search box finds a shorthand of three or more letters. 140 new sources, and all of them answered.

The browser gates ran on all 98 drug pages at three widths in light and dark. Gate 10 had failed there before on links that sat too close together in the source lists and under “Older relative” (64 places in the build before this work). The rows are now a little further apart and it passes. Gate 2 still fails on the apfel04 quotes and gate 16 on the archived Open data page, as before. The other 14 passed. No release.

## Propofol in the layout of the other drugs, December 30, 2026

At the owner’s ask the page no longer reads like a study guide. It first became a wiki article (aff920b). The owner then asked for the look of the other drug pages, so it uses their template: the same boxes, names and order, with extra boxes for uses, side effects, infusion syndrome, warnings, monitoring and so on. The level of detail stays. High yield, the effect grid, the reading levels, the recall question, the pearls, the folded explanations and the list of sections are gone, and their facts are in running text. Eight sentences that only repeated others went. The question about the milky injection opens the page again. Doses and units are unchanged. The headings and notes around them are reworded from the same quotes.

No new sources and no clinical review. Reworded sentences were read against the quotes already in the ledger, not against the sources again. 14 of 16 gates passed with browser coverage limited to propofol and Mafutsusan. Gate 2 still fails on the apfel04 quotes and gate 16 on the archived Open data page, both as before. The study and PK tests passed. No release.

## Open data archived, December 28, 2026

At the owner’s ask the Open data page is off the site for now, with its menu link and the JSON and CSV files under `/data/`. Its text stays in `data/site.js` with `archived: true`. Remove that to bring all of it back. It came back on December 31, 2026 (see above). Gate 16 failed on this until December 30, 2026 (see above). The “data file” step of `tools/preview-check.mjs` needs the page too. No release.

## License, December 28, 2026

The owner decided that all rights are reserved in the words and the data. The Open data page now says so, and that each picture has its own license. The line in `NEEDS-OWNER.md` is gone. No release.

## Footer notice, December 28, 2026

At the owner’s ask the footer of every page ends with “© 2026 Keith Duong. All rights reserved. For education only, not medical advice.” The line is in `tools/pages/shell.mjs`. Since January 1, 2027 it excepts the open data and its entry texts. All 555 built pages have it. 15 of 16 gates passed. Gate 2 fails on quotes in `evidence/study-propofol.json` that are not found on the page of apfel04, which this change did not touch. No release.

## Site menu, December 28, 2026

Renamed the “How entries are made” menu item to “Clarifications” to match the existing site-page title and About link. The page address remains `/method/`.

## Open data page, December 28, 2026

Removed the explanatory paragraph about the Drug numbers table from the Open data page. The JSON and CSV download links remain.

## Propofol chemistry and citations, December 29, 2026

The opening distinguishes pure propofol from the white Diprivan emulsion. The text linked from the existing PubChem 4943 drawing explains the ring positions. Glen’s 2018 account supports the formulation timeline. The UK single bolus figure has a narrower scope than the OpenAnesthesia summary. Study sources now show locators and a separate return destination for each use. No dose changes or release.

Matched 197 propofol excerpts separately against ten opened sources, including the new claims. The full historical cache was absent. Clinical review remains outstanding. Study and PK tests passed, including repeated returns at 320 pixels with scripts off and on. All 16 gates passed with browser coverage limited to propofol and Mafutsusan at three widths in light and dark with the still header. All 254 old links passed. Propofol weighed 181 KB.

## Propofol safety, December 28, 2026

Kept all ten original dose sentences and their units. Added paragraph breaks for ICU maintenance and pediatric limits. The FDA Diprivan label revised November 2025 (NDA 019627/S-077) supports the existing healthy adult age cutoff. The older DailyMed table uses a different cutoff. The page flags this and distinguishes the FDA highlights, section 4 and AAAAI guidance. Clinical review of the dosing qualifications, allergy wording and ICU material remains outstanding. No release.

Added separate frequency and severity notes, expandable explanations, population cautions, overdose support, PRIS and procedural versus ICU monitoring. Checked the new excerpts against the FDA label, DailyMed, ASA, AAAAI, OpenAnesthesia and the Hemphill review. The ledger matched 169 quotations from the seven opened sources. The full historical cache was unavailable.

The study and pharmacokinetics tests passed. All 16 gates passed with browser coverage limited to propofol and Mafutsusan in light and dark at three widths with the still header. Propofol weighed 167 KB. Nine legacy links timed out under load. All 254 passed in a separate serial browser run.

## Propofol timing, December 28, 2026

Separated the seven timing and distribution fields. The FDA Diprivan label and DailyMed agree about onset, blood-brain equilibration and the conditional awakening and terminal figures. The UK product information (ukProBolus, section 5.1) explicitly ties its duration to one bolus. OpenAnesthesia gives a broader duration in its summary without that qualifier, so the bolus row uses the UK figure. The terminal range and steady-state volume each retain the 10-day context. Removed the 48-hour midpoint and the conversion from free fraction to protein binding.

Checked the label text, UK product information, OpenAnesthesia and the Mazoit, Hughes and Toutain abstracts against the propofol number quotes and the new study ledger rows. No new clinical review. The drawing compares relative plasma decline from the end of administration. It has no calculated values. Timing is descriptive throughout Numbers and Compare. Other drugs need individual source checks before assigning more specific endpoints.

All 16 gates passed with the still header and five browser pages (propofol, Mafutsusan, Numbers, its half-life address and Compare) at three widths in light and dark. Study and PK tests passed. Checked that the CSV and JSON exports retain the same context.

## Page weight, December 28, 2026

The owner raised the entry page limit to 250 KB. Gate 11 still excludes photographs and rejects external requests.

## Propofol effects and mechanism, December 28, 2026

The study template now has effect states, setting-specific indications, three levels of mechanism diagrams and additional organ parameters. Critical warnings stay outside the selector and the clinical pearls. Only propofol opts in. The US Diprivan label supplies the population limits. All 67 excerpts in the study ledger matched the opened text after whitespace normalization. No new clinician review or release.

All 16 gates passed with browser coverage limited to propofol and Mafutsusan at three widths in both color schemes, using the still header. All 254 old links passed. Also checked keyboard switching and citation links, the 320 pixel diagram, print visibility and reading without scripts. The drug exports and Compare JSON were unchanged. The study page weighed 149 KB with the Archivo subset described in README. Check weight again before adding more material. The next step for medical review is to check the effect classifications and study populations with a clinician.

## Propofol study page, December 28, 2026

Propofol opts into the reading order described in README. Other drugs keep their reference layout. The new study ledger records source checks only. There is no new clinician review. Gate 6 used to expect a single uninterrupted paragraph even when the material had moved. It now checks the original against the ledger and each moved passage in its assigned section. Gate 2 also reads the study ledger. The next drug can use the same fields after source checks. No release.

The 16 gates passed with browser coverage limited to propofol and Mafutsusan. The old addresses were also tested. The 98-drug comparison against 062d4c5 lost no text, numbers or links. Its height checks still fail. Propofol grew from 2879 to 4741 pixels at 1280 and 6279 to 8292 at 390. Ketamine stayed the same against this baseline, so it misses the earlier 35% reduction target. Leave room in the page weight budget before adding more study notes.

## Release, December 27, 2026

`live` is at ebc1532, released at the owner’s ask. It holds everything below. All 16 gates passed on that commit. All 555 pages and the scripts, styles and data files on the public site were the same as the build afterward.

## The cloth tries again, December 27, 2026

On the owner’s phone some reloads showed the still picture in place of the live cloth. `js/drape.js` had one try per visit, and any hiccup kept the picture. At the owner’s ask it now tries up to three more times, rebuilds after the browser takes the WebGL context away, gives its graphics memory back when the reader leaves, and comes back with the back button. Touch devices draw at two pixels to a point at most, not three. The look, the pose and the feel are unchanged.

Forced each failure in Chromium at 390 pixels: a lost context, a refused one, a failed picture and a failed `drape.json`. Each came back, and a phone that always refuses keeps the picture. Not tried on a real phone, so the cause there is inferred.

## Link on the drug of the day, December 27, 2026

At the owner’s ask, the drug’s name on the label on the front page now opens its entry (`syringe` in `tools/pages/context.mjs`). It is underlined on hover and keyboard focus. Clicked it in Chrome at 320 and 1280 pixels, and all 98 cards lead to a page that exists. Gates 6, 9, 10 and 11 stopped on a detached browser frame in the first run and passed in a rerun. The other 12 passed the first time.

## Drug batch instructions, December 26, 2026

Added [the owner’s 16 rules](docs/drug-batches.md) verbatim. No site changes. Before the next drug batch, resolve rule 15 with the instruction in AGENTS.md to work and push on main.

## Access map comparison restored, December 27, 2026 UTC

The Global Anesthesia Workforce Map has 142 pairs for the 153 places on the site. The physician rate rose in 69 and fell in 73. Five places have only the newer rate and six only the older one. All existing rates and national counts are unchanged. The change uses the survey figures for Japan and Tanzania, including where the site gives a different national figure. Percentages use the published densities and round only at display.

The live table service returned HTTP 503 on the repeat visit. I checked the full cached table against the journal supplements. For 140 pairs the 2016 count divided by population in units of 100,000 in Law et al., supplemental table 2, gives the published rate to two decimals. North Macedonia and South Korea come from the original WFSA tables 4 and 6. The later survey's comparison baseline takes precedence where the original paper differs. The US count, for example, was corrected to 47,500. No values were added for blank cells in the map table.

`evidence/_workforce.json` holds the first five cells of each paired row (place, newer count and rate, older count and rate), plus the supplement URL and excerpt. `check.mjs` compares both rates to the ledger. Verified the map and tables in Chrome at 320, 768 and 1280 pixels and checked the 153 country pages and both downloads. All 16 gates passed before a final wording change to the map tally. Rechecked the map after it. No release.

## Access map, December 27, 2026 UTC

The 147 newer rates and six 2016 rates cover different places. The map offered a comparison of zero places and the Countries table had an empty column. Both now show the change only when a place has both survey rates and a positive baseline. The build calculates the ratio once, using the survey figure where a national count differs. No records changed. A historical comparison still needs sourced 2016 rates for the same places.

Checked both views and Kenya in Chrome at 320 and 1280 pixels. An in-memory test with paired rates restored the option and column. No release.

## Twelve drugs on new-drugs, December 27, 2026 UTC

This branch starts at 69f60ba. All twelve names and aliases were absent. The build now has 555 pages, 98 drugs and 243 events. All 16 gates passed. No change to main or live.

Nine entries add a standard dose and figures. The import contains 63 drugs. All 54 earlier records match the original ledger and their earlier public exports. Phencyclidine, decamethonium and amylocaine are historical in human anesthesia. They have no numbers. No recreational amounts or routes were sought for phencyclidine. No grade A standard historical dose was established for the other two.

Each entry names the event its year refers to. A publication year does not establish first use. The two accounts of phencyclidine’s early history are shown separately. The trees page now accounts for every class and keeps unrelated drugs outside the branches. The two new classes use copper and striped violet. The study populations and routes matter, including for nasal esketamine and prolonged release buprenorphine.

The first source review found one error in 40. The ketorolac kidney exclusion is now explicit. The second draw found none in 40. All 588 new excerpts matched. Neither review is a clinical signoff. See [verification and missing fields](docs/new-drugs.md) and [the two samples](reviews/new-drugs.md).

## Previous state, December 26, 2026

- The site had 543 pages, and all 16 gates passed at the last run.
- `live` was at 9cb08dd, released at the owner’s ask on December 26, 2026. It holds everything below, except that the “Same class” list is still on the six pages of the class Other. All 542 public addresses answered afterward, each the same as the build.

**Three changes at the owner’s ask**, December 26, 2026.

- The name of a drug stands once at the top of its page. The colored label is the title now and holds the `h1`, and the text box hangs under it (`syringe` in `tools/pages/context.mjs`).
- The history box on the front page is called “This week in anesthesia history”. It shows dates of the last seven days, the latest first: two, or all of today’s if there are more. About five days a year have none, and then the next date to come stands there. `tools/pages/home.mjs` and `js/home.js` hold the same rule. The ids there still say `today`.
- The class “Something else” is called “Other”. It was changed in `data/drugs.js`, and by a replace in `data/numbers.js` and `evidence/_numbers.json`, where the import had copied it. The Family row says what the drug is, except on the page of lipid emulsion, which has none. These six pages have no “Same class” list, because they are not related.

**The Formulary status box on the front page has no legend anymore**, at the owner’s ask. Each status has its own bar in its own color, drawn by `bars` in `tools/pages/html.mjs` like the box on doctors per country. A full bar would be all the drugs.

**Eight changes to how the site reads**, at the owner’s ask, with a switch for Auto, Light and Dark in the footer.

- Switch: Auto follows the reader’s device. The choice is kept in the reader’s own browser (localStorage, no cookie), and a short script in the head of each page sets it before the page is drawn. Paper is always light.
- Search knows abbreviations (`data/abbreviations.js`) and matches from the start of a word. It tries typos only when it finds nothing else.
- Lists take two short lines per entry on a phone. The timeline has jumps by era, and the terms have a row from A to Z.
- Long texts have a box “On this page” and an address for each heading. Drug pages do not.
- The dose of a drug stands once, in the Summary.
- A table shows how it is sorted, and the filter and the order are in the address (`js/table.js`). `/drugs/?status=Gone` can be shared.
- The phone menu is one line. Home is left out there, because the site name leads home.
- Compare is under Drugs, the weight conversions are folded away, and the kit box on the front page changes daily.
- 15 of the 16 kit pages have a picture. The records are in `data/pictures.js` and the words of each source page in `evidence/_pictures.json`. A cropped one has `cropped: true`, and its credit says so. On a phone the picture comes right after the text, on people pages too.
- The surgical safety checklist has no picture. No picture of it with a clear open license was found.
- The styles of the lists and the map moved to `css/list.css` and `css/map.css`, so the other pages do not load them. The ether page is at 145 KB.

**The repo was cleaned up for editing by hand**, at the owner’s ask.

- Data: every long text in `data/` has one sentence on each line and an empty line between paragraphs. `load()` in `tools/lib.mjs` puts it back into running text.
- `tools/entry.mjs` has two new commands. `edit` opens an entry in an editor with the quotes under each sentence. `sync` brings the evidence in step after a text was changed by hand.
- Templates: `tools/pages/` holds one file for each kind of page, in place of four large files. `tools/pages/index.mjs` lists them.
- Code is laid out by Prettier (`.prettierrc.json`). The build strips comments and spacing from the scripts and stylesheets, so they can stay readable here.
- The build puts the site together in `.build/` and clears what a stopped build left there after a day.
- Checked by comparing the build with one from before, file by file. Every page is the same to the byte. The stylesheets and scripts have the same rules and code in less space, and one year in the open data is a number and no longer a text.

## Next and open

- The open data is on Zenodo since January 1, 2027: https://doi.org/10.5281/zenodo.25871913 is version 1.0.0, and https://doi.org/10.5281/zenodo.25871912 is all versions. The steps for a later version are in `NEEDS-OWNER.md`.
- No anesthesiologist has read the drug numbers or the doses. The pages say so.
- After an import of drug numbers, read `values` and `routes` in `data/number-text.js` again.
- 744 of the 980 quotes behind the drug numbers had no saved page on the Mac when they were checked on December 26.
- The daily news check waits for its key (`NEEDS-OWNER.md`). A real answer from Claude has not been tried yet.
- `tools/make-icons.py` still draws the old `favicon.svg` and would write over the new one. `apple-touch-icon.png` is still the old design.
- The ether page is at 145 KB, and the limit in gate 11 is 250 KB. The gate reads several KB more when the browser fetches the tab icon inside the count, so run it by itself before you believe a failure.

## Decisions of the owner

These win over GOAL.md.

1. Standard doses are allowed in the `dose` part of a drug, each on a grade A source. How a drug works goes in `works`.
2. The nurse in `case-murphey` and the girl in `case-sudbury` stay unnamed everywhere: text, titles, sources and addresses.
3. The line under the site name is “Anything anesthesia.” and nothing more (December 31, 2026). The site description adds only “An anesthesiology reference.”, so that searches for the word still find the site.
4. No quips, no catchphrases, no paragraphs on how careful the site is.
5. `live` is the public site. Push there only when the owner asks for a release.
6. The header is settled. Leave `js/drape.js` and the drape tools alone. It is a simulation and a path tracer, no AI picture.
7. Every drug has its formula and its skeletal structure.
8. Every commit is the owner’s. `AGENTS.md` says how.
9. The 18 open data tables and the entry texts inside them are CC BY 4.0. `numbers` and `workforce` are not, because they belong to others (January 1, 2027).
9. The drug pages have no bar of section links, and the strip at the top is called Summary.

## Decisions on how it works

- Terms and events are rows on one page each, with an anchor for every row. They have ledgers but no pages of their own.
- The word range covers the one-liner and the body together.
- Each quote in the ledger is matched by a program against the saved text of the page. Nobody types “checked” by hand.
- The year of a drug is the first patient or volunteer where a source gives one.
- “Not found” is only for what somebody looked for. The searches are in `evidence/_searches.json`.
- The import of the drug numbers, its ledger and the downloads keep the words of the sources. The pages print them in the style of the site.

## Sites that refuse programs

The Wood Library-Museum, the Royal College of Anaesthetists (rcoa.ac.uk), link.springer.com, jamanetwork.com, nature.com, BMJ, NCBI Books, the Anesthesia Patient Safety Foundation and some others. Do not go around them. What does answer programs: the National Library of Medicine’s own service for PubMed and PMC (`tools/read.mjs` uses it), Europe PMC search and archive.org.

## Gates that were changed, and why

- Gates 1 and 12 accept a person without a birth year when the life line says “Dates not found” and an `order` is set. The year used to sort Scott Smith had no source we could open, and the page gave it to search engines as fact.
- Gate 2 is stricter: a quote marked `unmatched` counts as a fault.
- `check.mjs` was rewritten for the layout with a page for every entry. It checks every section and holds the full style rules.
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

# Twelve drug entries

The baseline is 69f60ba. Run `node build.mjs --serve` in this checkout and open /drugs/. The full checks are `node check.mjs`, `node build.mjs` and `node goal.mjs`. The separate [source review](../reviews/new-drugs.md) supplements the older whole-site sample used by gate 15.

## Coverage

All twelve pages have an introduction, class, status, family, facts, mechanism, history, PubChem structure, formula, event, links and references. Each appears in the index, trees, timeline, reports, search, Compare, open data and sitemap. A separate Chrome check selected each as the first Compare entry against ketamine and searched all names plus twelve aliases. The three historical drugs appear in the graveyard. Gone describes human anesthesia here. It does not establish a regulatory withdrawal date.

No historical doses or numbers were added. Phencyclidine is limited to history and pharmacology. The sources for amylocaine and decamethonium did not establish a grade A standard dose. The established convention for drugs with no class color is Other.

## Gaps

Searches are recorded in evidence/_searches.json and the notes in evidence/_numbers.json. A missing figure refers only to the sources searched. Blood gas partition and MAC do not apply to these nine drugs.

| Drug | Missing facts | Missing numbers or organs |
| --- | --- | --- |
| Phencyclidine | first patient, approvals, WHO status, route, origin, first synthesis disputed | Historical |
| Esketamine | first made, first patient, WHO status, origin | onset, duration, pKa |
| Dexamethasone | first made, first patient, origin | onset, duration, pKa |
| Tranexamic acid | first made, first patient, origin | onset, pKa, metabolism, liver |
| Oxytocin | first patient | pKa |
| Esmolol | first made, first patient, WHO status, origin | pKa |
| Nicardipine | first made, first patient, WHO status, origin | pKa |
| Ketorolac | first made, first patient, approvals, WHO status, origin | None |
| Buprenorphine | first made, first patient, approvals, origin | pKa |
| Magnesium sulfate | first made, first patient, origin, other names | pKa, metabolism, liver |
| Decamethonium | first made, approvals, maker, WHO status, route, origin, reason for leaving use | Historical |
| Amylocaine | first made, first patient, approvals, WHO status, replacement, reason for leaving use | Historical |

## Verification

The comparison used the baseline ledger and a separate build made from a git archive of the baseline. The importer received the entire set, including the original units and bibliography. The exported figures were compared with the earlier export because both omit internal working notes.

```text
54 original entries unchanged in both data files and the open data export
Search passed for all 12 drugs and 12 aliases
Phencyclidine PASS, historical, no dose or numbers, Compare and lists
Esketamine PASS, dose, 12 fields, 6 organs, Compare and lists
Dexamethasone PASS, dose, 12 fields, 6 organs, Compare and lists
Tranexamic acid PASS, dose, 12 fields, 6 organs, Compare and lists
Oxytocin PASS, dose, 12 fields, 6 organs, Compare and lists
Esmolol PASS, dose, 12 fields, 6 organs, Compare and lists
Nicardipine PASS, dose, 12 fields, 6 organs, Compare and lists
Ketorolac PASS, dose, 12 fields, 6 organs, Compare and lists
Buprenorphine PASS, dose, 12 fields, 6 organs, Compare and lists
Magnesium sulfate PASS, dose, 12 fields, 6 organs, Compare and lists
Decamethonium PASS, historical, no dose or numbers, Compare and lists
Amylocaine PASS, historical, no dose or numbers, Compare and lists
588 of 588 evidence excerpts matched in full source texts across entries, timeline and numbers

```

## Chrome at 320 and 1280 pixels

The columns are the drug, viewport width, color scheme, computed background, document width and layout problem count. Screenshots were also inspected. These are simulated widths in desktop Chrome.

```text
phencyclidine 320 light rgb(79, 127, 120) 320 0
phencyclidine 320 dark rgb(23, 48, 45) 320 0
phencyclidine 1280 light rgb(79, 127, 120) 1280 0
phencyclidine 1280 dark rgb(23, 48, 45) 1280 0
esketamine 320 light rgb(79, 127, 120) 320 0
esketamine 320 dark rgb(23, 48, 45) 320 0
esketamine 1280 light rgb(79, 127, 120) 1280 0
esketamine 1280 dark rgb(23, 48, 45) 1280 0
dexamethasone 320 light rgb(79, 127, 120) 320 0
dexamethasone 320 dark rgb(23, 48, 45) 320 0
dexamethasone 1280 light rgb(79, 127, 120) 1280 0
dexamethasone 1280 dark rgb(23, 48, 45) 1280 0
tranexamic-acid 320 light rgb(79, 127, 120) 320 0
tranexamic-acid 320 dark rgb(23, 48, 45) 320 0
tranexamic-acid 1280 light rgb(79, 127, 120) 1280 0
tranexamic-acid 1280 dark rgb(23, 48, 45) 1280 0
oxytocin 320 light rgb(79, 127, 120) 320 0
oxytocin 320 dark rgb(23, 48, 45) 320 0
oxytocin 1280 light rgb(79, 127, 120) 1280 0
oxytocin 1280 dark rgb(23, 48, 45) 1280 0
esmolol 320 light rgb(79, 127, 120) 320 0
esmolol 320 dark rgb(23, 48, 45) 320 0
esmolol 1280 light rgb(79, 127, 120) 1280 0
esmolol 1280 dark rgb(23, 48, 45) 1280 0
nicardipine 320 light rgb(79, 127, 120) 320 0
nicardipine 320 dark rgb(23, 48, 45) 320 0
nicardipine 1280 light rgb(79, 127, 120) 1280 0
nicardipine 1280 dark rgb(23, 48, 45) 1280 0
ketorolac 320 light rgb(79, 127, 120) 320 0
ketorolac 320 dark rgb(23, 48, 45) 320 0
ketorolac 1280 light rgb(79, 127, 120) 1280 0
ketorolac 1280 dark rgb(23, 48, 45) 1280 0
buprenorphine 320 light rgb(79, 127, 120) 320 0
buprenorphine 320 dark rgb(23, 48, 45) 320 0
buprenorphine 1280 light rgb(79, 127, 120) 1280 0
buprenorphine 1280 dark rgb(23, 48, 45) 1280 0
magnesium-sulfate 320 light rgb(79, 127, 120) 320 0
magnesium-sulfate 320 dark rgb(23, 48, 45) 320 0
magnesium-sulfate 1280 light rgb(79, 127, 120) 1280 0
magnesium-sulfate 1280 dark rgb(23, 48, 45) 1280 0
decamethonium 320 light rgb(79, 127, 120) 320 0
decamethonium 320 dark rgb(23, 48, 45) 320 0
decamethonium 1280 light rgb(79, 127, 120) 1280 0
decamethonium 1280 dark rgb(23, 48, 45) 1280 0
amylocaine 320 light rgb(79, 127, 120) 320 0
amylocaine 320 dark rgb(23, 48, 45) 320 0
amylocaine 1280 light rgb(79, 127, 120) 1280 0
amylocaine 1280 dark rgb(23, 48, 45) 1280 0
Errors []
```

## Scoreboard

```text
PASS   1 Data          All good. 98 drugs, 74 people, 16 kit, 30 case files, 17 techniques, 15 ideas, 11 fields, 10 the job, 23 places, 26 documents, 16 myths, 19 culture, 9 hard history, 30 countries, 243 events, 81 terms, 1597 sources.
PASS   2 Ledger        6960 claims and 127 voice sentences. 9972 quotes matched word for word against the page, 756 not on this machine (39 s)
PASS   3 Sources       394 entries, 0 excused
PASS   4 Backlog       342 leads. drug 98/75, person 74/60, kit 16/16, case 30/30, tech 17/16, idea 15/14, field 11/11, job 10/9, place 23/20, doc 26/25, myth 16/14, culture 19/18, hard 9/8, country 30/30, term 81/80, event 243/250
PASS   5 Old faults    37 of 74 people worked mainly in the United States or Britain
PASS   6 Addresses     394 pages, 254 old links (58 s)
PASS   7 Links         60830 internal links. Sources: 1596 answered, 1 archived
PASS   8 Web of links  2047 links between 394 entries
PASS   9 Browser       555 pages opened at 3 widths, light and dark, 3330 times in all
PASS  10 Access        64 pages of every type, then the keyboard walk
PASS  11 Weight        heaviest entry page 146 KB (numbers/volume-of-distribution/index.html)
PASS  12 Style         66,346 words
PASS  13 Pictures      25 pictures, shown 25 times
PASS  14 People        26 living or recently dead people in 30 cases
PASS  15 Review        review-2026-12-26-site-1798271622011.json: 80 claims, 1 wrong, seed 582030
PASS  16 Site pages

GATES 16/16 PASS
```

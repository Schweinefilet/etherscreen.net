# What only the owner can do

Filled in as the work goes. Nothing here blocks anything.

- The check of quotes and links, if the agent’s own shell cannot open websites. In the Mac’s terminal: `cd ~/etherscreen.net && git switch main && git pull && node tools/online.mjs`. It pushes the results to `main` by itself. 109 quotes and 16 links wait for it.
- A key for the daily news check. In the Mac’s terminal run `claude setup-token` and copy what it prints. On GitHub open this repository, Settings, Secrets and variables, Actions, New repository secret. The name is `CLAUDE_CODE_OAUTH_TOKEN` and the value is what was copied. It lasts a year and uses the owner’s Claude plan. Without it the check looks for news every day and writes nothing.
- Leave one switch off for the same check: Settings, Actions, General, “Allow GitHub Actions to create and approve pull requests”. With it off, each item comes as an issue with a link, and the owner opens and merges the pull request. With it on, GitHub names its own bot as the one who opened it.

<!-- zenodo:start -->
## Deposit the open data on Zenodo

The DOI in `data/open-data.js` is https://doi.org/10.5281/zenodo.25871913. The DOI is taken before the files go up, so that the files can name it.

The owner decided on January 1, 2027 that the 18 tables and the entry texts inside them are CC BY 4.0.

1. Release `main` to `live`, so that the public site names the license before Zenodo does: `cd ~/etherscreen.net && git switch main && git pull && git push origin main:live`. If git refuses, run `git fetch origin && git merge origin/live` and then `git push origin main main:live`. Open https://etherscreen.net/data/ and look at it.
2. Sign in at https://zenodo.org, press the plus sign at the top and choose New upload.
3. Under Digital Object Identifier, answer No to “Do you already have a DOI for this upload?” and press “Get a DOI now!”. Save the draft. If the draft is deleted, the DOI is lost.
4. In `data/open-data.js` put the DOI between the quotes of `doi: ''`, without https://doi.org/ in front.
5. Run `node tools/open-data.mjs`, then `node tools/open-data-test.mjs`. The last line has to be OPEN DATA PASS. The DOI is now in every citation, the BibTeX, the RIS, `CITATION.cff` and the package.
6. Drag `release/etherscreen-open-data-1.0.0-2027-01-01.zip` into Files on the draft.
7. Fill in the form with the fields below. Leave every field that is not named here empty.
8. Press Preview, read it, then Publish.
9. Put the DOI on the site: `git commit -am "Add the DOI of the open data" && git push origin main main:live`.

For a later version, change `version` and `date` in `data/open-data.js`, press New version on the Zenodo record and start again at step 3. Each version has its own DOI.

The button in step 3 is in Zenodo’s own help pages. The form itself could not be opened from the machine that wrote this, so a label may read a little differently.

Resource type

```
Dataset
```

Title

```
etherscreen.net open data: tables on the history and practice of anesthesiology
```

Publication date

```
2027-01-01
```

Creators, Add creator, Person. Family name

```
Duong
```

Given names. Leave identifiers and affiliations empty

```
Keith
```

Description

```
Tables from etherscreen.net, a reference site on the history and practice of anesthesiology: drugs, people, equipment, case files, techniques, documents, places, a timeline and terms. Every entry names its sources by key, and the table of sources gives the address and the grade of each. No clinician has reviewed the tables. They are for history and reference and are not medical advice.

The package holds 18 tables, each as JSON and CSV, with a data dictionary, the license and a README. The 18 open data tables and the entry texts inside them are licensed under Creative Commons Attribution 4.0 International (CC BY 4.0): drugs, people, kit, cases, techniques, ideas, fields, job, places, documents, myths, culture, hard, countries, terms, events, news, sources. Two tables of the site are left out because their contents belong to others: drug numbers, and who gives anesthesia, by country. Titles and short quotations inside the texts belong to their authors.
```

Licenses. Zenodo fills this one in by itself, so check that it says

```
Creative Commons Attribution 4.0 International
```

Copyright, if the form asks

```
© 2026 Keith Duong
```

Keywords and subjects, one at a time

```
anesthesiology
anesthesia
history of medicine
anesthetics
pharmacology
medical history
```

Languages

```
English
```

Version

```
1.0.0
```

Publisher

```
Zenodo
```

Related works, Add related work. Relation

```
Is derived from
```

Identifier

```
https://etherscreen.net
```

Scheme

```
URL
```

Resource type of the related work

```
Dataset
```

Visibility of the files and the record

```
Public
```
<!-- zenodo:end -->

## Drug numbers, December 26, 2026

The figures for the 54 drugs are on `main` and `live`. No anesthesiologist has read them yet. The corrected file resolves all 14 findings from the first import.

The file has 980 quotes. During preparation, a script matched 24 word for word against text fetched to the machine. Readers checked 94 against PubMed abstracts. The shell could not reach the drug labels behind the remaining 862. Those quotes were unverified in that review.

Of the 980 quotes, 21 cross cells in printed tables. An exact match depends on how the PDF reader extracts each table. At least one occurs for each of rocuronium, dantrolene, mivacurium, cisatracurium, remimazolam, cipepofol, ondansetron and sevoflurane.

The second source for etomidate pKa matches the paper except for a subscript lost in plain text.

<!-- numbers:start -->
## Check these spec sheets before release

- nitrous mac. Spec sheet 104%. Imported 1.04 atmospheres, the same as 104 percent at sea level.
- enflurane mac. Spec sheet 1.68%. Imported 1.65%.
- methoxyflurane mac. Spec sheet 0.2%. Imported 0.16 %.
<!-- numbers:end -->

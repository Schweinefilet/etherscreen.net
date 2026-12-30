# The entry form

To change an entry that is there, `node tools/entry.mjs edit drug-ether` opens it in this form and writes it when you close the file. The rest of this page is for new entries.

One text file can hold any number of entries. `node tools/entry.mjs check file` reads every source named in it, looks for each quote on the page word for word, and lists what is wrong. `node tools/entry.mjs add file` does the same and then writes `data/` and `evidence/`.

```
# A line that starts with one # is a comment.
@source domino80 | A | Domino, Taming the Ketamine Tiger, Anesthesiology, 2010 | https://pubmed.ncbi.nlm.nih.gov/20693870/

@drug ketamine
name: Ketamine
cls: ind
year: 1964
yearIs: first patient
who: Edward Domino, Guenter Corssen
status: use
one: Used on a patient for the first time in 1964, in Michigan.
  = ket | the first human anesthetic dose was administered on August 3, 1964
body:
Calvin Stevens made it for [[drug-x|Parke-Davis]] in 1962.
  = ket | developed by Parke Davis consultant and organic chemist Calvin Stevens in 1962
  = domino80 | a second source for the same sentence goes on its own line

A blank line starts a new paragraph.
  ~
## A heading for long pages
Every sentence sits on its own line.
  = ket | exact words from the page
disagree: Used when two sources contradict each other.
  = ket | exact words
```

- `=` is evidence: a source key and an exact quote of 25 words at most. ` ... ` may skip words inside a quote.
- `~` marks a sentence that makes no claim of fact. At most a third of an entry, and best none.
- `@source` lines need a grade. A: primary paper, court, coroner, regulator, archive. B: scholarly history, review, museum, society. C: journalism. D: encyclopedia, blog, forum.
- Links look like `[[drug-ether|ether]]`. An entry needs two or more.

Fields by section, besides `name` and `one`:

| Section | Fields | Text |
| --- | --- | --- |
| drug | cls (vol ind rel rev opi oan ben loc ban vas ach eme oth old), year, yearIs, who, status (use lim gone), from (id of the drug it was derived from), spec.* | body |
| person | life, born, died, country, base (two-letter code of the main place of work), teachers, students (ids) | body |
| kit | year, yearIs, who | body |
| case | year, where, cause (a key of data/causes.js), field, people | happened, why, changed |
| tech, idea | year, who | body |
| place | where, lat, lon, open, checked | body |
| doc | year, who, link | body |
| culture | year, type | body |
| term, event | term: name. event: on, kind | text |

Drug `spec.*` parts, each a short phrase with evidence: family, made, firstPatient, approvals, maker, who, route, replacedBy, left, aka, short (the abbreviations that at least two papers print in brackets after the name, the most common first), mac, bloodGas, gwp, origin. Leave out what no source gives, and the page leaves out the row. If you searched for it, add the field to `evidence/_searches.json` with the date and where you looked, and the page says “Not found”.

Every drug shows its formula and skeletal structure. `node tools/structure.mjs get <id> <PubChem number>` fetches the record. In the entry, `spec.formula` holds the formula as PubChem writes it, quoted from the record (source address `https://pubchem.ncbi.nlm.nih.gov/compound/<number>`, grade B, quote `MolecularFormula: C13H16ClNO`). `spec.form` is one or two short sentences on which form is drawn: the salt it is given as, a mixture of mirror image forms, or a single isomer. Leave `spec.form` out when none of these applies.

`works` says how a drug acts, in one to three sentences. `dose` gives the standard published dose, one sentence for each use, and is the only place where amounts may stand. Each of its sentences needs a grade A source, such as the current label or a primary paper.

Use `status: unknown` when present use could not be confirmed. A single withdrawal does not establish worldwide withdrawal.

For cases, write `people` as a JSON array of objects with `name` and `status` (living, recent or historic). Use `people: []` only if nobody is named. Use `notPeople` for place or institution names that the check mistakes for people.

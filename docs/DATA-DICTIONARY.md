<!-- Made by build.mjs from data/open-data.js. Change it there. -->
# Data dictionary

Every column of every table, version 1.0.0. Each table is one JSON and one CSV file in UTF-8 with the same rows. A value that is missing is left out of the JSON and empty in the CSV. In the CSV an object or a list stands in one cell, as JSON. A dot in a column name below is a value inside an object, `[]` is an item of a list and `*` stands for any name.

## drugs

Drugs. Anesthetic drugs and the drugs used beside them, with their history, status and standard published doses. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /drugs/id/ |
| `name` | text | Name of the drug |
| `cls` | code | Class. vol: Inhaled agent, ind: Induction agent, rel: Muscle relaxant, rev: Relaxant reversal, opi: Opioid, oan: Opioid antagonist, ben: Benzodiazepine, ban: Benzodiazepine antagonist, vas: Vasopressor, hyp: Hypotensive agent, bet: Beta blocker, ach: Anticholinergic, eme: Antiemetic, loc: Local anesthetic, oth: Other, old: Before the labels |
| `year` | year | The year the drug is filed under |
| `yearIs` | text | What happened in that year, such as first patient or first made |
| `who` | text | Who did it |
| `status` | code | unknown: Not confirmed, use: In use, lim: Restricted or regional, gone: Gone |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `works` | text | How the drug works |
| `dose` | text | Standard published doses, for reference only. Not medical advice |
| `spec` | object | The facts box. A fact that was not found is left out |
| `spec.family` | text | Chemical family |
| `spec.firstPatient` | text | First patient or first use in people |
| `spec.made` | text | When and by whom it was first made or isolated |
| `spec.origin` | text | Natural source, or the place or substance it comes from |
| `spec.route` | text | Routes it is given by |
| `spec.replacedBy` | text | What took its place |
| `spec.left` | text | Why it left use or is restricted |
| `spec.aka` | text | Other names |
| `spec.short` | text | Abbreviations |
| `spec.form` | text | The form it is supplied in, such as the salt |
| `spec.who` | text | Its place on the World Health Organization list of essential medicines |
| `spec.approvals` | text | Approvals by country and year |
| `spec.maker` | text | Makers |
| `spec.formula` | text | Molecular formula |
| `spec.bloodGas` | text | Blood gas partition coefficient, for inhaled agents |
| `spec.mac` | text | Minimum alveolar concentration, for inhaled agents |
| `spec.gwp` | text | Global warming potential compared with carbon dioxide, for inhaled agents |
| `from` | id | The older drug it descends from, as an id in this table |
| `origin` | text | Country where it was made, where the family tree needs it |
| `firm` | text | Firm that made it, where the family tree needs it |
| `leftYear` | year | The year it was withdrawn |
| `picture` | id | Name of its picture on the site. The pictures are not part of the data |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## people

People. People who changed the field. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /people/id/ |
| `name` | text | Name |
| `life` | text | Years of life as a reader should see them |
| `born` | year | Year of birth, where known. Used for sorting |
| `died` | year | Year of death, where known |
| `order` | year | A year that only places the person in the list when the dates were not found |
| `country` | text | Country or countries of the career |
| `base` | code | Two-letter ISO 3166-1 code of the country where the person mainly worked |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `students` | list of ids | Students who are in this table |
| `teachers` | list of ids | Teachers who are in this table |
| `picture` | id | Name of the picture on the site. The pictures are not part of the data |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## kit

Kit. Equipment, from masks to monitors. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /kit/id/ |
| `name` | text | Name of the piece of equipment |
| `year` | year | The year it is filed under |
| `yearIs` | text | What happened in that year |
| `who` | text | Who made or described it |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `picture` | id | Name of its picture on the site. The pictures are not part of the data |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## cases

Case files. Deaths, disasters and court cases, from published records. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /cases/id/ |
| `name` | text | Name of the case |
| `year` | year | Year of the events |
| `where` | text | Where it happened |
| `cause` | code | The issue examined. coordination: Coordination of care, inherited: Inherited reaction, toxicity: Toxic effect of a drug, mixup: Wrong drug or wrong gas, airway: Breathing tube or airway, contamination: Contaminated drug, fire: Fire or explosion, breathing: Failure to breathe, monitoring: Lack of monitoring, field: Anesthesia outside a hospital, untreated: Pain left untreated, consent: Consent and research ethics, supply: Drug supply |
| `people` | list of objects | The people named in the case |
| `people[].name` | text | Name |
| `people[].status` | code | living, recent for someone who died not long ago, or historic |
| `one` | text | The case in a sentence |
| `happened` | text | What happened |
| `why` | text | Why it happened, as far as the record says |
| `changed` | text | What changed afterward |
| `notPeople` | text | Names in the text that belong to places, courts, firms and journals and not to people. A working note |
| `field` | id | The field that grew out of the case, as an id in the table fields |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the case, as keys in the table sources |

## techniques

Techniques. Ways to give an anesthetic. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /techniques/id/ |
| `name` | text | Name of the technique |
| `year` | year | The year it is filed under |
| `who` | text | Who introduced it |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## ideas

Ideas. Scores, rules and theories. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /ideas/id/ |
| `name` | text | Name of the idea |
| `year` | year | The year it is filed under |
| `who` | text | Who published it |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## fields

Fields. The branches of the specialty. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /fields/id/ |
| `name` | text | Name of the field |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## job

The job. Who gives anesthesia and how they are trained. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /job/id/ |
| `name` | text | Name of the entry |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## places

Places. Museums, monuments and hospitals with a part in the history. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /places/id/ |
| `name` | text | Name of the place |
| `where` | text | Address or city |
| `lat` | degrees | Latitude, north positive, WGS 84 |
| `lon` | degrees | Longitude, east positive, WGS 84 |
| `open` | text | Whether it can be visited |
| `checked` | date | The day the visiting facts were checked, YYYY-MM-DD |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## documents

Documents. Founding papers, books and reports, each described and linked. Their own texts are not in the table. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /documents/id/ |
| `name` | text | Title of the document, or what it is known as |
| `year` | year | Year of the document |
| `who` | text | Author or authors |
| `link` | address | Where the document can be read |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## myths

Myths. Common claims about anesthesia, held against the sources. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /myths/id/ |
| `name` | text | The claim |
| `one` | text | The answer in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## culture

Culture. Anesthesia in film, books, art and language. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /culture/id/ |
| `name` | text | Title of the work, or the thing itself |
| `year` | year | Year of the work |
| `type` | text | Kind of work, such as film or painting |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## hard

Hard history. Experiments without consent and other abuses, from published records. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /hard-history/id/ |
| `name` | text | Name of the entry |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## countries

Written histories of countries. How anesthesia came to a country and who gives it there, in words. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the entry. Its page is /countries/id/ |
| `name` | text | Name of the country |
| `one` | text | The entry in a sentence |
| `body` | text | The entry. An empty line separates paragraphs |
| `disagree` | text | Where good sources contradict each other |
| `sources` | list of keys | Sources of the entry, as keys in the table sources |

## terms

Terms. Terms and slang, explained. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the term. Its address is /terms/#id |
| `name` | text | The term |
| `text` | text | What it means |
| `sources` | list of keys | Sources of the text, as keys in the table sources |

## events

Timeline. Dated events. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the event. Its address is /timeline/#id |
| `on` | date | YYYY-MM-DD, or YYYY-MM or YYYY where no more is known |
| `kind` | text | Kind of event, such as Drug, First, Case or Withdrawn |
| `text` | text | What happened |
| `sources` | list of keys | Sources of the event, as keys in the table sources |

## news

News. News about the field, each item in our words with a link to the report. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | text | Permanent name of the item. Its address is /news/#id |
| `title` | text | Headline, written for the site |
| `url` | address | The report |
| `from` | text | Who published the report |
| `date` | date | Date of the report, in words, such as Dec 21, 2026 |
| `text` | text | The item |
| `sources` | list of keys | Sources of the item, as keys in the table sources |

## numbers

Drug numbers. Figures on each drug, such as onset, half-life and clearance, and its effects on the organs, each with its source and quotation. **Not under CC BY 4.0.** Owner: The publishers of the drug labels and papers named in the column source. Every figure stands beside a word for word quotation from its label or paper, and those words belong to their publishers.

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | id | The drug, as an id in the table drugs |
| `name` | text | Name of the drug |
| `class` | text | Class of the drug. json only |
| `plain` | text | The drug in plain words |
| `route` | text | Route the figures are for. In the csv, the route of the single figure where it differs |
| `fields` | object | Figures by name, such as clearance or half_life. json only |
| `organs` | object | Effects by organ, such as heart or kidney. json only |
| `*.*.value` | text | The figure as the source gives it, or a few words. In the csv, value |
| `*.*.unit` | text | Its unit, or a hyphen where it has none. In the csv, unit |
| `*.*.studied` | text | In whom or how it was measured. In the csv, studied |
| `*.*.source` | key | Its source, as a key in the table sources. In the csv, source |
| `*.*.quote` | text | The words of the source. In the csv, quote |
| `*.*.context` | text | Conditions that belong to the figure. In the csv, context |
| `*.*.route` | text | Route of this figure where it differs from the drug |
| `*.*.direction` | code | For organs: organ is an effect of the drug on the organ, drug is an effect of the organ on the drug, pregnancy concerns mother and child. In the csv, direction |
| `*.*.note` | list of text | Notes on reading the source. In the csv, note |
| `*.*.also` | list of objects | More quotations for the same figure, each with source, quote and sometimes note. In the csv, also |
| `*.*.disagree` | list of objects | Sources that give another figure, each with source and quote and sometimes value, unit, studied and note. In the csv, disagree |
| `*.*.compare` | object | The figure as one number for sorting. json only |
| `*.*.compare.n` | number | The number, or empty. In the csv, n |
| `*.*.compare.unit` | text | The common unit. In the csv, common_unit |
| `*.*.compare.converted` | true or false | Whether the unit was converted. In the csv, converted |
| `*.*.compare.comparable` | yes or no | Whether the number can be set beside those of other drugs. In the csv, comparable |
| `*.*.compare.why` | text | Why not, or how the number was taken from a range. In the csv, why |
| `group` | code | fields or organs. csv only |
| `key` | code | Name of the figure or organ. csv only |
| `value` | text | The figure as the source gives it, or a few words. csv only |
| `unit` | text | Its unit, or a hyphen where it has none. csv only |
| `studied` | text | In whom or how it was measured. csv only |
| `source` | key | Its source, as a key in the table sources. csv only |
| `quote` | text | The words of the source. csv only |
| `context` | text | Conditions that belong to the figure. csv only |
| `n` | number | The figure as one number for sorting. csv only |
| `common_unit` | text | The unit of n. csv only |
| `converted` | true or false | Whether the unit was converted. csv only |
| `comparable` | yes or no | Whether n can be set beside those of other drugs. csv only |
| `why` | text | Why not, or how n was taken from a range. csv only |
| `also` | list of objects | More quotations for the same figure. csv only |
| `note` | list of text | Notes on reading the source. csv only |
| `direction` | code | For organs: organ, drug or pregnancy. csv only |
| `disagree` | list of objects | Sources that give another figure. csv only |

## workforce

Who gives anesthesia, by country. Anesthesia providers in each country, from the 2024 survey and the one before it. **Not under CC BY 4.0.** Owner: The World Federation of Societies of Anaesthesiologists and the authors of its Global Anesthesia Workforce Survey. The figures are the survey’s own, taken over country by country. Two of them come from national records instead.

| Column | Type | Meaning |
| --- | --- | --- |
| `code` | code | Three-letter ISO 3166-1 code of the country |
| `name` | text | Name of the country |
| `doctors` | number | Physicians who give anesthesia |
| `rate` | number | The same, for every 100,000 people |
| `rate2016` | number | Physicians for every 100,000 people in the earlier survey |
| `others` | number | Nurses and others who give anesthesia, for every 100,000 people. Empty where nobody reported any |
| `survey` | number | The rate in the 2024 survey, where a better source contradicts it |
| `from` | text | The better source that the rate comes from, where there is one |

## sources

Sources. Every source of the site, with its address and grade. License: CC BY 4.0.

| Column | Type | Meaning |
| --- | --- | --- |
| `key` | text | Short key that the other tables use |
| `label` | text | What the source is |
| `address` | address | Where it was read |
| `grade` | code | A is a primary paper, a court, a coroner, a regulator or an archive. B is a scholarly history, a review, a museum or a society. C is journalism. D is an encyclopedia, a blog or a forum |
| `same_as` | key | The key of the same document at its first address. A row with this filled in is not counted as a source of its own |

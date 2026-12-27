# Twelve new drugs, independent source review

Seed 2911404805. Draw from the last twelve DRUGS at 6c2c158. Take all ten dose rows. Sample 22 of 65 quoted fields in _numbers.json in file order. From the other claim rows in drug and ledger order, draw one per unrepresented drug, then five more across the remaining pool. Each draw removes the item at floor(n × state / 2^32) after updating state to (1664525 × state + 1013904223) mod 2^32. Row numbers start at one.

The reviewer reopened the cached source texts including PubMed abstracts, checked passages in context, and matched all 63 quotations including secondary evidence after collapsing whitespace only. All dose sources were grade A. A pass means the source supports the claim without overstatement. One scope error in 40. The nicardipine note concerns context. This review covers the sample only.

| Draw | Drug | Part and ledger row | Source | Result |
| --- | --- | --- | --- | --- |
| 1 | esketamine | dose #10 | eskUK | Pass. Adult induction and both routes |
| 2 | dexamethasone | dose #11 | apfel04 | Pass. Apfel trial prophylaxis |
| 3 | tranexamic-acid | dose #11 | crashTwo | Pass. CRASH-2 population and sequence |
| 4 | oxytocin | dose #8 | rx3 | Pass. Postpartum timing and route |
| 5 | esmolol | dose #11 | rx4 | Pass. Immediate control and conditional infusion |
| 6 | nicardipine | dose #11 | rx5 | Pass. Starting rate matches. Clarify when oral treatment is infeasible |
| 7 | ketorolac | dose #12 | rx6 | Pass. IV group read with the exceptions in the next sentence |
| 8 | ketorolac | dose #13 | rx6 | Miss. The renal clause includes advanced impairment, contraindicated under Renal Risk. Narrow it |
| 9 | buprenorphine | dose #10 | rx7 | Pass. Indication, adult routes and timing |
| 10 | magnesium-sulfate | dose #9 | rx8 | Pass. Standard schedule in section 2.2 |
| 11 | tranexamic-acid | numbers.protein_binding | rx2 | Pass. Therapeutic levels |
| 12 | esketamine | numbers.half_life | rx0 | Pass. Terminal phase after nasal spray |
| 13 | magnesium-sulfate | numbers.clearance | rx8 | Pass. Label estimate in preeclampsia |
| 14 | tranexamic-acid | numbers.elimination | rx2 | Pass. Overall urinary recovery |
| 15 | ketorolac | numbers.onset | rx6 | Pass. Analgesic onset |
| 16 | buprenorphine | numbers.half_life | rx7 | Pass. Postoperative IV mean and range |
| 17 | tranexamic-acid | numbers.target | rx2 | Pass. Plasminogen binding |
| 18 | ketorolac | numbers.protein_binding | rx6 | Pass. Human plasma mean |
| 19 | oxytocin | numbers.elimination | rx3 | Pass. Removal from plasma |
| 20 | ketorolac | numbers.elimination | rx6 | Pass. Includes metabolites |
| 21 | nicardipine | numbers.clearance | rx5 | Pass. Weight-normalized plasma clearance |
| 22 | oxytocin | numbers.duration | rx3 | Pass. Both routes |
| 23 | esketamine | numbers.target | eskUK | Pass. Analgesic target |
| 24 | magnesium-sulfate | numbers.volume_of_distribution | mgPK | Pass. Model estimate and sample size |
| 25 | ketorolac | numbers.duration | rx6 | Pass. Usual analgesic duration |
| 26 | esketamine | numbers.clearance | rx0 | Pass. IV mean |
| 27 | oxytocin | numbers.onset | rx3 | Pass. Both routes |
| 28 | esmolol | numbers.metabolism | rx4 | Pass. Red cell esterases |
| 29 | tranexamic-acid | numbers.duration | rx2 | Pass. Serum and tissue intervals |
| 30 | buprenorphine | numbers.clearance | bupPK | Pass. Within-patient comparison |
| 31 | buprenorphine | numbers.duration | rx7 | Pass. IM pharmacologic effect |
| 32 | nicardipine | numbers.volume_of_distribution | rx5 | Pass. Apparent volume |
| 33 | phencyclidine | body #7 | ket | Pass. Stevens, year and compound |
| 34 | decamethonium | body #10 | dorkins | Pass. Historical preference |
| 35 | amylocaine | body #8 | drakeCoc | Pass. Observation during long surgery |
| 36 | oxytocin | spec.aka #13 | rx3 | Pass. Brand name |
| 37 | tranexamic-acid | body #3 | bart08 | Pass. Three trial arms and year |
| 38 | dexamethasone | spec.who #15 | whoEml | Pass. 2025 list section 17.2 |
| 39 | magnesium-sulfate | spec.family #10 | rx8 | Pass. Salt identity |
| 40 | buprenorphine | works #8 | rx7 | Pass. Both receptors |

The edit excluded advanced kidney impairment, clarified the nicardipine indication, and distinguished the usual magnesium schedule from the renal section. A fresh reviewer drew again after the import was expanded.

# Twelve drugs, independent redraw

Seed 62841937. Working tree on new-drugs. The reviewer checked all ten dose sentences in page order, then drew 22 sourced rows without replacement from the new _numbers.json entries in file order, fields before organs. The reviewer drew one sourced body sentence for each still unrepresented drug in page order and filled the remaining slots from all remaining sourced body sentences. Each draw updates the seed with (1664525 × seed + 1013904223) modulo 2^32 and removes the row at floor(seed × pool size / 2^32), counting from zero.

The reviewer read the cached source texts around each excerpt and checked all supporting excerpts, including also, after collapsing whitespace. All 40 claims have support, none exceeds the source and all 72 excerpts match. All dose sources are grade A. No clinical review was performed.

| # | Drug | Ledger field or row | Sources | Supported | Overstates | Exact | Check |
|---|---|---|---|---|---|---|---|
| 1 | esketamine | dose 10 | eskUK | Yes | No | Yes | Adult induction routes distinguished |
| 2 | dexamethasone | dose 11 | apfel04 | Yes | No | Yes | Trial prevention arm |
| 3 | tranexamic-acid | dose 12 | crashTwo | Yes | No | Yes | Trauma trial loading and infusion times |
| 4 | oxytocin | dose 8 | rx3 | Yes | No | Yes | Postpartum intramuscular use after placental delivery |
| 5 | esmolol | dose 11 | rx4 | Yes | No | Yes | Immediate control and optional infusion |
| 6 | nicardipine | dose 11 | rx5 | Yes | No | Yes | Initial infusion without oral therapy |
| 7 | ketorolac | dose 12 | rx6 | Yes | No | Yes | Single intravenous use in younger adults |
| 8 | ketorolac | dose 13 | rx6 | Yes | No | Yes | Reduced single intravenous amount and renal exclusions |
| 9 | buprenorphine | dose 11 | rx7 | Yes | No | Yes | Adult starting routes and minimum intravenous time |
| 10 | magnesium-sulfate | dose 9 | rx8 | Yes | No | Yes | Loading and maintenance with renal and urine exclusions |
| 11 | buprenorphine | onset | rx7 | Yes | No | Yes | Intramuscular and intravenous onset distinguished |
| 12 | nicardipine | volume_of_distribution | rx5 | Yes | No | Yes | Apparent volume per kilogram |
| 13 | magnesium-sulfate | volume_of_distribution | mgPK | Yes | No | Yes | Preeclampsia population model |
| 14 | buprenorphine | half_life | rx7 | Yes | No | Yes | Postoperative adult mean and range |
| 15 | magnesium-sulfate | heart | rx8 | Yes | No | Yes | Bradycardia reported |
| 16 | buprenorphine | volume_of_distribution | buUK | Yes | No | Yes | Prolonged release apparent volume |
| 17 | oxytocin | metabolism | oxUK | Yes | No | Yes | Plasma enzyme during pregnancy |
| 18 | oxytocin | clearance | oxUK | Yes | No | Yes | Metabolic clearance in pregnancy |
| 19 | buprenorphine | lungs | rx7 | Yes | No | Yes | Brain stem respiratory effect |
| 20 | dexamethasone | brain | dexUK | Yes | No | Yes | Reported neurological events |
| 21 | oxytocin | liver | oxUK | Yes | No | Yes | Unstudied liver impairment and predicted effect |
| 22 | magnesium-sulfate | lungs | rx8 | Yes | No | Yes | Source supports respiratory depression in toxicity. See excerpt issue below. |
| 23 | magnesium-sulfate | brain | rx8 | Yes | No | Yes | Central nervous system depression |
| 24 | magnesium-sulfate | protein_binding | rx8 | Yes | No | Yes | Binding to albumin |
| 25 | ketorolac | liver | rx6 | Yes | No | Yes | Small hepatic study and healthy controls |
| 26 | tranexamic-acid | half_life | rx2 | Yes | No | Yes | Terminal phase after intravenous use |
| 27 | esketamine | heart | eskUK | Yes | No | Yes | Both cardiovascular changes |
| 28 | oxytocin | duration | rx3 | Yes | No | Yes | Uterine response by route |
| 29 | nicardipine | kidney | rx5 | Yes | No | Yes | Clearance in moderate renal impairment |
| 30 | tranexamic-acid | heart | rx2 | Yes | No | Yes | Wrong route warning |
| 31 | tranexamic-acid | elimination | rx2 | Yes | No | Yes | Unchanged urinary recovery |
| 32 | buprenorphine | target | rx7 | Yes | No | Yes | Both receptor effects |
| 33 | phencyclidine | body 2 | ket | Yes | No | Yes | Company and synthesis year |
| 34 | decamethonium | body 10 | dorkins | Yes | No | Yes | Long duration as research target |
| 35 | amylocaine | body 3 | drakeCoc, stovHist | Yes | No | Yes | French marketing year and synonym |
| 36 | buprenorphine | body 8 | bupRev | Yes | No | Yes | Reversal can wear off first |
| 37 | tranexamic-acid | body 5 | crashTwo | Yes | No | Yes | Publication year and randomized population |
| 38 | ketorolac | body 3 | ketPost | Yes | No | Yes | Postoperative pain cohort |
| 39 | ketorolac | body 7 | rx6 | Yes | No | Yes | Racemate and enantiomers |
| 40 | esmolol | body 5 | esmInt | Yes | No | Yes | Heart rate response at laryngoscopy |

Row 22 originally quoted a neonatal passage that stopped before the respiratory effect. The general toxicity warning in rx8 explicitly includes respiratory depression. The final import cites the toxicity warning directly. The oxytocin lung citation was also narrowed, the dexamethasone finding was restricted to its studied group, and the buprenorphine liver row now addresses impairment.

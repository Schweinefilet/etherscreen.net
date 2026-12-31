# The study form

One text file for each drug. `node tools/study.mjs check file` opens every source, looks for each quote word for word and says what is wrong. `add` also writes it. Adding a drug that is there replaces its sentences, so keep the whole file (`show` prints most of it, without the figures).

```
# A line that starts with one # is a comment
@source dmKet | A | US label, Ketalar (ketamine), Par Health, revised March 2026, on DailyMed | https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=...&type=display

@study ketamine
hazard: Emergence reactions
doseline: The sources differ on the age limit.
locator dmKet: Uses, §1. Dosing, §2.2. Kinetics, §12.3.
searched toxicity: dmKet, https://pubmed.ncbi.nlm.nih.gov/123/ | Looked for reports of overdose. Neither source describes one.
corrected: The old dose said 1 to 4 mg/kg. The current label says 1 to 4.5.

dose: Starting anesthesia intravenously | The note under the dose. Who it is for and what limits it. No amounts here.
To start anesthesia, 1 to 4.5 mg/kg intravenously, given over a minute.
  = dmKet | exact words

[glance] class
Ketamine starts and maintains general anesthesia.
  = dmKet | exact words from the page, 25 at most
  = dmKet | a second quote from the same source

[adverse] rare
An empty line before the bracket starts a new paragraph.
  = dmKet | exact words
  see: case-tham-luang

[organs] pressure | Arterial pressure | organ | Rises | Healthy adults at induction | 10 to 50% above baseline
One sentence beside the figure.
  = dmKet | exact words

plain: One sentence for a drug that has no figures yet.
field onset | 1 to 2 | minutes | adults, thiopental anesthesia | route=Intravenous
  = key | exact words
field terminal_half_life | 2.5 | hours | healthy volunteers | context=after one intravenous dose
  = key | exact words
field pka | not found
  note: No pKa found in the US label or in two reviews.
field mac | does not apply
organ heart | blood pressure falls | organ | healthy adults
  = key | exact words
drop half_life
```

- Boxes: glance, works, effects, indications, disagree, numbers, organs, adverse, hazard, precautions, populations, monitoring, interactions, toxicity, chemistry. Sentences of a box run on in the order of the file.
- One sentence to an id, one source to a sentence. A sentence needs a grade A or B source, a dose only grade A.
- `[organs]` rows: name, then organ (what the drug does), drug (what organ failure does to the drug) or pregnancy, then the direction in a word or two, who was studied, and if there is one the measurement.
- `searched` takes a box or populations.age, populations.pregnancy, populations.liver, populations.kidney. Name every page that was opened, as a source key or an address.
- `field` rows: value, unit (`-` for words), who was studied, then `route=`, `context=`, `print=` or `compare=19.1,mL/kg/min`. Every drug has onset, duration, half_life, clearance, volume_of_distribution, protein_binding, pka, mac, blood_gas, metabolism, elimination and target, each found, not found or does not apply. `compare` is only for clearance in mL/kg/min, a steady-state volume in L/kg (write the unit as `L/kg at steady state`) and protein binding in `percent bound`.
- The unit is printed after the value. When a value has several parts that reads badly, so say how to print it at the end of the row: `field onset | 0.5 to 2 in the upper jaw, 1 to 4 in the lower jaw | minutes | dental patients | print=0.5 to 2 minutes in the upper jaw, 1 to 4 in the lower jaw`. The numbers must be the same.
- The specific endpoints are iv_bolus_onset, iv_bolus_duration, brain_equilibration, redistribution, infusion_awakening, terminal_half_life and context_sensitive_half_time. Use one only where the source itself defines it that way. infusion_awakening and terminal_half_life need a context. Then `drop` the vaguer onset, duration or half_life if it said the same thing.
- `organ` rows: heart, lungs, brain, liver, kidney and uterus, each found or not found with a note.
- The sentences `early-fall` and `long-fall` in numbers bring up the drawing of falling plasma levels. Use both ids only when sources say that the level falls fast after one dose and more slowly after a long infusion.
- `move adverse | body | first words` moves a sentence of the old text to adverse, indications or chemistry.

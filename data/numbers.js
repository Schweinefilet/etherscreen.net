const NUMBERS = {
  "generated": "2026-12-26",
  "drugs": [
    {
      "id": "propofol",
      "name": "Propofol",
      "class": "Induction agent",
      "route": "Intravenous",
      "plain": "Propofol is the white liquid that sends most patients to sleep for an operation. It works in under a minute and wears off fast.",
      "fields": {
        "onset": {
          "value": "within 40 seconds",
          "unit": "from start of injection",
          "studied": "adults, therapeutic induction dose",
          "source": "labPro",
          "quote": "Intravenous injection of a therapeutic dose of propofol induces anesthesia, with minimal excitation, usually within 40 seconds from the start of injection",
          "compare": {
            "n": 0.67,
            "unit": "minutes",
            "converted": true,
            "comparable": "yes"
          }
        },
        "brain_equilibration": {
          "value": "about 1 to 3 minutes",
          "unit": "blood-brain half-time",
          "studied": "adults",
          "source": "labPro",
          "quote": "the half-time of the blood-brain equilibration is approximately 1 to 3 minutes, accounting for the rate of induction of anesthesia"
        },
        "duration": {
          "value": "awakening within 10 to 15 minutes",
          "unit": "after long-term infusion, minimum effective concentration",
          "studied": "adults, by daily titration to the minimum effective concentration, even after long-term administration",
          "source": "dmPro",
          "quote": "rapid awakening within 10 minutes to 15 minutes can occur even after long-term administration",
          "compare": {
            "n": 12.5,
            "unit": "minutes",
            "converted": true,
            "comparable": "no",
            "why": "time to awakening after a long infusion, not after one dose"
          }
        },
        "half_life": {
          "value": "1 to 3 days",
          "unit": "terminal half-life after a 10-day infusion",
          "studied": "healthy adults",
          "source": "dmPro",
          "quote": "The terminal half-life of propofol after a 10-day infusion is 1 day to 3 days.",
          "compare": {
            "n": 48,
            "unit": "hours",
            "converted": true,
            "comparable": "no",
            "why": "terminal half-life after a 10-day infusion"
          }
        },
        "clearance": {
          "value": "23 to 50",
          "unit": "mL/kg/min",
          "studied": "70 kg adults",
          "source": "dmPro",
          "quote": "Propofol clearance ranges from 23 mL/kg/min to 50 mL/kg/min (1.6 L/min to 3.4 L/min in 70 kg adults).",
          "compare": {
            "n": 36.5,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "approaching 60",
          "unit": "L/kg at steady state, 10-day infusion",
          "studied": "healthy adults",
          "source": "dmPro",
          "quote": "Propofol has a steady-state volume of distribution (10-day infusion) approaching 60 L/kg in healthy adults.",
          "compare": {
            "n": 60,
            "unit": "L/kg",
            "converted": false,
            "comparable": "no",
            "why": "steady state after a 10-day infusion"
          }
        },
        "protein_binding": {
          "value": "free fraction in blood 1.2 to 1.7 percent",
          "unit": "percent",
          "studied": "human serum and erythrocytes in vitro",
          "source": "mazoit99",
          "quote": "Propofol free fraction in blood was 1.2-1.7% at total concentrations ranging from 2.80 to 179 microM",
          "note": [
            "the same paper's split of 50 percent to erythrocytes and 48 percent to serum proteins is in its abstract but is not quoted here"
          ],
          "compare": {
            "n": 98.5,
            "unit": "percent bound",
            "converted": true,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "11",
          "unit": "pKa",
          "studied": "formulation, Description section",
          "source": "dmPro",
          "quote": "The pKa is 11.",
          "compare": {
            "n": 11,
            "unit": "pKa",
            "converted": false,
            "comparable": "yes"
          }
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "hepatic conjugation to inactive metabolites",
          "unit": "-",
          "studied": "adults",
          "source": "dmPro",
          "quote": "It is chiefly eliminated by hepatic conjugation to inactive metabolites which are excreted by the kidney."
        },
        "elimination": {
          "value": "renal excretion of conjugates; glucuronide about 50 percent of dose",
          "unit": "-",
          "studied": "adults",
          "source": "dmPro",
          "quote": "A glucuronide conjugate accounts for about 50% of the administered dose."
        },
        "target": {
          "value": "GABA-A receptor, positive modulation",
          "unit": "-",
          "studied": "mechanism statement on the label",
          "source": "labPro",
          "quote": "propofol is thought to produce its sedative/anesthetic effects by the positive modulation of the inhibitory function of the neurotransmitter GABA"
        }
      },
      "organs": {
        "heart": {
          "value": "arterial hypotension, sometimes greater than 30 percent fall",
          "unit": "-",
          "studied": "adults, spontaneous ventilation at induction",
          "source": "labPro",
          "quote": "the major cardiovascular effect is arterial hypotension (sometimes greater than a 30% decrease) with little or no change in heart rate",
          "direction": "organ"
        },
        "lungs": {
          "value": "apnea over 60 seconds in 12 percent",
          "unit": "-",
          "studied": "adults given 2 to 2.5 mg/kg",
          "source": "labPro",
          "quote": "apnea lasted less than 30 seconds in 7% of patients, 30 seconds to 60 seconds in 24% of patients, and more than 60 seconds in 12% of patients",
          "direction": "organ"
        },
        "brain": {
          "value": "cerebral blood flow, oxygen use and intracranial pressure all fall",
          "unit": "-",
          "studied": "clinical studies with hypocarbia",
          "source": "labPro",
          "quote": "decreases cerebral blood flow, cerebral metabolic oxygen consumption, and intracranial pressure",
          "direction": "organ"
        },
        "liver": {
          "value": "kinetics unchanged in chronic cirrhosis",
          "unit": "-",
          "studied": "people with chronic hepatic cirrhosis",
          "source": "labPro",
          "quote": "The pharmacokinetics of propofol do not appear to be different in people with chronic hepatic cirrhosis",
          "direction": "drug"
        },
        "kidney": {
          "value": "kinetics unchanged in chronic renal impairment",
          "unit": "-",
          "studied": "people with chronic renal impairment",
          "source": "labPro",
          "quote": "or chronic renal impairment compared to adults with normal hepatic and renal function.",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta, may depress the newborn",
          "unit": "-",
          "studied": "obstetrics",
          "source": "dmPro",
          "quote": "DIPRIVAN crosses the placenta, and as with other general anesthetic agents, the administration of DIPRIVAN may be associated with neonatal depression",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "etomidate",
      "name": "Etomidate",
      "class": "Induction agent",
      "route": "Intravenous",
      "plain": "Etomidate puts patients to sleep without dropping the blood pressure much, which is why it is used for people whose hearts are struggling.",
      "fields": {
        "onset": {
          "value": "usually within one minute",
          "unit": "from injection",
          "studied": "adults",
          "source": "labEto",
          "quote": "Intravenous injection of etomidate produces anesthesia characterized by a rapid onset of action, usually within one minute.",
          "compare": {
            "n": 1,
            "unit": "minutes",
            "converted": false,
            "comparable": "yes"
          }
        },
        "duration": {
          "value": "three to five minutes",
          "unit": "of anesthesia",
          "studied": "adults given an average dose of 0.3 mg/kg",
          "source": "labEto",
          "quote": "Duration of anesthesia is dose dependent but relatively brief, usually three to five minutes",
          "compare": {
            "n": 4,
            "unit": "minutes",
            "converted": true,
            "comparable": "yes"
          }
        },
        "half_life": {
          "value": "about 75 minutes",
          "unit": "half-life",
          "studied": "unchanged drug, population not stated on the label",
          "source": "labEto",
          "quote": "and thereafter more slowly with a half-life value of about 75 minutes.",
          "disagree": [
            {
              "source": "valkEto",
              "quote": "An elimination half-life of 2.9-5.5 h is reported in American Society of Anesthesiologists (ASA) class I/II patients",
              "note": "the label's 75 minutes and the review's 2.9 to 5.5 hours are not the same quantity; de Ruiter 1981 reports a beta-phase half-life of 208.8 minutes"
            }
          ],
          "also": [
            {
              "source": "deruiter81",
              "quote": "half-life of the beta-phase 208.8 + or - 64.9 min"
            }
          ],
          "compare": {
            "n": 1.25,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "9.9 to 25.0",
          "unit": "mL/min/kg",
          "studied": "pooled reports",
          "source": "valkEto",
          "quote": "Reported systemic clearances are very variable, with a range from 9.9 mL/min/kg to 25.0 mL/min/kg",
          "also": [
            {
              "source": "deruiter81",
              "quote": "plasma clearance 879 + or - 135 ml.min(-1)"
            }
          ],
          "compare": {
            "n": 17.5,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.15 to 4.7",
          "unit": "L/kg at steady state",
          "studied": "pooled reports",
          "source": "valkEto",
          "quote": "volumes of distribution in steady state are reported to range from 0.15 to 4.7 L/kg",
          "also": [
            {
              "source": "deruiter81",
              "quote": "distribution volume 3.68 + or - 0.66 l.kg(-1) (Vd area) and 2.16 l.kg(-1) (Vdss)"
            }
          ],
          "compare": {
            "n": 2.4,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "76.5",
          "unit": "percent",
          "studied": "man, in vitro; the same sentence gives 75.4 percent for the dog",
          "source": "meuldEto",
          "quote": "Plasma protein binding of etomidate was 75.4% in the dog and 76.5% in man",
          "compare": {
            "n": 76.5,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "4.2",
          "unit": "pKa",
          "studied": "physicochemical",
          "source": "etom",
          "quote": "Etomidate has a pKa of 4.2 and is very hydrophobic at physiologic pH.",
          "disagree": [
            {
              "source": "valkEto",
              "quote": "Because etomidate is a weak base (pKa = 4.5), it is hydrophobic at a physiologic pH of 7.4",
              "note": "two reviews give 4.2 and 4.5; neither cites a primary measurement on its own page"
            }
          ],
          "compare": {
            "n": 4.2,
            "unit": "pKa",
            "converted": false,
            "comparable": "yes"
          }
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "metabolism": {
          "value": "rapid hepatic hydrolysis to a carboxylic acid",
          "unit": "-",
          "studied": "general",
          "source": "labEto",
          "quote": "Etomidate is rapidly metabolized in the liver."
        },
        "elimination": {
          "value": "about 75 percent of the dose in urine on day one",
          "unit": "-",
          "studied": "general",
          "source": "labEto",
          "quote": "Approximately 75% of the administered dose is excreted in the urine during the first day after injection."
        },
        "target": {
          "value": "GABA-A receptor, positive allosteric modulation",
          "unit": "-",
          "studied": "mechanism",
          "source": "valkEto",
          "quote": "produces its hypnotic effect by acting as a positive allosteric modulator of the GABAA receptor"
        }
      },
      "organs": {
        "heart": {
          "value": "little or no effect on cardiac output in severe cardiovascular disease",
          "unit": "-",
          "studied": "patients with severe cardiovascular disease, up to 0.6 mg/kg",
          "source": "labEto",
          "quote": "has little or no effect on myocardial metabolism, cardiac output, peripheral circulation or pulmonary circulation.",
          "direction": "organ"
        },
        "lungs": {
          "value": "apnea of short duration, 5 to 90 seconds, with spontaneous recovery",
          "unit": "-",
          "studied": "general",
          "source": "labEto",
          "quote": "Hyperventilation, hypoventilation, apnea of short duration (5 to 90 seconds with spontaneous recovery)",
          "note": [
            "the slight rise in arterial carbon dioxide is a separate sentence on the label, not quoted here"
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "cerebral blood flow falls 20 to 30 percent; intracranial pressure falls for several minutes",
          "unit": "-",
          "studied": "patients with and without space-occupying lesions",
          "source": "labEto",
          "quote": "Etomidate induction is associated with a transient 20% to 30% decrease in cerebral blood flow.",
          "direction": "organ"
        },
        "liver": {
          "value": "volume of distribution about double in cirrhosis with varices",
          "unit": "-",
          "studied": "patients with cirrhosis and esophageal varices",
          "source": "labEto",
          "quote": "Limited pharmacokinetic data in patients with cirrhosis and esophageal varices suggest that the volume of distribution",
          "direction": "drug"
        },
        "kidney": {
          "value": "substantially excreted by the kidney; greater toxic risk in renal impairment",
          "unit": "-",
          "studied": "patients with impaired renal function",
          "source": "labEto",
          "quote": "the risk of toxic reactions to this drug may be greater in patients with impaired renal function.",
          "direction": "drug"
        },
        "uterus": {
          "value": "insufficient data for obstetrics, including cesarean section",
          "unit": "-",
          "studied": "obstetric patients",
          "source": "labEto",
          "quote": "There are insufficient data to support use of intravenous AMIDATE in obstetrics, including Caesarean section deliveries.",
          "direction": "pregnancy"
        },
        "adrenal": {
          "value": "cortisol and aldosterone fall for about 6 to 8 hours, unresponsive to ACTH",
          "unit": "-",
          "studied": "induction doses",
          "source": "labEto",
          "quote": "These results persist for approximately 6-8 hours and appear to be unresponsive to ACTH stimulation.",
          "direction": "organ"
        }
      }
    },
    {
      "id": "ketamine",
      "name": "Ketamine",
      "class": "Induction agent",
      "route": "Intravenous or intramuscular",
      "plain": "Ketamine keeps the blood pressure and breathing going while it cuts off pain, so it is used in emergencies and in places with little equipment.",
      "fields": {
        "onset": {
          "value": "3 to 4 minutes by muscle",
          "unit": "to surgical anesthesia",
          "studied": "adults, 9 to 13 mg/kg intramuscularly",
          "source": "labKet",
          "quote": "A dose of 9 to 13 mg/kg usually produces surgical anesthesia within 3 to 4 minutes following injection,",
          "note": [
            "the label also gives surgical anesthesia within 30 seconds after 2 mg/kg by vein, in a sentence not quoted here"
          ],
          "compare": {
            "n": 3.5,
            "unit": "minutes",
            "converted": false,
            "comparable": "no",
            "why": "intramuscular; the label's intravenous figure is not quoted here"
          }
        },
        "duration": {
          "value": "12 to 25 minutes by muscle",
          "unit": "of surgical anesthesia",
          "studied": "adults, 9 to 13 mg/kg intramuscularly",
          "source": "labKet",
          "quote": "with the anesthetic effect usually lasting 12 to 25 minutes.",
          "note": [
            "5 to 10 minutes after 2 mg/kg by vein is in a sentence not quoted here"
          ],
          "compare": {
            "n": 18.5,
            "unit": "minutes",
            "converted": true,
            "comparable": "no",
            "why": "intramuscular"
          }
        },
        "half_life": {
          "value": "186 minutes terminal",
          "unit": "half-life",
          "studied": "five healthy volunteers, 125 to 250 mcg/kg intravenously",
          "source": "clements81",
          "quote": "Ketamine was distributed rapidly (T 1/2 alpha = 17 min). The elimination half-life was 186 min.",
          "note": [
            "the label's alpha phase of 10 to 15 minutes is a different measure; Clements and Nimmo report an alpha half-life of 17 minutes"
          ],
          "compare": {
            "n": 3.1,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "not found",
          "note": [
            "no clearance value on the FDA label or in the two reviews opened; Clements 1982 reports bioavailability, not clearance"
          ]
        },
        "volume_of_distribution": {
          "value": "nearly 3",
          "unit": "L/kg",
          "studied": "from Clements and Nimmo 1981, as quoted in the review",
          "source": "ket",
          "quote": "Ketamine has a large volume of distribution of nearly 3 L/kg",
          "compare": {
            "n": 3,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "Dayton 1983 is the primary source but only its title and indexing could be opened; the abstract is not available"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "not on the FDA label or on either review page opened"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "metabolism": {
          "value": "N-dealkylation to norketamine by CYP2B6 and CYP3A4",
          "unit": "-",
          "studied": "general",
          "source": "labKet",
          "quote": "Ketamine is metabolized via N-dealkylation to the active metabolite norketamine primarily by CYP2B6 and CYP3A4"
        },
        "elimination": {
          "value": "hepatic biotransformation after redistribution from the brain",
          "unit": "-",
          "studied": "after intravenous administration",
          "source": "labKet",
          "quote": "from the CNS to slower equilibrating peripheral tissues and hepatic biotransformation to norketamine."
        },
        "target": {
          "value": "NMDA receptor, non-competitive antagonist",
          "unit": "-",
          "studied": "mechanism",
          "source": "labKet",
          "quote": "KETALAR, a racemic mixture of ketamine, is a non-selective, non-competitive antagonist of the N-methyl-D-aspartate (NMDA) receptor"
        },
        "bioavailability": {
          "value": "93 percent by muscle, 17 percent by mouth",
          "unit": "percent",
          "studied": "healthy volunteers",
          "source": "clements82",
          "quote": "Absorption after intramuscular injection was rapid and the bioavailability was 93%."
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure, heart rate and cardiac output all rise",
          "unit": "-",
          "studied": "adults at induction doses",
          "source": "labKet",
          "quote": "Ketamine increases blood pressure, heart rate, and cardiac output.",
          "direction": "organ"
        },
        "lungs": {
          "value": "potent bronchodilator",
          "unit": "-",
          "studied": "patients at high risk for bronchospasm",
          "source": "labKet",
          "quote": "Ketamine is a potent bronchodilator suitable for anesthetizing patients at high risk for bronchospasm.",
          "note": [
            "the label also calls the respiratory depression transient and minimal, in a sentence not quoted here"
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "emergence delirium in about 12 percent",
          "unit": "-",
          "studied": "adults after surgery",
          "source": "labKet",
          "quote": "Emergence delirium (postoperative confusional states or agitation) has occurred in approximately 12% of patients",
          "note": [
            "the label also reports a rise in intracranial pressure, in a sentence not quoted here"
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "hepatobiliary dysfunction with recurrent use",
          "unit": "-",
          "studied": "recurrent or misuse exposure",
          "source": "labKet",
          "quote": "Ketamine administration is associated with hepatobiliary dysfunction (most often a cholestatic pattern),",
          "direction": "organ"
        },
        "kidney": {
          "value": "lower urinary tract and bladder symptoms with chronic use",
          "unit": "-",
          "studied": "chronic use or misuse",
          "source": "labKet",
          "quote": "including dysuria, increased urinary frequency, urgency, urge incontinence, and hematuria have been reported.",
          "direction": "organ"
        },
        "uterus": {
          "value": "not recommended in pregnancy, labor or delivery",
          "unit": "-",
          "studied": "pregnant patients",
          "source": "labKet",
          "quote": "KETALAR use in pregnancy, including obstetrics (either vaginal or abdominal delivery), is not recommended",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "midazolam",
      "name": "Midazolam",
      "class": "Benzodiazepine",
      "route": "Intravenous, intramuscular or oral",
      "plain": "Midazolam calms people before a procedure and usually wipes out the memory of it. It is also used to stop a long seizure.",
      "fields": {
        "onset": {
          "value": "3 to 5 minutes for sedation; about 1.5 minutes for induction",
          "unit": "after intravenous injection",
          "studied": "adults and children; induction with narcotic premedication",
          "source": "dmMid",
          "quote": "Sedation in adult and pediatric patients is achieved within 3 to 5 minutes after intravenous (IV) injection",
          "compare": {
            "n": 3,
            "unit": "minutes",
            "converted": false,
            "comparable": "within class",
            "why": "time to sedation, not to loss of consciousness"
          }
        },
        "duration": {
          "value": "recovery within 2 hours, up to 6 hours in some cases",
          "unit": "-",
          "studied": "adults",
          "source": "dmMid",
          "quote": "usually indicate recovery within 2 hours but recovery may take up to 6 hours in some cases",
          "compare": {
            "n": 120,
            "unit": "minutes",
            "converted": false,
            "comparable": "no",
            "why": "time to recovery, not duration of action"
          }
        },
        "half_life": {
          "value": "1.8 to 6.4 hours, mean about 3",
          "unit": "hours, elimination",
          "studied": "adults on the US label; 1.4 to 2.4 hours in healthy volunteers on the New Zealand data sheet",
          "source": "dmMid",
          "quote": "elimination half-life, 1.8 to 6.4 hours (mean approximately 3 hours)",
          "compare": {
            "n": 3,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "0.25 to 0.54",
          "unit": "L/hr/kg",
          "studied": "adults",
          "source": "dmMid",
          "quote": "total clearance (Cl), 0.25 to 0.54 L/hr/kg",
          "compare": {
            "n": 6.6,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "1.0 to 3.1",
          "unit": "L/kg",
          "studied": "adults",
          "source": "dmMid",
          "quote": "volume of distribution (Vd), 1.0 to 3.1 L/kg",
          "compare": {
            "n": 2.05,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "about 97",
          "unit": "percent, principally albumin",
          "studied": "adults",
          "source": "dmMid",
          "quote": "midazolam is approximately 97% bound to plasma protein, principally albumin",
          "compare": {
            "n": 97,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "neither the US label nor the New Zealand data sheet gives a numeric pKa"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "metabolism": {
          "value": "hydroxylation by CYP3A4",
          "unit": "-",
          "studied": "general",
          "source": "dmMid",
          "quote": "biotransformation of midazolam is mediated by cytochrome P450-3A4"
        },
        "elimination": {
          "value": "renal, mostly as the glucuronide of 1-hydroxymidazolam",
          "unit": "-",
          "studied": "general",
          "source": "dmMid",
          "quote": "The principal urinary excretion product is 1-hydroxy-midazolam in the form of a glucuronide conjugate"
        },
        "target": {
          "value": "GABA-A receptor, potentiation of GABA activity",
          "unit": "-",
          "studied": "mechanism",
          "source": "labMid",
          "quote": "The mechanism of action of midazolam includes potentiation of GABA activity"
        }
      },
      "organs": {
        "heart": {
          "value": "slight to moderate fall in mean arterial pressure and cardiac output",
          "unit": "-",
          "studied": "adults at induction",
          "source": "dmMid",
          "quote": "was associated with a slight to moderate decrease in mean arterial pressure, cardiac output",
          "direction": "organ"
        },
        "lungs": {
          "value": "the ventilatory response to carbon dioxide is depressed",
          "unit": "-",
          "studied": "adults, intravenous",
          "source": "dmMid",
          "quote": "Intravenous induction doses of midazolam depress the ventilatory response to carbon dioxide stimulation",
          "note": [
            "an earlier draft gave apnea in 19 percent; the label's figure is 15.4 percent, so the claim was dropped"
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "cerebrospinal fluid pressure falls moderately",
          "unit": "-",
          "studied": "adults",
          "source": "dmMid",
          "quote": "is associated with a moderate decrease in cerebrospinal fluid pressure",
          "direction": "organ"
        },
        "liver": {
          "value": "clearance falls and half-life rises in hepatic impairment",
          "unit": "-",
          "studied": "patients with hepatic impairment",
          "source": "labMid",
          "quote": "Hepatic impairment reduces the clearance of intravenous midazolam with a subsequent increase in terminal half-life",
          "direction": "drug"
        },
        "kidney": {
          "value": "half-life similar to healthy volunteers in chronic renal failure, but free fraction higher",
          "unit": "-",
          "studied": "chronic renal failure",
          "source": "labMid",
          "quote": "The elimination half-life in patients with chronic renal failure is similar to that in healthy volunteers",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta and enters fetal circulation",
          "unit": "-",
          "studied": "pregnancy and labor",
          "source": "dmMid",
          "quote": "midazolam has been shown to cross the placenta and enter into fetal circulation",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "fentanyl",
      "name": "Fentanyl",
      "class": "Opioid",
      "route": "Intravenous or intramuscular",
      "plain": "Fentanyl is the strong painkiller given during almost every operation. In the doses used in theatre it is short acting, and it slows breathing.",
      "fields": {
        "onset": {
          "value": "7 to 8 minutes by muscle",
          "unit": "to onset of action",
          "studied": "general, intramuscular",
          "source": "labFen",
          "quote": "Following intramuscular administration, the onset of action is from seven to eight minutes",
          "compare": {
            "n": 7.5,
            "unit": "minutes",
            "converted": false,
            "comparable": "no",
            "why": "intramuscular; the label gives no intravenous onset"
          }
        },
        "duration": {
          "value": "30 to 60 minutes of analgesia",
          "unit": "after a single intravenous dose of up to 100 mcg",
          "studied": "adults",
          "source": "labFen",
          "quote": "The usual duration of action of the analgesic effect is 30 to 60 minutes after a single intravenous dose of up to 100 mcg",
          "compare": {
            "n": 45,
            "unit": "minutes",
            "converted": true,
            "comparable": "yes"
          }
        },
        "half_life": {
          "value": "219",
          "unit": "minutes, terminal elimination",
          "studied": "seven healthy male volunteers given 3.2 or 6.4 mcg/kg",
          "source": "mcclain80",
          "quote": "the terminal elimination phase of fentanyl from the body was slow (t1/2 beta = 219 min)",
          "compare": {
            "n": 3.65,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "not found",
          "note": [
            "the label states high first-pass clearance but gives no value; McClain 1980 gives none for humans either"
          ]
        },
        "volume_of_distribution": {
          "value": "4",
          "unit": "L/kg",
          "studied": "general population on the label",
          "source": "labFen",
          "quote": "The volume of distribution for fentanyl is 4 L/kg.",
          "compare": {
            "n": 4,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "84.4",
          "unit": "percent, in human plasma in vitro",
          "studied": "healthy volunteers",
          "source": "meuldFen",
          "quote": "In human plasma, 84.4% of fentanyl was bound",
          "compare": {
            "n": 84.4,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "8.43",
          "unit": "pKa",
          "studied": "physicochemical",
          "source": "wiesner96",
          "quote": "Fentanyl, with a pKa value of 8.43, is also a basic drug.",
          "compare": {
            "n": 8.43,
            "unit": "pKa",
            "converted": false,
            "comparable": "yes"
          }
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "metabolism": {
          "value": "primarily transformed in the liver",
          "unit": "-",
          "studied": "general",
          "source": "labFen",
          "quote": "Fentanyl, which is primarily transformed in the liver, demonstrates a high first-pass clearance"
        },
        "elimination": {
          "value": "about 75 percent in urine, mostly as metabolites; 9 percent in feces",
          "unit": "-",
          "studied": "after an intravenous dose",
          "source": "labFen",
          "quote": "Approximately 9% of the dose is recovered in the feces, primarily as metabolites."
        },
        "target": {
          "value": "opioid agonist",
          "unit": "-",
          "studied": "mechanism; the label names no receptor subtype",
          "source": "labFen",
          "quote": "Fentanyl is an opioid agonist whose principal actions of therapeutic value are analgesic and sedation."
        },
        "peak_respiratory_depression": {
          "value": "5 to 15 minutes",
          "unit": "to peak respiratory depression",
          "studied": "after a single intravenous dose",
          "source": "labFen",
          "quote": "The peak respiratory depressant effect of a single intravenous dose of Fentanyl Citrate Injection is noted 5 to 15 minutes"
        }
      },
      "organs": {
        "heart": {
          "value": "severe bradycardia, hypotension and syncope can occur",
          "unit": "-",
          "studied": "general",
          "source": "labFen",
          "quote": "Fentanyl Citrate Injection may cause severe bradycardia, severe hypotension including orthostatic hypotension, and syncope.",
          "direction": "organ"
        },
        "lungs": {
          "value": "respiratory depression by direct action on brain stem respiratory centers",
          "unit": "-",
          "studied": "general",
          "source": "labFen",
          "quote": "Fentanyl produces respiratory depression by direct action on brain stem respiratory centers.",
          "direction": "organ"
        },
        "brain": {
          "value": "carbon dioxide retention can raise intracranial pressure further",
          "unit": "-",
          "studied": "patients with raised intracranial pressure or brain tumors",
          "source": "labFen",
          "quote": "and the resultant CO2 retention can further increase intracranial pressure.",
          "direction": "organ"
        },
        "liver": {
          "value": "caution in liver dysfunction",
          "unit": "-",
          "studied": "patients with liver dysfunction",
          "source": "labFen",
          "quote": "Fentanyl Citrate Injection should be administered with caution to patients with liver dysfunction",
          "direction": "drug"
        },
        "kidney": {
          "value": "substantially excreted by the kidney; caution in kidney dysfunction",
          "unit": "-",
          "studied": "patients with kidney dysfunction",
          "source": "labFen",
          "quote": "Fentanyl is known to be substantially excreted by the kidney",
          "direction": "drug"
        },
        "uterus": {
          "value": "can prolong labor by weakening contractions",
          "unit": "-",
          "studied": "pregnant women in labor",
          "source": "labFen",
          "quote": "can prolong labor through actions which temporarily reduce the strength, duration, and frequency of uterine contractions.",
          "direction": "organ"
        }
      }
    },
    {
      "id": "sux",
      "name": "Succinylcholine",
      "class": "Depolarizing muscle relaxant",
      "route": "Intravenous or intramuscular",
      "plain": "Succinylcholine paralyzes the muscles within a minute so a breathing tube can go in, and it wears off in about five minutes.",
      "fields": {
        "onset": {
          "value": "about 1 minute by vein; 2 to 3 minutes by muscle",
          "unit": "to block",
          "studied": "adults given 0.3 to 1.1 mg/kg IV",
          "source": "labSux",
          "quote": "Following intravenous administration of doses in this range, neuromuscular blockade develops in about 1 minute;",
          "compare": {
            "n": 1,
            "unit": "minutes",
            "converted": false,
            "comparable": "yes"
          }
        },
        "duration": {
          "value": "maximum block about 2 minutes, recovery in 4 to 6 minutes",
          "unit": "-",
          "studied": "adults, single intravenous dose",
          "source": "labSux",
          "quote": "maximum blockade may persist for about 2 minutes, after which recovery takes place within 4 to 6 minutes.",
          "compare": {
            "n": 5,
            "unit": "minutes",
            "converted": true,
            "comparable": "yes"
          }
        },
        "half_life": {
          "value": "47 seconds",
          "unit": "elimination half-life",
          "studied": "eleven anesthetized patients, small intravenous doses",
          "source": "torda97",
          "quote": "The mean half-life of elimination was 47 s with a 95% confidence interval of 24 to 70 s",
          "disagree": [
            {
              "source": "8122251",
              "quote": "elimination half-life (16.6 +/- 4.8 and 11.7 +/- 4.5 sec)",
              "note": "Hoshi 1993 reports 12 to 17 seconds from arterial sampling in 14 anesthetized patients; Torda 1997 reports 47 seconds from effect modelling"
            }
          ],
          "compare": {
            "n": 0.013,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "37",
          "unit": "mL/min/kg",
          "studied": "seven adults under propofol and remifentanil",
          "source": "roy02",
          "quote": "Total body clearance derived using noncompartmental (37 +/- 7 ml x min(-1) x kg(-1)) and compartmental (37 +/- 9 ml x min(-1) x kg(-1)) approaches were similar.",
          "compare": {
            "n": 37,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "the label gives none; Hoshi 1993 reports 5.6 to 16.4 mL/kg with standard deviations larger than the means, which is not usable"
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "not stated on the Quelicin label"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "not stated on the Quelicin label"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "metabolism": {
          "value": "rapid hydrolysis by plasma cholinesterase",
          "unit": "-",
          "studied": "general",
          "source": "labSux",
          "quote": "Succinylcholine is rapidly hydrolyzed by plasma cholinesterase to succinylmonocholine"
        },
        "elimination": {
          "value": "about 10 percent unchanged in urine",
          "unit": "-",
          "studied": "general",
          "source": "labSux",
          "quote": "About 10% of the drug is excreted unchanged in the urine."
        },
        "target": {
          "value": "cholinergic receptors of the motor end plate, depolarizing agonist",
          "unit": "-",
          "studied": "mechanism",
          "source": "labSux",
          "quote": "As does acetylcholine, it combines with the cholinergic receptors of the motor end plate to produce depolarization."
        }
      },
      "organs": {
        "heart": {
          "value": "no direct effect on the myocardium, but rhythm changes including arrest can follow",
          "unit": "-",
          "studied": "general; children at particular risk",
          "source": "labSux",
          "quote": "Succinylcholine has no direct effect on the myocardium.",
          "direction": "organ"
        },
        "lungs": {
          "value": "prolonged paralysis or weakness in phase II block",
          "unit": "-",
          "studied": "patients with phase II block",
          "source": "labSux",
          "quote": "Prolonged respiratory muscle paralysis or weakness may be observed in patients manifesting this transition to Phase II block",
          "direction": "organ"
        },
        "brain": {
          "value": "transient rise in intracranial pressure",
          "unit": "-",
          "studied": "general",
          "source": "labSux",
          "quote": "QUELICIN may cause a transient increase in intracranial pressure;",
          "note": [
            "the label's statement that it has no effect on consciousness is a separate sentence, not quoted here"
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "plasma cholinesterase activity may be diminished in severe liver disease",
          "unit": "-",
          "studied": "severe liver or kidney disease and other states",
          "source": "labSux",
          "quote": "Plasma cholinesterase activity may be diminished in the presence of genetic abnormalities of plasma cholinesterase",
          "direction": "drug"
        },
        "kidney": {
          "value": "rhabdomyolysis with myoglobinuric acute renal failure has occurred",
          "unit": "-",
          "studied": "general, adverse reactions",
          "source": "labSux",
          "quote": "rhabdomyolysis with possible myoglobinuric acute renal failure",
          "direction": "organ"
        },
        "uterus": {
          "value": "no direct action on the uterus or other smooth muscle",
          "unit": "-",
          "studied": "general",
          "source": "labSux",
          "quote": "Succinylcholine has no direct action on the uterus or other smooth muscle structures.",
          "direction": "organ"
        },
        "potassium": {
          "value": "hyperkalemia risk peaks 7 to 10 days after burns, trauma or denervation",
          "unit": "-",
          "studied": "patients after major burns, trauma or denervation",
          "source": "labSux",
          "quote": "The risk of hyperkalemia in these patients increases over time and usually peaks at 7 to 10 days after the injury.",
          "direction": "organ"
        }
      }
    },
    {
      "id": "rocuronium",
      "name": "Rocuronium",
      "class": "Muscle relaxant",
      "route": "Intravenous",
      "plain": "Rocuronium relaxes the muscles for surgery. It works almost as fast as succinylcholine and lasts about half an hour, and sugammadex reverses it.",
      "fields": {
        "onset": {
          "value": "1.8 minutes to maximum block, median",
          "unit": "minutes",
          "studied": "142 adults, 0.6 mg/kg under opioid, nitrous oxide and oxygen",
          "source": "labRoc",
          "quote": "0.6 (n=142) 1.0 (0.4-6.0) 1.8 (0.6-13.0) 31 (15-85)",
          "compare": {
            "n": 1.8,
            "unit": "minutes",
            "converted": false,
            "comparable": "within class",
            "why": "time to maximum block, not to loss of consciousness"
          }
        },
        "duration": {
          "value": "31 minutes, median, range 15 to 85",
          "unit": "of clinical relaxation",
          "studied": "adults, 0.6 mg/kg under opioid, nitrous oxide and oxygen",
          "source": "labRoc",
          "quote": "This dose may be expected to provide 31 (15-85) minutes of clinical relaxation under opioid/nitrous oxide/oxygen anesthesia.",
          "compare": {
            "n": 31,
            "unit": "minutes",
            "converted": false,
            "comparable": "yes"
          }
        },
        "half_life": {
          "value": "1.4",
          "unit": "hours, beta elimination",
          "studied": "adults",
          "source": "labRoc",
          "quote": "t1/2 β Elimination (hr) 1.4 (0.4) 1.5 (0.4)",
          "compare": {
            "n": 1.4,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "0.25",
          "unit": "L/kg/hr",
          "studied": "adults",
          "source": "labRoc",
          "quote": "Clearance (L/kg/hr) 0.25 (0.08) 0.21 (0.06)",
          "compare": {
            "n": 4.2,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.25",
          "unit": "L/kg at steady state",
          "studied": "adults",
          "source": "labRoc",
          "quote": "Volume of Distribution at Steady State (L/kg) 0.25 (0.04) 0.22 (0.03)",
          "compare": {
            "n": 0.25,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "about 30",
          "unit": "percent of human plasma proteins",
          "studied": "general",
          "source": "labRoc",
          "quote": "Rocuronium is approximately 30% bound to human plasma proteins.",
          "compare": {
            "n": 30,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "not stated on the FDA label or the Pfizer prescribing information"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "metabolism": {
          "value": "eliminated primarily by the liver, from animal studies",
          "unit": "-",
          "studied": "cats and dogs",
          "source": "labRoc",
          "quote": "...rocuronium is eliminated primarily by the liver."
        },
        "elimination": {
          "value": "limited role of the kidney in excretion",
          "unit": "-",
          "studied": "patients with renal dysfunction",
          "source": "labRoc",
          "quote": "Due to the limited role of the kidney in the excretion of rocuronium bromide"
        },
        "target": {
          "value": "cholinergic receptors at the motor end plate, by competition",
          "unit": "-",
          "studied": "mechanism",
          "source": "labRoc",
          "quote": "It acts by competing for cholinergic receptors at the motor end-plate."
        }
      },
      "organs": {
        "heart": {
          "value": "transient tachycardia in about a third of adults; may raise pulmonary vascular resistance",
          "unit": "-",
          "studied": "adults under opioid, nitrous oxide and oxygen",
          "source": "labRoc",
          "quote": "were accompanied by transient tachycardia (30% or greater increases) in about one-third of adult patients",
          "direction": "organ"
        },
        "lungs": {
          "value": "paralysis leading to respiratory arrest if given without ventilation",
          "unit": "-",
          "studied": "medication error risk",
          "source": "labRoc",
          "quote": "Administration of Rocuronium Bromide Injection results in paralysis, which may lead to respiratory arrest and death,",
          "direction": "organ"
        },
        "brain": {
          "value": "no known effect on consciousness, pain threshold or cerebration",
          "unit": "-",
          "studied": "general",
          "source": "labRoc",
          "quote": "Rocuronium Bromide Injection has no known effect on consciousness, pain threshold, or cerebration.",
          "direction": "organ"
        },
        "liver": {
          "value": "clinical duration moderately prolonged, median 60 minutes",
          "unit": "-",
          "studied": "hepatic impairment, 0.6 mg/kg under isoflurane",
          "source": "labRoc",
          "quote": "the median (range) clinical duration of 60 (35-166) minutes was moderately prolonged",
          "direction": "drug"
        },
        "kidney": {
          "value": "duration not prolonged in renal dysfunction",
          "unit": "-",
          "studied": "patients with renal dysfunction",
          "source": "labRoc",
          "quote": "In patients with renal dysfunction, the duration of neuromuscular blockade was not prolonged;",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta; umbilical venous levels 18 percent of maternal",
          "unit": "-",
          "studied": "obstetric patients after thiopental induction",
          "source": "labRoc",
          "quote": "The umbilical venous plasma concentrations were 18% of maternal concentrations at delivery.",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "sugammadex",
      "name": "Sugammadex",
      "class": "Relaxant reversal",
      "route": "Intravenous",
      "plain": "Sugammadex is a ring-shaped molecule that traps rocuronium in the blood, so paralysis ends in minutes instead of being waited out.",
      "fields": {
        "onset": {
          "value": "faster than neostigmine to a train-of-four ratio of 0.9",
          "unit": "minutes",
          "studied": "children aged 2 to under 17 years, 2 mg/kg",
          "source": "labSug",
          "quote": "Recovery to a TOF ratio of ≥0.9 was statistically significantly faster",
          "note": [
            "the label's geometric means of 1.7 minutes against 7.4 are further on in the same sentence and are not quoted here"
          ]
        },
        "duration": {
          "value": "does not apply",
          "note": [
            "a reversal agent, so clinical duration of block does not apply"
          ]
        },
        "half_life": {
          "value": "about 2 hours; 4, 6 and 19 hours in mild, moderate and severe renal impairment",
          "unit": "hours",
          "studied": "adults with normal renal function",
          "source": "labSug",
          "quote": "the elimination half-life (t1/2) of sugammadex is about 2 hours.",
          "compare": {
            "n": 2,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "about 88",
          "unit": "mL/min",
          "studied": "adults with normal renal function",
          "source": "labSug",
          "quote": "the estimated plasma clearance is about 88 mL/min (based on compartmental pharmacokinetic analysis).",
          "compare": {
            "n": 1.26,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "approximately 11 to 14",
          "unit": "liters at steady state",
          "studied": "adults with normal renal function",
          "source": "labSug",
          "quote": "The observed steady-state volume of distribution of sugammadex is approximately 11 to 14 liters.",
          "compare": {
            "n": 0.18,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "none",
          "unit": "-",
          "studied": "in vitro, male human plasma and whole blood",
          "source": "labSug",
          "quote": "Neither sugammadex nor the complex of sugammadex and rocuronium binds to plasma proteins or erythrocytes.",
          "compare": {
            "n": 0,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "not stated on the Bridion label"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous drug"
          ]
        },
        "metabolism": {
          "value": "no metabolites observed in clinical studies",
          "unit": "-",
          "studied": "clinical studies",
          "source": "labSug",
          "quote": "In clinical studies, no metabolites of sugammadex have been observed."
        },
        "elimination": {
          "value": "96 percent of the dose in urine",
          "unit": "-",
          "studied": "adults with normal renal function",
          "source": "labSug",
          "quote": "Ninety-six percent (96%) of the dose was excreted in urine."
        },
        "target": {
          "value": "rocuronium and vecuronium themselves, by forming a complex; no receptor",
          "unit": "-",
          "studied": "mechanism",
          "source": "labSug",
          "quote": "It forms a complex with the neuromuscular blocking agents rocuronium and vecuronium."
        }
      },
      "organs": {
        "heart": {
          "value": "no clinically relevant QTc prolongation at twice the maximum dose",
          "unit": "-",
          "studied": "adults",
          "source": "labSug",
          "quote": "sugammadex does not prolong the QTc interval to any clinically relevant extent.",
          "direction": "organ"
        },
        "lungs": {
          "value": "not found",
          "note": [
            "sections 11, 12 and 14 of the label say nothing; the warnings section covers respiratory monitoring"
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "does not apply",
          "note": [
            "does not cross into the central nervous system in any statement on the label"
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "not metabolized nor excreted by the liver",
          "unit": "-",
          "studied": "hepatic impairment",
          "source": "labSug",
          "quote": "not metabolized nor excreted by the liver",
          "direction": "drug"
        },
        "kidney": {
          "value": "17-fold higher exposure in severe renal impairment",
          "unit": "-",
          "studied": "patients with severe renal impairment",
          "source": "labSug",
          "quote": "leading to 17-fold higher overall exposure in patients with severe renal impairment.",
          "direction": "drug"
        },
        "uterus": {
          "value": "not found",
          "note": [
            "sections 11, 12 and 14 of the label say nothing; pregnancy is in section 8.1"
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "sevoflurane",
      "name": "Sevoflurane",
      "class": "Inhaled agent",
      "route": "Inhaled",
      "plain": "Sevoflurane is the gas children breathe to go to sleep. It does not sting the airway, and patients wake soon after it is turned off.",
      "fields": {
        "onset": {
          "value": "about 1 minute to reach half the inspired concentration",
          "unit": "-",
          "studied": "seven healthy male volunteers, against 4 to 8 minutes for isoflurane",
          "source": "labSev",
          "quote": "The time for the concentration in the alveoli to reach 50% of the inspired concentration was 4-8 minutes for isoflurane and approximately 1 minute for sevoflurane.",
          "compare": {
            "n": 1,
            "unit": "minutes",
            "converted": false,
            "comparable": "no",
            "why": "time to half the inspired concentration, not a clinical endpoint"
          }
        },
        "duration": {
          "value": "emergence 11.3 minutes against 15.8 for halothane",
          "unit": "minutes",
          "studied": "children, sevoflurane against halothane, Table 2",
          "source": "labSev",
          "quote": "Emergence 11.3 ± 0.7 (n = 293) 15.8 ± 0.8 (n = 252)",
          "compare": {
            "n": 11.3,
            "unit": "minutes",
            "converted": false,
            "comparable": "no",
            "why": "emergence time in children against halothane"
          }
        },
        "half_life": {
          "value": "about 21 hours for the fluoride ion, range 10 to 48",
          "unit": "hours",
          "studied": "healthy individuals",
          "source": "labSev",
          "quote": "as compared to a mean of approximately 21 hours (range 10-48 hours) in normal healthy individuals",
          "compare": {
            "n": 21,
            "unit": "hours",
            "converted": false,
            "comparable": "no",
            "why": "half-life of the fluoride ion, not of sevoflurane"
          }
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "an inhaled agent, cleared mostly by exhalation, so plasma clearance is not reported"
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "an inhaled agent; partition coefficients take the place of a volume of distribution"
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "the label states that displacement of drugs from serum and tissue proteins has not been investigated"
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "not an ionizable drug"
          ]
        },
        "mac": {
          "value": "2.1 percent in oxygen at age 40",
          "unit": "percent",
          "studied": "a 40-year-old adult",
          "source": "labSev",
          "quote": "Minimum alveolar concentration (MAC) of sevoflurane in oxygen for a 40-year-old adult is 2.1%.",
          "note": [
            "the label's full MAC-by-age table (3.3 percent in neonates to 1.4 percent at 80) was read only as a paraphrase, so it is not quoted here"
          ],
          "compare": {
            "n": 2.1,
            "unit": "percent in oxygen",
            "converted": false,
            "comparable": "yes"
          }
        },
        "blood_gas": {
          "value": "0.63 to 0.69",
          "unit": "blood/gas partition coefficient at 37 C",
          "studied": "adults",
          "source": "labSev",
          "quote": "(blood/gas partition coefficient @ 37°C = 0.63-0.69)",
          "also": [
            {
              "source": "strum87",
              "quote": "we found a blood/gas partition coefficient of 0.686 +/- 0.047 (mean +/- SD)"
            }
          ],
          "compare": {
            "n": 0.66,
            "unit": "coefficient at 37 C",
            "converted": true,
            "comparable": "yes"
          }
        },
        "metabolism": {
          "value": "about 5 percent of the dose, by CYP2E1 to hexafluoroisopropanol",
          "unit": "percent",
          "studied": "in vivo studies",
          "source": "labSev",
          "quote": "approximately 5% of the sevoflurane dose may be metabolized"
        },
        "elimination": {
          "value": "mostly exhaled unchanged; up to 3.5 percent as inorganic fluoride in urine",
          "unit": "-",
          "studied": "general",
          "source": "labSev",
          "quote": "Up to 3.5% of the sevoflurane dose appears in the urine as inorganic fluoride."
        },
        "target": {
          "value": "not found",
          "note": [
            "the label gives no molecular target; the site's own entry says this class acts on GABA and NMDA receptors"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "a dose-related cardiac depressant; blood pressure falls with dose",
          "unit": "-",
          "studied": "adults",
          "source": "labSev",
          "quote": "Sevoflurane is a dose-related cardiac depressant.",
          "direction": "organ"
        },
        "lungs": {
          "value": "respiratory depression, which opioids can deepen",
          "unit": "-",
          "studied": "general",
          "source": "labSev",
          "quote": "Sevoflurane may cause respiratory depression, which may be augmented by opioid",
          "note": [
            "an earlier draft gave 2 percent laryngospasm and 5 percent breathholding; those come from a table of 836 induction events, not from the mask-induction cohort of 507, so they were dropped"
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "rare seizures reported",
          "unit": "-",
          "studied": "general; the preserved intracranial pressure response at 0.5 and 1 MAC in 22 monitored patients is on the label but not quoted here",
          "source": "labSev",
          "quote": "Rare cases of seizures have been reported in association with sevoflurane use",
          "direction": "organ"
        },
        "liver": {
          "value": "no serum inorganic fluoride above 45 micromol/L",
          "unit": "-",
          "studied": "16 patients with mild-to-moderate hepatic impairment",
          "source": "labSev",
          "quote": "No serum inorganic fluoride level exceeded 45 µM/L",
          "note": [
            "the post-marketing reports of hepatitis, necrosis and failure are on the label but are not quoted here"
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "exposure should not exceed 2 MAC-hours at fresh gas flow of 1 to under 2 L/min",
          "unit": "-",
          "studied": "general; the label ties proteinuria and glycosuria to long procedures at low flow",
          "source": "labSev",
          "quote": "sevoflurane exposure should not exceed 2 MAC·hours at flow rates of 1 to < 2 L/min",
          "direction": "organ"
        },
        "uterus": {
          "value": "relaxes uterine smooth muscle and may contribute to uterine atony",
          "unit": "-",
          "studied": "general",
          "source": "labSev",
          "quote": "Sevoflurane can cause uterine smooth muscle relaxation and may contribute to uterine atony",
          "direction": "organ"
        }
      }
    },
    {
      "id": "bupivacaine",
      "name": "Bupivacaine",
      "class": "Local anesthetic",
      "route": "Infiltration, nerve block, epidural",
      "plain": "Bupivacaine numbs one part of the body for hours, which is why it is used for epidurals in labor and for nerve blocks after surgery.",
      "fields": {
        "onset": {
          "value": "2 to 10 minutes after dental injection",
          "unit": "-",
          "studied": "dental use",
          "source": "labBup",
          "quote": "The onset of action following dental injections is usually 2 to 10 minutes and may last up to 7 hours.",
          "compare": {
            "n": 6,
            "unit": "minutes",
            "converted": true,
            "comparable": "no",
            "why": "after dental injection; onset differs by block"
          }
        },
        "duration": {
          "value": "up to 7 hours after dental injection; prolonged by epinephrine 1:200,000",
          "unit": "-",
          "studied": "dental use; with epinephrine",
          "source": "labBup",
          "quote": "The duration of anesthetic effect is prolonged by the addition of epinephrine 1:200,000.",
          "compare": {
            "n": 420,
            "unit": "minutes",
            "converted": false,
            "comparable": "no",
            "why": "after dental injection, upper figure"
          }
        },
        "half_life": {
          "value": "2.7 hours",
          "unit": "half-life",
          "studied": "adults on the label; 157 to 210 minutes by enantiomer in ten healthy men",
          "source": "labBup",
          "quote": "The half-life of bupivacaine in adults is 2.7 hours.",
          "also": [
            {
              "source": "burmBup",
              "quote": "R(+) \"210 +/- 95 min\"; S(-) \"157 +/- 77 min\""
            }
          ],
          "compare": {
            "n": 2.7,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "0.395 L/min for R(+) and 0.317 L/min for S(-)",
          "unit": "L/min, total plasma",
          "studied": "ten healthy males, 30 mg racemate over 10 minutes intravenously",
          "source": "burmBup",
          "quote": "R(+)-bupivacaine \"0.395 +/- 0.076 l min-1\"; S(-)-bupivacaine \"0.317 +/- 0.067 l min-1\"",
          "compare": {
            "n": 5.6,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "84 L for R(+) and 54 L for S(-)",
          "unit": "liters at steady state",
          "studied": "ten healthy males",
          "source": "burmBup",
          "quote": "At steady state, R(+) \"84 +/- 29 l\" and S(-) \"54 +/- 20 l\"",
          "compare": {
            "n": 1.2,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "95",
          "unit": "percent",
          "studied": "placental transfer section of the label",
          "source": "labBup",
          "quote": "Bupivacaine with a high protein binding capacity (95%) has a low fetal/maternal ratio (0.2 to 0.4).",
          "compare": {
            "n": 95,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "not on the Marcaine label; Strichartz 1990 gives 7.92 to 8.21 for amide local anesthetics as a class, not a bupivacaine value on the page opened"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "local anesthetic"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "local anesthetic"
          ]
        },
        "metabolism": {
          "value": "hepatic conjugation; pipecoloxylidine is the major metabolite",
          "unit": "-",
          "studied": "general",
          "source": "labBup",
          "quote": "Amide-type local anesthetics such as bupivacaine are metabolized primarily in the liver via conjugation"
        },
        "elimination": {
          "value": "renal; only 6 percent excreted unchanged",
          "unit": "percent",
          "studied": "general",
          "source": "labBup",
          "quote": "Only 6% of bupivacaine is excreted unchanged in the urine."
        },
        "target": {
          "value": "raises the threshold for electrical excitation in the nerve",
          "unit": "-",
          "studied": "mechanism",
          "source": "labBup",
          "quote": "Bupivacaine blocks the generation and the conduction of nerve impulses, presumably by increasing the threshold",
          "note": [
            "the label names no ion channel; sodium channel blockade is not stated on this source"
          ]
        },
        "time_to_peak_blood_level": {
          "value": "30 to 45 minutes",
          "unit": "after caudal, epidural or peripheral nerve block",
          "studied": "adults",
          "source": "labBup",
          "quote": "peak levels of bupivacaine in the blood are reached in 30 to 45 minutes"
        }
      },
      "organs": {
        "heart": {
          "value": "toxic concentrations depress conduction and excitability, up to atrioventricular block",
          "unit": "-",
          "studied": "toxic blood concentrations",
          "source": "labBup",
          "quote": "toxic blood concentrations depress cardiac conduction and excitability, which may lead to atrioventricular block,",
          "direction": "organ"
        },
        "lungs": {
          "value": "apnea may occur in overdose",
          "unit": "-",
          "studied": "overdose",
          "source": "labBup",
          "quote": "Respiratory abnormalities, including apnea, may occur.",
          "direction": "organ"
        },
        "brain": {
          "value": "restlessness, tremors and shivering progressing to convulsions",
          "unit": "-",
          "studied": "rising blood concentrations",
          "source": "labBup",
          "quote": "Apparent central stimulation is manifested as restlessness, tremors, and shivering, progressing to convulsions,",
          "direction": "organ"
        },
        "liver": {
          "value": "reduced dosing and more monitoring in moderate to severe hepatic impairment",
          "unit": "-",
          "studied": "patients with moderate to severe hepatic impairment, section 5.10",
          "source": "labBup",
          "quote": "Because amide local anesthetics such as bupivacaine are metabolized by the liver, consider reduced dosing and increased",
          "direction": "drug"
        },
        "kidney": {
          "value": "substantially excreted by the kidney; greater risk in renal impairment",
          "unit": "-",
          "studied": "patients with impaired renal function",
          "source": "labBup",
          "quote": "the risk of adverse reactions to this drug may be greater in patients with impaired renal function.",
          "direction": "drug"
        },
        "uterus": {
          "value": "epidural anesthesia has been reported to prolong the second stage of labor",
          "unit": "-",
          "studied": "obstetric patients",
          "source": "labBup",
          "quote": "Epidural anesthesia has been reported to prolong the second stage of labor",
          "direction": "organ"
        }
      }
    }
  ],
  "weight_basis": "70 kg, used for sugammadex and bupivacaine clearance and volume of distribution, both reported per person rather than per kilogram",
  "sources": [
    "labPro",
    "dmPro",
    "mazoit99",
    "labEto",
    "etom",
    "valkEto",
    "deruiter81",
    "meuldEto",
    "labKet",
    "clements82",
    "clements81",
    "ket",
    "dayton83",
    "dmMid",
    "labMid",
    "greenblatt84",
    "labFen",
    "mcclain80",
    "meuldFen",
    "wiesner96",
    "labSux",
    "roy02",
    "torda97",
    "labRoc",
    "pfizerRoc",
    "labSug",
    "labSev",
    "strum87",
    "holaday",
    "labBup",
    "burmBup",
    "strichartz90",
    "8122251"
  ]
};

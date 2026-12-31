const NUMBERS = {
  "generated": "2026-12-31",
  "drugs": [
    {
      "id": "propofol",
      "name": "Propofol",
      "class": "Induction agent",
      "route": "Intravenous",
      "plain": "Read each time with its endpoint and the way propofol was given.",
      "fields": {
        "iv_bolus_onset": {
          "value": "usually within 40",
          "unit": "seconds",
          "studied": "adults, therapeutic induction dose",
          "source": "labPro",
          "quote": "Intravenous injection of a therapeutic dose of propofol induces anesthesia, with minimal excitation, usually within 40 seconds from the start of injection",
          "context": "from the start of injection"
        },
        "iv_bolus_duration": {
          "value": "4 to 6",
          "unit": "minutes",
          "studied": "Single IV bolus, UK product information",
          "source": "ukProBolus",
          "quote": "The duration of action after a single bolus administration is short due to the rapid metabolism and excretion (4-6 minutes)."
        },
        "brain_equilibration": {
          "value": "about 1 to 3",
          "unit": "minutes",
          "studied": "adults",
          "source": "labPro",
          "quote": "the half-time of the blood-brain equilibration is approximately 1 to 3 minutes, accounting for the rate of induction of anesthesia"
        },
        "redistribution": {
          "value": "Drug moves from the brain into tissues such as muscle and fat.",
          "unit": "-",
          "studied": "Recovery after a single induction bolus",
          "source": "oaPropofol",
          "quote": "It undergoes rapid redistribution from the brain and other highly perfused tissues into less well perfused tissues (e.g., muscle, fat).",
          "also": [
            {
              "source": "oaPropofol",
              "quote": "This explains the rapid recovery from a single bolus dose for the induction of anesthesia."
            }
          ]
        },
        "infusion_awakening": {
          "value": "awakening can occur within 10 to 15",
          "unit": "minutes",
          "studied": "adults, by daily titration to the minimum effective concentration, even after long-term administration",
          "source": "dmPro",
          "quote": "rapid awakening within 10 minutes to 15 minutes can occur even after long-term administration",
          "also": [
            {
              "source": "dmPro",
              "quote": "By daily titration of DIPRIVAN dosage to achieve only the minimum effective therapeutic concentration"
            }
          ],
          "context": "after a long infusion with daily adjustment to the minimum effective concentration"
        },
        "terminal_half_life": {
          "value": "1 to 3",
          "unit": "days",
          "studied": "Adults after a 10-day infusion",
          "source": "dmPro",
          "quote": "The terminal half-life of propofol after a 10-day infusion is 1 day to 3 days.",
          "context": "after a 10-day infusion"
        },
        "context_sensitive_half_time": {
          "value": "Time for plasma concentration to fall by 50% after stopping an infusion of a given duration.",
          "unit": "-",
          "studied": "Model definition, no individual waking time",
          "source": "hughes92",
          "quote": "The time required for the plasma drug concentration to decline by 50% after terminating each infusion",
          "also": [
            {
              "source": "hughes92",
              "quote": "was designated the \"context-sensitive half-time,\" where \"context\" refers to infusion duration."
            }
          ]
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
          "unit": "L/kg",
          "studied": "healthy adults",
          "source": "dmPro",
          "quote": "Propofol has a steady-state volume of distribution (10-day infusion) approaching 60 L/kg in healthy adults.",
          "compare": {
            "comparable": "no",
            "why": "steady state after a 10-day infusion"
          },
          "context": "at steady state after a 10-day infusion"
        },
        "protein_binding": {
          "value": "free fraction in blood 1.2 to 1.7 percent. Red cells bind 50%, serum proteins 48%",
          "unit": "percent",
          "studied": "human serum and erythrocytes in vitro",
          "source": "mazoit99",
          "quote": "Propofol free fraction in blood was 1.2-1.7% at total concentrations ranging from 2.80 to 179 microM",
          "compare": {
            "comparable": "no",
            "why": "whole blood includes red cell binding"
          },
          "also": [
            {
              "source": "mazoit99",
              "quote": "Fifty percent was bound to erythrocytes and 48% to serum proteins, almost exclusively to human serum albumin."
            }
          ]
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
          "quote": "A glucuronide conjugate accounts for about 50% of the administered dose.",
          "also": [
            {
              "source": "dmPro",
              "quote": "It is chiefly eliminated by hepatic conjugation to inactive metabolites which are excreted by the kidney."
            }
          ]
        },
        "target": {
          "value": "GABA-A receptor, positive modulation",
          "unit": "-",
          "studied": "mechanism statement on the label",
          "source": "labPro",
          "quote": "propofol is thought to produce its sedative/anesthetic effects by the positive modulation of the inhibitory function of the neurotransmitter GABA",
          "also": [
            {
              "source": "labPro",
              "quote": "of the neurotransmitter GABA through the ligand-gated GABAA receptors."
            }
          ]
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
          "quote": "more than 60 seconds in 12% of patients",
          "direction": "organ",
          "also": [
            {
              "source": "labPro",
              "quote": "apnea lasted less than 30 seconds in 7% of patients"
            },
            {
              "source": "labPro",
              "quote": "30 seconds to 60 seconds in 24% of patients"
            }
          ],
          "note": [
            "three runs of one sentence in the label's apnea paragraph, quoted separately so each stays under the site's 25-word limit"
          ]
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
        "iv_bolus_onset": {
          "value": "usually within one",
          "unit": "minute",
          "studied": "label statement for intravenous injection",
          "context": "after injection",
          "source": "dmEto",
          "quote": "Intravenous injection of etomidate produces anesthesia characterized by a rapid onset of action, usually within one minute."
        },
        "iv_bolus_duration": {
          "value": "3 to 5",
          "unit": "minutes",
          "studied": "label statement for the average induction dose",
          "context": "of anesthesia",
          "source": "dmEto",
          "quote": "Duration of anesthesia is dose dependent but relatively brief, usually three to five minutes when an average dose of 0.3 mg/kg is employed."
        },
        "brain_equilibration": {
          "value": "1.55",
          "unit": "minutes",
          "studied": "18 healthy volunteers, brief infusion",
          "source": "kaneda11",
          "quote": "t(1/2)k(e0) was 1.550 min.",
          "also": [
            {
              "source": "kaneda11",
              "quote": "Eighteen American Society of Anesthesiologists status I or II volunteers received etomidate"
            }
          ]
        },
        "redistribution": {
          "value": "The drug leaves its site of action for other tissues, and this sets how long one dose works",
          "unit": "-",
          "studied": "general statement in a review",
          "source": "oaEto",
          "quote": "Duration of action is dependent on redistribution of the drug from its active site."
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
        "terminal_half_life": {
          "value": "about 5.5",
          "unit": "hours",
          "studied": "six patients ventilated after surgery",
          "context": "after a prolonged infusion",
          "source": "hebron83",
          "quote": "The plasma terminal half-life was found to be about 5.5 h",
          "also": [
            {
              "source": "hebron83",
              "quote": "Pharmacokinetics of etomidate associated with prolonged i.v. infusion."
            },
            {
              "source": "hebron83",
              "quote": "Plasma concentrations of etomidate have been measured in six patients who required intermittent positive pressure ventilation following surgery."
            }
          ]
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
              "note": "two reviews give 4.2 and 4.5; neither cites a primary measurement on its own page. The paper prints pKa with a subscript a, which plain text cannot carry"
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
          "quote": "It produces its effect by acting as a positive allosteric modulator on the γ-aminobutyric acid type A receptor"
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
          "value": "3 to 4 minutes",
          "unit": "to surgical anesthesia",
          "studied": "adults, 9 to 13 mg/kg intramuscularly",
          "source": "labKet",
          "quote": "A dose of 9 to 13 mg/kg usually produces surgical anesthesia within 3 to 4 minutes following injection,",
          "note": [
            "not lined up against the other drugs: this is the intramuscular figure, and the label's intravenous figure sits inside a dosing sentence that is not quoted here"
          ]
        },
        "iv_bolus_onset": {
          "value": "within 30",
          "unit": "seconds",
          "studied": "label statement for the average intravenous dose",
          "context": "after injection, for surgical anesthesia",
          "source": "dmKet",
          "quote": "The average amount required to produce 5 to 10 minutes of surgical anesthesia within 30 seconds following injection is 2 mg/kg."
        },
        "duration": {
          "value": "12 to 25 minutes",
          "unit": "of surgical anesthesia",
          "studied": "adults, 9 to 13 mg/kg intramuscularly",
          "source": "labKet",
          "quote": "with the anesthetic effect usually lasting 12 to 25 minutes.",
          "note": [
            "not lined up against the other drugs: this is the intramuscular figure, and the label's intravenous figure sits inside a dosing sentence that is not quoted here"
          ]
        },
        "iv_bolus_duration": {
          "value": "5 to 10",
          "unit": "minutes",
          "studied": "label statement for the average intravenous dose",
          "context": "of surgical anesthesia",
          "source": "dmKet",
          "quote": "The average amount required to produce 5 to 10 minutes of surgical anesthesia within 30 seconds following injection is 2 mg/kg."
        },
        "redistribution": {
          "value": "First phase about 45 minutes long, with a half-life of 10 to 15 minutes",
          "unit": "-",
          "studied": "after intravenous administration",
          "source": "dmKet",
          "quote": "the ketamine concentration has an initial slope (alpha phase) lasting about 45 minutes with a half-life of 10 to 15 minutes."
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
        "context_sensitive_half_time": {
          "value": "30 minutes after 1 hour, rising to 55 minutes after 5 hours",
          "unit": "-",
          "studied": "simulated infusion in a small child",
          "source": "dallimore08",
          "quote": "rising from 30 min at 1 h to 55 min at 5 h after an infusion"
        },
        "clearance": {
          "value": "19.1",
          "unit": "mL/kg/min",
          "studied": "healthy volunteers, intravenous, Clements 1982 as quoted in the review",
          "source": "zanos18",
          "quote": "half-life = 186 minutes; total body clearance = 19.1 ml/min per kilogram",
          "compare": {
            "n": 19.1,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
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
          "value": "between 10 and 50 percent",
          "unit": "percent",
          "studied": "range from several studies, as given in the review",
          "source": "zanos18",
          "quote": "has a plasma protein binding between 10% and 50%"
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
          "value": "93 percent intramuscularly, 17 percent per os",
          "unit": "percent",
          "studied": "healthy volunteers",
          "source": "clements82",
          "quote": "Absorption after intramuscular injection was rapid and the bioavailability was 93%.",
          "also": [
            {
              "source": "clements82",
              "quote": "only 17% of an oral dose was absorbed because of extensive first-pass metabolism"
            }
          ]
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
          "studied": "individuals with a history of chronic ketamine use or abuse",
          "source": "labKet",
          "quote": "In individuals with history of chronic ketamine use or abuse, lower urinary tract and bladder symptoms including dysuria, increased urinary frequency, urgency, urge incontinence,",
          "direction": "organ",
          "note": [
            "the label's sentence runs over a page break; this run sits wholly on one page"
          ]
        },
        "uterus": {
          "value": "limited data, mostly from cesarean delivery, have not identified a drug-related risk to mother or fetus",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "retrospective data and small samples",
          "source": "dmKet",
          "quote": "mostly describe its use at the time of cesarean section and have not identified a drug-associated risk of adverse maternal or fetal outcomes."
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
          "also": [
            {
              "source": "dmMid",
              "quote": "induction of anesthesia occurs in approximately 1.5 minutes when narcotic premedication has been administered"
            }
          ],
          "note": [
            "not lined up against the other drugs: time to sedation, not to loss of consciousness"
          ]
        },
        "duration": {
          "value": "recovery within 2 hours, up to 6 hours in some cases",
          "unit": "-",
          "studied": "adults",
          "source": "dmMid",
          "quote": "usually indicate recovery within 2 hours but recovery may take up to 6 hours in some cases",
          "note": [
            "not lined up against the other drugs: time to recovery, not duration of action"
          ]
        },
        "brain_equilibration": {
          "value": "4.8",
          "unit": "minutes",
          "studied": "three volunteers, by electroencephalogram",
          "context": "half-time between blood and brain",
          "source": "buhrer90",
          "quote": "The half-time of blood:brain equilibration was significantly longer for midazolam than diazepam (4.8 minutes versus 1.6 minutes)."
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
          "value": "6.04",
          "unit": "-",
          "studied": "calculated from solubility at 24 °C",
          "source": "andersin91",
          "quote": "A pKa value of 6.04 at 24 +/- 1 degree C was calculated from the solubility data."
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
          "quote": "The mechanism of action of midazolam includes potentiation of GABA activity",
          "also": [
            {
              "source": "labMid",
              "quote": "Benzodiazepines interact at GABAA sites, and opioids interact primarily at mu receptors."
            }
          ]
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
          "direction": "organ",
          "studied": "patients without intracranial lesions, starting anesthesia",
          "source": "dmMidH",
          "quote": "In patients without intracranial lesions, induction of general anesthesia with intravenous midazolam is associated with a moderate decrease in cerebrospinal fluid pressure"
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
      "plain": "Fentanyl is a strong opioid given intravenously for pain during surgery. A single small dose is short acting, and it slows breathing.",
      "fields": {
        "iv_bolus_onset": {
          "value": "almost immediate",
          "unit": "-",
          "studied": "intravenous injection, as the label states it. The strongest pain relief may come several minutes later",
          "route": "Intravenous",
          "source": "dmFen",
          "quote": "The onset of action of fentanyl is almost immediate when the drug is given intravenously",
          "also": [
            {
              "source": "dmFen",
              "quote": "however, the maximal analgesic effect may not be noted for several minutes."
            }
          ]
        },
        "iv_bolus_duration": {
          "value": "30 to 60",
          "unit": "minutes of pain relief",
          "studied": "after a single small intravenous dose, as the label states it",
          "route": "Intravenous",
          "source": "dmFen",
          "quote": "The usual duration of action of the analgesic effect is 30 to 60 minutes after a single intravenous dose"
        },
        "brain_equilibration": {
          "value": "6.4",
          "unit": "minutes",
          "studied": "six patients, by electroencephalogram",
          "context": "half-time between the serum and the site of action",
          "source": "scott85",
          "quote": "(half-time = 6.4 +/- 1.3 min; mean +/- SD) than with alfentanil (half-time = 1.1 +/- 0.3 min)."
        },
        "redistribution": {
          "value": "13",
          "unit": "minutes",
          "studied": "as the label states it",
          "source": "dmFen",
          "quote": "It has a distribution time of 1.7 minutes and redistribution time of 13 minutes."
        },
        "terminal_half_life": {
          "value": "219",
          "unit": "minutes",
          "studied": "seven healthy men",
          "context": "after one intravenous dose",
          "source": "mcclain80",
          "quote": "the terminal elimination phase of fentanyl from the body was slow (t1/2 beta = 219 min)"
        },
        "clearance": {
          "value": "10.8",
          "unit": "mL/kg/min",
          "studied": "control patients with normal liver and kidneys, under general anesthesia",
          "source": "haberer82",
          "quote": "total plasma clearance (Cl) as 10.8 ml min-1 kg-1",
          "compare": {
            "n": 10.8,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "2.27",
          "unit": "L/kg at steady state",
          "studied": "seven adults aged 18 to 41, under general anesthesia",
          "source": "singleton88",
          "quote": "Volume of distribution at steady-state (VDss) was smaller in elderly patients (1.36 +/- 0.44 v. 2.27 +/- 0.82 litre kg-1).",
          "compare": {
            "n": 2.27,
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
          "quote": "Approximately 9% of the dose is recovered in the feces, primarily as metabolites.",
          "also": [
            {
              "source": "labFen",
              "quote": "releases approximately 75% of an intravenous dose in urine, mostly as metabolites"
            }
          ]
        },
        "target": {
          "value": "mu opioid receptor, agonist",
          "unit": "-",
          "studied": "review of the receptor pharmacology",
          "source": "comer",
          "quote": "via activation of the mu opioid receptor (MOR) with low affinity for delta and kappa opioid receptors."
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
          "value": "half-life and clearance not significantly changed",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with cirrhosis, under general anesthesia",
          "source": "haberer82",
          "quote": "No significant change was observed in patients with cirrhosis: T1/2 beta was 304 min"
        },
        "kidney": {
          "value": "clearance can fall markedly",
          "unit": "-",
          "direction": "drug",
          "studied": "eight patients receiving a kidney transplant",
          "source": "koehntop97",
          "quote": "Marked decreases in fentanyl clearance do occur in these patients"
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
          "value": "about 1 minute intravenously and 2 to 3 minutes intramuscularly",
          "unit": "-",
          "studied": "US label, intravenous figure for short procedures in adults",
          "source": "labSux",
          "quote": "2.2 Dosage Recommendations for Intravenous Use in Adults For Short Surgical Procedures",
          "also": [
            {
              "source": "labSux",
              "quote": "Following intravenous administration of doses in this range, neuromuscular blockade develops in about 1 minute"
            },
            {
              "source": "labSux",
              "quote": "The onset of effect of succinylcholine given intramuscularly is usually observed in about 2 to 3 minutes."
            }
          ]
        },
        "duration": {
          "value": "maximum block about 2 minutes, recovery in 4 to 6 minutes",
          "unit": "-",
          "studied": "adults, single intravenous dose",
          "source": "labSux",
          "quote": "maximum blockade may persist for about 2 minutes, after which recovery takes place within 4 to 6 minutes."
        },
        "half_life": {
          "value": "47 seconds",
          "unit": "elimination half-life",
          "studied": "eleven anesthetized patients after small intravenous doses, estimated from the muscle response rather than blood levels",
          "source": "torda97",
          "quote": "The mean half-life of elimination was 47 s with a 95% confidence interval of 24 to 70 s",
          "also": [
            {
              "source": "torda97",
              "quote": "The recorded drug effect was used in a non-linear curve fitting technique to derive estimates of the pharmacokinetic and pharmacodynamic parameters."
            },
            {
              "source": "8122251",
              "quote": "elimination half-life (16.6 +/- 4.8 and 11.7 +/- 4.5 sec)"
            }
          ],
          "note": [
            "Hoshi and colleagues in 1993 measured drug in arterial blood and found 12 to 17 seconds."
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
          "quote": "Total body clearance derived using noncompartmental (37 +/- 7 ml x min(-1) x kg(-1))",
          "compare": {
            "n": 37,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          },
          "also": [
            {
              "source": "roy02",
              "quote": "compartmental (37 +/- 9 ml x min(-1) x kg(-1)) approaches were similar."
            }
          ]
        },
        "volume_of_distribution": {
          "value": "16.4 ± 14.7 and 5.6 ± 6.8",
          "unit": "mL/kg",
          "studied": "apparent volume in two groups of eight and six anesthetized patients, means and standard deviations",
          "source": "8122251",
          "quote": "The pharmacokinetics of succinylcholine (SCh) 1 or 2 mg/kg was studied in 14 anesthetized patients.",
          "also": [
            {
              "source": "8122251",
              "quote": "The pharmacokinetic parameters were (SCh 1, n = 8 and 2 mg/kg, n = 6)"
            },
            {
              "source": "8122251",
              "quote": "apparent volume of distribution (16.4 +/- 14.7 and 5.6 +/- 6.8 ml/kg, mean +/- S.D.)"
            }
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
          "value": "prolonged paralysis or weakness of the breathing muscles possible",
          "unit": "-",
          "direction": "organ",
          "studied": "patients with phase II block",
          "source": "labSux",
          "quote": "Prolonged respiratory muscle paralysis or weakness may be observed in patients manifesting this transition to Phase II block"
        },
        "brain": {
          "value": "possible brief rise in intracranial pressure, minimized by adequate anesthesia first",
          "unit": "-",
          "direction": "organ",
          "studied": "after injection",
          "source": "labSux",
          "quote": "QUELICIN may cause a transient increase in intracranial pressure;",
          "also": [
            {
              "source": "labSux",
              "quote": "adequate anesthetic induction prior to administration of QUELICIN will minimize this effect."
            }
          ]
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
        "iv_bolus_onset": {
          "value": "1.8",
          "unit": "minutes to maximum block",
          "studied": "median in 142 adults aged 18 to 64 under an opioid, nitrous oxide and oxygen, usual intubating dose",
          "route": "Intravenous",
          "source": "dmRoc",
          "quote": "Table 5: Median (Range) Time to Onset and Clinical Duration Following Initial (Intubating) Dose During Opioid/Nitrous Oxide/Oxygen Anesthesia (Adults)",
          "also": [
            {
              "source": "dmRoc",
              "quote": "n = the number of patients who had time to maximum block recorded"
            },
            {
              "source": "dmRoc",
              "quote": "Rocuronium Bromide Dose (mg/kg) Administered over 5 sec Time to ≥80% Block (min) Time to Maximum Block (min) Clinical Duration (min)"
            },
            {
              "source": "dmRoc",
              "quote": "Adults 18 to 64 yrs"
            },
            {
              "source": "dmRoc",
              "quote": "0.6 (n=142) 1.0 (0.4 to 6.0) 1.8 (0.6 to 13.0) 31 (15 to 85)"
            },
            {
              "source": "dmRoc",
              "quote": "2.2 Dose for Tracheal Intubation The recommended initial dose of rocuronium bromide injection, regardless of anesthetic technique, is 0.6 mg/kg."
            },
            {
              "source": "dmRoc",
              "quote": "2 DOSAGE AND ADMINISTRATION 2.1 Important Dosing and Administration Information Rocuronium bromide injection is for intravenous use only."
            }
          ]
        },
        "iv_bolus_duration": {
          "value": "31",
          "unit": "minutes to 25% twitch recovery",
          "studied": "median, range 15 to 85, adults aged 18 to 64 under an opioid, nitrous oxide and oxygen, usual intubating dose",
          "route": "Intravenous",
          "source": "dmRoc",
          "quote": "Table 5: Median (Range) Time to Onset and Clinical Duration Following Initial (Intubating) Dose During Opioid/Nitrous Oxide/Oxygen Anesthesia (Adults)",
          "also": [
            {
              "source": "dmRoc",
              "quote": "Clinical duration = time until return to 25% of control T 1 ."
            },
            {
              "source": "dmRoc",
              "quote": "Rocuronium Bromide Dose (mg/kg) Administered over 5 sec Time to ≥80% Block (min) Time to Maximum Block (min) Clinical Duration (min)"
            },
            {
              "source": "dmRoc",
              "quote": "Adults 18 to 64 yrs"
            },
            {
              "source": "dmRoc",
              "quote": "0.6 (n=142) 1.0 (0.4 to 6.0) 1.8 (0.6 to 13.0) 31 (15 to 85)"
            },
            {
              "source": "dmRoc",
              "quote": "2.2 Dose for Tracheal Intubation The recommended initial dose of rocuronium bromide injection, regardless of anesthetic technique, is 0.6 mg/kg."
            },
            {
              "source": "dmRoc",
              "quote": "2 DOSAGE AND ADMINISTRATION 2.1 Important Dosing and Administration Information Rocuronium bromide injection is for intravenous use only."
            }
          ]
        },
        "half_life": {
          "value": "1.4",
          "unit": "hours, beta elimination",
          "studied": "mean in 22 adults aged 27 to 58 under an opioid, nitrous oxide and oxygen",
          "source": "labRoc",
          "quote": "t1/2 β Elimination (hr) 1.4 (0.4) 1.5 (0.4)",
          "also": [
            {
              "source": "labRoc",
              "quote": "Table 7: Mean (SD) Pharmacokinetic Parameters in Adults (n=22; ages 27 to 58 yrs) and Geriatric (n=20; 65 yrs or greater) During Opioid/Nitrous Oxide/Oxygen Anesthesia"
            }
          ],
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
          "studied": "mean in 22 adults aged 27 to 58 under an opioid, nitrous oxide and oxygen",
          "source": "labRoc",
          "quote": "Clearance (L/kg/hr) 0.25 (0.08) 0.21 (0.06)",
          "also": [
            {
              "source": "labRoc",
              "quote": "Table 7: Mean (SD) Pharmacokinetic Parameters in Adults (n=22; ages 27 to 58 yrs) and Geriatric (n=20; 65 yrs or greater) During Opioid/Nitrous Oxide/Oxygen Anesthesia"
            }
          ],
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
          "studied": "mean in 22 adults aged 27 to 58 under an opioid, nitrous oxide and oxygen",
          "source": "labRoc",
          "quote": "Volume of Distribution at Steady State 0.25 (0.04) 0.22 (0.03)",
          "also": [
            {
              "source": "labRoc",
              "quote": "Table 7: Mean (SD) Pharmacokinetic Parameters in Adults (n=22; ages 27 to 58 yrs) and Geriatric (n=20; 65 yrs or greater) During Opioid/Nitrous Oxide/Oxygen Anesthesia"
            }
          ],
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
          "value": "little 17-desacetyl-rocuronium in most samples",
          "unit": "-",
          "studied": "study in 38 anesthetized patients",
          "source": "rocHuman",
          "quote": "The excretion of rocuronium and its potential metabolites was studied in 38 anaesthetized patients, ASA I-III and 21-69 yr old.",
          "also": [
            {
              "source": "rocHuman",
              "quote": "In most samples, irrespective of the type of biological material, only small amounts of the metabolite 17-desacetyl-rocuronium was found."
            }
          ]
        },
        "elimination": {
          "value": "largely unchanged in stool and urine",
          "unit": "-",
          "studied": "study in 38 anesthetized patients",
          "source": "rocHuman",
          "quote": "The excretion of rocuronium and its potential metabolites was studied in 38 anaesthetized patients, ASA I-III and 21-69 yr old.",
          "also": [
            {
              "source": "rocHuman",
              "quote": "The faecal and urinary excretion of unchanged rocuronium are the major routes of rocuronium elimination."
            }
          ]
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
          "value": "brief rise of at least 30% in heart rate in about one third",
          "unit": "-",
          "direction": "organ",
          "studied": "adults during laryngoscopy and intubation after rocuronium under an opioid, nitrous oxide and oxygen",
          "source": "dmRoc",
          "quote": "In US studies, laryngoscopy and tracheal intubation following rocuronium bromide administration were accompanied by transient tachycardia (30%",
          "also": [
            {
              "source": "dmRoc",
              "quote": "were accompanied by transient tachycardia (30% or greater increases) in about one-third of adult patients under opioid/nitrous oxide/oxygen anesthesia."
            }
          ]
        },
        "lungs": {
          "value": "paralysis that may lead to respiratory arrest",
          "unit": "-",
          "direction": "organ",
          "studied": "label warning on giving it by mistake",
          "source": "labRoc",
          "quote": "Administration of Rocuronium Bromide Injection results in paralysis, which may lead to respiratory arrest and death,"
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
          "value": "median clinical duration 60 minutes, against 42 with normal liver function",
          "unit": "-",
          "direction": "drug",
          "studied": "nine patients with impaired liver function under isoflurane at the usual intubating dose",
          "source": "dmRoc",
          "quote": "Rocuronium bromide 0.6 mg/kg has been studied in a limited number of patients (n=9) with clinically significant hepatic impairment under steady-state isoflurane anesthesia.",
          "also": [
            {
              "source": "dmRoc",
              "quote": "After rocuronium bromide 0.6 mg/kg, the median (range) clinical duration of 60 (35 to 166) minutes was moderately prolonged"
            },
            {
              "source": "dmRoc",
              "quote": "was moderately prolonged compared to 42 minutes in patients with normal hepatic function."
            },
            {
              "source": "dmRoc",
              "quote": "2.2 Dose for Tracheal Intubation The recommended initial dose of rocuronium bromide injection, regardless of anesthetic technique, is 0.6 mg/kg."
            }
          ]
        },
        "kidney": {
          "value": "duration ranged from 22 to 90 minutes",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with impaired kidney function on the US label",
          "source": "dmRoc",
          "quote": "In patients with renal dysfunction, the duration of neuromuscular blockade was not prolonged; however, there was substantial individual variability (range: 22 to 90 minutes)"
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
      "plain": "Sugammadex is a ring-shaped molecule that traps rocuronium or vecuronium in the blood, so that muscles usually recover within minutes. The kidneys then remove it.",
      "fields": {
        "iv_bolus_onset": {
          "value": "2.2",
          "unit": "minutes to a train-of-four ratio of 0.9",
          "studied": "median, 48 adults aged 18 to 64, given at the second twitch after rocuronium",
          "route": "Intravenous",
          "source": "mskSug",
          "quote": "The median time to recovery of the TOF (T 4 /T 1 ) ratio to 0.9 in 18-64 year-olds was 2.2 minutes;",
          "also": [
            {
              "source": "mskSug",
              "quote": "following administration of 2 mg/kg BRIDION given at the reappearance of T 2"
            },
            {
              "source": "mskSug",
              "quote": "compared with 18-64 year-olds (N=48)."
            }
          ]
        },
        "duration": {
          "value": "does not apply",
          "note": [
            "a reversal agent, so clinical duration of block does not apply"
          ]
        },
        "half_life": {
          "value": "about 2",
          "unit": "hours",
          "studied": "anesthetized adults with normal kidney function. With mild, moderate and severe impairment it is 4, 6 and 19 hours",
          "source": "mskSug",
          "quote": "In adult anesthetized patients with normal renal function, the elimination half-life (t 1/2 ) of sugammadex is about 2 hours",
          "also": [
            {
              "source": "mskSug",
              "quote": "The half-life of sugammadex in patients with mild, moderate and severe renal impairment is 4, 6, and 19 hours, respectively."
            }
          ]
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
          "quote": "The observed steady-state volume of distribution of sugammadex is approximately 11 to 14 liters in adult patients with normal renal function",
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
          "quote": "Neither sugammadex nor the complex of sugammadex and rocuronium binds to plasma proteins or erythrocytes",
          "compare": {
            "n": 0,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "2.82",
          "unit": "-",
          "studied": "figure in a review, for the molecule",
          "source": "docho23",
          "quote": "has a half-life of 2 h and pKa of 2.82"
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
          "quote": "In clinical studies, no metabolites of sugammadex have been observed"
        },
        "elimination": {
          "value": "96 percent of the dose in urine",
          "unit": "-",
          "studied": "adults with normal renal function",
          "source": "labSug",
          "quote": "Ninety-six percent (96%) of the dose was excreted in urine, of which at least 95% could be attributed to unchanged sugammadex"
        },
        "target": {
          "value": "rocuronium and vecuronium themselves, by forming a complex; no receptor",
          "unit": "-",
          "studied": "mechanism",
          "source": "labSug",
          "quote": "It forms a complex with the neuromuscular blocking agents rocuronium and vecuronium"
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
          "value": "airway spasm reported as possibly related",
          "unit": "-",
          "direction": "organ",
          "studied": "patients with a history of lung complications",
          "source": "emaSug",
          "quote": "in patients with a history of pulmonary complications, bronchospasm was reported as a possibly related adverse event."
        },
        "brain": {
          "value": "a mature blood-brain barrier keeps it out",
          "unit": "-",
          "direction": "organ",
          "studied": "statement in a review. A damaged or immature barrier may let it through",
          "source": "docho23",
          "quote": "the mature blood-brain barrier (BBB) prevents the passage of sugammadex. Thus, sugammadex may pass through a compromised BBB, such as an immature or damaged one."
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
          "value": "not enough data to identify a risk in pregnancy",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "safety reports and published cases, with no clinical trials in pregnant women",
          "source": "mskSug",
          "quote": "insufficient to identify a drug-associated risk of major birth defects, miscarriage, or adverse maternal or fetal outcomes."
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
          "value": "under 2 minutes to surgical anesthesia",
          "unit": "-",
          "studied": "adults breathing the concentration in the UK product characteristics, usual time",
          "source": "ukSevo",
          "quote": "In adults inspired concentrations of up to 5% sevoflurane usually produce surgical anaesthesia in less than two minutes.",
          "note": [
            "The UK text gives a usual time and not the result of one study."
          ]
        },
        "duration": {
          "value": "eyes open a mean of 7.7 minutes after it is turned off",
          "unit": "-",
          "studied": "395 adults in two trials against isoflurane",
          "source": "labSev",
          "quote": "Emergence 7.7 ± 0.3 (n = 395) 9.1 ± 0.3 (n = 348)",
          "also": [
            {
              "source": "labSev",
              "quote": "Time required for the patient to open his/her eyes on verbal command (emergence time)"
            }
          ],
          "note": [
            "The effect lasts as long as the gas is breathed, so the figure is the time to waking."
          ]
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
        "context_sensitive_half_time": {
          "value": "under 5 minutes, with no significant rise as anesthesia gets longer",
          "unit": "-",
          "studied": "computer simulation of the level in the brain",
          "source": "bailey97",
          "quote": "The context-sensitive half-times for all four anesthetics are small (<5 min) and do not increase significantly with increasing duration of anesthesia."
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
            "The US label says only that the displacement of other drugs from proteins has not been investigated. Searches of Europe PMC for sevoflurane with protein binding and with albumin found no bound fraction in human plasma."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "not an ionizable drug"
          ]
        },
        "mac": {
          "value": "2.1% in oxygen at age 40",
          "unit": "-",
          "studied": "the US label’s table of MAC by age",
          "source": "labSev",
          "quote": "Minimum alveolar concentration (MAC) of sevoflurane in oxygen for a 40-year-old adult is 2.1%.",
          "also": [
            {
              "source": "labSev",
              "quote": "0 - 1 months # 3.3% 1 - < 6 months 3.0%"
            },
            {
              "source": "labSev",
              "quote": "25 2.6% 1.4% 40 2.1% 1.1% 60 1.7% 0.9% 80 1.4% 0.7%"
            }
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
          "quote": "approximately 5% of the sevoflurane dose may be metabolized",
          "also": [
            {
              "source": "labSev",
              "quote": "Sevoflurane is metabolized by cytochrome P450 2E1, to hexafluoroisopropanol (HFIP) with release of inorganic fluoride and CO2"
            }
          ]
        },
        "elimination": {
          "value": "95 to 98 percent leaves through the lungs",
          "unit": "-",
          "studied": "general statement in a review",
          "source": "sevoRev",
          "quote": "Between 95% and 98% of sevoflurane is eliminated through the lung."
        },
        "target": {
          "value": "GABA-A receptor, whose response to GABA it strengthens",
          "unit": "-",
          "studied": "human receptors in cultured cells",
          "source": "nishi03",
          "quote": "Both sevoflurane and desflurane potentiated submaximal GABA currents in the wild-type GABAA alpha 1 beta 2 gamma 2s receptor",
          "note": [
            "Inhaled anesthetics have other targets as well, and no complete theory explains them."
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
          "direction": "organ",
          "studied": "reports during use, US label",
          "source": "labSev",
          "quote": "Rare cases of seizures have been reported in association with sevoflurane use",
          "also": [
            {
              "source": "labSev",
              "quote": "ICP response to hypocarbia was preserved with sevoflurane at both 0.5 and 1.0 MAC concentrations."
            },
            {
              "source": "labSev",
              "quote": "a total of 22 patients with intracranial pressure (ICP) monitors received either sevoflurane or isoflurane."
            }
          ],
          "note": [
            "In two studies of 22 patients given sevoflurane or isoflurane, overbreathing still lowered the pressure inside the skull under sevoflurane at 0.5 and 1 MAC."
          ]
        },
        "liver": {
          "value": "hepatitis, liver necrosis and liver failure reported after approval",
          "unit": "-",
          "direction": "organ",
          "studied": "spontaneous reports",
          "source": "labSev",
          "quote": "Cases of mild, moderate and severe post-operative hepatic dysfunction or hepatitis with or without jaundice have been reported.",
          "also": [
            {
              "source": "labSev",
              "quote": "• Hepatic necrosis • Hepatic failure"
            }
          ]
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
          "value": "6 to 8",
          "unit": "minutes",
          "studied": "lumbar epidural block in adults undergoing elective urologic surgery (ASA I-II); 20 mL of 0.75% bupivacaine with epinephrine, given in divided increments; endpoint, block of the T12 dermatome",
          "source": "kerkkamp-1990-reg-anesth",
          "quote": "The onset time of analgesia was short: after administration of ropivacaine and bupivacaine, the T12 dermatome was blocked within 6-8 minutes.",
          "note": [
            "the label's own figure, for another route, was: 2 to 10 minutes after dental injection"
          ]
        },
        "duration": {
          "value": "505.9 +/- 71.1",
          "unit": "minutes",
          "studied": "epidural block in adults undergoing elective lower abdominal surgery; 20 mL (150 mg) of 0.75% racemic bupivacaine; endpoint, time to complete regression of sensory block",
          "source": "kopacz-2000-anesth-analg",
          "quote": "Time to complete regression of sensory block was significantly longer with levobupivacaine (550.6 +/- 87.6 min) than bupivacaine (505.9 +/- 71.1 min)",
          "note": [
            "the label's own figure, for another route, was: up to 7 hours after dental injection; prolonged by epinephrine 1:200,000"
          ],
          "disagree": [
            {
              "value": "234 +/- 20",
              "unit": "minutes",
              "studied": "lumbar epidural block in adults; 20 mL of 0.75% bupivacaine with epinephrine; endpoint, duration of analgesia at the T10 level, a shorter endpoint than complete regression",
              "source": "kerkkamp-1990-reg-anesth",
              "quote": "Duration of analgesia at the T10 level was 190 +/- 12 minutes in the ropivacaine group and 234 +/- 20 minutes in the bupivacaine group",
              "note": "the abstract attaches \"mean +/- SEM\" to the block-height figures, not explicitly to the duration figures"
            }
          ]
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
              "quote": "The terminal half-life (210 +/- 95 min) and mean residence time (215 +/- 74 min) of R(+)-bupivacaine were longer than those of S(-)-bupivacaine"
            },
            {
              "source": "burmBup",
              "quote": "(157 +/- 77 min, P < 0.01, and 172 +/- 55 min, P < 0.02, respectively)"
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
          "quote": "The total plasma clearance of R(+)-bupivacaine (mean +/- s.d.: 0.395 +/- 0.076 l min-1) was greater (P < 0.0001) than that of S(-)-bupivacaine",
          "compare": {
            "n": 5.6,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "no",
            "why": "the paper gives each enantiomer of the racemate separately, so the figure sorts on R(+) alone"
          },
          "also": [
            {
              "source": "burmBup",
              "quote": "than that of S(-)-bupivacaine (0.317 +/- 0.067 l min-1)"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "84 L for R(+) and 54 L for S(-)",
          "unit": "liters at steady state",
          "studied": "ten healthy males",
          "source": "burmBup",
          "quote": "The volumes of distribution of R(+)-bupivacaine at steady state (84 +/- 29 l) and during the terminal log-linear phase (117 +/- 47 l)",
          "compare": {
            "n": 1.2,
            "unit": "L/kg",
            "converted": true,
            "comparable": "no",
            "why": "the paper gives each enantiomer of the racemate separately, so the figure sorts on R(+) alone"
          },
          "also": [
            {
              "source": "burmBup",
              "quote": "than those of S(-)-bupivacaine (54 +/- 20 l and 71 +/- 34 l, respectively)"
            }
          ]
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
          "value": "8.1",
          "unit": "-",
          "studied": "the molecule itself, on the label of ropivacaine",
          "source": "ropNow",
          "quote": "bupivacaine (8.1)"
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
          "value": "voltage-gated sodium channels",
          "unit": "-",
          "studied": "channels of guinea pig heart muscle, where the block was measured",
          "source": "bupClark",
          "quote": "Bupivacaine blocked cardiac sodium channels in a time- and voltage-dependent fashion.",
          "also": [
            {
              "source": "bupClark",
              "quote": "cardiac conduction were compared in guinea pig ventricular muscle."
            }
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
          "value": "metabolized by the liver, with a greater risk of toxic plasma concentrations in severe impairment",
          "unit": "-",
          "studied": "patients with moderate to severe hepatic impairment, section 8.6",
          "source": "labBup",
          "quote": "Amide-type local anesthetics, such as bupivacaine, are metabolized by the liver.",
          "direction": "drug",
          "also": [
            {
              "source": "labBup",
              "quote": "Patients with severe hepatic impairment, because of their inability to metabolize local anesthetics normally, are at a greater risk of developing toxic plasma concentrations"
            }
          ]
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
    },
    {
      "id": "morphine",
      "name": "Morphine",
      "class": "Opioid",
      "route": "Oral, intravenous, epidural, spinal and nasal",
      "plain": "Morphine is the oldest of the strong painkillers, made from the opium poppy. It takes the edge off severe pain, but it also slows breathing.",
      "fields": {
        "onset": {
          "value": "within several minutes",
          "unit": "from intravenous injection",
          "studied": "adults, intravenous injection, start of pain relief",
          "source": "labMor2",
          "quote": "Pain relief generally begins within several minutes after intravenous (IV) injection."
        },
        "duration": {
          "value": "up to 24",
          "unit": "hours of pain relief",
          "studied": "adults, after a single lumbar epidural or intrathecal injection of Duramorph",
          "route": "Epidural or intrathecal",
          "source": "dmDura",
          "quote": "2.4 Dosage for Epidural Administration Adult Dosage: Initial injection of 5 mg in the lumbar region may provide satisfactory pain relief for",
          "also": [
            {
              "source": "dmDura",
              "quote": "satisfactory pain relief for up to 24 hours."
            },
            {
              "source": "dmDura",
              "quote": "2.5 Dosage for Intrathecal Administration Adult Dosage:"
            },
            {
              "source": "dmDura",
              "quote": "A single injection of 0.2 to 1 mg may provide satisfactory pain relief for up to 24 hours."
            }
          ]
        },
        "terminal_half_life": {
          "value": "about 2",
          "unit": "hours",
          "studied": "effective terminal half-life, longer sampling suggests about 15 hours in some studies",
          "context": "after intravenous administration",
          "source": "labMor2",
          "quote": "The effective terminal half-life of morphine after lV administration is approximately 2 hours.",
          "also": [
            {
              "source": "labMor2",
              "quote": "Longer plasma sampling in some studies suggests a longer terminal half-life of about 15 hours."
            }
          ]
        },
        "clearance": {
          "value": "20 to 30",
          "unit": "mL/min/kg",
          "studied": "adults, plasma clearance",
          "source": "labMor2",
          "quote": "Adult plasma clearance is approximately 20-30 mL/minute/kg.",
          "compare": {
            "n": 25,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "3 to 4",
          "unit": "L/kg",
          "studied": "mean after an intravenous bolus",
          "source": "labMor2",
          "quote": "Pharmacokinetics Distribution After an IV bolus dose, the mean volume of distribution is between 3-4 L/kg."
        },
        "protein_binding": {
          "value": "about 35 percent, mainly to albumin",
          "unit": "percent bound",
          "studied": "adults",
          "source": "labMor2",
          "quote": "Morphine is approximately 35% protein bound, mainly to albumin.",
          "compare": {
            "n": 35,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.9 at the tertiary nitrogen",
          "unit": "pKa",
          "studied": "the tertiary nitrogen; mostly ionized at pH 7.4",
          "source": "labMor2",
          "quote": "the pKa is 7.9 for the tertiary nitrogen (the majority is ionized at pH 7.4)."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "not an inhaled agent"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "not an inhaled agent"
          ]
        },
        "metabolism": {
          "value": "glucuronide conjugation",
          "unit": "-",
          "studied": "the major metabolic pathway",
          "source": "labMor2",
          "quote": "The major metabolic pathway of morphine is glucuronide conjugation to generate",
          "note": [
            "the label names the pathway but not the enzyme (UGT2B7)"
          ]
        },
        "elimination": {
          "value": "about 10 percent of a dose unchanged in urine",
          "unit": "percent",
          "studied": "adults",
          "source": "labMor2",
          "quote": "Only about 10% of a morphine dose is excreted unchanged in the urine."
        },
        "target": {
          "value": "the mu opioid receptor, as a full agonist",
          "unit": "-",
          "studied": "mechanism of action",
          "source": "labMor2",
          "quote": "Morphine is a full opioid agonist and is relatively selective for the mu-opioid receptor,"
        }
      },
      "organs": {
        "heart": {
          "value": "peripheral vasodilation, with orthostatic hypotension or syncope",
          "unit": "-",
          "studied": "adults",
          "source": "labMor2",
          "quote": "Morphine produces peripheral vasodilation, which may result in orthostatic hypotension or syncope.",
          "direction": "organ"
        },
        "lungs": {
          "value": "severe respiratory depression reported up to 24 hours after injection",
          "unit": "-",
          "direction": "organ",
          "studied": "epidural or intrathecal administration",
          "source": "labDura",
          "quote": "Severe respiratory depression up to 24 hours following epidural or intrathecal administration has been reported."
        },
        "brain": {
          "value": "carbon dioxide retention can raise intracranial pressure",
          "unit": "-",
          "studied": "adults with raised intracranial pressure",
          "source": "labMor2",
          "quote": "the resultant CO2 retention can further increase intracranial pressure.",
          "direction": "organ"
        },
        "liver": {
          "value": "kinetics altered in cirrhosis, with lower clearance and a longer half-life",
          "unit": "-",
          "studied": "individuals with cirrhosis",
          "source": "labMor2",
          "quote": "Morphine pharmacokinetics are altered in individuals with cirrhosis.",
          "also": [
            {
              "source": "labMor2",
              "quote": "Clearance was found to decrease with a corresponding increase in half-life."
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "clearance falls and M3G and M6G can accumulate",
          "unit": "-",
          "direction": "drug",
          "studied": "people in kidney failure",
          "source": "dmMorph",
          "quote": "Renal Impairment Morphine pharmacokinetics are altered in patients with renal failure.",
          "also": [
            {
              "source": "dmMorph",
              "quote": "The AUC is increased and clearance is decreased and the metabolites, M3G and M6G, may accumulate to much higher plasma levels in patients with"
            },
            {
              "source": "dmMorph",
              "quote": "with renal failure as compared to patients with normal renal function."
            }
          ]
        },
        "uterus": {
          "value": "crosses the placenta and may depress the newborn's breathing",
          "unit": "-",
          "studied": "obstetrics",
          "source": "labMor2",
          "quote": "Opioids cross the placenta and may produce respiratory depression and psychophysiologic effects in neonates.",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "nitrous",
      "name": "Nitrous oxide",
      "class": "Inhaled agent",
      "route": "Inhaled",
      "plain": "Nitrous oxide, also called laughing gas, eases pain and makes people feel light-headed. It clears within minutes, but it swells pockets of air in the body and disables vitamin B12.",
      "fields": {
        "onset": {
          "value": "after 4 to 5 breaths, with the full effect within 2 to 3 minutes",
          "unit": "-",
          "studied": "patients breathing the equal mixture with oxygen for pain, New Zealand data sheet",
          "source": "nzEnt",
          "quote": "The analgesic effect is seen after 4-5 breaths and reaches its maximum within 2- 3 minutes."
        },
        "duration": {
          "value": "wears off within a few minutes of stopping",
          "unit": "-",
          "studied": "patients breathing the equal mixture with oxygen for pain, New Zealand data sheet",
          "source": "nzEnt",
          "quote": "Following discontinuation of the administration/inhalation, the effects wear off quickly within a few minutes.",
          "note": [
            "The effect lasts as long as the gas is breathed."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The two New Zealand data sheets, the UK text and OpenAnesthesia describe a fast exit through the lungs without a half-life in hours or minutes."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled gas leaves through the lungs, so a plasma clearance is not the usual measure."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "Partition coefficients between blood, tissue and gas take the place of a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "does not apply",
          "note": [
            "The gas travels dissolved in blood, which the blood/gas partition coefficient describes."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Nitrous oxide does not ionize in the body."
          ]
        },
        "mac": {
          "value": "1.04 atmospheres, the same as 104 percent at sea level",
          "unit": "-",
          "studied": "seven volunteers in a pressure chamber, with an electrical stimulus as the painful one",
          "source": "hornbein82",
          "quote": "Determination of MAC (using tetanic electrical impulses as the noxious stimulus) produced a mean value of 1.04 +/- 0.10 (SE) atm absolute.",
          "note": [
            "No one can breathe 104 percent of a gas at sea level, which is why the measurement needed raised pressure."
          ]
        },
        "blood_gas": {
          "value": "0.47",
          "unit": "blood/gas partition coefficient",
          "studied": "review of the side effects of nitrous oxide",
          "source": "schuh75",
          "quote": "There is a 35 fold difference in the blood-gas partition coefficient between nitrous oxide (0.47) and nitrogen (0.013).",
          "compare": {
            "n": 0.47,
            "unit": "coefficient",
            "converted": false,
            "comparable": "yes"
          }
        },
        "metabolism": {
          "value": "not metabolized",
          "unit": "-",
          "studied": "people, general statement in the New Zealand data sheet",
          "source": "labNit",
          "quote": "Nitrous oxide is inert and is not metabolised; it is excreted through alveolar ventilation and exhaled."
        },
        "elimination": {
          "value": "breathed out unchanged through the lungs",
          "unit": "-",
          "studied": "people, general statement in the New Zealand data sheet",
          "source": "labNit",
          "quote": "Elimination is solely dependent on alveolar excretion and ventilation.",
          "also": [
            {
              "source": "labNit",
              "quote": "Nitrous oxide is inert and is not metabolised; it is excreted through alveolar ventilation and exhaled."
            }
          ]
        },
        "target": {
          "value": "NMDA glutamate receptor, which it inhibits",
          "unit": "-",
          "studied": "laboratory study of nerve cells",
          "source": "jevtovic98",
          "quote": "we show that N2O, at anesthetically-relevant concentrations, inhibits both ionic currents and excitotoxic neurodegeneration mediated through NMDA receptors"
        }
      },
      "organs": {
        "heart": {
          "value": "normally no significant net effect on the circulation",
          "unit": "-",
          "direction": "organ",
          "studied": "people, general statement in the New Zealand data sheet",
          "source": "labNit",
          "quote": "such that there is normally no significant net effect on the circulation.",
          "note": [
            "The same text rules it out in heart failure."
          ]
        },
        "lungs": {
          "value": "arterial oxygen falls by about 17 mm Hg as the gas washes out",
          "unit": "-",
          "direction": "organ",
          "studied": "19 ventilated pigs under anesthesia",
          "source": "calzia99",
          "quote": "The PaO2 decreased from 119+/-10 mm Hg to 102+/-12 mm Hg (mean+/-SD) during N2O washout (P<0.01)",
          "note": [
            "Measured in pigs. The effect is called diffusion hypoxia."
          ]
        },
        "brain": {
          "value": "light anesthesia with loss of consciousness as the concentration rises",
          "unit": "-",
          "direction": "organ",
          "studied": "people, general statement in the New Zealand data sheet",
          "source": "labNit",
          "quote": "nitrous oxide causes light anaesthesia characterized by unconsciousness, loss of response to verbal command and mild tactile stimulation."
        },
        "liver": {
          "value": "activity of the enzyme methionine synthetase about half that of controls",
          "unit": "-",
          "direction": "organ",
          "studied": "liver samples from seven patients given nitrous oxide and seven anesthetized without it",
          "source": "koblin82",
          "quote": "averaged 219 +/- 28 nmol of methionine per hour per gran of liver in patients given nitrous oxide, and 414 +/- 29 in control patients"
        },
        "kidney": {
          "value": "no dose adjustment in US labeling",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with impaired kidneys, as reported by OpenAnesthesia",
          "source": "oaN2O",
          "quote": "The manufacturer’s labeling provides no renal or hepatic dosage adjustments."
        },
        "uterus": {
          "value": "activity of the enzyme methionine synthase in the placenta falls with longer exposure",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "women given nitrous oxide in labor or for a cesarean",
          "source": "landon92",
          "quote": "There was a highly significant relation between placental methionine synthase activity and duration of exposure to nitrous oxide."
        }
      }
    },
    {
      "id": "neostigmine",
      "name": "Neostigmine",
      "class": "Relaxant reversal",
      "route": "Intravenous",
      "plain": "Neostigmine is given at the end of an operation to help muscles recover from a relaxant, so that the patient can breathe unaided. It can slow the heart, so a second drug is given with it.",
      "fields": {
        "iv_bolus_onset": {
          "value": "10 to 20",
          "unit": "minutes to a train-of-four ratio of 0.9",
          "studied": "general range in the US label, injected over at least one minute after recovery has begun",
          "route": "Intravenous",
          "source": "exNeo",
          "quote": "will generally achieve a TOF twitch ratio of 90% (TOF 0.9 ) within 10 to 20 minutes of administration.",
          "also": [
            {
              "source": "exNeo",
              "quote": "should be injected slowly by intravenous route over a period of at least 1 minute."
            }
          ]
        },
        "iv_bolus_duration": {
          "value": "76",
          "unit": "minutes of reversal",
          "studied": "surgical patients under halothane and nitrous oxide, against a steady infusion of tubocurarine",
          "route": "Intravenous",
          "source": "cronnelly82",
          "quote": "In equiantagonistic doses, the duration of antagonism by edrophonium (66 min) did not differ from neostigmine (76 min)",
          "also": [
            {
              "source": "cronnelly82",
              "quote": "were determined under conditions of d-tubocurarine (dTc) neuromuscular blockade and halothane, nitrous oxide anesthesia."
            },
            {
              "source": "cronnelly82",
              "quote": "Results are compared with previous work in our laboratory on neostigmine and pyridostigmine under similar conditions."
            }
          ]
        },
        "half_life": {
          "value": "24 to 113",
          "unit": "minutes",
          "studied": "range of reported values after intravenous injection",
          "source": "exNeo",
          "quote": "Following intravenous injection, the reported elimination half-life of neostigmine methylsulfate is between 24 and 113 minutes."
        },
        "clearance": {
          "value": "1.14 to 16.7",
          "unit": "mL/min/kg",
          "studied": "adults, total body clearance",
          "source": "labNeo",
          "quote": "Total body clearance of neostigmine methylsulfate is reported between 1.14 and 16.7 mL/min/kg.",
          "compare": {
            "n": 8.9,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes",
            "why": "midpoint of a very wide reported range"
          }
        },
        "volume_of_distribution": {
          "value": "0.12 to 1.4",
          "unit": "L/kg",
          "studied": "adults",
          "source": "labNeo",
          "quote": "the observed neostigmine methylsulfate volume of distribution is reported between 0.12 and 1.4 L/kg.",
          "compare": {
            "n": 0.76,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes",
            "why": "midpoint of the label's range"
          }
        },
        "protein_binding": {
          "value": "15 to 25",
          "unit": "percent bound",
          "studied": "binding to human serum albumin",
          "source": "exNeo",
          "quote": "Protein binding of neostigmine methylsulfate to human serum albumin ranges from 15 to 25%.",
          "compare": {
            "n": 20,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the US label, two UK product characteristics or the PubChem record."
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
          "value": "by microsomal enzymes in the liver",
          "unit": "-",
          "studied": "adults",
          "source": "labNeo",
          "quote": "Neostigmine methylsulfate is metabolized by microsomal enzymes in the liver."
        },
        "elimination": {
          "value": "about 80% in urine within a day, about 50% as unchanged drug",
          "unit": "-",
          "studied": "eight patients with myasthenia gravis after an intramuscular injection",
          "source": "somani80",
          "quote": "Approximately 80% of the drug was eliminated in urine within 24 hr either as unchanged neostigmine or its metabolites.",
          "also": [
            {
              "source": "somani80",
              "quote": "Approximately 50% of the dose was eliminated as the unchanged drug"
            },
            {
              "source": "somani80",
              "quote": "8 patients with myasthenia gravis."
            }
          ]
        },
        "target": {
          "value": "acetylcholinesterase, which it inhibits",
          "unit": "-",
          "studied": "mechanism of action",
          "source": "labNeo",
          "quote": "Because of the known pharmacology of neostigmine methylsulfate as an acetylcholinesterase inhibitor"
        }
      },
      "organs": {
        "heart": {
          "value": "bradycardia",
          "unit": "-",
          "studied": "adults",
          "source": "labNeo",
          "quote": "Neostigmine has been associated with bradycardia.",
          "direction": "organ"
        },
        "lungs": {
          "value": "may narrow the airways and increase secretions",
          "unit": "-",
          "direction": "organ",
          "studied": "patients with asthma for the narrowing, reports during use for the secretions",
          "source": "ukNeo",
          "quote": "extreme caution in patients with asthma as the parasympathomimetic action of neostigmine may cause bronchoconstriction.",
          "also": [
            {
              "source": "ukNeo",
              "quote": "Increased bronchial secretion, bronchospasm"
            }
          ]
        },
        "brain": {
          "value": "does not readily cross the blood-brain barrier",
          "unit": "-",
          "studied": "central cholinergic function",
          "source": "labNeo",
          "quote": "does not readily cross the blood-brain barrier and, therefore, does not significantly affect cholinergic function",
          "direction": "organ"
        },
        "liver": {
          "value": "not studied in hepatic impairment",
          "unit": "-",
          "studied": "patients with hepatic impairment",
          "source": "labNeo",
          "quote": "The pharmacokinetics of neostigmine methylsulfate in patients with hepatic impairment have not been studied.",
          "direction": "drug"
        },
        "kidney": {
          "value": "half-life prolonged in anephric patients",
          "unit": "-",
          "studied": "anephric patients against normal subjects",
          "source": "labNeo",
          "quote": "Elimination half-life of neostigmine methylsulfate was prolonged in anephric patients compared to normal subjects",
          "direction": "drug"
        },
        "uterus": {
          "value": "no drug-related risk of birth defects or miscarriage identified",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "published studies, mostly at cesarean section or during labor",
          "source": "exNeo",
          "quote": "have not identified any drug-associated risk for major birth defects and miscarriage.",
          "also": [
            {
              "source": "exNeo",
              "quote": "most of the available data are based on studies with exposure that occurred at the time of caesarean section or labor and delivery."
            }
          ]
        }
      }
    },
    {
      "id": "lidocaine",
      "name": "Lidocaine",
      "class": "Local anesthetic",
      "route": "Injection, topical",
      "plain": "Lidocaine is the numbing injection used before stitches and at the dentist. Given intravenously it can also settle an irritable heart rhythm.",
      "fields": {
        "onset": {
          "value": "median 3.45 (3 to 8)",
          "unit": "minutes",
          "studied": "12 healthy volunteers, block of a middle finger with 1% lidocaine and epinephrine 1:100,000, time to loss of pinprick",
          "route": "Digital nerve block",
          "source": "lidDigit",
          "quote": "The median time before anaesthesia to pinpricks was not significantly different between the two drugs (3.45 min (3-8) vs 3.30 min (3-8), p = 0.84).",
          "also": [
            {
              "source": "lidDigit",
              "quote": "12 healthy volunteers (4 women, 8 men)"
            },
            {
              "source": "lidDigit",
              "quote": "lidocaine 1% with epinephrine (1:100,000)"
            }
          ]
        },
        "duration": {
          "value": "up to 7",
          "unit": "hours",
          "studied": "dental injection of lidocaine without epinephrine, until the numbness has worn off",
          "route": "Dental injection",
          "source": "lidHos",
          "quote": "until anesthesia has worn off (up to 7 hours)",
          "also": [
            {
              "source": "lidHos",
              "quote": "NOTE: The products accompanying this insert do not contain epinephrine."
            }
          ]
        },
        "half_life": {
          "value": "1.5 to 2 hours",
          "unit": "hours",
          "studied": "adults, after an intravenous bolus",
          "source": "labLid",
          "quote": "The elimination half-life of lidocaine hydrochloride following an intravenous bolus injection is typically 1.5 to 2 hours.",
          "compare": {
            "n": 1.75,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "11.87 ± 2.97",
          "unit": "mL/kg/min",
          "studied": "15 healthy volunteers after an intravenous dose",
          "route": "Intravenous",
          "source": "lidKidney",
          "quote": "mean +/- SD, 6.01 +/- 2.54 mL/min x kg versus 11.87 +/- 2.97 mL/min x kg; P < .001",
          "also": [
            {
              "source": "lidKidney",
              "quote": "after intravenous injection of 1 mg/kg lidocaine in 15 healthy volunteers"
            }
          ],
          "compare": {
            "n": 11.87,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "mean 1.5 (1.1 to 2.1)",
          "unit": "L/kg at steady state",
          "studied": "13 people after intravenous lidocaine, on the label of a cream",
          "route": "Intravenous",
          "source": "dmEmla",
          "quote": "the steady-state volume of distribution is 1.1 to 2.1 L/kg (mean 1.5, ±0.3 SD, n=13) for lidocaine",
          "compare": {
            "n": 1.5,
            "unit": "L/kg at steady state",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "60 to 80 percent",
          "unit": "percent bound",
          "studied": "concentrations of 1 to 4 mcg of free base per mL; binding is concentration dependent",
          "source": "labLid",
          "quote": "At concentrations of 1 to 4 mcg of free base per mL 60 to 80 percent of lidocaine hydrochloride is protein bound.",
          "compare": {
            "n": 70,
            "unit": "percent bound",
            "converted": true,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.86",
          "unit": "-",
          "studied": "the molecule itself, on the label of Oraqix gel",
          "source": "dmOraqix",
          "quote": "The pKa of lidocaine is 7.86."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected and topical drug, not an inhaled agent"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected and topical drug, not an inhaled agent"
          ]
        },
        "metabolism": {
          "value": "rapidly by the liver, by N-dealkylation to monoethylglycinexylidide and glycinexylidide",
          "unit": "-",
          "studied": "adults",
          "source": "labLid",
          "quote": "N-dealkylation, a major pathway of biotransformation, yields the metabolites monoethylglycinexylidide and glycinexylidide.",
          "also": [
            {
              "source": "labLid",
              "quote": "Lidocaine hydrochloride is metabolized rapidly by the liver"
            }
          ]
        },
        "elimination": {
          "value": "about 90 percent as metabolites, under 10 percent unchanged by the kidneys",
          "unit": "percent",
          "studied": "adults",
          "source": "labLid",
          "quote": "Approximately 90% of lidocaine hydrochloride administered is excreted in the form of various metabolites, and less than 10% is excreted unchanged by the kidneys.",
          "also": [
            {
              "source": "labLidDex",
              "quote": "The remaining 10% is excreted unchanged via the kidneys."
            }
          ]
        },
        "target": {
          "value": "voltage-gated sodium channels",
          "unit": "-",
          "studied": "sodium channels of rabbit heart fibers, with similar action on those of nerve and skeletal muscle",
          "source": "lidBean",
          "quote": "Lidocaine block of cardiac sodium channels was studied in voltage- clamped rabbit Purkinje fibers",
          "also": [
            {
              "source": "lidBean",
              "quote": "lidocaine shows similar interactions with Na channels of heart, nerve, and skeletal muscle."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "myocardial depression after high plasma levels",
          "unit": "-",
          "studied": "adults, high doses or unintentional intravascular injection",
          "source": "labLid",
          "quote": "High doses or unintentional intravascular injection have led to high plasma levels and related depression of the myocardium",
          "direction": "organ"
        },
        "lungs": {
          "value": "underventilation or apnoea after unintentional subarachnoid injection",
          "unit": "-",
          "studied": "adults, regional anaesthesia",
          "source": "labLid",
          "quote": "Underventilation or apnea due to unintentional subarachnoid injection of local anesthetic solution",
          "direction": "organ"
        },
        "brain": {
          "value": "excitation or depression of the central nervous system, convulsions among them",
          "unit": "-",
          "studied": "adults, reported adverse reactions",
          "source": "labLid",
          "quote": "Adverse reactions were characterized by excitation and/or depression of the central nervous system",
          "also": [
            {
              "source": "labLid",
              "quote": "Convulsions: Incidence varied with the procedure used and the total dose administered"
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "half-life prolonged two-fold or more",
          "unit": "-",
          "studied": "patients with liver dysfunction",
          "source": "labLid",
          "quote": "The half-life may be prolonged two-fold or more in patients with liver dysfunction.",
          "direction": "drug"
        },
        "kidney": {
          "value": "kinetics unchanged, but metabolites may accumulate",
          "unit": "-",
          "studied": "patients with renal dysfunction",
          "source": "labLid",
          "quote": "Renal dysfunction does not affect lidocaine hydrochloride kinetics but may increase the accumulation of metabolites.",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta rapidly; fetal bradycardia can follow a regional block",
          "unit": "-",
          "studied": "obstetrics, regional block",
          "source": "labLid",
          "quote": "Local anesthetics rapidly cross the placenta",
          "also": [
            {
              "source": "labLid",
              "quote": "during treatment of systemic toxicity, maternal hypotension or fetal bradycardia following regional block"
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "naloxone",
      "name": "Naloxone",
      "class": "Opioid antagonist",
      "route": "Into a vein, a muscle or under the skin",
      "plain": "Naloxone is the rescue drug that reverses an opioid overdose within a couple of minutes. It can wear off before the opioid does, so the danger may come back.",
      "fields": {
        "iv_bolus_onset": {
          "value": "generally within 2",
          "unit": "minutes",
          "studied": "US label",
          "route": "Intravenous",
          "context": "after injection, for opioid reversal",
          "source": "dmNalH",
          "quote": "When naloxone hydrochloride is administered intravenously, the onset of action is generally apparent within two minutes"
        },
        "iv_bolus_duration": {
          "value": "118",
          "unit": "minutes",
          "studied": "12 healthy volunteers on a steady infusion of remifentanil",
          "route": "Intravenous",
          "context": "of reversal, measured by the width of the pupils",
          "source": "saariNal",
          "quote": "the duration of action of this dose was 118 min",
          "also": [
            {
              "source": "saariNal",
              "quote": "a full reversal of the opioid effect was achieved within 3 min by 1 mg naloxone intravenously."
            },
            {
              "source": "saariNal",
              "quote": "used target-controlled infusion of remifentanil to enable effect studies of naloxone in 12 volunteers."
            }
          ]
        },
        "brain_equilibration": {
          "value": "6.5",
          "unit": "minutes",
          "studied": "healthy volunteers given buprenorphine, model",
          "context": "half-life of spread to the site of action",
          "source": "saariNal",
          "quote": "the latter with a half-life of biophase distribution of 6.5 min."
        },
        "half_life": {
          "value": "64",
          "unit": "minutes",
          "studied": "nine healthy volunteers, mean",
          "route": "Intravenous",
          "context": "from 20 minutes to two hours after one dose",
          "source": "ngai76",
          "quote": "From 20 minutes to two hours after injection, the  calculated mean serum half-life of naloxone was 64 minutes.",
          "also": [
            {
              "source": "ngai76",
              "quote": "in nine healthy volunteers"
            }
          ]
        },
        "clearance": {
          "value": "about 2 to 3.7",
          "unit": "L/min",
          "studied": "small early studies and a recent one, as given in a review",
          "route": "Intravenous",
          "source": "saariNal",
          "quote": "A total clearance of about 2000 ml/min and a volume of distribution of 200 l was found in the early studies",
          "also": [
            {
              "source": "saariNal",
              "quote": "volume of distribution of 482 l and total clearance of 3656 ml/min were reported more recently"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "about 200 to 482",
          "unit": "L",
          "studied": "small early studies and a recent one, as given in a review",
          "route": "Intravenous",
          "source": "saariNal",
          "quote": "A total clearance of about 2000 ml/min and a volume of distribution of 200 l was found in the early studies",
          "also": [
            {
              "source": "saariNal",
              "quote": "volume of distribution of 482 l and total clearance of 3656 ml/min were reported more recently"
            }
          ]
        },
        "protein_binding": {
          "value": "about 46",
          "unit": "percent bound",
          "studied": "plasma of 18 healthy adults, from 54.0% free",
          "source": "asali84",
          "quote": "Percent free naloxone in adult  (means = 54.0) was lower (p less than 0.01) than in foetal (means = 61.5)  plasma.",
          "compare": {
            "n": 46,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.94",
          "unit": "-",
          "studied": "ChEMBL value, as given in a review",
          "source": "saariNal",
          "quote": "7.94 ChEMBL"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug"
          ]
        },
        "metabolism": {
          "value": "in the liver, primarily by glucuronide conjugation, to naloxone-3-glucuronide",
          "unit": "-",
          "studied": "adults",
          "source": "labNal2",
          "quote": "Naloxone HCl is metabolized in the liver, primarily by glucuronide conjugation",
          "also": [
            {
              "source": "labNal2",
              "quote": "with naloxone-3-glucoronide as the major metabolite."
            }
          ]
        },
        "elimination": {
          "value": "25 to 40 percent in urine as metabolites within 6 hours, 60 to 70 percent by 72 hours",
          "unit": "percent",
          "studied": "adults, after an oral or intravenous dose",
          "source": "labNal2",
          "quote": "After an oral or intravenous dose, about 25-40% of naloxone is excreted as metabolites in urine within 6 hours,",
          "also": [
            {
              "source": "labNal2",
              "quote": "about 50% in 24 hours, and 60-70% in 72 hours."
            }
          ]
        },
        "target": {
          "value": "Opioid receptors, the mu receptor above all",
          "unit": "-",
          "studied": "laboratory evidence, US label",
          "source": "dmNalH",
          "quote": "competing for the mu, kappa, and sigma opiate receptor sites in the CNS, with the greatest affinity for the mu receptor."
        }
      },
      "organs": {
        "heart": {
          "value": "hypotension, hypertension, ventricular tachycardia and fibrillation, cardiac arrest on abrupt reversal",
          "unit": "-",
          "studied": "adults, abrupt reversal of opioid depression",
          "source": "labNal2",
          "quote": "tremulousness, tachycardia, hypotension, hypertension, seizures, ventricular tachycardia and fibrillation,",
          "also": [
            {
              "source": "labNal2",
              "quote": "pulmonary edema, and cardiac arrest."
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "pulmonary edema",
          "unit": "-",
          "studied": "adults, abrupt reversal of opioid depression",
          "source": "labNal2",
          "quote": "pulmonary edema, and cardiac arrest.",
          "also": [
            {
              "source": "labNal2",
              "quote": "is similar to neurogenic pulmonary edema, i.e., a centrally mediated massive catecholamine response leading to a dramatic shift of blood volume"
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "significant reversal of analgesia, with agitation",
          "unit": "-",
          "studied": "adults, excessive doses of naloxone",
          "source": "labNal2",
          "quote": "Excessive doses of naloxone HCl have resulted in significant reversal of analgesia and have caused agitation",
          "direction": "organ",
          "note": [
            "the label also warns of seizures, in section 5.1, in a sentence not quoted here; the quoted sentence says nothing about abrupt withdrawal in opioid-dependent patients"
          ]
        },
        "liver": {
          "value": "exposure about 14 times as high in severe liver disease",
          "unit": "-",
          "direction": "drug",
          "studied": "one sublingual tablet with buprenorphine",
          "source": "nasser15",
          "quote": "1401.9 % [707.6-2777.5] and 1129.8 %  [577.2-2211.4] for naloxone."
        },
        "kidney": {
          "value": "safety and effect not established in controlled trials",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with kidney disease, US label",
          "source": "dmNalH",
          "quote": "in patients with renal insufficiency/failure have not been established in well-controlled clinical trials."
        },
        "uterus": {
          "value": "readily crosses the placenta",
          "unit": "-",
          "studied": "parenteral administration in pregnancy",
          "source": "labNal2",
          "quote": "Following parenteral administration, naloxone is distributed in the body and readily crosses the placenta.",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "dantrolene",
      "name": "Dantrolene",
      "class": "Other",
      "route": "Intravenous (Ryanodex)",
      "plain": "Dantrolene treats malignant hyperthermia, a rare reaction to anesthesia in which the muscles go into overdrive and the body overheats. It acts inside the muscle and wears off over many hours.",
      "fields": {
        "onset": {
          "value": "Within 2 to 3 minutes",
          "unit": "-",
          "studied": "muscle twitch settles at its new level, 12 awake healthy volunteers, small repeated doses",
          "route": "Intravenous",
          "source": "danAgil",
          "quote": "In conscious healthy subjects (n = 12), depression of muscle twitch tension was found to stabilise within 2-3 minutes following repeat intravenous bolus doses"
        },
        "duration": {
          "value": "Drowsiness and dizziness may last up to 48 hours",
          "unit": "-",
          "studied": "after a dose, US label of Ryanodex, people studied not named",
          "route": "Intravenous",
          "source": "danRya",
          "quote": "Somnolence and dizziness can occur following administration of RYANODEX and may persist up to 48 hours post-dose."
        },
        "half_life": {
          "value": "10.8",
          "unit": "hours",
          "studied": "15 healthy volunteers, mean after one dose of Ryanodex",
          "source": "danRya",
          "quote": "2.5 mg/kg 9.0 ± 4.6 77.7 ± 23.2 10.8 ± 2.2 2.5 ± 1.0 36.4 ± 11.7",
          "also": [
            {
              "source": "danRya",
              "quote": "Half-life (hrs) Clearance (L/hr) Volume of distribution (L)"
            },
            {
              "source": "danRya",
              "quote": "1 n=15; single-dose"
            }
          ]
        },
        "clearance": {
          "value": "2.5",
          "unit": "L/h",
          "studied": "15 healthy volunteers, mean after one dose of Ryanodex",
          "source": "danRya",
          "quote": "2.5 mg/kg 9.0 ± 4.6 77.7 ± 23.2 10.8 ± 2.2 2.5 ± 1.0 36.4 ± 11.7",
          "also": [
            {
              "source": "danRya",
              "quote": "Half-life (hrs) Clearance (L/hr) Volume of distribution (L)"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "36.4",
          "unit": "L",
          "studied": "15 healthy volunteers, mean after one dose of Ryanodex",
          "source": "danRya",
          "quote": "2.5 mg/kg 9.0 ± 4.6 77.7 ± 23.2 10.8 ± 2.2 2.5 ± 1.0 36.4 ± 11.7",
          "also": [
            {
              "source": "danRya",
              "quote": "Half-life (hrs) Clearance (L/hr) Volume of distribution (L)"
            }
          ]
        },
        "protein_binding": {
          "value": "94.9%",
          "unit": "-",
          "studied": "human plasma in the laboratory, European label of Agilus",
          "source": "danAgil",
          "quote": "In human plasma in vitro at the concentration of 6 mcg/mL of Agilus, dantrolene was 94.9% protein bound.",
          "compare": {
            "n": 94.9,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.49",
          "unit": "-",
          "studied": "dantrolene sodium at 22°C, table in a laboratory study",
          "source": "okam24",
          "quote": "Dantrolene Na H 2 O 7.49 (A) (22°C, I = 0.1 M)"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "Liver enzymes make 5-hydroxydantrolene and an acetylated product",
          "unit": "-",
          "studied": "European label of Agilus, people studied not named",
          "source": "danAgil",
          "quote": "Metabolism in the liver takes place through microsomal enzymes both via 5-hydroxylation at the hydantoin ring",
          "also": [
            {
              "source": "danAgil",
              "quote": "via reduction of the nitro group to amine with subsequent acetylation."
            }
          ]
        },
        "elimination": {
          "value": "Mainly in urine and bile, with only 1 to 4% unchanged among what the kidneys excrete",
          "unit": "-",
          "studied": "European label of Agilus, people studied not named",
          "source": "danAgil",
          "quote": "Excretion is mainly renal and biliary",
          "also": [
            {
              "source": "danAgil",
              "quote": "ratio of 79% 5-hydroxydantrolene, 17% acetylamino-dantrolene and 1 to 4% unchanged dantrolene."
            }
          ]
        },
        "target": {
          "value": "Ryanodine receptor 1",
          "unit": "-",
          "studied": "calcium channel in skeletal muscle, European label of Agilus",
          "source": "danAgil",
          "quote": "Dantrolene is a skeletal muscle relaxant that binds to the ryanodine receptor-1 (RYR1) suppressing release of calcium from the sarcoplasmic reticulum (SR)."
        }
      },
      "organs": {
        "heart": {
          "value": "Little or no effect on contraction, except possibly at higher doses",
          "unit": "-",
          "direction": "organ",
          "studied": "European label of Agilus, people studied not named",
          "source": "danAgil",
          "quote": "Dantrolene has little or no effect on the contraction of the cardiac muscle, except possibly at higher doses."
        },
        "lungs": {
          "value": "Weak breathing muscles and smaller deep breaths reported",
          "unit": "-",
          "direction": "organ",
          "studied": "US label of Ryanodex, people studied not named",
          "source": "danRya",
          "quote": "RYANODEX has been associated with dyspnea, respiratory muscle weakness, and decreased inspiratory capacity."
        },
        "brain": {
          "value": "Drowsiness and dizziness",
          "unit": "-",
          "direction": "organ",
          "studied": "conscious people given intravenous dantrolene, US label of Ryanodex",
          "source": "danRya",
          "quote": "Administration to conscious subjects is associated with loss of grip strength and weakness in the legs, drowsiness and dizziness."
        },
        "liver": {
          "value": "Damage reported after intravenous use",
          "unit": "-",
          "direction": "organ",
          "studied": "people given intravenous dantrolene products, US label of Ryanodex",
          "source": "danRya",
          "quote": "Cases of hepatotoxicity following the use of intravenous dantrolene products have been reported."
        },
        "kidney": {
          "value": "Crystals in the urine after an overdose",
          "unit": "-",
          "direction": "organ",
          "studied": "US label of Ryanodex, people studied not named",
          "source": "danRya",
          "quote": "vomiting, diarrhea, and crystalluria."
        },
        "uterus": {
          "value": "Readily crosses the placenta",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "term pregnant patients given the drug per os before delivery, US label of Ryanodex",
          "source": "danRya",
          "quote": "Dantrolene readily crossed the placenta, with maternal and fetal whole blood levels approximately equal at delivery"
        }
      }
    },
    {
      "id": "vecuronium",
      "name": "Vecuronium",
      "class": "Muscle relaxant",
      "route": "Intravenous",
      "plain": "Vecuronium paralyses the muscles so a surgeon can operate and a breathing tube can be passed. It does nothing for pain or awareness, so it is always given with an anaesthetic.",
      "fields": {
        "onset": {
          "value": "about 1",
          "unit": "minute to the first drop in twitch height",
          "studied": "initial intravenous dose for intubation, maximum block within 3 to 5 minutes in most patients",
          "route": "Intravenous",
          "source": "dmVec",
          "quote": "An initial vecuronium bromide dose of 0.08 to 0.1 mg/kg generally produces first depression of twitch in approximately 1 minute,",
          "also": [
            {
              "source": "dmVec",
              "quote": "minutes, and maximum neuromuscular blockade within 3 to 5 minutes of injection in most patients."
            }
          ]
        },
        "duration": {
          "value": "about 25 to 40",
          "unit": "minutes to 25% twitch recovery",
          "studied": "intubating dose under balanced anesthesia",
          "route": "Intravenous",
          "source": "dmVec",
          "quote": "Under balanced anesthesia, the time to recovery to 25% of control (clinical duration) is approximately 25 to 40 minutes after",
          "also": [
            {
              "source": "dmVec",
              "quote": "65 minutes after injection of intubating dose."
            }
          ]
        },
        "half_life": {
          "value": "about 65 to 75",
          "unit": "minutes",
          "studied": "elimination in healthy surgical patients and people with kidney failure undergoing transplant surgery",
          "source": "dmVec",
          "quote": "Elimination half-life over this sample dosage range is approximately 65 to 75 minutes in healthy surgical patients and in renal failure patients undergoing transplant surgery."
        },
        "clearance": {
          "value": "about 3 to 4.5",
          "unit": "mL/kg/min",
          "studied": "systemic clearance on the US label",
          "source": "dmVec",
          "quote": "The volume of distribution at steady state is approximately 300 to 400 mL/kg; systemic rate of clearance is approximately 3 to 4.5 mL/kg/minute."
        },
        "volume_of_distribution": {
          "value": "about 300 to 400",
          "unit": "mL/kg at steady state",
          "studied": "US label",
          "source": "dmVec",
          "quote": "The volume of distribution at steady state is approximately 300 to 400 mL/kg; systemic rate of clearance is approximately 3 to 4.5 mL/kg/minute."
        },
        "protein_binding": {
          "value": "60 to 80",
          "unit": "percent bound",
          "studied": "usual plasma binding at clinical doses",
          "source": "dmVec",
          "quote": "Pharmacokinetics At clinical doses of 0.04 to 0.1 mg/kg, 60 to 80% of vecuronium bromide is usually bound to plasma protein."
        },
        "pka": {
          "value": "not found",
          "note": [
            "not stated on the vecuronium label"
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
          "value": "3-desacetylvecuronium is active",
          "unit": "-",
          "studied": "volunteer study, formation accounted for 12% of clearance",
          "source": "vecMeta",
          "quote": "The pharmacology of 3-desacetylvecuronium, the principal metabolite of vecuronium, was investigated.",
          "also": [
            {
              "source": "vecMeta",
              "quote": "We studied 12 healthy volunteers, each on two occasions."
            },
            {
              "source": "vecMeta",
              "quote": "Conversion to 3-desacetylvecuronium accounted for 12% of vecuronium's clearance."
            },
            {
              "source": "vecMeta",
              "quote": "3-Desacetylvecuronium is a potent neuromuscular blocking drug and may"
            }
          ]
        },
        "elimination": {
          "value": "25 to 50% may leave in bile within 42 hours, 3 to 35% in urine within 24 hours",
          "unit": "-",
          "studied": "bile figure from patients with a tube in the common bile duct",
          "source": "labVec",
          "quote": "25 to 50% of a total intravenous dose of vecuronium may be excreted in bile within 42 hours",
          "also": [
            {
              "source": "labVec",
              "quote": "Data derived from patients requiring insertion of a T-tube in the common bile duct suggests that"
            },
            {
              "source": "labVec",
              "quote": "In man, urine recovery of vecuronium varies from 3 to 35% within 24 hours"
            }
          ]
        },
        "target": {
          "value": "cholinergic receptors at the motor end-plate, for which it competes",
          "unit": "-",
          "studied": "mechanism of action",
          "source": "labVec",
          "quote": "It acts by competing for cholinergic receptors at the motor end-plate.",
          "note": [
            "the label does not say nicotinic"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "heart rate unchanged or a mean decrease of up to 8%",
          "unit": "-",
          "direction": "organ",
          "studied": "surgical patients at low risk",
          "source": "dmVec",
          "quote": "Studies involving routine hemodynamic monitoring in good risk surgical patients reveal that",
          "also": [
            {
              "source": "dmVec",
              "quote": "The heart rate, under similar monitoring, remained unchanged in some studies and was lowered by a mean of up to 8% in other studies."
            }
          ]
        },
        "lungs": {
          "value": "weakness or paralysis can stop breathing",
          "unit": "-",
          "direction": "organ",
          "studied": "prolonged block",
          "source": "dmVec",
          "quote": "frequent adverse reaction to nondepolarizing blocking agents as a class consists of an extension of the drug's pharmacological action beyond the time period needed.",
          "also": [
            {
              "source": "dmVec",
              "quote": "This may vary from skeletal muscle weakness to profound and prolonged skeletal muscle paralysis resulting in respiration insufficiency or apnea."
            }
          ]
        },
        "brain": {
          "value": "no known effect on consciousness, the pain threshold or cerebration",
          "unit": "-",
          "studied": "adults",
          "source": "labVec",
          "quote": "Vecuronium has no known effect on consciousness, the pain threshold or cerebration.",
          "direction": "organ"
        },
        "liver": {
          "value": "recovery time prolonged in cirrhosis or cholestasis",
          "unit": "-",
          "studied": "patients with cirrhosis or cholestasis",
          "source": "labVec",
          "quote": "Experience in patients with cirrhosis or cholestasis has revealed prolonged recovery time",
          "also": [
            {
              "source": "labVec",
              "quote": "Data currently available do not permit dosage recommendations in patients with impaired liver function."
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "no clinically important prolongation of block",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with kidney failure well prepared by dialysis for surgery",
          "source": "dmVec",
          "quote": "is well tolerated without clinically significant prolongation of neuromuscular blocking effect in patients with renal failure who have been optimally prepared for surgery by dialysis."
        },
        "uterus": {
          "value": "umbilical venous level 11% of the maternal level",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "cesarean delivery after intubation with succinylcholine, mean Apgar score at least 9 at 5 minutes",
          "source": "dmVec",
          "quote": "of vecuronium in patients undergoing cesarean section has been reported in the literature.",
          "also": [
            {
              "source": "dmVec",
              "quote": "Following tracheal intubation with succinylcholine, vecuronium dosages of 0.04 mg/kg (n=11) and 0.06 to 0.08 mg/kg (n=20) were administered."
            },
            {
              "source": "dmVec",
              "quote": "The umbilical venous plasma concentrations were 11% of maternal concentrations at delivery and mean"
            },
            {
              "source": "dmVec",
              "quote": "mean neonate APGAR scores at 5 minutes were ≥ 9 in both reports."
            }
          ]
        }
      }
    },
    {
      "id": "isoflurane",
      "name": "Isoflurane",
      "class": "Inhaled agent",
      "route": "Inhaled",
      "plain": "Isoflurane is a liquid that is turned into vapor and breathed in to keep a patient asleep through an operation. Its sharp smell limits how fast it can put someone to sleep.",
      "fields": {
        "onset": {
          "value": "7 to 10",
          "unit": "minutes",
          "studied": "patients breathing the concentrations in the US label, usual time to surgical anesthesia",
          "source": "labIso",
          "quote": "Inspired concentrations of 1.5 to 3% isoflurane usually produce surgical anesthesia in 7 to 10 minutes.",
          "note": [
            "The label adds that its mild pungency limits how fast anesthesia can be started."
          ]
        },
        "duration": {
          "value": "eyes open a mean of 9.1 minutes after it is turned off",
          "unit": "-",
          "studied": "348 adults in two trials against sevoflurane",
          "source": "labSev",
          "quote": "Emergence 7.7 ± 0.3 (n = 395) 9.1 ± 0.3 (n = 348)",
          "also": [
            {
              "source": "labSev",
              "quote": "Time required for the patient to open his/her eyes on verbal command (emergence time)"
            }
          ],
          "note": [
            "The effect lasts as long as the gas is breathed, so the figure is the time to waking."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The US, UK and Irish documents give no half-life. The time for the level in the brain to halve is given instead, from simulations."
          ]
        },
        "context_sensitive_half_time": {
          "value": "under 5 minutes, with no significant rise as anesthesia gets longer",
          "unit": "-",
          "studied": "computer simulation of the level in the brain",
          "source": "bailey97",
          "quote": "The context-sensitive half-times for all four anesthetics are small (<5 min) and do not increase significantly with increasing duration of anesthesia.",
          "note": [
            "The time to a fall of 80% does get longer, to about 30 minutes."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "an inhaled agent taken up and cleared through the lungs; its kinetics are described by partition coefficients, not by a plasma clearance"
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "an inhaled agent; its distribution is described by tissue and blood partition coefficients, not by a volume of distribution"
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction in human plasma turned up in the US, UK and Irish documents or in searches of Europe PMC. In the laboratory it binds weakly to bovine albumin."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "not an ionizable drug"
          ]
        },
        "mac": {
          "value": "1.15% in oxygen at ages 31 to 55",
          "unit": "-",
          "studied": "the US label’s table of average MAC by age",
          "source": "labIso",
          "quote": "19-30 years 1.28% 0.56% 31-55 years 1.15% 0.50% 55-83 years 1.05% 0.37%",
          "also": [
            {
              "source": "labIso",
              "quote": "0-1 month 1.60% 1-6 months 1.87% 6-12 months 1.80% 1-5 years 1.60%"
            }
          ],
          "compare": {
            "n": 1.15,
            "unit": "percent in oxygen",
            "converted": false,
            "comparable": "yes"
          }
        },
        "blood_gas": {
          "value": "1.43",
          "unit": "blood/gas partition coefficient at 37 C",
          "studied": "the label's table of partition coefficients at 37 degrees C",
          "source": "labIso2",
          "quote": "Blood/gas 1.43",
          "also": [
            {
              "source": "eger84",
              "quote": "The blood/gas partition coefficient (1.4) for isoflurane is lower than the coefficients for all other potent inhaled agents."
            }
          ],
          "note": [
            "the same table gives Oil/gas 90.8"
          ],
          "compare": {
            "n": 1.43,
            "unit": "coefficient at 37 C",
            "converted": false,
            "comparable": "yes"
          }
        },
        "metabolism": {
          "value": "minimal; 0.17 percent of the agent taken up appears as urinary metabolites",
          "unit": "percent",
          "studied": "people, the postanesthesia period",
          "source": "labIso2",
          "quote": "In the postanesthesia period, only 0.17% of the isoflurane taken up can be recovered as urinary metabolites.",
          "also": [
            {
              "source": "labIso2",
              "quote": "Isoflurane undergoes minimal biotransformation in man."
            }
          ]
        },
        "elimination": {
          "value": "on average 95 percent leaves unchanged through the airways",
          "unit": "percent",
          "studied": "general statement in the Irish product characteristics",
          "source": "ieSeda",
          "quote": "On average 95 % of isoflurane is eliminated via this route.",
          "also": [
            {
              "source": "ieSeda",
              "quote": "The elimination of isoflurane is almost exclusively in unchanged form via the airways."
            }
          ]
        },
        "target": {
          "value": "GABA-A and glycine receptors, whose currents it strengthens",
          "unit": "-",
          "studied": "human receptors in cultured cells",
          "source": "harrison93",
          "quote": "Isoflurane enhanced gamma-aminobutyric acid (GABA)-activated chloride currents",
          "also": [
            {
              "source": "harrison93",
              "quote": "Isoflurane also enhanced glycine-activated chloride currents through homomeric alpha glycine receptors"
            }
          ],
          "note": [
            "Other targets take part as well, because blocking both receptors did not undo the effect of isoflurane."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "dose-dependent fall in systemic vascular resistance and blood pressure, with cardiac output held up by a faster heart rate",
          "unit": "-",
          "studied": "adults",
          "source": "labIso2",
          "quote": "Isoflurane causes a dose-dependent reduction in systemic vascular resistance and blood pressure.",
          "also": [
            {
              "source": "labIso2",
              "quote": "cardiac output is maintained despite increasing depth of anesthesia, primarily through an increase in heart rate"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "a profound respiratory depressant, with smaller breaths as the dose rises",
          "unit": "-",
          "direction": "organ",
          "studied": "adults, increasing anesthetic dose",
          "source": "labIso",
          "quote": "Isoflurane is a profound respiratory depressant. As anesthetic dose is increased, tidal volume decreases and respiratory rate is unchanged."
        },
        "brain": {
          "value": "blood flow rises markedly at deeper levels of anesthesia",
          "unit": "-",
          "direction": "organ",
          "studied": "US label statement",
          "source": "labIso",
          "quote": "FORANE markedly increases cerebral blood flow at deeper levels of anesthesia to produce a transient increase in intracranial pressure."
        },
        "liver": {
          "value": "postoperative hepatic dysfunction or hepatitis reported",
          "unit": "-",
          "studied": "post-marketing reports",
          "source": "labIso2",
          "quote": "Cases of mild, moderate and severe postoperative hepatic dysfunction or hepatitis with or without jaundice",
          "direction": "organ"
        },
        "kidney": {
          "value": "acute renal failure and oliguria reported",
          "unit": "-",
          "studied": "post-marketing reports",
          "source": "labIso2",
          "quote": "Cases of acute renal failure and oliguria have been reported after isoflurane anesthesia.",
          "direction": "organ"
        },
        "uterus": {
          "value": "relaxes the womb, and blood loss was higher in patients having an abortion",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "patients having an abortion and obstetric operations",
          "source": "ukIso",
          "quote": "Isoflurane relaxes the uterus muscle, and the lowest possible concentration of isoflurane should be used in obstetrical operations.",
          "also": [
            {
              "source": "ukIso",
              "quote": "have been recorded with isoflurane in patients undergoing induced abortion."
            }
          ]
        }
      }
    },
    {
      "id": "atracurium",
      "name": "Atracurium",
      "class": "Muscle relaxant",
      "route": "Intravenous",
      "plain": "Atracurium relaxes the muscles so that a breathing tube can be passed and the surgeon can work. It breaks itself apart in the bloodstream, so it still wears off when the liver and kidneys are failing.",
      "fields": {
        "iv_bolus_onset": {
          "value": "3 to 5",
          "unit": "minutes to maximum block",
          "studied": "most adults after the usual initial dose",
          "route": "Intravenous",
          "source": "meiAtr",
          "quote": "Adults",
          "also": [
            {
              "source": "meiAtr",
              "quote": "given as an intravenous bolus injection, is the recommended initial dose for most patients."
            },
            {
              "source": "meiAtr",
              "quote": "with maximum neuromuscular block achieved approximately 3 to 5 minutes after injection."
            }
          ]
        },
        "iv_bolus_duration": {
          "value": "35 to 45",
          "unit": "minutes to 25% recovery",
          "studied": "adults under balanced anesthesia after the usual initial dose",
          "route": "Intravenous",
          "source": "meiAtr",
          "quote": "Adults",
          "also": [
            {
              "source": "meiAtr",
              "quote": "given as an intravenous bolus injection, is the recommended initial dose for most patients."
            },
            {
              "source": "meiAtr",
              "quote": "Under balanced anesthesia, recovery to 25% of control is achieved approximately 35 to 45 minutes after injection"
            }
          ]
        },
        "half_life": {
          "value": "approximately 20 minutes",
          "unit": "elimination half-life",
          "studied": "US label, population not stated, and 19.9 minutes in 12 patients after one intravenous injection",
          "source": "dmAtr",
          "quote": "The elimination half-life is approximately 20 minutes.",
          "also": [
            {
              "source": "ward83",
              "quote": "19.9 min (+/- 0.6) for the elimination half-life (T1/2 beta)"
            },
            {
              "source": "ward83",
              "quote": "The plasma decay of atracurium besylate was examined in two groups of six patients."
            }
          ],
          "compare": {
            "n": 0.33,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "5.5",
          "unit": "mL/min/kg, total clearance",
          "studied": "12 healthy patients, single intravenous bolus, two-compartment model",
          "source": "ward83",
          "quote": "5.5 ml min-1 kg-1 (+/- 0.2) for total clearance (Cl) and 157 ml kg-1 (+/- 7) for total distribution volume (Varea)",
          "compare": {
            "n": 5.5,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.141",
          "unit": "L/kg at steady state",
          "studied": "patients without obesity after one intravenous injection. A separate study reported 157 mL/kg by the area method",
          "source": "varin90",
          "quote": "Atracurium besylate (0.2 mg/kg) was administered intravenously as a bolus to patients who had received anesthesia.",
          "also": [
            {
              "source": "varin90",
              "quote": "between obese and nonobese patients in the volume of distribution at steady state (0.067 versus 0.141 L/kg)"
            },
            {
              "source": "ward83",
              "quote": "157 ml kg-1 (+/- 7) for total distribution volume (Varea)."
            }
          ],
          "compare": {
            "n": 0.141,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "82",
          "unit": "percent bound",
          "studied": "approximate plasma figure in the UK product characteristics",
          "source": "ukAtr",
          "quote": "The plasma protein binding of atracurium besilate is about 82%.",
          "compare": {
            "n": 82,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "the US label prints only the solution pH, adjusted to 3.00 to 3.65, and no pKa; no pKa found in the primary papers read"
          ]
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
          "value": "ester hydrolysis and Hofmann elimination in plasma",
          "unit": "-",
          "studied": "laboratory studies, as reported on the US label",
          "source": "dmAtr",
          "quote": "Hofmann elimination, a nonenzymatic chemical process which occurs at physiological pH",
          "also": [
            {
              "source": "dmAtr",
              "quote": "atracurium is inactivated in plasma via two nonoxidative pathways: ester hydrolysis, catalyzed by nonspecific esterases"
            },
            {
              "source": "dmAtr",
              "quote": "This is consistent with the results of in vitro studies which have shown that atracurium is inactivated in plasma via two nonoxidative pathways"
            }
          ]
        },
        "elimination": {
          "value": "breakdown products leave mainly in bile and urine, but neither liver nor kidney plays a major role in eliminating atracurium itself",
          "unit": "-",
          "studied": "radiolabel study in cats, as reported on the US label",
          "source": "dmAtr",
          "quote": "Biliary and urinary excretion were the major routes of excretion of radioactivity",
          "also": [
            {
              "source": "dmAtr",
              "quote": "neither kidney nor liver plays a major role in this elimination"
            }
          ]
        },
        "target": {
          "value": "cholinergic receptor sites on the motor end-plate, competitive antagonist",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "dmAtr",
          "quote": "Nondepolarizing agents antagonize the neurotransmitter action of acetylcholine by binding competitively with cholinergic receptor sites on the motor end-plate",
          "note": [
            "the label says cholinergic receptor sites and never uses the word nicotinic"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "histamine release minimal after the usual initial doses",
          "unit": "-",
          "direction": "organ",
          "studied": "US label",
          "source": "dmAtr",
          "quote": "Histamine release is minimal with initial atracurium besylate doses up to 0.5 mg/kg"
        },
        "lungs": {
          "value": "shortness of breath, narrowed airways and spasm of the larynx reported",
          "unit": "-",
          "direction": "organ",
          "studied": "adverse reactions on the US label",
          "source": "dmAtr",
          "quote": "Respiratory: Dyspnea, bronchospasm, laryngospasm"
        },
        "brain": {
          "value": "no known effect on consciousness, pain threshold or cerebration",
          "unit": "-",
          "studied": "adults, label warning",
          "source": "dmAtr",
          "quote": "Atracurium has no known effect on consciousness, pain threshold, or cerebration.",
          "also": [
            {
              "source": "dmAtr",
              "quote": "There are insufficient data to determine whether or not laudanosine contributes to seizures in ICU patients."
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "half-life unchanged in acute hepatic failure, 22 minutes against 21 minutes",
          "unit": "-",
          "studied": "six patients with acute hepatic and renal failure against six normal patients",
          "source": "ward83hep",
          "quote": "a mean plasma elimination half-life of 22 min in patients with severe hepatic and renal failure",
          "direction": "drug",
          "also": [
            {
              "source": "ward83hep",
              "quote": "and a mean of 21 min in the normal group"
            }
          ]
        },
        "kidney": {
          "value": "block not altered by absence of renal function; half-life about 20 minutes in renal failure",
          "unit": "-",
          "studied": "six patients in renal failure; and the label statement on renal function",
          "source": "ward87",
          "quote": "renal failure produced no significant differences in plasma pharmacokinetics, with mean plasma elimination half-lives of 20 min for atracurium",
          "also": [
            {
              "source": "dmAtr",
              "quote": "IS NOT ALTERED BY THE ABSENCE OF RENAL FUNCTION."
            }
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "some of the drug crosses the placenta",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "cesarean delivery in 26 women",
          "source": "dmAtr",
          "quote": "Atracurium besylate (0.3 mg/kg) has been administered to 26 pregnant women during delivery by cesarean section.",
          "also": [
            {
              "source": "dmAtr",
              "quote": "Some placental transfer occurs in humans."
            }
          ]
        }
      }
    },
    {
      "id": "remifentanil",
      "name": "Remifentanil",
      "class": "Opioid",
      "route": "Intravenous",
      "plain": "Remifentanil is a very strong opioid given intravenously as an infusion during an operation. Enzymes in the blood and tissues destroy it almost as fast as it arrives, so it stops working within minutes of the end of the infusion.",
      "fields": {
        "duration": {
          "value": "recovery within 5 to 10 minutes",
          "unit": "after the infusion stops",
          "studied": "adults, intravenous, recovery from clinical effect",
          "source": "labRem",
          "quote": "Recovery from the effects of ULTIVA occurs rapidly (within 5 to 10 minutes).",
          "also": [
            {
              "source": "labRem",
              "quote": "the effective biological half-life of ULTIVA is 3 to 10 minutes."
            }
          ]
        },
        "brain_equilibration": {
          "value": "1 ± 1",
          "unit": "minutes",
          "studied": "humans, as the label states it",
          "context": "half-time between blood and brain",
          "source": "dmUltiva",
          "quote": "ULTIVA in humans has a rapid blood-brain equilibration half-time of 1 ± 1 minutes (mean ± SD) and a rapid onset of action."
        },
        "terminal_half_life": {
          "value": "10 to 20",
          "unit": "minutes",
          "studied": "as the label states it",
          "context": "after an intravenous dose given over one minute",
          "source": "dmUltiva",
          "quote": "a slower distribution half-life of 6 minutes, and a terminal elimination half-life of 10 to 20 minutes."
        },
        "context_sensitive_half_time": {
          "value": "3.2",
          "unit": "minutes",
          "studied": "volunteers",
          "context": "after a three-hour infusion",
          "source": "kapila95",
          "quote": "The measured pharmacokinetic context-sensitive half-time for remifentanil after a 3-h infusion was 3.2 +/- 0.9 min"
        },
        "clearance": {
          "value": "approximately 40",
          "unit": "mL/min/kg",
          "studied": "young healthy adults",
          "source": "labRem",
          "quote": "The clearance of remifentanil in young, healthy adults is approximately 40 mL/min/kg.",
          "compare": {
            "n": 40,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "approximately 350",
          "unit": "mL/kg at steady state",
          "studied": "adults, intravenous",
          "source": "labRem",
          "quote": "a steady-state volume of distribution of approximately 350 mL/kg.",
          "also": [
            {
              "source": "labRem",
              "quote": "The initial volume of distribution (Vd) of remifentanil is approximately 100 mL/kg"
            }
          ],
          "compare": {
            "n": 0.35,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "approximately 70 percent",
          "unit": "percent bound to plasma proteins",
          "studied": "adults, two-thirds of the binding to alpha-1-acid glycoprotein",
          "source": "labRem",
          "quote": "Remifentanil is approximately 70% bound to plasma proteins of which two-thirds is binding to alpha-1-acid-glycoprotein.",
          "compare": {
            "n": 70,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.07",
          "unit": "pKa",
          "studied": "formulation, Description section",
          "source": "labRem",
          "quote": "Remifentanil hydrochloride has a pKa of 7.07.",
          "compare": {
            "n": 7.07,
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
          "value": "hydrolysis of an ester linkage by nonspecific esterases in blood and tissues",
          "unit": "-",
          "studied": "adults",
          "source": "labRem",
          "quote": "A labile ester linkage renders this compound susceptible to hydrolysis by nonspecific esterases in blood and tissues."
        },
        "elimination": {
          "value": "renal excretion of the carboxylic acid metabolite, half-life about 90 minutes",
          "unit": "-",
          "studied": "adults",
          "source": "labRem",
          "quote": "The carboxylic acid metabolite is excreted by the kidneys with an elimination half-life of approximately 90 minutes."
        },
        "target": {
          "value": "mu-opioid receptor, agonist",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labRem",
          "quote": "ULTIVA is a µ-opioid agonist with rapid onset and peak effect, and short duration of action."
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure and heart rate fall with increasing dose up to a plateau",
          "unit": "-",
          "direction": "organ",
          "studied": "premedicated patients under anesthesia",
          "source": "dmUltiva",
          "quote": "cause dose-dependent hypotension and bradycardia.",
          "also": [
            {
              "source": "dmUltiva",
              "quote": "do not produce any further decreases in heart rate or blood pressure"
            }
          ]
        },
        "lungs": {
          "value": "dose-related respiratory depression by action on brain stem respiratory centres",
          "unit": "-",
          "studied": "adults, intravenous",
          "source": "labRem",
          "quote": "ULTIVA depresses respiration in a dose-related fashion.",
          "also": [
            {
              "source": "labRem",
              "quote": "Remifentanil produces respiratory depression by direct action on brain stem respiratory centers."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "miosis, and skeletal muscle rigidity related to dose and speed of injection",
          "unit": "-",
          "studied": "adults, central nervous system effects section",
          "source": "labRem",
          "quote": "Remifentanil causes miosis, even in total darkness.",
          "also": [
            {
              "source": "labRem",
              "quote": "Skeletal muscle rigidity can be caused by ULTIVA and is related to the dose and speed of administration."
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "kinetics of remifentanil and its metabolite unchanged",
          "unit": "-",
          "direction": "drug",
          "studied": "people with severe liver impairment",
          "source": "labRem",
          "quote": "The pharmacokinetics of remifentanil and its carboxylic acid metabolite are unchanged in patients with severe hepatic impairment."
        },
        "kidney": {
          "value": "kinetics unchanged in end stage renal disease",
          "unit": "-",
          "studied": "patients with end stage renal disease",
          "source": "labRem",
          "quote": "The pharmacokinetic profile of ULTIVA is not changed in patients with end stage renal disease",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses to the fetus; maternal concentrations about twice fetal",
          "unit": "-",
          "studied": "obstetrics, maternal and fetal concentrations",
          "source": "labRem",
          "quote": "the average maternal remifentanil concentrations were approximately twice those seen in the fetus.",
          "also": [
            {
              "source": "labRem",
              "quote": "ULTIVA is not recommended for use in pregnant women during or immediately prior to labor"
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "ropivacaine",
      "name": "Ropivacaine",
      "class": "Local anesthetic",
      "route": "Epidural, nerve block and infiltration",
      "plain": "Ropivacaine numbs part of the body, for example with an epidural in labor. It is a close relative of an older numbing drug but seems to be gentler on the heart.",
      "fields": {
        "onset": {
          "value": "median 10 minutes to a T10 sensory block",
          "unit": "minutes",
          "studied": "epidural, adults, onset of sensory block to the T10 level",
          "source": "labRop",
          "quote": "the median (1st to 3rd quartile) onset time to achieve a T10 sensory block was 10 (5 to 13) minutes"
        },
        "duration": {
          "value": "median 4 hours of sensory block at T10",
          "unit": "hours",
          "studied": "epidural, adults, duration of sensory block at the T10 level",
          "source": "labRop",
          "quote": "the median (1st to 3rd quartile) duration at the T10 level was 4 (3 to 5) hours",
          "also": [
            {
              "source": "labRop",
              "quote": "Median duration of sensory block at T6 ranged from 1.7 to 3.2 h, and duration of motor block ranged from 1.4 to 2.9 h."
            }
          ]
        },
        "half_life": {
          "value": "1.8 ± 0.7",
          "unit": "hours, terminal half-life",
          "studied": "adults, after intravascular administration",
          "source": "labRop",
          "quote": "The mean ± SD terminal half-life is 1.8 ± 0.7 h after intravascular administration",
          "compare": {
            "n": 1.8,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "387 ± 107",
          "unit": "mL/min, total plasma clearance",
          "studied": "adults after intravascular infusion; converted per kilogram at 70 kg",
          "source": "labRop",
          "quote": "ropivacaine has a mean ± SD total plasma clearance of 387 ± 107 mL/min",
          "compare": {
            "n": 5.53,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "41 ± 7",
          "unit": "litres at steady state",
          "studied": "adults after intravascular infusion; converted per kilogram at 70 kg",
          "source": "labRop",
          "quote": "After intravascular infusion, ropivacaine has a steady-state volume of distribution of 41 ± 7 liters.",
          "compare": {
            "n": 0.59,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "94 percent",
          "unit": "percent bound, mainly to alpha-1-acid glycoprotein",
          "studied": "adults",
          "source": "labRop",
          "quote": "Ropivacaine is 94% protein bound, mainly to α1-acid glycoprotein.",
          "compare": {
            "n": 94,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "8.07",
          "unit": "-",
          "studied": "the molecule itself in 0.1 M potassium chloride solution, on the US label",
          "source": "labRop",
          "quote": "a pKa of 8.07 in 0.1 M KCl solution"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected local anaesthetic, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected local anaesthetic, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "hepatic, CYP1A2 forms 3-hydroxy ropivacaine",
          "unit": "-",
          "studied": "adults",
          "source": "labRop",
          "quote": "Cytochrome P4501A2 is involved in the formation of 3-hydroxy ropivacaine, the major metabolite.",
          "note": [
            "the page writes the enzyme as Cytochrome P4501A2"
          ]
        },
        "elimination": {
          "value": "86% of the dose in urine, and 37% of the total dose as 3-hydroxy ropivacaine",
          "unit": "-",
          "studied": "after an intravenous dose",
          "source": "labRop",
          "quote": "In total, 86% of the ropivacaine dose is excreted in the urine after intravenous administration",
          "also": [
            {
              "source": "labRop",
              "quote": "After a single IV dose approximately 37% of the total dose is excreted in the urine as both free and conjugated 3-hydroxy ropivacaine."
            }
          ]
        },
        "target": {
          "value": "sodium flow into nerve fibers",
          "unit": "-",
          "studied": "review of how the drug works",
          "source": "ropi",
          "quote": "Ropivacaine causes reversible inhibition of sodium ion influx, and thereby blocks impulse conduction in nerve fibres."
        }
      },
      "organs": {
        "heart": {
          "value": "depresses cardiac conduction and excitability at toxic blood concentrations",
          "unit": "-",
          "studied": "adults, toxic blood concentrations",
          "source": "labRop",
          "quote": "Toxic blood concentrations depress cardiac conduction and excitability",
          "also": [
            {
              "source": "labRop",
              "quote": "ropivacaine in both studies caused significantly less depression of cardiac conductivity"
            }
          ],
          "direction": "organ",
          "note": [
            "the label also says myocardial contractility is depressed and peripheral vasodilation occurs, in the next sentence, not quoted here"
          ]
        },
        "lungs": {
          "value": "underventilation, apnoea or respiratory arrest in systemic toxicity",
          "unit": "-",
          "studied": "adults, systemic reactions",
          "source": "labRop",
          "quote": "followed by drowsiness merging into unconsciousness and respiratory arrest",
          "also": [
            {
              "source": "labRop",
              "quote": "may result in underventilation or apnea"
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "restlessness, ringing ears, blurred vision and tremor that may progress to convulsions",
          "unit": "-",
          "direction": "organ",
          "studied": "toxic levels in the blood",
          "source": "labRop",
          "quote": "Restlessness, anxiety, dizziness, tinnitus, blurred vision or tremors may occur, possibly proceeding to convulsions."
        },
        "liver": {
          "value": "severe hepatic disease impairs metabolism of local anaesthetics",
          "unit": "-",
          "studied": "patients with severe hepatic disease",
          "source": "labRop",
          "quote": "Patients with severe hepatic disease, because of their inability to metabolize local anesthetics normally",
          "direction": "drug"
        },
        "kidney": {
          "value": "greater risk of toxic reactions in impaired renal function",
          "unit": "-",
          "studied": "patients with impaired renal function",
          "source": "labRop",
          "quote": "the risk of toxic reactions to this drug may be greater in patients with impaired renal function",
          "direction": "drug"
        },
        "uterus": {
          "value": "rapidly crosses the placenta; fewer instrumental deliveries than with bupivacaine",
          "unit": "-",
          "studied": "obstetrics, epidural use in labour and at caesarean section",
          "source": "labRop",
          "quote": "Local anesthetics, including ropivacaine, rapidly cross the placenta",
          "also": [
            {
              "source": "labRop",
              "quote": "significantly fewer instrumental deliveries in mothers receiving ropivacaine as compared to bupivacaine"
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "dexmedetomidine",
      "name": "Dexmedetomidine",
      "class": "Other",
      "route": "Intravenous",
      "plain": "Dexmedetomidine calms and settles patients without taking away their breathing. People sedated with it can usually still be woken and will answer when spoken to.",
      "fields": {
        "onset": {
          "value": "15 to 20",
          "unit": "minutes",
          "studied": "patients treated for vascular malformations of the face under local anesthesia",
          "route": "Intravenous",
          "source": "zhang13",
          "quote": "In group IV, the onset of sedation was 15 to 20 minutes.",
          "also": [
            {
              "source": "zhang13",
              "quote": "Patients with facial vascular malformation scheduled for electrochemotherapy under local anesthesia"
            }
          ]
        },
        "duration": {
          "value": "about 1",
          "unit": "hour",
          "studied": "the EU label does not name them",
          "context": "time to recovery after its use",
          "source": "emaDex",
          "quote": "The time to recovery after the use of dexmedetomidine was reported to be approximately one hour."
        },
        "terminal_half_life": {
          "value": "about 2",
          "unit": "hours",
          "studied": "adults",
          "route": "Intravenous",
          "context": "after intravenous administration",
          "source": "labDex",
          "quote": "a terminal elimination half-life (t1/2) of approximately 2 hours",
          "also": [
            {
              "source": "labDex",
              "quote": "Following intravenous administration to adults, dexmedetomidine exhibits the following pharmacokinetic parameters"
            }
          ]
        },
        "context_sensitive_half_time": {
          "value": "4 to 250",
          "unit": "minutes",
          "studied": "a review, group not named",
          "context": "after infusions of 10 minutes and of 8 hours",
          "source": "kaur11",
          "quote": "Context-sensitive half life ranges from 4 minutes after a 10-minute infusion to 250 minutes after an 8-hour infusion."
        },
        "clearance": {
          "value": "about 39",
          "unit": "L/h",
          "studied": "adults, mean weight 72 kg",
          "source": "labDex",
          "quote": "Clearance is estimated to be approximately 39 L/h. The mean body weight associated with this clearance estimate was 72 kg.",
          "compare": {
            "n": 9.03,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "approximately 118",
          "unit": "litres at steady state",
          "studied": "adults, converted per kilogram at 70 kg",
          "source": "labDex2",
          "quote": "The steady-state volume of distribution (Vss) of dexmedetomidine was approximately 118 liters.",
          "compare": {
            "n": 1.69,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          },
          "also": [
            {
              "source": "labDex2",
              "quote": "Following intravenous administration to adults, dexmedetomidine exhibits the following pharmacokinetic parameters"
            }
          ]
        },
        "protein_binding": {
          "value": "94 percent",
          "unit": "percent bound",
          "studied": "human plasma, constant across the concentrations tested",
          "source": "labDex2",
          "quote": "The average protein binding was 94% and was constant across the different plasma concentrations tested.",
          "compare": {
            "n": 94,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.1",
          "unit": "pKa",
          "studied": "formulation, Description section",
          "source": "labDex2",
          "quote": "Dexmedetomidine hydrochloride is a white or almost white powder that is freely soluble in water and has a pKa of 7.1.",
          "compare": {
            "n": 7.1,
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
          "value": "direct N-glucuronidation and cytochrome P450 hydroxylation, mainly CYP2A6",
          "unit": "-",
          "studied": "adults",
          "source": "labDex2",
          "quote": "Biotransformation involves both direct glucuronidation as well as cytochrome P450 mediated metabolism.",
          "also": [
            {
              "source": "labDex2",
              "quote": "aliphatic hydroxylation (mediated primarily by CYP2A6 with a minor role of CYP1A2, CYP2E1, CYP2D6 and CYP2C19)"
            },
            {
              "source": "labDex2",
              "quote": "The major metabolic pathways of dexmedetomidine are: direct N-glucuronidation to inactive metabolites;"
            }
          ]
        },
        "elimination": {
          "value": "95% of the radioactivity in the urine and 4% in the feces, almost all of it as breakdown products",
          "unit": "-",
          "studied": "adults given a radioactive dose, over nine days",
          "source": "labDex",
          "quote": "after nine days an average of 95% of the radioactivity",
          "also": [
            {
              "source": "labDex",
              "quote": "was recovered in the urine and 4% in the feces."
            },
            {
              "source": "labDex",
              "quote": "No unchanged dexmedetomidine was detected in the urine."
            }
          ]
        },
        "target": {
          "value": "alpha-2 adrenergic receptor, relatively selective agonist, centrally acting",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labDex2",
          "quote": "PRECEDEX is a relatively selective centrally acting alpha2-adrenergic agonist with sedative properties."
        }
      },
      "organs": {
        "heart": {
          "value": "hypotension and bradycardia; transient hypertension during the loading dose",
          "unit": "-",
          "studied": "adults, intravenous infusion",
          "source": "labDex2",
          "quote": "Reports of hypotension and bradycardia have been associated with PRECEDEX infusion.",
          "also": [
            {
              "source": "labDex2",
              "quote": "Transient hypertension has been observed primarily during the loading dose"
            }
          ],
          "disagree": [
            {
              "source": "ebert00",
              "quote": "Subsequent higher doses increased sedation, all pressures, and calculated vascular resistance",
              "note": "the volunteer study describes a biphasic blood pressure response, a fall at low target concentrations and a rise at high ones, where the label reports hypotension and transient hypertension as separate findings"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "no evidence of respiratory depression at the recommended rates",
          "unit": "-",
          "direction": "organ",
          "studied": "ten healthy volunteers",
          "source": "labDex",
          "quote": "In a study in healthy adult volunteers (N = 10), respiratory rate and oxygen saturation remained within normal limits",
          "also": [
            {
              "source": "labDex",
              "quote": "there was no evidence of respiratory depression when PRECEDEX was administered by intravenous infusion at doses within the recommended dose range"
            }
          ]
        },
        "brain": {
          "value": "sedation from which patients can be roused; recall and recognition fall",
          "unit": "-",
          "studied": "adults; volunteers at target concentrations above 0.7 ng/mL",
          "source": "labDex2",
          "quote": "Some patients receiving PRECEDEX have been observed to be arousable and alert when stimulated.",
          "also": [
            {
              "source": "ebert00",
              "quote": "Recall and recognition decreased at a dose of more than 0.7 ng/ml."
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "clearance falls to 74, 64 and 53 percent of normal in mild, moderate and severe impairment",
          "unit": "-",
          "studied": "patients with mild, moderate and severe hepatic impairment",
          "source": "labDex2",
          "quote": "The mean clearance values for patients with mild, moderate, and severe hepatic impairment were 74%, 64% and 53%",
          "direction": "drug"
        },
        "kidney": {
          "value": "kinetics not significantly different in severe renal impairment",
          "unit": "-",
          "studied": "patients with severe renal impairment (creatinine clearance under 30 mL/min), compared with healthy subjects",
          "source": "labDex2",
          "quote": "Dexmedetomidine pharmacokinetics (Cmax, Tmax, AUC, t1/2, CL, and Vss) were not significantly different",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "published data in pregnant women",
          "source": "labDex",
          "quote": "Available data indicate that dexmedetomidine crosses the placenta."
        }
      }
    },
    {
      "id": "remimazolam",
      "name": "Remimazolam",
      "class": "Benzodiazepine",
      "route": "Intravenous",
      "plain": "Remimazolam is a sedative in the same family as the drug often given before scopes and scans. Enzymes in the tissues take it apart quickly, and the same antidote works on it.",
      "fields": {
        "iv_bolus_onset": {
          "value": "Deepest sedation about 3 to 3.5 minutes after a first dose given over one minute",
          "unit": "-",
          "studied": "adults, US label",
          "route": "Intravenous",
          "source": "dmBya",
          "quote": "Peak sedation occurs approximately 3 to 3.5 minutes after an initial 5 mg intravenous injection"
        },
        "iv_bolus_duration": {
          "value": "11 to 14",
          "unit": "minutes",
          "studied": "adults in the procedural sedation trials, medians",
          "context": "from the last dose until fully alert",
          "source": "dmBya",
          "quote": "median time to fully alert, defined as time to the first of three consecutive MOAA/S scores of five",
          "also": [
            {
              "source": "dmBya",
              "quote": "following the last dose of BYFAVO was 11 to 14 minutes."
            }
          ]
        },
        "brain_equilibration": {
          "value": "2.7",
          "unit": "minutes",
          "studied": "twenty healthy men, continuous infusion",
          "context": "half-time between the central and effect compartments",
          "source": "schuttler20",
          "quote": "The equilibration half-time between central and effect compartment was 2.7 ± 0.6 min."
        },
        "redistribution": {
          "value": "0.5 to 2",
          "unit": "minutes",
          "studied": "adults, intravenous",
          "context": "mean distribution half-life",
          "source": "dmBya",
          "quote": "Mean distribution half-life (t 1/2α ) is between 0.5 and 2 minutes."
        },
        "infusion_awakening": {
          "value": "19",
          "unit": "minutes to full alertness",
          "studied": "twenty healthy men",
          "context": "after an infusion of 35 minutes",
          "source": "schuttler20",
          "quote": "full alertness was regained 19 ± 7 min after stop of infusion."
        },
        "half_life": {
          "value": "37 to 53 minutes",
          "unit": "terminal elimination half-life from plasma",
          "studied": "adults, intravenous",
          "source": "labRmz",
          "quote": "BYFAVO has a terminal elimination half-life from plasma of 37 to 53 minutes.",
          "compare": {
            "n": 0.75,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "context_sensitive_half_time": {
          "value": "6.8",
          "unit": "minutes",
          "studied": "simulation from twenty healthy men",
          "context": "after an infusion of 4 hours",
          "source": "schuttler20",
          "quote": "The simulated context-sensitive halftime after an infusion of 4 h was 6.8 ± 2.4 min."
        },
        "clearance": {
          "value": "54 to 75",
          "unit": "L/h",
          "studied": "adults; converted per kilogram at 70 kg, although the label states clearance is not related to body weight",
          "source": "labRmz",
          "quote": "Clearance (54 to 75 L/h) is not related to body weight.",
          "compare": {
            "n": 15.36,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.76 to 0.98",
          "unit": "L/kg, Vz",
          "studied": "adults, intravenous",
          "source": "labRmz",
          "quote": "BYFAVO volume of distribution (Vz) was 0.76 to 0.98 L/kg.",
          "compare": {
            "n": 0.87,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "more than 91 percent",
          "unit": "percent bound, primarily to human serum albumin",
          "studied": "human plasma",
          "source": "labRmz",
          "quote": "Plasma protein binding of BYFAVO was >91%, primarily to human serum albumin.",
          "compare": {
            "n": 91,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "the US label prints a molecular weight of 439.3 g/mol for the free base but no pKa and no molecular formula"
          ]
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
          "value": "hydrolysis by tissue carboxylesterases to the inactive metabolite CNS7054",
          "unit": "-",
          "studied": "adults",
          "source": "labRmz",
          "quote": "Conversion to CNS7054 is mediated by tissue carboxylesterases (primarily type 1A), with no meaningful contribution by cytochrome P450 enzymes."
        },
        "elimination": {
          "value": "about 0.003 percent excreted unchanged in urine",
          "unit": "-",
          "studied": "colonoscopy patients",
          "source": "labRmz",
          "quote": "In colonoscopy patients, approximately 0.003% BYFAVO is excreted unchanged in urine,"
        },
        "target": {
          "value": "GABA-A receptor, benzodiazepine binding site",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labRmz",
          "quote": "BYFAVO binds to brain benzodiazepine sites (gamma amino butyric acid type A [GABAA] receptors),"
        }
      },
      "organs": {
        "heart": {
          "value": "heart rate rises; hypotension in 33 percent in the bronchoscopy study",
          "unit": "-",
          "studied": "adults in the bronchoscopy trial, remimazolam 303, placebo 59, midazolam 69",
          "source": "labRmz",
          "quote": "BYFAVO treatment is associated with increases in heart rate.",
          "also": [
            {
              "source": "labRmz",
              "quote": "Hypotension§ 99 (33%) 28 (47%) 23 (33%)"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "hypoxia in 22 percent in the bronchoscopy study",
          "unit": "-",
          "studied": "adults in the bronchoscopy trial, remimazolam 303, placebo 59, midazolam 69",
          "source": "labRmz",
          "quote": "Hypoxia 66 (22%) 12 (20%) 13 (19%)",
          "also": [
            {
              "source": "labRmz",
              "quote": "BYFAVO can depress respiration."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "central nervous system depression from drowsiness to coma in overdose",
          "unit": "-",
          "studied": "adults, overdosage section",
          "source": "labRmz",
          "quote": "Overdosage of benzodiazepines is characterized by central nervous system depression ranging from drowsiness to coma.",
          "direction": "organ"
        },
        "liver": {
          "value": "Unconscious for 3.2 minutes and recovered in 12.1 in moderate liver disease, against 1.6 and 8.0 in healthy people",
          "unit": "-",
          "direction": "drug",
          "studied": "eight people with moderate liver disease and healthy controls",
          "source": "dmBya",
          "quote": "The average duration of loss of consciousness and recovery time was 3.2 minutes and 12.1 minutes",
          "also": [
            {
              "source": "dmBya",
              "quote": "Healthy control subjects had a loss of consciousness of 1.6 minutes and a recovery time of 8.0 minutes."
            }
          ]
        },
        "kidney": {
          "value": "kinetics not altered from mild to end stage renal disease not requiring dialysis",
          "unit": "-",
          "studied": "patients with mild to end stage renal disease not requiring dialysis",
          "source": "labRmz",
          "quote": "The pharmacokinetics of BYFAVO were not altered in patients with mild to end stage renal disease not requiring dialysis.",
          "direction": "drug"
        },
        "uterus": {
          "value": "benzodiazepines late in pregnancy reported to sedate the newborn",
          "unit": "-",
          "studied": "obstetrics, class effect reported on the label",
          "source": "labRmz",
          "quote": "Neonates born to mothers using benzodiazepines late in pregnancy have been reported to experience symptoms of sedation",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "suzetrigine",
      "name": "Suzetrigine",
      "class": "Other",
      "route": "By mouth",
      "plain": "Suzetrigine is a newer tablet for short-term pain, such as pain after surgery. It quiets pain nerves outside the brain and is not an opioid.",
      "fields": {
        "onset": {
          "value": "34",
          "unit": "minutes",
          "studied": "adults after a tummy tuck, median time to perceptible relief",
          "route": "Per os",
          "source": "dmSuz",
          "quote": "(defined as a ≥ 1-point reduction in NPRS) for patients in the JOURNAVX group was 34 minutes."
        },
        "duration": {
          "value": "not found",
          "note": [
            "No duration of relief from one dose was found in the US label, the FDA review or the trials opened. The label repeats the dose every 12 hours."
          ]
        },
        "half_life": {
          "value": "23.6",
          "unit": "hours, mean effective half-life",
          "studied": "adults, simulated for repeated doses",
          "route": "Per os",
          "source": "dmSuz",
          "quote": "Mean (CV%) Effective Half-Life, hours † 23.6 (36.2%) 33.0 (34.9%)",
          "also": [
            {
              "source": "dmSuz",
              "quote": "† Based on simulations of a dose of 50 mg every 12 hours (q12h)."
            }
          ]
        },
        "terminal_half_life": {
          "value": "55.3",
          "unit": "hours, mean",
          "studied": "people studied not named, FDA review",
          "context": "after a single dose, 29.5 hours near steady state",
          "route": "Per os",
          "source": "fdaSuzRev",
          "quote": "23.6 (36.2%) 55.3 (37.0%) 29.5 (40.8%) 7.01 (39.7%) 13.9 (37.5%)",
          "also": [
            {
              "source": "fdaSuzRev",
              "quote": "Single dose Mean (CV%) terminal half-life, hours Steady statec"
            }
          ]
        },
        "clearance": {
          "value": "13.9",
          "unit": "L/h, mean apparent clearance at steady state",
          "studied": "people studied not named, US label",
          "route": "Per os",
          "source": "dmSuz",
          "quote": "Steady State Mean (CV%) Apparent Oral Clearance, L/hours 13.9 (37.5%) NA"
        },
        "volume_of_distribution": {
          "value": "495",
          "unit": "L, mean apparent volume",
          "studied": "people studied not named, US label",
          "route": "Per os",
          "source": "dmSuz",
          "quote": "Mean (CV%) Apparent Volume of Distribution, L 495 (25.0%) NA"
        },
        "protein_binding": {
          "value": "99",
          "unit": "percent bound",
          "studied": "plasma, US label",
          "source": "dmSuz",
          "quote": "Protein Binding 99% 96%"
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa was found in the US label, the FDA review or a review of the drug’s chemistry."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "broken down by CYP3A, with M6-SUZ as an active product",
          "unit": "-",
          "studied": "people studied not named, US label",
          "source": "dmSuz",
          "quote": "Metabolism Primary Pathway CYP3A CYP3A",
          "also": [
            {
              "source": "dmSuz",
              "quote": "M6-SUZ, a major active metabolite, is a less potent inhibitor of Na V 1.8 than suzetrigine by 3.7-fold."
            }
          ]
        },
        "elimination": {
          "value": "49.9% in the feces and 44.0% in the urine, mostly as breakdown products",
          "unit": "-",
          "studied": "people studied not named, US label",
          "source": "dmSuz",
          "quote": "Feces: 49.9% (9.1% SUZ and rest as metabolites) Urine: 44.0% (primarily as metabolites)"
        },
        "target": {
          "value": "NaV1.8 sodium channel, blocked",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "dmSuz",
          "quote": "Suzetrigine is a selective blocker of the Na V 1.8 voltage-gated sodium channel"
        }
      },
      "organs": {
        "heart": {
          "value": "no clinically significant QT lengthening at twice the exposure of the highest recommended dose",
          "unit": "-",
          "direction": "organ",
          "studied": "people studied not named, US label",
          "source": "dmSuz",
          "quote": "At 2 times the exposure of the maximum recommended JOURNAVX dose, clinically significant QTc prolongation was not observed."
        },
        "lungs": {
          "value": "no effect on breathing",
          "unit": "-",
          "direction": "organ",
          "studied": "monkeys, single dose",
          "source": "osteen25",
          "quote": "or in respiratory assessments in telemetered monkeys after a single dose of suzetrigine."
        },
        "brain": {
          "value": "its target channel is not found in the brain or spinal cord",
          "unit": "-",
          "direction": "organ",
          "studied": "review of evidence in a trial report",
          "source": "bertoch25",
          "quote": "is not expressed in the human brain or spinal cord"
        },
        "liver": {
          "value": "exposure about 1.5 times higher in moderate liver disease",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with Child-Pugh class B disease",
          "source": "dmSuz",
          "quote": "suzetrigine AUC 0-12h increased by 1.5-fold (90% CI: 1.1-2.1)",
          "also": [
            {
              "source": "dmSuz",
              "quote": "In patients with moderate hepatic impairment (Child-Pugh Class B), at steady state"
            }
          ]
        },
        "kidney": {
          "value": "no significant change in levels at an eGFR of 15 or more, unknown below that",
          "unit": "-",
          "direction": "drug",
          "studied": "people with reduced kidney function, eGFR by the CKD-EPI equation",
          "source": "dmSuz",
          "quote": "race, and renal impairment (eGFR ≥ 15 mL/min by CKD-EPI equation",
          "also": [
            {
              "source": "dmSuz",
              "quote": "The effect of renal impairment with eGFR < 15 mL/min on suzetrigine and M6-SUZ pharmacokinetics is unknown."
            }
          ]
        },
        "uterus": {
          "value": "more lost embryos and shorter pregnancies at higher exposures",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "rats",
          "source": "dmSuz",
          "quote": "effects on implantation and maintenance of pregnancy occurred at oral suzetrigine doses of ≥ 2.2-times the maximum recommended human dose (MRHD)",
          "also": [
            {
              "source": "dmSuz",
              "quote": "reduced mean gestation length and increased postnatal pup mortality were observed at maternal rat exposures of 1.6-times the MRHD"
            }
          ]
        }
      }
    },
    {
      "id": "cipepofol",
      "name": "Cipepofol",
      "class": "Induction agent",
      "route": "By injection, as an emulsion",
      "plain": "Most figures are from the US label and come from healthy adults given one dose. Speed of onset and waking after an infusion were measured in patients having surgery, who also had other sedating drugs.",
      "fields": {
        "iv_bolus_onset": {
          "value": "0.8 ± 0.3",
          "unit": "minutes",
          "studied": "86 patients having surgery",
          "route": "Intravenous",
          "context": "from the start of the injection to loss of consciousness, after midazolam and sufentanil",
          "source": "liangCip",
          "quote": "Time to LOC (min) 0.8 ± 0.3 0.8 ± 0.2",
          "also": [
            {
              "source": "liangCip",
              "quote": "time from the first drug administration to LOC"
            }
          ]
        },
        "iv_bolus_duration": {
          "value": "13.3 ± 6.2",
          "unit": "minutes",
          "studied": "six healthy men",
          "route": "Intravenous",
          "context": "from one dose until completely alert",
          "source": "labCyp",
          "quote": "The mean (standard deviation [SD]) time to complete alertness after dosing was 13.3 (6.2) minutes after dosing."
        },
        "infusion_awakening": {
          "value": "10.4 ± 3.9",
          "unit": "minutes",
          "studied": "86 patients having surgery",
          "context": "from stopping the infusion at the end of surgery until fully alert",
          "source": "liangCip",
          "quote": "Time to fully alertness (min) 10.4 ± 3.9 10.1 ± 4.7",
          "also": [
            {
              "source": "liangCip",
              "quote": "the period from the discontinuation of the experimental drugs to full alertness"
            }
          ]
        },
        "half_life": {
          "value": "1.81 ± 0.431",
          "unit": "hours",
          "studied": "48 healthy adults, one dose",
          "source": "labCyp",
          "quote": "the mean (SD) half-life was 1.81 (0.431) hours."
        },
        "terminal_half_life": {
          "value": "9.91",
          "unit": "hours",
          "studied": "eight healthy volunteers",
          "context": "after a 12-hour infusion",
          "source": "huInf21",
          "quote": "t 1/2 (h) 12.78 (41.7) a , n = 5 9.71 (12.3) 0.171 9.91 (17.3) 10.31 (24.2) 0.747",
          "also": [
            {
              "source": "huInf21",
              "quote": "Terminal elimination half-life"
            }
          ]
        },
        "clearance": {
          "value": "1.63 ± 0.357",
          "unit": "L/h/kg",
          "studied": "48 healthy adults, one dose",
          "source": "labCyp",
          "quote": "the mean (SD) clearance was 1.63 (0.357) L/h/kg",
          "compare": {
            "n": 27.2,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "4.19 ± 1.10",
          "unit": "L/kg",
          "studied": "48 healthy adults, one dose",
          "source": "labCyp",
          "quote": "Cipepofol has a large volume of distribution of 4.19±1.10 L/kg."
        },
        "protein_binding": {
          "value": "about 99",
          "unit": "percent bound",
          "studied": "US label",
          "source": "labCyp",
          "quote": "Cipepofol is highly protein bound (approximately 99%)",
          "compare": {
            "n": 99,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the US label, in PubChem or in the trial reports opened."
          ]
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
          "value": "Mostly by UGT1A9, which attaches a sugar acid, and by CYP2B6",
          "unit": "-",
          "studied": "US label",
          "source": "labCyp",
          "quote": "Cipepofol is extensively metabolized by UGT enzymes (predominantly UGT1A9) and CYP2B6, and to a minor extent, CYP1A2 and CYP2C19."
        },
        "elimination": {
          "value": "About 85% in urine, as metabolites and not as cipepofol",
          "unit": "-",
          "studied": "US label",
          "source": "labCyp",
          "quote": "approximately 85% of the administered cipepofol dose was excreted in urine",
          "also": [
            {
              "source": "labCyp",
              "quote": "While cipepofol is not excreted in the urine, renal excretion is the primary route of elimination for the metabolites."
            }
          ]
        },
        "target": {
          "value": "GABA-A receptor",
          "unit": "-",
          "studied": "US label",
          "source": "labCyp",
          "quote": "the positive modulation of the inhibitory function of the neurotransmitter GABA through ligand-gated GABAA receptors."
        }
      },
      "organs": {
        "heart": {
          "value": "Low blood pressure in 21%",
          "unit": "-",
          "direction": "organ",
          "studied": "723 patients in three trials",
          "source": "labCyp",
          "quote": "Hypotension 155 (21) 90 (25)"
        },
        "lungs": {
          "value": "Each breath gets smaller",
          "unit": "-",
          "direction": "organ",
          "studied": "20 adults on a ventilator",
          "source": "suBreath25",
          "quote": "there was a significant reduction in VT (390.9, [356.6–511.0] vs. 451.6 [393.5–565.9], p = 0.002)"
        },
        "brain": {
          "value": "Bispectral index falls to about 43",
          "unit": "-",
          "direction": "organ",
          "studied": "six healthy men",
          "source": "labCyp",
          "quote": "BIS nadir of 42.5 (5.5) at median time of 2.3 minutes."
        },
        "liver": {
          "value": "No important change in mild to moderate liver disease, not recommended in severe",
          "unit": "-",
          "direction": "drug",
          "studied": "US label",
          "source": "labCyp",
          "quote": "There were no clinically significant differences in pharmacokinetics or pharmacodynamics (MOAA/S and BIS) of cipepofol in patients with chronic mild to moderate HI",
          "also": [
            {
              "source": "labCyp",
              "quote": "Use of CYPSEDO in patients with severe HI is not recommended."
            }
          ]
        },
        "kidney": {
          "value": "No important change in mild to moderate kidney disease, not recommended in severe",
          "unit": "-",
          "direction": "drug",
          "studied": "US label",
          "source": "labCyp",
          "quote": "There were no clinically significant differences in the pharmacokinetics or pharmacodynamics (MOAA/SBIS) of cipepofol in adult patients with chronic mild to moderate RI",
          "also": [
            {
              "source": "labCyp",
              "quote": "Use of CYPSEDO in patients with severe RI is not recommended."
            }
          ]
        },
        "uterus": {
          "value": "More pregnancies lost in rats, no malformations in rats or rabbits",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "animals, US label",
          "source": "labCyp",
          "quote": "increased resorptions, increased pre- and post-implantation loss, decreased live fetuses",
          "also": [
            {
              "source": "labCyp",
              "quote": "cipepofol did not cause any fetal malformations in rats or rabbits."
            }
          ]
        }
      }
    },
    {
      "id": "sufentanil",
      "name": "Sufentanil",
      "class": "Opioid",
      "route": "Intravenous or epidural",
      "plain": "Sufentanil is one of the strongest painkillers used in anaesthesia, a close relative of fentanyl. It can be given into a vein or into the space around the spinal cord.",
      "fields": {
        "onset": {
          "value": "within 10",
          "unit": "minutes",
          "studied": "first stage of labor with bupivacaine and epinephrine",
          "route": "Epidural",
          "source": "dmSuf",
          "quote": "Epidural Use in Labor and Delivery",
          "also": [
            {
              "source": "dmSuf",
              "quote": "Individual doses of 10 to 15 mcg sufentanil plus bupivacaine 0.125% with epinephrine provided analgesia during the first stage of labor"
            },
            {
              "source": "dmSuf",
              "quote": "Onset was rapid (within 10 minutes)."
            }
          ]
        },
        "duration": {
          "value": "about 95",
          "unit": "minutes of pain relief",
          "studied": "first epidural dose with bupivacaine and epinephrine during labor",
          "route": "Epidural",
          "source": "dmSuf",
          "quote": "Epidural Use in Labor and Delivery",
          "also": [
            {
              "source": "dmSuf",
              "quote": "The duration of initial doses of sufentanil plus bupivacaine with epinephrine is approximately 95 minutes, and of subsequent doses, 70 minutes."
            }
          ]
        },
        "brain_equilibration": {
          "value": "6.2",
          "unit": "minutes",
          "studied": "16 patients during a rapid infusion, by electroencephalogram",
          "context": "mean half-time between blood and brain",
          "source": "scott91s",
          "quote": "Sixteen patients were given a rapid infusion of sufentanil",
          "also": [
            {
              "source": "scott91s",
              "quote": "The half-time of blood-brain equilibration (T1/2Keo) was not statistically different between sufentanil and fentanyl"
            },
            {
              "source": "scott91s",
              "quote": "(6.2 +/- 2.8 vs. 6.6 +/- 1.7 min, mean +/- SD, respectively)."
            }
          ]
        },
        "redistribution": {
          "value": "17.1",
          "unit": "minutes",
          "studied": "as given in the US label",
          "source": "dmSuf",
          "quote": "Sufentanil has a distribution time of 1.4 minutes and redistribution time of 17.1 minutes."
        },
        "terminal_half_life": {
          "value": "164 ± 22",
          "unit": "minutes",
          "studied": "nine surgical patients whose plasma levels fell in three phases",
          "context": "after a single intravenous injection with sampling up to eight hours",
          "source": "bovill84",
          "quote": "was given intravenously as a bolus injection and plasma concentrations measured at intervals up to 8 h.",
          "also": [
            {
              "source": "bovill84",
              "quote": "In 9 of the 10 patients, a tri-exponential equation optimally described the sufentanil concentration decay curve"
            },
            {
              "source": "bovill84",
              "quote": "The average terminal elimination (beta) half-life was 164 +/- 22 min."
            }
          ]
        },
        "clearance": {
          "value": "12.7 ± 0.8",
          "unit": "mL/kg/min, total plasma clearance",
          "studied": "study of ten surgical patients after one intravenous injection, with three phases of decline in nine",
          "source": "bovill84",
          "quote": "total plasma clearance 12.7 +/- 0.8 ml X kg-1 X min-1 (935 +/- 50 ml/min)",
          "also": [
            {
              "source": "bovill84",
              "quote": "9 of the 10 patients, a tri-exponential equation optimally described the sufentanil concentration decay curve"
            },
            {
              "source": "bovill84",
              "quote": "intravenously as a bolus injection and plasma concentrations measured at intervals up to 8 h"
            }
          ],
          "compare": {
            "n": 12.7,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "1.7 ± 0.2",
          "unit": "L/kg at steady state",
          "studied": "study of ten surgical patients after one intravenous injection, with three phases of decline in nine",
          "source": "bovill84",
          "quote": "The average value for Vd beta was 2.9 +/- 0.2 1/kg, Vdss 1.7 +/- 0.2 1/kg",
          "also": [
            {
              "source": "bovill84",
              "quote": "9 of the 10 patients, a tri-exponential equation optimally described the sufentanil concentration decay curve"
            },
            {
              "source": "bovill84",
              "quote": "intravenously as a bolus injection and plasma concentrations measured at intervals up to 8 h"
            }
          ],
          "compare": {
            "n": 1.7,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "93",
          "unit": "percent bound",
          "studied": "healthy men, approximate plasma figure",
          "source": "dmSuf",
          "quote": "Plasma protein binding of sufentanil, related to the alpha acid glycoprotein concentration, was approximately 93% in healthy males",
          "compare": {
            "n": 93,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "8.51",
          "unit": "-",
          "studied": "apparent value in water at 35°C",
          "source": "roy89s",
          "quote": "The pH dependence of the aqueous solubility of morphine, fentanyl, and sufentanil was investigated at 35 degrees C.",
          "also": [
            {
              "source": "roy89s",
              "quote": "Morphine, fentanyl, and sufentanil exhibited pKa' values of 8.08, 8.99, and 8.51, respectively."
            }
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "biotransformation in the liver and small intestine",
          "unit": "-",
          "studied": "adults",
          "source": "labSuf2",
          "quote": "The liver and small intestine are the major sites of biotransformation."
        },
        "elimination": {
          "value": "about 80% excreted in 24 hours, only 2% unchanged",
          "unit": "-",
          "studied": "as given in the US label",
          "source": "dmSuf",
          "quote": "Approximately 80% of the administered dose is excreted within 24 hours and only 2% of the dose is eliminated as unchanged drug."
        },
        "target": {
          "value": "mu opioid receptor, agonist",
          "unit": "-",
          "studied": "review of sufentanil in anesthesia",
          "source": "rosowSuf",
          "quote": "It is a pure mu receptor agonist and produces the typical spectrum of opioid effects."
        }
      },
      "organs": {
        "heart": {
          "value": "severe bradycardia and severe hypotension",
          "unit": "-",
          "studied": "adults, warnings",
          "source": "labSuf2",
          "quote": "Sufentanil Citrate Injection may cause severe bradycardia, severe hypotension including orthostatic",
          "direction": "organ"
        },
        "lungs": {
          "value": "respiratory depression by direct action on brain stem respiratory centres",
          "unit": "-",
          "studied": "adults",
          "source": "labSuf2",
          "quote": "Sufentanil produces respiratory depression by direct action on brain stem respiratory centers.",
          "direction": "organ"
        },
        "brain": {
          "value": "muscle rigidity, particularly of the muscles of respiration",
          "unit": "-",
          "studied": "adults, warnings",
          "source": "labSuf2",
          "quote": "may cause muscle rigidity, particularly involving the muscles of respiration.",
          "direction": "organ"
        },
        "liver": {
          "value": "the label advises caution in liver dysfunction",
          "unit": "-",
          "studied": "patients with liver dysfunction",
          "source": "labSuf2",
          "quote": "Sufentanil Citrate Injection should be administered with caution to patients with liver dysfunction because",
          "direction": "drug"
        },
        "kidney": {
          "value": "the label advises caution in kidney dysfunction",
          "unit": "-",
          "studied": "patients with kidney dysfunction",
          "source": "labSuf2",
          "quote": "Sufentanil Citrate Injection should be administered with caution to patients with kidney dysfunction",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta and may depress the newborn",
          "unit": "-",
          "studied": "obstetrics, labor and delivery",
          "source": "labSuf2",
          "quote": "Opioids cross the placenta and may produce respiratory depression and psycho-physiologic effects in neonates.",
          "also": [
            {
              "source": "labSuf2",
              "quote": "Sufentanil is not recommended for intravenous use or for use of larger epidural doses during labor and delivery"
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "alfentanil",
      "name": "Alfentanil",
      "class": "Opioid",
      "route": "Intravenous",
      "plain": "Alfentanil is a very strong, very quick painkiller given into a vein during an operation. It starts working almost at once and fades quickly.",
      "fields": {
        "onset": {
          "value": "immediate",
          "unit": "-",
          "studied": "anesthetic action, as the US label describes it",
          "route": "Intravenous",
          "source": "alf25",
          "quote": "The onset of the anesthetic action is immediate when Alfentanil HCl Injection is administered intravenously."
        },
        "iv_bolus_duration": {
          "value": "5 to 10",
          "unit": "minutes of pain relief",
          "studied": "adults without premedication, initial Rapifen bolus for spontaneous breathing",
          "route": "Intravenous",
          "source": "ukRap",
          "quote": "Spontaneous respiration 500 mcg (1 ml) 250 mcg (0.5 ml)",
          "also": [
            {
              "source": "ukRap",
              "quote": "In spontaneously breathing patients, the initial bolus dose should be given slowly over about 30 seconds"
            },
            {
              "source": "ukRap",
              "quote": "After intravenous administration in unpremedicated adult patients, 1 ml Rapifen"
            },
            {
              "source": "ukRap",
              "quote": "a peak effect in 90 seconds and to provide analgesia for 5-10 minutes."
            }
          ]
        },
        "brain_equilibration": {
          "value": "1.1",
          "unit": "minutes",
          "studied": "six patients, by electroencephalogram",
          "context": "half-time between serum and the site of action",
          "source": "scott85",
          "quote": "During EEG recording, six unpremedicated patients received a fentanyl infusion (150 micrograms/min), and six received alfentanil",
          "also": [
            {
              "source": "scott85",
              "quote": "the half-time of equilibration between serum narcotic concentrations and concentrations in the effect compartment."
            },
            {
              "source": "scott85",
              "quote": "than with alfentanil (half-time = 1.1 +/- 0.3 min)."
            }
          ]
        },
        "terminal_half_life": {
          "value": "90 to 111",
          "unit": "minutes",
          "studied": "US prescribing information, population unspecified",
          "context": "intravenous use",
          "route": "Intravenous",
          "source": "alf25",
          "quote": "Alfentanil HCl Injection is administered intravenously for the induction of analgesia and anesthesia.",
          "also": [
            {
              "source": "alf25",
              "quote": "Alfentanil has a terminal elimination half-life of 90 to 111 minutes."
            }
          ]
        },
        "context_sensitive_half_time": {
          "value": "47.3",
          "unit": "minutes",
          "studied": "volunteers",
          "context": "time for blood levels to halve after a three-hour infusion",
          "source": "kapila95",
          "quote": "Thirty volunteers received a 3-h infusion of remifentanil or alfentanil",
          "also": [
            {
              "source": "kapila95",
              "quote": "decrease in blood drug concentration was plotted, and the time for a 50% change was determined."
            },
            {
              "source": "kapila95",
              "quote": "Alfentanil's measured pharmacokinetic context-sensitive half-time was 47.3 +/- 12 min"
            }
          ]
        },
        "clearance": {
          "value": "5",
          "unit": "mL/kg/min, average plasma clearance",
          "studied": "adults",
          "source": "labAlf2",
          "quote": "Alfentanil has an apparent volume of distribution of 0.4 to 1 L/kg, with an average plasma clearance of 5 mL/kg/min.",
          "compare": {
            "n": 5,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.457",
          "unit": "L/kg at steady state",
          "studied": "five adults under general anesthesia, after a single intravenous injection. The US label gives an apparent volume of 0.4 to 1 L/kg",
          "source": "meist87a",
          "quote": "five adults during general anesthesia.",
          "also": [
            {
              "source": "meist87a",
              "quote": "All patients were given 20 micrograms/kg alfentanil as an intravenous bolus injection."
            },
            {
              "source": "meist87a",
              "quote": "Total apparent volume of distribution (Vdss) was 457 +/- 160 ml/kg in adults"
            },
            {
              "source": "alf25",
              "quote": "Alfentanil has an apparent volume of distribution of 0.4 to 1 L/kg"
            }
          ],
          "compare": {
            "n": 0.457,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "approximately 92 percent",
          "unit": "percent bound",
          "studied": "plasma, adults",
          "source": "labAlf2",
          "quote": "Plasma protein binding of alfentanil is approximately 92%.",
          "compare": {
            "n": 92,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "6.5",
          "unit": "-",
          "studied": "Table 3 of Trivedi and colleagues",
          "source": "trivediOp",
          "quote": "Morphine Pethidine Fentanyl Alfentanil Remifentanil pKa 8.0 8.5 8.4 6.5 7.1",
          "also": [
            {
              "source": "pilari17a",
              "quote": "Fentanyl Alfentanil Thiopental"
            },
            {
              "source": "pilari17a",
              "quote": "pKa 9.0, base 3 6.5, weak base 4"
            }
          ]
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
          "value": "hepatic biotransformation",
          "unit": "-",
          "studied": "adults",
          "source": "labAlf2",
          "quote": "The liver is the major site of biotransformation."
        },
        "elimination": {
          "value": "urinary excretion of metabolites; 1 percent unchanged",
          "unit": "-",
          "studied": "adults",
          "source": "labAlf2",
          "quote": "Only 1% of the dose is excreted as unchanged drug; urinary excretion is the major route of elimination of metabolites."
        },
        "target": {
          "value": "mu opioid receptor, agonist",
          "unit": "-",
          "studied": "UK product characteristics",
          "source": "ukRap",
          "quote": "Alfentanil is a synthetic opioid with µ-agonist pharmacological effects."
        }
      },
      "organs": {
        "heart": {
          "value": "can slow the heart and widen peripheral blood vessels",
          "unit": "-",
          "direction": "organ",
          "studied": "US label",
          "source": "labAlf2",
          "quote": "Alfentanil can cause bradycardia.",
          "also": [
            {
              "source": "labAlf2",
              "quote": "Alfentanil produces peripheral vasodilation which may result in orthostatic hypotension or syncope."
            }
          ],
          "note": [
            "Widening of the vessels can cause a fall in blood pressure on standing or a faint."
          ]
        },
        "lungs": {
          "value": "respiratory depression, which can progress to respiratory arrest",
          "unit": "-",
          "studied": "adults",
          "source": "labAlf2",
          "quote": "Respiratory depression, if not immediately recognized and treated, may lead to respiratory arrest and death.",
          "direction": "organ",
          "note": [
            "the label also warns it \"may cause skeletal muscle rigidity, particularly of the truncal muscles.\""
          ]
        },
        "brain": {
          "value": "CO2 retention can raise intracranial pressure",
          "unit": "-",
          "studied": "patients with head injury or raised intracranial pressure",
          "source": "labAlf2",
          "quote": "the resultant CO2 retention can further increase intracranial pressure.",
          "direction": "organ",
          "note": [
            "the label also notes \"Alfentanil causes miosis, even in total darkness.\""
          ]
        },
        "liver": {
          "value": "metabolism is hepatic, and the label advises caution in liver dysfunction",
          "unit": "-",
          "studied": "patients with liver dysfunction",
          "source": "labAlf2",
          "quote": "should be administered with caution patients with liver dysfunction because of the extensive hepatic metabolism.",
          "direction": "drug",
          "note": [
            "the missing word after \"caution\" is the label's own typography, quoted as printed"
          ]
        },
        "kidney": {
          "value": "the drug and its metabolites are renally excreted, and the label advises caution",
          "unit": "-",
          "studied": "patients with renal impairment",
          "source": "labAlf2",
          "quote": "because of the renal excretion of alfentanil HCl and its metabolites.",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta; may depress the newborn",
          "unit": "-",
          "studied": "obstetrics",
          "source": "labAlf2",
          "quote": "Opioids cross the placenta and may produce respiratory depression and psycho-physiologic effects in neonates.",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "methadone",
      "name": "Methadone",
      "class": "Opioid",
      "route": "Intravenous, also during surgery, and by mouth",
      "plain": "Methadone is a long-lasting opioid painkiller. One dose keeps working far longer than most opioids, and it can disturb the heart's electrical rhythm.",
      "fields": {
        "onset": {
          "value": "10 to 20",
          "unit": "minutes to pain relief",
          "studied": "UK product characteristics, injection",
          "route": "Intramuscular or subcutaneous",
          "source": "ukPhys",
          "quote": "The analgesic effect of methadone occurs about 10 to 20 minutes following parenteral administration.",
          "also": [
            {
              "source": "ukPhys",
              "quote": "Sterile solution for subcutaneous or intramuscular injection."
            }
          ]
        },
        "duration": {
          "value": "4 to 8",
          "unit": "hours of pain relief",
          "studied": "single-dose studies, US label for the injection",
          "source": "dmMtd",
          "quote": "The duration of analgesic action of methadone is 4 to 8 hours (based on single-dose studies)"
        },
        "terminal_half_life": {
          "value": "8 to 59",
          "unit": "hours",
          "studied": "published range, US label for the injection",
          "context": "after a single intravenous dose",
          "source": "dmMtd",
          "quote": "the terminal half-life (t ½ ) ranged between 8 to 59 hours.",
          "also": [
            {
              "source": "dmMtd",
              "quote": "After single intravenous dose administration the plasma clearance"
            }
          ]
        },
        "clearance": {
          "value": "3 to 10",
          "unit": "L/h",
          "studied": "after a single intravenous dose, US label for the injection",
          "source": "dmMtd",
          "quote": "After single intravenous dose administration the plasma clearance of methadone ranged between 3 L/h to 10 L/h"
        },
        "volume_of_distribution": {
          "value": "2 to 6",
          "unit": "L/kg at steady state",
          "studied": "US label for the injection, the tablet label gives 1 to 8",
          "source": "dmMtd",
          "quote": "the steady state volume of distribution ranges between 2 L/kg to 6 L/kg.",
          "compare": {
            "n": 4,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "85 to 90",
          "unit": "percent bound",
          "studied": "human plasma, mostly to alpha-1-acid glycoprotein",
          "source": "dmMtd",
          "quote": "methadone is predominantly bound to α 1 -acid glycoprotein (85% to 90%).",
          "compare": {
            "n": 87.5,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "8.25",
          "unit": "pKa in water at 20 °C",
          "studied": "US label for the injection, which gives 9.2 in another section",
          "source": "dmMtd",
          "quote": "Methadone hydrochloride has a melting point of 235°C, and a pKa of 8.25 in water at 20°C."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "N-demethylation to an inactive product, EDDP",
          "unit": "-",
          "studied": "mainly by the liver enzymes CYP3A4, CYP2B6, CYP2C19, CYP2C9 and CYP2D6, US label for the injection",
          "source": "dmMtd",
          "quote": "Methadone is primarily metabolized by N-demethylation to an inactive metabolite,",
          "also": [
            {
              "source": "dmMtd",
              "quote": "Cytochrome P450 enzymes, primarily CYP3A4, CYP2B6, CYP2C19, CYP2C9 and CYP2D6, are responsible for conversion of methadone to EDDP"
            }
          ]
        },
        "elimination": {
          "value": "broken down first, then leaves in urine and feces",
          "unit": "-",
          "studied": "US label for the injection",
          "source": "dmMtd",
          "quote": "Elimination of methadone is mediated by extensive biotransformation, followed by renal and fecal excretion."
        },
        "target": {
          "value": "mu opioid receptor, as an agonist",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "dmMtd",
          "quote": "Methadone hydrochloride is a mu-agonist;"
        }
      },
      "organs": {
        "heart": {
          "value": "long QT interval and torsade de pointes reported",
          "unit": "-",
          "direction": "organ",
          "studied": "patients treated with methadone, more often at higher doses",
          "source": "dmMtd",
          "quote": "Cases of QT interval prolongation and serious arrhythmia (torsades de pointes) have been observed during treatment with methadone.",
          "also": [
            {
              "source": "dmMtd",
              "quote": "These cases appear to be more commonly associated with, but not limited to, higher dose treatment"
            }
          ]
        },
        "lungs": {
          "value": "weaker breathing through a direct action on the brain stem",
          "unit": "-",
          "direction": "organ",
          "studied": "US label for the injection",
          "source": "dmMtd",
          "quote": "Methadone produces respiratory depression by direct action on brain stem respiratory centers."
        },
        "brain": {
          "value": "lightheadedness, dizziness and sleepiness",
          "unit": "-",
          "direction": "organ",
          "studied": "most frequent side effects in the US label for the injection",
          "source": "dmMtd",
          "quote": "The most frequently observed adverse reactions include lightheadedness, dizziness, sedation, nausea, vomiting, and sweating."
        },
        "liver": {
          "value": "may build up with repeated doses",
          "unit": "-",
          "direction": "drug",
          "studied": "people with an impaired liver",
          "source": "dmMtd",
          "quote": "patients with liver impairment may be at risk of accumulating methadone after multiple dosing."
        },
        "kidney": {
          "value": "drug and products leave in urine to a varying degree",
          "unit": "-",
          "direction": "drug",
          "studied": "people with impaired kidneys, not widely studied",
          "source": "dmMtd",
          "quote": "Unchanged methadone and its metabolites are excreted in urine to a variable degree.",
          "also": [
            {
              "source": "dmMtd",
              "quote": "Methadone pharmacokinetics have not been extensively evaluated in patients with renal insufficiency."
            }
          ]
        },
        "uterus": {
          "value": "reaches the amniotic fluid and the blood of the umbilical cord",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnant women",
          "source": "dmMtd",
          "quote": "Methadone is secreted in saliva, breast milk, amniotic fluid and umbilical cord plasma."
        }
      }
    },
    {
      "id": "hydromorphone",
      "name": "Hydromorphone",
      "class": "Opioid",
      "route": "Intravenous, intramuscular or under the skin",
      "plain": "Hydromorphone is a strong painkiller related to morphine but several times more potent, so a much smaller amount does the same job.",
      "fields": {
        "iv_bolus_onset": {
          "value": "within 5",
          "unit": "minutes to pain relief",
          "studied": "ten healthy men, electrical stimulation of a tooth",
          "route": "Intravenous",
          "source": "coda97",
          "quote": "Hydromorphone analgesia after intravenous bolus administration.",
          "also": [
            {
              "source": "coda97",
              "quote": "Ten healthy male volunteers"
            },
            {
              "source": "coda97",
              "quote": "During each session subjects underwent repeated electrical tooth pulp stimulation at intensities sufficient to elicit a rating of 'strong pain' before drug administration."
            },
            {
              "source": "coda97",
              "quote": "the onset of analgesia was rapid, within 5 min,"
            }
          ]
        },
        "duration": {
          "value": "3 to 4",
          "unit": "hours of action",
          "studied": "UK product characteristics for Palladone injection",
          "route": "Intravenous or subcutaneous",
          "source": "ukPall",
          "quote": "The duration of action is 3-4 hours after intravenous or subcutaneous injection."
        },
        "terminal_half_life": {
          "value": "about 2.3",
          "unit": "hours",
          "studied": "US label for Dilaudid injection",
          "context": "after an intravenous dose",
          "source": "dmDilaudid",
          "quote": "The terminal elimination half-life of hydromorphone after an intravenous dose is about 2.3 hours."
        },
        "clearance": {
          "value": "about 1.96",
          "unit": "L/min",
          "studied": "systemic clearance on the US label",
          "source": "dmDilaudid",
          "quote": "Elimination The systemic clearance is approximately 1.96 (20%) liters/minute."
        },
        "volume_of_distribution": {
          "value": "302.9",
          "unit": "L at steady state",
          "studied": "mean after an intravenous bolus",
          "source": "dmDilaudid",
          "quote": "After an intravenous bolus dose, the steady state of volume of distribution [mean (%CV)] is 302.9 (32%) liters."
        },
        "protein_binding": {
          "value": "8 to 19 percent",
          "unit": "percent bound",
          "studied": "therapeutic plasma levels",
          "source": "labHyd2",
          "quote": "At therapeutic plasma levels, hydromorphone is approximately 8-19% bound to plasma proteins.",
          "compare": {
            "n": 13.5,
            "unit": "percent bound",
            "converted": true,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "no pKa on the 2025 or the 2011 Dilaudid injection label"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous and injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "not an inhaled agent, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "hepatic glucuronidation",
          "unit": "-",
          "studied": "adults",
          "source": "labHyd2",
          "quote": "Hydromorphone is extensively metabolized via glucuronidation in the liver,",
          "note": [
            "the same label adds \"with greater than 95% of the dose metabolized to hydromorphone-3-glucuronide\""
          ]
        },
        "elimination": {
          "value": "mostly as metabolites; only a small amount unchanged in urine",
          "unit": "-",
          "studied": "adults",
          "source": "labHyd2",
          "quote": "Only a small amount of the hydromorphone dose is excreted unchanged in the urine."
        },
        "target": {
          "value": "mu-opioid receptor, full agonist",
          "unit": "-",
          "studied": "mechanism statement on the label",
          "source": "labHyd2",
          "quote": "Hydromorphone is a full opioid agonist and is relatively selective for the mu-opioid receptor,"
        }
      },
      "organs": {
        "heart": {
          "value": "peripheral vasodilation, orthostatic hypotension or syncope",
          "unit": "-",
          "studied": "adults",
          "source": "labHyd2",
          "quote": "Hydromorphone produces peripheral vasodilation which may result in orthostatic hypotension or syncope,",
          "direction": "organ",
          "note": [
            "tachycardia, bradycardia and palpitations are listed under cardiac disorders"
          ]
        },
        "lungs": {
          "value": "respiratory depression by direct effect on the brain stem",
          "unit": "-",
          "studied": "adults",
          "source": "labHyd2",
          "quote": "Hydromorphone produces respiratory depression by direct effect on brain stem respiratory centers.",
          "direction": "organ"
        },
        "brain": {
          "value": "sedation",
          "unit": "-",
          "studied": "patients susceptible to the intracranial effects of CO2 retention, such as those with raised intracranial pressure or brain tumours",
          "source": "labHyd2",
          "quote": "Monitor such patients for signs of sedation and respiratory depression",
          "direction": "organ"
        },
        "liver": {
          "value": "mean exposure four times as high",
          "unit": "-",
          "direction": "drug",
          "studied": "moderate liver impairment, Child-Pugh B, after one dose of immediate-release tablets per os",
          "source": "dmDilaudid",
          "quote": "After oral administration of hydromorphone at a single 4 mg dose (2 mg hydromorphone immediate-release tablets), mean",
          "also": [
            {
              "source": "dmDilaudid",
              "quote": "mean exposure to hydromorphone (C max and AUC∞) is increased 4-fold in patients with moderate (Child-Pugh Group B)"
            },
            {
              "source": "dmDilaudid",
              "quote": "(Child-Pugh Group B) hepatic impairment compared with subjects with normal hepatic function."
            }
          ]
        },
        "kidney": {
          "value": "mean exposure twice as high in moderate and four times as high in severe impairment",
          "unit": "-",
          "direction": "drug",
          "studied": "after one dose of immediate-release tablets per os, creatinine clearance 40 to 60 and below 30 mL/min respectively",
          "source": "dmDilaudid",
          "quote": "The pharmacokinetics of hydromorphone following an oral administration of hydromorphone at a single 4 mg dose (2 mg hydromorphone immediate-release tablets)",
          "also": [
            {
              "source": "dmDilaudid",
              "quote": "Mean exposure to hydromorphone (C max and AUC0-∞) is increased by 2-fold in patients with moderate (CLcr = 40 - 60 mL/min) renal impairment"
            },
            {
              "source": "dmDilaudid",
              "quote": "and increased by 4-fold in patients with severe (CLcr< 30 mL/min) renal impairment compared with normal subjects (CLcr> 80 mL/min)."
            }
          ]
        },
        "uterus": {
          "value": "crosses the placenta; may depress the newborn",
          "unit": "-",
          "studied": "obstetrics",
          "source": "labHyd2",
          "quote": "Opioids cross the placenta and may produce respiratory depression and psycho-physiologic effects in neonates.",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "methohexital",
      "name": "Methohexital",
      "class": "Induction agent",
      "route": "Intravenous in adults, and rectal or intramuscular in children",
      "plain": "Methohexital is a barbiturate that sends a patient to sleep within seconds and wears off quickly. It is still used for short procedures and for electroconvulsive therapy.",
      "fields": {
        "onset": {
          "value": "within 30 seconds",
          "unit": "brain uptake after intravenous injection",
          "studied": "adults, label Description of its action",
          "source": "labBre",
          "quote": "rapid uptake by the brain (within 30 seconds)",
          "note": [
            "for the intramuscular route the same label says \"Following intramuscular administration to pediatric patients, the onset of sleep occurs in 2 to 10 minutes.\""
          ]
        },
        "iv_bolus_duration": {
          "value": "5 to 7",
          "unit": "minutes",
          "studied": "adults, label statement for the induction dose",
          "context": "of anesthesia",
          "source": "dmBrev",
          "quote": "The induction dose usually provides anesthesia for 5 to 7 minutes."
        },
        "redistribution": {
          "value": "Spread to other tissues sets how long a single dose works",
          "unit": "-",
          "studied": "label statement for single doses",
          "source": "dmBrev",
          "quote": "With single doses, the rate of redistribution determines duration of pharmacologic effect."
        },
        "half_life": {
          "value": "3.22 hours",
          "unit": "elimination half-life",
          "studied": "young ASA 1 patients, after a one-hour constant-rate intravenous infusion",
          "source": "bally92",
          "quote": "Elimination half-life in group M was 3.22 +/- 1.96 h, and total plasma clearance 8.54 +/- 2.8 ml.kg-1.min-1.",
          "compare": {
            "n": 3.22,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "terminal_half_life": {
          "value": "70 to 125",
          "unit": "minutes",
          "studied": "healthy volunteers",
          "context": "after one intravenous infusion",
          "source": "breimer76",
          "quote": "The terminal elimination half-life of the drug is relatively short (70-125 min)"
        },
        "clearance": {
          "value": "8.54",
          "unit": "mL/kg/min, total plasma clearance",
          "studied": "young ASA 1 patients, after a one-hour constant-rate intravenous infusion",
          "source": "bally92",
          "quote": "Elimination half-life in group M was 3.22 +/- 1.96 h, and total plasma clearance 8.54 +/- 2.8 ml.kg-1.min-1.",
          "compare": {
            "n": 8.54,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "2.1",
          "unit": "L/kg at steady state",
          "studied": "healthy children having minor surgery, after intravenous injection",
          "source": "bjorkman87",
          "quote": "the volume of distribution at steady state was 2.1 +/- 0.24 litre kg-1",
          "also": [
            {
              "source": "bjorkman87",
              "quote": "15 healthy children undergoing minor surgery under inhalation anaesthesia."
            }
          ]
        },
        "protein_binding": {
          "value": "80 to 84.5 percent",
          "unit": "percent bound",
          "studied": "serum from six subjects, equilibrium dialysis, therapeutic range",
          "source": "girard96",
          "quote": "In serum, it ranges from 80 to 84.5%, according to subjects (n = 6).",
          "compare": {
            "n": 82.25,
            "unit": "percent bound",
            "converted": true,
            "comparable": "yes"
          },
          "disagree": [
            {
              "source": "bjork88",
              "quote": "The unbound fraction rose from 27.1 +/- 5.1% to 42.8 +/- 9.2% at five minutes after the start of CPB",
              "note": "cardiac surgical patients: about 73 percent bound before bypass and about 57 percent on bypass, lower than the in-vitro serum figure"
            }
          ]
        },
        "pka": {
          "value": "7.82",
          "unit": "pKa, predicted",
          "studied": "calculated value quoted in a review",
          "source": "chirality",
          "quote": "a pKa (predicted) of 7.82 ± 0.10"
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
          "value": "hepatic demethylation and oxidation",
          "unit": "-",
          "studied": "adults",
          "source": "labBre",
          "quote": "Metabolism occurs in the liver through demethylation and oxidation."
        },
        "elimination": {
          "value": "renal, by glomerular filtration",
          "unit": "-",
          "studied": "adults",
          "source": "labBre",
          "quote": "Excretion occurs via the kidneys through glomerular filtration."
        },
        "target": {
          "value": "GABA-A receptor, at the chloride channel",
          "unit": "-",
          "studied": "mechanism, as described in a review",
          "source": "chirality",
          "quote": "Methohexital binds to the chloride ionophore site of the γ-aminobutyric acid (GABA A )–chloride ionophore receptor complex, thereby enhancing the inhibitory effects"
        }
      },
      "organs": {
        "heart": {
          "value": "temporary hypotension and tachycardia",
          "unit": "-",
          "studied": "adults, after induction",
          "source": "labBre",
          "quote": "Following induction, temporary hypotension and tachycardia may occur.",
          "direction": "organ"
        },
        "lungs": {
          "value": "spasm of the larynx is common during induction",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement on the label, for all barbiturates",
          "source": "dmBrev",
          "quote": "Laryngospasm is common during induction with all barbiturates",
          "note": [
            "The label also reports apnea after every route of administration."
          ]
        },
        "brain": {
          "value": "may elicit seizures in people with a seizure history",
          "unit": "-",
          "studied": "subjects with previous convulsive activity",
          "source": "labBre",
          "quote": "Seizures may be elicited in subjects with a previous history of convulsive activity, especially partial seizure disorders.",
          "direction": "organ"
        },
        "liver": {
          "value": "severe hepatic dysfunction is a reason to pick another induction agent",
          "unit": "-",
          "studied": "patients with severe hepatic dysfunction",
          "source": "labBre",
          "quote": "severe hepatic dysfunction, severe cardiovascular instability, or a shock-like condition may be reason",
          "direction": "drug"
        },
        "kidney": {
          "value": "impaired renal function is among the states the label names for caution, with no figures",
          "unit": "-",
          "studied": "patients with impaired organ function",
          "source": "labBre",
          "quote": "impaired function of respiratory, circulatory, renal, hepatic, or endocrine systems",
          "direction": "drug"
        },
        "uterus": {
          "value": "readily and rapidly crosses the placenta",
          "unit": "-",
          "studied": "obstetrics",
          "source": "labBre",
          "quote": "it readily and rapidly traverses the placenta",
          "direction": "pregnancy",
          "note": [
            "the label also states \"There are no adequate and well-controlled studies in pregnant women.\""
          ]
        }
      }
    },
    {
      "id": "droperidol",
      "name": "Droperidol",
      "class": "Antiemetic",
      "route": "Intravenous or intramuscular",
      "plain": "Droperidol calms people and stops sickness after an operation. It carries a warning about upsetting the heart's electrical rhythm, which is why it fell out of routine use.",
      "fields": {
        "onset": {
          "value": "three to ten minutes",
          "unit": "after a single intramuscular or intravenous dose",
          "studied": "adults",
          "source": "labInap",
          "quote": "The onset of action of single intramuscular and intravenous doses is from three to ten minutes following administration"
        },
        "duration": {
          "value": "two to four hours",
          "unit": "of tranquilizing and sedative effect",
          "studied": "adults",
          "source": "labInap",
          "quote": "The duration of the tranquilizing and sedative effects generally is two to four hours",
          "note": [
            "the same label adds that \"alteration of alertness may persist for as long as twelve hours\""
          ]
        },
        "terminal_half_life": {
          "value": "103.8",
          "unit": "minutes",
          "studied": "ten anesthetized patients",
          "route": "Intravenous",
          "context": "after one intravenous dose",
          "source": "fischler86",
          "quote": "The mean elimination half-life, t 1/2 beta was 103.8 +/- 20.2 min.",
          "also": [
            {
              "source": "fischler86",
              "quote": "in ten anesthetized patients receiving an intravenous bolus dose"
            }
          ]
        },
        "clearance": {
          "value": "14.1",
          "unit": "mL/min/kg, total body clearance",
          "studied": "ten patients under anesthesia",
          "source": "fischler86",
          "quote": "The mean (+/- SD) total body clearance was 14.1 +/- 4.4 ml X min-1 X kg-1",
          "compare": {
            "n": 14.1,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          },
          "also": [
            {
              "source": "fischler86",
              "quote": "A pharmacokinetic study of droperidol was performed in ten anesthetized patients"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "103",
          "unit": "L at steady state",
          "studied": "42 surgical patients",
          "source": "lehmann88",
          "quote": "the overall mean elimination half-life was 127 min, Vdss 103 litre and the plasma clearance 732 ml min-1."
        },
        "protein_binding": {
          "value": "85 to 90",
          "unit": "percent bound",
          "studied": "the Irish label does not say in whom",
          "source": "ieDrop",
          "quote": "Plasma protein binding amounts to 85–90%."
        },
        "pka": {
          "value": "7.46",
          "unit": "pKa",
          "studied": "label Description, printed beside the partition coefficient",
          "source": "labInap",
          "quote": "partition coefficient in n-octanol: water: 3.46, pKa: 7.46",
          "compare": {
            "n": 7.46,
            "unit": "pKa",
            "converted": false,
            "comparable": "yes"
          }
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "in the liver, mainly by CYP1A2 and CYP3A4 and less by CYP2C19, to products without neuroleptic activity",
          "unit": "-",
          "studied": "people, group not named",
          "source": "ieDrop",
          "quote": "by cytochrome P450 isoenzymes 1A2 and 3A4, and to a lesser extent by 2C19. The metabolites are devoid of neuroleptic activity."
        },
        "elimination": {
          "value": "75% through the kidneys and 11% in the feces. Unchanged drug in urine accounts for 1% of the original amount",
          "unit": "-",
          "studied": "people, group not named",
          "source": "ieDrop",
          "quote": "75% is excreted via the kidneys. Only 1% of the active substance is excreted unchanged with urine, and 11% with faeces."
        },
        "target": {
          "value": "dopamine receptors, blocked, and weakly alpha-1 receptors",
          "unit": "-",
          "studied": "Irish label, pharmacology",
          "source": "ieDrop",
          "quote": "Its pharmacologic profile is characterised mainly by dopamine-blocking and weak α1-adrenolytic effects."
        }
      },
      "organs": {
        "heart": {
          "value": "dose-dependent QT prolongation within 10 minutes. Separate reports describe torsade de pointes",
          "unit": "-",
          "studied": "QT interval measured in 40 patients without known heart disease",
          "source": "labInap",
          "quote": "A dose-dependent prolongation of the QT interval was observed within 10 minutes of droperidol administration",
          "direction": "organ",
          "note": [
            "the boxed warning reports \"Cases of QT prolongation and serious arrhythmias (e.g. torsade de pointes, ventricular arrythmias,\""
          ],
          "also": [
            {
              "source": "labInap",
              "quote": "a study of 40 patients without known cardiac disease"
            },
            {
              "source": "labInap",
              "quote": "Cases of QT prolongation and/or torsade de pointes have been reported in patients receiving INAPSINE"
            }
          ]
        },
        "lungs": {
          "value": "response to carbon dioxide unchanged on average, but halved in one of eight",
          "unit": "-",
          "direction": "organ",
          "studied": "eight healthy volunteers",
          "source": "proko83",
          "quote": "individual variations in response were present, one subject showing significant (approximately 50%) depression of respiratory drive.",
          "also": [
            {
              "source": "proko83",
              "quote": "There were no significant differences in the mean slopes"
            }
          ]
        },
        "brain": {
          "value": "marked tranquilization and sedation",
          "unit": "-",
          "studied": "adults",
          "source": "labInap",
          "quote": "INAPSINE (droperidol) produces marked tranquilization and sedation.",
          "direction": "organ",
          "note": [
            "the label also says \"Care should be taken to search for extrapyramidal signs and symptoms (dystonia, akathisia, oculogyric crisis)\""
          ]
        },
        "liver": {
          "value": "the label advises caution in liver dysfunction",
          "unit": "-",
          "studied": "patients with liver dysfunction",
          "source": "labInap",
          "quote": "INAPSINE should be administered with caution to patients with liver and kidney dysfunction",
          "direction": "drug"
        },
        "kidney": {
          "value": "the label advises caution in kidney dysfunction",
          "unit": "-",
          "studied": "patients with kidney dysfunction",
          "source": "labInap",
          "quote": "INAPSINE should be administered with caution to patients with liver and kidney dysfunction",
          "direction": "drug"
        },
        "uterus": {
          "value": "not shown to be teratogenic in animals; placental transfer not stated",
          "unit": "-",
          "studied": "pregnancy",
          "source": "labInap",
          "quote": "INAPSINE has not been shown to be teratogenic in animals.",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "chlorpromazine",
      "name": "Chlorpromazine",
      "class": "Other",
      "route": "Intramuscular or intravenous in surgery",
      "plain": "Chlorpromazine was the first antipsychotic drug. In the operating room it has been used to calm patients, stop sickness and open up the circulation.",
      "fields": {
        "onset": {
          "value": "30 to 60 minutes",
          "unit": "-",
          "studied": "tablets per os, value collected by PubChem",
          "route": "Per os",
          "source": "hsdbCpzAbs",
          "quote": "the onset of pharmacologic action occurs within 30-60 minutes; the duration of action is 4-6 hours."
        },
        "duration": {
          "value": "up to 12 hours",
          "unit": "of activity after intramuscular injection",
          "studied": "children 6 months to 12 years, US label for vomiting",
          "route": "Intramuscular",
          "source": "dmCpz",
          "quote": "The duration of activity following intramuscular administration may last up to 12 hours."
        },
        "half_life": {
          "value": "11.05 hours",
          "unit": "half-life after an intravenous bolus",
          "studied": "eleven healthy young men",
          "route": "Intravenous",
          "source": "yeung93",
          "quote": "There was wide between-subject variability in half life (11.05 h)",
          "compare": {
            "n": 11.05,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "76.6",
          "unit": "L/h, systemic clearance",
          "studied": "eleven healthy young men",
          "route": "Intravenous",
          "source": "yeung93",
          "quote": "whereas systemic clearance was somewhat less variable (76.6 l.h-1).",
          "compare": {
            "n": 18.2,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "642",
          "unit": "L at steady state",
          "studied": "eleven healthy young men",
          "route": "Intravenous",
          "source": "yeung93",
          "quote": "volume of distribution at steady state (642 l)"
        },
        "protein_binding": {
          "value": "90 to 99 percent",
          "unit": "percent bound",
          "studied": "people studied not named",
          "source": "nzCpz",
          "quote": "It is highly protein-bound (90 - 99%)."
        },
        "pka": {
          "value": "9.3",
          "unit": "-",
          "studied": "at 25 °C, value collected by PubChem",
          "source": "hsdbCpzPka",
          "quote": "9.3 (at 25 °C)"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "mostly in the liver, with heavy breakdown of a dose per os before it reaches the blood",
          "unit": "-",
          "studied": "people studied not named",
          "source": "nzCpz",
          "quote": "Major metabolic pathways are hepatic and include demethylation, N-oxidation, sulphoxidation, deamination and conjugation.",
          "also": [
            {
              "source": "nzCpz",
              "quote": "There is extensive first pass metabolism after oral administration"
            }
          ]
        },
        "elimination": {
          "value": "43 to 65% of the daily dose in urine in 24 hours, less than 1% as unchanged drug",
          "unit": "-",
          "studied": "people studied not named",
          "source": "nzCpz",
          "quote": "Average urinary excretion in 24 hours ranges from 43 - 65% of the daily dose.",
          "also": [
            {
              "source": "nzCpz",
              "quote": "Chlorpromazine is almost completely metabolised with less than 1% excreted in the urine as unchanged drug."
            }
          ]
        },
        "target": {
          "value": "dopamine receptors in the brain, and alpha receptors for adrenaline too",
          "unit": "-",
          "studied": "mechanism in the New Zealand data sheet",
          "source": "nzCpz",
          "quote": "phenothiazines may block post synaptic dopamine receptors in the striatum.",
          "also": [
            {
              "source": "nzCpz",
              "quote": "Chlorpromazine can produce alpha-adrenergic blockade which may produce hypotension."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure may fall on standing and the pulse may speed up",
          "unit": "-",
          "direction": "organ",
          "studied": "patients after a first injection, US label",
          "source": "dmCpz",
          "quote": "Postural hypotension, simple tachycardia, momentary fainting and dizziness may occur after the first injection"
        },
        "lungs": {
          "value": "cough reflex can be suppressed",
          "unit": "-",
          "direction": "organ",
          "studied": "patients given chlorpromazine, US label",
          "source": "dmCpz",
          "quote": "Because chlorpromazine can suppress the cough reflex, aspiration of vomitus is possible."
        },
        "brain": {
          "value": "drowsiness, movement disorders and a lower threshold for seizures",
          "unit": "-",
          "direction": "organ",
          "studied": "patients given chlorpromazine, US label",
          "source": "dmCpz",
          "quote": "Chlorpromazine may lower the convulsive threshold",
          "also": [
            {
              "source": "dmCpz",
              "quote": "Neuromuscular reactions include dystonia, motor restlessness, pseudo-parkinsonism and tardive dyskinesia"
            },
            {
              "source": "dmCpz",
              "quote": "Drowsiness , usually mild to moderate, may occur"
            }
          ]
        },
        "liver": {
          "value": "jaundice in a few, mostly in the second to fourth week",
          "unit": "-",
          "direction": "organ",
          "studied": "patients given chlorpromazine, US label",
          "source": "dmCpz",
          "quote": "Most cases occur between the second and fourth weeks of therapy.",
          "also": [
            {
              "source": "dmCpz",
              "quote": "Overall incidence has been low, regardless of indication or dosage."
            }
          ]
        },
        "kidney": {
          "value": "may build up in severe kidney failure",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with severe kidney failure, UK product characteristics",
          "source": "ukCpz",
          "quote": "patients with severe liver and/or renal failure because of the risk of accumulation."
        },
        "uterus": {
          "value": "crosses the placenta readily",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "UK product characteristics",
          "source": "ukCpz",
          "quote": "It readily diffuses across the placenta."
        }
      }
    },
    {
      "id": "ondansetron",
      "name": "Ondansetron",
      "class": "Antiemetic",
      "route": "Intravenous or intramuscular around surgery",
      "plain": "Ondansetron is the usual drug for sickness after an operation or during chemotherapy. It blocks the signal that sets off vomiting.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No time to the start of the effect was found in the US label, the UK product characteristics or the trials opened."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No duration of the effect was found in the US label or the UK product characteristics. Trials counted vomiting over the first 24 hours."
          ]
        },
        "half_life": {
          "value": "3.5 hours",
          "unit": "mean elimination half-life",
          "studied": "eleven healthy adults aged 19 to 40",
          "route": "Intravenous",
          "source": "labZof2",
          "quote": "19-40 11 102 3.5 0.381",
          "compare": {
            "n": 3.5,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "0.381",
          "unit": "L/h/kg, plasma clearance",
          "studied": "eleven healthy adults aged 19 to 40",
          "route": "Intravenous",
          "source": "labZof2",
          "quote": "19-40 11 102 3.5 0.381",
          "compare": {
            "n": 6.35,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "1.81",
          "unit": "L/kg at steady state",
          "studied": "young healthy volunteers",
          "route": "Intravenous",
          "source": "pritchard92",
          "quote": "Volume of distribution at steady state was unaffected by age (young, 1.81 L/kg; elderly, 1.94 L/kg; aged, 1.71 L/kg)",
          "compare": {
            "n": 1.81,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "70 to 76 percent",
          "unit": "percent bound",
          "studied": "human plasma in the laboratory",
          "source": "labZof2",
          "quote": "Plasma protein binding of ondansetron as measured in vitro was 70% to 76%",
          "compare": {
            "n": 73,
            "unit": "percent bound",
            "converted": true,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "about 7.4",
          "unit": "pKa",
          "studied": "value cited in a laboratory paper on ondansetron",
          "source": "ondFilm",
          "quote": "It has a molecular weight of 293 Da, a logP value of 2.07 and its pKa is about 7.4"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "in the liver by CYP3A4, CYP1A2 and CYP2D6, mainly by adding a hydroxyl group and then glucuronide or sulfate",
          "unit": "-",
          "studied": "people studied not named",
          "source": "dmOnd",
          "quote": "The primary metabolic pathway is hydroxylation on the indole ring followed by subsequent glucuronide or sulfate conjugation.",
          "also": [
            {
              "source": "dmOnd",
              "quote": "ondansetron is a substrate for multiple human hepatic cytochrome P-450 enzymes, including CYP1A2, CYP2D6, and CYP3A4."
            }
          ]
        },
        "elimination": {
          "value": "mostly as breakdown products, with about 5% of a dose unchanged in the urine",
          "unit": "-",
          "studied": "people studied not named, radioactive dose",
          "source": "dmOnd",
          "quote": "Ondansetron is extensively metabolized in humans, with approximately 5% of a radiolabeled dose recovered as the parent compound from the urine."
        },
        "target": {
          "value": "5-HT3 receptor for serotonin, blocked",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "labZof2",
          "quote": "Ondansetron is a selective 5-HT3 receptor antagonist."
        }
      },
      "organs": {
        "heart": {
          "value": "QT interval lengthens, more with a larger dose",
          "unit": "-",
          "direction": "organ",
          "studied": "58 healthy people, single intravenous doses",
          "source": "dmOnd",
          "quote": "Ondansetron prolongs the QT interval in a dose-dependent manner",
          "also": [
            {
              "source": "dmOnd",
              "quote": "QTc interval prolongation was studied in a double-blind, single intravenous dose, placebo- and positive-controlled, crossover trial in 58 healthy subjects."
            }
          ]
        },
        "lungs": {
          "value": "does not deepen the weak breathing caused by alfentanil",
          "unit": "-",
          "direction": "organ",
          "studied": "people given alfentanil, US label",
          "source": "dmOnd",
          "quote": "Ondansetron does not alter the respiratory depressant effects produced by alfentanil"
        },
        "brain": {
          "value": "no sedation, though seizures are uncommon and dizziness is rare",
          "unit": "-",
          "direction": "organ",
          "studied": "psychomotor tests and reports in the UK product characteristics",
          "source": "ukOnd",
          "quote": "In psychomotor testing ondansetron does not impair performance nor cause sedation.",
          "also": [
            {
              "source": "ukOnd",
              "quote": "Rare: Dizziness during rapid intravenous administration."
            },
            {
              "source": "ukOnd",
              "quote": "Uncommon: There have been reports suggestive of involuntary movement disorders"
            },
            {
              "source": "ukOnd",
              "quote": "seizures (e.g. epileptic spasms) have been observed although no known pharmacological mechanism can account for ondansetron causing these effects"
            }
          ]
        },
        "liver": {
          "value": "clearance 2 to 3 times lower",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with severe liver disease, Child-Pugh score of 10 or more",
          "source": "dmOnd",
          "quote": "In patients with severe hepatic impairment (Child-Pugh score of 10 or greater), clearance is reduced 2-fold to 3-fold"
        },
        "kidney": {
          "value": "mean plasma clearance about 41% lower",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with severe kidney disease",
          "source": "dmOnd",
          "quote": "ondansetron mean plasma clearance was reduced by about 41% in patients with severe renal impairment (creatinine clearance < 30 mL/min)."
        },
        "uterus": {
          "value": "no raised risk of miscarriage identified",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnant women, reports after approval",
          "source": "dmOnd",
          "quote": "Available postmarketing data have not identified a drug-associated risk of miscarriage or adverse maternal outcomes."
        }
      }
    },
    {
      "id": "lipid-emulsion",
      "name": "Lipid emulsion",
      "class": "Other",
      "route": "Intravenous",
      "plain": "A white fat emulsion made for intravenous feeding, which anesthesiologists also give quickly to rescue someone poisoned by a local anesthetic.",
      "fields": {
        "onset": {
          "value": "within 5 minutes to a clear mind",
          "unit": "-",
          "studied": "one adult poisoned by epidural lidocaine",
          "route": "Intravenous",
          "source": "soliman24",
          "quote": "The patient's mental status improved to baseline within 5 minutes of lipid emulsion administration",
          "note": [
            "This is one case report and not a measurement in a group."
          ]
        },
        "duration": {
          "value": "does not apply",
          "note": [
            "In a rescue the infusion goes on until the patient has recovered, and as food the emulsion has no effect with a set end."
          ]
        },
        "half_life": {
          "value": "about 15",
          "unit": "minutes",
          "studied": "the raised blood fat after a rescue infusion, general statement in a review",
          "source": "lipid",
          "quote": "Given the short (∼15 min) half life of the resulting hypertriglyceridemia",
          "note": [
            "This is the half-life of the triglycerides in the blood and not of a drug."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "The US label describes how the fat is broken down and gives no figure. A paper of 1965 on a single injection in humans is on PubMed without an abstract."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "The drops of fat are broken down in the blood and do not spread through the body as one drug."
          ]
        },
        "protein_binding": {
          "value": "does not apply",
          "note": [
            "The product is an emulsion of fat drops and not a single molecule that binds to plasma protein."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "A mixture of fats, phospholipids and glycerin has no single pKa."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "It is given intravenously and is not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "It is given intravenously and is not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "split into fatty acids by the enzyme lipoprotein lipase",
          "unit": "-",
          "studied": "general statement in the US label",
          "source": "dmLip",
          "quote": "triglycerides which are hydrolyzed by lipoprotein lipase to release free fatty acids."
        },
        "elimination": {
          "value": "the fatty acids are burned for energy, mostly by beta oxidation",
          "unit": "-",
          "studied": "general statement in the US label",
          "source": "dmLip",
          "quote": "The most common mechanism of action for energy production derived from fatty acid metabolism is beta oxidation."
        },
        "target": {
          "value": "no receptor, the fat takes up the drug and carries it to other organs",
          "unit": "-",
          "studied": "the rescue use, as described in a review",
          "source": "fettMech18",
          "quote": "The intravascular lipid compartment scavenges drug from organs susceptible to toxicity and accelerates redistribution to organs where drug (eg, bupivacaine) is stored",
          "note": [
            "Direct effects on the heart and blood vessels are thought to add to it."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "output 10 percentage points higher after 2 hours beside metoprolol than with metoprolol alone",
          "unit": "-",
          "direction": "organ",
          "studied": "ten healthy volunteers",
          "source": "petersen19",
          "quote": "average relative cardiac output was higher (difference, 10 percentage points; 95% CI, 5-15 percentage points; P < 0.001).",
          "also": [
            {
              "source": "petersen19",
              "quote": "On metoprolol + ILE days (compared with metoprolol + placebo) after 120 minutes"
            }
          ],
          "note": [
            "The effect came on slowly, and the authors doubt that it matters in the first phase of a poisoning."
          ]
        },
        "lungs": {
          "value": "acute respiratory distress reported after rapid infusion",
          "unit": "-",
          "direction": "organ",
          "studied": "newborns and infants",
          "source": "dmLip",
          "quote": "acute respiratory distress, metabolic acidosis, and death have been reported in neonates and infants after rapid infusion of intravenous lipid emulsions."
        },
        "brain": {
          "value": "coma, as part of fat overload syndrome",
          "unit": "-",
          "direction": "organ",
          "studied": "patients on intravenous fat",
          "source": "dmLip",
          "quote": "central nervous system manifestations such as coma"
        },
        "liver": {
          "value": "blocked bile flow or fatty liver with long feeding",
          "unit": "-",
          "direction": "organ",
          "studied": "patients on intravenous feeding",
          "source": "dmLip",
          "quote": "can present as cholestasis or hepatic steatosis"
        },
        "kidney": {
          "value": "aluminum can reach toxic levels when the kidneys are impaired",
          "unit": "-",
          "direction": "drug",
          "studied": "patients on long intravenous feeding",
          "source": "dmLip",
          "quote": "Prolonged PN administration in patients with renal impairment may result in aluminum reaching toxic levels."
        },
        "uterus": {
          "value": "no birth defects or miscarriage expected at the recommended dose",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "general statement in the US label",
          "source": "dmLip",
          "quote": "not expected to cause major birth defects, miscarriage, or other adverse maternal or fetal outcomes."
        }
      }
    },
    {
      "id": "epinephrine",
      "name": "Epinephrine",
      "class": "Vasopressor",
      "route": "Intramuscular, subcutaneous, intravenous",
      "plain": "Epinephrine is the body’s own emergency hormone, used as a drug to raise a dangerously low blood pressure and to open the airways in a severe allergic reaction. Given intravenously it works within minutes and wears off nearly as fast.",
      "fields": {
        "onset": {
          "value": "less than 5",
          "unit": "minutes",
          "studied": "rise in blood pressure, US label, people studied not named",
          "route": "Intravenous",
          "source": "adr26",
          "quote": "The onset of blood pressure increase following an intravenous dose of epinephrine is < 5 minutes"
        },
        "duration": {
          "value": "within 15",
          "unit": "minutes",
          "studied": "end of the rise in blood pressure, US label, people studied not named",
          "route": "Intravenous",
          "source": "adr26",
          "quote": "the time to offset blood pressure response occurs within 15 minutes."
        },
        "half_life": {
          "value": "less than 5",
          "unit": "minutes",
          "studied": "effective half-life, US label, people studied not named",
          "route": "Intravenous",
          "source": "adr26",
          "quote": "Following intravenous injection, epinephrine is rapidly cleared from the plasma with an effective half-life of < 5 minutes."
        },
        "clearance": {
          "value": "78 in younger men, 144.8 in older men",
          "unit": "mL/kg/min",
          "studied": "healthy men aged 20 to 25 and 60 to 65, at steady state during an infusion",
          "route": "Intravenous",
          "source": "adr26",
          "quote": "the mean plasma metabolic clearance rate of epinephrine at steady state was greater among the older men (144.8 versus 78 mL/kg/min",
          "also": [
            {
              "source": "adr26",
              "quote": "given to healthy men aged 20 to 25 years and healthy men aged 60 to 65 years"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "20 without nerve damage, 29 with it",
          "unit": "L",
          "studied": "16 people with type 1 diabetes, 8 of them with autonomic neuropathy, during an infusion of labeled drug",
          "route": "Intravenous",
          "source": "dejgaard89",
          "quote": "(estimated space of distribution 29 vs 20 l)",
          "also": [
            {
              "source": "dejgaard89",
              "quote": "were studied in sixteen Type 1 (insulin-dependent) diabetic patients"
            }
          ]
        },
        "protein_binding": {
          "value": "about 50",
          "unit": "percent bound",
          "studied": "UK label, people studied not named",
          "source": "ukEpi",
          "quote": "It readily crosses the placenta and is approximately 50% bound to plasma proteins.",
          "compare": {
            "n": 50,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "8.59",
          "unit": "-",
          "studied": "at 25 °C, value collected by PubChem",
          "source": "hsdbEpi",
          "quote": "8.59 (at 25 °C)"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "by monoamine oxidase and catechol-O-methyltransferase, to an inactive product",
          "unit": "-",
          "studied": "US label, people studied not named",
          "source": "adr26",
          "quote": "Epinephrine is rapidly degraded to vanillylmandelic acid, an inactive metabolite, by monoamine oxidase and catechol-O-methyltransferase"
        },
        "elimination": {
          "value": "almost all as breakdown products, with only a small amount unchanged",
          "unit": "-",
          "studied": "US label, people studied not named",
          "source": "adr26",
          "quote": "Epinephrine is extensively metabolized with only a small amount excreted unchanged."
        },
        "target": {
          "value": "alpha and beta adrenergic receptors, agonist",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "adr26",
          "quote": "Epinephrine acts on both alpha and beta-adrenergic receptors."
        }
      },
      "organs": {
        "heart": {
          "value": "beats harder and faster",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, intravenous drug",
          "source": "adr26",
          "quote": "Following intravenous administration of epinephrine, increases in systolic blood pressure and heart rate are observed.",
          "also": [
            {
              "source": "adr26",
              "quote": "a direct myocardial stimulation that increases the strength of ventricular contraction (positive inotropic action)"
            }
          ]
        },
        "lungs": {
          "value": "airways relax and widen, though fluid may collect with narrowed vessels",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, people with anaphylaxis for the airways",
          "source": "adr26",
          "quote": "Through its action on beta-adrenergic receptors, epinephrine causes bronchial smooth muscle relaxation",
          "also": [
            {
              "source": "adr26",
              "quote": "Epinephrine increases cardiac output and causes peripheral vasoconstriction, which may result in pulmonary edema."
            }
          ]
        },
        "brain": {
          "value": "bleeding reported after fast rises in pressure",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, mostly older people with cardiovascular disease",
          "source": "adr26",
          "quote": "Rapid rises in blood pressure associated with epinephrine use have produced cerebral hemorrhage, particularly in elderly patients with cardiovascular disease"
        },
        "liver": {
          "value": "does about 32% of the removal of the drug from the blood",
          "unit": "-",
          "direction": "drug",
          "studied": "US label, people studied not named",
          "source": "adr26",
          "quote": "The tissues with the highest contribution to removal of circulating exogenous epinephrine are the liver (32%)"
        },
        "kidney": {
          "value": "blood vessels narrow, and less urine or kidney damage may follow",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, warning for infusions",
          "source": "adr26",
          "quote": "Epinephrine constricts renal blood vessels, which may result in oliguria or renal impairment."
        },
        "uterus": {
          "value": "contractions usually weaken, and blood flow may fall",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnant women in labor, US label",
          "source": "adr26",
          "quote": "Epinephrine usually inhibits spontaneous or oxytocin induced contractions of the pregnant human uterus",
          "also": [
            {
              "source": "adr26",
              "quote": "it may result in uterine vasoconstriction, decreased uterine blood flow, and fetal anoxia."
            }
          ]
        }
      }
    },
    {
      "id": "norepinephrine",
      "name": "Norepinephrine",
      "class": "Vasopressor",
      "route": "Intravenous",
      "plain": "Norepinephrine tightens the blood vessels to raise a blood pressure that has fallen too low. It is given as an intravenous infusion, because its effect is gone a minute or two after the flow stops.",
      "fields": {
        "onset": {
          "value": "rapid, steady within 5",
          "unit": "minutes",
          "studied": "rise in blood pressure during an infusion, US label, people studied not named",
          "route": "Intravenous",
          "source": "levo25",
          "quote": "After intravenous administration, a pressor response occurs rapidly and reaches steady state within 5 minutes."
        },
        "duration": {
          "value": "1 to 2",
          "unit": "minutes after the infusion stops",
          "studied": "rise in blood pressure, US label, people studied not named",
          "route": "Intravenous",
          "source": "levo25",
          "quote": "The pressor action stops within 1–2 minutes after the infusion is discontinued."
        },
        "half_life": {
          "value": "about 2.4",
          "unit": "minutes",
          "studied": "mean, US label, people studied not named",
          "route": "Intravenous",
          "source": "levo25",
          "quote": "The mean half-life of norepinephrine is approximately 2.4 min."
        },
        "clearance": {
          "value": "3.1",
          "unit": "L/min, average metabolic clearance",
          "studied": "adults, label elimination subsection; 70 kg assumed for the per-kilogram conversion",
          "source": "labNor",
          "quote": "The average metabolic clearance is 3.1 L/min.",
          "compare": {
            "n": 44.3,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "8.8",
          "unit": "L",
          "studied": "adults, label distribution subsection; 70 kg assumed for the per-kilogram conversion",
          "source": "labNor",
          "quote": "The volume of distribution is 8.8 L.",
          "compare": {
            "n": 0.126,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "about 25",
          "unit": "percent bound",
          "studied": "US label, people studied not named",
          "source": "levo25",
          "quote": "Plasma protein binding of norepinephrine is approximately 25%.",
          "compare": {
            "n": 25,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "8.58",
          "unit": "-",
          "studied": "value collected by PubChem, conditions not given",
          "source": "hsdbNor",
          "quote": "pKa = 8.58 (conjugate acid)"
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
          "value": "by catechol-O-methyltransferase and monoamine oxidase in the liver and other tissues, to inactive products",
          "unit": "-",
          "studied": "US label, intravenous drug",
          "source": "levo25",
          "quote": "Norepinephrine is metabolized in the liver and other tissues by a combination of reactions involving the enzymes catechol-O-methyltransferase (COMT) and MAO."
        },
        "elimination": {
          "value": "in urine as breakdown products, up to 16% unchanged",
          "unit": "-",
          "studied": "after an intravenous dose, UK label",
          "source": "ukNor",
          "quote": "Up to 16% of an intravenous dose is excreted unchanged in the urine with methylated and deaminated metabolites in free and conjugated forms."
        },
        "target": {
          "value": "alpha adrenergic receptors in the vessels and beta receptors in the heart, agonist",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "levo25",
          "quote": "Norepinephrine is a peripheral vasoconstrictor (alpha-adrenergic action) and an inotropic stimulator of the heart and dilator of coronary arteries (beta-adrenergic action)."
        }
      },
      "organs": {
        "heart": {
          "value": "beats harder but slows by reflex, with output usually unchanged",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, intravenous drug",
          "source": "levo25",
          "quote": "Cardiac output is generally unaffected, although it can be decreased, and total peripheral resistance is also elevated.",
          "also": [
            {
              "source": "levo25",
              "quote": "The elevation in resistance and pressure result in reflex vagal activity, which slows the heart rate and increases stroke volume."
            }
          ]
        },
        "lungs": {
          "value": "trouble breathing and pulmonary edema reported",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, reactions",
          "source": "levo25",
          "quote": "Respiratory disorders: Respiratory difficulty, pulmonary edema"
        },
        "brain": {
          "value": "does not cross from the blood into the brain, though anxiety and headache are reported",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, intravenous drug",
          "source": "levo25",
          "quote": "It crosses the placenta but not the blood-brain barrier.",
          "also": [
            {
              "source": "levo25",
              "quote": "Nervous system disorders: Anxiety, headache"
            }
          ]
        },
        "liver": {
          "value": "breaks the drug down, and may get less blood when vessels narrow",
          "unit": "-",
          "direction": "drug",
          "studied": "US and UK labels, people studied not named",
          "source": "levo25",
          "quote": "Norepinephrine is metabolized in the liver and other tissues",
          "also": [
            {
              "source": "ukNor",
              "quote": "Vasoconstriction may result in decreased blood flow in kidneys, liver, skin and smooth muscles."
            }
          ]
        },
        "kidney": {
          "value": "blood flow and urine can fall when blood volume is low",
          "unit": "-",
          "direction": "organ",
          "studied": "patients with low blood volume, US label",
          "source": "levo25",
          "quote": "can result in severe peripheral and visceral vasoconstriction, decreased renal perfusion and reduced urine output"
        },
        "uterus": {
          "value": "crosses the placenta and may make the uterus contract",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "US and UK labels",
          "source": "levo25",
          "quote": "It crosses the placenta but not the blood-brain barrier.",
          "also": [
            {
              "source": "ukNor",
              "quote": "It may also exert a contractile effect on the pregnant uterus and lead to fetal asphyxia in late pregnancy."
            }
          ]
        }
      }
    },
    {
      "id": "phenylephrine",
      "name": "Phenylephrine",
      "class": "Vasopressor",
      "route": "Intravenous",
      "plain": "Phenylephrine tightens the blood vessels to bring a low blood pressure back up during anesthesia. The pulse often slows by reflex as the pressure rises.",
      "fields": {
        "iv_bolus_onset": {
          "value": "rapid, typically within minutes",
          "unit": "-",
          "studied": "start of the rise in blood pressure, US label, people studied not named",
          "route": "Intravenous",
          "source": "bior26",
          "quote": "The onset of blood pressure increase following an intravenous bolus phenylephrine hydrochloride administration is rapid, typically within minutes."
        },
        "iv_bolus_duration": {
          "value": "up to 20",
          "unit": "minutes",
          "studied": "rise in blood pressure, US label, people studied not named",
          "route": "Intravenous",
          "source": "labPhenyl",
          "quote": "The onset of blood pressure increase following an intravenous bolus phenylephrine hydrochloride administration is rapid and the effect may persist for up to 20 minutes."
        },
        "terminal_half_life": {
          "value": "2.5",
          "unit": "hours",
          "studied": "US label, people studied not named",
          "context": "after an intravenous infusion, with an effective half-life of about 5 minutes",
          "source": "bior26",
          "quote": "The observed phenylephrine plasma terminal elimination half-life was 2.5 hours.",
          "also": [
            {
              "source": "bior26",
              "quote": "Following an intravenous infusion of phenylephrine hydrochloride, the observed effective half-life was approximately 5 minutes."
            }
          ]
        },
        "clearance": {
          "value": "approximately 2100",
          "unit": "mL/min, average total serum clearance",
          "studied": "adults, intravenous; 70 kg assumed for the per-kilogram conversion",
          "source": "labPhe",
          "quote": "The average total serum clearance is approximately 2100 mL/min.",
          "compare": {
            "n": 30,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "approximately 340",
          "unit": "L, steady-state volume of distribution",
          "studied": "adults, intravenous; 70 kg assumed for the per-kilogram conversion",
          "source": "labPhe",
          "quote": "The steady-state volume of distribution of approximately 340 L",
          "compare": {
            "n": 4.86,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "unknown",
          "unit": "-",
          "studied": "as stated in the UK product characteristics",
          "source": "ukPhe",
          "quote": "The plasma protein binding is unknown."
        },
        "pka": {
          "value": "8.97",
          "unit": "-",
          "studied": "value in the Hazardous Substances Data Bank, conditions not given",
          "source": "hsdbPhe",
          "quote": "\"String\": \"pKa = 8.97\""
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
          "value": "mainly by monoamine oxidase and sulfotransferase, to inactive products",
          "unit": "-",
          "studied": "US label, intravenous drug",
          "source": "bior26",
          "quote": "Phenylephrine is metabolized primarily by monoamine oxidase and sulfotransferase.",
          "also": [
            {
              "source": "bior26",
              "quote": "The metabolites are considered not pharmacologically active."
            }
          ]
        },
        "elimination": {
          "value": "about 86% in urine within 48 hours, 16% as unchanged drug",
          "unit": "-",
          "studied": "after an intravenous dose of radiolabeled drug, US label",
          "source": "bior26",
          "quote": "approximately 86% of the total dose was recovered in the urine within 48 h.",
          "also": [
            {
              "source": "bior26",
              "quote": "The excreted unchanged parent drug was 16% of the total dose in the urine at 48 h post intravenous administration."
            }
          ]
        },
        "target": {
          "value": "alpha-1 adrenergic receptors, agonist",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "labPhenyl",
          "quote": "Phenylephrine hydrochloride is an α-1 adrenergic receptor agonist."
        }
      },
      "organs": {
        "heart": {
          "value": "slows by reflex as pressure rises, and output can fall",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, intravenous drug",
          "source": "labPhenyl",
          "quote": "As mean arterial pressure increases following parenteral doses, vagal activity also increases, resulting in reflex bradycardia.",
          "also": [
            {
              "source": "labPhenyl",
              "quote": "Phenylephrine hydrochloride can cause severe bradycardia and decreased cardiac output."
            }
          ]
        },
        "lungs": {
          "value": "narrows blood vessels in the lungs, and pulmonary edema has been reported",
          "unit": "-",
          "direction": "organ",
          "studied": "US labels, people studied not named",
          "source": "labPhenyl",
          "quote": "Respiratory : Pulmonary edema, rales",
          "also": [
            {
              "source": "bior26",
              "quote": "Phenylephrine has activity on most vascular beds, including renal, pulmonary, and splanchnic arteries."
            }
          ]
        },
        "brain": {
          "value": "headache, nervousness and tremor reported, with possible bleeding into the brain when combined with drugs like oxytocin",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, reports from the literature",
          "source": "labPhenyl",
          "quote": "Headache, nervousness, paresthesia, tremor",
          "also": [
            {
              "source": "labPhenyl",
              "quote": "with the potential for hemorrhagic stroke."
            }
          ]
        },
        "liver": {
          "value": "weaker response in cirrhosis",
          "unit": "-",
          "direction": "drug",
          "studied": "nine patients with cirrhosis, US label",
          "source": "labPhenyl",
          "quote": "In patients with liver cirrhosis [Child Pugh Class A (n=3), Class B (n=5) and Class C (n=1)], dose-response data indicate decreased responsiveness to phenylephrine."
        },
        "kidney": {
          "value": "stronger response in end-stage kidney disease",
          "unit": "-",
          "direction": "drug",
          "studied": "patients on hemodialysis, US label",
          "source": "labPhenyl",
          "quote": "In patients with end stage renal disease (ESRD) undergoing hemodialysis, dose-response data indicates increased responsiveness to phenylephrine."
        },
        "uterus": {
          "value": "no harm to newborn scores seen in trials at cesarean delivery",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnant women having cesarean delivery, US label",
          "source": "labPhenyl",
          "quote": "These studies have not identified an adverse effect on maternal outcomes or infant Apgar scores"
        }
      }
    },
    {
      "id": "ephedrine",
      "name": "Ephedrine",
      "class": "Vasopressor",
      "route": "Intravenous",
      "plain": "Ephedrine raises a low blood pressure by acting on the heart and blood vessels itself and by freeing norepinephrine from the nerves. The pulse tends to rise along with the pressure.",
      "fields": {
        "iv_bolus_onset": {
          "value": "89.8",
          "unit": "seconds",
          "studied": "mean time to the highest mean blood pressure, women having cesarean delivery under spinal anesthesia, trial cited by the FDA",
          "route": "Intravenous",
          "source": "fdaEphMed",
          "quote": "peak mean arterial blood pressure after ephedrine administration was 89.8 seconds.",
          "also": [
            {
              "source": "dyer09",
              "quote": "Hemodynamic responses to vasopressors used during spinal anesthesia for elective Cesarean delivery"
            }
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "Not on the US or UK labels. The FDA’s medical review says the literature was not detailed enough to describe the timing."
          ]
        },
        "half_life": {
          "value": "about 6",
          "unit": "hours",
          "studied": "after a dose per os, people studied not named on the US label",
          "route": "Per os",
          "source": "labEphed",
          "quote": "The plasma elimination half-life of ephedrine following oral administration was about 6 hours."
        },
        "clearance": {
          "value": "0.34",
          "unit": "L/min",
          "studied": "24 healthy adults, ephedrine alone, with caffeine or as an herbal product, modeled from blood and urine samples",
          "route": "Per os",
          "source": "csajka05",
          "quote": "Ephedrine was eliminated mostly renally, with a clearance of 0.34 l min(-1) (CV 11%), and a volume of distribution of 181 l (CV 19%).",
          "also": [
            {
              "source": "csajka05",
              "quote": "ephedrine urine concentrations were obtained from 24 subjects."
            }
          ]
        },
        "volume_of_distribution": {
          "value": "181",
          "unit": "L",
          "studied": "24 healthy adults, ephedrine alone, with caffeine or as an herbal product, modeled from blood and urine samples",
          "route": "Per os",
          "source": "csajka05",
          "quote": "Ephedrine was eliminated mostly renally, with a clearance of 0.34 l min(-1) (CV 11%), and a volume of distribution of 181 l (CV 19%)."
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "The FDA’s clinical pharmacology review of 2016 says no figure is available for the intravenous drug."
          ],
          "compare": {
            "n": null,
            "unit": "percent bound",
            "converted": false,
            "comparable": "no",
            "why": "no value found"
          }
        },
        "pka": {
          "value": "9.65",
          "unit": "-",
          "studied": "at 25 °C, value collected by PubChem",
          "source": "hsdbEph",
          "quote": "pKa = 9.65 at 25 °C"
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
          "value": "partly to norephedrine, by a pathway not yet known",
          "unit": "-",
          "studied": "studies of doses per os, US label",
          "source": "labEphed",
          "quote": "Publications studying pharmacokinetics of oral administration of (-)-ephedrine support that (-)-ephedrine is metabolized into norephedrine. However, the metabolism pathway is unknown."
        },
        "elimination": {
          "value": "77% unchanged in urine",
          "unit": "-",
          "studied": "after a dose per os or by injection, UK label",
          "source": "ukEph",
          "quote": "After oral or parenteral administration, 77% of ephedrine is excreted in unchanged form in the urine."
        },
        "target": {
          "value": "alpha and beta adrenergic receptors, agonist, and release of norepinephrine from nerves",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "labEphed",
          "quote": "directly acts as an agonist at α- and β-adrenergic receptors and indirectly causes the release of norepinephrine from sympathetic neurons."
        }
      },
      "organs": {
        "heart": {
          "value": "rate and output rise",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, intravenous drug",
          "source": "labEphed",
          "quote": "Ephedrine stimulates heart rate and cardiac output and variably increases peripheral resistance; as a result, ephedrine usually increases blood pressure."
        },
        "lungs": {
          "value": "airways widen",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, people studied not named",
          "source": "labEphed",
          "quote": "Activation of β-adrenergic receptors in the lungs promotes bronchodilation."
        },
        "brain": {
          "value": "oxygen in brain tissue kept up, while dizziness and restlessness are reported",
          "unit": "-",
          "direction": "organ",
          "studied": "29 patients anesthetized with propofol and remifentanil, and the US label",
          "source": "meng11",
          "quote": "was significantly decreased after phenylephrine treatment [▵ = -3.2 (3.0)%, P<0.01] but preserved after ephedrine treatment",
          "also": [
            {
              "source": "meng11",
              "quote": "were given to 29 ASA I-III patients anaesthetized with propofol and remifentanil."
            },
            {
              "source": "labEphed",
              "quote": "Nervous system disorders : Dizziness"
            }
          ]
        },
        "liver": {
          "value": "not studied in liver disease",
          "unit": "-",
          "direction": "drug",
          "studied": "statement in the FDA’s clinical pharmacology review",
          "source": "fdaEphPk",
          "quote": "Pharmacokinetics of ephedrine in hepatic impairment patients has not been studied."
        },
        "kidney": {
          "value": "clearing likely slower in kidney disease, with a longer effect",
          "unit": "-",
          "direction": "drug",
          "studied": "US label, expected from excretion in urine, people studied not named",
          "source": "labEphed",
          "quote": "In patients with renal impairment, excretion of ephedrine is likely to be affected with a corresponding increase in elimination half-life"
        },
        "uterus": {
          "value": "crosses the placenta, with acid blood reported in newborns",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "babies of mothers given the drug, US label",
          "source": "labEphed",
          "quote": "Ephedrine crosses the placental barrier",
          "also": [
            {
              "source": "labEphed",
              "quote": "Cases of potential metabolic acidosis in newborns at delivery with maternal ephedrine exposure have been reported in the literature."
            }
          ]
        }
      }
    },
    {
      "id": "vasopressin",
      "name": "Vasopressin",
      "class": "Vasopressor",
      "route": "Intravenous",
      "plain": "Vasopressin is a hormone the body makes to hold on to water. As an infusion it tightens the blood vessels when the blood pressure stays low despite other drugs.",
      "fields": {
        "onset": {
          "value": "pressor effect peaks within 15 minutes",
          "unit": "from the start of the infusion",
          "studied": "patients in the US label, group not named",
          "route": "Intravenous infusion",
          "source": "labVaso",
          "quote": "The pressor effect reaches its peak within 15 minutes."
        },
        "duration": {
          "value": "pressor effect fades within 20 minutes",
          "unit": "after the infusion is stopped",
          "studied": "patients in the US label, group not named",
          "route": "Intravenous infusion",
          "source": "labVaso",
          "quote": "After stopping the infusion the pressor effect fades within 20 minutes."
        },
        "half_life": {
          "value": "10 minutes or less at the infusion rates used in shock",
          "unit": "-",
          "studied": "patients with vasodilatory shock, intravenous infusion, US label",
          "source": "labVaso",
          "quote": "The apparent t 1/2 of vasopressin at these levels is ≤10 minutes.",
          "also": [
            {
              "source": "labVaso",
              "quote": "At infusion rates used in vasodilatory shock (0.01 to 0.1 units/minute), the clearance of vasopressin is 9 to 25 mL/min/kg"
            }
          ]
        },
        "clearance": {
          "value": "9 to 25",
          "unit": "mL/min/kg",
          "studied": "patients with vasodilatory shock, intravenous infusion",
          "source": "labVaso",
          "quote": "the clearance of vasopressin is 9 to 25 mL/min/kg in patients with vasodilatory shock.",
          "compare": {
            "n": 17,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "no",
            "why": "midpoint of a wide range measured in patients with vasodilatory shock, not a single healthy-adult figure"
          }
        },
        "volume_of_distribution": {
          "value": "140",
          "unit": "mL/kg",
          "studied": "US label, people studied not named",
          "source": "labVaso",
          "quote": "The volume of distribution is 140 mL/kg.",
          "compare": {
            "n": 0.14,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "does not appear to bind plasma protein",
          "unit": "-",
          "studied": "US label, people studied not named",
          "source": "labVaso",
          "quote": "Vasopressin does not appear to bind plasma protein."
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa found in the US label, in two UK labels or on PubChem."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "cut by enzymes, among them serine protease, carboxypeptidase and disulfide oxidoreductase",
          "unit": "-",
          "studied": "US label, people studied not named",
          "source": "labVaso",
          "quote": "Serine protease, carboxipeptidase and disulfide oxido-reductase cleave vasopressin"
        },
        "elimination": {
          "value": "mostly metabolized, about 6% unchanged in urine",
          "unit": "-",
          "studied": "US label, people studied not named",
          "source": "labVaso",
          "quote": "Vasopressin is predominantly metabolized and only about 6% of the dose is excreted unchanged into urine."
        },
        "target": {
          "value": "V1 receptors on vascular smooth muscle for vasoconstriction, V2 receptors for antidiuresis",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "labVaso",
          "quote": "Vasopressin causes vasoconstriction by binding to V 1 receptors on vascular smooth muscle",
          "also": [
            {
              "source": "labVaso",
              "quote": "vasopressin stimulates antidiuresis via stimulation of V 2 receptors"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "rate and output tend to fall",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, people studied not named",
          "source": "labVaso",
          "quote": "Vasopressin tends to decrease heart rate and cardiac output."
        },
        "lungs": {
          "value": "mean pressure in the lung arteries fell by 11%",
          "unit": "-",
          "direction": "organ",
          "studied": "60 patients with septic shock or shock after heart surgery that catecholamines had not controlled",
          "source": "dunser01",
          "quote": "accompanied by a significant decrease in heart rate (-24%) and mean pulmonary arterial pressure (-11%)",
          "also": [
            {
              "source": "dunser01",
              "quote": "with catecholamine-resistant septic (n = 35) or postcardiotomy shock (n = 25)."
            }
          ]
        },
        "brain": {
          "value": "oxygen in brain tissue fell by more than a fifth in 80% of patients, against 13% on saline",
          "unit": "-",
          "direction": "organ",
          "studied": "30 patients having shoulder surgery in the beach chair position under propofol and remifentanil",
          "source": "choSY13",
          "quote": "and that of cerebral desaturation (>20% SctO2 decrease from presitting value) (80% vs 13%; P = 0.0003) was higher in the AVP group.",
          "also": [
            {
              "source": "choSY13",
              "quote": "Thirty patients undergoing shoulder surgery in BCP under propofol-remifentanil anesthesia"
            }
          ]
        },
        "liver": {
          "value": "slower clearance and longer half-life in cirrhosis",
          "unit": "-",
          "direction": "drug",
          "studied": "43 patients with cirrhosis and 10 controls, intravenous infusion",
          "source": "solis92",
          "quote": "The metabolic clearance rate was significantly reduced, and the half-time of arginine vasopressin after stopping the infusion was significantly increased in patients with cirrhosis",
          "also": [
            {
              "source": "solis92",
              "quote": "were measured in 43 cirrhotic patients and 10 control subjects."
            }
          ]
        },
        "kidney": {
          "value": "holds back water through V2 receptors at low levels, and sudden kidney failure has been reported",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, people studied not named",
          "source": "labVaso",
          "quote": "At lower concentrations typical for the antidiuretic hormone vasopressin inhibits water diuresis via renal V 2 receptors.",
          "also": [
            {
              "source": "labVaso",
              "quote": "Renal/urinary disorders: Acute renal insufficiency"
            }
          ]
        },
        "uterus": {
          "value": "may cause lasting contractions that could threaten the pregnancy",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "warning in the US label",
          "source": "labVaso",
          "quote": "may produce tonic uterine contractions that could threaten the continuation of pregnancy."
        }
      }
    },
    {
      "id": "atropine",
      "name": "Atropine",
      "class": "Anticholinergic",
      "route": "Intravenous",
      "plain": "Atropine blocks the nerve signal that slows the heart, so it is used to bring a dangerously slow pulse back up. It also dries up saliva and secretions, and because it reaches the brain it can cause confusion, especially in older people.",
      "fields": {
        "onset": {
          "value": "peak heart rate and minimum saliva flow delayed by 7 to 8 minutes",
          "unit": "from injection",
          "studied": "adults, intravenous, maximum heart rate and minimum saliva flow",
          "source": "labAtr2",
          "quote": "are delayed by 7 to 8 minutes after drug administration",
          "also": [
            {
              "source": "kentala89",
              "quote": "The clinical effects (heart rate rise, subjective sedation and antisialogogue effect) were seen after only 30 min."
            }
          ],
          "note": [
            "the quoted span is the second half of a label sentence beginning \"The effects of intravenous atropine on heart rate (maximum heart rate) and saliva flow (minimum flow)\"; the Kentala figure is after intramuscular injection in elderly patients"
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "the label states no duration of action; the primary papers read give half-lives but no clinical duration figure"
          ]
        },
        "half_life": {
          "value": "2.56",
          "unit": "hours, elimination half-life from a two-compartment model",
          "studied": "32 of 44 healthy parturients at caesarean section, 0.01 mg/kg intravenous (the other 12 had atropine intramuscularly), radioimmunoassay",
          "source": "kanto81",
          "quote": "The maternal pharmacokinetics of i.v. atropine obeyed and two-compartment open model with a fast distribution phase (mean ta1/2=1.02 min) and quite fast elimination (t1/2=2.56h).",
          "disagree": [
            {
              "source": "kamimori90",
              "quote": "Ex in T3 significantly decreased the serum half life (t1/2, 4.2 vs 3.5 h)"
            }
          ],
          "also": [
            {
              "source": "kentala89",
              "quote": "The elimination half-life was 2.27 hr."
            }
          ],
          "note": [
            "the US label prints no numeric half-life, only that it \"is more than doubled in children less than 2 years of age\"; the Kamimori resting figure, 4.2 h, is after intramuscular injection in healthy young men"
          ],
          "compare": {
            "n": 2.56,
            "unit": "hours",
            "converted": false,
            "comparable": "no",
            "why": "measured in parturients at caesarean section, where pregnancy alters distribution, and the healthy young men in Kamimori gave 4.2 h after an intramuscular dose"
          }
        },
        "clearance": {
          "value": "6.36",
          "unit": "mL/min/kg, total plasma clearance",
          "studied": "32 of 44 healthy parturients at caesarean section, 0.01 mg/kg intravenous (the other 12 had atropine intramuscularly)",
          "source": "kanto81",
          "quote": "The total apparent volume of distribution was 1.01/kg and the total plasma clearance 6.36 ml/min/kg.",
          "disagree": [
            {
              "source": "kamimori90",
              "quote": "and clearance (CL, 763 vs 638 ml.min-1) and significantly increased the peak concentration (Cp, 6.7 vs 12.3 ng.ml-1)"
            }
          ],
          "note": [
            "the US label prints no numeric clearance, only that advanced age significantly decreases it; Kamimori's resting figure works out about 70 percent higher at 70 kg"
          ],
          "compare": {
            "n": 6.36,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "no",
            "why": "measured in parturients, and the healthy young men in Kamimori gave roughly 70 percent more at 70 kg"
          }
        },
        "volume_of_distribution": {
          "value": "1.0",
          "unit": "L/kg, total apparent volume of distribution",
          "studied": "32 of 44 healthy parturients at caesarean section, 0.01 mg/kg intravenous (the other 12 had atropine intramuscularly)",
          "source": "kanto81",
          "quote": "The total apparent volume of distribution was 1.01/kg and the total plasma clearance 6.36 ml/min/kg.",
          "disagree": [
            {
              "source": "kamimori90",
              "quote": "Ex prior to atropine (T2) significantly decreased the mean volume of distribution (Vz, 278 vs 232 l)"
            }
          ],
          "note": [
            "the US label prints no volume of distribution; the abstract runs the litre symbol together with the digit, so the figure itself is not printed cleanly; Kamimori's resting 278 L is about 3.97 L/kg at 70 kg"
          ],
          "compare": {
            "n": 1,
            "unit": "L/kg",
            "converted": false,
            "comparable": "no",
            "why": "measured in parturients, printed ambiguously in the abstract, and four times lower than what Kamimori reports at rest in healthy young men"
          }
        },
        "protein_binding": {
          "value": "about 44",
          "unit": "percent bound to plasma proteins",
          "studied": "adults, label pharmacokinetics section; saturable between 2 and 20 micrograms per mL",
          "source": "labAtr2",
          "quote": "Atropine's plasma protein binding is about 44% and saturable in the 2to 20 µg/mL concentration range.",
          "also": [
            {
              "source": "virtanen82",
              "quote": "Age had no effect on the serum protein binding of this alkaloid."
            }
          ],
          "note": [
            "the run-together \"2to\" is the label's own"
          ],
          "compare": {
            "n": 44,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "9.56",
          "unit": "pKa",
          "studied": "laboratory measurement at 22 degrees C",
          "source": "eckert81",
          "quote": "Prepharmacokinetic studies determined pKa values for  atropine and tropine of 9.56 and 10.35 respectively at 22 degrees C."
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
          "value": "enzymatic hydrolysis, particularly in the liver",
          "unit": "-",
          "studied": "adults, label pharmacokinetics section",
          "source": "labAtr2",
          "quote": "Much of the drug is destroyed by enzymatic hydrolysis, particularly in the liver;"
        },
        "elimination": {
          "value": "13 to 50 percent excreted unchanged in urine",
          "unit": "-",
          "studied": "adults, label pharmacokinetics section",
          "source": "labAtr2",
          "quote": "from 13 to 50% is excreted unchanged in the urine.",
          "also": [
            {
              "source": "kentala89",
              "quote": "Only 23.1% of the given drug was excreted in urine in 24 hr as a pharmacologically active form."
            }
          ]
        },
        "target": {
          "value": "peripheral muscarinic acetylcholine receptors, competitive antagonist",
          "unit": "-",
          "studied": "label mechanism of action statement",
          "source": "labAtr2",
          "quote": "Atropine is an antimuscarinic agent since it antagonizes the muscarine-like actions of acetylcholine",
          "also": [
            {
              "source": "labAtr2",
              "quote": "the major action of atropine is a competitive or surmountable antagonism"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "small doses first slow the rate before the characteristic tachycardia",
          "unit": "-",
          "studied": "adults, label pharmacodynamics section, and Virtanen's comparison of elderly with healthy adult patients under anaesthesia; no numeric change is printed",
          "source": "labAtr2",
          "quote": "especially on the heart where small doses first slow the rate before characteristic tachycardia",
          "also": [
            {
              "source": "virtanen82",
              "quote": "a diminished cardiovascular response was found in the elderly in comparison with healthy adult patients"
            }
          ],
          "direction": "organ",
          "note": [
            "Virtanen reports a diminished cardiovascular response in the elderly compared with healthy adult patients, in the sentence quoted under also"
          ]
        },
        "lungs": {
          "value": "an unreliable stimulant of breathing, and large or repeated doses may depress it",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, people studied not named",
          "source": "labAtr2",
          "quote": "bronchiolar dilatation. Accordingly, atropine is an unreliable respiratory stimulant and large or",
          "also": [
            {
              "source": "labAtr2",
              "quote": "repeated doses may depress respiration."
            }
          ]
        },
        "brain": {
          "value": "does not depress the central nervous system at clinical doses",
          "unit": "-",
          "studied": "adults, label pharmacodynamics section, and Virtanen's cerebrospinal fluid sampling",
          "source": "labAtr2",
          "quote": "Unlike the latter, atropine in clinical doses does not depress the central nervous system",
          "also": [
            {
              "source": "virtanen82",
              "quote": "Atropine was found in human CSF after a single i.m. administration, but not after a single i.v. administration."
            }
          ],
          "direction": "organ",
          "note": [
            "Virtanen found atropine in human cerebrospinal fluid after a single intramuscular dose but not after a single intravenous dose, in the sentence quoted under also"
          ]
        },
        "liver": {
          "value": "breaks down much of the drug by hydrolysis",
          "unit": "-",
          "direction": "drug",
          "studied": "US label, people studied not named",
          "source": "labAtr2",
          "quote": "destroyed by enzymatic hydrolysis, particularly in the liver; from 13 to 50% is excreted unchanged"
        },
        "kidney": {
          "value": "13 to 50 percent leaves unchanged in the urine, and dialysis does not remove the drug",
          "unit": "-",
          "direction": "drug",
          "studied": "US label, people studied not named",
          "source": "labAtr2",
          "quote": "destroyed by enzymatic hydrolysis, particularly in the liver; from 13 to 50% is excreted unchanged",
          "also": [
            {
              "source": "labAtr2",
              "quote": "Atropine is not removed by dialysis."
            }
          ]
        },
        "uterus": {
          "value": "readily crosses the placental barrier and enters the fetal circulation; not found in amniotic fluid",
          "unit": "-",
          "studied": "obstetrics, label pharmacokinetics section, and Kanto's 44 parturients at caesarean section",
          "source": "labAtr2",
          "quote": "Atropine readily crosses the placental barrier and enters the fetal circulation, but is not found in amniotic fluid.",
          "also": [
            {
              "source": "kanto81",
              "quote": "A fast placental transfer with apparent foetal uptake of the drug was found after intravenous injection."
            }
          ],
          "direction": "pregnancy",
          "note": [
            "the apparent fetal uptake is Kanto's wording, in the sentence quoted under also, not the label's"
          ]
        }
      }
    },
    {
      "id": "glycopyrrolate",
      "name": "Glycopyrrolate",
      "class": "Anticholinergic",
      "route": "Intravenous, intramuscular",
      "plain": "Glycopyrrolate dries up saliva and secretions and keeps the heart rate from falling, and is often given alongside the drug that reverses muscle relaxants. Its electric charge keeps most of it out of the brain, so confusion is less common than with similar drugs that cross easily.",
      "fields": {
        "onset": {
          "value": "within one minute intravenously",
          "unit": "from injection",
          "studied": "adults, intravenous and intramuscular, onset of action",
          "source": "labGly",
          "quote": "With intravenous injection, the onset of action is generally evident within one minute.",
          "also": [
            {
              "source": "labGly",
              "quote": "Following intramuscular administration, the onset of action is noted in 15 to 30 minutes"
            }
          ],
          "note": [
            "the label also says the intramuscular onset is noted in 15 to 30 minutes, in the sentence quoted under also, with peak effects occurring within approximately 30 to 45 minutes in a clause not quoted here"
          ]
        },
        "duration": {
          "value": "vagal blocking 2 to 3 hours",
          "unit": "from injection",
          "studied": "adults, vagal blocking effect and antisialagogue effect",
          "source": "labGly",
          "quote": "The vagal blocking effects persist for 2 to 3 hours",
          "also": [
            {
              "source": "labGly",
              "quote": "the antisialagogue effects persist up to 7 hours"
            }
          ],
          "note": [
            "the label also says the antisialagogue effects persist up to 7 hours, in the clause quoted under also"
          ]
        },
        "half_life": {
          "value": "0.83 ± 0.27",
          "unit": "hours, mean t1/2",
          "studied": "adults, intravenous",
          "source": "labGly",
          "quote": "The mean clearance and mean t1/2 values were reported to be 0.54 ± 0.14 L/kg/hr and 0.83 ± 0.27 hr",
          "also": [
            {
              "source": "labGly",
              "quote": "the mean t1/2 value is reported to be between 0.55 to 1.25 hrs"
            }
          ],
          "compare": {
            "n": 0.83,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "terminal_half_life": {
          "value": "6.2",
          "unit": "hours",
          "studied": "label of an inhaled product, decline in several phases, people studied not named",
          "context": "after an intravenous dose",
          "source": "seebriGly",
          "quote": "much longer after inhalation (33 to 53 hours) than after intravenous (6.2 hours) and oral (2.8 hours) administration.",
          "also": [
            {
              "source": "seebriGly",
              "quote": "Glycopyrrolate plasma concentrations declined in a multi-phasic manner."
            }
          ]
        },
        "clearance": {
          "value": "0.54 ± 0.14",
          "unit": "L/kg/hr, mean clearance",
          "studied": "adults, intravenous",
          "source": "labGly",
          "quote": "The mean clearance and mean t1/2 values were reported to be 0.54 ± 0.14 L/kg/hr and 0.83 ± 0.27 hr",
          "also": [
            {
              "source": "labGly",
              "quote": "mean plasma clearance (0.43 L/hr/kg)"
            }
          ],
          "compare": {
            "n": 9,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.42 ± 0.22",
          "unit": "L/kg",
          "studied": "adults, intravenous",
          "source": "labGly",
          "quote": "The mean volume of distribution of glycopyrrolate was estimated to be 0.42 ± 0.22 L/kg.",
          "compare": {
            "n": 0.42,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "38 to 41",
          "unit": "percent bound",
          "studied": "human plasma in vitro, label of an inhaled product",
          "source": "seebriGly",
          "quote": "The in vitro human plasma protein binding of glycopyrrolate was 38% to  41% at concentrations of 1 to 10 ng/mL.",
          "compare": {
            "n": 39.5,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "the label prints a partition coefficient (log10 P = -1.52) but no pKa; as a quaternary ammonium compound it carries a permanent positive charge"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "not studied in humans",
          "unit": "-",
          "studied": "adults, label pharmacokinetics section",
          "source": "labGly",
          "quote": "The in vivo metabolism of glycopyrrolate in humans has not been studied."
        },
        "elimination": {
          "value": "85 percent of the amount recovered was in urine at 48 hours",
          "unit": "-",
          "studied": "after an intravenous dose of radiolabeled drug, US label",
          "source": "labGlyco",
          "quote": "85% of dose recovered was recovered in urine 48 hours post dose and some of the radioactivity was also recovered in bile.",
          "also": [
            {
              "source": "labGlyco",
              "quote": "Over 80% of IM dose administered was recovered in urine and the bile as unchanged drug"
            }
          ]
        },
        "target": {
          "value": "peripheral cholinergic (muscarinic) receptors in autonomic effector cells, antagonist",
          "unit": "-",
          "studied": "label mechanism of action statement",
          "source": "labGly",
          "quote": "These peripheral cholinergic receptors are present in the autonomic effector cells of smooth muscle",
          "also": [
            {
              "source": "labGly",
              "quote": "antagonizes muscarinic symptoms (e.g., bronchorrhea, bronchospasm, bradycardia, and intestinal hypermotility)"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "vagal blocking effect persisting 2 to 3 hours; heart rate may rise",
          "unit": "-",
          "studied": "adults, label pharmacodynamics and warnings sections; the label prints no measured change in heart rate",
          "source": "labGly",
          "quote": "The vagal blocking effects persist for 2 to 3 hours",
          "also": [
            {
              "source": "labGly",
              "quote": "Investigate any tachycardia before giving Glycopyrrolate Injection because an increase in the heart rate may occur."
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "reduces secretions and counters airway narrowing from anticholinesterases",
          "unit": "-",
          "direction": "organ",
          "studied": "US label, adults and children",
          "source": "labGlyco",
          "quote": "controls excessive pharyngeal, tracheal, and bronchial secretions.",
          "also": [
            {
              "source": "labGlyco",
              "quote": "Glycopyrrolate antagonizes muscarinic symptoms (e.g., bronchorrhea, bronchospasm, bradycardia, and intestinal hypermotility) induced by cholinergic drugs such as the anticholinesterases."
            }
          ]
        },
        "brain": {
          "value": "its charge limits passage across the blood-brain barrier, so central side effects are less common",
          "unit": "-",
          "studied": "adults, label pharmacodynamics section; the label stops short of saying it does not cross at all",
          "source": "labGly",
          "quote": "limits its passage across lipid membranes, such as the blood-brain barrier",
          "also": [
            {
              "source": "labGly",
              "quote": "the occurrence of CNS-related side effects is lower"
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "no pharmacokinetic information in liver disease",
          "unit": "-",
          "direction": "drug",
          "studied": "US label, which calls for caution",
          "source": "labGlyco",
          "quote": "Hepatic Impairment: Pharmacokinetic information in patients with hepatic impairment is unavailable."
        },
        "kidney": {
          "value": "renal elimination significantly reduced in renal failure; half-life 46.8 minutes against 18.6 minutes in healthy patients",
          "unit": "-",
          "studied": "patients with renal failure against healthy patients, label warnings and pharmacokinetics sections",
          "source": "labGly",
          "quote": "The mean elimination half-life was significantly longer (46.8 minutes) than in healthy patients (18.6 minutes).",
          "also": [
            {
              "source": "labGly",
              "quote": "Renal elimination of glycopyrrolate may be significantly reduced in patients with renal failure."
            }
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "does not appear to cross the placenta in significant amounts",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "intramuscular doses in women giving birth, US label",
          "source": "labGlyco",
          "quote": "Concentrations of glycopyrrolate in umbilical venous and arterial blood and in the amniotic fluid are low after intramuscular administration to parturients.",
          "also": [
            {
              "source": "labGlyco",
              "quote": "Therefore, glycopyrrolate does not appear to penetrate through the placental barrier in significant amounts."
            }
          ]
        }
      }
    },
    {
      "id": "scopolamine",
      "name": "Scopolamine",
      "class": "Anticholinergic",
      "route": "Transdermal",
      "plain": "Scopolamine is worn as a small patch behind the ear to prevent motion sickness and the nausea that can follow anesthesia. It reaches the brain, so it can also cause drowsiness, a dry mouth, blurred vision and, in some people, confusion.",
      "fields": {
        "onset": {
          "value": "detectable in plasma within 4 hours",
          "unit": "from applying the patch",
          "studied": "adults, transdermal system behind the ear, plasma concentrations",
          "source": "labSco",
          "quote": "circulating plasma concentrations are detected within 4 hours",
          "also": [
            {
              "source": "labSco",
              "quote": "peak concentrations being obtained, on average, within 24 hours"
            }
          ],
          "note": [
            "the label also says peak concentrations are obtained, on average, within 24 hours, in the clause quoted under also; the dosing section's instruction to apply the patch at least 4 hours before travel is a dosing statement and is not quoted here"
          ]
        },
        "duration": {
          "value": "3 days per patch",
          "unit": "days of systemic delivery",
          "studied": "adults, transdermal system; the label says it delivers approximately 1 mg over the wear period",
          "source": "labSco",
          "quote": "The system is formulated to deliver approximately 1 mg of scopolamine to the systemic circulation over 3 days."
        },
        "half_life": {
          "value": "9.5",
          "unit": "hours, observed half-life after the patch is taken off",
          "studied": "adults, transdermal system. The label does not state the population",
          "source": "labSco",
          "quote": "Following transdermal system removal, plasma concentrations of scopolamine decline in a log linear fashion with an observed half-life of 9.5 hours",
          "disagree": [
            {
              "source": "putcha89",
              "quote": "Elimination half-life of the drug was 4.5 +/- 1.7 hr."
            }
          ],
          "note": [
            "the two figures are for different routes: 9.5 h is observed after a patch, where absorption rather than elimination governs the decline, and 4.5 h is after an intravenous dose in six healthy men"
          ],
          "compare": {
            "n": 9.5,
            "unit": "hours",
            "converted": false,
            "comparable": "no",
            "why": "measured after transdermal application, so it reflects continued absorption from the patch rather than elimination; the intravenous figure is 4.5 hours"
          }
        },
        "clearance": {
          "value": "65.3 ± 5.2 systemic, 4.2 ± 1.4 renal",
          "unit": "L/hr",
          "studied": "six healthy male subjects, 0.4 mg intravenous, radioreceptor binding assay; 70 kg assumed for the per-kilogram conversion",
          "source": "putcha89",
          "quote": "values for volume of distribution, systemic clearance, and renal clearance were 1.4 +/- 0.3 liters/kg, 65.3 +/- 5.2 liters/hr, and 4.2 +/- 1.4 liters/hr",
          "note": [
            "the US label prints no clearance at all"
          ],
          "compare": {
            "n": 15.5,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "1.4 ± 0.3",
          "unit": "L/kg",
          "studied": "six healthy male subjects, 0.4 mg intravenous, two-compartment decline",
          "source": "putcha89",
          "quote": "values for volume of distribution, systemic clearance, and renal clearance were 1.4 +/- 0.3 liters/kg, 65.3 +/- 5.2 liters/hr, and 4.2 +/- 1.4 liters/hr",
          "note": [
            "the US label prints no volume of distribution"
          ],
          "compare": {
            "n": 1.4,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "the label says only that scopolamine \"may be reversibly bound to plasma proteins\" and prints no percentage; searched PubMed for a primary paper giving one and none was found"
          ],
          "compare": {
            "n": null,
            "unit": "percent bound",
            "converted": false,
            "comparable": "no",
            "why": "no value found"
          }
        },
        "pka": {
          "value": "7.55 to 7.81",
          "unit": "pKa",
          "studied": "label description section",
          "source": "labSco",
          "quote": "Scopolamine has a molecular weight of 303.35 and a pKa of 7.55-7.81."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "transdermal drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "transdermal drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "metabolized and conjugated, with less than 5 percent of the total dose unchanged in urine",
          "unit": "-",
          "studied": "transdermal patch, US label, people studied not named",
          "source": "labScop",
          "quote": "Scopolamine is metabolized and conjugated with less than 5% of the total dose appearing unchanged in the urine.",
          "also": [
            {
              "source": "labScop",
              "quote": "The enzymes responsible for metabolizing scopolamine are unknown."
            }
          ]
        },
        "elimination": {
          "value": "less than 10 percent of the dose excreted in urine as parent drug and metabolites over 108 hours",
          "unit": "-",
          "studied": "adults, transdermal system, label pharmacokinetics section",
          "source": "labSco",
          "quote": "Less than 10% of the total dose is excreted in the urine as the parent drug and metabolites over 108 hours."
        },
        "target": {
          "value": "postganglionic muscarinic receptors, competitive inhibitor",
          "unit": "-",
          "studied": "label mechanism of action statement",
          "source": "labSco",
          "quote": "Scopolamine acts: i) as a competitive inhibitor at postganglionic muscarinic receptor sites",
          "also": [
            {
              "source": "labSco",
              "quote": "blocking cholinergic transmission from the vestibular nuclei to higher centers in the CNS"
            }
          ],
          "note": [
            "the label also says scopolamine blocks cholinergic transmission from the vestibular nuclei to higher centers in the CNS, in the clause quoted under also, and from the reticular formation to the vomiting center in a clause not quoted here"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "increases heart rate; supraventricular arrhythmias and tachycardia reported, and bradycardia with hypotension in withdrawal",
          "unit": "-",
          "studied": "adults, label mechanism of action, overdosage and warnings sections; no numeric change is printed",
          "source": "labSco",
          "quote": "cause drowsiness, dilate the pupils, increase heart rate, and depress motor function",
          "also": [
            {
              "source": "labSco",
              "quote": "muscle weakness, bradycardia and hypotension"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "injection dries secretions in the bronchi, and use in pregnancy may depress the newborn’s breathing",
          "unit": "-",
          "direction": "organ",
          "studied": "hyoscine hydrobromide injection, UK label, people studied not named",
          "source": "ukScop",
          "quote": "Small doses effectively inhibit salivary and bronchial secretions and sweating and provide a degree of amnesia.",
          "also": [
            {
              "source": "ukScop",
              "quote": "Use of hyoscine during pregnancy may cause respiratory depression in the neonate."
            }
          ]
        },
        "brain": {
          "value": "crosses the blood-brain barrier; drowsiness, disorientation and confusion, pupil dilation, and exacerbation of psychosis reported",
          "unit": "-",
          "studied": "adults, label pharmacokinetics and warnings sections",
          "source": "labSco",
          "quote": "It crosses the placenta and the blood brain barrier",
          "also": [
            {
              "source": "labSco",
              "quote": "Scopolamine can cause drowsiness, disorientation, and confusion."
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "not studied in hepatic impairment",
          "unit": "-",
          "studied": "label use in specific populations section",
          "source": "labSco",
          "quote": "TRANSDERM SCŌP has not been studied in patients with renal or hepatic impairment.",
          "direction": "drug"
        },
        "kidney": {
          "value": "not studied in renal impairment",
          "unit": "-",
          "studied": "label use in specific populations section",
          "source": "labSco",
          "quote": "TRANSDERM SCŌP has not been studied in patients with renal or hepatic impairment.",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta, and injected doses did not change contractions or the length of labor in rats and rabbits",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "placenta, US patch label. Contractions and labor, rats and rabbits",
          "source": "labScop",
          "quote": "It crosses the placenta and the blood brain barrier",
          "also": [
            {
              "source": "labScop",
              "quote": "did not affect uterine contractions or increase the duration of labor."
            }
          ]
        }
      }
    },
    {
      "id": "diazepam",
      "name": "Diazepam",
      "class": "Benzodiazepine",
      "route": "Intramuscular, intravenous",
      "plain": "Diazepam is a calming drug. Given by injection it settles agitation, relaxes muscles and stops fits. The body gets rid of it slowly, so the drowsiness it causes can last well into the next day.",
      "fields": {
        "onset": {
          "value": "At once, and strongest by the end of a one-minute injection",
          "unit": "-",
          "studied": "healthy volunteers, by electroencephalogram",
          "route": "Intravenous",
          "source": "greenDzMid89",
          "quote": "EEG changes were maximal at the end of the diazepam infusion",
          "also": [
            {
              "source": "greenLzDz89",
              "quote": "the onset of diazepam's effect was immediate."
            }
          ]
        },
        "duration": {
          "value": "5",
          "unit": "hours",
          "studied": "11 healthy volunteers, by electroencephalogram",
          "route": "Intravenous",
          "source": "greenDzMid89",
          "quote": "remained significantly above baseline until 5 hours for diazepam but only until 2 hours for midazolam."
        },
        "brain_equilibration": {
          "value": "1.6",
          "unit": "minutes",
          "studied": "three volunteers, by electroencephalogram",
          "context": "half-time between blood and brain",
          "source": "buhrer90",
          "quote": "The half-time of blood:brain equilibration was significantly longer for midazolam than diazepam (4.8 minutes versus 1.6 minutes)."
        },
        "redistribution": {
          "value": "Spread to other tissues plays a large part in ending the effect of one dose",
          "unit": "-",
          "studied": "11 healthy volunteers, by electroencephalogram",
          "source": "greenDzMid89",
          "quote": "EEG effects were indistinguishable from baseline by 6 to 8 hours, suggesting that distribution contributes importantly to terminating pharmacodynamic action."
        },
        "terminal_half_life": {
          "value": "About 20 hours at age 20, rising to about 90 hours at age 80",
          "unit": "-",
          "studied": "33 healthy volunteers aged 15 to 82",
          "context": "after one intravenous or oral dose",
          "source": "klotz75",
          "quote": "at 20 yr the t 1/2 (beta) was about 20 h, but it increased linearly with age to about 90 h at 80 yr."
        },
        "clearance": {
          "value": "20 to 32",
          "unit": "mL/min, plasma clearance",
          "studied": "most of 33 volunteers in a study of intravenous and oral diazepam, converted to mL/kg/min using 70 kg",
          "source": "klotz75",
          "quote": "The plasma clearance of diazepam in the majority of the normal subjects was between 20 and 32 ml/min",
          "also": [
            {
              "source": "labVal",
              "quote": "The clearance of diazepam is 20 to 30 mL/min in young adults."
            },
            {
              "source": "klotz75",
              "quote": "was given either by rapid intravenous injection (0.1 mg/kg) or orally (10 mg) to 33 normal volunteers"
            }
          ],
          "compare": {
            "n": 0.37,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.8 to 1.0",
          "unit": "L/kg, volume of distribution at steady state",
          "studied": "adults, label statement",
          "source": "labVal",
          "quote": "The volume of distribution at steady-state is 0.8 to 1.0 L/kg.",
          "compare": {
            "n": 0.9,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "98",
          "unit": "percent bound to plasma proteins",
          "studied": "adults, label statement",
          "source": "labVal",
          "quote": "Diazepam and its metabolites are highly bound to plasma proteins (diazepam 98%).",
          "also": [
            {
              "source": "klotz75",
              "quote": "neither the plasma binding (97.4 plus or minus 1.2%, mean plus or minus SD)",
              "note": "the paper's figure is 97.4 plus or minus 1.2 percent, not the label's 98 percent"
            }
          ],
          "compare": {
            "n": 98,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "3.4",
          "unit": "-",
          "studied": "Merck Index, as quoted in a study of the injection",
          "source": "rodriguez22",
          "quote": "3.4 (Source: MERCK INDEX (1996))"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "CYP2C19 and CYP3A form desmethyldiazepam. CYP3A also forms temazepam and oxazepam, which are then linked to glucuronic acid",
          "unit": "-",
          "studied": "adults, label statement",
          "source": "labVal",
          "quote": "formation of desmethyl-diazepam mainly by CYP2C19 and CYP3A",
          "also": [
            {
              "source": "labVal",
              "quote": "a pathway accounting for 50 to 60% of total diazepam clearance"
            },
            {
              "source": "labVal",
              "quote": "Age decreases the capacity of the liver for N-demethylation and 3-hydroxylation of diazepam."
            },
            {
              "source": "labVal",
              "quote": "3-hydroxy-diazepam (temazepam) and oxazepam by CYP3A"
            },
            {
              "source": "labVal",
              "quote": "Temazepam and oxazepam are further conjugated to glucuronides."
            }
          ]
        },
        "elimination": {
          "value": "urinary, mainly as glucuronide conjugates of the metabolites",
          "unit": "-",
          "studied": "adults, label statement",
          "source": "labVal",
          "quote": "Diazepam and its metabolites are excreted mainly in the urine, predominantly as their glucuronide conjugates.",
          "also": [
            {
              "source": "dmDzp",
              "quote": "Metabolites of diazepam are excreted by the kidney"
            }
          ]
        },
        "target": {
          "value": "benzodiazepine site of the GABA-A receptor, positive allosteric modulator",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labVal",
          "quote": "resulting from binding at the benzodiazepine site of the GABAA receptor.",
          "also": [
            {
              "source": "labVal",
              "quote": "involve potentiation of gamma aminobutyric acid (GABA), an inhibitory neurotransmitter"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "transient cardiovascular depressor effects in dogs; hypotension reported in patients",
          "unit": "-",
          "studied": "animal pharmacology on the injection label, and the adverse reaction list on the tablet label",
          "source": "dmDzp",
          "quote": "Diazepam was found to have transient cardiovascular depressor effects in dogs.",
          "also": [
            {
              "source": "labVal",
              "quote": "Vascular disorders: hypotension"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "apnoea and cardiac arrest possible; respiratory depression may be fatal",
          "unit": "-",
          "studied": "adults, label warning on intravenous use",
          "source": "dmDzp",
          "quote": "because of the possibility that apnea and/or cardiac arrest may occur.",
          "also": [
            {
              "source": "labVal",
              "quote": "may lead to potentially fatal respiratory depression"
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "crosses the blood-brain barrier. In animals it appears to act on parts of the limbic system, thalamus and hypothalamus",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "dmDzp",
          "quote": "In animals, diazepam appears to act on parts of the limbic system, the thalamus and hypothalamus",
          "also": [
            {
              "source": "labVal",
              "quote": "Diazepam and its metabolites cross the blood-brain and placental barriers."
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "half-life more than doubled in cirrhosis, 105.6 hours against 46.6 hours in age-matched controls",
          "unit": "-",
          "studied": "nine patients with alcoholic cirrhosis against age-matched normal volunteers",
          "source": "klotz75",
          "quote": "a more than twofold prolongation in the half-life of diazepam (105.6 plus or minus 15.2 vs. 46.6 plus or minus 14.2 h",
          "also": [
            {
              "source": "klotz75",
              "quote": "Data obtained in patients with liver disease were compared with those found in age-matched control groups."
            },
            {
              "source": "labVal",
              "quote": "In chronic active hepatitis, clearance is decreased by almost half"
            }
          ],
          "direction": "drug",
          "note": [
            "the sentence quoted runs on with \"P less than 0.001)\"; the abstract prints \"plus or minus\" and \"P less than\" in words"
          ]
        },
        "kidney": {
          "value": "clearance of unbound diazepam in chronic renal failure similar to that in healthy volunteers",
          "unit": "-",
          "studied": "adults with chronic renal failure, label statement",
          "source": "labVal",
          "quote": "In chronic renal failure, elimination of diazepam, as indicated by clearance of unbound drug, was similar to that in healthy volunteers",
          "also": [
            {
              "source": "labVal",
              "quote": "In chronic renal failure, elimination of diazepam"
            }
          ],
          "note": [
            "the label sentence was returned in two fragments by the reader; both are printed in the same sentence of section 12.3"
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta; respiratory depression, hypotonia and sedation reported in neonates",
          "unit": "-",
          "studied": "obstetrics, label statements",
          "source": "labVal",
          "quote": "Diazepam and its metabolites cross the blood-brain and placental barriers.",
          "also": [
            {
              "source": "dmDzp",
              "quote": "Benzodiazepines cross the placenta and may produce respiratory depression, hypotonia, and sedation in neonates."
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "lorazepam",
      "name": "Lorazepam",
      "class": "Benzodiazepine",
      "route": "Intravenous, intramuscular",
      "plain": "Lorazepam is a calming drug given by injection before an operation or to stop a fit that will not stop on its own. It makes people sleepy and blocks their memory of the hours around the injection.",
      "fields": {
        "onset": {
          "value": "loss of lid reflexes within 15 minutes at doses above the recommended maximum",
          "unit": "after intravenous injection",
          "studied": "adults given twice to two and a half times the recommended maximum",
          "source": "labAtv",
          "quote": "intravenous lorazepam (2 to 2-1/2 times the maximum recommended dosage) will produce loss of lid reflexes within 15 minutes.",
          "also": [
            {
              "source": "labAtv",
              "quote": "The lack of recall and recognition was optimum within 2 hours following intramuscular administration"
            }
          ]
        },
        "duration": {
          "value": "usually 6 to 8 hours",
          "unit": "from injection",
          "studied": "adults, intravenous or intramuscular, intended clinical effects of the recommended adult dose",
          "source": "labAtv",
          "quote": "The intended effects of the recommended adult dose of ATIVAN Injection usually last 6 to 8 hours.",
          "also": [
            {
              "source": "labAtv",
              "quote": "impaired for a mean of 8 hours following administration of 4 mg of intramuscular lorazepam"
            }
          ]
        },
        "infusion_awakening": {
          "value": "11.9 from light sedation, 31.1 from deep sedation",
          "unit": "hours",
          "studied": "model of surgical patients in intensive care",
          "context": "after an infusion of 72 hours",
          "source": "barr01",
          "quote": "were 3.6 and 14.9 h for midazolam infusions and 11.9 and 31.1 h for lorazepam infusions, respectively."
        },
        "terminal_half_life": {
          "value": "14 ± 5",
          "unit": "hours",
          "studied": "adults, US label",
          "context": "after an injection",
          "source": "labLoraz",
          "quote": "the terminal half-life and total clearance averaged 14±5 hours and 1.1±0.4 mL/min/kg, respectively."
        },
        "clearance": {
          "value": "1.1 ± 0.4",
          "unit": "mL/min/kg, total clearance",
          "studied": "adults after parenteral administration; the label states no further population for this figure",
          "source": "labAtv",
          "quote": "Following parenteral administration, the terminal halflife and total clearance averaged 14±5 hours and 1.1±0.4 mL/min/kg,",
          "compare": {
            "n": 1.1,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "approximately 1.3",
          "unit": "L/kg",
          "studied": "adults, label statement",
          "source": "labAtv",
          "quote": "its volume of distribution is approximately 1.3 L/kg",
          "compare": {
            "n": 1.3,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "91 ± 2",
          "unit": "percent bound to plasma proteins",
          "studied": "clinically relevant concentrations, label statement",
          "source": "labAtv",
          "quote": "At clinically relevant concentrations, lorazepam is 91±2% bound to plasma proteins",
          "compare": {
            "n": 91,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "1.3 and 11.5",
          "unit": "-",
          "studied": "as a base and as an acid, quoted in a study of a body model",
          "source": "maharaj13",
          "quote": "1.3 (base), 11.5 (acid)"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "hepatic glucuronidation to an inactive 3-O-phenolic glucuronide",
          "unit": "-",
          "studied": "adults, label statement",
          "source": "labAtv",
          "quote": "Lorazepam is extensively conjugated to the 3-O-phenolic glucuronide in the liver",
          "also": [
            {
              "source": "labAtv",
              "quote": "Lorazepam glucuronide is an inactive metabolite and is eliminated mainly by the kidneys"
            }
          ]
        },
        "elimination": {
          "value": "88% recovered in urine, mainly as the glucuronide, and 7% in feces",
          "unit": "-",
          "studied": "8 healthy volunteers after a single dose per os",
          "source": "labAtv",
          "quote": "88±4% of the administered dose was recovered in urine and 7±2% was recovered in feces",
          "also": [
            {
              "source": "labAtv",
              "quote": "The percent of administered dose recovered in urine as lorazepam glucuronide was 74±4%"
            },
            {
              "source": "labAtv",
              "quote": "Following a single 2-mg oral dose of 14C-lorazepam to 8 healthy subjects"
            }
          ]
        },
        "target": {
          "value": "GABA-benzodiazepine receptor complex, positive allosteric modulator",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labAtv",
          "quote": "Lorazepam interacts with the γ-aminobutyric acid (GABA)-benzodiazepine receptor complex",
          "also": [
            {
              "source": "labAtv",
              "quote": "Attachment to the specific binding site enhances the affinity of GABA for its receptor site on the same receptor complex."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "little effect on the circulation at clinical doses; hypertension and hypotension each in 0.1 percent",
          "unit": "-",
          "studied": "adults, supine position and 70-degree tilt test; adverse reaction frequencies",
          "source": "labAtv",
          "quote": "do not greatly affect the circulatory system in the supine position or employing a 70-degree tilt test",
          "also": [
            {
              "source": "labAtv",
              "quote": "Hypertension (0.1%) and hypotension (0.1%) have occasionally been observed"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "respiratory depression is the most important risk in status epilepticus; airway obstruction in 5 of 446 regional anaesthesia patients",
          "unit": "-",
          "studied": "adults, label warning and clinical trial observation",
          "source": "labAtv",
          "quote": "The most important risk associated with the use of ATIVAN Injection in status epilepticus is respiratory depression",
          "also": [
            {
              "source": "labAtv",
              "quote": "Five patients (5/446) who underwent regional anesthesia were observed to have airway obstruction."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "unbound drug crosses the blood-brain barrier freely; paradoxical excitation in 10 to 30 percent of children under 8",
          "unit": "-",
          "studied": "adults for the barrier statement; paediatric patients under 8 years for the excitation figure",
          "source": "labAtv",
          "quote": "Unbound lorazepam penetrates the blood/brain barrier freely by passive diffusion",
          "also": [
            {
              "source": "labAtv",
              "quote": "Paradoxical excitation was observed in 10% to 30% of the pediatric patients under 8 years of age"
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "no substantive difference between 13 cirrhotic patients and 11 normal subjects",
          "unit": "-",
          "studied": "13 cirrhotic male patients against 11 normal male subjects",
          "source": "labAtv",
          "quote": "cirrhotic male patients (n=13) and normal male subjects (n=11) exhibited no substantive difference",
          "also": [
            {
              "source": "labAtv",
              "quote": "liver disease would not be expected to have an effect on metabolic clearance"
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "Half-life 25% longer with weak kidneys and 75% longer on dialysis, clearance unchanged",
          "unit": "-",
          "direction": "drug",
          "studied": "six patients with weak kidneys and four on dialysis against six healthy people",
          "source": "labLoraz",
          "quote": "terminal half-life values of lorazepam were 40% and 25% higher, respectively, in renally impaired patients than in normal subjects.",
          "also": [
            {
              "source": "labLoraz",
              "quote": "Both parameters were 75% higher in patients undergoing hemodialysis than in normal subjects."
            },
            {
              "source": "labLoraz",
              "quote": "in this group of subjects the mean total clearance of lorazepam did not change."
            }
          ]
        },
        "uterus": {
          "value": "placental transfer shown in umbilical cord blood; obstetric data insufficient",
          "unit": "-",
          "studied": "obstetrics, label statements",
          "source": "labAtv",
          "quote": "blood levels obtained from umbilical cord blood indicate placental transfer of lorazepam and lorazepam glucuronide",
          "also": [
            {
              "source": "labAtv",
              "quote": "There are insufficient data regarding obstetrical safety of parenteral lorazepam, including use in cesarean section"
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "flumazenil",
      "name": "Flumazenil",
      "class": "Benzodiazepine antagonist",
      "route": "Intravenous",
      "plain": "Flumazenil is given into a vein to wake someone whose sedation from a calming drug has gone too deep. It wears off faster than the drug it is reversing, so the sleepiness can come back.",
      "fields": {
        "iv_bolus_onset": {
          "value": "usually 1 to 2",
          "unit": "minutes",
          "studied": "patients who had usual sedating doses of a benzodiazepine, US label",
          "route": "Intravenous",
          "context": "after the end of the injection, until reversal shows",
          "source": "dmFlum",
          "quote": "The onset of reversal is usually evident within 1 to 2 minutes after the injection is completed."
        },
        "duration": {
          "value": "2 to 3",
          "unit": "hours",
          "studied": "benzodiazepine effects held off, as given in a review",
          "route": "Intravenous",
          "source": "klotz88",
          "quote": "The limited duration of  benzodiazepine-antagonistic action of flumazenil (2 to 3 hours)"
        },
        "redistribution": {
          "value": "First phase with a half-life of 4 to 11 minutes",
          "unit": "-",
          "studied": "after intravenous administration, US label",
          "source": "dmFlum",
          "quote": "with an initial distribution half-life of 4 to 11 minutes and a terminal half-life of 40 to 80 minutes."
        },
        "terminal_half_life": {
          "value": "40 to 80",
          "unit": "minutes",
          "studied": "US label",
          "context": "after intravenous administration",
          "source": "dmFlum",
          "quote": "with an initial distribution half-life of 4 to 11 minutes and a terminal half-life of 40 to 80 minutes."
        },
        "clearance": {
          "value": "0.8 to 1.0",
          "unit": "L/hr/kg, total clearance",
          "studied": "normal volunteers; converted from L/hr/kg to mL/kg/min using the midpoint of the range",
          "source": "labRom",
          "quote": "In pharmacokinetic studies of normal volunteers, total clearance ranged from 0.8 to 1.0 L/hr/kg.",
          "compare": {
            "n": 15,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.9 to 1.1",
          "unit": "L/kg at steady state",
          "studied": "after intravenous administration, US label",
          "source": "dmFlum",
          "quote": "The volume of distribution at steady-state is 0.9 to 1.1 L/kg.",
          "compare": {
            "n": 1,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "approximately 50",
          "unit": "percent bound to plasma proteins",
          "studied": "adults, label statement",
          "source": "labRom",
          "quote": "Protein binding is approximately 50% and the drug shows no preferential partitioning into red blood cells.",
          "compare": {
            "n": 50,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "the DESCRIPTION prints only an octanol:buffer partition coefficient of 14 to 1 at pH 7.4, and no pKa"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "almost entirely hepatic, dependent on hepatic blood flow",
          "unit": "-",
          "studied": "adults, label statement",
          "source": "labRom",
          "quote": "Flumazenil is completely (99%) metabolized.",
          "also": [
            {
              "source": "labRom",
              "quote": "by hepatic metabolism and is dependent on hepatic blood flow."
            }
          ]
        },
        "elimination": {
          "value": "90 to 95 percent of radioactivity in urine, 5 to 10 percent in faeces; under 1 percent unchanged in urine",
          "unit": "-",
          "studied": "adults, radiolabel recovery",
          "source": "labRom",
          "quote": "with 90% to 95% of the radioactivity appearing in urine and 5% to 10% in the feces.",
          "also": [
            {
              "source": "labRom",
              "quote": "Very little unchanged flumazenil (<1%) is found in the urine."
            }
          ]
        },
        "target": {
          "value": "benzodiazepine recognition site on the GABA-benzodiazepine receptor complex, competitive antagonist",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labRom",
          "quote": "Flumazenil competitively inhibits the activity at the benzodiazepine recognition site",
          "also": [
            {
              "source": "labRom",
              "quote": "Flumazenil is a weak partial agonist in some animal models of activity, but has little or no agonist activity in man."
            },
            {
              "source": "labRom",
              "quote": "competitively inhibits the activity at the benzodiazepine recognition site on the GABA/benzodiazepine receptor complex."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "no increase in the work of the heart when reversing benzodiazepines in cardiac patients",
          "unit": "-",
          "studied": "patients with cardiovascular disease, label precaution",
          "source": "labRom",
          "quote": "ROMAZICON did not increase the work of the heart when used to reverse benzodiazepines in cardiac patients",
          "also": [
            {
              "source": "labRom",
              "quote": "Flumazenil alone had no significant effects on cardiovascular parameters"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "not established as an effective treatment for hypoventilation",
          "unit": "-",
          "studied": "adults, label warning",
          "source": "labRom",
          "quote": "ROMAZICON has not been established in patients as an effective treatment for hypoventilation",
          "direction": "organ"
        },
        "brain": {
          "value": "seizures from withdrawal of the benzodiazepine",
          "unit": "-",
          "direction": "organ",
          "studied": "patients physically dependent on benzodiazepines",
          "source": "dmFlum",
          "quote": "known to precipitate withdrawal seizures in patients who are physically dependent on benzodiazepines"
        },
        "liver": {
          "value": "half-life 1.3 hours in moderate and 2.4 hours in severe liver disease",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with liver disease, US label",
          "source": "dmFlum",
          "quote": "prolongation of the half-life to 1.3 hours in patients with moderate hepatic impairment and 2.4 hours in severely impaired patients."
        },
        "kidney": {
          "value": "pharmacokinetics not significantly affected by renal failure or haemodialysis",
          "unit": "-",
          "studied": "patients in renal failure and on haemodialysis",
          "source": "labRom",
          "quote": "The pharmacokinetics of flumazenil are not significantly affected.",
          "direction": "drug"
        },
        "uterus": {
          "value": "no adequate and well-controlled studies in pregnant women",
          "unit": "-",
          "studied": "obstetrics, label precaution",
          "source": "labRom",
          "quote": "There are no adequate and well-controlled studies of the use of flumazenil in pregnant women.",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "oxygen",
      "name": "Oxygen",
      "class": "Other",
      "route": "Inhaled",
      "plain": "A gas that makes up a fifth of the air, given during anesthesia and whenever the blood carries too little of it.",
      "fields": {
        "onset": {
          "value": "3 to 5",
          "unit": "minutes",
          "studied": "healthy volunteers, normal breathing until the lungs are full of oxygen",
          "route": "Inhaled",
          "source": "nimma01",
          "quote": "normal breathing of oxygen for 3-5 min achieves optimal oxygenation of the lungs"
        },
        "duration": {
          "value": "about 90 seconds on air, 4 to 5 minutes after pure oxygen",
          "unit": "-",
          "studied": "the body’s stores without breathing, general statement in a review",
          "source": "oaOxygen",
          "quote": "can result in hypoxemia within about 90 seconds",
          "also": [
            {
              "source": "oaOxygen",
              "quote": "delaying the onset of hypoxemia during apnea to 4 to 5 minutes."
            }
          ]
        },
        "half_life": {
          "value": "does not apply",
          "note": [
            "The body uses oxygen up all the time, so no level in the blood halves as a drug’s does."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "Oxygen is consumed by the cells and not cleared from the blood. How fast depends on the work they do."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "Oxygen is carried on hemoglobin and used on arrival, and it does not spread out as a drug does."
          ]
        },
        "protein_binding": {
          "value": "almost all on hemoglobin, less than 2% dissolved in plasma",
          "unit": "-",
          "studied": "general statement in a review",
          "source": "oaOxygen",
          "quote": "Most oxygen is carried by hemoglobin, with less than 2% dissolved in the plasma."
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Oxygen is a neutral gas and neither an acid nor a base."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "MAC measures anesthetics, and oxygen at normal pressure is not one."
          ]
        },
        "blood_gas": {
          "value": "not found",
          "note": [
            "The product documents and two OpenAnesthesia summaries give no such figure. Most of the oxygen in blood is bound to hemoglobin and not dissolved, so the figure would say little."
          ]
        },
        "metabolism": {
          "value": "used in the mitochondria to make energy",
          "unit": "-",
          "studied": "general statement in the Swedish product document",
          "source": "spcOxygen",
          "quote": "The final target for the oxygen is the mitochondria in the individual cells"
        },
        "elimination": {
          "value": "as carbon dioxide through the lungs and water through the kidneys",
          "unit": "-",
          "studied": "general statement in the Swedish product document",
          "source": "spcOxygen",
          "quote": "Water from energy production will be eliminated by the renal route.",
          "also": [
            {
              "source": "spcOxygen",
              "quote": "exhaled by the lungs."
            }
          ]
        },
        "target": {
          "value": "the last step of the electron transport chain in the mitochondria",
          "unit": "-",
          "studied": "general statement in a review",
          "source": "oaOxygen",
          "quote": "Oxygen acts as the terminal electron acceptor in the mitochondrial electron transport chain"
        }
      },
      "organs": {
        "heart": {
          "value": "output about 10% lower with more oxygen than needed",
          "unit": "-",
          "direction": "organ",
          "studied": "healthy volunteers",
          "source": "smit18",
          "quote": "healthy volunteers (−10.2%, 95% confidence interval (CI) −12.9% to −7.3%)"
        },
        "lungs": {
          "value": "5.6% of the lung area collapsed after pure oxygen, 0.6% after a lower concentration",
          "unit": "-",
          "direction": "organ",
          "studied": "healthy women at the start of anesthesia",
          "source": "edmark03",
          "quote": "(5.6 +/- 3.4% of the total lung area; mean +/- SD), 1.3 +/- 1.2 cm2 (0.6 +/- 0.7%)"
        },
        "brain": {
          "value": "blood flow in the gray matter less than 10% lower",
          "unit": "-",
          "direction": "organ",
          "studied": "volunteers breathing extra oxygen",
          "source": "bulte07",
          "quote": "Reductions in regional perfusion of grey matter were found to occur even at moderate levels of hyperoxia",
          "also": [
            {
              "source": "bulte07",
              "quote": "perfusion changes at all oxygen levels were relatively mild (less than 10%)"
            }
          ]
        },
        "liver": {
          "value": "more blood in the portal vein with pure oxygen",
          "unit": "-",
          "direction": "organ",
          "studied": "rats",
          "source": "hughesOxy04",
          "quote": "breathing 100% oxygen significantly increased portal flow"
        },
        "kidney": {
          "value": "injury in 7.7% with high oxygen and 7.7% with low",
          "unit": "-",
          "direction": "organ",
          "studied": "adults after colorectal surgery",
          "source": "ruetzler20",
          "quote": "with an incidence of 7.7% in the 80% oxygen group and 7.7% in the 30% oxygen group"
        },
        "uterus": {
          "value": "median oxygen pressure in the cord vein 32 against 28.5 mmHg with air",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "mothers given oxygen by mask at a planned cesarean delivery",
          "source": "simonOxy18",
          "quote": "(32 [26.5-36.0] mm Hg) versus RA group (28.5 [22-34.3] mm Hg), p = 0.04)."
        }
      }
    },
    {
      "id": "mivacurium",
      "name": "Mivacurium",
      "class": "Muscle relaxant",
      "route": "Intravenous",
      "plain": "Mivacurium relaxes the muscles for a short operation. An enzyme already in the blood breaks it down, so the relaxation wears off sooner than with most other muscle relaxants.",
      "fields": {
        "onset": {
          "value": "3.3",
          "unit": "minutes to maximum block, range 1.5 to 8.8",
          "studied": "median of study means in 50 adults under an opioid, nitrous oxide and oxygen, one intravenous injection",
          "source": "labMiv",
          "quote": "0.15 [n = 50] 3.3 (1.5-8.8) 13 (6-31) 16 (9-38) 26 (16-41) 26 (15-45)",
          "also": [
            {
              "source": "labMiv",
              "quote": "Table 1. Pharmacodynamic Dose Response During Opioid/Nitrous Oxide/Oxygen Anesthesia"
            },
            {
              "source": "labMiv",
              "quote": "Values shown are medians of means from individual studies (range of individual patient values)."
            }
          ]
        },
        "duration": {
          "value": "16",
          "unit": "minutes to 25% recovery, range 9 to 38",
          "studied": "median of study means in 50 adults under an opioid, nitrous oxide and oxygen, one intravenous injection",
          "source": "labMiv",
          "quote": "0.15 [n = 50] 3.3 (1.5-8.8) 13 (6-31) 16 (9-38) 26 (16-41) 26 (15-45)",
          "also": [
            {
              "source": "labMiv",
              "quote": "Table 1. Pharmacodynamic Dose Response During Opioid/Nitrous Oxide/Oxygen Anesthesia"
            },
            {
              "source": "labMiv",
              "quote": "Values shown are medians of means from individual studies (range of individual patient values)."
            }
          ]
        },
        "half_life": {
          "value": "2 for trans-trans, 1.8 for cis-trans and 53 for cis-cis",
          "unit": "minutes",
          "studied": "mean elimination half-lives in 18 adults under opioid, nitrous oxide and oxygen anesthesia",
          "source": "labMiv",
          "quote": "Stereoisomer Pharmacokinetic Parameters* of Mivacurium in ASA Physical Status I-II Adult Patients† [n = 18] During",
          "also": [
            {
              "source": "labMiv",
              "quote": "Opioid/Nitrous Oxide/Oxygen Anesthesia Parameter trans-trans isomer cis-trans isomer Elimination Half-life (t½ min) 2 (1-3.6) 1.8 (0.8-4.8)"
            },
            {
              "source": "labMiv",
              "quote": "* Values shown are mean (range)."
            },
            {
              "source": "labMiv",
              "quote": "The CL of the less potent cis-cis isomer is not dependent on plasma cholinesterase."
            },
            {
              "source": "labMiv",
              "quote": "The mean ± S.D."
            },
            {
              "source": "labMiv",
              "quote": "CL was 4.6 ± 1.1 mL/min/kg and t½ was 53 ± 20 minutes"
            },
            {
              "source": "labMiv",
              "quote": "in the 18 healthy surgical patients whose data are displayed in Table 3."
            }
          ]
        },
        "clearance": {
          "value": "53 for trans-trans, 99 for cis-trans and 4.6 for cis-cis",
          "unit": "mL/min/kg",
          "studied": "mean plasma clearance in 18 adults under opioid, nitrous oxide and oxygen anesthesia",
          "source": "labMiv",
          "quote": "Stereoisomer Pharmacokinetic Parameters* of Mivacurium in ASA Physical Status I-II Adult Patients† [n = 18] During Opioid/Nitrous Oxide/Oxygen Anesthesia Parameter trans-trans isomer cis-trans isomer",
          "also": [
            {
              "source": "labMiv",
              "quote": "Plasma Clearance (mL/min/kg) 53 (26-98) 99 (44-199) * Values shown are mean (range)."
            },
            {
              "source": "labMiv",
              "quote": "The CL of the less potent cis-cis isomer is not dependent on plasma cholinesterase."
            },
            {
              "source": "labMiv",
              "quote": "The mean ± S.D."
            },
            {
              "source": "labMiv",
              "quote": "CL was 4.6 ± 1.1 mL/min/kg and t½ was 53 ± 20 minutes"
            },
            {
              "source": "labMiv",
              "quote": "in the 18 healthy surgical patients whose data are displayed in Table 3."
            }
          ]
        },
        "volume_of_distribution": {
          "value": "147 for trans-trans, 276 for cis-trans and 335 for cis-cis",
          "unit": "mL/kg",
          "studied": "means in 18 adults under opioid, nitrous oxide and oxygen anesthesia, terminal phase for the first two",
          "source": "labMiv",
          "quote": "Stereoisomer Pharmacokinetic Parameters* of Mivacurium in ASA Physical Status I-II Adult Patients† [n = 18] During Opioid/Nitrous Oxide/Oxygen Anesthesia Parameter trans-trans isomer cis-trans isomer",
          "also": [
            {
              "source": "labMiv",
              "quote": "Volume of Distribution (mL/kg) 147 (67-254) 276 (79-772)"
            },
            {
              "source": "labMiv",
              "quote": "* Values shown are mean (range). † Ages 31 to 48 years. ‡ Volume of distribution during the terminal elimination phase."
            },
            {
              "source": "labMiv",
              "quote": "The volume of distribution of cis- cis isomers is also small and averaged 335 mL/kg (range"
            },
            {
              "source": "labMiv",
              "quote": "192 to 523) in the 18 healthy surgical patients whose data are displayed in Table 3."
            }
          ]
        },
        "protein_binding": {
          "value": "not determined",
          "unit": "-",
          "studied": "the label states that the measurement could not be made",
          "source": "labMiv",
          "quote": "The protein binding of mivacurium has not been determined due to its rapid hydrolysis by plasma cholinesterase.",
          "note": [
            "no figure exists to rank, so no compare is given"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "the label prints no pKa"
          ]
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
          "value": "enzymatic hydrolysis by plasma cholinesterase",
          "unit": "-",
          "studied": "adults, label mechanism statement",
          "source": "labMiv",
          "quote": "Enzymatic hydrolysis by plasma cholinesterase is the primary mechanism for inactivation of mivacurium"
        },
        "elimination": {
          "value": "renal and biliary excretion of the metabolites; excretion of unchanged drug is minor",
          "unit": "-",
          "studied": "adults, label statement",
          "source": "labMiv",
          "quote": "Renal and biliary excretion of unchanged mivacurium are minor elimination pathways;",
          "also": [
            {
              "source": "labMiv",
              "quote": "urine and bile are important elimination pathways for the two metabolites."
            }
          ]
        },
        "target": {
          "value": "cholinergic receptors on the motor end-plate, competitive antagonist",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labMiv",
          "quote": "MIVACRON (a mixture of three stereoisomers) binds competitively to cholinergic receptors on the motor end-plate"
        }
      },
      "organs": {
        "heart": {
          "value": "minimal change in blood pressure or heart rate after lower doses, with brief falls in pressure possible after higher ones",
          "unit": "-",
          "direction": "organ",
          "studied": "adults under an opioid, nitrous oxide and oxygen, rapid intravenous injection",
          "source": "labMiv",
          "quote": "is associated with minimal changes in mean arterial blood pressure (MAP) or heart rate (HR)",
          "also": [
            {
              "source": "labMiv",
              "quote": "with transient decreases in MAP and increases in HR in some patients."
            },
            {
              "source": "labMiv",
              "quote": "to ASA Physical Status I-II patients during opioid/nitrous oxide/oxygen anesthesia is associated with minimal changes in mean arterial blood pressure (MAP)"
            }
          ]
        },
        "lungs": {
          "value": "narrowed airways, wheezing and low blood oxygen, each reported in under 1%",
          "unit": "-",
          "direction": "organ",
          "studied": "adverse reactions on the US label",
          "source": "labMiv",
          "quote": "Bronchospasm, wheezing, hypoxemia",
          "also": [
            {
              "source": "labMiv",
              "quote": "Incidence Less Than 1%"
            }
          ]
        },
        "brain": {
          "value": "no known effect on consciousness, pain threshold or cerebration",
          "unit": "-",
          "studied": "adults, label warning",
          "source": "labMiv",
          "quote": "MIVACRON has no known effect on consciousness, pain threshold, or cerebration.",
          "direction": "organ"
        },
        "liver": {
          "value": "effective block about three times as long as with normal liver function",
          "unit": "-",
          "direction": "drug",
          "studied": "end-stage liver failure",
          "source": "mivaUk",
          "quote": "Dose in Patients with Reduced Hepatic Function In patients with end-stage liver failure the clinically effective duration of block produced by 0.15 mg/kg is approximately",
          "also": [
            {
              "source": "mivaUk",
              "quote": "three times longer than in patients with normal hepatic function."
            }
          ]
        },
        "kidney": {
          "value": "effective block about one and a half times as long as with normal kidney function",
          "unit": "-",
          "direction": "drug",
          "studied": "end-stage kidney failure",
          "source": "mivaUk",
          "quote": "Dose in Patients with Reduced Renal Function In patients with end-stage renal failure the clinically effective duration of block produced by 0.15 mg/kg is approximately",
          "also": [
            {
              "source": "mivaUk",
              "quote": "1.5 times longer than in patients with normal renal function."
            }
          ]
        },
        "uterus": {
          "value": "lower plasma cholinesterase required changes to the infusion rate",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "cesarean delivery",
          "source": "mivaUk",
          "quote": "Mivacurium has been used to maintain neuromuscular block during Caesarean section, but due to",
          "also": [
            {
              "source": "mivaUk",
              "quote": "the reduced levels of plasma cholinesterase, dosage adjustments to the infusion rate were necessary."
            }
          ]
        }
      }
    },
    {
      "id": "cisatracurium",
      "name": "Cisatracurium",
      "class": "Muscle relaxant",
      "route": "Intravenous",
      "plain": "Cisatracurium relaxes the muscles for a breathing tube and for surgery. Most of it falls apart on its own in the body, so it still wears off when the liver and kidneys are failing.",
      "fields": {
        "iv_bolus_onset": {
          "value": "5",
          "unit": "minutes to maximum block",
          "studied": "median of study means, 98 adults under an opioid, nitrous oxide and oxygen, at twice the ED95. Individual range 1.2 to 17.2",
          "route": "Intravenous",
          "source": "hosCis",
          "quote": "Adults 0.1 mg/kg (2 × ED 95 ) (n § = 98) 3.3 (1.0–8.7) 5 (1.2–17.2) 33 (15–51) 42 (22–63)",
          "also": [
            {
              "source": "hosCis",
              "quote": "Values shown are the median values from the means from individual studies."
            },
            {
              "source": "hosCis",
              "quote": "Time to Maximum Block in minutes"
            }
          ]
        },
        "iv_bolus_duration": {
          "value": "42",
          "unit": "minutes to 25% recovery",
          "studied": "median of study means, 98 adults under an opioid, nitrous oxide and oxygen, at twice the ED95. Individual range 22 to 63",
          "route": "Intravenous",
          "source": "hosCis",
          "quote": "Adults 0.1 mg/kg (2 × ED 95 ) (n § = 98) 3.3 (1.0–8.7) 5 (1.2–17.2) 33 (15–51) 42 (22–63)",
          "also": [
            {
              "source": "hosCis",
              "quote": "Values shown are the median values from the means from individual studies."
            },
            {
              "source": "hosCis",
              "quote": "5% Recovery in minutes 25% Recovery † in minutes"
            }
          ]
        },
        "half_life": {
          "value": "22",
          "unit": "minutes",
          "studied": "healthy surgical patients after one intravenous injection, two-compartment model",
          "source": "hosCis",
          "quote": "with an elimination half-life (t ½ β) of 22 minutes, a plasma clearance (CL) of 4.57 mL/min/kg,"
        },
        "clearance": {
          "value": "4.57",
          "unit": "mL/min/kg",
          "studied": "healthy men without obesity, aged 19 to 64, under opioid anesthesia",
          "source": "hosCis",
          "quote": "a plasma clearance (CL) of 4.57 mL/min/kg, and a volume of distribution at steady state (V ss ) of 145 mL/kg.",
          "also": [
            {
              "source": "hosCis",
              "quote": "Healthy male non-obese patients 19–64 years of age with creatinine clearance values greater than 70 mL/minute"
            }
          ],
          "compare": {
            "n": 4.57,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.145",
          "unit": "L/kg at steady state",
          "studied": "healthy surgical patients aged 19 to 64 under opioid anesthesia. The label gives it as 145 mL/kg",
          "source": "hosCis",
          "quote": "The V ss was equal to 145 mL/kg (Table 6) in healthy 19- to 64-year-old surgical patients receiving opioid anesthesia.",
          "compare": {
            "n": 0.145,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "not successfully studied",
          "unit": "-",
          "studied": "the drug breaks down too fast at the body’s normal acidity",
          "source": "hosCis",
          "quote": "The binding of cisatracurium to plasma proteins has not been successfully studied due to its rapid degradation at physiologic pH."
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the US label, the UK product characteristics or the PubChem record for cisatracurium."
          ]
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
          "value": "about 80% of clearance by Hofmann elimination, the rest by kidneys and liver",
          "unit": "-",
          "studied": "healthy surgical patients, from a compartment model",
          "source": "labNbx",
          "quote": "The compartmental PK modeling suggests that approximately 80% of the cisatracurium CL is accounted for by Hofmann elimination",
          "also": [
            {
              "source": "labNbx",
              "quote": "and the remaining 20% by renal and hepatic elimination."
            }
          ]
        },
        "elimination": {
          "value": "95% of a labeled dose in urine and 4% in feces, less than 10% as unchanged drug in urine",
          "unit": "-",
          "studied": "six healthy men",
          "source": "hosCis",
          "quote": "95% of the dose was recovered in the urine (mostly as conjugated metabolites) and 4% in the feces;",
          "also": [
            {
              "source": "hosCis",
              "quote": "less than 10% of the dose was excreted as unchanged parent drug in the urine."
            },
            {
              "source": "hosCis",
              "quote": "Following 14 C-cisatracurium administration to 6 healthy male patients"
            }
          ]
        },
        "target": {
          "value": "cholinergic receptors on the motor end-plate, competitive antagonist of acetylcholine",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labNbx",
          "quote": "NIMBEX binds competitively to cholinergic receptors on the motor end-plate to antagonize the action of acetylcholine,",
          "also": [
            {
              "source": "labNbx",
              "quote": "This action is antagonized by acetylcholinesterase inhibitors such as neostigmine."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "no dose-related effect on mean arterial pressure or heart rate across the doses studied",
          "unit": "-",
          "studied": "healthy adults and patients with serious cardiovascular disease, intravenous over 5 to 10 seconds, 0.1 to 0.4 mg/kg",
          "source": "labNbx",
          "quote": "NIMBEX had no dose-related effects on mean arterial blood pressure (MAP) or heart rate (HR)",
          "also": [
            {
              "source": "labNbx",
              "quote": "following doses ranging from 0.1 mg/kg to 0.4 mg/kg, administered over 5 to 10 seconds, in healthy adult patients"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "bronchospasm in 0.2 percent of surgical patients in clinical trials",
          "unit": "-",
          "studied": "surgical patients in clinical trials, label adverse reaction table",
          "source": "labNbx",
          "quote": "Bronchospasm 0.2%",
          "also": [
            {
              "source": "labNbx",
              "quote": "One patient experienced bronchospasm."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "the metabolite laudanosine caused cerebral excitatory effects in animals at higher doses; the human relationship is not established",
          "unit": "-",
          "studied": "several animal species for the excitatory effects; humans for the statement that no relationship is established",
          "source": "labNbx",
          "quote": "cerebral excitatory effects when administered to several animal species.",
          "also": [
            {
              "source": "labNbx",
              "quote": "The relationship between CNS excitation and laudanosine concentrations in humans has not been established"
            }
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "half-life 24.4 minutes in liver transplant patients against 23.5 minutes in healthy adults; recovery profile unchanged",
          "unit": "-",
          "studied": "liver transplant patients against healthy adults, Table 8; the first figure is the transplant group, the second the healthy group",
          "source": "labNbx",
          "quote": "Elimination Half-Life (t½β, min) 24.4 ± 2.9 23.5 ± 3.5",
          "also": [
            {
              "source": "labNbx",
              "quote": "The recovery profile of NIMBEX is unchanged in the presence of renal or hepatic failure,"
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "half-life 29.4 minutes in healthy adults against 32.3 minutes in end-stage renal disease; no clinically significant change in recovery",
          "unit": "-",
          "studied": "healthy adults against patients with end-stage renal disease, Table 9; the first figure is the healthy group, the second the ESRD group",
          "source": "labNbx",
          "quote": "Elimination Half-Life (t½β, min) 29.4 ± 4.1 32.3 ± 6.3",
          "also": [
            {
              "source": "labNbx",
              "quote": "There was no clinically significant alteration in the recovery profile of NIMBEX in patients with renal impairment."
            }
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "not enough data in pregnant women, no fetal harm in rats",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "no clinical trial data in pregnant women. The animal finding is from rats",
          "source": "hosCis",
          "quote": "There are no available clinical trial data on cisatracurium use in pregnancy",
          "also": [
            {
              "source": "hosCis",
              "quote": "Neither of these studies revealed maternal or fetal toxicity or malformations."
            }
          ]
        }
      }
    },
    {
      "id": "tetracaine",
      "name": "Tetracaine",
      "class": "Local anesthetic",
      "route": "Spinal injection, eye drops",
      "plain": "Tetracaine numbs part of the body by blocking its nerves. Injected into the spinal fluid it can numb the lower half of the body for a few hours, and as drops it numbs the surface of the eye for a few minutes.",
      "fields": {
        "onset": {
          "value": "full effect within 10 to 20",
          "unit": "seconds",
          "studied": "people given drops of the 0.5% solution in the eye",
          "route": "Eye drops",
          "source": "tetEye",
          "quote": "The maximum effect is achieved within 10–20 seconds after instillation, with efficacy lasting 10–20 minutes."
        },
        "duration": {
          "value": "up to 2 or 3 hours or longer after a spinal injection, and 10 to 20 minutes in the eye",
          "unit": "-",
          "studied": "people given the 1% injection intrathecally without a vasoconstrictor, or drops of the 0.5% solution in the eye",
          "route": "Intrathecal injection or eye drops",
          "source": "dmTtc",
          "quote": "the duration is prolonged (up to two or three hours or longer of surgical anesthesia).",
          "also": [
            {
              "source": "tetEye",
              "quote": "with efficacy lasting 10–20 minutes."
            }
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The labels of Kovanaze nasal spray and Pliaglis cream say that no half-life could be set, because the drug breaks down too fast in the blood."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "The labels of Kovanaze nasal spray and Pliaglis cream say that no clearance could be set, because the drug breaks down too fast in the blood."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "The label of Pliaglis cream says that it has not been determined, because the drug breaks down too fast in the blood."
          ]
        },
        "protein_binding": {
          "value": "75 to 85",
          "unit": "percent bound",
          "studied": "plasma, as the label of Kovanaze nasal spray reports it",
          "source": "tetKov",
          "quote": "Plasma protein binding of tetracaine has been reported to be 75% to 85%."
        },
        "pka": {
          "value": "8.5",
          "unit": "-",
          "studied": "the molecule itself, on the UK label of the eye drops",
          "source": "tetUk",
          "quote": "Tetracaine is a weak base (pK a 8.5)"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected or topical drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected or topical drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "split by esterases in plasma and other tissues to p-butylaminobenzoic acid and dimethylaminoethanol",
          "unit": "-",
          "studied": "label statement on the nasal spray with oxymetazoline",
          "source": "tetKov",
          "quote": "cleaved by esterases in plasma and other tissues to PBBA and dimethylaminoethanol.",
          "also": [
            {
              "source": "tetKov",
              "quote": "The primary metabolite of tetracaine, p- butylaminobenzoic acid (PBBA)"
            }
          ]
        },
        "elimination": {
          "value": "drug that has not been broken down leaves in urine",
          "unit": "-",
          "studied": "statement on the UK label of the eye drops",
          "source": "tetUk",
          "quote": "Unmetabolised drug is excreted in the urine."
        },
        "target": {
          "value": "voltage-gated sodium channels of nerves",
          "unit": "-",
          "studied": "label statement on how the eye drops work",
          "source": "tetEye",
          "quote": "Tetracaine blocks sodium ion channels required for the initiation and conduction of neuronal impulses"
        }
      },
      "organs": {
        "heart": {
          "value": "the heart muscle weakens at toxic blood levels, and the heart may stop",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on systemic reactions to the spinal injection",
          "source": "dmTtc",
          "quote": "Cardiovascular system reactions include depression of the myocardium, blood pressure changes (usually hypotension), and cardiac arrest."
        },
        "lungs": {
          "value": "breathing weakens or stops when a block climbs into the upper chest and neck",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on spinal anesthesia",
          "source": "dmTtc",
          "quote": "respiratory impairment or paralysis due to the level of anesthesia extending to the upper thoracic and cervical segments."
        },
        "brain": {
          "value": "nervousness, dizziness, blurred vision or tremor first, then drowsiness and convulsions",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on toxic blood levels",
          "source": "dmTtc",
          "quote": "The first manifestation may be nervousness, dizziness, blurred vision, or tremors, followed by drowsiness, convulsions"
        },
        "liver": {
          "value": "severe liver disease may bring toxic blood levels, because the drug is broken down poorly",
          "unit": "-",
          "direction": "drug",
          "studied": "label statement on the nasal spray",
          "source": "tetKov",
          "quote": "those patients with severe hepatic disease may be at a greater risk of developing toxic plasma concentrations of tetracaine."
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "The labels of the nasal spray and the skin cream say that people with kidney disease were not studied."
          ]
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "The label of the spinal injection says that the effect on the length of labor has not been studied."
          ]
        }
      }
    },
    {
      "id": "chloroprocaine",
      "name": "Chloroprocaine",
      "class": "Local anesthetic",
      "route": "Injection near nerves, epidural, spinal",
      "plain": "Chloroprocaine numbs part of the body by blocking its nerves. An enzyme in the blood destroys it fast, so the numbness does not last long.",
      "fields": {
        "onset": {
          "value": "usually 6 to 12",
          "unit": "minutes",
          "studied": "people given chloroprocaine for infiltration, a nerve block or an epidural, as the label of Nesacaine sums it up for all strengths",
          "route": "Infiltration, nerve block or epidural",
          "source": "nesNow",
          "quote": "The onset of action with chloroprocaine is rapid (usually within 6 to 12 minutes)"
        },
        "duration": {
          "value": "up to 60",
          "unit": "minutes",
          "studied": "people given chloroprocaine for infiltration, a nerve block or an epidural, depending on the amount and the route, as the label of Nesacaine sums it up",
          "route": "Infiltration, nerve block or epidural",
          "source": "nesNow",
          "quote": "the duration of anesthesia, depending upon the amount used and the route of administration, may be up to 60 minutes."
        },
        "half_life": {
          "value": "3.1 ± 1.6, range 1.5 to 6.4",
          "unit": "minutes, apparent half-life in vivo",
          "studied": "women in labor, measured in their plasma after an epidural",
          "route": "Epidural",
          "source": "chlHalf",
          "quote": "is 3.1 +/- 1.6 min and ranges from 1.5 to 6.4 min.",
          "also": [
            {
              "source": "chlHalf",
              "quote": "after intrapartum epidural anesthesia in obstetric patients."
            }
          ],
          "compare": {
            "n": 0.052,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No clearance found in the labels of Nesacaine, Clorotekal and Iheezo or in three studies of blood levels."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No volume of distribution found in the labels of Nesacaine, Clorotekal and Iheezo or in three studies of blood levels."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "The labels discuss protein binding of local anesthetics in general, and no figure for chloroprocaine was found there or in three reviews."
          ]
        },
        "pka": {
          "value": "8.7",
          "unit": "-",
          "studied": "the molecule itself, in a table of a review",
          "source": "navOld",
          "quote": "2-chloroprocaine ester 8.7"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "split in plasma by the enzyme pseudocholinesterase",
          "unit": "-",
          "studied": "label statement for all routes",
          "source": "nesNow",
          "quote": "Chloroprocaine is rapidly metabolized in plasma by hydrolysis of the ester linkage by pseudocholinesterase."
        },
        "elimination": {
          "value": "mostly in urine, as the breakdown product 2-chloro-4-aminobenzoic acid",
          "unit": "-",
          "studied": "volunteers after an intravenous infusion and women in labor after an epidural",
          "source": "chlUrine",
          "quote": "Most of the metabolite was recovered in urine.",
          "also": [
            {
              "source": "chlUrine",
              "quote": "volunteers who received chloroprocaine by intravenous infusion or from obstetric patients who had epidural anesthesia during labor and delivery."
            }
          ]
        },
        "target": {
          "value": "sodium channels, without preference for one type",
          "unit": "-",
          "studied": "review of drugs that block sodium channels",
          "source": "navLam",
          "quote": "Chloroprocaine Ester Non-selective",
          "also": [
            {
              "source": "navLam",
              "quote": "Current sodium channel inhibitors are categorized into three primary classes: local anesthetics, antiarrhythmics, and anticonvulsants"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "conduction and excitability depressed at toxic blood levels",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on systemic toxicity after any injection",
          "source": "nesNow",
          "quote": "toxic blood concentrations depress cardiac conduction and excitability, which may lead to atrioventricular block and ultimately to cardiac arrest."
        },
        "lungs": {
          "value": "breathing weakened when a spinal block reaches the breathing muscles and the diaphragm",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on a high block after the 1% intrathecal solution",
          "source": "cloroLab",
          "quote": "Respiratory depression is induced by the block of the respiratory musculature and the diaphragm."
        },
        "brain": {
          "value": "restlessness and tremors at toxic blood levels, which may progress to convulsions",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on systemic toxicity after any injection",
          "source": "nesNow",
          "quote": "Apparent central stimulation may be manifested as restlessness, tremors and shivering, which may progress to convulsions."
        },
        "liver": {
          "value": "toxic reactions may be more likely, because the liver makes the enzyme that breaks the drug down",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with advanced liver disease",
          "source": "cloroLab",
          "quote": "the risk of toxic reactions might be greater in patients with advanced hepatic disease"
        },
        "kidney": {
          "value": "toxic reactions may be more likely, because the drug and its breakdown products leave through the kidney",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with impaired kidney function",
          "source": "nesNow",
          "quote": "the risk of toxic reactions to this drug may be greater in patients with impaired renal function.",
          "also": [
            {
              "source": "nesNow",
              "quote": "This drug and its metabolites are known to be substantially excreted by the kidney"
            }
          ]
        },
        "uterus": {
          "value": "no significant effect on contractions",
          "unit": "-",
          "direction": "organ",
          "studied": "19 women in labor with a 0.75% epidural infusion",
          "source": "chlLabor",
          "quote": "None of the three local anesthetics used had any significant effect on baseline fetal heart rate or uterine activity.",
          "also": [
            {
              "source": "chlLabor",
              "quote": "followed by an infusion of 0.75% at a rate of 27 ml/hr."
            }
          ]
        }
      }
    },
    {
      "id": "mepivacaine",
      "name": "Mepivacaine",
      "class": "Local anesthetic",
      "route": "Injection near nerves, epidural, dental infiltration",
      "plain": "Mepivacaine is an injected numbing drug used by dentists and for nerve blocks. It works without epinephrine and usually lasts long enough for an operation of two hours or so.",
      "fields": {
        "onset": {
          "value": "0.5 to 2 in the upper jaw, 1 to 4 in the lower jaw",
          "unit": "minutes",
          "studied": "dental patients given the 3% solution or the 2% solution with levonordefrin, as the dental label sums it up",
          "route": "Dental injection",
          "source": "dmMepDent",
          "quote": "The onset of action is rapid (30 to 120 seconds in the upper jaw; 1 to 4 minutes in the lower jaw)"
        },
        "duration": {
          "value": "2 to 2.5",
          "unit": "hours of surgery",
          "studied": "people given the 1 to 2% solution by infiltration, nerve block or epidural, as the label sums it up for all of them",
          "route": "Infiltration, nerve block or epidural",
          "source": "polNow",
          "quote": "Mepivacaine will normally provide anesthesia which is adequate for 2 to 2 1/2 hours of surgery."
        },
        "half_life": {
          "value": "1.9 to 3.2 in adults, 8.7 to 9 in newborns",
          "unit": "hours",
          "studied": "adults and newborns, label statement that does not name the route",
          "source": "polNow",
          "quote": "The half-life of POLOCAINE-MPF in adults is 1.9 to 3.2 hours and in neonates 8.7 to 9 hours."
        },
        "clearance": {
          "value": "0.79 and 0.35",
          "unit": "L/min, for the R and S mirror image forms",
          "studied": "10 healthy volunteers after an intravenous infusion of the mixture",
          "route": "Intravenous",
          "source": "burm97",
          "quote": "(total plasma clearance [CL] = 0.79 +/- 0.12 L/min; volume of distribution at steady state [VSS] = 103 +/- 14 L)",
          "also": [
            {
              "source": "burm97",
              "quote": "those of S(+)-mepivacaine (CL = 0.35 +/- 0.06 L/min; Vss = 57 +/- 7 L"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "103 and 57",
          "unit": "L at steady state, for the R and S mirror image forms",
          "studied": "10 healthy volunteers after an intravenous infusion of the mixture",
          "route": "Intravenous",
          "source": "burm97",
          "quote": "(total plasma clearance [CL] = 0.79 +/- 0.12 L/min; volume of distribution at steady state [VSS] = 103 +/- 14 L)",
          "also": [
            {
              "source": "burm97",
              "quote": "those of S(+)-mepivacaine (CL = 0.35 +/- 0.06 L/min; Vss = 57 +/- 7 L"
            }
          ]
        },
        "protein_binding": {
          "value": "about 75",
          "unit": "percent bound",
          "studied": "human plasma, label statement",
          "source": "polNow",
          "quote": "Mepivacaine is approximately 75% bound to plasma proteins.",
          "compare": {
            "n": 75,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.6",
          "unit": "-",
          "studied": "the molecule itself, in a table of a review",
          "source": "navOld",
          "quote": "Mepivacaine amide 7.6"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Mepivacaine is injected, so it has no minimum alveolar concentration."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Mepivacaine is injected and not breathed in as a vapor."
          ]
        },
        "metabolism": {
          "value": "broken down by the liver, not by enzymes in the blood",
          "unit": "-",
          "studied": "label statement, with no group named",
          "source": "polNow",
          "quote": "The liver is the principal site of metabolism, with over 50% of the administered dose being excreted into the bile as metabolites.",
          "also": [
            {
              "source": "polNow",
              "quote": "Mepivacaine is not detoxified by the circulating plasma esterases."
            }
          ]
        },
        "elimination": {
          "value": "through the kidney, with 5 to 10% as unchanged drug",
          "unit": "-",
          "studied": "label statement, with no group named",
          "source": "polNow",
          "quote": "The principal route of excretion is via the kidney.",
          "also": [
            {
              "source": "polNow",
              "quote": "with only a small percentage of the anesthetic (5 to 10%) being excreted unchanged in the urine."
            }
          ]
        },
        "target": {
          "value": "sodium channels",
          "unit": "-",
          "studied": "review of drugs that block sodium channels",
          "source": "navLam",
          "quote": "The local anesthetics include lidocaine, bupivacaine, ropivacaine, levobupivacaine, mepivacaine, prilocaine, procaine, tetracaine, and chloroprocaine.",
          "also": [
            {
              "source": "navLam",
              "quote": "Current sodium channel inhibitors are categorized into three primary classes: local anesthetics, antiarrhythmics, and anticonvulsants"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "conduction and strength of the heartbeat reduced at toxic blood levels",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on systemic toxicity after any injection",
          "source": "polNow",
          "quote": "toxic blood concentrations depress cardiac conduction and excitability, which may lead to atrioventricular block and ultimately to cardiac arrest.",
          "also": [
            {
              "source": "polNow",
              "quote": "myocardial contractility is depressed and peripheral vasodilation occurs"
            }
          ]
        },
        "lungs": {
          "value": "breathing may fail in severe poisoning and when a block climbs too high",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on systemic toxicity and on accidental injection into the spinal fluid",
          "source": "polNow",
          "quote": "central nervous system or cardiorespiratory depression and coma, progressing ultimately to respiratory arrest.",
          "also": [
            {
              "source": "polNow",
              "quote": "respiratory paralysis or underventilation due to cephalad extension of the motor level of anesthesia have occurred."
            }
          ]
        },
        "brain": {
          "value": "restlessness, tremors and shivering at toxic blood levels, going on to convulsions",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on systemic toxicity after any injection",
          "source": "polNow",
          "quote": "restlessness, tremors, and shivering, progressing to convulsions"
        },
        "liver": {
          "value": "slower breakdown and a higher risk of toxic levels",
          "unit": "-",
          "direction": "drug",
          "studied": "people with severe liver disease, label statement",
          "source": "polNow",
          "quote": "Patients with severe hepatic impairment, because of their inability to metabolize local anesthetics normally, are at a greater risk of developing toxic plasma concentrations"
        },
        "kidney": {
          "value": "unwanted effects may be more likely, because much of the drug leaves through the kidney",
          "unit": "-",
          "direction": "drug",
          "studied": "people with kidney disease, label statement",
          "source": "polNow",
          "quote": "Mepivacaine is known to be substantially excreted by the kidney,",
          "also": [
            {
              "source": "polNow",
              "quote": "and the risk of adverse reactions to this drug may be greater in patients with renal impairment."
            }
          ]
        },
        "uterus": {
          "value": "contractions may change",
          "unit": "-",
          "direction": "organ",
          "studied": "women given an epidural, caudal, paracervical or pudendal block with local anesthetics, label statement",
          "source": "polNow",
          "quote": "Epidural, paracervical, caudal, or pudendal anesthesia may alter the forces of parturition through changes in uterine contractility or maternal expulsive efforts."
        }
      }
    },
    {
      "id": "prilocaine",
      "name": "Prilocaine",
      "class": "Local anesthetic",
      "route": "Injection near nerves, dental infiltration, on the skin in a cream",
      "plain": "Prilocaine numbs teeth and gums when a dentist injects it, and it is one of the two drugs in a cream that numbs skin before a needle. One of its breakdown products can change hemoglobin so that it no longer carries oxygen, and small babies are more at risk.",
      "fields": {
        "onset": {
          "value": "under 2 for infiltration, under 3 for a nerve block in the lower jaw",
          "unit": "minutes, on average",
          "studied": "dental patients given the 4% solution without epinephrine",
          "route": "Dental injection",
          "source": "citNow",
          "quote": "the time of onset of anesthesia averages less than 2 minutes",
          "also": [
            {
              "source": "citNow",
              "quote": "averages less than three minutes with an average duration of soft tissue anesthesia of approximately 2 1/2 hours."
            }
          ]
        },
        "duration": {
          "value": "about 2 after infiltration, about 2.5 after a nerve block in the lower jaw",
          "unit": "hours of numb lips and gums, on average",
          "studied": "dental patients given the 4% solution without epinephrine",
          "route": "Dental injection",
          "source": "citNow",
          "quote": "with an average duration of soft tissue anesthesia of approximately 2 hours.",
          "also": [
            {
              "source": "citNow",
              "quote": "with an average duration of soft tissue anesthesia of approximately 2 1/2 hours."
            }
          ]
        },
        "half_life": {
          "value": "about 10 to 150, mean 70",
          "unit": "minutes",
          "studied": "13 people, reported on the label of the lidocaine and prilocaine cream",
          "source": "dmEmla",
          "quote": "The elimination half-life of prilocaine is approximately 10 to 150 minutes (mean 70, ±48 SD, n=13)."
        },
        "clearance": {
          "value": "38, range 18 to 64",
          "unit": "mL/kg/min",
          "studied": "13 people, reported on the label of the lidocaine and prilocaine cream",
          "source": "dmEmla",
          "quote": "The systemic clearance is 18 to 64 mL/min/kg (mean 38, ±15 SD, n=13).",
          "also": [
            {
              "source": "dmEmla",
              "quote": "The elimination half-life of prilocaine is approximately 10 to 150 minutes (mean 70, ±48 SD, n=13)."
            }
          ],
          "compare": {
            "n": 38,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "2.6, range 0.7 to 4.4",
          "unit": "L/kg at steady state",
          "studied": "13 people given the drug intravenously, reported on the label of the lidocaine and prilocaine cream",
          "route": "Intravenous",
          "source": "dmEmla",
          "quote": "When each drug is administered intravenously, the steady-state volume of distribution is",
          "also": [
            {
              "source": "dmEmla",
              "quote": "is 0.7 to 4.4 L/kg (mean 2.6, ±1.3 SD, n=13) for prilocaine."
            }
          ],
          "compare": {
            "n": 2.6,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "55",
          "unit": "percent bound",
          "studied": "plasma, label statement, and binding may change with the concentration",
          "source": "citNow",
          "quote": "it is 55% protein bound.",
          "also": [
            {
              "source": "citNow",
              "quote": "the plasma binding of prilocaine may be dependent on drug concentration."
            }
          ],
          "compare": {
            "n": 55,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.89",
          "unit": "-",
          "studied": "the molecule itself, on the label of the dental gel",
          "source": "dmOraqix",
          "quote": "The pKa of prilocaine is 7.89."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Prilocaine is injected or put on the skin, so it has no minimum alveolar concentration."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Prilocaine is not breathed in as a vapor."
          ]
        },
        "metabolism": {
          "value": "broken down in the liver and the kidney, not by enzymes in the blood plasma",
          "unit": "-",
          "studied": "label statement, with no group named",
          "source": "citNow",
          "quote": "Prilocaine is metabolized in both the liver and the kidney and excreted via the kidney.",
          "also": [
            {
              "source": "citNow",
              "quote": "It is not metabolized by plasma esterases."
            },
            {
              "source": "citNow",
              "quote": "Hydrolysis of prilocaine by amidases yields ortho-toluidine"
            }
          ]
        },
        "elimination": {
          "value": "through the kidney",
          "unit": "-",
          "studied": "label statement, with no group named",
          "source": "citNow",
          "quote": "Prilocaine is metabolized in both the liver and the kidney and excreted via the kidney."
        },
        "target": {
          "value": "sodium channels",
          "unit": "-",
          "studied": "label of the dental gel with lidocaine and prilocaine",
          "source": "dmOraqix",
          "quote": "Both lidocaine and prilocaine block sodium ion channels required for the initiation and conduction of neuronal impulses"
        }
      },
      "organs": {
        "heart": {
          "value": "slow heartbeat, low blood pressure and collapse at high blood levels",
          "unit": "-",
          "direction": "organ",
          "studied": "dental patients, label statement on systemic toxicity",
          "source": "citNow",
          "quote": "Cardiovascular manifestations are usually depressant and are characterized by bradycardia, hypotension, and cardiovascular collapse"
        },
        "lungs": {
          "value": "breathing may weaken and stop in severe poisoning",
          "unit": "-",
          "direction": "organ",
          "studied": "dental patients, label statement on systemic toxicity",
          "source": "citNow",
          "quote": "unconsciousness, respiratory depression, and arrest."
        },
        "brain": {
          "value": "excited or dulled at high blood levels, with twitching, tremors and convulsions in some cases",
          "unit": "-",
          "direction": "organ",
          "studied": "dental patients, label statement on systemic toxicity",
          "source": "citNow",
          "quote": "CNS manifestations are excitatory and/or depressant and may be characterized by",
          "also": [
            {
              "source": "citNow",
              "quote": "twitching, tremors, convulsions, unconsciousness, respiratory depression, and arrest."
            }
          ]
        },
        "liver": {
          "value": "higher risk of toxic blood levels",
          "unit": "-",
          "direction": "drug",
          "studied": "people with severe liver disease, label statement",
          "source": "citNow",
          "quote": "Patients with severe hepatic disease, because of their inability to metabolize local anesthetics normally, are at greater risk of developing toxic plasma concentrations."
        },
        "kidney": {
          "value": "the way the body handles the drug may change",
          "unit": "-",
          "direction": "drug",
          "studied": "people whose kidneys or liver work poorly, label statement",
          "source": "citNow",
          "quote": "hepatic and renal dysfunction may alter prilocaine kinetics."
        },
        "uterus": {
          "value": "the drug crosses the placenta",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "label statement, with no group named",
          "source": "citNow",
          "quote": "Prilocaine crosses the blood-brain and placental barriers, presumably by passive diffusion."
        }
      }
    },
    {
      "id": "articaine",
      "name": "Articaine",
      "class": "Local anesthetic",
      "route": "Injection in the mouth",
      "plain": "Articaine is a numbing injection for teeth and gums, given with epinephrine. Enzymes in the blood take it apart soon after it gets there, so it leaves the body quickly.",
      "fields": {
        "onset": {
          "value": "1 to 9",
          "unit": "minutes",
          "studied": "dental patients given the 4% solution with epinephrine by infiltration or nerve block, as the label sums it up",
          "route": "Dental injection",
          "source": "artiNow",
          "quote": "The onset of anesthesia has been shown to be within 1 to 9 minutes of injection of SEPTOCAINE."
        },
        "duration": {
          "value": "about 1 after infiltration, up to about 2 after a nerve block",
          "unit": "hours of complete numbness",
          "studied": "dental patients given the 4% solution with epinephrine, label statement",
          "route": "Dental injection",
          "source": "artiNow",
          "quote": "Complete anesthesia lasts approximately 1 hour for infiltrations and up to approximately 2 hours for nerve block."
        },
        "half_life": {
          "value": "43.8 with epinephrine 1:100,000, 44.4 with 1:200,000",
          "unit": "minutes",
          "studied": "people given nearly the highest dose of the 4% solution by dental injection, label statement",
          "route": "Dental injection",
          "source": "artiNow",
          "quote": "the elimination half-life was 43.8 minutes and 44.4 minutes for articaine solution containing epinephrine 1:100,000 and 1:200,000, respectively.",
          "also": [
            {
              "source": "artiNow",
              "quote": "Following intraoral administration of a near maximum dose"
            }
          ]
        },
        "clearance": {
          "value": "103",
          "unit": "L/h",
          "studied": "five patients after an epidural injection",
          "route": "Epidural",
          "source": "vree97",
          "quote": "The total body clearance of articaine (103 +/- 57 L h-1)",
          "also": [
            {
              "source": "vree97",
              "quote": "in five patients after epidural administration"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "329",
          "unit": "L, called V beta in the study",
          "studied": "five patients after an epidural injection",
          "route": "Epidural",
          "source": "vree97",
          "quote": "(V beta) are 10 times higher for the parent drug than for the metabolite ((329 +/- 212 L compared with 38.4 +/- 7.5 L, respectively",
          "also": [
            {
              "source": "vree97",
              "quote": "in five patients after epidural administration"
            }
          ]
        },
        "protein_binding": {
          "value": "about 60 to 80",
          "unit": "percent bound",
          "studied": "human albumin and gamma globulins at 37°C in the laboratory, label statement",
          "source": "artiNow",
          "quote": "Approximately 60 to 80% of articaine HCl is bound to human serum albumin and γ-globulins at 37°C in vitro"
        },
        "pka": {
          "value": "7.8",
          "unit": "-",
          "studied": "the molecule itself, on the label",
          "source": "artiNow",
          "quote": "has a partition coefficient in n-octanol/Soerensen buffer (pH 7.35) of 17 and a pKa of 7.8."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Articaine is injected, so it has no minimum alveolar concentration."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Articaine is injected and not breathed in as a vapor."
          ]
        },
        "metabolism": {
          "value": "split by enzymes in the blood plasma into articainic acid, which is inactive, with 5 to 10% handled by liver enzymes in laboratory tests",
          "unit": "-",
          "studied": "label statement, with no group named",
          "source": "artiNow",
          "quote": "Articaine HCl is metabolized by plasma carboxyesterase to its primary metabolite, articainic acid, which is inactive.",
          "also": [
            {
              "source": "artiNow",
              "quote": "In vitro studies show that the human liver microsome P450 isoenzyme system metabolizes approximately 5% to 10% of available articaine"
            }
          ]
        },
        "elimination": {
          "value": "mostly in the urine, 53 to 57% of the dose in the first 24 hours, and very little as unchanged drug",
          "unit": "-",
          "studied": "people given a dental injection, label statement",
          "route": "Dental injection",
          "source": "artiNow",
          "quote": "Articaine is excreted primarily through urine with 53-57% of the administered dose eliminated in the first 24 hours following submucosal administration.",
          "also": [
            {
              "source": "artiNow",
              "quote": "Articaine constitutes only 2% of the total dose excreted in urine."
            }
          ]
        },
        "target": {
          "value": "sodium channels",
          "unit": "-",
          "studied": "rat and human channels in laboratory cells",
          "source": "artiGate",
          "quote": "the open-channel block by articaine was likewise measured in inactivation-deficient hNav1.7 and rNav1.8 Na+ channels",
          "also": [
            {
              "source": "artiGate",
              "quote": "State-dependent block of Na+ channels by articaine via the local anesthetic receptor."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "conduction and excitability reduced at toxic blood levels",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on systemic toxicity",
          "source": "artiNow",
          "quote": "toxic blood concentrations of SEPTOCAINE can depress cardiac conduction and excitability"
        },
        "lungs": {
          "value": "breathing may weaken and stop after an injection into a vessel",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on accidental injection into a vessel",
          "source": "artiNow",
          "quote": "followed by central nervous system or cardiorespiratory depression and coma, progressing ultimately to respiratory arrest."
        },
        "brain": {
          "value": "convulsions, then coma, after an injection into a vessel in some cases",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on accidental injection into a vessel",
          "source": "artiNow",
          "quote": "may be associated with convulsions, followed by central nervous system or cardiorespiratory depression and coma"
        },
        "liver": {
          "value": "effect of liver disease not studied, and caution advised when it is severe",
          "unit": "-",
          "direction": "drug",
          "studied": "people with liver disease, label statement",
          "source": "artiNow",
          "quote": "No studies have been performed in patients with liver impairment, and caution should be used in patients with severe hepatic disease."
        },
        "kidney": {
          "value": "effect of kidney disease not studied",
          "unit": "-",
          "direction": "drug",
          "studied": "people with kidney disease, label statement",
          "source": "artiNow",
          "quote": "No studies have been performed in patients with renal or liver impairment."
        },
        "uterus": {
          "value": "no adequate studies in pregnant women",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "label statement",
          "source": "artiNow",
          "quote": "There are no adequate and well-controlled studies in pregnant women with SEPTOCAINE."
        }
      }
    },
    {
      "id": "benzocaine",
      "name": "Benzocaine",
      "class": "Local anesthetic",
      "route": "On the surface of the mouth and throat",
      "plain": "Benzocaine is the numbing gel, spray or lozenge for a sore mouth or throat. It works fast on the surface and wears off soon, but it can change the blood so that it carries too little oxygen, and it is kept away from children under two.",
      "fields": {
        "onset": {
          "value": "about 30",
          "unit": "seconds",
          "studied": "label statement on Cetacaine, a mixture of 14% benzocaine with butamben and tetracaine, on the lining of the mouth or throat",
          "route": "On the lining of the mouth or throat",
          "source": "dmCet",
          "quote": "The onset of Cetacaine-produced anesthesia is rapid (approximately 30 seconds)"
        },
        "duration": {
          "value": "typically 30 to 60",
          "unit": "minutes",
          "studied": "label statement on Cetacaine, a mixture of 14% benzocaine with butamben and tetracaine, on the lining of the mouth or throat",
          "route": "On the lining of the mouth or throat",
          "source": "dmCet",
          "quote": "the duration of anesthesia is typically 30-60 minutes, when used as directed."
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life in people found in seven US and UK labels or in a search for papers on its blood levels."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No clearance in people found in seven US and UK labels or in a search for papers on its blood levels."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No volume of distribution in people found in seven US and UK labels or in a search for papers on its blood levels."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure found in seven US and UK labels or in a search for papers on its blood levels."
          ]
        },
        "pka": {
          "value": "2.6",
          "unit": "-",
          "studied": "the molecule itself, in a table of a 1977 paper, though a later review says it has no pKa because it is never charged",
          "source": "hilleB",
          "quote": "Benzocaine 2.6 41 41 41 41 oleyl alcohol"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "topical local anaesthetic, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "topical local anaesthetic, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "split mostly by esterases in plasma and less in the liver",
          "unit": "-",
          "studied": "statement on the UK label of a mouth gel, for anesthetics of the ester type",
          "source": "benUk",
          "quote": "Anaesthetics of the ester type are hydrolysed by esterases in the plasma and, to a lesser extent, in the liver."
        },
        "elimination": {
          "value": "breakdown products leave in urine",
          "unit": "-",
          "studied": "label statement on Cetacaine, for the three drugs in it together",
          "source": "dmCet",
          "quote": "ultimately be metabolized (primarily by plasma cholinesterases) to inert metabolites which are excreted in the urine."
        },
        "target": {
          "value": "voltage-gated sodium channels, mainly closed ones",
          "unit": "-",
          "studied": "sodium channels of GH3 cells treated with batrachotoxin, in the laboratory",
          "source": "wang94",
          "quote": "neutral benzocaine binds preferentially with BTX-modified Na+ channels in a closed state"
        }
      },
      "organs": {
        "heart": {
          "value": "fast heartbeat as a sign of methemoglobinemia",
          "unit": "-",
          "direction": "organ",
          "studied": "warning on the label of a 20% solution for the mouth",
          "source": "dmBenz",
          "quote": "rapid heart rate"
        },
        "lungs": {
          "value": "shortness of breath as a sign of methemoglobinemia",
          "unit": "-",
          "direction": "organ",
          "studied": "warning on the label of a 20% solution for the mouth",
          "source": "dmBenz",
          "quote": "shortness of breath",
          "also": [
            {
              "source": "dmBenz",
              "quote": "it reduces the amount of oxygen carried in blood"
            }
          ]
        },
        "brain": {
          "value": "headache and dizziness as signs of methemoglobinemia",
          "unit": "-",
          "direction": "organ",
          "studied": "warning on the label of a 20% solution for the mouth",
          "source": "dmBenz",
          "quote": "dizziness or lightheadedness",
          "also": [
            {
              "source": "dmBenz",
              "quote": "headache"
            }
          ]
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No statement on liver disease found in seven US and UK labels."
          ]
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No statement on kidney disease found in seven US and UK labels."
          ]
        },
        "uterus": {
          "value": "safety for the unborn child not established, so use in early pregnancy is avoided",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "label statement on Cetacaine, a mixture with butamben and tetracaine",
          "source": "dmCet",
          "quote": "Safe use of Cetacaine has not been established with respect to possible adverse effects upon fetal development.",
          "also": [
            {
              "source": "dmCet",
              "quote": "Cetacaine should not be used during early pregnancy"
            }
          ]
        }
      }
    },
    {
      "id": "esketamine",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No onset found for injected esketamine in the UK and Dutch labels, the US label of the nasal spray or the gastroscopy trial of 2019."
          ]
        },
        "iv_bolus_duration": {
          "value": "9",
          "unit": "minutes",
          "studied": "16 patients having a gastroscopy, median, range 4 to 15",
          "route": "Intravenous",
          "context": "from the injection until fully alert, with an injection and then an infusion of propofol",
          "source": "wangEsk19",
          "quote": "Recovery time 9.00 (4.00–15.00) 13.00 (5.00–26.00)",
          "also": [
            {
              "source": "wangEsk19",
              "quote": "defined as the time between the administration of the drug and patient’s modified OAA/S (Observer’s Assessment of Alertness/Sedation Scale) score of 5."
            }
          ]
        },
        "redistribution": {
          "value": "First phase with a half-life of 10 to 15 minutes",
          "unit": "-",
          "studied": "after intravenous administration, Dutch label",
          "source": "eskNL",
          "quote": "met een halfwaardetijd van 10 - 15 minuten. Deze eerste fase correspondeert klinisch met het anesthetische effect van (S)-(+)-ketamine."
        },
        "half_life": {
          "value": "about 2.5",
          "unit": "hours",
          "studied": "Dutch label of the injection",
          "source": "eskNL",
          "quote": "De eliminatiehalfwaardetijd van (S)-(+)-ketamine bedraagt ongeveer 2,5 uur"
        },
        "terminal_half_life": {
          "value": "7 to 12",
          "unit": "hours",
          "studied": "US label of the nasal spray",
          "context": "after the nasal spray",
          "source": "rx0",
          "quote": "with rapid decline for the initial 2 to 4 hours and a mean terminal half-life (t 1/2 ) that ranged from 7 to 12 hours."
        },
        "clearance": {
          "value": "26.3 ± 3.5",
          "unit": "mL/kg/min",
          "studied": "ten healthy young men, computer-controlled infusion",
          "source": "ihmsen01",
          "quote": "S(+)-ketamine showed a significantly higher clearance (26.3 +/- 3.5 ml x kg(-1) x min(-1))",
          "compare": {
            "n": 26.3,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "709 L",
          "unit": "-",
          "studied": "Intravenous, steady state",
          "source": "rx0",
          "quote": "Distribution The mean steady-state volume of distribution of esketamine administered by the intravenous route is 709 L.",
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "protein_binding": {
          "value": "43 to 45%",
          "unit": "-",
          "studied": "US label",
          "source": "rx0",
          "quote": "Protein binding of esketamine was approximately 43% to 45%.",
          "compare": {
            "comparable": "no",
            "why": "No single value reported"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No measured pKa of the S form found in the UK, Dutch, US and European labels."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "Mainly to noresketamine by CYP2B6 and CYP3A4",
          "unit": "-",
          "studied": "US label",
          "source": "rx0",
          "quote": "Metabolism Esketamine is primarily metabolized to noresketamine metabolite via cytochrome P450 (CYP) enzymes CYP2B6 and CYP3A4 and to a lesser extent CYP2C9 and CYP2C19."
        },
        "elimination": {
          "value": "Less than 1% unchanged in urine",
          "unit": "-",
          "studied": "Nasal spray",
          "source": "rx0",
          "quote": "Excretion Less than 1% of a dose of nasal esketamine is excreted as unchanged drug in urine."
        },
        "target": {
          "value": "NMDA receptor",
          "unit": "-",
          "studied": "Pain relief",
          "source": "eskUK",
          "quote": "The analgesic effect is attributed primarily to the blockade of N methyl D aspartate (NMDA) receptors by esketamine."
        }
      },
      "organs": {
        "heart": {
          "value": "Heart rate and blood pressure rise",
          "unit": "-",
          "studied": "Anesthesia",
          "source": "eskUK",
          "quote": "Due to a sympathomimetic effect, esketamine produces an increase in blood pressure and heart rate, resulting in an increase in myocardial oxygen consumption and in",
          "direction": "organ"
        },
        "lungs": {
          "value": "Widens the airways",
          "unit": "-",
          "studied": "UK injection label",
          "source": "eskUK",
          "quote": "Esketamine has a bronchodilative effect which makes it a suitable option for use in asthmatic patients and during artificial ventilation of patients with status asthmaticus.",
          "direction": "organ"
        },
        "brain": {
          "value": "Whole brain blood flow rose by 36.4%",
          "unit": "-",
          "studied": "Eight healthy men under anesthesia",
          "source": "eskFlow",
          "quote": "Anesthetic S-ketamine increased whole brain CBF by 36.4% (P = 0.006) but had no effect on whole brain CMRO2 or GMR.",
          "direction": "organ"
        },
        "liver": {
          "value": "Action may last longer with liver impairment",
          "unit": "-",
          "studied": "Patients with liver disease",
          "source": "eskUK",
          "quote": "A prolonged duration of action may occur in patients with cirrhosis or other types of liver impairment.",
          "direction": "drug"
        },
        "kidney": {
          "value": "No clinical experience with the nasal spray in patients on dialysis",
          "unit": "-",
          "studied": "US label",
          "source": "rx0",
          "quote": "There is no clinical experience with SPRAVATO nasal spray in patients on renal dialysis or with severe (Child-Pugh class C) hepatic impairment.",
          "direction": "drug"
        },
        "uterus": {
          "value": "Breathing in the newborn may slow",
          "unit": "-",
          "studied": "Use during delivery",
          "source": "eskUK",
          "quote": "Esketamine crosses the placental barrier and may cause respiratory depression in the neonate if used during delivery.",
          "direction": "pregnancy"
        }
      },
      "plain": "Clearance and volume are for esketamine given intravenously. Half-life is given twice, once for the injection and once for the nasal spray.",
      "name": "Esketamine",
      "class": "Induction agent",
      "route": "Intravenous or intramuscular for anesthesia"
    },
    {
      "id": "dexamethasone",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "The US label speaks of a rapid onset, but no time to the first effect was found in the US label, the UK product characteristics or the trials opened."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "The UK text gives a biological half-life of more than 36 hours. No duration of the effect against vomiting was found. Trials counted it over the first 24 hours."
          ]
        },
        "half_life": {
          "value": "About 190 minutes in plasma",
          "unit": "-",
          "studied": "people studied not named",
          "source": "dexUK",
          "quote": "The biological half-life of dexamethasone in plasma is about 190 minutes.",
          "compare": {
            "n": 3.17,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "12",
          "unit": "L/h",
          "studied": "people studied not named, scaled to a body weight of 70 kg",
          "route": "Intravenous",
          "source": "dexPK3",
          "quote": "65.7 ± 17.3 (27.0–98) 12 ± 4 (5–21) 0.21 ± 0.03",
          "also": [
            {
              "source": "dexPK3",
              "quote": "Volume of distribution (Vd) and total clearance (CL) parameters were normalized to 70 kg body weight"
            }
          ],
          "compare": {
            "comparable": "no",
            "why": "Normalized to a reference weight"
          }
        },
        "volume_of_distribution": {
          "value": "65.7",
          "unit": "L",
          "studied": "people studied not named, scaled to a body weight of 70 kg",
          "route": "Intravenous",
          "source": "dexPK3",
          "quote": "65.7 ± 17.3 (27.0–98) 12 ± 4 (5–21) 0.21 ± 0.03",
          "also": [
            {
              "source": "dexPK3",
              "quote": "Volume of distribution (Vd) and total clearance (CL) parameters were normalized to 70 kg body weight"
            }
          ],
          "compare": {
            "comparable": "no",
            "why": "Normalized to a reference weight"
          }
        },
        "protein_binding": {
          "value": "About 77%",
          "unit": "-",
          "studied": "people studied not named",
          "source": "dexUK",
          "quote": "77%",
          "compare": {
            "n": 77,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa was found in the labels or on the PubChem page for dexamethasone."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "Liver CYP3A4 forms hydroxylated products",
          "unit": "-",
          "studied": "human liver, in the laboratory and in people",
          "source": "dexPK3",
          "quote": "with CYP3A4 responsible for the formation of 6-hydroxylated products",
          "also": [
            {
              "source": "dexPK3",
              "quote": "side-chain cleaved metabolites in the human liver both in vitro and in vivo"
            }
          ]
        },
        "elimination": {
          "value": "Up to 65% in urine in 24 hours",
          "unit": "-",
          "studied": "people studied not named",
          "source": "dexUK",
          "quote": "65%"
        },
        "target": {
          "value": "Glucocorticoid receptor",
          "unit": "-",
          "studied": "named in the introduction of a meta-analysis on horses",
          "source": "dexPK",
          "quote": "It acts by specifically binding to glucocorticoid receptors (GR), subsequently inhibiting the production of proinflammatory cytokines",
          "also": [
            {
              "source": "dexPK",
              "quote": "Meta-Analysis and Physiologically-Based Modeling of the Pharmacokinetics and Pharmacodynamics of Dexamethasone in Horses"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "heart failure in susceptible patients",
          "unit": "-",
          "direction": "organ",
          "studied": "side effects listed in the US label",
          "source": "dmDex",
          "quote": "Congestive heart failure in susceptible patients"
        },
        "lungs": {
          "value": "more clots in the lungs when combined with lenalidomide or thalidomide",
          "unit": "-",
          "direction": "organ",
          "studied": "people with multiple myeloma",
          "source": "dexUK",
          "quote": "have an increased risk of thromboembolic events including deep vein thrombosis and pulmonary embolism.",
          "also": [
            {
              "source": "dexUK",
              "quote": "Multiple myeloma patients treated with lenalidomide or thalidomide in combination with dexamethasone"
            }
          ]
        },
        "brain": {
          "value": "headache, vertigo and seizures are listed",
          "unit": "-",
          "direction": "organ",
          "studied": "side effects listed in the UK product characteristics",
          "source": "dexUK",
          "quote": "Neurological: Convulsions, increased intracranial pressure with papilloedema (pseudotumour cerebri) usually after treatment, vertigo, headache"
        },
        "liver": {
          "value": "half-life longer in severe liver disease",
          "unit": "-",
          "direction": "drug",
          "studied": "people with severe liver disease",
          "source": "dex2",
          "quote": "The elimination half-life is prolonged in severe liver disease."
        },
        "kidney": {
          "value": "elimination hardly changed when the kidneys work poorly",
          "unit": "-",
          "direction": "drug",
          "studied": "people with poor kidney function",
          "source": "dex2",
          "quote": "Renal dysfunction does not substantially affect the elimination of dexamethasone."
        },
        "uterus": {
          "value": "crosses the placenta readily",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnancy, UK product characteristics",
          "source": "dexUK",
          "quote": "dexamethasone readily crosses the placenta."
        }
      },
      "plain": "The clearance and distribution figures refer to intravenous dexamethasone.",
      "name": "Dexamethasone",
      "class": "Antiemetic",
      "route": "Intravenous or intramuscular"
    },
    {
      "id": "tranexamic-acid",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No onset found in two US labels, a UK label or a study of three routes in volunteers, which report levels in the blood but no start of effect."
          ]
        },
        "duration": {
          "value": "a level that protects clots lasts up to 7 or 8 hours in serum and about 17 hours in other tissues",
          "unit": "-",
          "studied": "US label, people studied not named",
          "source": "labTxa",
          "quote": "remains in different tissues for about 17 hours, and in the serum, up to 7 or 8 hours."
        },
        "half_life": {
          "value": "about 2",
          "unit": "hours",
          "studied": "US tablet label, for the first 10 hours after an intravenous dose",
          "route": "Intravenous",
          "source": "txaTab",
          "quote": "Most elimination post intravenous administration occurred during the first 10 hours, giving an apparent elimination half-life of approximately 2 hours."
        },
        "terminal_half_life": {
          "value": "11.08",
          "unit": "hours",
          "studied": "19 healthy women, average",
          "context": "after a single tablet dose",
          "route": "Per os",
          "source": "txaTab",
          "quote": "t 1/2 (h) 11.08 (16.94)",
          "also": [
            {
              "source": "txaTab",
              "quote": "t 1/2 = terminal elimination half-life"
            },
            {
              "source": "txaTab",
              "quote": "in 19 Healthy Women under Fasting Conditions"
            }
          ]
        },
        "clearance": {
          "value": "110 to 116",
          "unit": "mL/min",
          "studied": "plasma clearance, US label, people studied not named",
          "source": "labTxa",
          "quote": "Overall renal clearance is equal to overall plasma clearance (110 to 116 mL/min)",
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "volume_of_distribution": {
          "value": "0.39",
          "unit": "L/kg at steady state",
          "studied": "US tablet label, people studied not named. The first volume, before the drug spreads, is 0.18 L/kg",
          "source": "txaTab",
          "quote": "with an initial volume of distribution of 0.18 L/kg and steady-state apparent volume of distribution of 0.39 L/kg.",
          "compare": {
            "n": 0.39,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "about 3",
          "unit": "percent bound",
          "studied": "plasma at therapeutic levels, apparently all to plasminogen",
          "source": "labTxa",
          "quote": "is about 3% at therapeutic plasma levels and seems to be fully accounted for by its binding to plasminogen.",
          "compare": {
            "n": 3,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa found in two US labels, a UK label or on PubChem, or in a search of titles and abstracts."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "a small fraction only, into a dicarboxylic acid and an acetylated product",
          "unit": "-",
          "studied": "tablet label, share of a dose given per os",
          "source": "txaTab",
          "quote": "A small fraction of the tranexamic acid is metabolized.",
          "also": [
            {
              "source": "txaTab",
              "quote": "One percent and 0.5 percent of an oral dose are excreted as a dicarboxylic acid and acetylated metabolite, respectively."
            }
          ]
        },
        "elimination": {
          "value": "more than 95% unchanged in the urine, by filtering in the kidneys",
          "unit": "-",
          "studied": "US label, people studied not named",
          "source": "labTxa",
          "quote": "more than 95% of the dose is excreted in the urine as unchanged drug.",
          "also": [
            {
              "source": "labTxa",
              "quote": "Urinary excretion is the main route of elimination via glomerular filtration."
            }
          ]
        },
        "target": {
          "value": "lysine binding sites on plasminogen",
          "unit": "-",
          "studied": "human plasminogen, mechanism in the US label",
          "source": "labTxa",
          "quote": "mediated by reversible interactions at multiple binding sites within plasminogen. Native human plasminogen contains 4 to 5 lysine binding sites"
        }
      },
      "organs": {
        "heart": {
          "value": "disturbed rhythms after injection near the spinal cord by mistake",
          "unit": "-",
          "direction": "organ",
          "studied": "reports in the US label",
          "source": "labTxa",
          "quote": "seizures and cardiac arrythmias have occurred when CYKLOKAPRON was inadvertently administered via the neuraxial route"
        },
        "lungs": {
          "value": "clots in the lungs reported, rarely",
          "unit": "-",
          "direction": "organ",
          "studied": "patients without hemophilia, reports in the US label",
          "source": "labTxa",
          "quote": "Thromboembolic events (e.g., deep vein thrombosis, pulmonary embolism, cerebral thrombosis",
          "also": [
            {
              "source": "labTxa",
              "quote": "have been rarely reported in patients receiving tranexamic acid for indications other than hemorrhage prevention in patients with hemophilia."
            }
          ]
        },
        "brain": {
          "value": "may cause seizures of part or all of the brain",
          "unit": "-",
          "direction": "organ",
          "studied": "warning in the US label",
          "source": "labTxa",
          "quote": "CYKLOKAPRON may cause seizures, including focal and generalized seizures."
        },
        "liver": {
          "value": "dose unchanged, as only a small fraction is broken down",
          "unit": "-",
          "direction": "drug",
          "studied": "tablet label, liver disease itself not studied",
          "source": "txaTab",
          "quote": "Because only a small fraction of the drug is metabolized, the recommended dosage in patients with hepatic impairment is the same",
          "also": [
            {
              "source": "txaTab",
              "quote": "The effect of hepatic impairment on the pharmacokinetics of tranexamic acid tablets has not been studied."
            }
          ]
        },
        "kidney": {
          "value": "levels in the blood rise",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with impaired kidneys, US label",
          "source": "labTxa",
          "quote": "The blood levels of tranexamic acid are increased in patients with renal insufficiency."
        },
        "uterus": {
          "value": "crosses the placenta, with a level in cord blood as high as in the mother",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnant women, one intravenous dose",
          "source": "labTxa",
          "quote": "Tranexamic acid passes through the placenta.",
          "also": [
            {
              "source": "labTxa",
              "quote": "to pregnant women is about 30 mg/L, as high as in the maternal blood."
            }
          ]
        }
      },
      "plain": "Tranexamic acid keeps clots from dissolving. It leaves in the urine almost unchanged, so weak kidneys make it last longer.",
      "name": "Tranexamic acid",
      "class": "Other",
      "route": "Intravenous"
    },
    {
      "id": "oxytocin",
      "fields": {
        "onset": {
          "value": "almost immediate intravenously, 3 to 5 minutes intramuscularly",
          "unit": "-",
          "studied": "uterine response, US label",
          "source": "pitUS",
          "quote": "Following intravenous administration of oxytocin, uterine response occurs almost immediately and subsides within 1 hour.",
          "also": [
            {
              "source": "pitUS",
              "quote": "Following intramuscular injection of the drug, uterine response occurs within 3 to 5 minutes and persists for 2 to 3 hours."
            }
          ]
        },
        "duration": {
          "value": "up to 1 hour intravenously, 2 to 3 hours intramuscularly",
          "unit": "-",
          "studied": "uterine response, US label",
          "source": "pitUS",
          "quote": "Following intravenous administration of oxytocin, uterine response occurs almost immediately and subsides within 1 hour.",
          "also": [
            {
              "source": "pitUS",
              "quote": "Following intramuscular injection of the drug, uterine response occurs within 3 to 5 minutes and persists for 2 to 3 hours."
            }
          ]
        },
        "half_life": {
          "value": "about 1 to 6",
          "unit": "minutes",
          "studied": "plasma, US label. It is shorter in late pregnancy and while nursing",
          "source": "pitUS",
          "quote": "Oxytocin has a plasma half-life of about 1 to 6 minutes which is decreased in late pregnancy and during lactation."
        },
        "clearance": {
          "value": "23.1",
          "unit": "mL/kg/min",
          "studied": "10 women at term during an infusion to start labor, average",
          "route": "Intravenous",
          "source": "oxLeake",
          "quote": "23.1 +/- 2.6 ml/kg/min in pregnant women.",
          "also": [
            {
              "source": "oxLeake",
              "quote": "6 men, 6 nonpregnant women, and 10 pregnant women. Pregnant subjects were at term and undergoing OT induction of labor."
            }
          ],
          "compare": {
            "n": 23.1,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.17",
          "unit": "L/kg at steady state",
          "studied": "6 healthy men after an intravenous injection",
          "route": "Intravenous",
          "source": "oxUK",
          "quote": "The steady-state volume of distribution determined in 6 healthy men after i.v. injection is 12.2 L or 0.17 L/kg.",
          "compare": {
            "n": 0.17,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "negligible",
          "unit": "-",
          "studied": "plasma, UK label",
          "source": "oxUK",
          "quote": "Plasma protein binding is negligible for oxytocin."
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa found in two US labels, a UK label or on PubChem, or in a search of titles and abstracts."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "broken down by the liver, the kidneys and oxytocinase, an enzyme in the plasma of pregnant women",
          "unit": "-",
          "studied": "UK label",
          "source": "oxUK",
          "quote": "Liver and kidney plays a major role in metabolising and clearing oxytocin from the plasma.",
          "also": [
            {
              "source": "oxUK",
              "quote": "Oxytocinase is a glycoprotein aminopeptidase that is produced during pregnancy and appears in the plasma. It is capable of degrading oxytocin."
            }
          ]
        },
        "elimination": {
          "value": "breakdown products in the urine, less than 1% unchanged",
          "unit": "-",
          "studied": "UK label",
          "source": "oxUK",
          "quote": "The metabolites are excreted in urine whereas less than 1% of the oxytocin is excreted unchanged in urine."
        },
        "target": {
          "value": "oxytocin receptors in the muscle of the uterus",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "pitUS",
          "quote": "Oxytocin has specific receptors in the myometrium"
        }
      },
      "organs": {
        "heart": {
          "value": "beats faster and pumps more after a fast dose, with signs of poor blood flow at larger ones",
          "unit": "-",
          "direction": "organ",
          "studied": "women at cesarean delivery and healthy volunteers",
          "source": "oxSvan",
          "quote": "Oxytocin produced a significant increase in heart rate",
          "also": [
            {
              "source": "oxSvan",
              "quote": "concomitant signs of myocardial ischaemia"
            },
            {
              "source": "oxTwice",
              "quote": "The mean maximal change in CO after the first and second doses were 94%"
            }
          ]
        },
        "lungs": {
          "value": "fluid in the lungs reported, frequency not known",
          "unit": "-",
          "direction": "organ",
          "studied": "mothers, UK label",
          "source": "oxUK",
          "quote": "Not known: acute pulmonary oedema"
        },
        "brain": {
          "value": "convulsions and coma reported with water intoxication",
          "unit": "-",
          "direction": "organ",
          "studied": "after a slow infusion over 24 hours, US label",
          "source": "pitUS",
          "quote": "Severe water intoxication with convulsions and coma has occurred, associated with a slow oxytocin infusion over a 24-hour period."
        },
        "liver": {
          "value": "little change in clearance expected",
          "unit": "-",
          "direction": "drug",
          "studied": "impaired liver, no direct studies, UK label",
          "source": "oxUK",
          "quote": "biotransformation of oxytocin in impaired hepatic function may not result in substantial changes in metabolic clearance of oxytocin."
        },
        "kidney": {
          "value": "possible build-up and longer action",
          "unit": "-",
          "direction": "drug",
          "studied": "impaired kidneys, no direct studies, UK label",
          "source": "oxUK",
          "quote": "the possible accumulation of oxytocin can result in prolonged action."
        },
        "uterus": {
          "value": "contracts, most strongly toward the end of pregnancy, in labor and just after birth",
          "unit": "-",
          "direction": "organ",
          "studied": "UK label",
          "source": "oxUK",
          "quote": "Oxytocin stimulates the smooth muscle of the uterus, more powerfully towards the end of pregnancy, during labour, and immediately postpartum."
        }
      },
      "plain": "Oxytocin acts within minutes and is gone soon after. An intramuscular dose lasts longer than an intravenous one.",
      "name": "Oxytocin",
      "class": "Other",
      "route": "Intravenous infusion or intramuscular injection"
    },
    {
      "id": "esmolol",
      "fields": {
        "iv_bolus_onset": {
          "value": "2",
          "unit": "minutes",
          "studied": "start of the slowing of the heart in 12 healthy volunteers",
          "route": "Intravenous",
          "source": "krumpl17",
          "quote": "the onset of significant heart rate reduction occurred earlier in response to landiolol (1 min) than in response to esmolol (2 min).",
          "also": [
            {
              "source": "krumpl17",
              "quote": "with 12 healthy subjects (7 women and 5 men"
            }
          ]
        },
        "duration": {
          "value": "Substantial recovery 10 to 20 minutes after infusion stops",
          "unit": "-",
          "studied": "recovery from beta blockade, US label, people studied not named",
          "route": "Intravenous infusion",
          "source": "rx4",
          "quote": "After termination of infusion, substantial recovery from beta blockade is observed in 10‑20 minutes."
        },
        "half_life": {
          "value": "About 9 minutes",
          "unit": "-",
          "studied": "elimination half-life after an intravenous infusion, US label, people studied not named",
          "source": "rx4",
          "quote": "Its elimination half-life after intravenous infusion is approximately 9 minutes.",
          "compare": {
            "n": 0.15,
            "unit": "hours",
            "converted": true,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "20",
          "unit": "L/kg/h",
          "studied": "total body clearance, approximate, US label, people studied not named",
          "source": "rx4",
          "quote": "Total body clearance in man was found to be about 20 L/kg/hr, which is greater than cardiac output",
          "compare": {
            "n": 333.33,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "3.4",
          "unit": "L/kg",
          "studied": "UK label, people studied not named",
          "source": "esmUK",
          "quote": "The volume of distribution is 3.4 l/kg.",
          "compare": {
            "n": 3.4,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "55%",
          "unit": "-",
          "studied": "human plasma protein, US label",
          "source": "rx4",
          "quote": "BREVIBLOC injection has been shown to be 55% bound to human plasma protein, while the acid metabolite is only 10% bound.",
          "compare": {
            "n": 55,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa found in the US label, in two UK labels or on PubChem."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "Enzymes in red blood cells split the ester bond",
          "unit": "-",
          "studied": "US label, human blood",
          "source": "rx4",
          "quote": "chiefly by the esterases in the cytosol of red blood cells and not by plasma cholinesterases or red cell membrane acetylcholinesterase."
        },
        "elimination": {
          "value": "less than 2% unchanged in urine, 73 to 88% as an acid product within 24 hours",
          "unit": "-",
          "studied": "after an intravenous infusion, US label, people studied not named",
          "source": "rx4",
          "quote": "less than 2% of the drug is excreted unchanged in the urine.",
          "also": [
            {
              "source": "rx4",
              "quote": "Within 24 hours of the end of infusion, the acid metabolite of esmolol in urine accounts for approximately 73-88% of the dosage."
            }
          ]
        },
        "target": {
          "value": "mainly beta 1 adrenergic receptors, blocker",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "rx4",
          "quote": "BREVIBLOC injection inhibits the beta 1 receptors located chiefly in cardiac muscle"
        }
      },
      "organs": {
        "heart": {
          "value": "slows at rest and during exercise",
          "unit": "-",
          "direction": "organ",
          "studied": "healthy volunteers",
          "source": "rx4",
          "quote": "showing reduction in heart rate at rest and during exercise",
          "also": [
            {
              "source": "rx4",
              "quote": "Clinical pharmacology studies in normal volunteers"
            }
          ]
        },
        "lungs": {
          "value": "no significant increase in airway resistance compared with placebo",
          "unit": "-",
          "direction": "organ",
          "studied": "10 patients with mild asthma, intravenous infusion",
          "source": "rx4",
          "quote": "demonstrated in 10 mildly asthmatic patients.",
          "also": [
            {
              "source": "rx4",
              "quote": "produced no significant increases in specific airway resistance compared to placebo."
            }
          ]
        },
        "brain": {
          "value": "blood flows less fast through the brain on waking than with placebo",
          "unit": "-",
          "direction": "organ",
          "studied": "30 neurosurgical patients, infusion from the end of anesthesia",
          "source": "grillo03",
          "quote": "CBFV, COe, and heart rate were significantly lower in the esmolol group.",
          "also": [
            {
              "source": "grillo03",
              "quote": "Thirty neurosurgical patients were included in a prospective, randomized, double-blinded study comparing esmolol, a short-acting beta-blocker, and a placebo."
            }
          ]
        },
        "liver": {
          "value": "no special precautions, since red blood cells break the drug down",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with liver impairment, US label",
          "source": "rx4",
          "quote": "No special precautions are necessary in patients with hepatic impairment because BREVIBLOC injection is metabolized by red-blood cell esterases"
        },
        "kidney": {
          "value": "similar blood levels with and without kidney failure",
          "unit": "-",
          "direction": "drug",
          "studied": "patients on dialysis and people with normal kidneys after a 4-hour infusion",
          "source": "rx4",
          "quote": "the plasma concentrations of esmolol are similar in subjects with normal renal function and in patients with ESRD on dialysis."
        },
        "uterus": {
          "value": "slow heart in the fetus reported",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "use in late pregnancy, labor or delivery, US label",
          "source": "rx4",
          "quote": "during labor or delivery has been reported to cause fetal bradycardia, which continued after termination of drug infusion."
        }
      },
      "plain": "Esmolol slows a fast heart for a short time. Enzymes in red blood cells break it down, so the effect fades soon after the infusion stops.",
      "name": "Esmolol",
      "class": "Beta blocker",
      "route": "Intravenous"
    },
    {
      "id": "nicardipine",
      "fields": {
        "onset": {
          "value": "Within minutes",
          "unit": "-",
          "studied": "first fall in blood pressure at a constant rate, US label, people studied not named",
          "route": "Intravenous infusion",
          "source": "rx5",
          "quote": "With constant infusion, blood pressure begins to fall within minutes."
        },
        "duration": {
          "value": "Half the effect wears off in about 30 minutes",
          "unit": "-",
          "studied": "after the infusion stops, US label, people studied not named",
          "route": "Intravenous infusion",
          "source": "rx5",
          "quote": "Discontinuation of infusion is followed by a 50% offset of action in about 30 minutes."
        },
        "half_life": {
          "value": "14.4 hours, terminal",
          "unit": "-",
          "studied": "last phase, seen only after long infusions, US label, people studied not named",
          "source": "rx5",
          "quote": "a slow terminal phase (γ-half-life of 14.4 hours) that can only be detected after long-term infusions.",
          "compare": {
            "n": 14.4,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "0.4",
          "unit": "L/h/kg",
          "studied": "total plasma clearance after an infusion, US label, people studied not named",
          "source": "rx5",
          "quote": "Total plasma clearance (Cl) is 0.4 L/hr•kg",
          "compare": {
            "n": 6.67,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "8.3",
          "unit": "L/kg",
          "studied": "apparent volume after an infusion, US label, people studied not named",
          "source": "rx5",
          "quote": "the apparent volume of distribution (V d ) using a non-compartment model is 8.3 L/kg.",
          "compare": {
            "n": 8.3,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "Over 95%",
          "unit": "-",
          "studied": "human plasma, US label",
          "source": "rx5",
          "quote": "Nicardipine is highly protein bound (>95%) in human plasma over a wide concentration range.",
          "compare": {
            "comparable": "no",
            "why": "No single value reported"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa found in four US labels or on PubChem."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "Liver enzymes CYP2C8, CYP2D6 and CYP3A4",
          "unit": "-",
          "studied": "US label",
          "source": "rx5",
          "quote": "rapidly and extensively metabolized by the hepatic cytochrome P450 enzymes, CYP2C8, 2D6, and 3A4."
        },
        "elimination": {
          "value": "49% of radioactivity in urine and 43% in feces within 96 hours",
          "unit": "-",
          "studied": "people also taking the drug per os every 8 hours, given a radioactive intravenous dose, US label",
          "source": "rx5",
          "quote": "After coadministration of a radioactive intravenous dose of CARDENE I.V. with an oral 30 mg dose given every 8 hours",
          "also": [
            {
              "source": "rx5",
              "quote": "49% of the radioactivity was recovered in the urine and 43% in the feces within 96 hours."
            }
          ]
        },
        "target": {
          "value": "Calcium channels in muscle",
          "unit": "-",
          "studied": "muscle of the heart and blood vessels, US label",
          "source": "rx5",
          "quote": "Nicardipine inhibits the transmembrane influx of calcium ions into cardiac muscle and smooth muscle",
          "also": [
            {
              "source": "rx5",
              "quote": "through specific ion channels."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "Heart rate rose by 5 beats a minute on average",
          "unit": "-",
          "direction": "organ",
          "studied": "patients with high pressure after surgery, infusion",
          "source": "nicPost",
          "quote": "A reflex mean increase in heart rate of 5 bpm was seen in patients treated with IV nicardipine."
        },
        "lungs": {
          "value": "Fluid in the lungs reported",
          "unit": "-",
          "direction": "organ",
          "studied": "women treated intravenously during preterm labor",
          "source": "rx5",
          "quote": "Adverse events in women treated with intravenous nicardipine during pre-term labor include pulmonary edema, dyspnea, hypoxia"
        },
        "brain": {
          "value": "Headache in 15%",
          "unit": "-",
          "direction": "organ",
          "studied": "144 patients in two placebo-controlled trials of the infusion",
          "source": "rx5",
          "quote": "Adverse Event Cardene I.V. (N=144) Placebo (N=100) Body as a Whole Headache, n (%) 21 (15) 2 (2)"
        },
        "liver": {
          "value": "Longer half-life in severe liver disease",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with severe liver disease, treatment per os",
          "source": "rx5",
          "quote": "with oral nicardipine in patients with severe liver disease, plasma concentrations were elevated and the half-life was prolonged"
        },
        "kidney": {
          "value": "Lower systemic clearance",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with hypertension and moderate kidney impairment, infusion",
          "source": "rx5",
          "quote": "moderate renal impairment, a significantly lower systemic clearance and higher area under the curve (AUC) was observed."
        },
        "uterus": {
          "value": "Crosses the placenta",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnant women, US label",
          "source": "rx5",
          "quote": "Nicardipine crosses the placenta."
        }
      },
      "plain": "Nicardipine widens arteries and so lowers high blood pressure. About half of the effect is gone 30 minutes after an infusion stops, and the rest fades more slowly.",
      "name": "Nicardipine",
      "class": "Hypotensive agent",
      "route": "Intravenous infusion"
    },
    {
      "id": "ketorolac",
      "fields": {
        "onset": {
          "value": "About 30 minutes",
          "unit": "-",
          "studied": "people given an intravenous or intramuscular dose, US label",
          "source": "rx6",
          "quote": "The analgesic effect begins in ~30 minutes with maximum effect in 1 to 2 hours after dosing intravenous or intramuscular."
        },
        "duration": {
          "value": "Usually 4 to 6 hours",
          "unit": "-",
          "studied": "people given an intravenous or intramuscular dose, US label",
          "source": "rx6",
          "quote": "Duration of analgesic effect is usually 4 to 6 hours."
        },
        "half_life": {
          "value": "5 to 6 hours",
          "unit": "-",
          "studied": "people studied not named, both mirror forms together",
          "source": "rx6",
          "quote": "the half-life for the racemate has been reported to lie within the range of 5 to 6 hours.",
          "compare": {
            "comparable": "no",
            "why": "No single value reported"
          }
        },
        "clearance": {
          "value": "0.023",
          "unit": "L/h/kg",
          "studied": "54 healthy adults, both mirror forms together",
          "route": "Intramuscular",
          "source": "dmKet2",
          "quote": "mean age = 32, range = 20-60 0.023 (0.010- 0.046) 0.025 (0.013- 0.050) 5.3 (3.5-9.2) 5.3 (2.4-9)",
          "also": [
            {
              "source": "dmKet2",
              "quote": "Normal Subjects Intramuscular (n = 54) mean age = 32, range = 18-60"
            }
          ],
          "compare": {
            "n": 0.383,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "13",
          "unit": "L",
          "studied": "people studied not named, single dose",
          "source": "rx6",
          "quote": "following complete distribution was approximately 13 liters.",
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "protein_binding": {
          "value": "99.2",
          "unit": "percent bound",
          "studied": "human plasma",
          "source": "rx6",
          "quote": "Ketorolac is highly bound to human plasma protein (mean 99.2%)."
        },
        "pka": {
          "value": "3.5",
          "unit": "-",
          "studied": "ketorolac tromethamine, US label",
          "source": "rx6",
          "quote": "Ketorolac tromethamine has a pKa of 3.5"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "largely in the liver, by adding a hydroxyl group and by conjugation",
          "unit": "-",
          "studied": "people studied not named",
          "source": "dmKet2",
          "quote": "Ketorolac tromethamine is largely metabolized in the liver. The metabolic products are hydroxylated and conjugated forms of the parent drug."
        },
        "elimination": {
          "value": "about 92% of a dose in urine, 60% of that as unchanged drug, and about 6% in feces",
          "unit": "-",
          "studied": "people studied not named",
          "source": "dmKet2",
          "quote": "About 92% of a given dose is found in the urine, approximately 40% as metabolites and 60% as unchanged ketorolac.",
          "also": [
            {
              "source": "dmKet2",
              "quote": "Approximately 6% of a dose is excreted in the feces."
            }
          ]
        },
        "target": {
          "value": "cyclooxygenase, the enzyme that makes prostaglandins, blocked",
          "unit": "-",
          "studied": "mechanism in the UK product characteristics",
          "source": "ukKet",
          "quote": "Its mode of action is to inhibit the cyclooxygenase enzyme system and hence prostaglandin synthesis"
        }
      },
      "organs": {
        "heart": {
          "value": "about twice as many hospital stays for heart failure as with placebo",
          "unit": "-",
          "direction": "organ",
          "studied": "pooled trials of this class of drugs",
          "source": "dmKet2",
          "quote": "an approximately two-fold increase in hospitalizations for heart failure in COX-2 selective‑treated patients and nonselective NSAID-treated patients compared to placebo-treated patients."
        },
        "lungs": {
          "value": "severe spasm of the airways possible",
          "unit": "-",
          "direction": "organ",
          "studied": "people whose asthma is set off by aspirin",
          "source": "dmKet2",
          "quote": "cross reactivity, including bronchospasm, between aspirin and other nonsteroidal anti-inflammatory drugs has been reported in such aspirin-sensitive patients"
        },
        "brain": {
          "value": "no sedation and no relief of anxiety",
          "unit": "-",
          "direction": "organ",
          "studied": "US label",
          "source": "dmKet2",
          "quote": "Ketorolac tromethamine possesses no sedative or anxiolytic properties."
        },
        "liver": {
          "value": "no significant difference in half-life",
          "unit": "-",
          "direction": "drug",
          "studied": "7 patients with liver disease against healthy volunteers",
          "source": "dmKet2",
          "quote": "There was no significant difference in estimates of half-life, AUC ∞ and C max , in 7 patients with liver disease compared to healthy volunteers"
        },
        "kidney": {
          "value": "half-life 6 to 19 hours",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with impaired kidneys, single dose",
          "source": "dmKet2",
          "quote": "the mean half-life of ketorolac tromethamine in renally impaired patients is between 6 and 19 hours"
        },
        "uterus": {
          "value": "contractions may weaken, with a higher risk of bleeding",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "labor and delivery, US label",
          "source": "dmKet2",
          "quote": "it may adversely affect fetal circulation and inhibit uterine contractions, thus increasing the risk of uterine hemorrhage"
        }
      },
      "plain": "The two mirror forms of ketorolac leave the body at different rates.",
      "name": "Ketorolac",
      "class": "Other",
      "route": "Intravenous or intramuscular"
    },
    {
      "id": "buprenorphine",
      "fields": {
        "onset": {
          "value": "as soon as 15",
          "unit": "minutes",
          "studied": "US label for the injection, sooner after an intravenous dose",
          "route": "Intramuscular",
          "source": "dmBup",
          "quote": "Pharmacological effects occur as soon as 15 minutes after intramuscular injection and persist for 6 hours or longer.",
          "also": [
            {
              "source": "dmBup",
              "quote": "When used intravenously, the times to onset and peak effect are shortened."
            }
          ]
        },
        "duration": {
          "value": "6 or longer",
          "unit": "hours",
          "studied": "US label for the injection",
          "route": "Intramuscular",
          "source": "dmBup",
          "quote": "Pharmacological effects occur as soon as 15 minutes after intramuscular injection and persist for 6 hours or longer."
        },
        "half_life": {
          "value": "mean 2.2, range 1.2 to 7.2",
          "unit": "hours",
          "studied": "adults after surgery, intravenous injection",
          "source": "dmBup",
          "quote": "elimination half-lives ranging from 1.2 to 7.2 hours (mean 2.2 hours) after intravenous administration",
          "also": [
            {
              "source": "dmBup",
              "quote": "In postoperative adults, pharmacokinetic studies have shown"
            }
          ]
        },
        "clearance": {
          "value": "about 68",
          "unit": "L/h, total clearance",
          "studied": "UK product characteristics for the Buvidal depot injection",
          "source": "buUK",
          "quote": "Total clearance of buprenorphine is approximately 68 L/h."
        },
        "volume_of_distribution": {
          "value": "about 430",
          "unit": "L",
          "studied": "studies of intravenous buprenorphine, reported in the US label for the patch",
          "source": "dmButrans",
          "quote": "Studies of IV buprenorphine have shown a large volume of distribution (approximately 430 L), implying extensive distribution of buprenorphine."
        },
        "protein_binding": {
          "value": "96",
          "unit": "percent bound",
          "studied": "plasma, mainly to alpha and beta globulin",
          "source": "dmButrans",
          "quote": "Buprenorphine is approximately 96% bound to plasma proteins, mainly to alpha- and beta-globulin.",
          "compare": {
            "n": 96,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "8.5",
          "unit": "pKa",
          "studied": "US label for the patch",
          "source": "dmButrans",
          "quote": "The pKa is 8.5 and the melting point is about 217°C."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "to norbuprenorphine, mainly by CYP3A4, and by glucuronidation",
          "unit": "-",
          "studied": "US label for the injection",
          "source": "dmBup",
          "quote": "Buprenorphine undergoes both N-dealkylation to norbuprenorphine and glucuronidation.",
          "also": [
            {
              "source": "dmBup",
              "quote": "The N-dealkylation pathway is mediated primarily by CYP3A4."
            }
          ]
        },
        "elimination": {
          "value": "about 69% in feces and 30% in urine",
          "unit": "-",
          "studied": "people given an intravenous infusion, followed for up to 11 days",
          "source": "dmSubloc",
          "quote": "administered by IV infusion in humans showed complete recovery of radiolabel in urine (30%) and feces (69%) collected up to 11 days after dosing."
        },
        "target": {
          "value": "mu opioid receptor as a partial agonist, kappa receptor as an antagonist",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "dmBup",
          "quote": "Buprenorphine is a partial agonist at the mu-opioid receptor and an antagonist at the kappa-opioid receptor."
        }
      },
      "organs": {
        "heart": {
          "value": "fast and slow pulse, each in less than 1%",
          "unit": "-",
          "direction": "organ",
          "studied": "patients in studies of the injection",
          "source": "dmBup",
          "quote": "Cardiovascular: hypertension, tachycardia, bradycardia.",
          "also": [
            {
              "source": "dmBup",
              "quote": "The following adverse reactions were reported to have occurred in less than 1% of the patients:"
            }
          ]
        },
        "lungs": {
          "value": "weaker breathing through a direct action on the brain stem",
          "unit": "-",
          "direction": "organ",
          "studied": "US label for the injection",
          "source": "dmBup",
          "quote": "Buprenorphine produces respiratory depression by direct action on brain stem respiratory centers."
        },
        "brain": {
          "value": "sleepiness in about two thirds",
          "unit": "-",
          "direction": "organ",
          "studied": "1,133 patients in studies of the injection",
          "source": "dmBup",
          "quote": "was sedation which occurred in approximately two-thirds of the patients."
        },
        "liver": {
          "value": "effect may be stronger or last longer",
          "unit": "-",
          "direction": "drug",
          "studied": "people with an impaired liver",
          "source": "dmBup",
          "quote": "the activity of buprenorphine may be increased and/or extended in those individuals with impaired hepatic function"
        },
        "kidney": {
          "value": "side effects may be more likely",
          "unit": "-",
          "direction": "drug",
          "studied": "people with impaired kidneys, US label for the injection",
          "source": "dmBup",
          "quote": "the risk of adverse reactions to this drug may be greater in patients with impaired renal function."
        },
        "uterus": {
          "value": "safety during labor and delivery not established",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "US label for the injection",
          "source": "dmBup",
          "quote": "given during labor and delivery has not been established."
        }
      },
      "plain": "The half-life comes from a study of adults after surgery. The volume of distribution comes from a prolonged release preparation.",
      "name": "Buprenorphine",
      "class": "Opioid",
      "route": "Intravenous or intramuscular for pain"
    },
    {
      "id": "magnesium-sulfate",
      "fields": {
        "onset": {
          "value": "immediate intravenously, about 1 hour intramuscularly",
          "unit": "-",
          "studied": "effect against seizures, US label",
          "source": "mgFres",
          "quote": "With IV administration the onset of anticonvulsant action is immediate and lasts about 30 minutes.",
          "also": [
            {
              "source": "mgFres",
              "quote": "Following IM administration, the onset of action occurs in about one hour and persists for three to four hours."
            }
          ]
        },
        "duration": {
          "value": "about 30 minutes intravenously, 3 to 4 hours intramuscularly",
          "unit": "-",
          "studied": "effect against seizures, US label",
          "source": "mgFres",
          "quote": "With IV administration the onset of anticonvulsant action is immediate and lasts about 30 minutes.",
          "also": [
            {
              "source": "mgFres",
              "quote": "Following IM administration, the onset of action occurs in about one hour and persists for three to four hours."
            }
          ]
        },
        "half_life": {
          "value": "about 4 to 5",
          "unit": "hours",
          "studied": "women with preeclampsia, US label",
          "source": "mgBax",
          "quote": "half-life and systemic clearance of magnesium sulfate in preeclamptic women is approximately 4 to 5 hours and 4 to 5 liters per hour, respectively."
        },
        "clearance": {
          "value": "about 4 to 5",
          "unit": "L/hour",
          "studied": "women with preeclampsia, US label",
          "source": "mgBax",
          "quote": "half-life and systemic clearance of magnesium sulfate in preeclamptic women is approximately 4 to 5 hours and 4 to 5 liters per hour, respectively."
        },
        "volume_of_distribution": {
          "value": "13.3",
          "unit": "L",
          "studied": "109 women with preeclampsia, estimate from a model with one compartment, which put clearance at only 1.38 L/hour",
          "source": "mgPK",
          "quote": "for V, it was 13.3 L",
          "also": [
            {
              "source": "mgPK",
              "quote": "was adequately described by a one-compartment PK model."
            },
            {
              "source": "mgPK",
              "quote": "The model estimate of the population CL was 1.38 L/h"
            }
          ],
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "protein_binding": {
          "value": "30",
          "unit": "percent bound",
          "studied": "to albumin, US label",
          "source": "mgBax",
          "quote": "Magnesium is 30% bound to albumin.",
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
            "No pKa found in two US labels or a UK label. The drug is a salt."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "not metabolized",
          "unit": "-",
          "studied": "UK label",
          "source": "mgUK",
          "quote": "Magnesium sulfate is not metabolized."
        },
        "elimination": {
          "value": "by the kidneys only, in step with the level in the blood and the filtering rate",
          "unit": "-",
          "studied": "US label",
          "source": "mgBax",
          "quote": "Magnesium is excreted solely by the kidney at a rate proportional to the serum concentration and glomerular filtration."
        },
        "target": {
          "value": "the release of acetylcholine from motor nerves",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "mgBax",
          "quote": "decreasing the amount of acetylcholine liberated at the end plate by the motor nerve impulse."
        }
      },
      "organs": {
        "heart": {
          "value": "slow beat and depression of the heart",
          "unit": "-",
          "direction": "organ",
          "studied": "reactions on the US label",
          "source": "mgBax",
          "quote": "hypotension, circulatory collapse, cardiac depression including bradycardia"
        },
        "lungs": {
          "value": "fewer breaths and, rarely, fluid in the lungs",
          "unit": "-",
          "direction": "organ",
          "studied": "reactions and warnings on the US label",
          "source": "mgBax",
          "quote": "decreased respiratory rate, pulmonary edema",
          "also": [
            {
              "source": "mgBax",
              "quote": "are at risk for magnesium toxicity including respiratory depression, acute renal failure and rarely, pulmonary edema."
            }
          ]
        },
        "brain": {
          "value": "depressed, with drowsiness and sedation",
          "unit": "-",
          "direction": "organ",
          "studied": "reactions on the US label",
          "source": "mgBax",
          "quote": "Magnesium has a depressant effect on the central nervous system",
          "also": [
            {
              "source": "mgBax",
              "quote": "lethargy, sedation, somnolence, myasthenic crisis"
            }
          ]
        },
        "liver": {
          "value": "total and ionized magnesium lower than normal",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with liver disease from alcohol, UK label",
          "source": "mgUK",
          "quote": "In patients with alcoholic hepatopathy the mean concentrations of both serum total and ionized magnesium were lower than normal."
        },
        "kidney": {
          "value": "may build up",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with impaired kidneys, UK label",
          "source": "mgUK",
          "quote": "In renal impairment, there may be accumulation of magnesium."
        },
        "uterus": {
          "value": "crosses the placenta easily",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "levels in the fetus close to those in the mother, UK label",
          "source": "mgUK",
          "quote": "Magnesium sulfate easily crosses the placenta, and fetal serum levels will closely mirror maternal estimations."
        }
      },
      "plain": "Magnesium acts at once when given intravenously. The kidneys alone remove it, so it builds up when they are weak.",
      "name": "Magnesium sulfate",
      "class": "Other",
      "route": "Intravenous infusion"
    },
    {
      "id": "desflurane",
      "name": "Desflurane",
      "plain": "Desflurane leaves the body faster than the other usual inhaled anesthetics, so patients wake quickly. It irritates the airway, and turning it up fast can race the heart.",
      "fields": {
        "onset": {
          "value": "2 to 4",
          "unit": "minutes",
          "studied": "adults put to sleep by mask in clinical studies, some after an opioid",
          "source": "labDes",
          "quote": "End-tidal concentrations of 4-11%, SUPRANE with and without N2O, produced anesthesia within 2 to 4 minutes.",
          "note": [
            "The label gives this as time to anesthesia with the concentrations it lists."
          ]
        },
        "duration": {
          "value": "median 5.25 minutes from turning it off to following commands",
          "unit": "-",
          "studied": "patients aged 18 to 65 having elective surgery",
          "source": "rampil91",
          "quote": "The median time from discontinuation of desflurane to an appropriate response to commands was 5.25 min.",
          "note": [
            "The effect lasts as long as the gas is breathed, so the figure is the time to waking."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The US label follows the level in exhaled gas in place of plasma and gives no half-life. The time for the level in the brain to halve is given instead, from simulations."
          ]
        },
        "context_sensitive_half_time": {
          "value": "under 5 minutes, with no significant rise as anesthesia gets longer",
          "unit": "-",
          "studied": "computer simulation of the level in the brain",
          "source": "bailey97",
          "quote": "The context-sensitive half-times for all four anesthetics are small (<5 min) and do not increase significantly with increasing duration of anesthesia."
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic leaves through the lungs, so a plasma clearance is not the usual measure."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "Partition coefficients between blood, tissue and gas take the place of a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "The US and UK documents give no bound fraction, and searches of Europe PMC for desflurane with protein binding and with albumin found none in human plasma."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Desflurane is an ether that does not ionize in the body."
          ]
        },
        "mac": {
          "value": "6.0% in oxygen at age 45",
          "unit": "-",
          "studied": "the US label’s table of MAC by age, four pairs of patients",
          "source": "labDes",
          "quote": "25 years 4 7.3 ± 0.0 4 4.0 ± 0.3 45 years 4 6.0 ± 0.3 6 2.8 ± 0.6",
          "also": [
            {
              "source": "labDes",
              "quote": "9 months 4 10.0 ± 0.7 5 7.5 ± 0.8"
            },
            {
              "source": "labDes",
              "quote": "70 years 6 5.2 ± 0.6 6 1.7 ± 0.4"
            }
          ],
          "compare": {
            "n": 6,
            "unit": "percent in oxygen",
            "converted": false,
            "comparable": "yes"
          }
        },
        "blood_gas": {
          "value": "0.424",
          "unit": "blood/gas partition coefficient at 37 C",
          "studied": "the US label’s table of partition coefficients",
          "source": "labDes",
          "quote": "Blood/Gas 0.424",
          "compare": {
            "n": 0.424,
            "unit": "coefficient at 37 C",
            "converted": false,
            "comparable": "yes"
          }
        },
        "metabolism": {
          "value": "less than 0.02 percent of the amount absorbed is recovered as metabolites in urine",
          "unit": "percent",
          "studied": "people, general statement in the US label",
          "source": "labDes",
          "quote": "Less than 0.02% of the desflurane absorbed can be recovered as urinary metabolites (compared to 0.2% for isoflurane)."
        },
        "elimination": {
          "value": "breathed out unchanged, with 105 percent of the amount taken up recovered, give or take 25",
          "unit": "-",
          "studied": "eight volunteers followed for 5 to 7 days",
          "source": "yasudaDes",
          "quote": "Recovery (volume of anesthetic recovered during elimination per volume taken up) of desflurane (105 +/- 25%)"
        },
        "target": {
          "value": "GABA-A receptor, whose response to GABA it strengthens",
          "unit": "-",
          "studied": "human receptors in cultured cells",
          "source": "nishi03",
          "quote": "Both sevoflurane and desflurane potentiated submaximal GABA currents in the wild-type GABAA alpha 1 beta 2 gamma 2s receptor",
          "note": [
            "Inhaled anesthetics have other targets as well, and no complete theory explains them."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure falls with the dose, and a fast rise in concentration sharply raises pulse and pressure",
          "unit": "-",
          "direction": "organ",
          "studied": "adults",
          "source": "labDes",
          "quote": "increasing concentrations of SUPRANE produce dose-dependent decreases in blood pressure.",
          "also": [
            {
              "source": "labDes",
              "quote": "A rapid increase in desflurane concentration is associated with marked increase in pulse rate, mean arterial pressure and levels of epinephrine and norepinephrine."
            }
          ]
        },
        "lungs": {
          "value": "irritates the airway and depresses breathing, which may stop above 1.5 MAC",
          "unit": "-",
          "direction": "organ",
          "studied": "adults put to sleep by mask, and volunteers",
          "source": "labDes",
          "quote": "it produces a high incidence of respiratory irritation (coughing, breathholding, apnea, increased secretions, laryngospasm).",
          "also": [
            {
              "source": "labDes",
              "quote": "The use of desflurane concentrations higher than 1.5 MAC may produce apnea."
            }
          ]
        },
        "brain": {
          "value": "blood flow falls by 22 percent at 1 MAC with normal carbon dioxide",
          "unit": "-",
          "direction": "organ",
          "studied": "nine men before coronary surgery",
          "source": "mielck98",
          "quote": "Concomitantly, CBF was significantly reduced by 22%"
        },
        "liver": {
          "value": "may cause hepatitis in people sensitized by an earlier halogenated anesthetic",
          "unit": "-",
          "direction": "organ",
          "studied": "US label warning",
          "source": "labDes",
          "quote": "SUPRANE may cause sensitivity hepatitis in patients who have been sensitized by previous exposure to halogenated anesthetics"
        },
        "kidney": {
          "value": "no difference from isoflurane in tests of kidney function",
          "unit": "-",
          "direction": "drug",
          "studied": "28 patients given desflurane during kidney transplantation, 30 given isoflurane",
          "source": "labDes",
          "quote": "no differences were found in a comparison of patients receiving either desflurane (N=28) or isoflurane (N=30) undergoing renal transplant."
        },
        "uterus": {
          "value": "relaxes the womb, and safety in labor or delivery has not been shown",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "US label statement",
          "source": "labDes",
          "quote": "The safety of SUPRANE during labor or delivery has not been demonstrated. SUPRANE is a uterine-relaxant."
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "meperidine",
      "name": "Meperidine",
      "plain": "Meperidine is an older opioid painkiller that acts for a few hours. It leaves behind a product that lasts much longer and can cause seizures.",
      "fields": {
        "onset": {
          "value": "about 10",
          "unit": "minutes to pain relief",
          "studied": "UK product characteristics, injection",
          "route": "Intramuscular, subcutaneous or intravenous injection",
          "source": "ukPeth",
          "quote": "The analgesic effect occurs after about 10 minutes following parenteral administration.",
          "also": [
            {
              "source": "ukPeth",
              "quote": "Pethidine Injection may be administered by subcutaneous, intramuscular or slow intravenous injection."
            }
          ]
        },
        "duration": {
          "value": "2 to 4",
          "unit": "hours of pain relief",
          "studied": "usual figure in the UK product characteristics for the injection",
          "source": "ukPeth",
          "quote": "Its analgesic effect usually lasts for 2 to 4 hours."
        },
        "half_life": {
          "value": "3 to 8",
          "unit": "hours",
          "studied": "healthy volunteers, US label for Demerol injection",
          "source": "dmDemerol",
          "quote": "The elimination half-life is 3 to 8 hours in healthy volunteers and is 1.3 to 2 times greater in post‑operative or cirrhotic patients."
        },
        "clearance": {
          "value": "1,017",
          "unit": "mL/min, mean systemic clearance",
          "studied": "four healthy men",
          "source": "mepPheny",
          "quote": "The presystemic metabolism of meperidine to normeperidine was examined in four healthy men before, during, and 3 wk after phenytoin.",
          "also": [
            {
              "source": "mepPheny",
              "quote": "Meperidine systemic clearance rose from 1017 +/- 225 ml/min (mean +/- SD) to 1280 +/- 130 ml/min during phenytoin dosing"
            }
          ]
        },
        "volume_of_distribution": {
          "value": "200 to 300",
          "unit": "L",
          "studied": "UK product characteristics for the injection",
          "source": "ukPeth",
          "quote": "It is widely distributed in the tissues with a volume of distribution of 200-300 litres"
        },
        "protein_binding": {
          "value": "60 to 80",
          "unit": "percent bound",
          "studied": "UK product characteristics, which also give about 60",
          "source": "ukPeth",
          "quote": "and is extensively protein bound (60-80%).",
          "also": [
            {
              "source": "ukPeth",
              "quote": "Approximately 60% of pethidine in plasma is protein-bound."
            }
          ]
        },
        "pka": {
          "value": "8.59",
          "unit": "pKa",
          "studied": "PubChem, reported value",
          "source": "pcMep",
          "quote": "pKa = 8.59"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "hydrolysis to meperidinic acid and demethylation to normeperidine",
          "unit": "-",
          "studied": "in the liver, UK product characteristics",
          "source": "ukPeth",
          "quote": "Pethidine is metabolised in the liver by hydrolysis to pethidinic acid or by demethylation to norpethidine and hydrolysis to norpethidinic acid,"
        },
        "elimination": {
          "value": "in the urine, 70% within 24 hours",
          "unit": "-",
          "studied": "UK product characteristics",
          "source": "ukPeth",
          "quote": "Pethidine is excreted via the urine (70% in 24hrs)."
        },
        "target": {
          "value": "opioid receptors, as an agonist",
          "unit": "-",
          "studied": "mechanism in the US and UK texts",
          "source": "dmDemerol",
          "quote": "is an opioid agonist with multiple actions qualitatively similar to those of morphine;",
          "also": [
            {
              "source": "ukPeth",
              "quote": "Like other opioids, pethidine binds to opioid receptors"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "fast or slow pulse, palpitations and low blood pressure reported",
          "unit": "-",
          "direction": "organ",
          "studied": "clinical studies and later reports",
          "source": "dmDemerol",
          "quote": "Flushing of the face, tachycardia, bradycardia, palpitation, hypotension",
          "also": [
            {
              "source": "dmDemerol",
              "quote": "associated with the use of meperidine were identified in clinical studies or postmarketing reports."
            }
          ]
        },
        "lungs": {
          "value": "weaker breathing through a direct action on the brain stem",
          "unit": "-",
          "direction": "organ",
          "studied": "US label for Demerol injection",
          "source": "dmDemerol",
          "quote": "Meperidine produces respiratory depression by direct action on brain stem respiratory centers."
        },
        "brain": {
          "value": "may raise the risk of a seizure, with or without an earlier seizure disorder",
          "unit": "-",
          "direction": "organ",
          "studied": "US label for Demerol injection",
          "source": "dmDemerol",
          "quote": "Meperidine may increase the risk of having a seizure in patients with or without a pre-existing seizure disorder."
        },
        "liver": {
          "value": "elimination half-life 1.3 to 2 times longer",
          "unit": "-",
          "direction": "drug",
          "studied": "patients after surgery or with cirrhosis",
          "source": "dmDemerol",
          "quote": "The elimination half-life is 3 to 8 hours in healthy volunteers and is 1.3 to 2 times greater in post‑operative or cirrhotic patients."
        },
        "kidney": {
          "value": "meperidine and normeperidine can build up",
          "unit": "-",
          "direction": "drug",
          "studied": "people with impaired kidneys",
          "source": "dmDemerol",
          "quote": "Accumulation of meperidine and/or its active metabolite, normeperidine, can occur in patients with renal impairment."
        },
        "uterus": {
          "value": "crosses the placenta and may weaken the newborn’s breathing",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "labor and delivery",
          "source": "dmDemerol",
          "quote": "Opioids cross the placenta and may produce respiratory depression and psycho-physiologic effects in neonates."
        }
      },
      "class": "Opioid",
      "route": "Intravenous, intramuscular or subcutaneous"
    },
    {
      "id": "oliceridine",
      "name": "Oliceridine",
      "plain": "Oliceridine is an intravenous opioid painkiller that works within minutes and wears off in a few hours. Large daily totals may affect the heart’s electrical rhythm.",
      "fields": {
        "onset": {
          "value": "2 to 5",
          "unit": "minutes to pain relief",
          "studied": "expected time after the first dose, US label",
          "route": "Intravenous",
          "source": "dmOli",
          "quote": "Onset of analgesic effect is expected within 2 to 5 minutes after the initial dose"
        },
        "duration": {
          "value": "1 to 3",
          "unit": "hours of effect",
          "studied": "published review",
          "route": "Intravenous",
          "source": "oliTan",
          "quote": "Duration of effect 15 1 to 3 hours"
        },
        "half_life": {
          "value": "1.3 to 3",
          "unit": "hours",
          "studied": "unchanged oliceridine, US label",
          "source": "dmOli",
          "quote": "is much longer than that of unchanged oliceridine (1.3-3 hours)."
        },
        "clearance": {
          "value": "55.3",
          "unit": "L/h, geometric mean",
          "studied": "eight healthy adults after one intravenous dose",
          "source": "oliOrgan",
          "quote": "of that observed in healthy subjects (55.3 L/h).",
          "also": [
            {
              "source": "oliOrgan",
              "quote": "versus 1 mg in healthy controls (n = 8)."
            }
          ]
        },
        "volume_of_distribution": {
          "value": "90 to 120",
          "unit": "L at steady state",
          "studied": "range of means in the US label",
          "source": "dmOli",
          "quote": "The mean steady-state volume of distribution of oliceridine ranges between 90-120 L indicating extensive tissue distribution."
        },
        "protein_binding": {
          "value": "77",
          "unit": "percent bound",
          "studied": "plasma, US label",
          "source": "dmOli",
          "quote": "The plasma protein binding of oliceridine is 77%.",
          "compare": {
            "n": 77,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa found in the US label, in PubChem or in the abstract of the discovery paper."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "in the liver, mainly by CYP3A4 and CYP2D6, to inactive products",
          "unit": "-",
          "studied": "laboratory studies, US label",
          "source": "dmOli",
          "quote": "In vitro studies suggest that oliceridine is metabolized primarily by CYP3A4 and CYP2D6 P450 hepatic enzymes,",
          "also": [
            {
              "source": "dmOli",
              "quote": "with minor contributions from CYP2C9 and CYP2C19 into inactive metabolites."
            }
          ]
        },
        "elimination": {
          "value": "broken down first, then about 70% of the products leave in urine and the rest in feces",
          "unit": "-",
          "studied": "US label",
          "source": "dmOli",
          "quote": "The majority of the metabolites (approximately 70%) are eliminated in the urine, with the remainder eliminated in the feces.",
          "also": [
            {
              "source": "dmOli",
              "quote": "Metabolic clearance is the major route of elimination of oliceridine,"
            }
          ]
        },
        "target": {
          "value": "mu opioid receptor, as an agonist",
          "unit": "-",
          "studied": "mechanism in the US label",
          "source": "dmOli",
          "quote": "is relatively selective for the mu-opioid receptor.",
          "also": [
            {
              "source": "dmOli",
              "quote": "The active ingredient in OLINVYK is oliceridine, an opioid agonist."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "QT interval longer by at most 11.7 milliseconds on average",
          "unit": "-",
          "direction": "organ",
          "studied": "65 healthy volunteers dosed over 24 hours",
          "source": "dmOli",
          "quote": "The maximum mean ΔΔQTcI was 11.7 ms (two-sided 90% UCI 14.7 ms) at 9 hours.",
          "also": [
            {
              "source": "dmOli",
              "quote": "crossover study in 65 healthy volunteers evaluated intermittent dosing over 24 hours"
            }
          ]
        },
        "lungs": {
          "value": "weaker breathing through a direct action on the brain stem",
          "unit": "-",
          "direction": "organ",
          "studied": "opioids as a group, US label",
          "source": "dmOli",
          "quote": "respiratory depression by direct action on brain stem respiratory centers."
        },
        "brain": {
          "value": "dizziness and headache, each in at least 10%",
          "unit": "-",
          "direction": "organ",
          "studied": "patients in two controlled trials after surgery",
          "source": "dmOli",
          "quote": "The most common adverse drug reactions (≥10%) in controlled efficacy trials (Study 1 and Study 2) were nausea, vomiting, dizziness, headache,"
        },
        "liver": {
          "value": "half-life of 4.3 hours in moderate and 5.8 in severe impairment, against 2.1",
          "unit": "-",
          "direction": "drug",
          "studied": "people with liver impairment and healthy controls",
          "source": "dmOli",
          "quote": "was increased in subjects with moderate (4.3 hours) or severe (5.8 hours) hepatic impairment, as compared with healthy subjects (2.1 hours),"
        },
        "kidney": {
          "value": "clearance not significantly different",
          "unit": "-",
          "direction": "drug",
          "studied": "eight people with end-stage kidney disease and eight healthy controls",
          "source": "dmOli",
          "quote": "In a study comparing subjects with end stage renal disease (N=8) to healthy age and sex−matched healthy subjects (N=8),",
          "also": [
            {
              "source": "dmOli",
              "quote": "no significant difference in oliceridine clearance was observed."
            }
          ]
        },
        "uterus": {
          "value": "contractions may be weaker, shorter and less frequent for a time",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "opioids in labor, not a consistent effect",
          "source": "dmOli",
          "quote": "can prolong labor through actions that temporarily reduce the strength, duration, and frequency of uterine contractions.",
          "also": [
            {
              "source": "dmOli",
              "quote": "However, this effect is not consistent"
            }
          ]
        }
      },
      "class": "Opioid",
      "route": "Intravenous"
    },
    {
      "id": "procaine",
      "name": "Procaine",
      "plain": "Procaine, once sold as Novocain, numbs a small area or a nerve for about an hour. It is broken down in the blood within minutes, and allergy is its best-known drawback.",
      "fields": {
        "onset": {
          "value": "about 2 to 5",
          "unit": "minutes",
          "studied": "label statement on Novocain without epinephrine, 0.25 to 2% solutions injected for infiltration or nerve block",
          "route": "Infiltration and nerve block",
          "source": "labNov",
          "quote": "the time of onset for sensory block ranging from about two to five minutes"
        },
        "duration": {
          "value": "about 1",
          "unit": "hour",
          "studied": "label statement on Novocain, 0.25 to 2% solutions injected for infiltration or nerve block",
          "route": "Infiltration and nerve block",
          "source": "labNov",
          "quote": "will normally provide anesthesia which is adequate for one hour."
        },
        "half_life": {
          "value": "7.69 ± 0.99",
          "unit": "minutes",
          "studied": "12 women under anesthesia for removal of the womb, after an infusion",
          "route": "Intravenous",
          "source": "pcInf",
          "quote": "an elimination half-life (t1/2 beta) of 7.69 +/- 0.99 minutes at both infusion rates.",
          "also": [
            {
              "source": "pcInf",
              "quote": "We studied 12 women undergoing hysterectomy during N2O-O2 and narcotic anesthesia."
            }
          ]
        },
        "clearance": {
          "value": "80 ± 10 at a slower infusion and 40 ± 10 at a faster one",
          "unit": "mL/kg/min",
          "studied": "12 women under anesthesia for removal of the womb, six at each rate",
          "route": "Intravenous",
          "source": "pcInf",
          "quote": "total body clearance 0.08 +/- 0.01 L/kg/min.",
          "also": [
            {
              "source": "pcInf",
              "quote": "the total body clearance 0.04 +/- 0.01 L/kg/min."
            }
          ]
        },
        "volume_of_distribution": {
          "value": "0.79 ± 0.14 at a slower infusion and 0.34 ± 0.07 at a faster one",
          "unit": "L/kg at steady state",
          "studied": "12 women under anesthesia for removal of the womb, six at each rate",
          "route": "Intravenous",
          "source": "pcInf",
          "quote": "the volume of distribution at steady-state was 0.79 +/- 0.14 L/kg",
          "also": [
            {
              "source": "pcInf",
              "quote": "the volume of distribution at steady-state 0.34 +/- 0.07 L/kg"
            }
          ]
        },
        "protein_binding": {
          "value": "6",
          "unit": "percent bound",
          "studied": "label statement, Germany, with binding to red blood cells counted in",
          "source": "procainDE",
          "quote": "Die Eiweißbindung wurde einschließlich der Erythrozyten-Bindung zu 6 % bestimmt."
        },
        "pka": {
          "value": "9.1",
          "unit": "-",
          "studied": "the hydrochloride at 25°C, on the German label",
          "source": "procainDE",
          "quote": "Der pKa-Wert für Procainhydrochlorid liegt bei 25°C bei 9,1."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Local anesthetic, not an inhaled gas."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Local anesthetic, not an inhaled gas."
          ]
        },
        "metabolism": {
          "value": "split by plasma cholinesterase into aminobenzoic acid and diethylaminoethanol",
          "unit": "-",
          "studied": "label statement on Novocain",
          "source": "labNov",
          "quote": "is rapidly hydrolyzed by plasma cholinesterase to para-aminobenzoic acid and diethylaminoethanol."
        },
        "elimination": {
          "value": "breakdown products in urine, less than 2% of the dose unchanged",
          "unit": "-",
          "studied": "label statement on Novocain",
          "source": "labNov",
          "quote": "less than 2% of the administered dose is recovered unchanged in the urine."
        },
        "target": {
          "value": "voltage-gated sodium channels",
          "unit": "-",
          "studied": "statement on the German label",
          "source": "procainDE",
          "quote": "wodurch Ionenkanäle, besonders Natriumkanäle blockiert werden."
        }
      },
      "organs": {
        "heart": {
          "value": "conduction, force and excitability fall at toxic levels, little change at usual ones",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on Novocain",
          "source": "labNov",
          "quote": "toxic blood concentrations depress cardiac conduction and excitability",
          "also": [
            {
              "source": "labNov",
              "quote": "changes in cardiac conduction, excitability, refractoriness, contractility, and peripheral vascular resistance are minimal."
            }
          ]
        },
        "lungs": {
          "value": "breathing may stop at toxic levels or after an injection into the spinal fluid by mistake",
          "unit": "-",
          "direction": "organ",
          "studied": "label statement on Novocain",
          "source": "labNov",
          "quote": "may result in underventilation or apnea"
        },
        "brain": {
          "value": "moods from euphoria to dysphoria and false perceptions, with fast waves on the brain tracing",
          "unit": "-",
          "direction": "organ",
          "studied": "31 people given intravenous doses, 24 of them with a psychiatric disorder",
          "source": "pcLimb",
          "quote": "Dose-related cognitive and sensory distortions and illusions were observed; affective experiences ranged widely from euphoric to dysphoric.",
          "also": [
            {
              "source": "pcLimb",
              "quote": "31 subjects (7 with affective disorders, 17 with borderline personality disorder, and 7 healthy normal volunteers)."
            }
          ]
        },
        "liver": {
          "value": "half-life of the breakdown up to 2.3 minutes, against 0.84",
          "unit": "-",
          "direction": "drug",
          "studied": "people with liver failure, on the German label",
          "source": "procainDE",
          "quote": "beträgt 0,84 Minuten",
          "also": [
            {
              "source": "procainDE",
              "quote": "ist bei Leberinsuffizienz auf bis zu 2,3 Minuten verlängert."
            }
          ]
        },
        "kidney": {
          "value": "half-life of the breakdown 1.4 minutes, against 0.84",
          "unit": "-",
          "direction": "drug",
          "studied": "people with damaged kidneys, on the German label",
          "source": "procainDE",
          "quote": "beträgt 0,84 Minuten",
          "also": [
            {
              "source": "procainDE",
              "quote": "bei Patienten mit Nierenschäden 1,4 Minuten"
            }
          ]
        },
        "uterus": {
          "value": "pressure in the womb rises with concentration",
          "unit": "-",
          "direction": "organ",
          "studied": "wombs of pigs that were not pregnant, in the laboratory",
          "source": "pcPig",
          "quote": "A dose-dependent increase in intrauterine pressure (IUP) in the isthmus and corpus uteri was observed after the administration of the ester-LA procaine",
          "also": [
            {
              "source": "pcPig",
              "quote": "contractility in non-pregnant swine uteri."
            }
          ]
        }
      },
      "class": "Local anesthetic",
      "route": "Injected"
    },
    {
      "id": "cocaine",
      "name": "Cocaine",
      "plain": "Cocaine numbs the lining of the nose and narrows its vessels before a procedure. It works fast, lasts half an hour or longer, and can strain the heart and cause addiction.",
      "fields": {
        "onset": {
          "value": "works rapidly",
          "unit": "-",
          "studied": "label statement on Numbrino, 4% cocaine on pads against the lining of the nose, without an added vasoconstrictor",
          "route": "On the lining of the nose",
          "source": "cocNumb",
          "quote": "topical anesthesia develops rapidly"
        },
        "duration": {
          "value": "30 minutes or longer",
          "unit": "-",
          "studied": "label statement on Numbrino, 4% cocaine on pads against the lining of the nose, without an added vasoconstrictor",
          "route": "On the lining of the nose",
          "source": "cocNumb",
          "quote": "persists for 30 minutes or longer"
        },
        "half_life": {
          "value": "mean 1.0 to 1.7",
          "unit": "hours",
          "studied": "healthy adults, Goprelto, 4% cocaine on pads in the nose",
          "route": "Intranasal",
          "source": "cocGop",
          "quote": "The mean elimination half-life of cocaine was 1.0 to 1.7 hours",
          "also": [
            {
              "source": "cocGop",
              "quote": "assessed in 74 healthy adult subjects across 4 studies."
            }
          ]
        },
        "clearance": {
          "value": "23",
          "unit": "mL/kg/min",
          "studied": "people given cocaine intravenously, as reported in a review",
          "route": "Intravenous",
          "source": "drakeCoc",
          "quote": "a total clearance of 23 ml/min/kg."
        },
        "volume_of_distribution": {
          "value": "about 2",
          "unit": "L/kg",
          "studied": "statement from published studies on the Numbrino label",
          "source": "cocNumb",
          "quote": "Its volume of distribution is approximately 2 L/kg."
        },
        "protein_binding": {
          "value": "about 84 to 92",
          "unit": "percent bound",
          "studied": "human plasma, statement from published studies on the Numbrino and Goprelto labels",
          "source": "cocNumb",
          "quote": "Cocaine has been described in literature as approximately 84-92% bound to human plasma proteins."
        },
        "pka": {
          "value": "8.6",
          "unit": "-",
          "studied": "the molecule itself, in a table of a review",
          "source": "navOld",
          "quote": "Cocaine ester 8.6"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Local anesthetic, not an inhaled gas."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Local anesthetic, not an inhaled gas."
          ]
        },
        "metabolism": {
          "value": "split by esterases of the liver and by cholinesterase in the blood, with a small part changed by CYP3A4 into active norcocaine",
          "unit": "-",
          "studied": "statement from published studies on the Numbrino label",
          "source": "cocNumb",
          "quote": "is N-demethylated by the CYP3A4 enzyme system to produce the active metabolite, norcocaine.",
          "also": [
            {
              "source": "cocNumb",
              "quote": "ecgonine methyl ester (major, but inactive metabolite) by plasma butyrylcholinesterase and hepatic carboxylesterase-2."
            }
          ]
        },
        "elimination": {
          "value": "breakdown products in urine, less than 5% unchanged",
          "unit": "-",
          "studied": "statement from published studies on the Numbrino label",
          "source": "cocNumb",
          "quote": "Cocaine is excreted almost exclusively in the urine, as metabolites. Only a minor fraction of cocaine is eliminated unchanged in the urine (<5%)."
        },
        "target": {
          "value": "voltage-gated sodium channels, and the uptake of norepinephrine and dopamine",
          "unit": "-",
          "studied": "statement on the UK label",
          "source": "cocUk",
          "quote": "inhibiting the permeability of the cell membrane to sodium ions during depolarisation",
          "also": [
            {
              "source": "cocUk",
              "quote": "blocking the re-uptake of noradrenaline and dopamine."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "rate 12 beats a minute higher than with placebo",
          "unit": "-",
          "direction": "organ",
          "studied": "32 healthy people, 4% solution on pads in the nose",
          "source": "cocNumb",
          "quote": "The mean placebo corrected change from baseline heart rate (90% two-sided upper confidence interval) are 12 (14) bpm and 20 (22) bpm",
          "also": [
            {
              "source": "cocNumb",
              "quote": "in 32 healthy subjects."
            }
          ]
        },
        "lungs": {
          "value": "faster and shallower breathing at higher doses, no change at low ones",
          "unit": "-",
          "direction": "organ",
          "studied": "statement on the UK label",
          "source": "cocUk",
          "quote": "Low doses of cocaine in humans do not change respiratory rate or depth",
          "also": [
            {
              "source": "cocUk",
              "quote": "a CNS mediated increase in respiratory rate and decrease in tidal volume is described."
            }
          ]
        },
        "brain": {
          "value": "restlessness, euphoria and a lower threshold for seizures",
          "unit": "-",
          "direction": "organ",
          "studied": "statement on the UK label",
          "source": "cocUk",
          "quote": "Seizures can occur, perhaps due to lowering of the seizure threshold",
          "also": [
            {
              "source": "cocUk",
              "quote": "restlessness, excitement, euphoria"
            }
          ]
        },
        "liver": {
          "value": "clearance less than half of normal",
          "unit": "-",
          "direction": "drug",
          "studied": "nine people with moderate liver disease, Goprelto in the nose",
          "source": "cocGop",
          "quote": "In moderately impaired subjects (n=9)",
          "also": [
            {
              "source": "cocGop",
              "quote": "the clearance was reduced by more than half"
            }
          ]
        },
        "kidney": {
          "value": "levels slightly higher",
          "unit": "-",
          "direction": "drug",
          "studied": "people with severe kidney disease, Goprelto in the nose",
          "source": "cocGop",
          "quote": "mean AUC and Cmax were slightly higher in subjects with severe renal impairment"
        },
        "uterus": {
          "value": "blood flow falls and the fetus gets less oxygen",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "five pregnant sheep given intravenous doses",
          "source": "cocEwe",
          "quote": "decreases in uterine blood flow.",
          "also": [
            {
              "source": "cocEwe",
              "quote": "Five pregnant ewes and their singleton fetuses"
            },
            {
              "source": "cocEwe",
              "quote": "These responses were accompanied by marked fetal hypoxemia, hypertension, and tachycardia."
            }
          ]
        }
      },
      "class": "Local anesthetic",
      "route": "Nasal (Goprelto)"
    },
    {
      "id": "cinchocaine",
      "name": "Cinchocaine",
      "plain": "Cinchocaine numbs sore skin in hemorrhoid ointments, where one US carton claims up to 8 hours. It is no longer sold in the US for spinal anesthesia, and few measurements of it in people were found.",
      "fields": {
        "onset": {
          "value": "rapid, with no figure given",
          "unit": "-",
          "studied": "label statement on a UK ointment with hydrocortisone",
          "route": "On the skin",
          "source": "dibUniO",
          "quote": "Cinchocaine has a rapid onset of action and is also long lasting."
        },
        "duration": {
          "value": "up to 8",
          "unit": "hours",
          "studied": "claim on the carton of a US 1% ointment, Nupercainal, 2016",
          "route": "On the skin",
          "source": "dibNup",
          "quote": "LONGEST LASTING INGREDIENT UP TO 8 HOURS"
        },
        "half_life": {
          "value": "not found",
          "note": [
            "A case report gives about 11 hours without saying who was measured, and a study in rats found 11.2 hours. No figure measured in people was found."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No clearance found in five US and UK labels, a review or searches for papers on its blood levels."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No volume of distribution found in five US and UK labels, a review or searches for papers on its blood levels."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure found in five US and UK labels, a review or a search for papers on its binding to protein."
          ]
        },
        "pka": {
          "value": "8.8",
          "unit": "-",
          "studied": "table in a review of 2022, which lists the drug among the esters",
          "source": "navOld",
          "quote": "Dibucaine ester 8.8"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Local anesthetic, not an inhaled gas."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Local anesthetic, not an inhaled gas."
          ]
        },
        "metabolism": {
          "value": "changed into several products, with an alcohol among the main ones in people",
          "unit": "-",
          "studied": "urine of rats, rabbits and people",
          "source": "dibMan",
          "quote": "M-8 and M-4 in man.",
          "also": [
            {
              "source": "dibMan",
              "quote": "others were identified as the 2'-hydroxyethoxy product (M-8, alcohol)"
            }
          ]
        },
        "elimination": {
          "value": "breakdown products leave in urine",
          "unit": "-",
          "studied": "urine of rats, rabbits and people",
          "source": "dibMan",
          "quote": "A total of ten basic metabolites other than dibucaine were detected in the urine samples of three species"
        },
        "target": {
          "value": "sodium channels",
          "unit": "-",
          "studied": "statement in a study of brain slices from people and mice",
          "source": "dibNeo",
          "quote": "a local amide anesthetic and sodium channel blocker"
        }
      },
      "organs": {
        "heart": {
          "value": "dangerous rhythm after the drug was swallowed",
          "unit": "-",
          "direction": "organ",
          "studied": "one child who survived",
          "source": "dibNel",
          "quote": "a potentially fatal dibucaine-induced wide-complex arrhythmia in a child"
        },
        "lungs": {
          "value": "breathing failed after the drug was swallowed",
          "unit": "-",
          "direction": "organ",
          "studied": "a child of three who died, reported in 1955",
          "source": "dibuTox",
          "quote": "The child succumbed after suffering severe respiratory and circulatory failure."
        },
        "brain": {
          "value": "seizures at lower doses than with lidocaine",
          "unit": "-",
          "direction": "organ",
          "studied": "report on three children who died after swallowing it",
          "source": "dibDay",
          "quote": "Compared with lidocaine, substantially lower doses of dibucaine may result in seizures, dysrhythmias, and death."
        },
        "liver": {
          "value": "said to split the absorbed drug, together with plasma",
          "unit": "-",
          "direction": "drug",
          "studied": "label statement on a UK ointment that calls the drug an ester there",
          "source": "dibUniO",
          "quote": "Following absorption, it is hydrolysed by esterases in the plasma and liver."
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No statement on kidney disease found in five US and UK labels, a monograph or a review."
          ]
        },
        "uterus": {
          "value": "safety in pregnancy not established",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "statement in a monograph on the ointment",
          "source": "dibuMono",
          "quote": "Safety and efficacy not established in pregnant women."
        }
      },
      "class": "Local anesthetic",
      "route": "Once spinal, now on the skin"
    },
    {
      "id": "curare",
      "name": "Tubocurarine",
      "plain": "The figures below come from studies in patients and volunteers, made under the anesthetics of the day, and several of them were read from the twitch of a stimulated thumb.",
      "fields": {
        "onset": {
          "value": "1.5 in infants, 2.7 in children and adolescents",
          "unit": "minutes",
          "studied": "infants, children and adolescents given equipotent doses of either alcuronium or d-tubocurarine",
          "route": "Intravenous",
          "source": "curKidsDose",
          "quote": "following equipotent dosages was 40-50% shorter in infants than in children or adolescents (1.5 vs 2.7 minutes, P less than 0.05)"
        },
        "duration": {
          "value": "more than 60",
          "unit": "minutes",
          "studied": "children of one to eight years under halothane and nitrous oxide",
          "route": "Intravenous",
          "context": "recovery of the first twitch to a quarter of control after an intubating dose",
          "source": "curKidsIntub",
          "quote": "Recovery times for d-tubocurarine and pancuronium were greater than sixty minutes."
        },
        "terminal_half_life": {
          "value": "346",
          "unit": "minutes",
          "studied": "five patients anesthetized with thiopental and nitrous oxide for gallbladder surgery",
          "context": "mean after a single intravenous dose",
          "source": "curPkMeijer",
          "quote": "Plasma disappearances of both drugs were triexponential, with mean terminal half-lives of 346 and 217 min for d-tubocurarine and metocurine, respectively."
        },
        "clearance": {
          "value": "1.56",
          "unit": "mL/kg/min",
          "studied": "six surgical patients without burns",
          "context": "unbound clearance after a single intravenous dose",
          "source": "curBurns",
          "quote": "intrinsic clearances (1.62 +/- 0.6 ml/kg/min vs 1.56 +/- 0.4 ml/kg/min, p greater than 0.05) were present in burned patients and control patients, respectively",
          "compare": {
            "n": 1.56,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.30",
          "unit": "L/kg at steady state",
          "studied": "patients aged 12 to 30 during nitrous oxide and halothane anesthesia",
          "source": "curKids",
          "quote": "0.52 +/- 0.22, 0.41 +/- 0.12, and 0.30 +/- 0.10 l/kg in infants, children, and adults, respectively",
          "compare": {
            "n": 0.3,
            "unit": "L/kg at steady state",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "56",
          "unit": "percent bound",
          "studied": "serum from patients without liver disease, by ultracentrifugation",
          "source": "curBinding",
          "quote": "The fraction bound to serum protein in normal patients was 56% for tubocurarine",
          "compare": {
            "n": 56,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "7.4, 8.6 and 9.7",
          "unit": "-",
          "studied": "titration of the chloride in 0.1 molar sodium chloride at 37 degrees",
          "source": "curIonization",
          "quote": "7.6, 8.65 and 9.65 at 25 degree C and 7.4, 8.6 and 9.7 at 37 degree C"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "A muscle relaxant, not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "A muscle relaxant, not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "none found",
          "unit": "-",
          "studied": "urine and bile of five patients given a labeled dose",
          "source": "curPkMeijer",
          "quote": "By ion-pair thin-layer chromatography, no metabolite of either compound was found in urine or bile."
        },
        "elimination": {
          "value": "46 to 95",
          "unit": "percent of the dose in the urine within 48 hours",
          "studied": "five patients given a labeled dose",
          "source": "curPkMeijer",
          "quote": "Renal excretions 48 hours after injection ranged from 46 to 95 per cent of the dose for d-tubocurarine"
        },
        "target": {
          "value": "the acetylcholine binding sites of the nicotinic receptor, which lie between its subunits",
          "unit": "-",
          "studied": "receptor from the Torpedo ray, labeled with the drug",
          "source": "curSites",
          "quote": "d-[3H]tubocurarine was used as a photoaffinity label for the acetylcholine binding sites on the nicotinic acetylcholine receptor (AcChoR) from Torpedo"
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure falls, in step with the histamine released",
          "unit": "-",
          "direction": "organ",
          "studied": "21 surgical patients",
          "source": "mossTubocurarine",
          "quote": "The log (plasma histamine) correlated with the dTc-induced hypotension"
        },
        "lungs": {
          "value": "bronchospasm reported after it was given with alcuronium",
          "unit": "-",
          "direction": "organ",
          "studied": "one asthmatic patient",
          "source": "curBronchospasm",
          "quote": "An asthmatic patient developed intense bronchospasm immediately following the administration of alcuronium and d-tubocurarine in the same anaesthetic."
        },
        "brain": {
          "value": "only small quantities reach the spinal fluid, too little to be expected to act there",
          "unit": "-",
          "direction": "organ",
          "studied": "nine patients given a single dose",
          "source": "curCsf",
          "quote": "The quantities of dTc found in the CSF are unlikely to produce any pharmacologic or adverse effect (e.g., convulsion) in man."
        },
        "liver": {
          "value": "a small share of the dose leaves in the bile",
          "unit": "-",
          "direction": "drug",
          "studied": "five patients given a labeled dose",
          "source": "curPkMeijer",
          "quote": "Biliary elimination of d-tubocurarine was greater than that of metocurine"
        },
        "kidney": {
          "value": "failure of the kidneys makes the block last longer, by slowing elimination",
          "unit": "-",
          "direction": "drug",
          "studied": "five patients with renal failure and five without",
          "source": "curPkRenal",
          "quote": "prolonged neuromuscular blockade from d-TC in patients with renal failure is due to decreased elimination rate of the drug"
        },
        "uterus": {
          "value": "some crosses the placenta to the baby",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "21 women having an elective cesarean section",
          "source": "curPlacenta",
          "quote": "with a feto-maternal ratio of 9 +/- 3% for atracurium and 12 +/- 5% for d-tubocurarine"
        }
      },
      "class": "Muscle relaxant"
    },
    {
      "id": "gallamine",
      "name": "Gallamine",
      "plain": "The figures below come from kinetic studies in surgical patients between 1978 and 1983, most of them from one group in Australia, and from a dose-response study of 1989.",
      "fields": {
        "onset": {
          "value": "66",
          "unit": "seconds",
          "studied": "10 adult women under nitrous oxide and narcotic anesthesia",
          "route": "Intravenous",
          "context": "time to half the twitch after a single injection",
          "source": "curOnset",
          "quote": "The comparable times following gallamine (n = 10) were 29 +/- 2, 42 +/- 3, 66 +/- 5, and 136 +/- 14 s",
          "also": [
            {
              "source": "curOnset",
              "quote": "the times to 5%, 20%, 50%, and 80% twitch depression were 68 +/- 5, 97 +/- 6, 141 +/- 8, and 222 +/- 18 s"
            }
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No duration was given in four kinetic studies, a dose-response study or a study of recovery, which reported that duration rose with the size of the dose but gave no figure."
          ]
        },
        "half_life": {
          "value": "134.58",
          "unit": "minutes",
          "studied": "17 patients given single or repeated doses during anesthesia for elective surgery",
          "context": "elimination phase of a two-compartment model",
          "source": "galPkOne",
          "quote": "the half-life (t1/2 beta), plasma clearance (Clp) and volume of distribution (Vd beta) were 134.58 min, 1.20 ml/min/kg and 225.28 ml/kg respectively"
        },
        "clearance": {
          "value": "1.20",
          "unit": "mL/kg/min",
          "studied": "the same 17 patients",
          "context": "plasma clearance pooled from single and repeated doses",
          "source": "galPkOne",
          "quote": "plasma clearance (Clp) and volume of distribution (Vd beta) were 134.58 min, 1.20 ml/min/kg and 225.28 ml/kg respectively",
          "compare": {
            "n": 1.2,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "225.28",
          "unit": "mL/kg",
          "studied": "the same 17 patients",
          "context": "volume of distribution in the elimination phase, not at steady state",
          "source": "galPkOne",
          "quote": "volume of distribution (Vd beta) were 134.58 min, 1.20 ml/min/kg and 225.28 ml/kg respectively"
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure for binding to plasma protein was found in five kinetic studies of gallamine in patients or in a review of the relaxants of its era."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No acid dissociation constant was found in the kinetic studies, the binding studies or the review of curare substitutes that were opened."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "A muscle relaxant, not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "A muscle relaxant, not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "none apparent",
          "unit": "-",
          "studied": "patients with and without a blocked bile duct, measured over 48 hours",
          "source": "galCholestasis",
          "quote": "The cumulative urinary excretion of gallamine during 48 h in both groups of patients was approximately 100%."
        },
        "elimination": {
          "value": "in the urine, unchanged, with next to nothing in the bile",
          "unit": "-",
          "studied": "patients having gallbladder, pelvic or orthopedic surgery",
          "source": "galExcretion",
          "quote": "The biliary excretion of gallamine appeared to be negligible in man.",
          "also": [
            {
              "source": "galExcretion",
              "quote": "the renal excretion of the unchanged drug was 53% (15-100%) of the administered dose in group I"
            }
          ]
        },
        "target": {
          "value": "the nicotinic receptor on the muscle side of the junction",
          "unit": "-",
          "studied": "statement in a review of the neuromuscular blockers",
          "source": "curMcManus",
          "quote": "The postsynaptic nicotinic receptor at the neuromuscular junction is the major site of action of depolarizing and nondepolarizing NMBs."
        }
      },
      "organs": {
        "heart": {
          "value": "the pulse quickens",
          "unit": "-",
          "direction": "organ",
          "studied": "40 awake adults",
          "source": "galHeart",
          "quote": "Awake heart rate increased 13 and 16 bpm (p less than 0.05) 1 and 3 minutes after gallamine."
        },
        "lungs": {
          "value": "carbon dioxide builds up when the patient is left to breathe alone",
          "unit": "-",
          "direction": "organ",
          "studied": "20 patients under nitrous oxide, oxygen and halothane",
          "source": "galLissive",
          "quote": "The rise in mean arterial carbon dioxide tension was, however, greater after injection of gallamine."
        },
        "brain": {
          "value": "a small amount crosses into the spinal fluid",
          "unit": "-",
          "direction": "organ",
          "studied": "patients given it intravenously",
          "source": "galCsf",
          "quote": "Patients receiving an intravenous injection of 2-3.8 mg/kg gallamine showed gallamine-like activity in their lumbar c.s.f."
        },
        "liver": {
          "value": "a blocked bile duct changes neither its clearance nor its half-life",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with extrahepatic cholestasis",
          "source": "galCholestasis",
          "quote": "No significant differences in the plasma clearance, T 1/2 beta or in the volume of distribution were observed with gallamine"
        },
        "kidney": {
          "value": "failing kidneys lengthen the half-life and cut the clearance",
          "unit": "-",
          "direction": "drug",
          "studied": "seven surgical patients with chronic renal failure",
          "source": "galRenal",
          "quote": "the elimination phase half-life (T and one-half beta) was significantly prolonged in renal failure with a marked reduction in the plasma clearance of gallamine"
        },
        "uterus": {
          "value": "newborns scored the same whether or not their mothers were given it before delivery",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "40 babies born by cesarean section",
          "source": "galCesarean",
          "quote": "The Apgar-score was practically identical in both groups."
        }
      },
      "class": "Muscle relaxant",
      "route": "Injected"
    },
    {
      "id": "decamethonium",
      "name": "Decamethonium",
      "plain": "Few figures for this drug were measured in people, and the ones below come from studies in volunteers, in animals and on isolated membrane, several of them made long after it had left practice.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No onset time was found in the two clinical studies of the 1990s, the study of tachyphylaxis, the study of cooling or a review of the relaxants."
          ]
        },
        "duration": {
          "value": "20 to 30",
          "unit": "minutes",
          "studied": "cats given doses that paralyzed the skeletal and breathing muscles",
          "route": "Not stated in the abstract",
          "source": "decAutonomic",
          "quote": "Doses of decamethonium sufficient to paralyse skeletal and respiratory muscles in the cat for 20 to 30 min"
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life was found in the clinical studies, in the work on labelled drug in cat muscle or in a review of the relaxants."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No clearance was found in the clinical studies, in the work on labelled drug in cat muscle or in a review of the relaxants."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No volume of distribution was found in the clinical studies or in the studies of labelled drug in muscle."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure for binding to plasma protein was found in the clinical studies, the binding studies on the receptor or a review of the relaxants."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No acid dissociation constant was found in the studies of its conformation, its channel behavior or its extraction from tissue."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "A muscle relaxant, not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "A muscle relaxant, not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "not found",
          "note": [
            "No account of its breakdown was found in the clinical studies, in the work on labelled drug in cat muscle or in a review of the relaxants."
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "No figure for its elimination in people was found. Slices of mouse kidney cortex take it up, which was studied as transport rather than as excretion."
          ]
        },
        "target": {
          "value": "the nicotinic receptor at the end plate, where it acts as a partial agonist",
          "unit": "-",
          "studied": "patches of membrane from a mouse muscle cell line",
          "source": "decPartial",
          "quote": "Decamethonium is a true partial agonist."
        }
      },
      "organs": {
        "heart": {
          "value": "the slowing of the heart by the vagus was blocked in most experiments",
          "unit": "-",
          "direction": "organ",
          "studied": "cats given paralyzing doses",
          "source": "decAutonomic",
          "quote": "The effects of vagal stimulation on heart-rate and intestinal contraction were blocked in most experiments"
        },
        "lungs": {
          "value": "the muscles of breathing are paralyzed along with the rest",
          "unit": "-",
          "direction": "organ",
          "studied": "cats given paralyzing doses",
          "source": "decAutonomic",
          "quote": "Doses of decamethonium sufficient to paralyse skeletal and respiratory muscles in the cat for 20 to 30 min"
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No effect on the brain was found in the studies that were opened, which covered patients, cats, rats and isolated membrane."
          ]
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No role for the liver was found in the clinical studies, a review of the relaxants or a review of acid-base balance."
          ]
        },
        "kidney": {
          "value": "slices of mouse kidney cortex take the drug up and hold it",
          "unit": "-",
          "direction": "drug",
          "studied": "mouse kidney cortex in a buffer",
          "source": "decKidneySlice",
          "quote": "Decamethonium accumulates in mouse kidney cortex slices incubated in Krebs-Ringer bicarbonate buffer (37 degrees C, pH 7.4) aerated with O2-CO2 95:5 v/v%."
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "No study of pregnancy, labor or the placenta was found. The one study in embryos was in chicks and gave the drug to the egg."
          ]
        }
      },
      "class": "Muscle relaxant"
    },
    {
      "id": "etidocaine",
      "name": "Etidocaine",
      "plain": "Most of the figures below were measured in the 1970s, in volunteers and patients given the drug epidurally, and the rest come from laboratory work on blood, muscle and nerve.",
      "fields": {
        "onset": {
          "value": "7",
          "unit": "minutes",
          "studied": "10 healthy volunteers given the 1 percent solution with epinephrine epidurally",
          "route": "Epidural",
          "context": "first loss of pinprick sensation",
          "source": "etiPeridural",
          "quote": "Initial onset of sensory analgesia to pin prick was faster for etidocaine (7 min) than for lidocaine (9 min)."
        },
        "duration": {
          "value": "379",
          "unit": "minutes",
          "studied": "the same volunteers",
          "route": "Epidural",
          "context": "total duration of sensory analgesia, mean",
          "source": "etiPeridural",
          "quote": "total duration (379 plus or minus 22 min vs. 190 plus or minus 8 min)"
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life was found in two reviews of the kinetics of these drugs, the study of its breakdown in people or the study of its binding in pregnancy."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No clearance figure in people was found. A study in dogs reports only the percentage by which convulsions reduced it."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No volume of distribution was found in the two reviews of the kinetics of these drugs or in the clinical studies that were opened."
          ]
        },
        "protein_binding": {
          "value": "85 to 95",
          "unit": "percent bound",
          "studied": "nine patients given the dilute solution for a block of the leg",
          "source": "etiObturator",
          "quote": "the protein binding rate was 85%-95%"
        },
        "pka": {
          "value": "not found",
          "note": [
            "No acid dissociation constant was found, though a review of these drugs ties the onset of action to that constant."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "A local anesthetic, not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "A local anesthetic, not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "broken down in the liver to at least eight products found in urine",
          "unit": "-",
          "studied": "urine of people given it epidurally",
          "source": "etiMetabolism",
          "quote": "Etidocaine and eight metabolites excreted in urine of man have been detected by g.l.c. and investigated by g.l.c.-mass spectrometry."
        },
        "elimination": {
          "value": "as those products, in the urine",
          "unit": "-",
          "studied": "urine of a patient followed for 48 hours",
          "source": "etiMetabolism",
          "quote": "The amounts of etidocaine and seven of its metabolites excreted in a 48 h urine following epidural administration to a patient have been estimated."
        },
        "target": {
          "value": "the local anesthetic site inside the voltage-gated sodium channel",
          "unit": "-",
          "studied": "rat brain channel grown in cells, with single residues changed",
          "source": "etiChannel",
          "quote": "Mutation I409A in IS6 reduced the affinity of the local anesthetic etidocaine for the inactivated state by 6-fold"
        }
      },
      "organs": {
        "heart": {
          "value": "the contraction of heart muscle weakens, and the upstroke of its action potential is damped",
          "unit": "-",
          "direction": "organ",
          "studied": "strips of guinea pig right ventricle",
          "source": "etiHeartMuscle",
          "quote": "Bupivacaine and etidocaine, 4 and 10 microM, showed reverse frequency-dependent depression of contractility"
        },
        "lungs": {
          "value": "peak expiratory flow stayed low for about 12 hours after surgery",
          "unit": "-",
          "direction": "organ",
          "studied": "patients given it or bupivacaine as intercostal blocks after an operation on the chest",
          "source": "etiThoracotomy",
          "quote": "Peak expiratory flow decreased to 35-40% of the pre-operative values and remained at this level for about 12 hours."
        },
        "brain": {
          "value": "the brain waves were unchanged even while the signs of toxicity were marked",
          "unit": "-",
          "direction": "organ",
          "studied": "volunteers given a toxic infusion",
          "source": "etiTolerance",
          "quote": "electroencephalography revealed no abnormalities in spite of marked subjective and objective signs of toxicity"
        },
        "liver": {
          "value": "the liver does nearly all the clearing of the amide anesthetics",
          "unit": "-",
          "direction": "drug",
          "studied": "adults, in a review of their kinetics",
          "source": "etiTucker",
          "quote": "In adults their clearance is almost entirely hepatic"
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No study of kidney disease was found. In newborns the kidneys clear a larger share of the amides than in adults, which a review puts down to their immature enzymes."
          ]
        },
        "uterus": {
          "value": "it crosses to the baby, at about 0.3 of the mother’s level",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "a study of transfer across the placenta",
          "source": "etiPlacenta",
          "quote": "The fetal/maternal total concentration ratios were approximately 0.3 for bupivacaine and etidocaine"
        }
      },
      "class": "Local anesthetic",
      "route": "Injected, including epidural"
    },
    {
      "id": "cyclopropane",
      "name": "Cyclopropane",
      "plain": "Cyclopropane dissolves little in blood, and patients went to sleep and woke up fast.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No measured time was found. A review of its history calls the onset very rapid."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No measured time to waking was found in the abstracts on cyclopropane in PubMed. A review of its history calls the recovery very rapid."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life was found in the abstracts on cyclopropane in PubMed."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled gas is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled gas is described by its partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "A paper of 1974 on binding of cyclopropane to protein is listed in PubMed without an abstract."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "not found",
          "note": [
            "No figure measured in people was found in the abstracts on cyclopropane. A table made for veterinary use gives 9.2%."
          ]
        },
        "blood_gas": {
          "value": "0.55",
          "unit": "-",
          "studied": "from a review table",
          "source": "chirality",
          "quote": "Blood–Gas Partition Coeff.\tPeriod of Common Use",
          "also": [
            {
              "source": "chirality",
              "quote": "cyclopropane (3)\t−32.9\t52.5\t0.55\t1930 to mid-1980s"
            }
          ]
        },
        "metabolism": {
          "value": "not found",
          "note": [
            "A paper of 1971 on its breakdown in the liver of pigs is listed in PubMed without an abstract."
          ]
        },
        "elimination": {
          "value": "in the breath, with traces for up to 60 minutes",
          "unit": "-",
          "studied": "children put to sleep with it",
          "source": "cyMason91",
          "quote": "We report the effect of cyclopropane used for induction of anaesthesia in children",
          "also": [
            {
              "source": "cyMason91",
              "quote": "falsely high readings of the expired maintenance agent occur for up to 60 minutes when using the Datex Capnomac"
            },
            {
              "source": "cyMason91",
              "quote": "This is because of the effect of low concentrations of cyclopropane expired from the patient."
            }
          ]
        },
        "target": {
          "value": "TREK-1 potassium channel and NMDA receptor",
          "unit": "-",
          "studied": "receptors and channels in the laboratory",
          "source": "cyGruss04",
          "quote": "TREK-1 is markedly activated by clinically relevant concentrations of nitrous oxide, xenon, and cyclopropane.",
          "also": [
            {
              "source": "cyGruss04",
              "quote": "yet strongly inhibit the N-methyl-d-aspartate subtype of glutamate receptors"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "pumping only slightly weaker at high doses",
          "unit": "-",
          "direction": "organ",
          "studied": "people, from a review",
          "source": "cyMerin75",
          "quote": "In man, high doses of the \"group 1\" inhalation anesthetics (diethylether, cyclopropane, and fluroxene) produce relatively minor depression of ventricular function"
        },
        "lungs": {
          "value": "breathing helped or taken over at all times",
          "unit": "-",
          "direction": "organ",
          "studied": "patients, from a chapter of 1963",
          "source": "cyDenson",
          "quote": "Practically, this means assisting or controlling the ventilation at all times."
        },
        "brain": {
          "value": "quick eye movements slow down at low levels",
          "unit": "-",
          "direction": "organ",
          "studied": "six healthy volunteers",
          "source": "cyYoshi91",
          "quote": "on the peak velocity of saccadic eye movements (PSV) in six healthy volunteers",
          "also": [
            {
              "source": "cyYoshi91",
              "quote": "Both concentrations of cyclopropane and halothane significantly depressed PSV"
            }
          ]
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "The studies of the liver under cyclopropane are listed in PubMed without an abstract."
          ]
        },
        "kidney": {
          "value": "blood vessels narrow",
          "unit": "-",
          "direction": "organ",
          "studied": "study of 1952, known by its title only",
          "source": "cyMiles52",
          "quote": "Renal vasoconstriction produced by ether and cyclopropane anaesthesia."
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "A paper of 1969 on human uterine muscle and cyclopropane is listed in PubMed without an abstract."
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "trichloroethylene",
      "name": "Trichloroethylene",
      "plain": "Trichloroethylene is taken up readily, and much of what is absorbed is broken down in the liver into products that leave slowly in the urine.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No measured time to the start of anesthesia was found in the studies and reviews that were opened."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No measured time to waking was found. A trial against enflurane reports that recovery was not significantly prolonged, without giving a figure."
          ]
        },
        "half_life": {
          "value": "41",
          "unit": "hours",
          "studied": "30 workers, urinary breakdown products",
          "source": "tceIkeda77",
          "quote": "The urinary biological half-life for trichloroethylene and tetrachloroethylene, 41 hr and 144 hr, respectively, appear to be the longest among the values for organic solvents.",
          "also": [
            {
              "source": "tceIkeda77",
              "quote": "The biological half-life study was carried out in 30 workers (24 males and 6 females) in five trichloroethylene workshops"
            }
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No plasma clearance was found in the reviews of its kinetics or in the studies of volunteers that were opened."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "The reviews describe where it goes by tissue partition coefficients and give no volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction in human plasma was found. One review notes only that binding to plasma proteins affects how long a chemical stays in the body."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "not found",
          "note": [
            "No MAC figure was found. A study of inhaled anesthetics and chromosomes used one MAC of trichloroethylene without saying what that concentration was."
          ]
        },
        "blood_gas": {
          "value": "high, and about 1.5 times lower in people than in mice",
          "unit": "-",
          "studied": "species comparison in a review of its metabolism",
          "source": "tceLash00",
          "quote": "After inhalation exposure, TCE is rapidly and extensively absorbed through the alveolar endothelium due to a high blood/gas partition coefficient.",
          "also": [
            {
              "source": "tceLash00",
              "quote": "Since the blood/gas partition coefficient in humans is approximately 1.5- and 2.5-fold lower than that in mice and rats, respectively,"
            }
          ]
        },
        "metabolism": {
          "value": "oxidized by CYP2E1 to chloral hydrate, trichloroethanol and trichloroacetate",
          "unit": "-",
          "studied": "people and laboratory animals, from a review",
          "source": "tceLash00",
          "quote": "CYP2E1 appears to be the major form with the highest affinity for TCE",
          "also": [
            {
              "source": "tceLash00",
              "quote": "Key P450-derived metabolites of TCE that have been associated with specific target organs, such as the liver and lungs, include chloral hydrate, trichloroacetate, and dichloroacetate."
            }
          ]
        },
        "elimination": {
          "value": "breathed out, and the breakdown products pass in the urine",
          "unit": "-",
          "studied": "workers and volunteers",
          "source": "watersTri",
          "quote": "these breakdown products are excreted through the kidneys",
          "also": [
            {
              "source": "tceIkeda77",
              "quote": "The respiratory half-life is shorter than the urinary half-life, both in trichloroethylene and in tetrachloroethylene."
            }
          ]
        },
        "target": {
          "value": "the sodium channel of the nerve membrane, whose selectivity it lowers",
          "unit": "-",
          "studied": "giant axons of the squid",
          "source": "tceShri76",
          "quote": "due to a decrease in selectivity of the peak transient channel and partly due to an accumulation of sodium ions inside"
        }
      },
      "organs": {
        "heart": {
          "value": "sudden death attributed to ventricular fibrillation",
          "unit": "-",
          "direction": "organ",
          "studied": "people after industrial exposure",
          "source": "watersTri",
          "quote": "Cases of sudden death following TCE exposure are generally attributed to ventricular fibrillation."
        },
        "lungs": {
          "value": "scarring that kept getting worse for three months after a single dose",
          "unit": "-",
          "direction": "organ",
          "studied": "mice",
          "source": "tceForkert94",
          "quote": "Trichloroethylene induces pulmonary fibrosis in mice."
        },
        "brain": {
          "value": "depressed, with headache, sleepiness and clumsiness",
          "unit": "-",
          "direction": "organ",
          "studied": "people who breathe it at work",
          "source": "tceAnnau81",
          "quote": "the central nervous system effects consist of headache, nausea, sleepiness, burning of the eyes",
          "also": [
            {
              "source": "watersTri",
              "quote": "Short exposures result in subjective symptoms such as headache, nausea, and incoordination."
            }
          ]
        },
        "liver": {
          "value": "damage reported in individual workers",
          "unit": "-",
          "direction": "organ",
          "studied": "people, from a review of 1966",
          "source": "tceSmith66",
          "quote": "although individual cases of liver damage in industrial workers have been reported"
        },
        "kidney": {
          "value": "protein and enzymes appear in the urine after heavy exposure",
          "unit": "-",
          "direction": "organ",
          "studied": "one worker overcome by the vapor",
          "source": "tceCarr07",
          "quote": "Acute renal involvement was revealed by a peak of urinary proteins and enzymes 7 h after exposure with a second peak 74 h after."
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "No study of its effect on the muscle of the womb was found. The teratology work put the solution into the womb of pregnant rats and looked at the young."
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "fluroxene",
      "name": "Fluroxene",
      "plain": "Fluroxene is largely breathed out again, and the part the liver works on becomes products more poisonous than the drug.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No measured time was found. A series of 80 patients calls the induction rapid."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No measured time to waking was found. In a series of 80 patients the reflexes returned rapidly."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life was found. The study in nine surgical patients followed the breath for five days and reports the share exhaled instead."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is described by its tissue and blood partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction in human plasma was found in the review of its metabolism or in the studies of patients that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "5.0",
          "unit": "vol percent",
          "studied": "rats, movement in response to a tail clamp",
          "source": "flGold75",
          "quote": "the minimum anesthetic concentration needed to prevent movement in response to tail clamping, was found to be 5.0 vol per cent fluroxene in the rat"
        },
        "blood_gas": {
          "value": "not found",
          "note": [
            "No blood and gas coefficient was found. A study of 1977 gives 0.81 between Krebs solution and air, and another measured its solubility in benzene, olive oil, Intralipid, octanol and lecithin."
          ]
        },
        "metabolism": {
          "value": "oxidized by cytochrome P-450 to trifluoroethanol and trifluoroacetic acid",
          "unit": "-",
          "studied": "people and laboratory animals, from a review",
          "source": "fiserova",
          "quote": "The trifluoroethyl moiety is oxidized to trifluoroethanol (TFE) and trifluoroacetic acid (TFAA), and the acute toxicity of fluroxene is related to this pathway."
        },
        "elimination": {
          "value": "58",
          "unit": "percent exhaled unchanged",
          "studied": "nine surgical patients, breath followed for five days",
          "source": "fiserova",
          "quote": "it was calculated that 58% of fluroxene was exhaled unaltered"
        },
        "target": {
          "value": "not found",
          "note": [
            "No receptor or channel study of fluroxene was found. Its strength instead tracks its solubility in a fatty phase, which a study of 1991 took as a stand in for the site it acts on."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "force of contraction falls directly",
          "unit": "-",
          "direction": "organ",
          "studied": "strips of rat heart muscle",
          "source": "flGold75",
          "quote": "The data indicate the fluroxene has a direct negative inotropic effect"
        },
        "lungs": {
          "value": "the narrowing of vessels in a part short of oxygen is held back",
          "unit": "-",
          "direction": "organ",
          "studied": "dogs",
          "source": "flMathers77",
          "quote": "Isoflurane and fluroxene progressively inhibited and at 2 MAC halved lobar HPV."
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No study of its effect on the brain was found among the abstracts on fluroxene in PubMed, which deal mostly with its breakdown and its toxicity."
          ]
        },
        "liver": {
          "value": "glutathione falls and cells die around the central veins after enzyme induction",
          "unit": "-",
          "direction": "organ",
          "studied": "mice and rats",
          "source": "flZum78",
          "quote": "After two hours of fluroxene anesthesia, glutathione in liver, lung, kidney, and blood was depleted by 93, 85, 85, and 61 per cent, respectively.",
          "also": [
            {
              "source": "flHarr79",
              "quote": "rats exposed to thses agents after enzyme induction developed gross centrilobular necrosis and died"
            }
          ]
        },
        "kidney": {
          "value": "glutathione falls",
          "unit": "-",
          "direction": "organ",
          "studied": "mice after two hours of anesthesia",
          "source": "flZum78",
          "quote": "After two hours of fluroxene anesthesia, glutathione in liver, lung, kidney, and blood was depleted by 93, 85, 85, and 61 per cent, respectively."
        },
        "uterus": {
          "value": "blood flow falls at the higher of two concentrations",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "pregnant monkeys",
          "source": "flEng76",
          "quote": "produced a significant decrease in maternal blood pressure (--27%), total peripheral resistance (--32%), and uterine blood flow (--27%)"
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "divinyl-ether",
      "name": "Divinyl ether",
      "plain": "Divinyl ether acted quickly, and no study of what becomes of it in the body was found.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No measured time was found. A report of 1937 calls the induction rapid."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No measured time to waking was found. The clinical papers are listed in PubMed by their titles alone."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life was found. No study of its kinetics in people or animals could be read."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is described by its tissue and blood partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction was found in the records that could be read."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "not found",
          "note": [
            "No MAC or equivalent figure was found. The study of its strength in mice, from 1956, is listed by its title alone."
          ]
        },
        "blood_gas": {
          "value": "not found",
          "note": [
            "No blood and gas coefficient was found. The tables of partition coefficients that could be read cover other anesthetics."
          ]
        },
        "metabolism": {
          "value": "not found",
          "note": [
            "No study of its breakdown was found. Work on other vinyl ethers turns on the epoxide that forms when liver enzymes act on them."
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "No measurement of how it leaves the body was found."
          ]
        },
        "target": {
          "value": "not found",
          "note": [
            "No receptor or channel study of divinyl ether was found."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "abnormal rhythms reported",
          "unit": "-",
          "direction": "organ",
          "studied": "patients, from a report of 1953 known by its title",
          "source": "dvColon53",
          "quote": "Cardiac arrhythmias during divinyl ether anesthesia."
        },
        "lungs": {
          "value": "breathing stops if too much is given",
          "unit": "-",
          "direction": "organ",
          "studied": "people, from a report of 1937",
          "source": "dvGold37",
          "quote": "overdoses produce respiratory paralysis, but not cardiac paralysis"
        },
        "brain": {
          "value": "abnormal motor movements reported",
          "unit": "-",
          "direction": "organ",
          "studied": "a report of 1956 known by its title alone",
          "source": "dvDiGio56",
          "quote": "Abnormal motor movements during divinyl ether anesthesia."
        },
        "liver": {
          "value": "little effect on how it works",
          "unit": "-",
          "direction": "organ",
          "studied": "people, from a report of 1937",
          "source": "dvGold37",
          "quote": "Has little effect on liver function"
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No study of kidney function under divinyl ether was found."
          ]
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "No study of its effect on the muscle of the womb was found, although it was used widely in childbirth."
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "xenon",
      "name": "Xenon",
      "plain": "A rare gas from the air that keeps patients asleep, wears off within minutes and costs too much for everyday use.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "The reviews and trials that were opened call it fast and time the waking, and none of the abstracts gives a time to sleep."
          ]
        },
        "duration": {
          "value": "3.4",
          "unit": "minutes",
          "studied": "women after a hysterectomy with an epidural",
          "context": "from the end of xenon to opening the eyes",
          "route": "Inhaled",
          "source": "gotoEmerge97",
          "quote": "Emergence times from xenon anesthesia were: T1, 3.4 +/- 0.9 min",
          "also": [
            {
              "source": "gotoEmerge97",
              "quote": "until the patient opened her eyes on command (T1)"
            }
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The leaflets, a review and the trials that were opened report waking times and no half-life."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "The leaflets, a review and the trials that were opened give no figure. The lungs clear the gas."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "The leaflets, a review and the trials that were opened give no figure."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "The sources describe weak attraction to sites on proteins and give no bound share in plasma."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Xenon is a single neutral atom and neither an acid nor a base."
          ]
        },
        "mac": {
          "value": "63.1",
          "unit": "%",
          "studied": "adult surgical patients",
          "source": "nakataMac01",
          "quote": "The MAC of xenon calculated as xenon concentration that would reduce MAC of sevoflurane to 0% was 63.1%.",
          "note": [
            "An older study gave 71%."
          ]
        },
        "blood_gas": {
          "value": "0.115",
          "unit": "-",
          "studied": "measured in blood in the laboratory",
          "source": "gotoBg98",
          "quote": "This technique yielded a blood-gas partition coefficient for xenon of 0.115 (95% confidence interval 0.107-0.123)."
        },
        "metabolism": {
          "value": "not found",
          "note": [
            "A review calls the gas unable to form covalent bonds. No measurement of its breakdown in the body turned up."
          ]
        },
        "elimination": {
          "value": "breathed out through the lungs",
          "unit": "-",
          "studied": "general description in a study of a xenon machine",
          "source": "stoppe13",
          "quote": "the time needed for the patient to exhale most part of the accumulated xenon"
        },
        "target": {
          "value": "NMDA receptor, blocked at the glycine site",
          "unit": "-",
          "studied": "general statement in a review",
          "source": "xenon",
          "quote": "Xenon blocks NMDA receptor at the glycine binding site"
        }
      },
      "organs": {
        "heart": {
          "value": "no change in how strongly the left side of the heart squeezed",
          "unit": "-",
          "direction": "organ",
          "studied": "patients having abdominal surgery",
          "source": "luttropp93",
          "quote": "There was no significant change after 5, 10 and 15 min of xenon anaesthesia.",
          "also": [
            {
              "source": "luttropp93",
              "quote": "Seventeen ASA 1 patients undergoing open cholecystectomy (n = 16) or abdominal hysterectomy (n = 1) were studied."
            }
          ]
        },
        "lungs": {
          "value": "higher pressure in the airways, from the density of the gas",
          "unit": "-",
          "direction": "organ",
          "studied": "ventilated pigs",
          "source": "baumertPig02",
          "quote": "xenon increases inspiratory pressure compared with other gas mixtures."
        },
        "brain": {
          "value": "blood flow in the gray matter 11.2% lower on average",
          "unit": "-",
          "direction": "organ",
          "studied": "nine healthy men under xenon alone",
          "source": "laitioFlow07",
          "quote": "xenon anesthesia decreased absolute rCBF by 11.2+/-8.6% in the gray matter"
        },
        "liver": {
          "value": "less blood in the portal vein and less oxygen supply",
          "unit": "-",
          "direction": "organ",
          "studied": "pigs under intravenous anesthesia with xenon added",
          "source": "iberXe08",
          "quote": "Portal venous blood flow decreased, while hepatic arterial blood flow was unchanged. The oxygen supply of the liver was reduced"
        },
        "kidney": {
          "value": "the fall in kidney filtering was 45% smaller than after isoflurane, which could be chance",
          "unit": "-",
          "direction": "organ",
          "studied": "patients who had part of a kidney removed",
          "source": "stevanovic17",
          "quote": "The maximum postoperative GFR decline was attenuated by 45% in the xenon-group (10.9 ml min",
          "also": [
            {
              "source": "stevanovic17",
              "quote": "but without significance ( P = 0.084)"
            }
          ]
        },
        "uterus": {
          "value": "more bleeding at delivery cannot be ruled out",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "no clinical experience, says the leaflet",
          "source": "lenoxPt",
          "quote": "Não pode ser excluído um aumento da tendência para a hemorragia uterina, durante intervenção obstétrica"
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "pancuronium",
      "name": "Pancuronium",
      "plain": "Pancuronium relaxes the muscles for a long time and makes the heart beat faster. Its effect can last beyond the end of an operation.",
      "fields": {
        "onset": {
          "value": "about 4",
          "unit": "minutes until the twitch is gone",
          "studied": "intubating dose under balanced anesthesia",
          "route": "Intravenous",
          "source": "labPan",
          "quote": "The intubating dose of 0.1 mg/kg (balanced anesthesia) will effectively abolish twitch response within approximately 4 minutes;"
        },
        "duration": {
          "value": "about 100",
          "unit": "minutes to 25% twitch recovery",
          "studied": "intubating dose under balanced anesthesia",
          "route": "Intravenous",
          "source": "labPan",
          "quote": "time from injection to 25% recovery from this dose is approximately 100 minutes.",
          "also": [
            {
              "source": "labPan",
              "quote": "The intubating dose of 0.1 mg/kg (balanced anesthesia)"
            }
          ]
        },
        "half_life": {
          "value": "89 to 161",
          "unit": "minutes",
          "studied": "range of reported elimination half-lives, US label",
          "source": "labPan",
          "quote": "The elimination half-life of pancuronium has been reported to range between 89–161 minutes."
        },
        "clearance": {
          "value": "about 1.1 to 1.9",
          "unit": "mL/kg/min",
          "studied": "plasma clearance on the US label",
          "source": "labPan",
          "quote": "plasma clearance is approximately 1.1–1.9 mL/minute/kg."
        },
        "volume_of_distribution": {
          "value": "241 to 280",
          "unit": "mL/kg",
          "studied": "US label",
          "source": "labPan",
          "quote": "The volume of distribution ranges from 241–280 mL/kg;"
        },
        "protein_binding": {
          "value": "about 87",
          "unit": "percent bound",
          "studied": "US monograph, while two laboratory studies found far less",
          "source": "ahfsPan",
          "quote": "Approximately 87% (mainly γ-globulin; albumin to a lesser extent)."
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the US label, the AHFS monograph or the PubChem record."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Pancuronium is injected and does not produce anesthesia."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Pancuronium is injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "up to 25% may become a 3-hydroxy form with half the potency",
          "unit": "-",
          "studied": "US label",
          "source": "labPan",
          "quote": "As much as 25% of an injected dose may be recovered as 3-hydroxy metabolite, which is half as potent a blocking agent as pancuronium."
        },
        "elimination": {
          "value": "about 40% in urine and 11% in bile",
          "unit": "-",
          "studied": "US label, pancuronium and its breakdown products together",
          "source": "labPan",
          "quote": "Approximately 40% of the total dose of pancuronium has been recovered in urine as unchanged pancuronium and its metabolites",
          "also": [
            {
              "source": "labPan",
              "quote": "and its metabolites while approximately 11% has been recovered in bile."
            }
          ]
        },
        "target": {
          "value": "acetylcholine receptors of the motor end plate, blocked by competition",
          "unit": "-",
          "studied": "US label",
          "source": "labPan",
          "quote": "It acts by competing for cholinergic receptors at the motor end-plate."
        }
      },
      "organs": {
        "heart": {
          "value": "heart rate, mean pressure and output rise moderately",
          "unit": "-",
          "direction": "organ",
          "studied": "patients under halothane",
          "source": "labPan",
          "quote": "The most characteristic circulatory effects of pancuronium, studied under halothane anesthesia, are a moderate rise in heart rate, mean arterial pressure and cardiac output;"
        },
        "lungs": {
          "value": "weakness or paralysis can stop breathing",
          "unit": "-",
          "direction": "organ",
          "studied": "block that outlasts the need for it",
          "source": "labPan",
          "quote": "This may vary from skeletal muscle weakness to profound and prolonged skeletal muscle paralysis resulting in respiratory insufficiency or apnea."
        },
        "brain": {
          "value": "no known effect on consciousness",
          "unit": "-",
          "direction": "organ",
          "studied": "US label",
          "source": "labPan",
          "quote": "Pancuronium bromide has no known effect on consciousness, the pain threshold or cerebration."
        },
        "liver": {
          "value": "half-life rose from 114 to 208 minutes",
          "unit": "-",
          "direction": "drug",
          "studied": "14 surgical patients with cirrhosis and 12 without liver disease",
          "source": "panLiver",
          "quote": "in the elimination half-life (T 1/2 beta) from 114 min to 208 min was observed in patients with cirrhosis.",
          "also": [
            {
              "source": "panLiver",
              "quote": "were measured in 14 surgical patients with cirrhosis and 12 patients free from liver disease undergoing abdominal surgery."
            }
          ]
        },
        "kidney": {
          "value": "half-life doubles",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with kidney failure, US label",
          "source": "labPan",
          "quote": "The elimination half-life is doubled, and the plasma clearance is reduced by approximately 60% in patients with renal failure."
        },
        "uterus": {
          "value": "umbilical venous level 19% of the maternal level",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "seven women at cesarean section after succinylcholine",
          "source": "panDailey",
          "quote": "At delivery, the ratio of the drug concentration in umbilical venous blood to that in maternal venous blood",
          "also": [
            {
              "source": "panDailey",
              "quote": "was 0.11 +/- 0.02 for vecuronium and 0.19 +/- 0.03 for pancuronium."
            },
            {
              "source": "panDailey",
              "quote": "an intravenous injection of vecuronium (n = 11) or pancuronium (n = 7), 0.04 mg/kg, was given."
            }
          ]
        }
      },
      "class": "Muscle relaxant",
      "route": "Intravenous"
    },
    {
      "id": "physostigmine",
      "name": "Physostigmine",
      "plain": "Physostigmine clears confusion caused by drugs that block acetylcholine. It works within minutes but wears off in about an hour, so the confusion can return.",
      "fields": {
        "onset": {
          "value": "within minutes",
          "unit": "-",
          "studied": "reversal of anticholinergic symptoms, US label",
          "route": "Intravenous",
          "source": "labPhys",
          "quote": "Dramatic reversal of the effects of anticholinergic symptoms can be expected in minutes after the intravenous administration of Physostigmine Salicylate Injection,"
        },
        "duration": {
          "value": "about 45 to 60",
          "unit": "minutes",
          "studied": "US label, while a US monograph gives 30 minutes to 5 hours",
          "source": "labPhys",
          "quote": "The duration of action of Physostigmine Salicylate Injection is relatively short, approximately 45 to 60 minutes."
        },
        "half_life": {
          "value": "22",
          "unit": "minutes",
          "studied": "surgical patients soon after the operation, elimination from plasma",
          "route": "Intravenous",
          "source": "physHartvig",
          "quote": "distribution and plasma elimination half-lives were 2.3 and 22 min, respectively.",
          "also": [
            {
              "source": "physHartvig",
              "quote": "have been studied in surgical patients in the early postoperative period."
            }
          ]
        },
        "clearance": {
          "value": "92.5",
          "unit": "L/h",
          "studied": "mean in surgical patients, range 47 to 163, while a study in Alzheimer’s disease found much more",
          "source": "physHartvig",
          "quote": "plasma clearance ranging from 47 to 163 l/h with a mean +/- s.d. of 92.5 +/- 37.7 l/h."
        },
        "volume_of_distribution": {
          "value": "46.5",
          "unit": "L",
          "studied": "mean in surgical patients",
          "source": "physHartvig",
          "quote": "The volume of distribution was 46.5 +/- 19.2 l"
        },
        "protein_binding": {
          "value": "29 to 43",
          "unit": "percent bound",
          "studied": "human plasma in the laboratory, more at higher drug levels",
          "source": "physUnni",
          "quote": "human plasma showed an increase in binding from 29% to 43% over a 50-fold increase in drug concentration."
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the US label, the AHFS monograph or the PubChem record."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Physostigmine is injected and is not an anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Physostigmine is injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "cholinesterases split it, and eseroline is one product",
          "unit": "-",
          "studied": "US monograph and an assay for human plasma",
          "source": "ahfsPhys",
          "quote": "Metabolized via hydrolysis by cholinesterases.",
          "also": [
            {
              "source": "physPinder",
              "quote": "novel HPLC assay for simultaneous determination of physostigmine and its metabolite eseroline"
            }
          ]
        },
        "elimination": {
          "value": "very little leaves in urine",
          "unit": "-",
          "studied": "US monograph, which calls the route not fully understood",
          "source": "ahfsPhys",
          "quote": "Not fully elucidated; very small amounts excreted in urine."
        },
        "target": {
          "value": "acetylcholinesterase, blocked reversibly",
          "unit": "-",
          "studied": "US label",
          "source": "labPhys",
          "quote": "Physostigmine Salicylate Injection inhibits the destructive action of acetylcholinesterase",
          "also": [
            {
              "source": "labPhys",
              "quote": "is a reversible anticholinesterase"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "can slow the heart",
          "unit": "-",
          "direction": "organ",
          "studied": "injection that is too fast, US label",
          "source": "labPhys",
          "quote": "Bradycardia and convulsions, if intravenous administration is too rapid."
        },
        "lungs": {
          "value": "may narrow the airways",
          "unit": "-",
          "direction": "organ",
          "studied": "side effect listed in the US monograph",
          "source": "ahfsPhys",
          "quote": "Observe patient for evidence of bronchial constriction; perform cardiac monitoring.",
          "also": [
            {
              "source": "ahfsPhys",
              "quote": "lacrimation, b dyspnea, b bronchospasm."
            }
          ]
        },
        "brain": {
          "value": "reverses delirium from blocked acetylcholine",
          "unit": "-",
          "direction": "organ",
          "studied": "87% of patients treated with it in a review of 52 poisonings",
          "source": "physBurns",
          "quote": "Physostigmine controlled agitation and reversed delirium in 96% and 87% of patients, respectively.",
          "also": [
            {
              "source": "physBurns",
              "quote": "We conducted a retrospective study of 52 consecutive patients"
            }
          ]
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No measurement in people with liver disease in the label, the AHFS monograph or the papers opened."
          ]
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No measurement in people with kidney disease in the label, the AHFS monograph or the papers opened."
          ]
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "The US label says only that safe use in pregnancy has not been established."
          ]
        }
      },
      "class": "Relaxant reversal",
      "route": "Intravenous or intramuscular"
    },
    {
      "id": "edrophonium",
      "name": "Edrophonium",
      "plain": "Edrophonium restores muscle strength after some relaxants within about a minute. It works poorly against a deep block and can slow the heart.",
      "fields": {
        "onset": {
          "value": "0.5 to 1",
          "unit": "minute",
          "studied": "first effect on the US label, while an intramuscular test in children takes two to ten minutes",
          "route": "Intravenous",
          "source": "labEnlon",
          "quote": "Its effect is manifest within 30 to 60 seconds after injection and lasts an average of 10 minutes.",
          "also": [
            {
              "source": "labEnlon",
              "quote": "there is a delay of two to ten minutes before a reaction is noted."
            }
          ]
        },
        "duration": {
          "value": "10",
          "unit": "minutes",
          "studied": "average on the US label, while a study under halothane found 66",
          "route": "Intravenous",
          "source": "labEnlon",
          "quote": "Its effect is manifest within 30 to 60 seconds after injection and lasts an average of 10 minutes.",
          "also": [
            {
              "source": "cronnelly82",
              "quote": "was injected as an iv bolus in combination with atropine (0.5 mg)."
            },
            {
              "source": "cronnelly82",
              "quote": "the duration of antagonism by edrophonium (66 min) did not differ from neostigmine (76 min)"
            }
          ]
        },
        "half_life": {
          "value": "56.6",
          "unit": "minutes",
          "studied": "elimination in seven surgical patients aged 27 to 57, while another study found 110",
          "source": "edroMatteo",
          "quote": "a prolonged elimination half-life (84.2 +/- 17 versus 56.6 +/- 16 min).",
          "also": [
            {
              "source": "edroMatteo",
              "quote": "in seven patients aged 76-87 yr and in seven patients aged 27-57 yr."
            }
          ]
        },
        "clearance": {
          "value": "12.1",
          "unit": "mL/kg/min",
          "studied": "seven surgical patients aged 27 to 57",
          "source": "edroMatteo",
          "quote": "decreased plasma clearance (5.9 +/- 2 versus 12.1 +/- 4 mL.kg-1.min-1)",
          "also": [
            {
              "source": "edroMatteo",
              "quote": "in seven patients aged 76-87 yr and in seven patients aged 27-57 yr."
            }
          ],
          "compare": {
            "n": 12.1,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No figure in the US label or in the abstracts of four kinetic studies."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure in the US label, the PubChem record or the abstracts of four kinetic studies."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the US label or the PubChem record."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Edrophonium is injected and is not an anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Edrophonium is injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "a glucuronide appears in bile",
          "unit": "-",
          "studied": "Gunn rats, from the title of a 1973 paper, no human figure found",
          "source": "edroGunn",
          "quote": "Biliary excretion of 14 C-edrophonium and its glucuronide metabolite in Gunn rats."
        },
        "elimination": {
          "value": "much of it through the kidneys",
          "unit": "-",
          "studied": "clearance 67% lower in patients without working kidneys",
          "source": "edroKidney",
          "quote": "had a significant increase in elimination half-life and a significant decrease (67%) in serum clearance",
          "also": [
            {
              "source": "edroKidney",
              "quote": "We conclude that absence of renal function decrease excretion of edrophonium"
            }
          ]
        },
        "target": {
          "value": "acetylcholinesterase, blocked reversibly",
          "unit": "-",
          "studied": "study of patients tested for myasthenia gravis",
          "source": "viennaEdro",
          "quote": "Edrophonium is a short-acting, reversible acetylcholinesterase inhibitor that can rapidly improve myasthenic symptoms."
        }
      },
      "organs": {
        "heart": {
          "value": "can slow for a moment",
          "unit": "-",
          "direction": "organ",
          "studied": "US label",
          "source": "labEnlon",
          "quote": "The transient bradycardia which sometimes occurs can be relieved by atropine sulfate."
        },
        "lungs": {
          "value": "may bring phlegm and narrow the airways",
          "unit": "-",
          "direction": "organ",
          "studied": "reactions common to this kind of drug, US label",
          "source": "labEnlon",
          "quote": "Respiratory: Increased tracheobronchial secretions, laryngospasm, bronchiolar constriction, paralysis of muscles of respiration",
          "also": [
            {
              "source": "labEnlon",
              "quote": "The following reactions common to anticholinesterase agents may occur, although not all of these reactions have been reported with the administration of ENLON,"
            }
          ]
        },
        "brain": {
          "value": "seizures are listed",
          "unit": "-",
          "direction": "organ",
          "studied": "reactions common to this kind of drug, US label",
          "source": "labEnlon",
          "quote": "CNS: Convulsions, dysarthria, dysphonia, dysphagia.",
          "also": [
            {
              "source": "labEnlon",
              "quote": "The following reactions common to anticholinesterase agents may occur, although not all of these reactions have been reported with the administration of ENLON,"
            }
          ]
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No measurement in people with liver disease in the US label or the papers opened."
          ]
        },
        "kidney": {
          "value": "clearance 67% lower and half-life longer",
          "unit": "-",
          "direction": "drug",
          "studied": "six patients having a transplant nephrectomy",
          "source": "edroKidney",
          "quote": "undergoing kidney transplant nephrectomy (n=6)",
          "also": [
            {
              "source": "edroKidney",
              "quote": "had a significant increase in elimination half-life and a significant decrease (67%) in serum clearance"
            }
          ]
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "The US label says only that safety in pregnancy has not been established."
          ]
        }
      },
      "class": "Relaxant reversal",
      "route": "Intravenous or intramuscular"
    },
    {
      "id": "thiopental",
      "name": "Thiopental",
      "plain": "Thiopental brings sleep in about half a minute, and people wake when it has spread from the brain into the rest of the body.",
      "fields": {
        "iv_bolus_onset": {
          "value": "30 to 40",
          "unit": "seconds",
          "studied": "not stated in the label",
          "route": "Intravenous",
          "source": "labThi",
          "quote": "Hypnosis is produced within 30 to 40 seconds."
        },
        "iv_bolus_duration": {
          "value": "20 to 30",
          "unit": "minutes",
          "studied": "not stated in the label",
          "route": "Intravenous",
          "source": "labThi",
          "quote": "unconsciousness occurs within 30 seconds and will be continued for 20 to 30 minutes after a single dose."
        },
        "terminal_half_life": {
          "value": "11.5",
          "unit": "hours",
          "studied": "five women having gynecologic surgery",
          "context": "after one intravenous dose",
          "source": "morgan81a",
          "quote": "elimination half-life 11.5 h (SD equals 1.0)",
          "also": [
            {
              "source": "morgan81a",
              "quote": "who received a bolus intravenous dose of the drug for induction of anesthesia for gynecologic surgery."
            }
          ]
        },
        "clearance": {
          "value": "3.9",
          "unit": "mL/kg/min",
          "studied": "nine surgical patients with normal liver and kidneys",
          "source": "pandele83",
          "quote": "plasma clearance based upon total drug concentrations was 3.9 +/- 1.2 ml X min-1 X kg-1 in the normal group",
          "compare": {
            "n": 3.9,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "2.3",
          "unit": "L/kg at steady state",
          "studied": "nine surgical patients with normal liver and kidneys",
          "source": "pandele83",
          "quote": "The total apparent volume of distribution at steady state was of 2.3 +/- 0.5 1 X kg-1 in the controls",
          "compare": {
            "n": 2.3,
            "unit": "L/kg at steady state",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "80 to 90",
          "unit": "percent bound",
          "studied": "at therapeutic levels, group not stated",
          "source": "labThi",
          "quote": "The plasma protein binding is 80-90% at therapeutic concentration level."
        },
        "pka": {
          "value": "7.6",
          "unit": "-",
          "studied": "given in a laboratory study of binding to human albumin",
          "source": "albumin83",
          "quote": "(pKa = 7.6)",
          "also": [
            {
              "source": "albumin83",
              "quote": "ionised and nonionized drug (pKa = 7.6)"
            }
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Thiopental is injected, not breathed in."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Thiopental is injected, not breathed in."
          ]
        },
        "metabolism": {
          "value": "broken down mainly in the liver",
          "unit": "-",
          "studied": "not stated in the label",
          "source": "labThi",
          "quote": "During one hour 10-15 % is metabolized, mainly in the liver."
        },
        "elimination": {
          "value": "about 0.3% leaves unchanged in the urine",
          "unit": "-",
          "studied": "not stated in the label",
          "source": "labThi",
          "quote": "Only approximately 0.3% is excreted unchanged in the urine."
        },
        "target": {
          "value": "GABA-A receptor",
          "unit": "-",
          "studied": "receptor studies",
          "source": "oaThi",
          "quote": "the molecule binds to the gamma-aminobutyric acid (GABA)-A receptor"
        }
      },
      "organs": {
        "heart": {
          "value": "output falls",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labThi",
          "quote": "Thiopental sodium causes respiratory depression and a reduction in cardiac output"
        },
        "lungs": {
          "value": "breaths get shallower, with short pauses",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labThi",
          "quote": "Momentary apnea following each injection is typical, and progressive decrease in the amplitude of respiration appears with increasing dosage."
        },
        "brain": {
          "value": "oxygen use falls by up to half",
          "unit": "-",
          "direction": "organ",
          "studied": "group not stated",
          "source": "oaThi",
          "quote": "The decrease in CMRO 2 (up to 50% normal) is greater than the decrease in CBF."
        },
        "liver": {
          "value": "more unbound drug in cirrhosis",
          "unit": "-",
          "direction": "drug",
          "studied": "eight patients with cirrhosis",
          "source": "pandele83",
          "quote": "was increased significantly to 25.2 +/- 3.9% in the patients with cirrhosis."
        },
        "kidney": {
          "value": "more unbound drug in kidney disease",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with kidney disease",
          "source": "ghoneim75",
          "quote": "while in patients with renal disease 55.7 plus or minus 1.5 per cent remained unbound."
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "The UK label, OpenAnesthesia and PubMed abstracts on cesarean section were read. None that was opened gave a measured effect on the womb."
          ]
        }
      },
      "class": "Induction agent",
      "route": "Intravenous"
    },
    {
      "id": "halothane",
      "name": "Halothane",
      "plain": "Halothane is a sweet-smelling liquid that is turned into vapor and breathed in. It rarely destroys the liver, and many countries have given it up.",
      "fields": {
        "onset": {
          "value": "2.7",
          "unit": "minutes",
          "studied": "children with cancer, breathing it with nitrous oxide, mean time from face mask to skin preparation",
          "route": "Inhaled",
          "source": "fisher85",
          "quote": "was faster with halothane (2.7 +/- 1.0 min, mean +/- SD, n = 46)",
          "also": [
            {
              "source": "fisher85",
              "quote": "time from placement of facemask to beginning of skin preparation"
            }
          ]
        },
        "duration": {
          "value": "eyes open on command a mean of 8.8 minutes after it is turned off",
          "unit": "-",
          "studied": "patients whose gas was stopped at once, from a group of 14 on halothane",
          "route": "Inhaled",
          "source": "gaumann92",
          "quote": "Recovery time from anaesthesia with fast alveolar washout was 8.8 (4.0) min for halothane",
          "also": [
            {
              "source": "gaumann92",
              "quote": "at first eye opening in response to a verbal command during recovery from anaesthesia"
            }
          ],
          "note": [
            "The effect lasts as long as the gas is breathed, so the figure is the time to waking."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The label, OpenAnesthesia and the washout study in volunteers were read. They describe how the level in the lungs falls, not a half-life."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No clearance in the usual unit was found in the label, OpenAnesthesia or the PubMed abstracts that were opened."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No volume was found in the label, OpenAnesthesia or the PubMed abstracts that were opened."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction was found in the label, OpenAnesthesia or the PubMed abstracts that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "PubChem lists halothane as an uncharged molecule."
          ]
        },
        "mac": {
          "value": "0.75%",
          "unit": "-",
          "studied": "eight women who were not pregnant, median",
          "source": "chan96",
          "quote": "the nonpregnant women, 0.75 vol% (0.70 to 0.78)"
        },
        "blood_gas": {
          "value": "2.5",
          "unit": "-",
          "studied": "at 37 degrees Celsius",
          "source": "labHal",
          "quote": "The blood/gas coefficient is 2.5 at 37° C"
        },
        "metabolism": {
          "value": "15.7% broken down",
          "unit": "-",
          "studied": "estimate in Japanese surgical patients who breathed it for one hour",
          "source": "shira90",
          "quote": "halothane (uptake, 653 ml/m2/MAC; degradation rate 15.7%)",
          "also": [
            {
              "source": "shira90",
              "quote": "estimated degradation rate of 3.3%"
            },
            {
              "source": "shira90",
              "quote": "undergoing minor elective surgery with endotracheal general anesthesia"
            }
          ]
        },
        "elimination": {
          "value": "64% of what was taken up is breathed out",
          "unit": "-",
          "studied": "eight volunteers, mean",
          "source": "yasudaDes",
          "quote": "exceeded recovery of halothane (64 +/- 9%)."
        },
        "target": {
          "value": "GABA, glycine, NMDA and nicotinic receptors, and potassium channels",
          "unit": "-",
          "studied": "receptor studies",
          "source": "oaHal",
          "quote": "enhancing inhibitory neurotransmitters such as gamma-aminobutyric acid and glycine, while suppressing excitatory neurotransmitters such as N-methyl-D-aspartate",
          "also": [
            {
              "source": "oaHal",
              "quote": "inhibiting nicotinic acetylcholine receptors."
            },
            {
              "source": "oaHal",
              "quote": "Halothane also activates K2P potassium channels"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "weaker beat, lower pressure, often a slower pulse",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labHal",
          "quote": "Halothane anesthesia reduces the blood pressure, and frequently decreases the pulse rate.",
          "also": [
            {
              "source": "oaHal",
              "quote": "Halothane causes myocardial depression, in turn decreasing cardiac output (CO) and mean arterial pressure."
            }
          ]
        },
        "lungs": {
          "value": "breaths may turn fast and shallow, and the bronchi widen",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labHal",
          "quote": "There may be tachypnea with reduced tidal volume and alveolar ventilation.",
          "also": [
            {
              "source": "labHal",
              "quote": "It causes bronchodilation."
            }
          ]
        },
        "brain": {
          "value": "more blood flow, less oxygen use",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "oaHal",
          "quote": "It increases cerebral blood flow while decreasing cerebral metabolic rate of oxygen consumption."
        },
        "liver": {
          "value": "rarely, severe damage by the immune system",
          "unit": "-",
          "direction": "organ",
          "studied": "about 1 in 6,000 to 1 in 35,000 exposures",
          "source": "oaHal",
          "quote": "has been reported to range from 1/6000 to 1/35,000 halothane exposures"
        },
        "kidney": {
          "value": "less blood flow and filtering for a time",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "oaHal",
          "quote": "It can cause transient decreases in renal blood flow and glomerular filtration rate."
        },
        "uterus": {
          "value": "contractions weaken markedly above half the MAC",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "healthy women just after giving birth",
          "source": "marx78",
          "quote": "Frequency and intensity of contractions diminished markedly when blood levels exceeded the equivalent of 1/2 MAC",
          "also": [
            {
              "source": "marx78",
              "quote": "Postpartum uterine pressures were measured in healthy women"
            }
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "enflurane",
      "name": "Enflurane",
      "plain": "Enflurane is a liquid that is turned into vapor and breathed in. It can set off seizure activity in the brain, which is why it is not commonly used.",
      "fields": {
        "onset": {
          "value": "7 to 10",
          "unit": "minutes",
          "studied": "patients breathing the concentrations in the Canadian label, to surgical anesthesia",
          "route": "Inhaled",
          "source": "labEnf",
          "quote": "In general, inspired concentrations of 2.0% to 4.5% ENFLURANE produce surgical anesthesia in 7 to 10 minutes."
        },
        "duration": {
          "value": "eyes open on command a mean of 22 minutes after it is turned off",
          "unit": "-",
          "studied": "patients whose gas was stopped at once, from a group of 16 on enflurane",
          "route": "Inhaled",
          "source": "gaumann92",
          "quote": "but significantly shorter than for enflurane (22 (10) min)",
          "also": [
            {
              "source": "gaumann92",
              "quote": "at first eye opening in response to a verbal command during recovery from anaesthesia"
            }
          ],
          "note": [
            "The effect lasts as long as the gas is breathed, so the figure is the time to waking."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life was found in the Canadian label or the PubMed abstracts that were opened. The simulated time for the level in the brain to halve is given instead."
          ]
        },
        "context_sensitive_half_time": {
          "value": "under 5 minutes, with no significant rise as anesthesia gets longer",
          "unit": "-",
          "studied": "computer simulation of the level in the brain",
          "source": "bailey97",
          "quote": "The context-sensitive half-times for all four anesthetics are small (<5 min) and do not increase significantly with increasing duration of anesthesia.",
          "note": [
            "The time to a fall of 80% does get longer, to about 35 minutes."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No clearance in the usual unit was found in the Canadian label or the PubMed abstracts that were opened."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No volume was found in the Canadian label or the PubMed abstracts that were opened."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction was found in the Canadian label or the PubMed abstracts that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "PubChem lists enflurane as an uncharged molecule."
          ]
        },
        "mac": {
          "value": "1.65%",
          "unit": "-",
          "studied": "eight women who were not pregnant, median",
          "source": "chan96",
          "quote": "1.65 vol% (1.45 to 1.75), P = 0.0007"
        },
        "blood_gas": {
          "value": "1.91",
          "unit": "-",
          "studied": "at 37 degrees Celsius",
          "source": "labEnf",
          "quote": "The blood/gas coefficient is 1.91 at 37"
        },
        "metabolism": {
          "value": "1.3% broken down",
          "unit": "-",
          "studied": "estimate in Japanese surgical patients who breathed it for one hour",
          "source": "shira90",
          "quote": "enflurane (1150 ml/m2/MAC; 1.3%)",
          "also": [
            {
              "source": "shira90",
              "quote": "estimated degradation rate of 3.3%"
            },
            {
              "source": "shira90",
              "quote": "undergoing minor elective surgery with endotracheal general anesthesia"
            }
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "The Canadian label and the PubMed abstracts that were opened give the share broken down, not a measured share breathed out."
          ]
        },
        "target": {
          "value": "GABA-A, glycine, AMPA and NMDA receptors",
          "unit": "-",
          "studied": "spinal cord of rats and mice",
          "source": "grass06",
          "quote": "The effects of enflurane were mediated 26% by GABAA receptors and 29% by glycine receptors.",
          "also": [
            {
              "source": "cheng00",
              "quote": "Enflurane directly depresses glutamate AMPA and NMDA currents in mouse spinal cord motor neurons"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "lower pressure, steady rhythm",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labEnf",
          "quote": "Progressive increases in depth of anesthesia produce corresponding increases in hypotension.",
          "also": [
            {
              "source": "labEnf",
              "quote": "the cardiac rhythm remains remarkably stable."
            }
          ]
        },
        "lungs": {
          "value": "smaller breaths at an unchanged rate",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labEnf",
          "quote": "This is a result of a decrease in tidal volume with rate of respiration remaining essentially constant."
        },
        "brain": {
          "value": "seizure patterns when anesthesia is deep",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labEnf",
          "quote": "This electroencephalographic pattern associated with deep anesthesia is exacerbated by hyperventilation"
        },
        "liver": {
          "value": "rarely, unexplained injury up to liver failure",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labEnf",
          "quote": "Unexplained mild, moderate and severe liver injury including hepatic failure may rarely follow anesthesia with ENFLURANE."
        },
        "kidney": {
          "value": "fluoride set free, usually at low levels",
          "unit": "-",
          "direction": "organ",
          "studied": "general use",
          "source": "labEnf",
          "quote": "low peak levels of serum fluoride averaging 15 mcgmol/L."
        },
        "uterus": {
          "value": "contractions weaken markedly above half the MAC",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "healthy women just after giving birth",
          "source": "marx78",
          "quote": "Frequency and intensity of contractions diminished markedly when blood levels exceeded the equivalent of 1/2 MAC",
          "also": [
            {
              "source": "marx78",
              "quote": "Postpartum uterine pressures were measured in healthy women"
            }
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "heparin",
      "name": "Heparin",
      "plain": "Heparin stops blood from clotting by speeding up a natural brake in the blood. Its level falls by half in 60 to 90 minutes at usual intravenous doses, and protamine reverses it.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No measured onset found in four studies of blood levels or two reviews. They give levels in the blood and half-lives but no start of effect."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No duration found in the same papers, which give half-lives. The effect depends on the dose. During bypass it is kept up with added doses as needed, and protamine reverses it at the end."
          ]
        },
        "half_life": {
          "value": "60 to 90",
          "unit": "minutes",
          "studied": "statement in a review, usual intravenous doses",
          "route": "Intravenous",
          "source": "hpReview24",
          "quote": "The half-life of UFH is dose-dependent, ranging from 60 to 90 minutes at usual intravenous (IV) doses.",
          "note": [
            "Healthy volunteers averaged 1.36 hours and obese volunteers 2.13 hours in an older study. The half-life grows with the dose."
          ]
        },
        "clearance": {
          "value": "1.18",
          "unit": "L/h",
          "studied": "41 patients enrolled on bypass in Beijing, 32 of whom completed the study, fitted by a model",
          "source": "hpModel15",
          "quote": "1.18 (7.25) 1.18 0.99, 1.35",
          "also": [
            {
              "source": "hpModel15",
              "quote": "Thirty-two patients completed the clinical study."
            },
            {
              "source": "hpModel15",
              "quote": "41 study patients underwent CPB during cardiac surgery"
            }
          ],
          "note": [
            "Clearance falls as the dose rises, so this figure belongs to the large doses of heart surgery."
          ]
        },
        "volume_of_distribution": {
          "value": "3.04",
          "unit": "L in the central compartment",
          "studied": "41 patients enrolled on bypass in Beijing, 32 of whom completed the study, fitted by a model",
          "source": "hpModel15",
          "quote": "VUFH-C (L)\t3.04 (8.09)\t3.02\t2.57, 3.51",
          "also": [
            {
              "source": "hpModel15",
              "quote": "Thirty-two patients completed the clinical study."
            }
          ],
          "note": [
            "This is close to the volume of the blood plasma, to which a review of 1980 says the drug is mostly confined."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No percentage found. Two studies and two reviews describe wide binding to many proteins of the blood, which differs from patient to patient and with illness."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "Not found in two reviews of its structure. It is a mixture of chains with many acidic groups and not a single acid."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "taken up, and in all likelihood broken down, by cells of the reticuloendothelial system",
          "unit": "-",
          "studied": "statement in a review",
          "source": "hpEstes80",
          "quote": "In all likelihood, the anticoagulant is transferred to reticuloendothelial cells, which may also provide the means for its degradation."
        },
        "elimination": {
          "value": "cells that clear the blood at low doses, the kidneys more at high doses",
          "unit": "-",
          "studied": "statement in a review",
          "source": "hpBoneu90",
          "quote": "At low doses, unfractionated heparin (UH) is removed mainly via the saturable mechanism, while at higher doses",
          "also": [
            {
              "source": "hpBoneu90",
              "quote": "The non-saturable mechanism is represented by renal excretion."
            }
          ],
          "note": [
            "A review of 1980 held instead that the kidneys take no part."
          ]
        },
        "target": {
          "value": "antithrombin",
          "unit": "-",
          "studied": "statement in a review",
          "source": "hpRes22",
          "quote": "Heparin exerts its anticoagulant action indirectly by binding to AT, a serine protease inhibitor"
        }
      },
      "organs": {
        "heart": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No direct effect on the heart was found in the abstracts read. One paper warned in 1980 that more fatty acids in the blood might make the heart work harder."
          ]
        },
        "lungs": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "Papers on it and the lungs dealt with clots in them or with protamine. No effect of heparin alone was found."
          ]
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No effect on the brain was found, apart from bleeding after an overdose."
          ]
        },
        "liver": {
          "value": "half-life 27.8 minutes in sudden liver failure, against 50.2 in healthy people",
          "unit": "-",
          "direction": "drug",
          "studied": "patients with fulminant liver failure after one intravenous dose",
          "source": "hpSette85",
          "quote": "(t 1/2 = 27.8 +/- 2.9 min compared to t 1/2 = 50.2 +/- 2.7 min in normal controls p less than 0.001)",
          "also": [
            {
              "source": "hpSette85",
              "quote": "patients with fulminant hepatic failure (FHF) after a single intravenous dose of heparin"
            }
          ],
          "note": [
            "Measured by the effect on factor Xa. In lasting liver disease it did not differ from healthy people."
          ]
        },
        "kidney": {
          "value": "more salt in the urine and, less predictably, less potassium",
          "unit": "-",
          "direction": "organ",
          "studied": "review of human and animal studies",
          "source": "hpOster95",
          "quote": "Aldosterone suppression results in natriuresis and less predictably in decreased excretion of potassium.",
          "also": [
            {
              "source": "hpOster95",
              "quote": "(of human and animal data)"
            }
          ]
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "No study of the uterus was found among the papers on pregnancy."
          ]
        }
      },
      "class": "Other",
      "route": "Intravenous, subcutaneous"
    },
    {
      "id": "aprotinin",
      "name": "Aprotinin",
      "plain": "Aprotinin is a cow protein that keeps clots from dissolving during heart surgery. The kidneys take it up and break it down over hours.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No onset found in two studies of blood levels, a registry of 5,309 adults or two reviews. They give the time of the highest level but no start of effect."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No duration found in the same papers, which give levels in the blood and half-lives but no end of effect. The infusion runs for as long as the operation."
          ]
        },
        "half_life": {
          "value": "7.8",
          "unit": "hours",
          "studied": "heart surgery patients with creatinine clearance above 50 mL/min",
          "route": "Intravenous",
          "source": "apOconnor99",
          "quote": "In patients with a CrCl >50 mL/min, the T1/2 and ApCl were 7.8 h and 53 mL/min, respectively",
          "note": [
            "A review gives 5 to 10 hours for the slow phase and 0.3 to 0.7 hours for the fast phase before it."
          ]
        },
        "clearance": {
          "value": "35.5",
          "unit": "mL/min",
          "studied": "28 patients before heart surgery",
          "source": "apLevy94",
          "quote": "Elimination clearance was 35.5 ml/min, and volume of distribution at steady state was 26.5 l.",
          "also": [
            {
              "source": "apLevy94",
              "quote": "were administered as an infusion over 30 min to 28 patients"
            }
          ],
          "note": [
            "A study during heart surgery found it halved in people with end-stage kidney disease."
          ]
        },
        "volume_of_distribution": {
          "value": "26.5",
          "unit": "L at steady state",
          "studied": "28 patients before heart surgery",
          "source": "apLevy94",
          "quote": "Elimination clearance was 35.5 ml/min, and volume of distribution at steady state was 26.5 l."
        },
        "protein_binding": {
          "value": "80",
          "unit": "percent bound",
          "studied": "general statement in a review, bound to albumin",
          "source": "apPadin24",
          "quote": "aprotinin is 80% bound to albumin and distributed in the extracellular space",
          "compare": {
            "n": 80,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No single pKa found in a review of its structure or in searches for papers on the protein, which carries many charged groups. As a whole it is a strong base, with an isoelectric point close to 10.5."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "broken down slowly inside the tubules of the kidney",
          "unit": "-",
          "studied": "kidney patients with working kidneys, given a radioactive tracer",
          "source": "apRustom93",
          "quote": "Observations on the early renal uptake and later tubular metabolism of radiolabelled aprotinin (Trasylol) in man",
          "also": [
            {
              "source": "apRustom93",
              "quote": "Ten renal patients with normal kidney function and variable proteinuria each received two separate intravenous injections of radiolabelled aprotinin"
            }
          ]
        },
        "elimination": {
          "value": "taken up and broken down by the kidneys, with none of the whole drug found in the urine",
          "unit": "-",
          "studied": "kidney patients with working kidneys, given a radioactive tracer",
          "source": "apRustom92",
          "quote": "Chromatography showed all plasma activity as undegraded aprotinin and urine activity only as the free labels",
          "note": [
            "A review says instead that about 5% of the dose leaves in the urine in an active form."
          ]
        },
        "target": {
          "value": "plasmin and kallikrein",
          "unit": "-",
          "studied": "statement in a review",
          "source": "apLevy04",
          "quote": "The drug binds directly to the fibrinolytic plasmin at the lower plasmin-inhibiting dose",
          "also": [
            {
              "source": "apLevy04",
              "quote": "the inflammatory mediator, kallikrein, using the higher kallikrein-inhibiting dose"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "heart attacks about as frequent as with placebo",
          "unit": "-",
          "direction": "organ",
          "studied": "870 coronary surgery patients in the IMAGE trial",
          "source": "apImage98",
          "quote": "Aprotinin did not affect the occurrence of myocardial infarction (aprotinin: 2.9%; placebo: 3.8%)",
          "also": [
            {
              "source": "apImage98",
              "quote": "randomized to receive intraoperative aprotinin (n = 436) or placebo (n = 434)"
            }
          ],
          "note": [
            "A larger study without random assignment linked it to a higher risk of heart attack or heart failure after first coronary operations."
          ]
        },
        "lungs": {
          "value": "severe lung failure in a single report",
          "unit": "-",
          "direction": "organ",
          "studied": "a man of 24 given it for bleeding after a tonsil operation",
          "source": "apVucicevic97",
          "quote": "Two hours later, hypotension and severe ARDS developed."
        },
        "brain": {
          "value": "strokes about as frequent as with no drug",
          "unit": "-",
          "direction": "organ",
          "studied": "pooled trials in adults having planned surgery",
          "source": "apCochrane11",
          "quote": "stroke (RR 0.82, 95% CI 0.44 to 1.52)",
          "also": [
            {
              "source": "apCochrane11",
              "quote": "When compared with no treatment aprotinin did not increase the risk of myocardial infarction"
            }
          ],
          "note": [
            "A study without random assignment linked it to a higher risk of stroke or brain disturbance after first coronary operations."
          ]
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "Trials in liver transplantation report less bleeding, but no measurement of what the drug does to the liver was found in their abstracts or in a meta-analysis of seven studies."
          ]
        },
        "kidney": {
          "value": "more kidney injury than with aminocaproic acid",
          "unit": "-",
          "direction": "organ",
          "studied": "369 heart surgery patients, not assigned by chance",
          "source": "apWagener08",
          "quote": "51 of 205 patients (25%) who received aprotinin developed acute kidney injury compared to 19 of 164 patients (12%) who received epsilon amino-caproic acid",
          "also": [
            {
              "source": "apWagener08",
              "quote": "In this prospective, observational study 369 patients"
            }
          ]
        },
        "uterus": {
          "value": "weaker movement near term",
          "unit": "-",
          "direction": "organ",
          "studied": "10 of 12 pregnant rats",
          "source": "apWhalley79",
          "quote": "Aprotinin infusion in Day-22 pregnant rats resulted in a reduction in uterine motility",
          "also": [
            {
              "source": "apWhalley79",
              "quote": "in 10/12 rats"
            }
          ]
        }
      },
      "class": "Other",
      "route": "Intravenous"
    },
    {
      "id": "ether",
      "name": "Diethyl ether",
      "plain": "Ether is a liquid whose vapor is breathed in to put a patient to sleep. It dissolves so well in blood that sleep and waking both come slowly.",
      "fields": {
        "onset": {
          "value": "4 or 5 in adults, 2 or 3 in children",
          "unit": "minutes",
          "studied": "Snow’s patients, with his inhaler, before 1858",
          "route": "Inhaled",
          "source": "snow58",
          "quote": "In administering ether, I usually rendered adult patients insensible in four or five minutes, and children in two or three minutes.",
          "note": [
            "By face mask, without another drug first, the WHO manual of 2000 counts on 15 minutes or more."
          ]
        },
        "duration": {
          "value": "no pain for 3 minutes, unconscious for about 5 more",
          "unit": "-",
          "studied": "Snow’s deeply insensible patients, after the inhaler was taken away",
          "route": "Inhaled",
          "source": "snow58",
          "quote": "there is generally a complete absence of pain for three minutes, and a state of unconsciousness for five minutes longer",
          "note": [
            "The effect lasts as long as the vapor is breathed, so the figure is the time after it is stopped."
          ]
        },
        "half_life": {
          "value": "under 5, for the first fall in the blood",
          "unit": "minutes",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "Upon discontinuance of anesthesia, the amount of ether and chloroform in the blood is reduced by half within five minutes.",
          "note": [
            "This is no final half-life. The rest leaves much more slowly, and traces were found for two hours."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is described by its partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction was found in the WHO manuals, the textbook of 1941, the Hazardous Substances Data Bank or the abstracts that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "not found",
          "note": [
            "The paper of 1967 that measured it in patients is listed in PubMed without an abstract. A table made for veterinary use gives 1.92%."
          ]
        },
        "blood_gas": {
          "value": "12.1",
          "unit": "-",
          "studied": "from a review table",
          "source": "chirality",
          "quote": "diethyl ether ( 4 ) 34.6 6.8 12.1 1846 to 1960s"
        },
        "metabolism": {
          "value": "an estimated 8 to 10 percent, to alcohol and acetaldehyde and then acetate",
          "unit": "-",
          "studied": "share of what is absorbed, from a US government review",
          "source": "hsdbEther",
          "quote": "It has been estimated that about 8-10% of absorbed ethyl ether is metabolized in the body",
          "also": [
            {
              "source": "hsdbEther",
              "quote": "Ethyl ether is metabolized to ethanol and acetaldehyde by the inducible hepatic microsomal enzyme system"
            },
            {
              "source": "hsdbEther",
              "quote": "Ethanol and acetaldehyde are rapidly oxidized to acetate"
            }
          ]
        },
        "elimination": {
          "value": "80 to 90",
          "unit": "percent breathed out",
          "studied": "general statement in the WHO manual of 2000",
          "source": "deWho00",
          "quote": "Most (80-90%) of the ether that enters the body is exhaled again; the remainder is metabolized."
        },
        "target": {
          "value": "GABA-A and glycine receptors, whose response it strengthens",
          "unit": "-",
          "studied": "human receptors in cultured cells",
          "source": "krasowski00",
          "quote": "All 13 anaesthetics enhanced responses to submaximal (EC(20)) concentrations of agonist at GABA(A) and glycine receptors",
          "note": [
            "It also opens the TREK-1 potassium channel and holds back NMDA receptors in the laboratory."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "pumps more, except in very deep anesthesia",
          "unit": "-",
          "direction": "organ",
          "studied": "patients, from the WHO manual of 2000",
          "source": "deWho00",
          "quote": "with an associated increase in cardiac output (except in very deep ether anaesthesia"
        },
        "lungs": {
          "value": "breathing gets faster and deeper",
          "unit": "-",
          "direction": "organ",
          "studied": "patients, from the WHO manual of 2003",
          "source": "deWho03",
          "quote": "Ether anaesthesia produces increased minute volume with increased rate and depth of respiration"
        },
        "brain": {
          "value": "vessels widen and the pressure of the spinal fluid rises",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "The cerebrospinal fluid pressure, as a result, rises",
          "also": [
            {
              "source": "ggFirst",
              "quote": "whose responses often parallel those of the face, are also dilated"
            }
          ]
        },
        "liver": {
          "value": "slight change in function, gone after 24 hours",
          "unit": "-",
          "direction": "organ",
          "studied": "dogs after two hours of ether",
          "source": "ggFirst",
          "quote": "ether anesthesia for two hours causes only slight alteration in hepatic function, no longer evident after 24 hours"
        },
        "kidney": {
          "value": "urine flow falls",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "Urinary flow is also diminished when ether is used"
        },
        "uterus": {
          "value": "relaxes in deep anesthesia",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "patients, from the WHO manual of 2000",
          "source": "deWho00",
          "quote": "Ether also produces some uterine relaxation in deep anaesthesia"
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "methoxyflurane",
      "name": "Methoxyflurane",
      "plain": "Methoxyflurane is a vapor that an injured person breathes from a small inhaler to ease pain while staying awake. It was once an anesthetic, but large amounts of it damaged the kidneys.",
      "fields": {
        "onset": {
          "value": "6 to 10",
          "unit": "breaths",
          "studied": "adults, for pain relief, from the UK label",
          "route": "Inhaled",
          "source": "labMet",
          "quote": "In adults the onset of pain relief is rapid and should commence after 6–10 inhalations.",
          "note": [
            "Children may need more breaths."
          ]
        },
        "duration": {
          "value": "up to 25 to 30",
          "unit": "minutes",
          "studied": "one bottle breathed without a pause, from the UK label",
          "route": "Inhaled",
          "source": "labMet",
          "quote": "provides analgesic relief for up to 25-30 minutes",
          "note": [
            "Breathing from the inhaler now and then may make it last longer."
          ]
        },
        "half_life": {
          "value": "3.16 (range 1.06 to 7.89)",
          "unit": "hours",
          "studied": "median in venous blood, healthy adult volunteers after one dose breathed over an hour",
          "source": "labMet",
          "quote": "the venous median half-life for methoxyflurane is 3.16 hours (range 1.06-7.89 hours)",
          "note": [
            "Fat releases more of it over days."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is described by its partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction was found in the UK or New Zealand labels, the Hazardous Substances Data Bank or the reviews that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "0.16",
          "unit": "%",
          "studied": "from a review table",
          "source": "darwish24",
          "quote": "Methoxyflurane 0.16",
          "note": [
            "It is no longer used at this strength. A veterinary table gives 0.2%."
          ]
        },
        "blood_gas": {
          "value": "13",
          "unit": "-",
          "studied": "from the UK label",
          "source": "labMet",
          "quote": "a blood/gas coefficient of 13",
          "note": [
            "New Zealand gives a range of 10.20 to 14.06."
          ]
        },
        "metabolism": {
          "value": "in the liver, particularly by CYP2E1, CYP2B6 and CYP2A6, to fluoride, oxalic acid and other acids",
          "unit": "-",
          "studied": "from the UK label",
          "source": "labMet",
          "quote": "Methoxyflurane is metabolised by dechlorination and o-demethylation in the liver, mediated by CYP 450 enzymes particularly CYP 2E1, CYP 2B6 and CYP 2A6.",
          "also": [
            {
              "source": "labMet",
              "quote": "Methoxyflurane is metabolised to free fluoride, oxalic acid, difluoromethoxyacetic acid, and dichloroacetic acid."
            }
          ],
          "note": [
            "New Zealand says that 50% to 70% of what is absorbed is broken down."
          ]
        },
        "elimination": {
          "value": "about 60",
          "unit": "percent in the urine as breakdown products, the rest breathed out",
          "studied": "from the UK label",
          "source": "labMet",
          "quote": "Approximately 60% of methoxyflurane uptake is excreted in the urine as organic fluorine, fluoride and oxalic acid",
          "also": [
            {
              "source": "labMet",
              "quote": "the remainder is exhaled unaltered or as carbon dioxide"
            }
          ],
          "note": [
            "New Zealand gives about 30% in the urine and about 20% breathed out."
          ]
        },
        "target": {
          "value": "GABA-A and glycine receptors, whose response it strengthens",
          "unit": "-",
          "studied": "human receptors in cultured cells",
          "source": "krasowski00",
          "quote": "All 13 anaesthetics enhanced responses to submaximal (EC(20)) concentrations of agonist at GABA(A) and glycine receptors",
          "note": [
            "How it relieves pain is not fully understood."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "output unchanged in simulated bleeding",
          "unit": "-",
          "direction": "organ",
          "studied": "no significant effect on output in simulated bleeding",
          "source": "hoiseth23",
          "quote": "There were no statistically significant effects of treatment on the changes in cardiac output, stroke volume, or mean arterial pressure",
          "note": [
            "At anesthetic depth blood pressure and the output of the heart fall."
          ]
        },
        "lungs": {
          "value": "breathing may be depressed",
          "unit": "-",
          "direction": "organ",
          "studied": "reports at pain-relieving doses, from the UK label",
          "source": "labMet",
          "quote": "Respiratory depression has been reported also from analgesic doses"
        },
        "brain": {
          "value": "sleepiness, high mood, poorer concentration",
          "unit": "-",
          "direction": "organ",
          "studied": "patients, from the UK label",
          "source": "labMet",
          "quote": "potential CNS effects such as sedation, euphoria, amnesia, ability to concentrate"
        },
        "liver": {
          "value": "injury may occur, frequency not known",
          "unit": "-",
          "direction": "organ",
          "studied": "patients given it for pain, from the UK label",
          "source": "labMet",
          "quote": "Liver injury may occur (frequency not known), with analgesic use of methoxyflurane."
        },
        "kidney": {
          "value": "failure after large doses",
          "unit": "-",
          "direction": "organ",
          "studied": "patients, from the UK label",
          "source": "labMet",
          "quote": "High doses of methoxyflurane cause dose related nephrotoxicity."
        },
        "uterus": {
          "value": "contracts less, but relaxes less completely than with halothane",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "89 women anesthetized after childbirth, 24 of them with methoxyflurane",
          "source": "fassolt76",
          "quote": "The relaxative properties of halothane wich suppresses completly the activity of myometrium during the deep stages of anaesthesia are superior to chloroform and methoxyflurane.",
          "also": [
            {
              "source": "fassolt76",
              "quote": "methoxyflurane (24 patients)"
            }
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "althesin",
      "name": "Althesin",
      "plain": "Althesin was a mixture of two steroids that brought sleep fast and wore off within minutes. The figures below come from studies of patients and volunteers in the 1970s and 1980s and from a few in animals.",
      "fields": {
        "onset": {
          "value": "32.6",
          "unit": "seconds to loss of eye reflexes",
          "studied": "average of 50 patients at electroconvulsive therapy, timed from the start of the injection",
          "route": "Intravenous",
          "source": "alEct",
          "quote": "The present study has revealed more or less similar induction time (32.6 1.5) with Althesin",
          "also": [
            {
              "source": "alEct",
              "quote": "from start of injection to loss of eye reflexes"
            }
          ]
        },
        "duration": {
          "value": "4.7",
          "unit": "minutes from loss of eye reflexes to answering commands",
          "studied": "average of the same 50 patients, who also got succinylcholine",
          "route": "Intravenous",
          "source": "alEct",
          "quote": "The recovery time with thiopentone was much longer 8.61.9 as compared to 4.7 1.8 minutes with Althesin.",
          "also": [
            {
              "source": "alEct",
              "quote": "interval between the loss of eye reflexes to return of response to verbal commands"
            }
          ]
        },
        "half_life": {
          "value": "34",
          "unit": "minutes",
          "studied": "later of two phases in seven men having surgery, both steroids",
          "source": "alKinetics",
          "quote": "a mean beta phase half life of 34 min"
        },
        "clearance": {
          "value": "1.52 for alphaxalone, 1.09 for alphadolone",
          "unit": "L/min",
          "studied": "seven men having surgery",
          "source": "alKinetics",
          "quote": "The systemic clearances of alphaxalone and alphadolone were 1.52 l min-1 and 1.09 l min-1 respectively"
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No figure for the old mixture in the abstracts of two studies of its kinetics. A 2020 study of alphaxalone in another solution gives volumes for that product only."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "One study shows binding to two carrier proteins of plasma but its abstract gives no percentage."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the PubChem records of the two steroids or in the papers opened."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Althesin was injected, not inhaled."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Althesin was injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "partly reduced, and joined to glucuronic acid for the urine",
          "unit": "-",
          "studied": "patients given an infusion",
          "source": "alUrine",
          "quote": "The main urinary metabolites were alphaxalone and 20 alpha-reduced alphaxalone, with smaller amounts of alphadolone",
          "also": [
            {
              "source": "alUrine",
              "quote": "excreted mainly as the glucuronide conjugates"
            }
          ]
        },
        "elimination": {
          "value": "mostly in urine, a little in bile",
          "unit": "-",
          "studied": "patients with normal kidneys given labeled alphaxalone",
          "source": "alLabel",
          "quote": "The major portion of the label was excreted in the urine.",
          "also": [
            {
              "source": "alLabel",
              "quote": "a small amount is excreted in the bile"
            }
          ]
        },
        "target": {
          "value": "GABA-A receptor",
          "unit": "-",
          "studied": "nerve cells of newborn rats",
          "source": "alChannel",
          "quote": "The effects of the neuroactive steroids alphaxalone and pregnanolone on single GABA(A) receptor channels were tested"
        }
      },
      "organs": {
        "heart": {
          "value": "rate and output rise slightly while the pressure falls",
          "unit": "-",
          "direction": "organ",
          "studied": "patients given rising infusion rates with nitrous oxide",
          "source": "alInfuse",
          "quote": "caused dose-dependent decreases of arterial pressure and systemic vascular resistance, whereas heart rate and cardiac output were increased slightly"
        },
        "lungs": {
          "value": "carbon dioxide rose a little in patients left to breathe",
          "unit": "-",
          "direction": "organ",
          "studied": "two patients having the windpipe repaired",
          "source": "alAirway",
          "quote": "some mild respiratory depression as evidenced by carbon dioxide retention did occur"
        },
        "brain": {
          "value": "uses less oxygen and gets less blood",
          "unit": "-",
          "direction": "organ",
          "studied": "seven healthy patients",
          "source": "alFlow",
          "quote": "Althesin caused cerebral metabolic depression which was accompaned by a decrease in CBF"
        },
        "liver": {
          "value": "uptake not impaired in cirrhosis",
          "unit": "-",
          "direction": "drug",
          "studied": "patients given an infusion",
          "source": "alPlasma",
          "quote": "The rate of uptake of alphaxalone into the liver did not appear to be impaired"
        },
        "kidney": {
          "value": "action no longer than usual",
          "unit": "-",
          "direction": "drug",
          "studied": "one patient whose kidneys made no urine",
          "source": "alLabel",
          "quote": "In the patient with anuria, hepatic uptake appears to be relatively normal and the length of action of Althesin is not prolonged."
        },
        "uterus": {
          "value": "newborns score as well as after thiopental",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "26 mothers given Althesin for cesarean birth and 24 given thiopental",
          "source": "alCesTwo",
          "quote": "The clinical condition of the newborn (Apgar score) showed no significant difference between the two groups."
        }
      },
      "class": "Induction agent",
      "route": "Intravenous"
    },
    {
      "id": "propanidid",
      "name": "Propanidid",
      "plain": "Propanidid brought sleep for a few minutes, because enzymes in the body split it quickly. The figures below come from small studies of patients and from the laboratory.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No measured onset after a single injection in the clinical studies opened. In the Mexican study the first infusion was deliberately slow."
          ]
        },
        "duration": {
          "value": "6.4",
          "unit": "minutes to awakening",
          "studied": "average of 40 patients at electroconvulsive therapy who also got succinylcholine, range 4 to 8",
          "route": "Intravenous",
          "source": "ppEct",
          "quote": "Mean awakening time for propanidid was 6.4 minutes (range 4-8 minutes)"
        },
        "infusion_awakening": {
          "value": "4.8",
          "unit": "minutes",
          "studied": "average of 13 surgical patients",
          "context": "from the end of the infusion until the eyes opened to command",
          "route": "Intravenous",
          "source": "orguc",
          "quote": "the average offset time for the propanidid cohort was 4.8 minutes",
          "also": [
            {
              "source": "orguc",
              "quote": "the offset period as the time from the end of the anesthetic infusion until ROR"
            }
          ]
        },
        "half_life": {
          "value": "20",
          "unit": "minutes",
          "studied": "time for half of a dose to be destroyed, reported from earlier work in a 1980 paper",
          "source": "ppEct",
          "quote": "rapid destruction in the body (50% dose is destroyed in 20 minutes)"
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No figure in the abstracts of a review of its kinetics and a tissue study, or in the full text of the Mexican study."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No figure in the abstract of a review of its kinetics or in the full text of the Mexican study."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "The abstract of a review of its kinetics describes the binding of the other drugs but gives no figure for propanidid."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the PubChem record or in the papers opened."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Propanidid is injected, not inhaled."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Propanidid is injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "the ester is split by enzymes in the liver and blood",
          "unit": "-",
          "studied": "review of kinetics",
          "source": "ppKinetics",
          "quote": "The product is rapidly hydrolized (plasma and liver cholinesterases)."
        },
        "elimination": {
          "value": "not found",
          "note": [
            "The abstracts opened describe how the drug is split but not how the products leave the body."
          ]
        },
        "target": {
          "value": "GABA-A receptor",
          "unit": "-",
          "studied": "review of the literature in a 2025 study",
          "source": "orguc",
          "quote": "acts as a positive allosteric modulator of the gamma-aminobutyric acid type A ( GABA A ) receptor"
        }
      },
      "organs": {
        "heart": {
          "value": "each beat pumps less blood and the pulse rises",
          "unit": "-",
          "direction": "organ",
          "studied": "15 patients without heart or lung disease",
          "source": "ppFour",
          "quote": "Stroke volume decreased and heart rate increased with all of them, but most of all with Propanidid."
        },
        "lungs": {
          "value": "breathing stopped for half as long as with propofol",
          "unit": "-",
          "direction": "organ",
          "studied": "patients at laryngoscopy, given with flunitrazepam and fentanyl",
          "source": "ppLaryng",
          "quote": "Apnoea lasted twice as long with propofol as with the flunitrazepam-propanidid association"
        },
        "brain": {
          "value": "slower waves grow and faster waves shrink",
          "unit": "-",
          "direction": "organ",
          "studied": "13 surgical patients in Mexico",
          "source": "orguc",
          "quote": "we observed a significant increase in the 0–18.5 Hz power and a decrease in the 30.5–40 Hz power compared to the baseline"
        },
        "liver": {
          "value": "splits the drug much faster than blood",
          "unit": "-",
          "direction": "drug",
          "studied": "ground tissue in the laboratory",
          "source": "ppTissues",
          "quote": "The drug was hydrolysed much more rapidly by liver homogenate than by whole blood or serum."
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No patients with kidney disease in the papers opened."
          ]
        },
        "uterus": {
          "value": "cord blood more acid than after thiopental",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "babies of 50 healthy mothers, against an earlier series",
          "source": "ppCes76",
          "quote": "Umbilical venous and arterial pH values after propanidid were both 0-054 units (P less than 0-001) less than those following thiopentone"
        }
      },
      "class": "Induction agent",
      "route": "Intravenous"
    },
    {
      "id": "phencyclidine",
      "name": "Phencyclidine",
      "plain": "Phencyclidine stays in the body for a day or more. The figures come mainly from healthy men who were given very small amounts in the early 1980s, and none of them describes anesthesia.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "No time to sleep was found. The clinical papers of 1958 to 1964 are listed in PubMed by title alone."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No length of anesthesia was found. The clinical papers of 1958 to 1964 are listed in PubMed by title alone."
          ]
        },
        "terminal_half_life": {
          "value": "21",
          "unit": "hours",
          "studied": "male volunteers, average, range 7 to 46",
          "context": "after one small intravenous or oral dose",
          "source": "pcpCook82",
          "quote": "Apparent terminal phase half-lifes averaged 21 +/- 3 hr (harmonic mean 17 hr, range 7 to 46 hr)."
        },
        "clearance": {
          "value": "not found",
          "note": [
            "The two human studies found give the share of the kidneys and no total in their abstracts."
          ]
        },
        "volume_of_distribution": {
          "value": "6.2",
          "unit": "L/kg",
          "studied": "male volunteers, during the terminal phase",
          "source": "pcpCook83",
          "quote": "The volume of distribution (Vd, beta) was 6.2 +/- 0.3 liters/kg."
        },
        "protein_binding": {
          "value": "65",
          "unit": "percent bound",
          "studied": "plasma of male volunteers, about",
          "source": "pcpCook82",
          "quote": "plasma binding was about 65%"
        },
        "pka": {
          "value": "8.29",
          "unit": "-",
          "studied": "reference value",
          "source": "pcpHsdb",
          "quote": "pKa = 8.29"
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "It is not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "It is not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "hydroxylated in the liver, mainly by CYP3A, then conjugated",
          "unit": "-",
          "studied": "volunteers and human liver tissue",
          "source": "pcpCook83",
          "quote": "Major metabolic pathways found involved hydroxylation of the cyclohexane and piperidine rings followed by conjugation.",
          "also": [
            {
              "source": "pcpEnzyme",
              "quote": "CYP3A plays a major role in PCP biotransformation in human liver microsomes"
            }
          ]
        },
        "elimination": {
          "value": "73% in urine, mostly as breakdown products, under 5% in stool",
          "unit": "-",
          "studied": "male volunteers after an intravenous dose",
          "source": "pcpCook82",
          "quote": "recovered in urine (72.8 +/- 4.0% of dose), feces (4.7 +/- 0.9%), and perspiration",
          "also": [
            {
              "source": "pcpCook82",
              "quote": "PCP comprised 16% of urinary radioactivity"
            }
          ]
        },
        "target": {
          "value": "NMDA receptor",
          "unit": "-",
          "studied": "cryo-electron microscopy",
          "source": "pcpCryo",
          "quote": "GluN1a-2B NMDAR in complex with PCP"
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure rises",
          "unit": "-",
          "direction": "organ",
          "studied": "people and laboratory animals",
          "source": "pcpCrisis",
          "quote": "A pressor effect of phencyclidine has been noted in studies both in man and in experimental animals."
        },
        "lungs": {
          "value": "breathing seldom fails, but can stop",
          "unit": "-",
          "direction": "organ",
          "studied": "1,000 poisoned patients, 28 without breathing",
          "source": "pcpThousand",
          "quote": "28 cases (2.8%) of apnea"
        },
        "brain": {
          "value": "a slow rhythm like that of deep ketamine anesthesia",
          "unit": "-",
          "direction": "organ",
          "studied": "one patient in a coma",
          "source": "pcpEeg",
          "quote": "a widespread, sinusoidal theta rhythm interrupted every few seconds by periodic slow-wave complexes"
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No study of phencyclidine in people with liver disease was found."
          ]
        },
        "kidney": {
          "value": "removes about 9% of what is cleared",
          "unit": "-",
          "direction": "drug",
          "studied": "male volunteers",
          "source": "pcpCook82",
          "quote": "Renal clearances were variable, but the average was 9% of the total clearance."
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "A paper of 1962 on its use in obstetrics is listed in PubMed by title alone."
          ]
        }
      },
      "class": "Induction agent"
    },
    {
      "id": "carfentanil",
      "name": "Carfentanil",
      "plain": "Carfentanil was made for large animals, and hardly any figure for it comes from people. The one human half-life below was worked out from three blood samples of one patient.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "The studies opened time how fast animals lay down. Nothing was measured in people as an anesthetic."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "The studies opened end the effect with an antidote. Nothing was measured in people as an anesthetic."
          ]
        },
        "half_life": {
          "value": "5.7",
          "unit": "hours",
          "studied": "one poisoned man, from three blood samples",
          "source": "carfHuman",
          "quote": "Pharmacokinetic modeling of three timed blood samples identified the elimination half-life as 5.7 hours for carfentanil"
        },
        "clearance": {
          "value": "not found",
          "note": [
            "The study of human liver cells gives no figure for the whole body in its abstract."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "A review of 2019 presumes a large volume and gives no measured figure in its abstract."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "Not found in the WHO report, a review of 2019 or the hazardous substances record."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "Not found in the WHO report or the hazardous substances record."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "It is not an inhaled anesthetic."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "It is not an inhaled anesthetic."
          ]
        },
        "metabolism": {
          "value": "loses a side chain or gains a hydroxyl group in liver cells",
          "unit": "-",
          "studied": "human liver cells in the laboratory",
          "source": "carfLiver",
          "quote": "N-Dealkylation and monohydroxylation of the piperidine ring were the dominant metabolic pathways."
        },
        "elimination": {
          "value": "not found",
          "note": [
            "No study of urine or stool in people was found."
          ]
        },
        "target": {
          "value": "mu opioid receptor",
          "unit": "-",
          "studied": "WHO review of laboratory work",
          "source": "trs1009",
          "quote": "Carfentanil binds with high affinity to μ-opioid receptors, and less so to δ- and κ-opioid receptors."
        }
      },
      "organs": {
        "heart": {
          "value": "fast heart and high blood pressure",
          "unit": "-",
          "direction": "organ",
          "studied": "eight wapiti also given xylazine",
          "source": "carfWapiti",
          "quote": "Anesthetized animals showed profound hypoxemia with mild hypercapnia, tachycardia, hypertension, and acidosis"
        },
        "lungs": {
          "value": "depresses the breathing center",
          "unit": "-",
          "direction": "organ",
          "studied": "WHO review",
          "source": "trs1009",
          "quote": "it depresses the respiratory centre"
        },
        "brain": {
          "value": "drowsiness and sedation",
          "unit": "-",
          "direction": "organ",
          "studied": "WHO review",
          "source": "trs1009",
          "quote": "causes drowsiness, nausea, miosis and sedation"
        },
        "liver": {
          "value": "whole liver cells clear it more slowly than liver extracts",
          "unit": "-",
          "direction": "drug",
          "studied": "human liver cells in the laboratory",
          "source": "carfLiver",
          "quote": "the hepatocyte incubations showed much slower clearance",
          "also": [
            {
              "source": "carfLiver",
              "quote": "human liver microsomal system demonstrated rapid clearance by CYP enzymes"
            }
          ]
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No study of the drug in kidney disease was found."
          ]
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "No study of the drug in pregnancy was found in people."
          ]
        }
      },
      "class": "Opioid",
      "route": "Injected, in animals only"
    },
    {
      "id": "tsusensan",
      "name": "Mafutsusan",
      "plain": "Nobody measured this mixture of herbs the way a modern drug is measured. What is known of its parts comes from people poisoned by the plants.",
      "fields": {
        "onset": {
          "value": "not found",
          "note": [
            "The histories opened call the start slow and give no time."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No time was found in a source of grade A or B."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The mixture was never measured in blood, as far as the pages opened show."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No study of the mixture in blood was found."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No study of the mixture in blood was found."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No study of the mixture in blood was found."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "It was a mixture of six herbs and not one substance."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "It was taken per os and not breathed in."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "It was taken per os and not breathed in."
          ]
        },
        "metabolism": {
          "value": "not found",
          "note": [
            "No study of the mixture was found."
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "No study of the mixture was found."
          ]
        },
        "target": {
          "value": "sodium channels for its aconitine",
          "unit": "-",
          "studied": "reference entry on aconitine, not the mixture",
          "source": "tsAconPc",
          "quote": "It activates VOLTAGE-GATED SODIUM CHANNELS."
        }
      },
      "organs": {
        "heart": {
          "value": "dangerous rhythms from the aconite",
          "unit": "-",
          "direction": "organ",
          "studied": "4 of 17 people poisoned by the root",
          "source": "tsAconite",
          "quote": "Four patients developed ventricular tachycardia."
        },
        "lungs": {
          "value": "breathing can weaken from a datura",
          "unit": "-",
          "direction": "organ",
          "studied": "one of 14 people who ate leaves of a related datura",
          "source": "tsDatura",
          "quote": "ingesting wild Datura suaveolans for food",
          "also": [
            {
              "source": "tsDatura",
              "quote": "One patient was intubated because of coma and respiratory depression."
            }
          ]
        },
        "brain": {
          "value": "drowsiness, delirium and coma from a datura",
          "unit": "-",
          "direction": "organ",
          "studied": "14 people who ate leaves of a related datura",
          "source": "tsDatura",
          "quote": "ingesting wild Datura suaveolans for food",
          "also": [
            {
              "source": "tsDatura",
              "quote": "Four patients presented with delirium/coma"
            }
          ]
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "Nothing on the liver was found in the pages opened."
          ]
        },
        "kidney": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "Nothing on the kidneys was found in the pages opened."
          ]
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "Nothing on pregnancy was found in the pages opened."
          ]
        }
      },
      "class": "Before the labels",
      "route": "Per os"
    },
    {
      "id": "rapacuronium",
      "name": "Rapacuronium",
      "plain": "Rapacuronium worked within one to two minutes and one dose wore off in about a quarter of an hour. Its breakdown product stays longer and carries on the block after repeated doses.",
      "fields": {
        "iv_bolus_onset": {
          "value": "1.2 to 1.8",
          "unit": "minutes",
          "studied": "adults having planned surgery, usual intubating dose, review of trials",
          "route": "Intravenous",
          "source": "rpDrugs",
          "quote": "an intravenous bolus of rapacuronium has a rapid onset (approximately 1.2 to 1.8 minutes) and short duration of action (10.2 to 16.5 minutes)"
        },
        "iv_bolus_duration": {
          "value": "10.2 to 16.5",
          "unit": "minutes",
          "studied": "adults having planned surgery, usual intubating dose, review of trials",
          "route": "Intravenous",
          "source": "rpDrugs",
          "quote": "an intravenous bolus of rapacuronium has a rapid onset (approximately 1.2 to 1.8 minutes) and short duration of action (10.2 to 16.5 minutes)"
        },
        "half_life": {
          "value": "88",
          "unit": "minutes, elimination",
          "studied": "median of 8 patients with normal liver function, range 77 to 102, after one dose",
          "source": "rpCirr",
          "quote": "The elimination half-life was 88 (77-102) min in controls and 90 (76-117) min in patients with cirrhosis."
        },
        "terminal_half_life": {
          "value": "71.7",
          "unit": "minutes",
          "studied": "10 anesthetized patients",
          "context": "after one dose and an infusion of an hour",
          "source": "rpInf",
          "quote": "Terminal half-life and mean residence time were 71.7 (34%) and 33.4 (31%) min, respectively.",
          "also": [
            {
              "source": "rpInf",
              "quote": "followed by an infusion to maintain a block of 75-85% for 60 min"
            }
          ]
        },
        "clearance": {
          "value": "7.28",
          "unit": "mL/kg/min",
          "studied": "median of 10 patients",
          "source": "rpMetab",
          "quote": "The median clearance of rapacuronium was 7.28 mL x kg(-1) x min(-1) x with an excretion fraction in the urine of 6.2%.",
          "compare": {
            "n": 7.28,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.3",
          "unit": "L/kg at steady state",
          "studied": "typical value in a review",
          "source": "rapaPK",
          "quote": "A typical value for steady-state volume of distribution is 0.3 L/kg.",
          "compare": {
            "n": 0.3,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure in the abstracts of three reviews or of the kinetic studies. The US label of 1999 is a scan that the check cannot read."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the PubChem record or in the abstracts of three reviews."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Rapacuronium is injected, not inhaled."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Rapacuronium is injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "broken down in the liver",
          "unit": "-",
          "studied": "review",
          "source": "rpNewer",
          "quote": "Rapacuronium undergoes hepatic metabolism"
        },
        "elimination": {
          "value": "22% in the urine within 24 hours, as the drug and its breakdown products",
          "unit": "-",
          "studied": "10 anesthetized patients after an infusion",
          "source": "rpInf",
          "quote": "Urinary excretion of Org 9487 and its metabolites was 22% in 24 h."
        },
        "target": {
          "value": "acetylcholine receptor of muscle, blocked",
          "unit": "-",
          "studied": "receptors made in frog eggs",
          "source": "rpNach",
          "quote": "All NDMRs reversibly inhibited acetylcholine-activated currents in a dose-dependent fashion."
        }
      },
      "organs": {
        "heart": {
          "value": "the pulse rises",
          "unit": "-",
          "direction": "organ",
          "studied": "56 adults having heart surgery",
          "source": "rpValve",
          "quote": "statistically significant increases in heart rate (17%) and cardiac index (15%)"
        },
        "lungs": {
          "value": "bronchospasm or raised airway pressure in 10.7%",
          "unit": "-",
          "direction": "organ",
          "studied": "adults after a rapid-sequence induction, 4.1% with succinylcholine",
          "source": "rpSparr",
          "quote": "Pulmonary side effects (bronchospasm and increased airway pressure) were observed in 10.7% (95% CI 5.8-17%) and 4.1% (95% CI 1.3-8.8%) of patients"
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No study of the brain or of the pressure in the skull in the abstracts opened."
          ]
        },
        "liver": {
          "value": "cirrhosis did not slow the clearance",
          "unit": "-",
          "direction": "drug",
          "studied": "8 patients with cirrhosis and 8 without",
          "source": "rpCirr",
          "quote": "No decrease in plasma clearance of rapacuronium was observed in patients with cirrhosis."
        },
        "kidney": {
          "value": "clearance 32% lower in kidney failure",
          "unit": "-",
          "direction": "drug",
          "studied": "10 patients and 10 volunteers under propofol",
          "source": "rpRenal",
          "quote": "Rapacuronium's clearance was 32% less in patients with renal failure"
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "The study of cesarean section reports the state of mother and child but its abstract gives nothing on the uterus."
          ]
        }
      },
      "class": "Muscle relaxant",
      "route": "Injected"
    },
    {
      "id": "gantacurium",
      "name": "Gantacurium",
      "plain": "Gantacurium blocked the thumb within about two minutes, and the clinical duration was about ten minutes at most. These figures come from one small study of volunteers, and most others come from animals or the test tube.",
      "fields": {
        "onset": {
          "value": "1.3 to 2.1",
          "unit": "minutes to 90% block",
          "studied": "31 volunteers under propofol, midazolam and fentanyl, depending on the dose",
          "route": "Intravenous",
          "source": "gantaVol",
          "quote": "The time to onset of 90% block ranged from 1.3 to 2.1 min, depending on the dose."
        },
        "duration": {
          "value": "4.7 to 10.1",
          "unit": "minutes of clinical duration",
          "studied": "31 volunteers under propofol, midazolam and fentanyl, longer with higher doses",
          "route": "Intravenous",
          "source": "gantaVol",
          "quote": "Clinical durations ranged from 4.7 to 10.1 min and increased with increasing dose."
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life in the body in the abstract of the human study or in three reviews. The reaction with cysteine was timed in the test tube only."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No figure in the abstract of the human study or in three reviews."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No figure in the abstract of the human study or in three reviews."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure in the abstract of the human study or in three reviews."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the PubChem record or in the two studies of the solid and dissolved drug."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Gantacurium is injected, not inhaled."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Gantacurium is injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "joins with cysteine, fast, and is split by water, slowly",
          "unit": "-",
          "studied": "review",
          "source": "gantaRev",
          "quote": "metabolized by chemical degradation which involves cysteine adduction (fast process) and pH-sensitive hydrolysis (slow process)"
        },
        "elimination": {
          "value": "chemical breakdown, without the liver or kidneys",
          "unit": "-",
          "studied": "review",
          "source": "gantaRev",
          "quote": "there is no renal and hepatic involvement in the elimination of gantacurium"
        },
        "target": {
          "value": "acetylcholine receptor of muscle, blocked",
          "unit": "-",
          "studied": "review",
          "source": "gcReview26",
          "quote": "Nondepolarizing neuromuscular blocking agents prevent acetylcholine from binding to the nicotinic receptors on the motor endplate of skeletal muscle."
        }
      },
      "organs": {
        "heart": {
          "value": "brief effects from three times the 95% dose",
          "unit": "-",
          "direction": "organ",
          "studied": "31 volunteers",
          "source": "gantaVol",
          "quote": "Transient cardiovascular side effects were observed at doses beginning at 3 x ED95 and above"
        },
        "lungs": {
          "value": "no effect on airway pressure",
          "unit": "-",
          "direction": "organ",
          "studied": "guinea pigs, up to 23 times the 95% dose",
          "source": "gcPigs",
          "quote": "Gantacurium (0.075–1.5 mg/kg) (n=6) alone did not affect baseline pulmonary inflation pressure or heart rate",
          "also": [
            {
              "source": "gcPigs",
              "quote": "(1.5 mg/kg = 23 X the ED 95 for twitch suppression in guinea pigs)"
            }
          ]
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No study of the brain in the pages opened."
          ]
        },
        "liver": {
          "value": "no part in elimination",
          "unit": "-",
          "direction": "drug",
          "studied": "review",
          "source": "gantaRev",
          "quote": "there is no renal and hepatic involvement in the elimination of gantacurium"
        },
        "kidney": {
          "value": "no part in elimination",
          "unit": "-",
          "direction": "drug",
          "studied": "review",
          "source": "gantaRev",
          "quote": "there is no renal and hepatic involvement in the elimination of gantacurium"
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "No study of the uterus in the pages opened."
          ]
        }
      },
      "class": "Muscle relaxant"
    },
    {
      "id": "amylocaine",
      "name": "Amylocaine",
      "plain": "A spinal injection of amylocaine numbs within about seven minutes and holds for about an hour in the lower abdomen. These figures come from surgeons who timed their own patients.",
      "fields": {
        "onset": {
          "value": "about 7",
          "unit": "minutes to loss of pain",
          "studied": "patients of Chiene in Edinburgh",
          "route": "Intrathecal",
          "source": "amChiene",
          "quote": "in about seven minutes sensation to pain is lost, although sensation to touch remains"
        },
        "duration": {
          "value": "about 45",
          "unit": "minutes of full anesthesia",
          "studied": "hospital patients in Mandalay, two injections, after morphine and scopolamine",
          "route": "Intrathecal",
          "source": "amBrayne",
          "quote": "We usually reckon on 45 minutes perfect anaesthesia"
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No figure in papers from 1904 to 1950 or in two textbooks."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No figure in papers from 1904 to 1950 or in two textbooks."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No figure in papers from 1904 to 1950 or in two textbooks."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure in papers from 1904 to 1950 or in two textbooks."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "A study of 1992 measured it, but the abstract does not print the value."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Amylocaine is injected, not inhaled."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Amylocaine is injected, not inhaled."
          ]
        },
        "metabolism": {
          "value": "not found",
          "note": [
            "No study of its breakdown in the pages opened."
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "No study of its excretion in the pages opened."
          ]
        },
        "target": {
          "value": "sodium channel, blocked",
          "unit": "-",
          "studied": "local anesthetics as a class",
          "source": "benzoChannel",
          "quote": "Neutral local anesthetics are known to be able to block and leave resting sodium channels when applied from either side of the membrane"
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure falls after the injection",
          "unit": "-",
          "direction": "organ",
          "studied": "over 500 spinal patients",
          "source": "amTaylor",
          "quote": "the greatest objection to stovain is the initial fall of blood-pressure, which is produced by the drug itself"
        },
        "lungs": {
          "value": "a high block can paralyze the breathing",
          "unit": "-",
          "direction": "organ",
          "studied": "textbook of 1918",
          "source": "amAllen",
          "quote": "hence its danger in high analgesias, where it may paralyze respiration"
        },
        "brain": {
          "value": "spasms and coma",
          "unit": "-",
          "direction": "organ",
          "studied": "animals given a deadly amount",
          "source": "amChiene",
          "quote": "gives rise to paresis of the hind legs, tonic spasms, followed by clonic spasms of a violent nature, coma, and death, in the order mentioned"
        },
        "liver": {
          "value": "not found",
          "direction": "drug",
          "note": [
            "No study of the liver in the pages opened."
          ]
        },
        "kidney": {
          "value": "slight, passing protein in the urine",
          "unit": "-",
          "direction": "organ",
          "studied": "some spinal patients of Kalyanvala",
          "source": "amKalThree",
          "quote": "Examinations of urine occasionally revealed slight traces of albumen, but it disappeared in a few days."
        },
        "uterus": {
          "value": "keeps contracting but does not relax fully between pains",
          "unit": "-",
          "direction": "organ",
          "studied": "one patient in labor",
          "source": "amBirth",
          "quote": "It was found that this did not inhibit the contractions, but it interferes with full relaxation between the pains."
        }
      },
      "class": "Local anesthetic",
      "route": "Spinal"
    },
    {
      "id": "tribromoethanol",
      "name": "Tribromoethanol",
      "plain": "Given rectally, tribromoethanol brought sleep in 5 to 15 minutes, and patients woke after one and a half to three hours. These figures come from a textbook of 1941.",
      "fields": {
        "onset": {
          "value": "5 to 15",
          "unit": "minutes to sleep",
          "studied": "surgical patients, textbook of 1941",
          "route": "Rectal",
          "source": "ggFirst",
          "quote": "The patient often merely “falls asleep” within five to 15 minutes"
        },
        "duration": {
          "value": "1.5 to 3",
          "unit": "hours until awake",
          "studied": "surgical patients, textbook of 1941",
          "route": "Rectal",
          "source": "ggFirst",
          "quote": "is regained in from one and one-half to three hours"
        },
        "half_life": {
          "value": "not found",
          "note": [
            "The textbook of 1941 says only that the drug is almost entirely gone after two hours. No half-life in the clinical papers of 1929 to 1933."
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "No figure in the textbook of 1941 or in the clinical papers of 1929 to 1933."
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "No figure in the textbook of 1941 or in the clinical papers of 1929 to 1933."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No figure in the textbook of 1941 or in the clinical papers of 1929 to 1933."
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa in the textbook of 1941 or in the clinical papers of 1929 to 1933."
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "Tribromoethanol was given rectally, not inhaled."
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "Tribromoethanol was given rectally, not inhaled."
          ]
        },
        "metabolism": {
          "value": "joined with glucuronic acid in the liver",
          "unit": "-",
          "studied": "textbook of 1941",
          "source": "ggFirst",
          "quote": "Avertin is combined with glycu- ronic acid in the liver"
        },
        "elimination": {
          "value": "through the kidneys, almost complete after two hours",
          "unit": "-",
          "studied": "textbook of 1941",
          "source": "ggFirst",
          "quote": "the drug is almost entirely eliminated by the end of two hours",
          "also": [
            {
              "source": "ggFirst",
              "quote": "Avertin-glycuronate is excreted quantitatively by the kidneys, and quite rapidly."
            }
          ]
        },
        "target": {
          "value": "GABA-A and glycine receptors, made more responsive",
          "unit": "-",
          "studied": "human receptors in cells",
          "source": "krasowski00",
          "quote": "All 13 anaesthetics enhanced responses to submaximal (EC(20)) concentrations of agonist at GABA(A) and glycine receptors, except alpha-chloralose"
        }
      },
      "organs": {
        "heart": {
          "value": "blood pressure falls, early and for a short time",
          "unit": "-",
          "direction": "organ",
          "studied": "surgical patients, textbook of 1941",
          "source": "ggFirst",
          "quote": "which varies from 15 to 40 mm of mercury, averaging about 25 mm"
        },
        "lungs": {
          "value": "full anesthetic doses weaken the breathing strongly",
          "unit": "-",
          "direction": "organ",
          "studied": "textbook of 1941",
          "source": "ggFirst",
          "quote": "The respiration is markedly depressed by full anesthetic doses of avertin"
        },
        "brain": {
          "value": "pressure inside the skull tends to fall",
          "unit": "-",
          "direction": "organ",
          "studied": "patients having brain surgery, and animals",
          "source": "ggFirst",
          "quote": "tends to lower intracranial pressure, and has been found particularly suita- ble for neurosurgery"
        },
        "liver": {
          "value": "mild loss of function in a dye test",
          "unit": "-",
          "direction": "organ",
          "studied": "some patients after basal anesthesia",
          "source": "ggFirst",
          "quote": "detectable functional deficiency, as determined by the bromsulfalein dye excretion test"
        },
        "kidney": {
          "value": "may pass protein in the urine",
          "unit": "-",
          "direction": "organ",
          "studied": "textbook of 1941",
          "source": "ggFirst",
          "quote": "Avertin may cause albuminuria and frank renal injury may occur if the drug is used in patients with renal disease."
        },
        "uterus": {
          "value": "tends to go slack",
          "unit": "-",
          "direction": "organ",
          "studied": "textbook of 1941",
          "source": "ggFirst",
          "quote": "Although avertin tends to cause uterine atony"
        }
      },
      "class": "Induction agent",
      "route": "Rectal"
    },
    {
      "id": "chloroform",
      "name": "Chloroform",
      "plain": "Chloroform is a liquid whose vapor was breathed in to put a patient to sleep. It is stronger than ether, and it can harm the heart and the liver.",
      "fields": {
        "onset": {
          "value": "about 4 or 5 in adults, 3 in children and 2 in infants",
          "unit": "minutes",
          "studied": "the time Snow liked to take before an operation began, 1858",
          "route": "Inhaled",
          "source": "snow58",
          "quote": "is about two minutes in infants, three minutes in children, and four or five minutes in adults",
          "note": [
            "This is the time he chose for a careful start, and not the fastest possible."
          ]
        },
        "duration": {
          "value": "usually awake within 5, sometimes 10 after a long operation",
          "unit": "minutes",
          "studied": "Snow’s patients, after the inhaler was taken away",
          "route": "Inhaled",
          "source": "snow58",
          "quote": "The patient usually becomes conscious within five minutes after the inhalation has been discontinued.",
          "also": [
            {
              "source": "snow58",
              "quote": "the recovery of consciousness is sometimes retarded till ten minutes have elapsed"
            }
          ],
          "note": [
            "The effect lasts as long as the vapor is breathed, so the figure is the time after it is stopped."
          ]
        },
        "half_life": {
          "value": "14 at first, then 90",
          "unit": "minutes",
          "studied": "four volunteers after a small amount per os",
          "source": "hsdbChloroform",
          "quote": "with initial and second-phase half-lives of 14 and 90 min, respectively, averaged over four subjects",
          "note": [
            "It was not measured after anesthesia. A textbook of 1941 says that the blood level falls by half within five minutes of the end."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is described by its partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction for people was found in the textbook of 1941, the Hazardous Substances Data Bank or the abstracts that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "not found",
          "note": [
            "No measurement in patients was found. A table made for veterinary use gives 0.77%."
          ]
        },
        "blood_gas": {
          "value": "not found",
          "note": [
            "No primary measurement was found. A table made for veterinary use gives 8."
          ]
        },
        "metabolism": {
          "value": "broken down in the liver, chiefly by CYP2E1 at low levels and also by CYP2A6",
          "unit": "-",
          "studied": "human liver tissue",
          "source": "gemma03",
          "quote": "The high affinity process was catalyzed by CYP2E1",
          "also": [
            {
              "source": "gemma03",
              "quote": "phase of oxidative metabolism was essentially catalyzed by CYP2A6"
            }
          ],
          "note": [
            "The share that is broken down under anesthesia was not found."
          ]
        },
        "elimination": {
          "value": "up to 68",
          "unit": "percent breathed out unchanged",
          "studied": "9 volunteers after a small amount per os",
          "source": "hsdbChloroform",
          "quote": "Amongst 9 subjects, up to 68% of dose is excreted unchanged"
        },
        "target": {
          "value": "the TREK-1 potassium channel, which it opens",
          "unit": "-",
          "studied": "cloned channels in the laboratory",
          "source": "patel99",
          "quote": "Chloroform, diethyl ether, halothane and isoflurane activated TREK-1",
          "note": [
            "It also opens Kir3 potassium channels and holds back NMDA receptors in the laboratory."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "pumps less, and blood pressure falls steadily",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "Cardiac output is uniformly decreased by chloroform",
          "also": [
            {
              "source": "ggFirst",
              "quote": "the blood pressure gradually and continuously declines"
            }
          ]
        },
        "lungs": {
          "value": "breathing is weakened",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in an address of 1925",
          "source": "mills25",
          "quote": "Chloroform has a depressant effect upon the respiratory centre."
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No study of blood flow in the brain under chloroform was found."
          ]
        },
        "liver": {
          "value": "always injured to some degree",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "may be said always to injure the liver"
        },
        "kidney": {
          "value": "urine flow falls",
          "unit": "-",
          "direction": "organ",
          "studied": "patients, from a textbook of 1941",
          "source": "ggFirst",
          "quote": "In man, the flow of urine steadily diminishes during"
        },
        "uterus": {
          "value": "contractions may weaken or strengthen in labor, and stop in deep anesthesia",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "women in childbirth, from Snow in 1858",
          "source": "snow58",
          "quote": "diminishes both the strength and the duration of the uterine contractions",
          "also": [
            {
              "source": "snow58",
              "quote": "the chloroform seems to act as a direct stimulant to the uterine contractions"
            },
            {
              "source": "snow58",
              "quote": "may be entirely suspended till the legs of the"
            }
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "ethylene",
      "name": "Ethylene",
      "plain": "Ethylene is a gas that was breathed in with oxygen to put a patient to sleep. It works fast and wears off fast, but it could explode.",
      "fields": {
        "onset": {
          "value": "2 to 5",
          "unit": "minutes",
          "studied": "to full surgical anesthesia, general statement in a textbook of 1941",
          "route": "Inhaled",
          "source": "ggFirst",
          "quote": "Full surgical anesthesia occurs in from two to five minutes"
        },
        "duration": {
          "value": "awake and able to talk within 2 or 3",
          "unit": "minutes",
          "studied": "after the gas is stopped, general statement in a textbook of 1941",
          "route": "Inhaled",
          "source": "ggFirst",
          "quote": "awake with a clear mind and able to talk within two or three minutes after cessa",
          "note": [
            "The effect lasts as long as the gas is breathed, so the figure is the time after it is stopped."
          ]
        },
        "half_life": {
          "value": "0.65",
          "unit": "hours",
          "studied": "people, from traces and not from anesthesia",
          "source": "hsdbEthylene",
          "quote": "The biological half-life of ethylene /in humans/ was 0.65 hr",
          "note": [
            "Patients woke within minutes, long before this."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is described by its partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction was found in the textbook of 1941, the Hazardous Substances Data Bank or the abstracts that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "not found",
          "note": [
            "No measurement in patients was found in the textbook of 1941, the Hazardous Substances Data Bank or a PubMed search."
          ]
        },
        "blood_gas": {
          "value": "0.14",
          "unit": "-",
          "studied": "from a US government data bank",
          "source": "hsdbEthylene",
          "quote": "ethylene has a low (0.14) blood/gas phase solubility ratio"
        },
        "metabolism": {
          "value": "about 2 percent, to ethylene oxide",
          "unit": "-",
          "studied": "share of what volunteers inhaled, as traces",
          "source": "filser92",
          "quote": "ethylene inhaled was metabolized to ethylene oxide, whereas 98% of ethylene was",
          "also": [
            {
              "source": "filser92",
              "quote": "Only 2% of"
            }
          ]
        },
        "elimination": {
          "value": "98",
          "unit": "percent breathed out unchanged",
          "studied": "volunteers who breathed traces of it",
          "source": "filser92",
          "quote": "ethylene inhaled was metabolized to ethylene oxide, whereas 98% of ethylene was",
          "also": [
            {
              "source": "filser92",
              "quote": "exhaled unchanged"
            }
          ]
        },
        "target": {
          "value": "not found",
          "note": [
            "No study of ethylene on a receptor or channel in the human brain was found."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "output may rise, and irregular beats are rare",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "diac output may increase under ethylene anesthesia",
          "also": [
            {
              "source": "ggFirst",
              "quote": "quently when ethylene is used than with any other general anesthetic"
            }
          ]
        },
        "lungs": {
          "value": "breathing stays normal",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "slow and regular. Ethylene is never a respiratory depressant by its own action"
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No study of blood flow in the brain under ethylene was found."
          ]
        },
        "liver": {
          "value": "function unimpaired",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "Renal and hepatic functions are unimpaired by the gas"
        },
        "kidney": {
          "value": "function unimpaired",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a textbook of 1941",
          "source": "ggFirst",
          "quote": "Renal and hepatic functions are unimpaired by the gas"
        },
        "uterus": {
          "value": "contractions not weakened, though one doctor of 1924 disagreed",
          "unit": "-",
          "direction": "pregnancy",
          "studied": "women in labor, from a textbook of 1941",
          "source": "ggFirst",
          "quote": "Ethylene does not inhibit uterine"
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled"
    },
    {
      "id": "ethyl-chloride",
      "name": "Ethyl chloride",
      "plain": "Ethyl chloride boils a little below room temperature. Its vapor once put patients to sleep for a minute or so, and the spray still numbs the skin by cooling it.",
      "fields": {
        "onset": {
          "value": "a little under 1",
          "unit": "minutes",
          "studied": "average to general anesthesia, from an article of 1903",
          "route": "Inhaled",
          "source": "ec1903",
          "quote": "The average time is a little less than a minute",
          "note": [
            "On the skin the spray numbs within 3 to 10 seconds, according to its maker."
          ]
        },
        "duration": {
          "value": "about 70",
          "unit": "seconds",
          "studied": "average after the inhaler was removed, from an article of 1903",
          "route": "Inhaled",
          "source": "ec1903",
          "quote": "after the inhaler has been removed the anaesthesia lasts on the average about 70 seconds",
          "note": [
            "On the skin the numbness lasts for up to 60 seconds, according to the maker of the spray."
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "No half-life in people was found in the textbook of 1941, the Hazardous Substances Data Bank or the abstracts that were opened."
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is taken up and cleared through the lungs, and its kinetics are described by partition coefficients."
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "An inhaled anesthetic is described by its partition coefficients and not by a volume of distribution."
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "No bound fraction was found in the textbook of 1941, the Hazardous Substances Data Bank or the abstracts that were opened."
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "Not an ionizable drug."
          ]
        },
        "mac": {
          "value": "not found",
          "note": [
            "No measurement in patients was found in the textbook of 1941, the Hazardous Substances Data Bank or a PubMed search."
          ]
        },
        "blood_gas": {
          "value": "not found",
          "note": [
            "No primary measurement was found in the textbook of 1941, the Hazardous Substances Data Bank or a PubMed search."
          ]
        },
        "metabolism": {
          "value": "broken down little, by CYP2E1 and by glutathione",
          "unit": "-",
          "studied": "general statements in a US government collection",
          "source": "hsdbEthylChloride",
          "quote": "Ethyl chloride is not metabolized to a significant degree",
          "also": [
            {
              "source": "hsdbEthylChloride",
              "quote": "is responsible for chloroethane metabolism. The latter reaction is catalyzed by glutathione-S-transferase enzymes"
            }
          ],
          "note": [
            "The share was not found."
          ]
        },
        "elimination": {
          "value": "mostly breathed out unchanged",
          "unit": "-",
          "studied": "general statement in a US government collection",
          "source": "hsdbEthylChloride",
          "quote": "The major portion of an inhaled dose is eliminated unchanged in exhaled breath",
          "note": [
            "Some leaves in the urine, stool and sweat."
          ]
        },
        "target": {
          "value": "not found",
          "note": [
            "No study of ethyl chloride on a receptor or channel in the human brain was found."
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "beats slightly slower at first, then faster",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in an article of 1903",
          "source": "ec1903",
          "quote": "a slight decrease and then an increase of the cardiac pulsations"
        },
        "lungs": {
          "value": "breathing gets faster and deeper",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in an article of 1903",
          "source": "ec1903",
          "quote": "causes quickening and deepening of the respirations"
        },
        "brain": {
          "value": "not found",
          "direction": "organ",
          "note": [
            "No study of blood flow in the brain under ethyl chloride was found."
          ]
        },
        "liver": {
          "value": "jaundice in a small number",
          "unit": "-",
          "direction": "organ",
          "studied": "patients in some Paris hospitals, from a paper of 1903",
          "source": "luke03",
          "quote": "jaundice has been found to occur in a small number of cases"
        },
        "kidney": {
          "value": "practically unaffected",
          "unit": "-",
          "direction": "organ",
          "studied": "general statement in a paper of 1903",
          "source": "luke03",
          "quote": "The kidneys are practically unaffected by ethyl chloride"
        },
        "uterus": {
          "value": "not found",
          "direction": "pregnancy",
          "note": [
            "No study of the uterus under ethyl chloride was found."
          ]
        }
      },
      "class": "Inhaled agent",
      "route": "Inhaled, or sprayed on the skin"
    }
  ],
  "weight_basis": "Where a source gives a figure per person, it was divided by a body weight to reach the column's per-kilogram unit, and that value is marked converted. The weight is 70 kg unless the source printed one: prilocaine's volume of distribution uses the 60 kg on its label, and cipepofol's clearance the 62.1 kg mean weight of its trial. The conversions are: Articaine (clearance, volume of distribution); Bupivacaine (clearance, volume of distribution); Chlorpromazine (clearance, volume of distribution); Cipepofol (clearance); Dantrolene (clearance, volume of distribution); Dexmedetomidine (clearance, volume of distribution); Diazepam (clearance); Epinephrine (volume of distribution); Hydromorphone (clearance, volume of distribution); Mepivacaine (clearance, volume of distribution); Methadone (clearance); Norepinephrine (clearance, volume of distribution); Phenylephrine (clearance, volume of distribution); Prilocaine (clearance, volume of distribution); Remimazolam (clearance); Ropivacaine (clearance, volume of distribution); Scopolamine (clearance); Sugammadex (clearance, volume of distribution); Suzetrigine (clearance, volume of distribution).",
  "sources": [
    "8122251",
    "ukProBolus",
    "oaPropofol",
    "hughes92",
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
    "dmMid",
    "labMid",
    "labFen",
    "mcclain80",
    "meuldFen",
    "wiesner96",
    "labSux",
    "roy02",
    "torda97",
    "labRoc",
    "labSug",
    "labSev",
    "strum87",
    "labBup",
    "burmBup",
    "labMor2",
    "labDura",
    "labNeo",
    "labLid",
    "labLidDex",
    "labNal2",
    "labVec",
    "labIso2",
    "hornbein82",
    "koblin82",
    "landon92",
    "jevtovic98",
    "calzia99",
    "schuh75",
    "eger84",
    "dmAtr",
    "ward83",
    "ward83hep",
    "ward87",
    "labRem",
    "labRop",
    "labDex2",
    "ebert00",
    "labRmz",
    "labSuf2",
    "bovill84",
    "labAlf2",
    "labHyd2",
    "coda97",
    "labBre",
    "bally92",
    "girard96",
    "bjork88",
    "labInap",
    "fischler86",
    "dmCpz",
    "yeung93",
    "labZof2",
    "pritchard92",
    "soliman24",
    "dejgaard89",
    "labNor",
    "labPhe",
    "labAtr2",
    "kanto81",
    "kamimori90",
    "virtanen82",
    "kentala89",
    "labGly",
    "labSco",
    "putcha89",
    "dmDzp",
    "labVal",
    "klotz75",
    "labAtv",
    "labRom",
    "labMiv",
    "labNbx",
    "dmTtc",
    "dmMepDent",
    "burm97",
    "dmEmla",
    "dmOraqix",
    "vree97",
    "dmBenz",
    "dmCet",
    "wang94",
    "kerkkamp-1990-reg-anesth",
    "kopacz-2000-anesth-analg",
    "rx0",
    "eskUK",
    "eskFlow",
    "dexUK",
    "dexPK",
    "rx4",
    "rx5",
    "nicPost",
    "rx6",
    "mgPK",
    "dex2",
    "dexPK3",
    "oxUK",
    "esmUK",
    "buUK",
    "dmKet",
    "dallimore08",
    "zanos18",
    "dmEto",
    "kaneda11",
    "oaEto",
    "hebron83",
    "dmBrev",
    "breimer76",
    "bjorkman87",
    "chirality",
    "wangEsk19",
    "eskNL",
    "ihmsen01",
    "liangCip",
    "labCyp",
    "huInf21",
    "suBreath25",
    "buhrer90",
    "andersin91",
    "schuttler20",
    "dmBya",
    "dmMidH",
    "greenDzMid89",
    "greenLzDz89",
    "rodriguez22",
    "barr01",
    "labLoraz",
    "maharaj13",
    "dmFlum",
    "klotz88",
    "dmNalH",
    "saariNal",
    "ngai76",
    "asali84",
    "nasser15",
    "zhang13",
    "emaDex",
    "labDex",
    "kaur11",
    "lehmann88",
    "ieDrop",
    "proko83",
    "dmFen",
    "scott85",
    "haberer82",
    "singleton88",
    "comer",
    "koehntop97",
    "dmUltiva",
    "kapila95",
    "dmSuf",
    "scott91s",
    "roy89s",
    "rosowSuf",
    "ukPall",
    "dmDilaudid",
    "dmDura",
    "dmMorph",
    "alf25",
    "ukRap",
    "meist87a",
    "pilari17a",
    "trivediOp",
    "dmRoc",
    "rocHuman",
    "dmVec",
    "vecMeta",
    "meiAtr",
    "varin90",
    "ukAtr",
    "mivaUk",
    "hosCis",
    "seebriGly",
    "labGlyco",
    "eckert81",
    "labScop",
    "ukScop",
    "exNeo",
    "cronnelly82",
    "somani80",
    "ukNeo",
    "mskSug",
    "docho23",
    "emaSug",
    "ukSevo",
    "bailey97",
    "sevoRev",
    "nishi03",
    "labDes",
    "rampil91",
    "yasudaDes",
    "mielck98",
    "labIso",
    "ieSeda",
    "harrison93",
    "ukIso",
    "lidDigit",
    "lidHos",
    "lidKidney",
    "lidBean",
    "ropNow",
    "bupClark",
    "ropi",
    "bior26",
    "labPhenyl",
    "ukPhe",
    "hsdbPhe",
    "fdaEphMed",
    "dyer09",
    "labEphed",
    "csajka05",
    "hsdbEph",
    "ukEph",
    "meng11",
    "fdaEphPk",
    "levo25",
    "hsdbNor",
    "ukNor",
    "adr26",
    "ukEpi",
    "hsdbEpi",
    "ukPeth",
    "dmDemerol",
    "mepPheny",
    "pcMep",
    "ukPhys",
    "dmMtd",
    "dmBup",
    "dmButrans",
    "dmSubloc",
    "dmOli",
    "oliTan",
    "oliOrgan",
    "nesNow",
    "chlHalf",
    "navOld",
    "chlUrine",
    "navLam",
    "cloroLab",
    "chlLabor",
    "polNow",
    "citNow",
    "artiNow",
    "artiGate",
    "labVaso",
    "dunser01",
    "choSY13",
    "solis92",
    "krumpl17",
    "grillo03",
    "labNov",
    "pcInf",
    "procainDE",
    "pcLimb",
    "pcPig",
    "cocNumb",
    "cocGop",
    "drakeCoc",
    "cocUk",
    "cocEwe",
    "tetEye",
    "tetKov",
    "tetUk",
    "hilleB",
    "benUk",
    "dibUniO",
    "dibNup",
    "dibuTox",
    "dibMan",
    "dibNeo",
    "dibNel",
    "dibDay",
    "dibuMono",
    "curKidsDose",
    "curKidsIntub",
    "curPkMeijer",
    "curBurns",
    "curKids",
    "curBinding",
    "curIonization",
    "curSites",
    "mossTubocurarine",
    "curBronchospasm",
    "curCsf",
    "curPkRenal",
    "curPlacenta",
    "curOnset",
    "galPkOne",
    "galCholestasis",
    "galExcretion",
    "curMcManus",
    "galHeart",
    "galLissive",
    "galCsf",
    "galRenal",
    "galCesarean",
    "decAutonomic",
    "decPartial",
    "decKidneySlice",
    "etiPeridural",
    "etiObturator",
    "etiMetabolism",
    "etiChannel",
    "etiHeartMuscle",
    "etiThoracotomy",
    "etiTolerance",
    "etiTucker",
    "etiPlacenta",
    "cyMason91",
    "cyGruss04",
    "cyMerin75",
    "cyDenson",
    "cyYoshi91",
    "cyMiles52",
    "tceIkeda77",
    "tceLash00",
    "watersTri",
    "tceShri76",
    "tceForkert94",
    "tceAnnau81",
    "tceSmith66",
    "tceCarr07",
    "flGold75",
    "fiserova",
    "flMathers77",
    "flZum78",
    "flHarr79",
    "flEng76",
    "dvColon53",
    "dvGold37",
    "dvDiGio56",
    "ondFilm",
    "dmOnd",
    "ukOnd",
    "dmDex",
    "hsdbCpzAbs",
    "nzCpz",
    "hsdbCpzPka",
    "ukCpz",
    "danAgil",
    "danRya",
    "okam24",
    "dmKet2",
    "ukKet",
    "nzEnt",
    "labNit",
    "oaN2O",
    "dmSuz",
    "fdaSuzRev",
    "osteen25",
    "bertoch25",
    "labTxa",
    "txaTab",
    "pitUS",
    "oxLeake",
    "oxSvan",
    "mgFres",
    "mgBax",
    "mgUK",
    "lipid",
    "dmLip",
    "fettMech18",
    "petersen19",
    "nimma01",
    "oaOxygen",
    "spcOxygen",
    "smit18",
    "edmark03",
    "bulte07",
    "hughesOxy04",
    "ruetzler20",
    "simonOxy18",
    "gotoEmerge97",
    "nakataMac01",
    "gotoBg98",
    "stoppe13",
    "xenon",
    "luttropp93",
    "baumertPig02",
    "laitioFlow07",
    "iberXe08",
    "stevanovic17",
    "lenoxPt",
    "oxTwice",
    "labPan",
    "ahfsPan",
    "panLiver",
    "panDailey",
    "labPhys",
    "physHartvig",
    "physUnni",
    "ahfsPhys",
    "physPinder",
    "physBurns",
    "labEnlon",
    "edroMatteo",
    "edroGunn",
    "edroKidney",
    "viennaEdro",
    "labThi",
    "morgan81a",
    "pandele83",
    "albumin83",
    "oaThi",
    "ghoneim75",
    "fisher85",
    "gaumann92",
    "chan96",
    "labHal",
    "shira90",
    "oaHal",
    "marx78",
    "labEnf",
    "grass06",
    "cheng00",
    "hpReview24",
    "hpModel15",
    "hpEstes80",
    "hpBoneu90",
    "hpRes22",
    "hpSette85",
    "hpOster95",
    "apOconnor99",
    "apLevy94",
    "apPadin24",
    "apRustom93",
    "apRustom92",
    "apLevy04",
    "apImage98",
    "apVucicevic97",
    "apCochrane11",
    "apWagener08",
    "apWhalley79",
    "snow58",
    "ggFirst",
    "hsdbEther",
    "deWho00",
    "krasowski00",
    "deWho03",
    "labMet",
    "darwish24",
    "hoiseth23",
    "fassolt76",
    "alEct",
    "alKinetics",
    "alUrine",
    "alLabel",
    "alChannel",
    "alInfuse",
    "alAirway",
    "alFlow",
    "alPlasma",
    "alCesTwo",
    "ppEct",
    "orguc",
    "ppKinetics",
    "ppFour",
    "ppLaryng",
    "ppTissues",
    "ppCes76",
    "pcpCook82",
    "pcpCook83",
    "pcpHsdb",
    "pcpEnzyme",
    "pcpCryo",
    "pcpCrisis",
    "pcpThousand",
    "pcpEeg",
    "carfHuman",
    "carfLiver",
    "trs1009",
    "carfWapiti",
    "tsAconPc",
    "tsAconite",
    "tsDatura",
    "rpDrugs",
    "rpCirr",
    "rpInf",
    "rpMetab",
    "rapaPK",
    "rpNewer",
    "rpNach",
    "rpValve",
    "rpSparr",
    "rpRenal",
    "gantaVol",
    "gantaRev",
    "gcReview26",
    "gcPigs",
    "amChiene",
    "amBrayne",
    "benzoChannel",
    "amTaylor",
    "amAllen",
    "amKalThree",
    "amBirth",
    "hsdbChloroform",
    "gemma03",
    "patel99",
    "mills25",
    "hsdbEthylene",
    "filser92",
    "ec1903",
    "hsdbEthylChloride",
    "luke03"
  ]
};

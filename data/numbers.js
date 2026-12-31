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
          "value": "3 to 4 minutes by muscle",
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
          "value": "12 to 25 minutes by muscle",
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
          "value": "93 percent by muscle, 17 percent by mouth",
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
      "plain": "Nitrous oxide is the gas dentists call laughing gas. Breathed in, it takes the edge off pain and makes people feel light-headed, and it clears within minutes of stopping.",
      "fields": {
        "onset": {
          "value": "the alveolar level reaches 98.6 percent of the inspired level by 30 minutes",
          "unit": "alveolar to inspired ratio",
          "studied": "seven volunteers breathing 65 to 70 percent inspired nitrous oxide, rise of the end-tidal concentration",
          "source": "yasuda91",
          "quote": "FA/FI values at 30 min of administration were as follows: nitrous oxide, 0.986 +/- 0.003 (mean +/- SD)",
          "note": [
            "the page prints the fraction 0.986; 98.6 percent is the same figure written as a percentage"
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "the US medical gas label has no clinical pharmacology section, and no primary paper opened here states a duration of effect"
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "the US medical gas label has no clinical pharmacology section, and no primary paper opened here gives a half-life"
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "an inhaled gas taken up and cleared through the lungs; its kinetics are described by partition coefficients and alveolar washout, not by a plasma clearance"
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "an inhaled gas; its distribution is described by tissue and blood partition coefficients, not by a volume of distribution"
          ]
        },
        "protein_binding": {
          "value": "does not apply",
          "note": [
            "an inhaled gas carried dissolved in blood; its blood carriage is given as the blood/gas partition coefficient"
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "not an ionizable drug"
          ]
        },
        "mac": {
          "value": "1.04 atmospheres absolute, that is about 104 percent",
          "unit": "atmospheres absolute",
          "studied": "seven volunteers anesthetized in a pressure chamber, tetanic electrical stimulus as the noxious stimulus",
          "source": "hornbein82",
          "quote": "Determination of MAC (using tetanic electrical impulses as the noxious stimulus) produced a mean value of 1.04 +/- 0.10 (SE) atm absolute.",
          "compare": {
            "n": 104,
            "unit": "percent in oxygen",
            "converted": true,
            "comparable": "no",
            "why": "measured above one atmosphere in a pressure chamber, because 104 percent cannot be delivered at sea level"
          },
          "note": [
            "the page prints 1.04 atmospheres absolute; 104 percent is the same figure at one atmosphere"
          ]
        },
        "blood_gas": {
          "value": "0.47",
          "unit": "blood/gas partition coefficient",
          "studied": "review, set against nitrogen at 0.013",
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
          "value": "not found",
          "note": [
            "the US medical gas label has no clinical pharmacology section; nitrous oxide's inactivation of methionine synthase is an effect on an enzyme, not metabolism of the gas, and is recorded under liver"
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "no label or primary paper opened here states the excreted or exhaled fraction"
          ]
        },
        "target": {
          "value": "the NMDA glutamate receptor, which it inhibits",
          "unit": "-",
          "studied": "rat neurons and cultures, anaesthetically relevant concentrations",
          "source": "jevtovic98",
          "quote": "we show that N2O, at anesthetically-relevant concentrations, inhibits both ionic currents and excitotoxic neurodegeneration mediated through NMDA receptors"
        }
      },
      "organs": {
        "heart": {
          "value": "not found",
          "note": [
            "no label or primary paper opened here reports its cardiovascular effects with a value"
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "arterial oxygen tension falls by about 17 mmHg during washout, the effect called diffusion hypoxia",
          "unit": "mmHg",
          "studied": "19 anaesthetised, paralysed and ventilated pigs, 70 percent nitrous oxide for 30 minutes then washout",
          "source": "calzia99",
          "quote": "The PaO2 decreased from 119+/-10 mm Hg to 102+/-12 mm Hg (mean+/-SD) during N2O washout (P<0.01)",
          "note": [
            "measured in pigs, not people; the 35-fold solubility difference with nitrogen quoted under blood_gas is the same property that expands a pneumothorax or trapped bowel gas"
          ],
          "direction": "organ",
          "also": [
            {
              "source": "calzia99",
              "quote": "(deltaPaO2, 17+/-6 mm Hg during N2O washout and 6+/-3 mm Hg during xenon washout)"
            }
          ]
        },
        "brain": {
          "value": "drowsiness or dizziness",
          "unit": "-",
          "studied": "the US medical gas label's warning",
          "source": "dmN2O",
          "quote": "MAY CAUSE DROWSINESS OR DIZZINESS.",
          "direction": "organ"
        },
        "liver": {
          "value": "liver methionine synthetase activity about half that of controls",
          "unit": "nmol of methionine per hour per gram of liver",
          "studied": "seven patients given 50 to 70 percent nitrous oxide, liver biopsies, against seven anesthetized without it",
          "source": "koblin82",
          "quote": "averaged 219 +/- 28 nmol of methionine per hour per gran of liver in patients given nitrous oxide, and 414 +/- 29 in control patients",
          "note": [
            "\"gran\" is how the abstract prints it"
          ],
          "direction": "organ"
        },
        "kidney": {
          "value": "not found",
          "note": [
            "no label or primary paper opened here reports a renal effect or a change in handling in renal failure"
          ],
          "direction": "organ"
        },
        "uterus": {
          "value": "placental methionine synthase activity falls the longer the exposure",
          "unit": "-",
          "studied": "obstetric patients given nitrous oxide for labour analgesia or at caesarean section, for minutes up to 11 hours",
          "source": "landon92",
          "quote": "There was a highly significant relation between placental methionine synthase activity and duration of exposure to nitrous oxide.",
          "direction": "pregnancy"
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
      "plain": "Dantrolene is the antidote for malignant hyperthermia, a rare reaction to anaesthesia in which the muscles stiffen and overheat. It quiets the muscle from the inside.",
      "fields": {
        "onset": {
          "value": "peak blood level at the first sample after a one-minute injection",
          "unit": "-",
          "studied": "healthy volunteers, 1 to 2.5 mg/kg given over one minute, time to peak plasma concentration",
          "source": "labDan2",
          "quote": "Time to peak dantrolene concentration was observed at the first time point collected",
          "also": [
            {
              "source": "labDan2",
              "quote": "The RYANODEX dose was infused over the course of 1 minute for each of the doses evaluated."
            }
          ]
        },
        "duration": {
          "value": "somnolence and dizziness may persist up to 48 hours",
          "unit": "hours",
          "studied": "adults, after a dose, persistence of drowsiness",
          "source": "labDan2",
          "quote": "Somnolence and dizziness can occur following administration of RYANODEX and may persist up to 48 hours post-dose."
        },
        "half_life": {
          "value": "10.8 ± 2.2 hours",
          "unit": "hours",
          "studied": "healthy adult volunteers, Ryanodex 2.5 mg/kg, Table 2",
          "source": "labDan2",
          "quote": "2.5 mg/kg 9.0 ± 4.6 77.7 ± 23.2 10.8 ± 2.2 2.5 ± 1.0 36.4 ± 11.7",
          "note": [
            "Table 2's columns, left to right, are printed as: RYANODEX dose1, Cmax (µg/mL), AUC0-inf (µg*h/mL), Half-life (hrs), Clearance (L/hr), Volume of distribution (L). The label's text adds that the half-life was independent of dose"
          ],
          "compare": {
            "n": 10.8,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "2.5 ± 1.0 L/hr",
          "unit": "L/hr",
          "studied": "healthy adult volunteers, Ryanodex 2.5 mg/kg, Table 2; converted using 70 kg",
          "source": "labDan2",
          "quote": "2.5 mg/kg 9.0 ± 4.6 77.7 ± 23.2 10.8 ± 2.2 2.5 ± 1.0 36.4 ± 11.7",
          "note": [
            "same Table 2 row; the columns are listed under half_life"
          ],
          "compare": {
            "n": 0.6,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes",
            "why": "2.5 L/hr over a 70 kg adult"
          }
        },
        "volume_of_distribution": {
          "value": "36.4 ± 11.7 L",
          "unit": "L",
          "studied": "healthy adult volunteers, Ryanodex 2.5 mg/kg, Table 2; converted using 70 kg",
          "source": "labDan2",
          "quote": "2.5 mg/kg 9.0 ± 4.6 77.7 ± 23.2 10.8 ± 2.2 2.5 ± 1.0 36.4 ± 11.7",
          "note": [
            "same Table 2 row; the columns are listed under half_life"
          ],
          "compare": {
            "n": 0.52,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes",
            "why": "36.4 L over a 70 kg adult"
          }
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "the label says significant amounts of dantrolene are bound to plasma proteins, mostly albumin, and that the binding is readily reversible, but gives no percentage"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "not stated on the Ryanodex label"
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
          "value": "by the liver; 5-hydroxydantrolene is the primary metabolite",
          "unit": "-",
          "studied": "adults",
          "source": "labDan2",
          "quote": "Dantrolene is metabolized by the liver, and it is possible that its metabolism may be enhanced by drugs known to induce hepatic microsomal enzymes.",
          "also": [
            {
              "source": "labDan2",
              "quote": "mean peak plasma concentration for the primary metabolite, 5-hydroxydantrolene, was 640 ng/mL"
            }
          ]
        },
        "elimination": {
          "value": "appears in blood and urine",
          "unit": "-",
          "studied": "adults",
          "source": "labDan2",
          "quote": "Dantrolene is found in measurable amounts in blood and urine",
          "note": [
            "the label gives no percentage of the dose and no biliary figure"
          ]
        },
        "target": {
          "value": "calcium release from the sarcoplasmic reticulum, which it blocks",
          "unit": "-",
          "studied": "mechanism of action in skeletal muscle",
          "source": "labDan2",
          "quote": "Inhibition of calcium release from the sarcoplasmic reticulum by dantrolene reestablishes the myoplasmic calcium equilibrium",
          "note": [
            "the label does not name the ryanodine receptor"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "not found",
          "note": [
            "the Ryanodex label reports no specific cardiac effect of its own"
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "dyspnoea, respiratory muscle weakness and reduced inspiratory capacity",
          "unit": "-",
          "studied": "adults",
          "source": "labDan2",
          "quote": "RYANODEX has been associated with dyspnea, respiratory muscle weakness, and decreased inspiratory capacity.",
          "direction": "organ"
        },
        "brain": {
          "value": "drowsiness, dizziness and loss of grip strength",
          "unit": "-",
          "studied": "conscious subjects",
          "source": "labDan2",
          "quote": "Administration to conscious subjects is associated with loss of grip strength and weakness in the legs, drowsiness and dizziness.",
          "direction": "organ"
        },
        "liver": {
          "value": "hepatotoxicity and raised liver enzymes reported",
          "unit": "-",
          "studied": "patients given intravenous dantrolene products",
          "source": "labDan2",
          "quote": "Cases of hepatotoxicity following the use of intravenous dantrolene products have been reported.",
          "also": [
            {
              "source": "labDan2",
              "quote": "Elevated liver enzymes have occurred hours to days following use of intravenous dantrolene"
            }
          ],
          "direction": "organ"
        },
        "kidney": {
          "value": "late kidney injury from myoglobinuria is a risk during a malignant hyperthermia crisis",
          "unit": "-",
          "studied": "management of a malignant hyperthermia crisis",
          "source": "labDan2",
          "quote": "Administer diuretics to prevent late kidney injury due to myoglobinuria",
          "note": [
            "the injury comes from the crisis, not from dantrolene; the label raises it among the supportive measures"
          ],
          "direction": "organ"
        },
        "uterus": {
          "value": "readily crosses the placenta",
          "unit": "-",
          "studied": "term pregnant patients awaiting labour and delivery",
          "source": "labDan2",
          "quote": "Dantrolene readily crosses the placenta",
          "direction": "pregnancy"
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
      "plain": "Suzetrigine is a painkiller taken by mouth that is not an opioid. It switches off a signal in the pain nerves outside the brain and spinal cord, so it does not cause the high or the dependence that opioids do.",
      "fields": {
        "onset": {
          "value": "median 34 minutes to perceptible pain relief",
          "unit": "minutes",
          "studied": "adults after surgery in trial 1, oral; perceptible pain relief defined as a reduction of at least 1 point on the NPRS",
          "source": "labSuz2",
          "quote": "for patients in the JOURNAVX group was 34 minutes.",
          "note": [
            "the sentence begins: The median time to onset of perceptible pain relief (defined as a greater than or equal to 1-point reduction in NPRS). Trial 2 gives 60 minutes for the same endpoint."
          ],
          "also": [
            {
              "source": "labSuz2",
              "quote": "Median Tmax (range), hours 3.0 hours (1.50, 5.03) 10.0 hours (4.0, 48.1)"
            }
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "the label prints no duration of analgesic effect from a single dose; the only time figures are the dosing interval and the pharmacokinetic parameters"
          ]
        },
        "half_life": {
          "value": "23.6",
          "unit": "hours, effective half-life",
          "studied": "adults at steady state, oral; the second column of the table is the active metabolite M6-SUZ at 33.0 hours",
          "source": "labSuz2",
          "quote": "Mean (CV%) Effective Half-Life, hours b 23.6 (36.2%) 33.0 (34.9%)",
          "compare": {
            "n": 23.6,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "13.9",
          "unit": "L/h, apparent oral clearance at steady state",
          "studied": "adults at steady state, oral; converted per kilogram at 70 kg",
          "source": "labSuz2",
          "quote": "Steady State Mean (CV%) Apparent Oral 13.9 (37.5%) NA",
          "note": [
            "the row label continues on the next line as: Clearance, L/hours"
          ],
          "compare": {
            "n": 3.31,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "no",
            "why": "apparent oral clearance CL/F, which includes bioavailability, not a measured systemic clearance"
          }
        },
        "volume_of_distribution": {
          "value": "495",
          "unit": "litres, apparent volume of distribution",
          "studied": "adults, oral; converted per kilogram at 70 kg",
          "source": "labSuz2",
          "quote": "Mean (CV%) Apparent Volume of Distribution, L 495 (25.0%) NA",
          "compare": {
            "n": 7.07,
            "unit": "L/kg",
            "converted": true,
            "comparable": "no",
            "why": "apparent volume after an oral dose, which includes bioavailability, not a measured volume of distribution"
          }
        },
        "protein_binding": {
          "value": "99 percent",
          "unit": "percent bound",
          "studied": "adults; the second column of the table is the active metabolite M6-SUZ at 96 percent",
          "source": "labSuz2",
          "quote": "Protein Binding 99% 96%",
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
            "the US label prints no pKa"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "oral drug, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "oral drug, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "CYP3A, for both the drug and its active metabolite",
          "unit": "-",
          "studied": "adults, table of pharmacokinetic properties",
          "source": "labSuz2",
          "quote": "Primary Pathway CYP3A CYP3A"
        },
        "elimination": {
          "value": "49.9 percent in faeces, 44.0 percent in urine",
          "unit": "-",
          "studied": "adults, mass balance study",
          "source": "labSuz2",
          "quote": "Feces: 49.9% (9.1% SUZ and rest as metabolites)",
          "also": [
            {
              "source": "labSuz2",
              "quote": "Urine: 44.0% (primarily as metabolites)"
            }
          ]
        },
        "target": {
          "value": "NaV1.8 voltage-gated sodium channel, selective blocker",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labSuz2",
          "quote": "Suzetrigine is a selective blocker of the NaV1.8 voltage-gated sodium channel"
        }
      },
      "organs": {
        "heart": {
          "value": "no clinically significant QTc prolongation at twice the maximum exposure",
          "unit": "-",
          "studied": "adults, thorough QT assessment",
          "source": "labSuz2",
          "quote": "At 2 times the exposure of the maximum recommended JOURNAVX dose, clinically significant QTc prolongation was not observed.",
          "direction": "organ"
        },
        "lungs": {
          "value": "not found",
          "note": [
            "the US label prints no respiratory effect for suzetrigine"
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "acts on peripheral sensory neurons including dorsal root ganglion neurons",
          "unit": "-",
          "studied": "label mechanism statement on where the channel is expressed",
          "source": "labSuz2",
          "quote": "NaV1.8 is expressed in peripheral sensory neurons including dorsal root ganglion neurons",
          "direction": "organ"
        },
        "liver": {
          "value": "the label says to avoid use in severe hepatic impairment; exposure 1.5-fold higher in moderate impairment",
          "unit": "-",
          "studied": "patients with moderate and severe hepatic impairment",
          "source": "labSuz2",
          "quote": "Avoid use of JOURNAVX in patients with severe hepatic impairment (Child-Pugh Class C).",
          "also": [
            {
              "source": "labSuz2",
              "quote": "suzetrigine AUC0-12h increased by 1.5-fold (90% CI: 1.1-2.1)"
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "not studied in renal impairment below the label's cut-off",
          "unit": "-",
          "studied": "patients with renal impairment; the label's cut-off is an eGFR under 15 mL/min",
          "source": "labSuz2",
          "quote": "JOURNAVX has not been studied in patients with renal impairment of eGFR < 15 mL/min.",
          "direction": "drug"
        },
        "uterus": {
          "value": "no data in pregnancy or in human milk",
          "unit": "-",
          "studied": "obstetrics and lactation",
          "source": "labSuz2",
          "quote": "There are no available data on the use of JOURNAVX during pregnancy",
          "also": [
            {
              "source": "labSuz2",
              "quote": "There are no data on the presence of suzetrigine or its metabolites in human milk"
            }
          ],
          "direction": "pregnancy"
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
          "value": "not found",
          "note": [
            "no onset statement on the chlorpromazine hydrochloride injection label; Yeung 1993 reports kinetics, not time to effect"
          ]
        },
        "duration": {
          "value": "up to 12 hours",
          "unit": "of activity after intramuscular injection",
          "studied": "paediatric patients 6 months to 12 years of age, nausea and vomiting dosage section",
          "source": "dmCpz",
          "quote": "The duration of activity following intramuscular administration may last up to 12 hours."
        },
        "half_life": {
          "value": "11.05 hours",
          "unit": "half-life after an intravenous bolus",
          "studied": "eleven healthy young men",
          "source": "yeung93",
          "quote": "wide between-subject variability in half life (11.05 h), volume of distribution (1215 l), volume of distribution at steady state (642 l)",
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
          "studied": "eleven healthy young men; converted using 70 kg",
          "source": "yeung93",
          "quote": "whereas systemic clearance was somewhat less variable (76.6 l.h-1)",
          "compare": {
            "n": 18.2,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "642 L at steady state",
          "unit": "L, volume of distribution at steady state",
          "studied": "eleven healthy young men; converted using 70 kg",
          "source": "yeung93",
          "quote": "wide between-subject variability in half life (11.05 h), volume of distribution (1215 l), volume of distribution at steady state (642 l)",
          "compare": {
            "n": 9.17,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes"
          },
          "note": [
            "the same sentence gives a non-steady-state volume of distribution of 1215 L"
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "not on the injection label; Yeung 1993 reports no bound fraction, and the alpha-1-acid glycoprotein papers opened use chlorpromazine only as a displacing agent and give no percentage for it"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "no pKa on the injection label, which gives only the solution pH of 3.4 to 5.4"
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
          "value": "extensive first-pass metabolism",
          "unit": "-",
          "studied": "eleven healthy young men, intravenous and oral",
          "source": "yeung93",
          "quote": "a result of extensive first pass metabolism rather than variation in half life",
          "note": [
            "the study measured the N-oxide, the sulfoxide and free and conjugated 7-hydroxy metabolites in plasma; the injection label names no pathway"
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "the injection label gives no elimination route; it states only that \"Limited experience indicates that phenothiazines are not dialyzable.\""
          ]
        },
        "target": {
          "value": "strong antiadrenergic and weaker peripheral anticholinergic activity",
          "unit": "-",
          "studied": "label Clinical Pharmacology",
          "source": "dmCpz",
          "quote": "Chlorpromazine has strong antiadrenergic and weaker peripheral anticholinergic activity;",
          "note": [
            "the label also says \"The precise mechanism whereby the therapeutic effects of chlorpromazine are produced is not known.\""
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "postural hypotension, tachycardia and fainting after the first injection",
          "unit": "-",
          "studied": "adults",
          "source": "dmCpz",
          "quote": "Postural hypotension, simple tachycardia, momentary fainting and dizziness may occur after the first injection;",
          "direction": "organ",
          "note": [
            "the label describes ECG change as \"Particularly nonspecific, usually reversible Q and T wave distortions\" and reports \"Sudden death, apparently due to cardiac arrest, has been reported.\""
          ]
        },
        "lungs": {
          "value": "suppresses the cough reflex, so vomit can be aspirated",
          "unit": "-",
          "studied": "adults",
          "source": "dmCpz",
          "quote": "Because chlorpromazine can suppress the cough reflex, aspiration of vomitus is possible.",
          "direction": "organ"
        },
        "brain": {
          "value": "dystonia, restlessness, pseudo-parkinsonism and tardive dyskinesia",
          "unit": "-",
          "studied": "adults",
          "source": "dmCpz",
          "quote": "Neuromuscular reactions include dystonia, motor restlessness, pseudo-parkinsonism and tardive dyskinesia",
          "direction": "organ",
          "note": [
            "the label also states \"Chlorpromazine may lower the convulsive threshold;\" and that drowsiness is usually mild to moderate"
          ]
        },
        "liver": {
          "value": "the label advises caution in liver disease, and reports jaundice",
          "unit": "-",
          "studied": "patients with liver disease",
          "source": "dmCpz",
          "quote": "Nevertheless, the medication should be used cautiously in patients with liver disease.",
          "direction": "drug",
          "note": [
            "the label reports jaundice that \"is usually promptly reversible on withdrawal of the medication; however, chronic jaundice has been reported.\""
          ]
        },
        "kidney": {
          "value": "the label advises caution in renal disease",
          "unit": "-",
          "studied": "patients with renal disease",
          "source": "dmCpz",
          "quote": "Chlorpromazine should be administered cautiously to persons with cardiovascular, liver or renal disease.",
          "direction": "drug"
        },
        "uterus": {
          "value": "newborn effects reported after use in pregnancy",
          "unit": "-",
          "studied": "pregnancy",
          "source": "dmCpz",
          "quote": "There are reported instances of prolonged jaundice, extrapyramidal signs, hyperreflexia or hyporeflexia",
          "direction": "pregnancy",
          "note": [
            "the label also states \"Safety for the use of chlorpromazine during pregnancy has not been established.\""
          ]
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
            "no onset statement on the 2025 or the 2010 Zofran injection label"
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "no duration of effect on either Zofran injection label opened; the 2010 label says only that efficacy of a single dose beyond 24 hours has not been established"
          ]
        },
        "half_life": {
          "value": "3.5 hours",
          "unit": "mean elimination half-life",
          "studied": "Table 4, ages 19 to 40, n = 11; row printed as Age-group (years), n, Peak Plasma Concentration (ng/mL), Mean Elimination Half-life (h), Plasma Clearance (L/h/kg)",
          "source": "labZof2",
          "quote": "19-40 | 11 | 102 | 3.5 | 0.381",
          "compare": {
            "n": 3.5,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          },
          "disagree": [
            {
              "source": "labZof10",
              "quote": "The mean elimination half-life was 4.1 hours.",
              "note": "the 2010 Zofran label states 4.1 hours for normal volunteers"
            }
          ]
        },
        "clearance": {
          "value": "0.381",
          "unit": "L/h/kg, plasma clearance",
          "studied": "Table 4, ages 19 to 40, n = 11; same row, read left to right",
          "source": "labZof2",
          "quote": "19-40 | 11 | 102 | 3.5 | 0.381",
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
          "studied": "young healthy volunteers, intravenous dose",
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
          "studied": "measured in vitro",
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
          "value": "not found",
          "note": [
            "no pKa on the 2025 Zofran injection label"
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
          "value": "indole-ring hydroxylation then glucuronide or sulfate conjugation",
          "unit": "-",
          "studied": "adults",
          "source": "labZof2",
          "quote": "The primary metabolic pathway is hydroxylation on the indole ring followed by subsequent glucuronide or sulfate conjugation.",
          "note": [
            "the label adds that \"ondansetron is a substrate for multiple human hepatic cytochrome P-450 enzymes, including CYP1A2, CYP2D6, and CYP3A4\""
          ]
        },
        "elimination": {
          "value": "about 5 percent of the dose recovered in urine as parent drug",
          "unit": "-",
          "studied": "adults, radiolabeled dose",
          "source": "labZof2",
          "quote": "approximately 5% of a radiolabeled dose recovered as the parent compound from the urine."
        },
        "target": {
          "value": "5-HT3 receptor, selective antagonist",
          "unit": "-",
          "studied": "mechanism statement on the label",
          "source": "labZof2",
          "quote": "Ondansetron is a selective 5-HT3 receptor antagonist."
        }
      },
      "organs": {
        "heart": {
          "value": "dose-dependent QT prolongation",
          "unit": "-",
          "studied": "adults",
          "source": "labZof2",
          "quote": "Ondansetron prolongs the QT interval in a dose-dependent manner",
          "direction": "organ"
        },
        "lungs": {
          "value": "does not add to opioid respiratory depression",
          "unit": "-",
          "studied": "adults given alfentanil",
          "source": "labZof2",
          "quote": "Ondansetron does not alter the respiratory depressant effects produced by alfentanil",
          "direction": "organ"
        },
        "brain": {
          "value": "serotonin syndrome reported; transient dizziness",
          "unit": "-",
          "studied": "adults",
          "source": "labZof2",
          "quote": "The development of serotonin syndrome has been reported with 5-HT3 receptor antagonists.",
          "direction": "organ",
          "note": [
            "the label also reports \"Transient dizziness during or shortly after intravenous infusion.\" and rare reports consistent with extrapyramidal reactions"
          ]
        },
        "liver": {
          "value": "clearance 2-fold to 3-fold lower in severe hepatic impairment",
          "unit": "-",
          "studied": "Child-Pugh score of 10 or greater",
          "source": "labZof2",
          "quote": "In patients with severe hepatic impairment (Child-Pugh score of 10 or greater), clearance is reduced 2-fold to 3-fold",
          "direction": "drug",
          "note": [
            "the same section reports \"with a resultant increase in half-life to 20 hours\""
          ]
        },
        "kidney": {
          "value": "clearance about 41 percent lower in severe renal impairment",
          "unit": "-",
          "studied": "patients with severe renal impairment",
          "source": "labZof2",
          "quote": "ondansetron mean plasma clearance was reduced by about 41% in patients with severe renal impairment",
          "direction": "drug"
        },
        "uterus": {
          "value": "no drug-associated risk of miscarriage identified in postmarketing data",
          "unit": "-",
          "studied": "pregnancy",
          "source": "labZof2",
          "quote": "Available postmarketing data have not identified a drug-associated risk of miscarriage or adverse maternal outcomes.",
          "direction": "pregnancy",
          "note": [
            "the label states nothing about placental transfer"
          ]
        }
      }
    },
    {
      "id": "lipid-emulsion",
      "name": "Lipid emulsion",
      "class": "Other",
      "route": "Intravenous",
      "plain": "Intralipid is a white fat emulsion made to feed people through a drip. Anesthetists also give it quickly to rescue someone poisoned by a local anesthetic.",
      "fields": {
        "onset": {
          "value": "within 5 minutes",
          "unit": "to recovery of consciousness after the rescue bolus",
          "studied": "one adult case report of local anesthetic systemic toxicity after epidural lidocaine",
          "source": "soliman24",
          "quote": "The patient's mental status improved to baseline within 5 minutes of lipid emulsion administration",
          "note": [
            "the label itself describes only nutritional use and gives no onset; this is a single case report, not a controlled measurement"
          ]
        },
        "duration": {
          "value": "does not apply",
          "note": [
            "the rescue use has no defined duration of clinical effect: the emulsion is given until the circulation and consciousness recover, and the label, which covers parenteral nutrition only, states no duration"
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "the Intralipid label states no half-life for the infused lipid"
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "the label describes the clearance of the fat particles only in words, with no value: \"The infused fat particles are cleared from the blood stream in a manner thought to be\""
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "a triglyceride emulsion is cleared as chylomicron-like particles rather than distributed as a free drug, and the label defines no volume of distribution"
          ]
        },
        "protein_binding": {
          "value": "does not apply",
          "note": [
            "the active material is an emulsion of triglyceride droplets, not a molecule that binds plasma protein; the label gives no bound fraction"
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "a mixture of triglycerides, egg phospholipid and glycerin, not a single ionizable molecule, so it has no pKa"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "intravenous emulsion, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "intravenous emulsion, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "triglycerides hydrolyzed by lipoprotein lipase",
          "unit": "-",
          "studied": "adults and children on parenteral nutrition",
          "source": "labIntra",
          "quote": "Intralipid provides fatty acids in the form of triglycerides which are hydrolyzed by lipoprotein lipase"
        },
        "elimination": {
          "value": "beta oxidation of the fatty acids",
          "unit": "-",
          "studied": "adults and children on parenteral nutrition",
          "source": "labIntra",
          "quote": "The most common mechanism of action for energy production derived from fatty acid metabolism is beta oxidation."
        },
        "target": {
          "value": "no receptor; a postulated lipid sink",
          "unit": "-",
          "studied": "mechanism of the rescue use, as discussed in a case report",
          "source": "dix11",
          "quote": "has been postulated to work by both a \"lipid sink,\" decreasing circulating amounts of drugs to the periphery",
          "note": [
            "the same paper adds \"or through a direct ‘energy source’ to the myocardium\" and says the mechanism is not well defined; the FDA label claims no such mechanism"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "fat overload syndrome reported",
          "unit": "-",
          "studied": "patients on intravenous lipid",
          "source": "labIntra",
          "quote": "Fat overload syndrome is a rare condition that has been reported with intravenous lipid injectable",
          "direction": "organ",
          "note": [
            "the label also says \"Monitor fluid status closely in patients with pulmonary edema or heart failure.\""
          ]
        },
        "lungs": {
          "value": "lipid pneumonitis; acute respiratory distress reported",
          "unit": "-",
          "studied": "patients on intravenous lipid",
          "source": "labIntra",
          "quote": "pancreatitis, lipid pneumonitis, and neurologic changes, including kernicterus",
          "direction": "organ",
          "note": [
            "postmarketing text reports \"serious adverse reactions including acute respiratory distress\""
          ]
        },
        "brain": {
          "value": "coma, as part of fat overload syndrome",
          "unit": "-",
          "studied": "patients on intravenous lipid",
          "source": "labIntra",
          "quote": "central nervous system manifestations such as coma",
          "direction": "organ",
          "note": [
            "the label also lists \"neurologic changes, including kernicterus\""
          ]
        },
        "liver": {
          "value": "cholestasis or hepatic steatosis with prolonged use",
          "unit": "-",
          "studied": "patients on parenteral nutrition",
          "source": "labIntra",
          "quote": "can present as cholestasis or hepatic steatosis",
          "direction": "organ",
          "note": [
            "the label calls this parenteral nutrition associated liver disease, \"also referred to as intestinal failure-associated liver disease (IFALD).\""
          ]
        },
        "kidney": {
          "value": "aluminum can reach toxic levels in renal impairment",
          "unit": "-",
          "studied": "patients with renal impairment on prolonged parenteral nutrition",
          "source": "labIntra",
          "quote": "Prolonged PN administration in patients with renal impairment may result in aluminum reaching toxic levels.",
          "direction": "drug"
        },
        "uterus": {
          "value": "not expected to cause birth defects or miscarriage",
          "unit": "-",
          "studied": "pregnancy",
          "source": "labIntra",
          "quote": "is not expected to cause major birth defects, miscarriage, or other adverse maternal or fetal outcomes.",
          "direction": "pregnancy",
          "note": [
            "\"No animal reproduction studies have been conducted with Intralipid.\""
          ]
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
      "plain": "Vasopressin is a hormone the body makes to hold on to water, used as a drip to tighten the blood vessels when the blood pressure stays low despite other drugs. It works along a different pathway from the adrenaline-like pressors.",
      "fields": {
        "onset": {
          "value": "pressor effect peaks within 15 minutes",
          "unit": "from the start of the infusion",
          "studied": "adults with vasodilatory shock, intravenous infusion, peak pressor effect; the label states no onset time, only time to peak",
          "source": "labVas",
          "quote": "The pressor effect reaches its peak within 15 minutes."
        },
        "duration": {
          "value": "pressor effect fades within 20 minutes",
          "unit": "after the infusion is stopped",
          "studied": "adults, intravenous infusion, pressor effect",
          "source": "labVas",
          "quote": "After stopping the infusion the pressor effect fades within 20 minutes.",
          "also": [
            {
              "source": "labVas",
              "quote": "Direct effects will resolve within minutes of withdrawal of treatment."
            }
          ]
        },
        "half_life": {
          "value": "10 minutes or less",
          "unit": "apparent t1/2 at therapeutic concentrations",
          "studied": "adults, at the plasma concentrations reached during vasopressor infusion",
          "source": "labVas",
          "quote": "The apparent t1/2 of vasopressin at these levels is ≤10 minutes.",
          "compare": {
            "n": 0.17,
            "unit": "hours",
            "converted": true,
            "comparable": "no",
            "why": "the label gives an upper bound of 10 minutes or less at therapeutic levels, not a point estimate"
          }
        },
        "clearance": {
          "value": "9 to 25",
          "unit": "mL/min/kg",
          "studied": "patients with vasodilatory shock, intravenous infusion",
          "source": "labVas",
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
          "studied": "adults, label distribution subsection",
          "source": "labVas",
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
          "unit": "percent bound; no percentage printed",
          "studied": "adults, label distribution subsection",
          "source": "labVas",
          "quote": "Vasopressin does not appear to bind plasma protein.",
          "compare": {
            "n": 0,
            "unit": "percent bound",
            "converted": false,
            "comparable": "no",
            "why": "the label states that it does not appear to bind but prints no measured percentage"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "the label prints the molecular formula, molecular weight and the formulation pH (3.8) but no pKa"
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
          "value": "cleaved by serine protease, carboxypeptidase and disulfide oxido-reductase",
          "unit": "-",
          "studied": "adults, label metabolism subsection",
          "source": "labVas",
          "quote": "Serine protease, carboxipeptidase and disulfide oxido-reductase cleave vasopressin",
          "note": [
            "the spelling \"carboxipeptidase\" is the label's own"
          ]
        },
        "elimination": {
          "value": "predominantly metabolised; about 6 percent excreted unchanged in urine",
          "unit": "-",
          "studied": "adults, label excretion subsection",
          "source": "labVas",
          "quote": "Vasopressin is predominantly metabolized and only about 6% of the dose is excreted unchanged into urine."
        },
        "target": {
          "value": "V1 receptors on vascular smooth muscle for vasoconstriction; V2 receptors for antidiuresis",
          "unit": "-",
          "studied": "label mechanism of action statement",
          "source": "labVas",
          "quote": "Vasopressin causes vasoconstriction by binding to V1 receptors on vascular smooth muscle",
          "also": [
            {
              "source": "labVas",
              "quote": "In addition, vasopressin stimulates antidiuresis via stimulation of V2 receptors which are coupled to adenyl cyclase."
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "heart rate and cardiac output tend to fall; cardiac index may decrease; no cardiac receptor effect stated",
          "unit": "-",
          "studied": "adults, label pharmacodynamics and warnings sections; no numeric change is printed",
          "source": "labVas",
          "quote": "Vasopressin tends to decrease heart rate and cardiac output.",
          "also": [
            {
              "source": "labVas",
              "quote": "A decrease in cardiac index may be observed with the use of vasopressin."
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "not found",
          "unit": "-",
          "studied": "the label prints no respiratory or pulmonary effect, including no statement on pulmonary arterial pressure",
          "direction": "organ",
          "note": [
            "the label prints no respiratory or pulmonary effect, including no statement on pulmonary arterial pressure"
          ]
        },
        "brain": {
          "value": "not found",
          "unit": "-",
          "studied": "the label prints no central nervous system or cerebral effect",
          "direction": "organ",
          "note": [
            "the label prints no central nervous system or cerebral effect"
          ]
        },
        "liver": {
          "value": "increased bilirubin levels reported; no hepatic impairment pharmacokinetic data on the label",
          "unit": "-",
          "studied": "adults, label adverse reactions section",
          "source": "labVas",
          "quote": "Hepatobiliary: Increased bilirubin levels",
          "direction": "organ"
        },
        "kidney": {
          "value": "at lower concentrations it inhibits water diuresis through renal V2 receptors; acute renal insufficiency reported",
          "unit": "-",
          "studied": "adults, label pharmacodynamics and adverse reactions sections; no renal impairment pharmacokinetic data is printed",
          "source": "labVas",
          "quote": "At lower concentrations typical for the antidiuretic hormone vasopressin inhibits water diuresis via renal V2 receptors.",
          "also": [
            {
              "source": "labVas",
              "quote": "Renal/urinary disorders: Acute renal insufficiency"
            }
          ],
          "direction": "organ"
        },
        "uterus": {
          "value": "may produce tonic uterine contractions that could threaten the continuation of pregnancy",
          "unit": "-",
          "studied": "obstetrics, label pregnancy section and specific populations subsection; placental vasopressinase is given as the reason",
          "source": "labVas",
          "quote": "Vasostrict® may produce tonic uterine contractions that could threaten the continuation of pregnancy.",
          "also": [
            {
              "source": "labVas",
              "quote": "by the third trimester the clearance of vasopressin is increased about 4-fold and at term up to 5-fold."
            }
          ],
          "direction": "pregnancy",
          "note": [
            "the label also says that by the third trimester the clearance of vasopressin is increased about 4-fold and at term up to 5-fold, in the sentence quoted under also, which sits in a different subsection"
          ]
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
      "plain": "Oxygen is the gas the body must have to stay alive. In hospital it is given through a mask or a breathing tube when someone cannot take in enough of it from the air.",
      "fields": {
        "onset": {
          "value": "does not apply",
          "note": [
            "the US medical gas label is a carton and container label with no clinical pharmacology section at all, so no onset is printed; oxygen is given to a measured blood oxygen level rather than to a timed clinical endpoint"
          ]
        },
        "duration": {
          "value": "does not apply",
          "note": [
            "the effect lasts only while the gas is being breathed, and the medical gas label prints no duration"
          ]
        },
        "half_life": {
          "value": "does not apply",
          "note": [
            "a respired gas is not eliminated as a drug with an elimination half-life, and the medical gas label prints no pharmacokinetics; no figure is given here rather than borrowing one from respiratory physiology"
          ]
        },
        "clearance": {
          "value": "does not apply",
          "note": [
            "plasma clearance has no meaning for a respired gas, and the medical gas label prints no pharmacokinetics"
          ]
        },
        "volume_of_distribution": {
          "value": "does not apply",
          "note": [
            "a volume of distribution has no meaning for a respired gas, and the medical gas label prints no pharmacokinetics"
          ]
        },
        "protein_binding": {
          "value": "does not apply",
          "note": [
            "this field means binding to plasma proteins, which has no meaning for a respired gas; the medical gas label prints no binding figure"
          ]
        },
        "pka": {
          "value": "does not apply",
          "note": [
            "oxygen is a neutral diatomic molecule with no ionisable group, so it has no pKa; the label prints none"
          ]
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "oxygen is not an inhaled anaesthetic agent and has no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "the blood/gas partition coefficient is a measure used for volatile anaesthetic agents, and the medical gas label prints none"
          ]
        },
        "metabolism": {
          "value": "does not apply",
          "note": [
            "oxygen is not metabolised to drug metabolites, and the medical gas label has no clinical pharmacology section"
          ]
        },
        "elimination": {
          "value": "does not apply",
          "note": [
            "oxygen is not excreted as a drug, and the medical gas label has no clinical pharmacology section"
          ]
        },
        "target": {
          "value": "does not apply",
          "note": [
            "oxygen acts through no receptor, channel or enzyme in the sense used in this table, and the medical gas label prints no mechanism of action"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "does not apply",
          "note": [
            "the medical gas label prints nothing on the heart or circulation"
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "carton warns against uninterrupted use of high concentrations over a long duration without monitoring",
          "unit": "-",
          "studied": "the only cautionary text on the US medical gas label, printed on the carton panel",
          "source": "dmOxy",
          "quote": "UNINTERRUPTED USE OF HIGH CONCENTRATIONS OF OXYGEN OVER A LONG DURATION WITHOUT MONITORING",
          "also": [
            {
              "source": "dmOxy",
              "quote": "FOR EMERGENCY USE ONLY WHEN ADMINISTERED BY PROPERLY TRAINED PERSONNEL FOR OXYGEN DEFICIENCY AND RESUSCITATION."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "does not apply",
          "note": [
            "the medical gas label prints nothing on the brain or central nervous system"
          ],
          "direction": "organ"
        },
        "liver": {
          "value": "does not apply",
          "note": [
            "a respired gas is not handled by the liver, and the medical gas label prints nothing on hepatic impairment"
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "does not apply",
          "note": [
            "a respired gas is not handled by the kidney, and the medical gas label prints nothing on renal impairment"
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "does not apply",
          "note": [
            "the medical gas label prints nothing on pregnancy, obstetric use or the fetus"
          ],
          "direction": "pregnancy"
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
      "plain": "Tetracaine numbs part of the body by blocking its nerves. Injected into the fluid around the spinal cord it can numb the lower half of the body for a few hours; as drops it numbs the surface of the eye for a few minutes.",
      "fields": {
        "onset": {
          "value": "spinal: rapid, no figure printed. Topical to the eye: maximum effect within 10 to 20 seconds",
          "unit": "-",
          "studied": "spinal injection for the first statement; instillation into the eye for the second",
          "source": "dmTtc",
          "quote": "The onset of action is rapid, and the duration is prolonged (up to two or three hours or longer of surgical anesthesia).",
          "also": [
            {
              "source": "labTtcOph",
              "quote": "The maximum effect is achieved within 10–20 seconds after instillation, with efficacy lasting 10–20 minutes."
            }
          ]
        },
        "duration": {
          "value": "spinal: up to two or three hours or longer of surgical anaesthesia. Topical to the eye: 10 to 20 minutes",
          "unit": "-",
          "studied": "spinal injection for the first figure; instillation into the eye for the second",
          "source": "dmTtc",
          "quote": "The onset of action is rapid, and the duration is prolonged (up to two or three hours or longer of surgical anesthesia).",
          "also": [
            {
              "source": "labTtcOph",
              "quote": "The maximum effect is achieved within 10–20 seconds after instillation, with efficacy lasting 10–20 minutes."
            }
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "the spinal injection label prints no pharmacokinetics at all, the ophthalmic label prints none either, and a PubMed search for tetracaine plasma pharmacokinetics in humans returned no paper reporting one"
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "no figure on either label and none found in the papers searched"
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "no figure on either label and none found in the papers searched"
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "no figure on either label and none found in the papers searched"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "neither label prints a pKa"
          ]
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
          "value": "hydrolysis by plasma esterases to aminobenzoic acid and diethylaminoethanol",
          "unit": "-",
          "studied": "parenteral administration, label statement",
          "source": "dmTtc",
          "quote": "Tetracaine hydrochloride is detoxified by plasma esterases to aminobenzoic acid and diethylaminoethanol.",
          "also": [
            {
              "source": "labTtcOph",
              "quote": "Tetracaine hydrochloride is metabolized by plasma pseudocholinesterases and nonspecific esterases in ocular tissues."
            }
          ]
        },
        "elimination": {
          "value": "not found",
          "note": [
            "neither label prints an excretion statement for tetracaine"
          ]
        },
        "target": {
          "value": "voltage-gated sodium channels of the nerve membrane",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labTtcOph",
          "quote": "Tetracaine blocks sodium ion channels required for the initiation and conduction of neuronal impulses"
        }
      },
      "organs": {
        "heart": {
          "value": "hypotension from vasomotor paralysis and pooling of blood in the venous bed",
          "unit": "-",
          "studied": "spinal anaesthesia, label adverse reaction list",
          "source": "dmTtc",
          "quote": "Cardiovascular: hypotension due to vasomotor paralysis and pooling of the blood in the venous bed.",
          "direction": "organ"
        },
        "lungs": {
          "value": "respiratory impairment or paralysis when the block rises into the upper thoracic segments",
          "unit": "-",
          "studied": "spinal anaesthesia, label adverse reaction list; the quote is an excerpt of a longer printed sentence",
          "source": "dmTtc",
          "quote": "Respiratory: respiratory impairment or paralysis due to the level of anesthesia extending to the upper thoracic",
          "direction": "organ"
        },
        "brain": {
          "value": "nervousness, dizziness, blurred vision or tremors first, then drowsiness and convulsions",
          "unit": "-",
          "studied": "systemic toxicity, label statement; the quote is an excerpt of a longer printed sentence",
          "source": "dmTtc",
          "quote": "The first manifestation may be nervousness, dizziness, blurred vision, or tremors, followed by drowsiness, convulsions",
          "direction": "organ"
        },
        "liver": {
          "value": "not found",
          "note": [
            "the spinal injection label does not address hepatic impairment"
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "not found",
          "note": [
            "the spinal injection label does not address renal impairment"
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "recognised use during labour and delivery",
          "unit": "-",
          "studied": "obstetrics, label statement; the quote is an excerpt of a longer printed sentence",
          "source": "dmTtc",
          "quote": "Tetracaine hydrochloride has a recognized use during labor and delivery; the effect of the drug on duration of labor",
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "chloroprocaine",
      "name": "Chloroprocaine",
      "class": "Local anesthetic",
      "route": "Injection near nerves, epidural, spinal",
      "plain": "Chloroprocaine numbs part of the body by blocking its nerves. An enzyme in the blood destroys it within seconds, so the numbness comes on quickly and does not last long.",
      "fields": {
        "onset": {
          "value": "usually within 6 to 12 minutes",
          "unit": "minutes",
          "studied": "adults, infiltration, peripheral nerve block, caudal and epidural block on the Nesacaine label; the same figure is printed on the spinal label",
          "source": "labNes",
          "quote": "The onset of action with chloroprocaine is rapid (usually within 6 to 12 minutes),",
          "also": [
            {
              "source": "labClo",
              "quote": "The onset of action with chloroprocaine is rapid (usually 6 to 12 minutes),"
            }
          ]
        },
        "duration": {
          "value": "up to 60 minutes",
          "unit": "minutes",
          "studied": "adults, infiltration, peripheral nerve block, caudal and epidural block; the label says the figure depends on the amount used and the route",
          "source": "labNes",
          "quote": "the duration of anesthesia, depending upon the amount used and the route of administration, may be up to 60 minutes.",
          "note": [
            "for spinal block the Clorotekal label prints a mean time to resolution of motor block only inside a table of trial results, so no figure is taken from it here"
          ]
        },
        "half_life": {
          "value": "3.1 ± 1.6, range 1.5 to 6.4",
          "unit": "minutes, apparent half-life in vivo",
          "studied": "maternal plasma after intrapartum epidural anaesthesia, as the apparent in vivo half-life printed on the spinal label",
          "source": "labClo",
          "quote": "the apparent half-life in vivo was found to be 3.1±1.6 min (range 1.5 to 6.4 min)",
          "also": [
            {
              "source": "labNes",
              "quote": "The in vitro plasma half-life of chloroprocaine in adults is 21 ± 2 seconds for males and 25 ± 1 seconds for females."
            }
          ],
          "note": [
            "the second quote is an in vitro plasma hydrolysis half-life, not an in vivo elimination half-life; the same label gives 43 ± 2 seconds in vitro for neonates"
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
            "neither the Nesacaine nor the Clorotekal label prints a clearance"
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "neither the Nesacaine nor the Clorotekal label prints a volume of distribution"
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "both labels discuss protein binding only as the reason fetal/maternal ratios differ between local anaesthetics, and neither prints a figure for chloroprocaine"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "the Nesacaine label prints no pKa; the Clorotekal label prints only a solution pH of 3.0 to 4.0 and its osmolality"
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
          "value": "hydrolysis of the ester linkage in plasma by pseudocholinesterase",
          "unit": "-",
          "studied": "adults, label statement",
          "source": "labNes",
          "quote": "Chloroprocaine is rapidly metabolized in plasma by hydrolysis of the ester linkage by pseudocholinesterase.",
          "also": [
            {
              "source": "labNes",
              "quote": "The hydrolysis of chloroprocaine results in the production of ß-diethylaminoethanol and 2-chloro-4-aminobenzoic acid,"
            }
          ]
        },
        "elimination": {
          "value": "renal excretion of the metabolites",
          "unit": "-",
          "studied": "adults, label statement about local anaesthetics as a class",
          "source": "labNes",
          "quote": "The kidney is the main excretory organ for most local anesthetics and their metabolites."
        },
        "target": {
          "value": "nerve membrane sodium conduction; blocks generation and conduction of the nerve impulse",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labNes",
          "quote": "Chloroprocaine, like other local anesthetics, blocks the generation and the conduction of nerve impulses,",
          "also": [
            {
              "source": "labClo",
              "quote": "Clinically, the order of loss of nerve function is as follows: (1) pain, (2) temperature, (3) touch,"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "hypotension and bradycardia are well known effects; toxic blood concentrations depress cardiac conduction and may cause atrioventricular block",
          "unit": "-",
          "studied": "spinal and other regional block, label statements",
          "source": "labClo",
          "quote": "Hypotension and bradycardia are well known side effects of all local anesthetics",
          "also": [
            {
              "source": "labNes",
              "quote": "However, toxic blood concentrations depress cardiac conduction and excitability, which may lead to atrioventricular block"
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "respiratory depression from block of the respiratory muscles and the diaphragm",
          "unit": "-",
          "studied": "spinal block, label statement",
          "source": "labClo",
          "quote": "Respiratory depression is induced by the block of the respiratory musculature and the diaphragm.",
          "also": [
            {
              "source": "labNes",
              "quote": "Depression and coma may occur, possibly progressing ultimately to respiratory arrest."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "restlessness, tremors and shivering which may progress to convulsions",
          "unit": "-",
          "studied": "systemic toxicity, label statement",
          "source": "labNes",
          "quote": "Apparent central stimulation may be manifested as restlessness, tremors and shivering, which may progress to convulsions.",
          "direction": "organ"
        },
        "liver": {
          "value": "risk of toxic reactions may be greater in advanced hepatic disease",
          "unit": "-",
          "studied": "patients with advanced hepatic disease, label statement",
          "source": "labClo",
          "quote": "the risk of toxic reactions might be greater in patients with advanced hepatic disease",
          "direction": "drug"
        },
        "kidney": {
          "value": "the drug and its metabolites are substantially excreted by the kidney",
          "unit": "-",
          "studied": "label statement under geriatric use",
          "source": "labClo",
          "quote": "This drug and its metabolites are known to be substantially excreted by the kidney,",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta rapidly; maternal hypotension has resulted from regional anaesthesia",
          "unit": "-",
          "studied": "obstetrics, label statements",
          "source": "labNes",
          "quote": "Local anesthetics rapidly cross the placenta, and when used for epidural, paracervical, pudendal or caudal block anesthesia,",
          "also": [
            {
              "source": "labClo",
              "quote": "Maternal hypotension has resulted from regional anesthesia."
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "mepivacaine",
      "name": "Mepivacaine",
      "class": "Local anesthetic",
      "route": "Injection near nerves, epidural, dental infiltration",
      "plain": "Mepivacaine is an injected numbing drug used by dentists and for nerve blocks. It numbs a small area for about as long as a short operation lasts, and it works without adrenaline added to it.",
      "fields": {
        "onset": {
          "value": "30 to 120 seconds in the upper jaw; 1 to 4 minutes in the lower jaw",
          "unit": "from injection",
          "studied": "dental patients, submucosal infiltration in the upper jaw and inferior alveolar nerve block in the lower jaw, onset of anaesthesia",
          "source": "dmMepDent",
          "quote": "The onset of action is rapid (30 to 120 seconds in the upper jaw; 1 to 4 minutes in the lower jaw)",
          "note": [
            "the 12/2023 injection label for nerve block and epidural use prints no onset figure"
          ]
        },
        "duration": {
          "value": "anaesthesia adequate for 2 to 2 1/2 hours of surgery; 20 minutes of operating anaesthesia in the upper jaw with the 3 percent dental solution",
          "unit": "from injection",
          "studied": "adults, surgical anaesthesia, block not stated on the injection label; the dental figure is for the plain 3 percent dental solution",
          "source": "labMep2",
          "quote": "Mepivacaine will normally provide anesthesia which is adequate for 2 to 2 1/2 hours of surgery.",
          "also": [
            {
              "source": "dmMepDent",
              "quote": "CARBOCAINE 3% (30 mg/mL) injection will ordinarily provide operating anesthesia of 20 minutes in the upper jaw"
            }
          ],
          "note": [
            "the dental label prints a longer figure for the lower jaw and longer figures again for the 2 percent solution with a vasoconstrictor"
          ]
        },
        "half_life": {
          "value": "1.9 to 3.2 hours in adults; 8.7 to 9 hours in neonates",
          "unit": "half-life, the label does not say elimination or terminal",
          "studied": "adults and neonates, label pharmacokinetics statement",
          "source": "labMep2",
          "quote": "The half-life of CARBOCAINE in adults is 1.9 to 3.2 hours and in neonates 8.7 to 9 hours.",
          "also": [
            {
              "source": "burm97",
              "quote": "The terminal half-life (t1/2,Z) and mean residence time (MRT) of R(-)-mepivacaine (t1/2,Z = 113 +/- 17 min; MRT = 131 +/- 15 min)",
              "note": "this figure is for R(-)-mepivacaine alone after an intravenous dose of the racemate in 10 volunteers, not the label's adult or neonate half-life"
            }
          ],
          "compare": {
            "n": 2.55,
            "unit": "hours",
            "converted": true,
            "comparable": "yes",
            "why": "midpoint of the adult range printed on the label"
          }
        },
        "clearance": {
          "value": "0.79",
          "unit": "L/min, total plasma clearance of R(-)-mepivacaine",
          "studied": "10 healthy volunteers, racemic mepivacaine hydrochloride 60 mg over a 10-minute intravenous infusion; converted on an assumed 70 kg adult",
          "source": "burm97",
          "quote": "total plasma clearance [CL] = 0.79 +/- 0.12 L/min; volume of distribution at steady state [VSS] = 103 +/- 14 L",
          "also": [
            {
              "source": "burm97",
              "quote": "those of S(+)-mepivacaine (CL = 0.35 +/- 0.06 L/min; Vss = 57 +/- 7 L"
            }
          ],
          "compare": {
            "n": 11.3,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "no",
            "why": "the figure is for the R(-) enantiomer alone, not for racemic mepivacaine, and the weight used for the conversion is assumed, not measured"
          }
        },
        "volume_of_distribution": {
          "value": "103",
          "unit": "L, volume of distribution at steady state for R(-)-mepivacaine",
          "studied": "10 healthy volunteers, racemic mepivacaine hydrochloride 60 mg over a 10-minute intravenous infusion; converted on an assumed 70 kg adult",
          "source": "burm97",
          "quote": "total plasma clearance [CL] = 0.79 +/- 0.12 L/min; volume of distribution at steady state [VSS] = 103 +/- 14 L",
          "compare": {
            "n": 1.47,
            "unit": "L/kg",
            "converted": true,
            "comparable": "no",
            "why": "the figure is for the R(-) enantiomer alone, not for racemic mepivacaine, and the weight used for the conversion is assumed, not measured"
          }
        },
        "protein_binding": {
          "value": "approximately 75",
          "unit": "percent bound to plasma proteins",
          "studied": "adults, label pharmacokinetics statement",
          "source": "labMep2",
          "quote": "Mepivacaine is approximately 75% bound to plasma proteins.",
          "also": [
            {
              "source": "burm97",
              "quote": "The unbound fraction of R(-)-mepivacaine (mean +/- SD: 35.6% +/- 4.5%) was larger (P < 0.0001) than that of S(+)-mepivacaine (25.1% +/- 4.6%)."
            }
          ],
          "compare": {
            "n": 75,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "the 12/2023 injection label and the dental label print no pKa; the Strichartz 1990 abstract prints only class ranges for ester-linked and amide-linked agents and no figure for mepivacaine, so nothing was taken from it"
          ]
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
          "value": "hepatic, by hydroxylation and N-demethylation; not broken down by plasma esterases",
          "unit": "-",
          "studied": "adults, label pharmacokinetics statement",
          "source": "labMep2",
          "quote": "The liver is the principal site of metabolism,",
          "also": [
            {
              "source": "labMep2",
              "quote": "It has been shown that hydroxylation and N-demethylation, which are detoxification reactions,"
            }
          ],
          "note": [
            "the same label states \"Mepivacaine is not detoxified by the circulating plasma esterases.\", in a sentence not quoted here"
          ]
        },
        "elimination": {
          "value": "5 to 10 percent excreted unchanged in the urine; over 50 percent of the dose excreted into the bile",
          "unit": "-",
          "studied": "adults, label pharmacokinetics statement",
          "source": "dmMepDent",
          "quote": "CARBOCAINE is rapidly metabolized, with only a small percentage of the anesthetic (5 to 10 percent) being excreted unchanged in the urine.",
          "also": [
            {
              "source": "dmMepDent",
              "quote": "The liver is the principal site of metabolism, with over 50 percent of the administered dose being excreted into the bile"
            }
          ]
        },
        "target": {
          "value": "the nerve membrane: blocks the generation and the conduction of nerve impulses",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "labMep2",
          "quote": "Mepivacaine blocks the generation and the conduction of nerve impulses",
          "also": [
            {
              "source": "dmMepDent",
              "quote": "CARBOCAINE stabilizes the neuronal membrane and prevents the initiation and transmission of nerve impulses,"
            }
          ],
          "note": [
            "neither label names the voltage-gated sodium channel"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "myocardial contractility depressed and peripheral vasodilation at toxic blood concentrations",
          "unit": "-",
          "studied": "adults, label warning on systemic toxicity",
          "source": "labMep2",
          "quote": "In addition, myocardial contractility is depressed and peripheral vasodilation occurs,",
          "direction": "organ"
        },
        "lungs": {
          "value": "cardiorespiratory depression progressing to respiratory arrest in systemic toxicity",
          "unit": "-",
          "studied": "adults, label warning on systemic toxicity",
          "source": "labMep2",
          "quote": "CNS or cardiorespiratory depression and coma, progressing ultimately to respiratory arrest",
          "direction": "organ"
        },
        "brain": {
          "value": "restlessness, tremors and shivering progressing to convulsions",
          "unit": "-",
          "studied": "adults, label warning on central nervous system toxicity",
          "source": "labMep2",
          "quote": "Apparent CNS stimulation is manifested as restlessness, tremors, and shivering, progressing to convulsions",
          "direction": "organ"
        },
        "liver": {
          "value": "metabolised by the liver, so reduced dosing and closer monitoring are advised in hepatic impairment",
          "unit": "-",
          "studied": "adults with hepatic impairment, label statement",
          "source": "labMep2",
          "quote": "Amide-type local anesthetics, such as mepivacaine, are metabolized by the liver.",
          "also": [
            {
              "source": "labMep2",
              "quote": "consider reduced dosing and increased monitoring for mepivacaine systemic toxicity"
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "substantially excreted by the kidney, so impaired renal function raises the risk of toxic reactions",
          "unit": "-",
          "studied": "adults with impaired renal function, label statement",
          "source": "labMep2",
          "quote": "Mepivacaine is known to be substantially excreted by the kidney",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta rapidly, by passive diffusion; continuous fetal heart rate monitoring advised",
          "unit": "-",
          "studied": "obstetric use, label labor and delivery section",
          "source": "labMep2",
          "quote": "Mepivacaine appears to cross the placenta by passive diffusion.",
          "also": [
            {
              "source": "labMep2",
              "quote": "The fetal heart rate should be monitored continuously, and electronic fetal monitoring is highly advisable."
            }
          ],
          "direction": "pregnancy"
        }
      }
    },
    {
      "id": "prilocaine",
      "name": "Prilocaine",
      "class": "Local anesthetic",
      "route": "Injection near nerves, dental infiltration, on the skin in a cream",
      "plain": "Prilocaine numbs a small area when injected, and it is one of the two numbing drugs in the cream put on the skin before a needle. One of the things it breaks down into can change the blood pigment that carries oxygen, so it is used sparingly in babies.",
      "fields": {
        "onset": {
          "value": "averages less than 2 minutes for infiltration; averages less than three minutes for nerve block",
          "unit": "from injection",
          "studied": "dental patients, 4 percent prilocaine plain, infiltration and inferior alveolar nerve block, onset of anaesthesia",
          "source": "priloLab",
          "quote": "the time of onset of anesthesia averages less than 2 minutes",
          "also": [
            {
              "source": "priloLab",
              "quote": "the time of onset of 4% Citanest Plain Dental Injection averages less than three minutes"
            }
          ]
        },
        "duration": {
          "value": "pulpal anaesthesia approximately 10 minutes with maxillary infiltration; soft tissue anaesthesia approximately 2 hours after infiltration",
          "unit": "from injection",
          "studied": "dental patients, 4 percent prilocaine plain; pulpal anaesthesia and soft tissue anaesthesia measured separately",
          "source": "priloLab",
          "quote": "provides a duration of pulpal anesthesia of approximately 10 minutes in maxillary infiltration injections",
          "also": [
            {
              "source": "priloLab",
              "quote": "an average duration of soft tissue anesthesia of approximately 2 hours"
            }
          ],
          "note": [
            "the same label prints a longer soft tissue duration after inferior alveolar nerve block than after infiltration; for the periodontal gel the Oraqix label prints a separate, much shorter figure"
          ]
        },
        "half_life": {
          "value": "approximately 10 to 150 minutes, mean 70",
          "unit": "elimination half-life",
          "studied": "13 subjects, as reported in the lidocaine and prilocaine cream label's pharmacokinetics section",
          "source": "dmEmla",
          "quote": "The elimination half-life of prilocaine is approximately 10 to 150 minutes (mean 70, ±48 SD, n=13).",
          "disagree": [
            {
              "source": "dmOraqix",
              "value": "2.8 hours, range 2.0 to 5.7 hours, terminal half-life",
              "quote": "The mean (±SD) terminal prilocaine half-life was 2.8 (±1.0) hours, ranging between 2.0 to 5.7 h.",
              "note": "measured after periodontal gel application, where absorption from the pocket goes on after dosing, so the terminal slope is longer than the intravenous figure"
            }
          ],
          "compare": {
            "n": 1.17,
            "unit": "hours",
            "converted": true,
            "comparable": "yes",
            "why": "mean of 70 minutes converted to hours"
          }
        },
        "clearance": {
          "value": "2.37",
          "unit": "L/min, systemic clearance",
          "studied": "intravenous administration, as reported in the Oraqix label's pharmacokinetics section; converted on an assumed 70 kg adult",
          "source": "dmOraqix",
          "quote": "Lidocaine and prilocaine have systemic clearances of 0.95 and 2.37 L/min, respectively",
          "also": [
            {
              "source": "dmEmla",
              "quote": "The systemic clearance is 18 to 64 mL/min/kg (mean 38, ±15 SD, n=13)."
            }
          ],
          "compare": {
            "n": 33.9,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "yes",
            "why": "70 kg assumed for the conversion; the cream label's own independent mean agrees closely"
          },
          "note": [
            "the sentence quoted from the cream label does not itself name prilocaine; it follows the prilocaine half-life sentence in that section"
          ]
        },
        "volume_of_distribution": {
          "value": "156",
          "unit": "L at steady state, for a 60 kg person as printed",
          "studied": "intravenous administration, as reported in the Oraqix label's pharmacokinetics section, for a 60 kg person",
          "source": "dmOraqix",
          "quote": "mean volume of distribution (for 60 kg person) at steady state for lidocaine and prilocaine were 90 L and 156 L",
          "also": [
            {
              "source": "dmEmla",
              "quote": "is 0.7 to 4.4 L/kg (mean 2.6, ±1.3 SD, n=13) for prilocaine."
            }
          ],
          "compare": {
            "n": 2.6,
            "unit": "L/kg",
            "converted": true,
            "comparable": "yes",
            "why": "156 L divided by the 60 kg the label prints; the cream label's own mean agrees"
          }
        },
        "protein_binding": {
          "value": "55",
          "unit": "percent bound to plasma proteins",
          "studied": "at 0.5 to 1.0 mg/mL; binding varies with concentration, label pharmacokinetics statement",
          "source": "priloLab",
          "quote": "At 0.5 to 1.0 mg/mL, it is 55% protein bound.",
          "also": [
            {
              "source": "dmEmla",
              "quote": "Prilocaine is 55% bound to plasma proteins."
            }
          ],
          "disagree": [
            {
              "source": "dmOraqix",
              "value": "40 percent bound",
              "quote": "with a protein binding of 70% and 40%, respectively."
            }
          ],
          "compare": {
            "n": 55,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes",
            "why": "binding varies with concentration, as the same label says"
          }
        },
        "pka": {
          "value": "7.89",
          "unit": "pKa",
          "studied": "Oraqix label description section",
          "source": "dmOraqix",
          "quote": "The pKa of prilocaine is 7.89."
        },
        "mac": {
          "value": "does not apply",
          "note": [
            "injected and topical local anaesthetic, no minimum alveolar concentration"
          ]
        },
        "blood_gas": {
          "value": "does not apply",
          "note": [
            "injected and topical local anaesthetic, no blood/gas partition coefficient"
          ]
        },
        "metabolism": {
          "value": "metabolised in both the liver and the kidney; amide hydrolysis yields ortho-toluidine, which makes methaemoglobin",
          "unit": "-",
          "studied": "adults, label pharmacokinetics statement",
          "source": "priloLab",
          "quote": "Prilocaine is metabolized in both the liver and the kidney and excreted via the kidney.",
          "also": [
            {
              "source": "priloLab",
              "quote": "Hydrolysis of prilocaine by amidases yields ortho-toluidine and Npropylalanine."
            }
          ],
          "note": [
            "the same label states \"O-toluidine has been found to produce methemoglobin, both in vitro and in vivo\"; it also states \"It is not metabolized by plasma esterases.\""
          ]
        },
        "elimination": {
          "value": "renal",
          "unit": "-",
          "studied": "adults, label pharmacokinetics statement",
          "source": "priloLab",
          "quote": "Prilocaine is metabolized in both the liver and the kidney and excreted via the kidney.",
          "also": [
            {
              "source": "dmOraqix",
              "quote": "Prilocaine is split at the amide linkage to o-toluidine, which is converted further to 4- and 6- hydroxytoluidine."
            }
          ]
        },
        "target": {
          "value": "the neuronal membrane: inhibits the ionic fluxes needed to start and conduct an impulse",
          "unit": "-",
          "studied": "label mechanism statement",
          "source": "priloLab",
          "quote": "stabilizes the neuronal membrane by inhibiting the ionic fluxes required for the initiation and conduction of impulses",
          "note": [
            "the label does not name the voltage-gated sodium channel"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "bradycardia and hypotension in systemic toxicity; changes in cardiac output and peripheral resistance",
          "unit": "-",
          "studied": "adults, label statement on excessive blood levels",
          "source": "priloLab",
          "quote": "Cardiovascular manifestations are usually depressant and are characterized by bradycardia, hypotension,",
          "also": [
            {
              "source": "priloLab",
              "quote": "Excessive blood levels may cause changes in cardiac output, total peripheral resistance, and mean arterial pressure."
            }
          ],
          "direction": "organ"
        },
        "lungs": {
          "value": "drowsiness merging into unconsciousness and respiratory arrest can be the first sign of toxicity",
          "unit": "-",
          "studied": "adults, label warning on systemic toxicity",
          "source": "priloLab",
          "quote": "the first manifestation of toxicity may be drowsiness merging into unconsciousness and respiratory arrest.",
          "direction": "organ"
        },
        "brain": {
          "value": "convulsive threshold reported at an arterial blood level of 20 in the rhesus monkey, in the units the label prints",
          "unit": "-",
          "studied": "rhesus monkey, arterial blood level at the threshold for convulsive activity, as reported on the label",
          "source": "priloLab",
          "quote": "In the rhesus monkey, arterial blood levels of 20 mg/mL have been shown to be the threshold for convulsive activity.",
          "also": [
            {
              "source": "priloLab",
              "quote": "CNS manifestations are excitatory and/or depressant and may be characterized by lightheadedness, nervousness,"
            }
          ],
          "direction": "organ",
          "note": [
            "the unit is printed as mg/mL on the label; it is quoted here as printed and not corrected"
          ]
        },
        "liver": {
          "value": "the label advises caution in hepatic disease, because amide local anaesthetics are metabolised by the liver",
          "unit": "-",
          "studied": "patients with hepatic disease, label precaution",
          "source": "priloLab",
          "quote": "prilocaine should be used with caution in patients with hepatic disease.",
          "direction": "drug"
        },
        "kidney": {
          "value": "renal as well as hepatic dysfunction may alter prilocaine kinetics, because the kidney also metabolises it",
          "unit": "-",
          "studied": "patients with hepatic or renal dysfunction, label precaution",
          "source": "priloLab",
          "quote": "Because prilocaine is metabolized in both the liver and kidneys, hepatic and renal dysfunction may alter prilocaine kinetics.",
          "direction": "drug"
        },
        "uterus": {
          "value": "crosses the placenta, presumably by passive diffusion; no adequate studies in pregnant women",
          "unit": "-",
          "studied": "obstetric use, label pregnancy section",
          "source": "priloLab",
          "quote": "Prilocaine crosses the blood-brain and placental barriers, presumably by passive diffusion.",
          "also": [
            {
              "source": "priloLab",
              "quote": "There are, however, no adequate and well-controlled studies in pregnant women."
            }
          ],
          "direction": "pregnancy",
          "note": [
            "the same label names infants under 6 months of age as more susceptible to methaemoglobinaemia, and says \"It is not known whether this drug is excreted in human milk.\""
          ]
        }
      }
    },
    {
      "id": "articaine",
      "name": "Articaine",
      "class": "Local anesthetic",
      "route": "Injection in the mouth",
      "plain": "Articaine is the numbing injection most dentists reach for. Enzymes in the blood take it apart soon after it is given, so it leaves the body quickly.",
      "fields": {
        "onset": {
          "value": "within 1 to 9 minutes",
          "unit": "from injection",
          "studied": "dental patients, submucosal infiltration and nerve block with Septocaine (articaine with epinephrine); the label does not split onset by block",
          "source": "labArt",
          "quote": "The onset of anesthesia has been shown to be within 1 to 9 minutes of injection of SEPTOCAINE.",
          "also": [
            {
              "source": "labArt",
              "quote": "articaine reaches peak blood concentration about 25 minutes after a single dose injection"
            }
          ]
        },
        "duration": {
          "value": "approximately 1 hour for infiltration; up to approximately 2 hours for nerve block",
          "unit": "from injection",
          "studied": "dental patients, Septocaine (articaine with epinephrine), complete anaesthesia, infiltration against nerve block",
          "source": "labArt",
          "quote": "Complete anesthesia lasts approximately 1 hour for infiltrations and up to approximately 2 hours for nerve block."
        },
        "half_life": {
          "value": "43.8 minutes with epinephrine 1:100,000 and 44.4 minutes with epinephrine 1:200,000",
          "unit": "elimination half-life",
          "studied": "adults, submucosal injection of 476 mg of articaine, label excretion section",
          "source": "labArt",
          "quote": "At the dose of 476 mg of articaine, the elimination half-life was 43.8 minutes and 44.4 minutes",
          "disagree": [
            {
              "source": "vree97",
              "value": "2.19 hours, elimination half-life after epidural injection",
              "quote": "elimination half life (t 1/2 beta; 2.19 +/- 0.98 h), which are all the same for both compounds.",
              "note": "five patients dosed epidurally; absorption from the epidural space goes on after dosing, and the same slope was found for the metabolite"
            }
          ],
          "compare": {
            "n": 0.73,
            "unit": "hours",
            "converted": true,
            "comparable": "yes",
            "why": "43.8 minutes converted to hours; the dental route is the usual adult one for this drug"
          },
          "also": [
            {
              "source": "labArt",
              "quote": "for articaine solution containing epinephrine 1:100,000 and 1:200,000, respectively."
            }
          ]
        },
        "clearance": {
          "value": "103",
          "unit": "L/h, total body clearance",
          "studied": "five patients, 600 mg articaine epidurally; converted on an assumed 70 kg adult",
          "source": "vree97",
          "quote": "The total body clearance of articaine (103 +/- 57 L h-1) is 10 times higher than that of the metabolite articainic acid",
          "compare": {
            "n": 24.5,
            "unit": "mL/kg/min",
            "converted": true,
            "comparable": "no",
            "why": "an apparent clearance derived after epidural injection rather than after an intravenous dose, and the weight used for the conversion is assumed, not measured"
          },
          "note": [
            "the Septocaine label prints no clearance figure"
          ]
        },
        "volume_of_distribution": {
          "value": "329",
          "unit": "L, V beta",
          "studied": "five patients, 600 mg articaine epidurally; converted on an assumed 70 kg adult",
          "source": "vree97",
          "quote": "(V beta) are 10 times higher for the parent drug than for the metabolite ((329 +/- 212 L compared with 38.4 +/- 7.5 L, respectively",
          "compare": {
            "n": 4.7,
            "unit": "L/kg",
            "converted": true,
            "comparable": "no",
            "why": "an apparent volume derived after epidural injection rather than after an intravenous dose, and the weight used for the conversion is assumed, not measured"
          },
          "note": [
            "the Septocaine label prints no volume of distribution"
          ]
        },
        "protein_binding": {
          "value": "approximately 60 to 80",
          "unit": "percent bound to human serum albumin and gamma-globulins at 37 degrees C in vitro",
          "studied": "human serum in vitro at 37 degrees C, label distribution section",
          "source": "labArt",
          "quote": "Approximately 60 to 80% of articaine HCl is bound to human serum albumin and y-globulins at 37°C in vitro.",
          "compare": {
            "n": 70,
            "unit": "percent bound",
            "converted": true,
            "comparable": "yes",
            "why": "midpoint of the range printed for articaine itself"
          }
        },
        "pka": {
          "value": "7.8",
          "unit": "pKa",
          "studied": "label description section, with the octanol/Soerensen buffer partition coefficient at pH 7.35",
          "source": "labArt",
          "quote": "Articaine HCl has a partition coefficient in n-octanol/Soerensen buffer (pH 7.35) of 17 and a pKa of 7.8."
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
          "value": "plasma carboxyesterase hydrolysis to the inactive articainic acid; the liver handles only a small share",
          "unit": "-",
          "studied": "adults, label metabolism section",
          "source": "labArt",
          "quote": "Articaine HCl is metabolized by plasma carboxyesterase to its primary metabolite, articainic acid, which is inactive.",
          "also": [
            {
              "source": "labArt",
              "quote": "the human liver microsome P450 isoenzyme system metabolizes approximately 5% to 10% of available articaine"
            }
          ]
        },
        "elimination": {
          "value": "renal: 53 to 57 percent of the dose in the first 24 hours, almost all of it as articainic acid",
          "unit": "-",
          "studied": "adults, label excretion section; and five patients given 600 mg epidurally",
          "source": "labArt",
          "quote": "Articaine is excreted primarily through urine with 53-57% of the administered dose eliminated in the first 24 hours",
          "also": [
            {
              "source": "vree97",
              "quote": "In total, 79.0 +/- 18.5% of the dose is recovered in the urine."
            }
          ]
        },
        "target": {
          "value": "the nerve membrane: blocks the generation and conduction of nerve impulses",
          "unit": "-",
          "studied": "label mechanism of action section",
          "source": "labArt",
          "quote": "Local anesthetics block the generation and conduction of nerve impulses",
          "note": [
            "the label states this for local anaesthetics as a group and does not name the voltage-gated sodium channel"
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "cardiac conduction and excitability depressed at toxic blood concentrations",
          "unit": "-",
          "studied": "adults, label warning on systemic toxicity",
          "source": "labArt",
          "quote": "toxic blood concentrations of SEPTOCAINE can depress cardiac conduction and excitability",
          "direction": "organ"
        },
        "lungs": {
          "value": "respiratory depression or respiratory arrest in systemic toxicity",
          "unit": "-",
          "studied": "adults, label warning on systemic toxicity",
          "source": "labArt",
          "quote": "Confusion, convulsions, respiratory depression or respiratory arrest",
          "direction": "organ"
        },
        "brain": {
          "value": "convulsions, followed by central nervous system or cardiorespiratory depression",
          "unit": "-",
          "studied": "adults, label warning on systemic toxicity",
          "source": "labArt",
          "quote": "may be associated with convulsions, followed by central nervous system or cardiorespiratory depression",
          "direction": "organ"
        },
        "liver": {
          "value": "the label advises caution in severe liver disease, though the liver handles only 5 to 10 percent of the drug",
          "unit": "-",
          "studied": "patients with severe liver disease, label dosage section",
          "source": "labArt",
          "quote": "Exercise caution when using SEPTOCAINE in patients with severe liver disease.",
          "also": [
            {
              "source": "labArt",
              "quote": "the human liver microsome P450 isoenzyme system metabolizes approximately 5% to 10% of available articaine"
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "not studied in renal impairment; the parent drug's renal clearance is a small fraction of its metabolite's",
          "unit": "-",
          "studied": "label dosage section; and five patients given 600 mg epidurally",
          "source": "labArt",
          "quote": "No studies have been performed in patients with renal or liver impairment.",
          "also": [
            {
              "source": "vree97",
              "quote": "The renal clearance of articaine is 22.5 +/- 13.9 mL min-1, whereas that of articainic acid is 119.6 +/- 30.1 mL min-1"
            }
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "no adequate and well-controlled studies in pregnant women; pregnancy category C on the 2018 label",
          "unit": "-",
          "studied": "obstetric use, label pregnancy section",
          "source": "labArt",
          "quote": "There are no adequate and well-controlled studies in pregnant women with SEPTOCAINE.",
          "also": [
            {
              "source": "labArt",
              "quote": "Teratogenic Effects - Pregnancy Category C."
            }
          ],
          "direction": "pregnancy",
          "note": [
            "the label states \"It is not known whether SEPTOCAINE is excreted in human milk.\" and prints no placental transfer figure 2018 in this line is the label's own revision year, not a figure from the text"
          ]
        }
      }
    },
    {
      "id": "benzocaine",
      "name": "Benzocaine",
      "class": "Local anesthetic",
      "route": "On the surface of the mouth and throat",
      "plain": "Benzocaine is the numbing gel or spray put on the gums, mouth or throat. It works within seconds on the surface and wears off quickly, but it can rarely change the blood pigment that carries oxygen, so it is kept away from young children.",
      "fields": {
        "onset": {
          "value": "rapid, approximately 30 seconds",
          "unit": "from application",
          "studied": "Cetacaine applied to mucous membrane; Cetacaine is benzocaine 14.0 percent with butamben 2.0 percent and tetracaine hydrochloride 2.0 percent, so the figure is the product's, not benzocaine's alone",
          "source": "dmCet",
          "quote": "The onset of Cetacaine-produced anesthesia is rapid (approximately 30 seconds)",
          "note": [
            "no benzocaine-only label carries a clinical pharmacology section; the over-the-counter benzocaine 20 percent labels print Drug Facts alone, with no onset figure"
          ]
        },
        "duration": {
          "value": "typically 30 to 60 minutes",
          "unit": "from application",
          "studied": "Cetacaine applied to mucous membrane; the figure is the three-drug product's, not benzocaine's alone",
          "source": "dmCet",
          "quote": "the duration of anesthesia is typically 30-60 minutes, when used as directed.",
          "also": [
            {
              "source": "dmCet",
              "quote": "Anesthesia is produced within one minute with an approximate duration of thirty minutes."
            }
          ]
        },
        "half_life": {
          "value": "not found",
          "note": [
            "the over-the-counter benzocaine labels have no clinical pharmacology section and the Cetacaine label prints no pharmacokinetic figures; a PubMed search for benzocaine pharmacokinetics in humans returned nothing to open"
          ]
        },
        "clearance": {
          "value": "not found",
          "note": [
            "same as half_life: no benzocaine label prints a clearance, and no primary paper was found"
          ]
        },
        "volume_of_distribution": {
          "value": "not found",
          "note": [
            "same as half_life: no benzocaine label prints a volume of distribution, and no primary paper was found"
          ]
        },
        "protein_binding": {
          "value": "not found",
          "note": [
            "no benzocaine label prints a protein binding figure; the labels simply omit the field"
          ]
        },
        "pka": {
          "value": "not found",
          "note": [
            "no benzocaine label prints a pKa; the Strichartz 1990 abstract prints only class ranges for ester-linked and amide-linked agents and no figure for benzocaine, so nothing was taken from it"
          ]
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
          "value": "hydrolysed mainly by plasma cholinesterases to inactive metabolites",
          "unit": "-",
          "studied": "Cetacaine label action section, written for the ester anaesthetics in the product rather than for benzocaine alone",
          "source": "dmCet",
          "quote": "ultimately be metabolized (primarily by plasma cholinesterases) to inert metabolites"
        },
        "elimination": {
          "value": "urinary excretion of the metabolites",
          "unit": "-",
          "studied": "Cetacaine label action section, written for the product rather than for benzocaine alone",
          "source": "dmCet",
          "quote": "which are excreted in the urine."
        },
        "target": {
          "value": "voltage-gated sodium channel; the uncharged molecule binds the closed channel, with a half-blocking concentration of 0.2 mM at -70 mV",
          "unit": "-",
          "studied": "batrachotoxin-modified sodium currents in GH3 cells under voltage clamp, at -70 mV and at +50 mV",
          "source": "wang94",
          "quote": "At -70 mV, the concentration of benzocaine that inhibits 50% of BTX-modified Na+ currents in GH3 cells (IC50) is 0.2 mM",
          "also": [
            {
              "source": "wang94",
              "quote": "neutral benzocaine binds preferentially with BTX-modified Na+ channels in a closed state"
            }
          ],
          "note": [
            "the labels say only that local anaesthetics block nerve conduction: \"These agents act by reversibly blocking nerve conduction.\""
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "rapid heart rate listed as a sign of methaemoglobinaemia",
          "unit": "-",
          "studied": "over-the-counter benzocaine 20 percent label, methemoglobinemia warning, signs to stop use for",
          "source": "dmBenz",
          "quote": "rapid heart rate",
          "direction": "organ",
          "note": [
            "the label gives this only as one of the listed signs of methaemoglobinaemia; it prints no cardiac pharmacology"
          ]
        },
        "lungs": {
          "value": "methaemoglobinaemia reduces the oxygen the blood carries; shortness of breath is a listed sign",
          "unit": "-",
          "studied": "over-the-counter benzocaine 20 percent label, methemoglobinemia warning",
          "source": "dmBenz",
          "quote": "that must be treated promptly because it reduces the amount of oxygen carried in blood.",
          "also": [
            {
              "source": "dmBenz",
              "quote": "shortness of breath"
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "headache, dizziness or lightheadedness listed as signs of methaemoglobinaemia",
          "unit": "-",
          "studied": "over-the-counter benzocaine 20 percent label, methemoglobinemia warning, signs to stop use for",
          "source": "dmBenz",
          "quote": "dizziness or lightheadedness",
          "also": [
            {
              "source": "dmBenz",
              "quote": "headache"
            }
          ],
          "direction": "organ",
          "note": [
            "the label prints no central nervous system pharmacology; these are listed signs of methaemoglobinaemia"
          ]
        },
        "liver": {
          "value": "not found",
          "note": [
            "no benzocaine label prints a statement on hepatic impairment; the field is simply omitted"
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "not found",
          "note": [
            "no benzocaine label prints a statement on renal impairment; the field is simply omitted"
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "advised against in early pregnancy, with fetal safety not established",
          "unit": "-",
          "studied": "Cetacaine label use in pregnancy section; the statement is the three-drug product's, not benzocaine's alone",
          "source": "dmCet",
          "quote": "Cetacaine should not be used during early pregnancy",
          "also": [
            {
              "source": "dmCet",
              "quote": "Safe use of Cetacaine has not been established with respect to possible adverse effects upon fetal development."
            }
          ],
          "direction": "pregnancy"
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
            "No onset found for this use in the UK and US injection labels."
          ]
        },
        "duration": {
          "value": "not found",
          "note": [
            "No duration found for this use in the UK and US injection labels."
          ]
        },
        "half_life": {
          "value": "About 190 minutes in plasma",
          "unit": "-",
          "studied": "UK injection label",
          "source": "dexUK",
          "quote": "The biological half-life of dexamethasone in plasma is about 190 minutes.",
          "disagree": [
            {
              "source": "dex2",
              "quote": "The mean serum elimination half-life of dexamethasone in adults is approximately 250 minutes (+ 80 minutes)."
            }
          ],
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
          "studied": "Intravenous, normalized to 70 kg",
          "source": "dexPK3",
          "quote": "± 2.8 (10.2–10.8) 4.6 ± 1.2 65.7 ± 17.3 (27.0–98) 12 ± 4 (5–21) 0.21 ± 0.03 Dexamethasone Oral 76 ± 10 (61–86) 8.4 ±",
          "also": [
            {
              "source": "dexPK3",
              "quote": "Drug Route F (%) C max (μg/L/1 mg-dose) t max (h) t 1/2 (h) Vd (L) * CL (L/h) * k e (h −1 )"
            },
            {
              "source": "dexPK3",
              "quote": "and total clearance (CL) parameters were normalized to 70 kg body weight; IV: intravenous; F: oral availability (% of the administered dose systemically available); C"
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
          "studied": "Intravenous, normalized to 70 kg",
          "source": "dexPK3",
          "quote": "± 2.8 (10.2–10.8) 4.6 ± 1.2 65.7 ± 17.3 (27.0–98) 12 ± 4 (5–21) 0.21 ± 0.03 Dexamethasone Oral 76 ± 10 (61–86) 8.4 ±",
          "also": [
            {
              "source": "dexPK3",
              "quote": "Drug Route F (%) C max (μg/L/1 mg-dose) t max (h) t 1/2 (h) Vd (L) * CL (L/h) * k e (h −1 )"
            },
            {
              "source": "dexPK3",
              "quote": "and total clearance (CL) parameters were normalized to 70 kg body weight; IV: intravenous; F: oral availability (% of the administered dose systemically available); C"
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
          "studied": "Plasma",
          "source": "dexUK",
          "quote": "Binding of dexamethasone to plasma proteins is less than for most other corticosteroids and is estimated to be about 77%.",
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
            "No pKa found for this use in the UK and US injection labels."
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
          "studied": "Human liver",
          "source": "dexPK3",
          "quote": "in vitro and in vivo, with CYP3A4 responsible for the formation of 6-hydroxylated products [ 15 ]."
        },
        "elimination": {
          "value": "Up to 65% in urine in 24 hours",
          "unit": "-",
          "studied": "UK injection label",
          "source": "dexUK",
          "quote": "Up to 65% of a dose is excreted in the urine in 24 hours, the rate of excretion being increased following concomitant administration of phenytoin."
        },
        "target": {
          "value": "Glucocorticoid receptor",
          "unit": "-",
          "studied": "Steroid action",
          "source": "dexPK",
          "quote": "It acts by specifically binding to glucocorticoid receptors (GR), subsequently inhibiting the production of proinflammatory cytokines and thereby exerting potent anti-inflammatory and immunosuppressive effects."
        }
      },
      "organs": {
        "heart": {
          "value": "Heart failure reported in susceptible patients",
          "unit": "-",
          "studied": "Corticosteroid treatment",
          "source": "dexUK",
          "quote": "Fluid and electrolyte disturbances: Sodium retention, fluid retention, congestive heart failure in susceptible patients, potassium loss, hypokalaemic alkalosis, hypertension, increased calcium excretion (see 'Special warnings",
          "direction": "organ"
        },
        "lungs": {
          "value": "Higher risk of blood clots in the lungs",
          "unit": "-",
          "studied": "Multiple myeloma treated with dexamethasone and lenalidomide or thalidomide",
          "source": "dexUK",
          "quote": "Multiple myeloma patients treated with lenalidomide or thalidomide in combination with dexamethasone have an increased risk of thromboembolic events including deep vein thrombosis and pulmonary",
          "also": [
            {
              "source": "dexUK",
              "quote": "events including deep vein thrombosis and pulmonary embolism."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "Headache and vertigo reported",
          "unit": "-",
          "studied": "Systemic steroid treatment",
          "source": "dexUK",
          "quote": "papilloedema (pseudotumour cerebri) usually after treatment, vertigo, headache, cerebral palsy in pre-term infants, epidural lipomatosis Psychiatric: A wide range of psychiatric reactions including affective disorders",
          "direction": "organ"
        },
        "liver": {
          "value": "Longer elimination half-life",
          "unit": "-",
          "studied": "Severe liver disease",
          "source": "dex2",
          "quote": "The elimination half-life is prolonged in severe liver disease.",
          "direction": "drug"
        },
        "kidney": {
          "value": "Little change in elimination",
          "unit": "-",
          "studied": "Kidney impairment",
          "source": "dex2",
          "quote": "Renal dysfunction does not substantially affect the elimination of dexamethasone.",
          "direction": "drug"
        },
        "uterus": {
          "value": "Readily crosses the placenta",
          "unit": "-",
          "studied": "Pregnancy",
          "source": "dexUK",
          "quote": "placenta varies between individual drugs, however, dexamethasone readily crosses the placenta.",
          "direction": "pregnancy"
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
            "No onset found for this use in the Cyklokapron label."
          ]
        },
        "duration": {
          "value": "Clot breakdown inhibited for up to 7 or 8 hours in serum and about 17 hours in tissues",
          "unit": "-",
          "studied": "Concentration that inhibits clot breakdown",
          "source": "rx2",
          "quote": "An antifibrinolytic concentration of tranexamic acid remains in different tissues for about 17 hours, and in the serum, up to 7 or 8 hours."
        },
        "half_life": {
          "value": "About 2 hours, terminal",
          "unit": "-",
          "studied": "Intravenous",
          "source": "rx2",
          "quote": "curve shows a triexponential decay with a half-life of about 2 hours for the terminal elimination phase.",
          "compare": {
            "n": 2,
            "unit": "hours",
            "converted": false,
            "comparable": "yes"
          }
        },
        "clearance": {
          "value": "110 to 116",
          "unit": "mL/min",
          "studied": "Plasma and kidney",
          "source": "rx2",
          "quote": "Overall renal clearance is equal to overall plasma clearance (110 to 116 mL/min), and more than 95% of the dose is excreted in the urine",
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "volume_of_distribution": {
          "value": "About 9 to 12 L",
          "unit": "-",
          "studied": "Initial distribution",
          "source": "rx2",
          "quote": "12.3 Pharmacokinetics Distribution The initial volume of distribution is about 9 to 12 liters.",
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "protein_binding": {
          "value": "About 3%",
          "unit": "-",
          "studied": "Therapeutic plasma levels",
          "source": "rx2",
          "quote": "The plasma protein binding of tranexamic acid is about 3% at therapeutic plasma levels and seems to be fully accounted for by its binding to",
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
            "No pKa found for this use in the Cyklokapron label."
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
          "value": "not found",
          "note": [
            "No metabolism found for this use in the Cyklokapron label."
          ]
        },
        "elimination": {
          "value": "Over 95% unchanged in urine",
          "unit": "-",
          "studied": "Intravenous",
          "source": "rx2",
          "quote": "(110 to 116 mL/min), and more than 95% of the dose is excreted in the urine as unchanged drug."
        },
        "target": {
          "value": "Plasminogen",
          "unit": "-",
          "studied": "Clot breakdown",
          "source": "rx2",
          "quote": "The antifibrinolytic effects of tranexamic acid are mediated by reversible interactions at multiple binding sites within plasminogen."
        }
      },
      "organs": {
        "heart": {
          "value": "Abnormal rhythm reported after injection into spinal fluid by mistake",
          "unit": "-",
          "studied": "Medication errors",
          "source": "rx2",
          "quote": "Serious, including fatal, adverse reactions including seizures and cardiac arrythmias have occurred when CYKLOKAPRON was inadvertently administered intrathecally via the neuraxial route.",
          "direction": "organ"
        },
        "lungs": {
          "value": "Blood clots in the lungs reported",
          "unit": "-",
          "studied": "Cyklokapron label",
          "source": "rx2",
          "quote": "Thromboembolic events (e.g., deep vein thrombosis, pulmonary embolism, cerebral thrombosis, acute renal cortical necrosis, and central retinal artery, vein obstruction and cases associated with concomitant",
          "direction": "organ"
        },
        "brain": {
          "value": "Can cause seizures",
          "unit": "-",
          "studied": "Cyklokapron label",
          "source": "rx2",
          "quote": "5.3 Seizures CYKLOKAPRON may cause seizures, including focal and generalized seizures.",
          "direction": "organ"
        },
        "liver": {
          "value": "not found",
          "note": [
            "No liver data found for this use in the Cyklokapron label."
          ],
          "direction": "organ"
        },
        "kidney": {
          "value": "Blood levels rise with kidney impairment",
          "unit": "-",
          "studied": "Patients with kidney impairment",
          "source": "rx2",
          "quote": "Specific Populations Patients with Renal Impairment The blood levels of tranexamic acid are increased in patients with renal insufficiency.",
          "direction": "drug"
        },
        "uterus": {
          "value": "Crosses the placenta",
          "unit": "-",
          "studied": "Pregnancy",
          "source": "rx2",
          "quote": "Data Human Data Tranexamic acid passes through the placenta.",
          "direction": "pregnancy"
        }
      },
      "plain": "More than 95% of the drug passes unchanged into urine.",
      "name": "Tranexamic acid",
      "class": "Other",
      "route": "Intravenous"
    },
    {
      "id": "oxytocin",
      "fields": {
        "onset": {
          "value": "Almost immediate by vein, 3 to 5 minutes into a muscle",
          "unit": "-",
          "studied": "Uterine response",
          "source": "rx3",
          "quote": "Following intravenous administration of oxytocin, uterine response occurs almost immediately and subsides within 1 hour.",
          "also": [
            {
              "source": "rx3",
              "quote": "Following intramuscular injection of the drug, uterine response occurs within 3 to 5 minutes and persists for 2 to 3 hours."
            }
          ]
        },
        "duration": {
          "value": "Within an hour the response subsides after intravenous use. It lasts 2 to 3 hours after intramuscular use",
          "unit": "-",
          "studied": "Uterine response",
          "source": "rx3",
          "quote": "Following intravenous administration of oxytocin, uterine response occurs almost immediately and subsides within 1 hour.",
          "also": [
            {
              "source": "rx3",
              "quote": "Following intramuscular injection of the drug, uterine response occurs within 3 to 5 minutes and persists for 2 to 3 hours."
            }
          ]
        },
        "half_life": {
          "value": "About 1 to 6 minutes, shorter in late pregnancy and lactation",
          "unit": "-",
          "studied": "Plasma",
          "source": "rx3",
          "quote": "Oxytocin has a plasma half-life of about 1 to 6 minutes which is decreased in late pregnancy and during lactation.",
          "disagree": [
            {
              "source": "oxUK",
              "quote": "Elimination Plasma half-life of oxytocin ranges from 3 to 20 min."
            }
          ],
          "compare": {
            "comparable": "no",
            "why": "No single value reported"
          }
        },
        "clearance": {
          "value": "20",
          "unit": "mL/kg/min",
          "studied": "Metabolic clearance in pregnancy",
          "source": "oxUK",
          "quote": "The metabolic clearance rate amounts to 20 mL/kg/ min in the pregnant woman.",
          "compare": {
            "n": 20,
            "unit": "mL/kg/min",
            "converted": false,
            "comparable": "yes"
          }
        },
        "volume_of_distribution": {
          "value": "0.17",
          "unit": "L/kg",
          "studied": "Steady state in six healthy men after intravenous injection",
          "source": "oxUK",
          "quote": "Distribution The steady-state volume of distribution determined in 6 healthy men after i.v. injection is 12.2 L or 0.17 L/kg.",
          "compare": {
            "n": 0.17,
            "unit": "L/kg",
            "converted": false,
            "comparable": "yes"
          }
        },
        "protein_binding": {
          "value": "Negligible",
          "unit": "-",
          "studied": "Plasma",
          "source": "oxUK",
          "quote": "Plasma protein binding is negligible for oxytocin.",
          "compare": {
            "comparable": "no",
            "why": "No single value reported"
          }
        },
        "pka": {
          "value": "not found",
          "note": [
            "No pKa found for this use in the Pitocin label."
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
          "value": "Oxytocinase in plasma breaks it down",
          "unit": "-",
          "studied": "Pregnancy",
          "source": "oxUK",
          "quote": "Biotransformation/Metabolism Oxytocinase is a glycoprotein aminopeptidase that is produced during pregnancy and appears in the plasma.",
          "also": [
            {
              "source": "oxUK",
              "quote": "It is capable of degrading oxytocin."
            }
          ]
        },
        "elimination": {
          "value": "Mainly by the kidneys and liver",
          "unit": "-",
          "studied": "Plasma",
          "source": "rx3",
          "quote": "Its rapid removal from plasma is accomplished largely by the kidney and the liver."
        },
        "target": {
          "value": "Oxytocin receptors in the uterus",
          "unit": "-",
          "studied": "Uterine muscle",
          "source": "rx3",
          "quote": "Oxytocin has specific receptors in the myometrium and the receptor concentration increases greatly during pregnancy, reaching a maximum in early labor at term."
        }
      },
      "organs": {
        "heart": {
          "value": "Abnormal rhythm reported",
          "unit": "-",
          "studied": "Mothers",
          "source": "rx3",
          "quote": "ventricular contractions Postpartum hemorrhage Pelvic hematoma Cardiac arrhythmia Subarachnoid hemorrhage Fatal afibrinogenemia Hypertensive episodes Nausea Rupture of the uterus Vomiting Excessive dosage or hypersensitivity to",
          "direction": "organ"
        },
        "lungs": {
          "value": "Fluid in the lungs reported",
          "unit": "-",
          "studied": "UK infusion label",
          "source": "oxUK",
          "quote": "and mediastinal disorders Not known: acute pulmonary oedema General disorders and administration site conditions Not known: Flushing Blood and lymphatic system disorders Not known: disseminated",
          "direction": "organ"
        },
        "brain": {
          "value": "Seizures and coma reported with water intoxication",
          "unit": "-",
          "studied": "Prolonged infusion",
          "source": "rx3",
          "quote": "Severe water intoxication with convulsions and coma has occurred, associated with a slow oxytocin infusion over a 24-hour period.",
          "direction": "organ"
        },
        "liver": {
          "value": "Little change in clearance expected, no direct studies",
          "unit": "-",
          "studied": "Liver impairment",
          "source": "oxUK",
          "quote": "Hepatic impairment No studies have been performed in hepatically impaired patients.",
          "also": [
            {
              "source": "oxUK",
              "quote": "Therefore, biotransformation of oxytocin in impaired hepatic function may not result in substantial changes in metabolic clearance of oxytocin."
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "Possible accumulation and longer action, no direct studies",
          "unit": "-",
          "studied": "Kidney impairment",
          "source": "oxUK",
          "quote": "Renal impairment No studies have been performed in renally impaired patients.",
          "also": [
            {
              "source": "oxUK",
              "quote": "because of anti-diuretic properties, the possible accumulation of oxytocin can result in prolonged action."
            }
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "Receptor concentration peaks early in labor at term",
          "unit": "-",
          "studied": "Pregnancy",
          "source": "rx3",
          "quote": "Oxytocin has specific receptors in the myometrium and the receptor concentration increases greatly during pregnancy, reaching a maximum in early labor at term.",
          "direction": "pregnancy"
        }
      },
      "plain": "The uterus responds faster to an intravenous injection than to an intramuscular one.",
      "name": "Oxytocin",
      "class": "Other",
      "route": "Intravenous infusion or intramuscular injection"
    },
    {
      "id": "esmolol",
      "fields": {
        "onset": {
          "value": "Rapid",
          "unit": "-",
          "studied": "Intravenous",
          "source": "rx4",
          "quote": "-selective (cardioselective) adrenergic receptor blocking agent with rapid onset, a very short duration of action, and no significant intrinsic sympathomimetic or membrane stabilizing activity at"
        },
        "duration": {
          "value": "Substantial recovery 10 to 20 minutes after infusion stops",
          "unit": "-",
          "studied": "Beta blockade",
          "source": "rx4",
          "quote": "After termination of infusion, substantial recovery from beta blockade is observed in 10‑20 minutes."
        },
        "half_life": {
          "value": "About 9 minutes",
          "unit": "-",
          "studied": "After intravenous infusion",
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
          "studied": "Total body clearance, approximate",
          "source": "rx4",
          "quote": "Total body clearance in man was found to be about 20 L/kg/hr, which is greater than cardiac output; thus the metabolism of esmolol is not",
          "disagree": [
            {
              "source": "esmUK",
              "quote": "The total clearance is 285 ml/kg/minute; this is independent of the circulation of the liver or any other organ."
            }
          ],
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
          "studied": "UK injection label",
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
          "studied": "Human plasma",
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
            "No pKa found for this use in the Brevibloc label."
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
          "studied": "Human blood",
          "source": "rx4",
          "quote": "of the ester linkage, chiefly by the esterases in the cytosol of red blood cells and not by plasma cholinesterases or red cell membrane acetylcholinesterase."
        },
        "elimination": {
          "value": "Less than 2% unchanged in urine",
          "unit": "-",
          "studied": "Brevibloc label",
          "source": "rx4",
          "quote": "Consistent with the high rate of blood-based metabolism of esmolol, less than 2% of the drug is excreted unchanged in the urine."
        },
        "target": {
          "value": "Mainly beta 1 receptors",
          "unit": "-",
          "studied": "Heart muscle",
          "source": "rx4",
          "quote": "BREVIBLOC injection inhibits the beta 1 receptors located chiefly in cardiac muscle, but this preferential effect is not absolute and at higher doses it begins"
        }
      },
      "organs": {
        "heart": {
          "value": "Slows the heart at rest and during exercise",
          "unit": "-",
          "studied": "Healthy volunteers",
          "source": "rx4",
          "quote": "beta blocking activity of BREVIBLOC injection, showing reduction in heart rate at rest and during exercise, and attenuation of isoproterenol-induced increases in heart rate.",
          "direction": "organ"
        },
        "lungs": {
          "value": "No significant increase in airway resistance versus placebo",
          "unit": "-",
          "studied": "Ten patients with mild asthma",
          "source": "rx4",
          "quote": "The relative cardioselectivity of BREVIBLOC injection was demonstrated in 10 mildly asthmatic patients.",
          "also": [
            {
              "source": "rx4",
              "quote": "Infusions of BREVIBLOC injection 100, 200 and 300 mcg/kg/min produced no significant increases in specific airway resistance compared to placebo."
            }
          ],
          "direction": "organ"
        },
        "brain": {
          "value": "Dizziness with low blood pressure",
          "unit": "-",
          "studied": "Patients with low blood pressure",
          "source": "rx4",
          "quote": "The hypotension was symptomatic (mainly hyperhidrosis or dizziness) in about 12% of patients, and therapy was discontinued in about 11% of patients, about half of",
          "direction": "organ"
        },
        "liver": {
          "value": "Red blood cells break down esmolol even with liver impairment",
          "unit": "-",
          "studied": "Hepatic impairment section",
          "source": "rx4",
          "quote": "BREVIBLOC injection is metabolized by red-blood cell esterases [see Clinical Pharmacology (12) ].",
          "direction": "drug"
        },
        "kidney": {
          "value": "Similar plasma levels with and without kidney failure",
          "unit": "-",
          "studied": "Dialysis patients and controls after four hours",
          "source": "rx4",
          "quote": "of esmolol are similar in subjects with normal renal function and in patients with ESRD on dialysis.",
          "direction": "drug"
        },
        "uterus": {
          "value": "Slow fetal heart rate reported",
          "unit": "-",
          "studied": "Late pregnancy or delivery",
          "source": "rx4",
          "quote": "delivery has been reported to cause fetal bradycardia, which continued after termination of drug infusion.",
          "direction": "pregnancy"
        }
      },
      "plain": "Red blood cells break down esmolol. Very little leaves the body unchanged in urine.",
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
          "studied": "Blood pressure during constant infusion",
          "source": "rx5",
          "quote": "With constant infusion, blood pressure begins to fall within minutes."
        },
        "duration": {
          "value": "Half the effect wears off in about 30 minutes",
          "unit": "-",
          "studied": "After stopping the infusion",
          "source": "rx5",
          "quote": "Drug Discontinuation and Transition to an Oral Antihypertensive Agent Discontinuation of infusion is followed by a 50% offset of action in about 30 minutes."
        },
        "half_life": {
          "value": "14.4 hours, terminal",
          "unit": "-",
          "studied": "Detectable only after prolonged infusions",
          "source": "rx5",
          "quote": "and a slow terminal phase (γ-half-life of 14.4 hours) that can only be detected after long-term infusions.",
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
          "studied": "Plasma",
          "source": "rx5",
          "quote": "Total plasma clearance (Cl) is 0.4 L/hr•kg, and the apparent volume of distribution (V d ) using a non-compartment model is 8.3 L/kg.",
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
          "studied": "Apparent volume",
          "source": "rx5",
          "quote": "Total plasma clearance (Cl) is 0.4 L/hr•kg, and the apparent volume of distribution (V d ) using a non-compartment model is 8.3 L/kg.",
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
          "studied": "Human plasma",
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
            "No pKa found for this use in the Cardene IV label."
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
          "studied": "Intravenous",
          "source": "rx5",
          "quote": "Metabolism and Excretion CARDENE I.V. has been shown to be rapidly and extensively metabolized by the hepatic cytochrome P450 enzymes, CYP2C8, 2D6, and 3A4."
        },
        "elimination": {
          "value": "49% of radioactivity in urine and 43% in feces within 96 hours",
          "unit": "-",
          "studied": "Labeled intravenous drug with oral nicardipine",
          "source": "rx5",
          "quote": "30 mg dose given every 8 hours, 49% of the radioactivity was recovered in the urine and 43% in the feces within 96 hours."
        },
        "target": {
          "value": "Calcium channels in muscle",
          "unit": "-",
          "studied": "Heart and blood vessels",
          "source": "rx5",
          "quote": "12 CLINICAL PHARMACOLOGY 12.1 Mechanism of Action Nicardipine inhibits the transmembrane influx of calcium ions into cardiac muscle and smooth muscle without changing serum calcium",
          "also": [
            {
              "source": "rx5",
              "quote": "The contractile processes of cardiac muscle and vascular smooth muscle are dependent upon the movement of extracellular calcium ions into these cells through specific ion"
            }
          ]
        }
      },
      "organs": {
        "heart": {
          "value": "Heart rate rose by 5 beats a minute on average",
          "unit": "-",
          "studied": "Postoperative hypertension trial",
          "source": "nicPost",
          "quote": "A reflex mean increase in heart rate of 5 bpm was seen in patients treated with IV nicardipine.",
          "direction": "organ"
        },
        "lungs": {
          "value": "Fluid in the lungs reported",
          "unit": "-",
          "studied": "Treatment during preterm labor",
          "source": "rx5",
          "quote": "Adverse events in women treated with intravenous nicardipine during pre-term labor include pulmonary edema, dyspnea, hypoxia, hypotension, tachycardia, headache, and phlebitis at site of injection.",
          "direction": "organ"
        },
        "brain": {
          "value": "Headache in 15%",
          "unit": "-",
          "studied": "Cardene IV label",
          "source": "rx5",
          "quote": "( 5.5 ) ADVERSE REACTIONS Most common adverse reactions: are headache (15%), hypotension (6%), tachycardia (4%) and nausea/vomiting (5%).",
          "direction": "organ"
        },
        "liver": {
          "value": "Longer half-life in severe liver disease",
          "unit": "-",
          "studied": "Oral nicardipine",
          "source": "rx5",
          "quote": "In a clinical study with oral nicardipine in patients with severe liver disease, plasma concentrations were elevated and the half-life was prolonged [see Warnings and",
          "direction": "drug"
        },
        "kidney": {
          "value": "Lower systemic clearance",
          "unit": "-",
          "studied": "Moderate kidney impairment",
          "source": "rx5",
          "quote": "Renal Function When CARDENE I.V. was given to mild to moderate hypertensive patients with moderate degrees of renal impairment, significant reduction in glomerular filtration rate",
          "also": [
            {
              "source": "rx5",
              "quote": "A significantly lower systemic clearance and higher area under the curve (AUC) were observed."
            }
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "Crosses the placenta",
          "unit": "-",
          "studied": "Pregnancy",
          "source": "rx5",
          "quote": "Fetal/Neonatal Adverse Reactions Nicardipine crosses the placenta.",
          "direction": "pregnancy"
        }
      },
      "plain": "The slow final phase of elimination was measurable only after long infusions.",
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
          "studied": "Pain relief after injection",
          "source": "rx6",
          "quote": "The analgesic effect begins in ~30 minutes with maximum effect in 1 to 2 hours after dosing intravenous or intramuscular."
        },
        "duration": {
          "value": "Usually 4 to 6 hours",
          "unit": "-",
          "studied": "Pain relief",
          "source": "rx6",
          "quote": "Duration of analgesic effect is usually 4 to 6 hours."
        },
        "half_life": {
          "value": "5 to 6 hours",
          "unit": "-",
          "studied": "Mixture of both mirror forms",
          "source": "rx6",
          "quote": "In other studies, the half-life for the racemate has been reported to lie within the range of 5 to 6 hours.",
          "compare": {
            "comparable": "no",
            "why": "No single value reported"
          }
        },
        "clearance": {
          "value": "0.023",
          "unit": "L/h/kg",
          "studied": "54 healthy subjects, intramuscular mean",
          "source": "rx6",
          "quote": "= 32, range = 20 to 60 0.023 (0.010 to 0.046) 0.025 (0.013 to 0.050) 5.3 (3.5 to 9.2) 5.3 (2.4 to 9) Healthy Elderly",
          "also": [
            {
              "source": "rx6",
              "quote": "oral doses of ketorolac tromethamine 3 Liters/hour/kilogram Total Clearance [in L/h/kg] 3 Terminal Half-life [in hours] Type of Subjects Intramuscular Mean (range) Oral Mean (range)"
            },
            {
              "source": "rx6",
              "quote": "(range) Intramuscular Mean (range) Oral Mean (range) Normal Subjects Intramuscular (n = 54) mean age = 32, range = 18 to 60 Oral (n ="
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
          "studied": "Approximate mean after a single dose",
          "source": "rx6",
          "quote": "Distribution The mean apparent volume (V β ) of ketorolac tromethamine following complete distribution was approximately 13 liters.",
          "also": [
            {
              "source": "rx6",
              "quote": "This parameter was determined from single-dose data."
            }
          ],
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "protein_binding": {
          "value": "99.2%",
          "unit": "-",
          "studied": "Mean in human plasma",
          "source": "rx6",
          "quote": "Drug Interactions Ketorolac is highly bound to human plasma protein (mean 99.2%).",
          "compare": {
            "n": 99.2,
            "unit": "percent bound",
            "converted": false,
            "comparable": "yes"
          }
        },
        "pka": {
          "value": "3.5",
          "unit": "-",
          "studied": "Ketorolac tromethamine",
          "source": "rx6",
          "quote": "Ketorolac tromethamine has a pKa of 3.5 and an n-octanol/water partition coefficient of 0.26."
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
          "value": "Mainly in the liver, by hydroxylation and conjugation",
          "unit": "-",
          "studied": "Injection label",
          "source": "rx6",
          "quote": "Metabolism Ketorolac tromethamine is largely metabolized in the liver.",
          "also": [
            {
              "source": "rx6",
              "quote": "The metabolic products are hydroxylated and conjugated forms of the parent drug."
            }
          ]
        },
        "elimination": {
          "value": "About 92% in urine",
          "unit": "-",
          "studied": "Parent drug and metabolites",
          "source": "rx6",
          "quote": "About 92% of a given dose is found in the urine, approximately 40% as metabolites and 60% as unchanged ketorolac."
        },
        "target": {
          "value": "Possible inhibition of prostaglandin synthesis",
          "unit": "-",
          "studied": "Pain relief",
          "source": "rx6",
          "quote": "The mechanism of action of ketorolac, like that of other NSAIDs, is not completely understood but may be related to prostaglandin synthetase inhibition."
        }
      },
      "organs": {
        "heart": {
          "value": "More hospital admissions for heart failure than with placebo",
          "unit": "-",
          "studied": "Class finding for nonsteroidal anti-inflammatory drugs",
          "source": "rx6",
          "quote": "an approximately two-fold increase in hospitalizations for heart failure in COX-2 selective-treated patients and nonselective NSAID-treated patients compared to placebo-treated patients.",
          "direction": "organ"
        },
        "lungs": {
          "value": "Airway spasm reported in allergic reactions",
          "unit": "-",
          "studied": "Hypersensitivity",
          "source": "rx6",
          "quote": "HYPERSENSITIVITY Hypersensitivity reactions, ranging from bronchospasm to anaphylactic shock, have occurred and appropriate counteractive measures must be available when administering the first dose of ketorolac",
          "direction": "organ"
        },
        "brain": {
          "value": "No sedative action",
          "unit": "-",
          "studied": "Injection label",
          "source": "rx6",
          "quote": "Ketorolac tromethamine possesses no sedative or anxiolytic properties.",
          "direction": "organ"
        },
        "liver": {
          "value": "No significant difference in half-life from healthy volunteers",
          "unit": "-",
          "studied": "Seven patients with liver disease",
          "source": "rx6",
          "quote": "Hepatic Insufficiency There was no significant difference in estimates of half-life, AUC ∞ and C max , in 7 patients with liver disease compared to",
          "also": [
            {
              "source": "rx6",
              "quote": "patients with liver disease compared to healthy volunteers (see PRECAUTIONS – Hepatic Effects and Table 2 )."
            }
          ],
          "direction": "drug"
        },
        "kidney": {
          "value": "Half-life of 6 to 19 hours",
          "unit": "-",
          "studied": "Single dose with kidney impairment",
          "source": "rx6",
          "quote": "Renal Insufficiency Based on single-dose data only, the mean half-life of ketorolac tromethamine in renally impaired patients is between 6 and 19 hours and is",
          "direction": "drug"
        },
        "uterus": {
          "value": "May inhibit uterine muscle",
          "unit": "-",
          "studied": "Labor and delivery",
          "source": "rx6",
          "quote": "it may adversely affect fetal circulation and inhibit uterine musculature, thus increasing the risk of uterine hemorrhage.",
          "direction": "pregnancy"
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
          "value": "Immediate for seizure control",
          "unit": "-",
          "studied": "Intravenous anticonvulsant effect",
          "source": "rx8",
          "quote": "12.2 Pharmacodynamics With intravenous administration of magnesium sulfate the onset of anticonvulsant action is immediate and lasts about 30 minutes."
        },
        "duration": {
          "value": "About 30 minutes for seizure control",
          "unit": "-",
          "studied": "Intravenous anticonvulsant effect",
          "source": "rx8",
          "quote": "12.2 Pharmacodynamics With intravenous administration of magnesium sulfate the onset of anticonvulsant action is immediate and lasts about 30 minutes."
        },
        "half_life": {
          "value": "About 4 to 5 hours",
          "unit": "-",
          "studied": "Women with preeclampsia",
          "source": "rx8",
          "quote": "Elimination The average half-life and systemic clearance of magnesium sulfate in preeclamptic women is approximately 4 to 5 hours and 4 to 5 liters per",
          "compare": {
            "comparable": "no",
            "why": "No single value reported"
          }
        },
        "clearance": {
          "value": "4 to 5",
          "unit": "L/h",
          "studied": "Women with preeclampsia, US label",
          "source": "rx8",
          "quote": "to 5 hours and 4 to 5 liters per hour, respectively.",
          "disagree": [
            {
              "source": "mgPK",
              "quote": "The model estimate of the population CL was 1.38 L/h; for V, it was 13.3 L; and the baseline magnesium concentration was 0.77 mmol/L (1.87"
            },
            {
              "source": "mgPK",
              "quote": "RESULTS: The study population consisted of 109 patients."
            }
          ],
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "volume_of_distribution": {
          "value": "13.3",
          "unit": "L",
          "studied": "Model of 109 patients with preeclampsia",
          "source": "mgPK",
          "quote": "The model estimate of the population CL was 1.38 L/h; for V, it was 13.3 L; and the baseline magnesium concentration was 0.77 mmol/L (1.87",
          "also": [
            {
              "source": "mgPK",
              "quote": "population PK parameters of MgSO4 [clearance (CL), volume of distribution (V), half-life] and to develop a PK model with baseline patient demographic, clinical, and laboratory"
            },
            {
              "source": "mgPK",
              "quote": "RESULTS: The study population consisted of 109 patients."
            }
          ],
          "compare": {
            "comparable": "no",
            "why": "Reported for the whole body, without a weight basis"
          }
        },
        "protein_binding": {
          "value": "30% to albumin",
          "unit": "-",
          "studied": "Magnesium",
          "source": "rx8",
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
            "No pKa found for this use in the US magnesium sulfate in dextrose label."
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
          "value": "not found",
          "note": [
            "No metabolism found for this use in the US magnesium sulfate in dextrose label."
          ]
        },
        "elimination": {
          "value": "Kidneys only",
          "unit": "-",
          "studied": "Magnesium",
          "source": "rx8",
          "quote": "Excretion: Magnesium is excreted solely by the kidney at a rate proportional to the serum concentration and glomerular filtration."
        },
        "target": {
          "value": "Release of acetylcholine at the muscle end plate",
          "unit": "-",
          "studied": "Motor nerves",
          "source": "rx8",
          "quote": "neuromuscular transmission and decreasing the amount of acetylcholine liberated at the end plate by the motor nerve impulse."
        }
      },
      "organs": {
        "heart": {
          "value": "Slow heart rate reported",
          "unit": "-",
          "studied": "US label",
          "source": "rx8",
          "quote": "Cardiovascular: hypotension, circulatory collapse, cardiac depression including bradycardia Central Nervous System: central nervous system depression leading to respiratory paralysis, visual disturbances, flushing, sweating, hypothermia Metabolic:",
          "direction": "organ"
        },
        "lungs": {
          "value": "Breathing can slow with toxicity",
          "unit": "-",
          "studied": "Magnesium toxicity",
          "source": "rx8",
          "quote": "at risk for magnesium toxicity including respiratory depression, acute renal failure and rarely, pulmonary edema.",
          "direction": "organ"
        },
        "brain": {
          "value": "Depresses the central nervous system",
          "unit": "-",
          "studied": "US label",
          "source": "rx8",
          "quote": "Magnesium has a depressant effect on the central nervous system [see Drug Interactions (7)] .",
          "direction": "organ"
        },
        "liver": {
          "value": "not found",
          "note": [
            "No liver data found for this use in the US magnesium sulfate in dextrose label."
          ],
          "direction": "organ"
        },
        "kidney": {
          "value": "Greater risk of toxic effects",
          "unit": "-",
          "studied": "Severe kidney impairment",
          "source": "rx8",
          "quote": "magnesium is excreted by the body solely by the kidneys [see Use in Specific Populations (8.6)] .",
          "also": [
            {
              "source": "rx8",
              "quote": "USE IN SPECIFIC POPULATIONS Patients with severe renal impairment and/or a urine output less than 100 mL every 4 hours are at greater risk for"
            }
          ],
          "direction": "drug"
        },
        "uterus": {
          "value": "Eclampsia in 0.8% versus 1.9% on placebo",
          "unit": "-",
          "studied": "Magpie trial",
          "source": "magpieTrial",
          "quote": "CI 40-71) than those allocated placebo (40, 0.8%, vs 96, 1.9%; 11 fewer women with eclampsia per 1000 women).",
          "direction": "pregnancy"
        }
      },
      "plain": "The half-life and clearance come from women with preeclampsia.",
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
    "labDan2",
    "labVec",
    "labIso2",
    "dmN2O",
    "hornbein82",
    "yasuda91",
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
    "labSuz2",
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
    "labZof10",
    "pritchard92",
    "labIntra",
    "dix11",
    "soliman24",
    "dejgaard89",
    "labNor",
    "labPhe",
    "labVas",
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
    "dmOxy",
    "labMiv",
    "labNbx",
    "dmTtc",
    "labTtcOph",
    "labNes",
    "labClo",
    "labMep2",
    "dmMepDent",
    "burm97",
    "priloLab",
    "dmEmla",
    "dmOraqix",
    "labArt",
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
    "rx2",
    "rx3",
    "rx4",
    "rx5",
    "nicPost",
    "rx6",
    "rx8",
    "mgPK",
    "magpieTrial",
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
    "oliOrgan"
  ]
};

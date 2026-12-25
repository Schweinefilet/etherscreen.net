// The drug database. One object per drug. Order here is only a default; pages sort by year.
//
//   id       used in the address, #drug-id. Do not change it once a page is live.
//   cls      a key of CLASSES
//   year     the year shown, and yearIs says what that year means
//   status   a key of STATUS
//   one      the one-liner under the name
//   body     the entry. Link with [[drug-ether|ether]], [[person-snow|John Snow]], [[kit-screen|screen]] or [[slang|text]]
//   sources  keys from data/sources.js, best first
//   disagree optional, for when the sources contradict each other
//
// House rules: history and reference only. Amounts only in dose. Every claim needs a source.
const CLASSES = {
  vol: ['Inhaled agent', '#cfe3ea'],
  ind: ['Induction agent', '#ffe600'],
  rel: ['Muscle relaxant', '#ff5a4d'],
  rev: ['Relaxant reversal', 'repeating-linear-gradient(135deg,#ff5a4d 0 9px,#fff 9px 18px)'],
  opi: ['Opioid', '#7fc4ea'],
  oan: ['Opioid antagonist', 'repeating-linear-gradient(135deg,#7fc4ea 0 9px,#fff 9px 18px)'],
  ben: ['Benzodiazepine', '#ff9a3c'],
  loc: ['Local anesthetic', '#c3c7c9'],
  oth: ['Something else', '#f4f4ef'],
  old: ['Before the labels', '#e4d3b2']
};
const STATUS = {
  unknown: ['Not confirmed', '#808080', 's-unknown'],
  use: ['In use', '#2f8f6b', 's-use'],
  lim: ['Restricted or regional', '#e2a400', 's-lim'],
  gone: ['Gone', '#b3261e', 's-gone']
};
const DRUGS = [
{
  id: "tsusensan", name: "Mafutsusan", cls: "old", year: 1804, yearIs: "breast surgery", who: "Hanaoka Seishu", status: "gone",
  one: "[[person-hanaoka|Hanaoka Seishu]] used this oral anesthetic to remove a breast tumor in Japan in 1804.",
  body: "Hanaoka wanted to remove the tumor and spare the breast. His patient was Kan Aiya. [[person-long|Crawford Long]] tried [[drug-ether|ether]] 38 years later.\n\nHanaoka called the drug Mafutsusan in his case report. Many of his students used the same name in their manuscripts. The name Tsusensan appears on his epitaph.\n\nThe drug took effect slowly. Doctors had trouble controlling the depth of anesthesia.",
  works: "One of its herbs, a datura, holds scopolamine and atropine, which sedate and blot out memory.",
  disagree: "Hektoen International credits Hanaoka with the name Tsusensan. Matsuki found no instance of it in documents from the Edo period.",
  spec: { family: "Herbal general anesthetic", firstPatient: "Kan Aiya, 1804", origin: "Japan", route: "Oral", replacedBy: "[[drug-ether|Ether]]", left: "Slow onset and poor control of the depth of anesthesia", aka: "Tsusensan", form: "A mixture of six herbs, so no single structure stands for it." },
  sources: ["jsaHistory", "rscWilkinson", "matsuki1804", "izuo1804", "siLong", "matsukiName", "hektHanaoka"]
},
{
  id: "morphine", name: "Morphine", cls: "opi", year: 1805, yearIs: "letter on the discovery", who: "Friedrich Sertürner", status: "use",
  one: "Friedrich Sertürner, a German apprentice pharmacist, isolated morphine from opium.",
  body: "He reported the discovery in letters to a pharmacy journal in 1805 and 1806. The early name, morphium, came from Morpheus, the Greek god of dreams. In 1817 the French chemist Gay-Lussac proposed the name morphine.\n\nThe hypodermic needle and syringe brought morphine into wide use nearly 50 years after its isolation. It became the standard for comparing new opioids for pain after surgery. In 1997 a team from Ferrara reported a trial of morphine and [[drug-fentanyl|fentanyl]] for cesarean sections. The patients had spinal anesthesia with [[drug-bupivacaine|bupivacaine]]. The two opioids gave similar pain relief during surgery, but morphine gave better relief afterward.",
  works: "Morphine acts mainly on the mu opioid receptor, in the brain and the spinal cord. [[drug-naloxone|Naloxone]] takes its place on the receptor and undoes it.",
  dose: "For pain in an adult, 0.1 to 0.2 mg/kg by vein every four hours as needed.",
  disagree: "The Australian Society of Anaesthetists dates the isolation to 1804. Hamilton and Baskett give 1805.",
  spec: { family: "Opioid, an alkaloid from opium", made: "Isolated in 1804 or 1805", origin: "Opium", who: "Listed in 2025", route: "Oral, intravenous, epidural, spinal and nasal", aka: "Morphium", firstPatient: "Sertürner tried it on himself and three young volunteers", approvals: "United States, 1941", maker: "Hospira (injection)", formula: "C17H19NO3", form: "Given as the sulfate salt. The base is drawn." },
  sources: ["asa", "morphineLetters", "morphinePast", "sibilla1997", "labMor", "labNal", "who25", "pc5288826"]
},
{
  id: "ether", name: "Diethyl ether", cls: "vol", year: 1842, yearIs: "Long’s operation on Venable", who: "Crawford Long", status: "lim",
  one: "James Venable had two growths removed under ether in 1842.",
  body: "[[person-long|Crawford Long]] took the first from Venable’s neck on March 30 in Jefferson, Georgia. Long removed the second on June 6. He waited until 1849 to publish his account.\n\nBy then [[person-morton|William Morton]] had demonstrated ether at Massachusetts General Hospital. On October 16, 1846, John Warren operated on another patient’s neck.\n\nEther remained the standard general anesthetic into the 1960s. Newer drugs such as [[drug-halothane|halothane]] caught fire less readily and caused less vomiting after surgery. A 2025 review still reported some use of ether in poorer countries because it cost so little. At the Mayo Clinic the nurse [[person-magaw|Alice Magaw]] gave it by dripping it onto an open mask.",
  works: "Ether opens a potassium channel called TREK-1, which quiets nerve cells.",
  dose: "In a study in Malta, most patients were put to sleep with 15% ether.",
  disagree: "Chang and colleagues date the discovery of ether anesthesia to 1846. The Australian Society of Anaesthetists’ timeline lists a dental case as early as January 1842.",
  spec: { family: "Nonhalogenated ether", made: "Valerius Cordus recorded a synthesis in 1540", firstPatient: "Miss Hobbie, dental extraction attributed to January 1842", route: "Inhalation", replacedBy: "Halothane and other inhaled agents", left: "Risk of explosion", aka: "Ethoxyethane, sulfuric ether", bloodGas: "12.1", who: "Listed in 1977, removed in 2005", mac: "1.92%", formula: "C4H10O" },
  sources: ["siLong", "asa", "changEther", "chirality", "mayoMagaw", "chau", "consiglio", "emlEther", "macTable", "pc3283"]
},
{
  id: "nitrous", name: "Nitrous oxide", cls: "vol", year: 1844, yearIs: "Wells’s tooth extraction", who: "Horace Wells, John Riggs, Gardner Quincy Colton", status: "use",
  one: "On December 11, 1844, the dentist Horace Wells had a molar pulled under nitrous oxide.",
  body: "The day before, [[person-wells|Wells]] had seen Gardner Quincy Colton give a public demonstration of the gas in Hartford, Connecticut. One of the participants bruised his legs and seemed untroubled. For the extraction, Colton gave the gas and John Riggs pulled the tooth.\n\n[[drug-ether|Ether]] and [[drug-chloroform|chloroform]] soon overshadowed nitrous oxide. In 1863 Colton popularized it in dentistry. Dentists still use it to sedate children.\n\nIn 2025 the World Health Organization expressed a preference for cylinders where patients receive care. Leaks from central pipes waste gas and contribute to greenhouse gas emissions.",
  works: "How nitrous oxide works is not fully understood. Mice bred without one part of the NMDA receptor, which excites nerve cells, respond to it less. Like [[drug-xenon|xenon]], it also strengthens a potassium channel that quiets nerve cells.",
  dose: "For anesthesia, 35% to 75% of the gas breathed, mixed with oxygen. For pain relief, 30% to 60%.",
  disagree: "Huang and Johnson date the isolation of nitrous oxide to 1772. The Australian Society of Anaesthetists dates Joseph Priestley’s first preparation to 1773.",
  spec: { made: "Joseph Priestley, 1772 or 1773", firstPatient: "Dental use documented for Horace Wells, December 11, 1844", who: "Listed since 1977, children’s list since 2007", route: "Inhaled", aka: "Laughing gas", mac: "104%", bloodGas: "0.47", approvals: "New Zealand, November 27, 1986 (BOC)", maker: "BOC (New Zealand)", gwp: "273", formula: "N2O" },
  sources: ["asa", "n2o", "who25", "labNit", "chau", "epaGwp", "pc948"]
},
{
  id: "chloroform", name: "Chloroform", cls: "vol", year: 1847, yearIs: "Simpson’s trial", who: "James Young Simpson", status: "gone",
  one: "[[person-simpson|James Young Simpson]] tried chloroform on himself on November 4, 1847.",
  body: "That month the Edinburgh obstetrician began using it to relieve the pain of childbirth. On January 28, 1848, [[case-greener|Hannah Greener]] died under chloroform during an operation on a toenail. She was fifteen.\n\nDoctors disagreed about the deaths. Some blamed the effect on breathing alone. Others suspected a direct effect on the heart. British commissions investigated from 1864 to 1910 without settling the question. In 1911 Alfred Goodman Levy showed in animals that chloroform could disrupt the heart’s rhythm.\n\n[[person-waters|Ralph Waters]] tried unsuccessfully to bring chloroform back in 1947.",
  works: "Chloroform opens a potassium channel called TREK-1, which quiets nerve cells.",
  dose: "In 1858 [[person-snow|John Snow]] advised 4% or 5% of vapor in the air breathed.",
  spec: { family: "Organohalogen compound", made: "1831, Samuel Guthrie in the United States and Eugène Soubeiran in France", maker: "Duncan and Flockhart of Edinburgh supplied Simpson", route: "Inhalation", left: "Safer alternatives became available", aka: "Trichloromethane", firstPatient: "James Young Simpson himself, November 4, 1847", who: "Not on the 2025 list", mac: "0.77%", bloodGas: "8", formula: "CHCl3" },
  sources: ["wawersik", "asa", "chau", "snowBristol", "chirality", "atsdrChloroform", "whoEml", "macTable", "pc6212"]
},
{
  id: "cocaine", name: "Cocaine", cls: "loc", year: 1884, yearIs: "eye surgery", who: "Carl Koller", status: "lim",
  one: "Carl Koller used cocaine to numb the eye for glaucoma surgery in Vienna in 1884.",
  body: "[[person-koller|Koller]] had tested it on a frog’s eye and on his own. The operation took place on September 11. The patient reported no pain. In 1898 [[person-bier|August Bier]] used cocaine for spinal anesthesia.\n\n[[drug-procaine|Procaine]] later overtook cocaine as a local anesthetic. In nasal surgery, cocaine both numbs the lining of the nose and narrows nearby blood vessels. The surgeon sees more clearly through a scope because there is less bleeding. The FDA approved a nasal solution called Goprelto on December 14, 2017. The label lists cocaine as a Schedule II controlled substance.",
  works: "Cocaine blocks the sodium channels of nerves, so they cannot pass on their signals.",
  dose: "For nasal procedures, a doctor places two soaked pads in each side of the nose. The most for one procedure is 160 mg or 3 mg/kg.",
  disagree: "The Australian Society of Anaesthetists dates Richard Willstätter’s synthesis to 1898. Drake and Scott date his first total synthesis to 1901.",
  spec: { family: "Ester local anesthetic", made: "Total synthesis, Richard Willstätter, 1901 according to Drake and Scott", firstPatient: "Koller’s first glaucoma patient, September 11, 1884", approvals: "United States, Goprelto, December 14, 2017", maker: "Genus Lifesciences (Goprelto)", origin: "Coca leaves", route: "Nasal (Goprelto)", aka: "Goprelto (cocaine hydrochloride)", who: "Not on the 2025 list", formula: "C17H21NO4", form: "Given as the hydrochloride salt. The base is drawn." },
  sources: ["asa", "greshamLocal", "redmanCoc", "cocNow", "gopApproval", "gopLabel", "drakeCoc", "whoEml", "pc446220"]
},
{
  id: "procaine", name: "Procaine", cls: "loc", year: 1905, yearIs: "first clinical use", who: "Alfred Einhorn, Heinrich Braun", status: "lim",
  origin: "Germany",
  one: "Procaine was the local anesthetic sold as Novocain.",
  body: "In 1898 the chemist Alfred Einhorn began looking for an alternative to [[drug-cocaine|cocaine]]. He developed procaine from benzocaine. The German surgeon Heinrich Braun first used it in patients in 1905.\n\nIn 1908 [[person-bier|August Bier]] used procaine for intravenous regional anesthesia, numbing part of the body through a vein. The technique still bears his name. The effect wore off quickly and the drug was unstable. Procaine remained the leading local anesthetic until [[drug-lidocaine|lidocaine]] went on sale in 1948.",
  works: "Procaine stops nerves from starting and passing on their signals.",
  dose: "For numbing a small area, 350 to 600 mg in all. The most in one treatment was 1,000 mg.",
  disagree: "The Australian Society of Anaesthetists dates the development of procaine to 1899. The Royal Society of Chemistry puts its discovery in 1904. Astor and Ole Reigstad date the synthesis to 1905.",
  spec: { family: "Ester local anesthetic", made: "Disputed. Given as 1899, 1904 and 1905", firstPatient: "First clinical use by Heinrich Braun, 1905", route: "Injection", aka: "Novocain, Novocaine", replacedBy: "[[drug-lidocaine|Lidocaine]] in most uses", maker: "Hospira (2007 label)", who: "Not on the 2025 list", formula: "C13H20N2O2", form: "Given as the hydrochloride salt. The base is drawn." },
  sources: ["reigstadLocal", "einhornHall", "rscProcaine", "asa", "labNov", "holmdahl", "procainDE", "whoEml", "pc4914"]
},
{
  id: "cyclopropane", name: "Cyclopropane", cls: "vol", year: 1930, yearIs: "Waters’s first patient", who: "Ralph Waters", status: "gone",
  one: "Ralph Waters ran out of cyclopropane after treating a few patients in 1930 and had to wait until 1933 for more.",
  body: "In June 1929 [[person-waters|Waters]] heard Velyien Henderson present a paper on cyclopropane in Montreal. Henderson’s coauthor was George Lucas, a chemist he had hired in 1927. In October 1933 Waters invited the Anaesthetists Travel Club to see a demonstration. [[person-griffith|Harold Griffith]] attended and later introduced the gas in Canada.\n\nPatients went under quickly and woke up quickly. Like [[drug-ether|ether]], cyclopropane caused [[case-explosion|operating room explosions]]. It still saw occasional use in children in the 1980s.",
  works: "Cyclopropane strengthens a potassium channel called TREK-1, which quiets nerve cells.",
  disagree: "The Australian Society of Anaesthetists dates the first patient to October 1930. Delia Gavrus gives August 19. On August 20 Waters sent Henderson records of three patients who had already received the gas.\n\nThe society gives 1881 for August von Freund’s discovery. Gavrus dates his first synthesis to 1882.",
  spec: { family: "Hydrocarbon", made: "August von Freund, 1882 according to Gavrus", firstPatient: "August 19, 1930, according to Gavrus", route: "Inhaled", left: "Risk of explosion", bloodGas: "0.55", who: "Not on the 2025 list", mac: "9.2%", formula: "C3H6" },
  sources: ["gavrusCyclo", "lucasCyclo", "bokochCyclo", "fireMac", "chau", "asa", "chirality", "whoEml", "macTable", "pc6351"]
},
{
  id: "thiopental", name: "Thiopental", cls: "ind", year: 1934, yearIs: "first clinical use", who: "Ralph Waters, John Lundy", status: "lim",
  one: "For more than fifty years, thiopental was the leading drug for starting general anesthesia.",
  body: "On March 8, 1934, [[person-waters|Ralph Waters]] used it at the University of Wisconsin. Three months later John Lundy began a trial at the Mayo Clinic. Abbott Laboratories supplied the drug. Lundy reported his results in 1935. The Wisconsin team published a year later.\n\n[[drug-propofol|Propofol]] largely displaced thiopental because patients recovered faster. In a German survey published in 2026, the three most common drugs for starting general anesthesia for cesarean sections were propofol, thiopental and [[drug-ketamine|ketamine]].",
  works: "Barbiturates change how nerve cells signal to each other, mostly where GABA is the messenger.",
  dose: "To start anesthesia in an adult, 4 to 6 mg/kg by vein.",
  disagree: "Alistair McKenzie dates the synthesis of thiopental to 1932. The Australian Society of Anaesthetists gives 1934.",
  spec: { family: "Barbiturate, a sulfur derivative of pentobarbital", made: "Volwiler and Tabern, 1932 or 1934", firstPatient: "March 8, 1934, University of Wisconsin", maker: "Abbott Laboratories", who: "Alternative to propofol, 2025", route: "Intravenous", replacedBy: "Largely by propofol", aka: "Thiopentone, Pentothal", approvals: "Britain, current product, February 21, 2017", formula: "C11H18N2O2S", form: "Given as the sodium salt. The acid is drawn. It is a mixture of two mirror image forms, so the drawing shows no wedges." },
  sources: ["mayoCentury", "asa", "barbHistory", "chirality", "helmerCS", "labThi", "mckenzieHistory", "who25", "las", "pc3000715", "mitra"]
},
{
  id: "trichloroethylene", name: "Trichloroethylene", cls: "vol", year: 1935, yearIs: "clinical series published", who: "Cecil Striker and colleagues", status: "gone",
  one: "Trichloroethylene was an industrial degreaser that also relieved pain in labor.",
  body: "Cecil Striker and colleagues reported more than 300 uses for pain relief or anesthesia in a 1935 paper. Imperial Chemical Industries made the anesthetic under the name Trilene. During the Second World War British anesthetists favored it because it did not catch fire. Both [[drug-ether|ether]] and [[drug-cyclopropane|cyclopropane]] had caused fires or explosions.\n\nIn 1955 a Trilene inhaler won approval for use by midwives. The certification still stood in 1974. Use in childbirth fell as portable [[drug-nitrous|nitrous oxide]] inhalers became available.",
  disagree: "The Science Museum Group dates the introduction of Trilene as an anesthetic to 1934. A 1953 review dates its introduction in Britain to 1940. The Association of Anaesthetists credits Christopher Langton Hewer and gives 1941.",
  spec: { family: "Organohalogen compound", made: "Fischer, 1864", maker: "Imperial Chemical Industries", route: "Inhaled", replacedBy: "Nitrous oxide in childbirth", left: "Slow onset and recovery", aka: "Trilene", firstPatient: "Earliest found: more than 300 uses reported by Striker in 1935", who: "Not on the 2025 list", formula: "C2HCl3" },
  sources: ["watersTri", "smgTri", "strikerTri", "asa", "fireMac", "smgInhaler", "brTri", "aagbiHewer", "chirality", "rscWilkinson", "whoEml", "pc6575"]
},
{
  id: "curare", name: "Tubocurarine", cls: "rel", year: 1935, yearIs: "isolated", who: "Harold King", status: "gone",
  one: "Harold King isolated tubocurarine in 1935 from a London museum’s sample of curare.",
  body: "In 1942 [[person-griffith|Harold Griffith and Enid Johnson]] used a curare extract called Intocostrin to relax a patient’s muscles during surgery in Montreal. McGill University says that Johnson gave it, during an operation to remove the appendix. The two then used curare regularly at the Homeopathic Hospital.\n\nTubocurarine could cause a fall in blood pressure. In 1967 Baird and Reid reported on a newer muscle relaxant, [[drug-pancuronium|pancuronium]]. It lasted about as long as tubocurarine and caused fewer problems with the circulation.",
  works: "Tubocurarine blocks the receptors through which nerves tell muscles to contract. It does not dull the mind, as [[person-smith|Scott Smith]] showed when he was paralyzed with it while awake.",
  dose: "In a study in 1981, surgical patients received 0.25 to 0.75 mg/kg.",
  disagree: "The Canadian Anesthesiologists’ Society credits Griffith and Johnson with the first use of curare during anesthesia. The society also says that Griffith gave the drug himself. David Wilkinson describes seven patients to whom F. P. de Caux gave curare in London in 1928.",
  spec: { family: "Curare alkaloid", made: "Isolated from curare in 1935", firstPatient: "Clinical use reported by Ranyard West, 1935", left: "Fell out of use as safer muscle relaxants became available", aka: "d-Tubocurarine, dTc", maker: "Squibb (Intocostrin)", who: "Listed in 1977, removed in 1982", replacedBy: "Relaxants modeled on it", formula: "C37H41N2O6+", form: "Given as the chloride salt. The positive ion is drawn." },
  sources: ["asa", "casGriffith", "gillLetters", "mcgJohnson", "mossTubocurarine", "miller", "curareStruct", "cur", "deCaux", "bowmanBlock", "oldRelaxants", "mcgCurare", "emlTubo", "pc6000"]
},
{
  id: "neostigmine", name: "Neostigmine", cls: "rev", year: 1931, yearIs: "first described", who: "John Aeschlimann, Marc Reinert", status: "use",
  one: "Neostigmine undoes muscle relaxants at the end of an operation.",
  body: "John Aeschlimann and Marc Reinert made 45 relatives of physostigmine, and number 32 became neostigmine. Physostigmine comes from a seed once known as the ordeal bean of Old Calabar. In 1934 Mary Walker reported that injections of physostigmine helped a patient with myasthenia gravis for a short time. Her mentor Philip Hamill said that Prostigmin, a brand of neostigmine, did the same.\n\nIn the 1940s it was sometimes given to reverse [[drug-curare|tubocurarine]]. A 2024 review found that [[drug-sugammadex|sugammadex]] works better.",
  works: "Neostigmine blocks the enzymes that break down acetylcholine, the messenger between nerve and muscle. The extra acetylcholine also slows the heart, so a second drug such as atropine or glycopyrrolate is given with it.",
  dose: "To reverse a muscle relaxant, 0.03 to 0.07 mg/kg by vein. The most in total is 0.07 mg/kg or 5 mg, whichever is less.",
  spec: { family: "Cholinesterase inhibitor", route: "Intravenous", aka: "Prostigmin, Bloxiverz", made: "John Aeschlimann and Marc Reinert, 1931", firstPatient: "Earliest found: Mary Walker’s two patients with myasthenia, 1935", approvals: "United States, 1939", maker: "Roche (Prostigmin)", who: "Listed in 2025", formula: "C12H19N2O2+", form: "Given as the methylsulfate salt. The positive ion is drawn." },
  sources: ["labNeo", "viets", "proud", "neoRev", "neoSug", "litflWalker", "whoEml", "pc4456"]
},
{
  id: "lidocaine", name: "Lidocaine", cls: "loc", year: 1944, yearIs: "clinical trials began", who: "Nils Löfgren, Bengt Lundqvist, Torsten Gordh", status: "use",
  origin: "Sweden",
  firm: "Astra",
  one: "A bitter substance in barley led chemists in Sweden to lidocaine.",
  body: "The substance was gramine. When Holger Erdtman tasted it, his mouth went numb. After several changes to the molecule, Nils Löfgren and Bengt Lundqvist found a compound that lasted longer than [[drug-procaine|procaine]]. They called it LL30 after their initials.\n\nTorsten Gordh had trained with [[person-waters|Ralph Waters]] in Madison. In 1944 he began three years of trials with medical students and surgical patients. Astra called the drug Xylocain. Sales began in 1948. On November 19 that year, the FDA approved it as Xylocaine.",
  works: "Lidocaine keeps charged particles from crossing the wall of the nerve cell, so no signal starts. [[drug-suzetrigine|Suzetrigine]], a pain tablet, blocks one kind of sodium channel in the nerves that carry pain.",
  dose: "The most for a healthy adult is 4.5 mg/kg. With epinephrine, the most is 7 mg/kg.",
  disagree: "Lee and Schraag date the first synthesis of lidocaine to 1942. The Australian Society of Anaesthetists gives 1943.",
  spec: { family: "Amide local anesthetic", made: "Stockholm, 1942 or 1943", firstPatient: "Clinical trials in 1944", approvals: "Sweden, 1948 and United States, November 19, 1948", maker: "Astra", who: "Listed in 2025", route: "Injection, topical", aka: "Lignocaine, Xylocain, Xylocaine, LL30", formula: "C14H22N2O", form: "Given as the hydrochloride salt. The base is drawn." },
  sources: ["reigstadLocal", "lakar", "holmdahl", "fdaXylo", "labLid", "labSuz", "fdaJour", "leeLido", "asa", "who25", "pc3676"]
},
{
  id: "xenon", name: "Xenon", cls: "vol", year: 1951, yearIs: "first patient", who: "Stuart Cullen", status: "lim",
  one: "Xenon is a noble gas that was first given to a surgical patient in 1951.",
  body: "Stuart Cullen ran anesthesia at the University of Iowa. In 1949 [[drug-ether|ether]] exploded in an operating room there, set off by wool pants, and Cullen began to look for a gas that would not burn. Xenon leaves the blood quickly and has little effect on the heart and blood vessels.\n\nIt is distilled from liquid air, and it is scarce and expensive. Russia approved it for anesthesia in 2000 and Germany in 2005. In a trial in several countries, patients woke faster than after [[drug-isoflurane|isoflurane]] with [[drug-nitrous|nitrous oxide]].",
  works: "Xenon blocks the NMDA receptor, which carries excitatory signals between nerve cells.",
  dose: "In that trial patients breathed about 60% xenon in oxygen.",
  spec: { family: "Noble gas", approvals: "Russia, 2000 and Germany, 2005", bloodGas: "0.115", route: "Inhaled", made: "Discovered by William Ramsay, 1898", firstPatient: "Given by Stuart Cullen and Gross, 1951", who: "Not on the 2025 list", gwp: "None, it is part of the atmosphere", formula: "Xe", form: "Xenon is a single atom, so there are no bonds to draw." },
  sources: ["xenon", "cullen51", "iowaHist", "rossaint", "chau", "whoEml", "pc23991"]
},
{
  id: "sux", name: "Succinylcholine", cls: "rel", year: 1951, yearIs: "first clinical trials", who: "Daniel Bovet, Stephen Thesleff and others", status: "use",
  one: "Succinylcholine is a muscle relaxant that starts within a minute and lasts about five.",
  body: "Reid Hunt tested it on animals in 1906, but he had already given them curare, so he did not see that it paralyzed. Daniel Bovet observed the paralysis in 1949, and he won a Nobel Prize in 1957. The first patients were in Austria and Sweden in 1951. It reached the United States in 1952.\n\nIt can raise the potassium in the blood enough to stop the heart, and it can set off malignant hyperthermia, which [[drug-dantrolene|dantrolene]] treats. In about one patient in 2,500 the enzyme that breaks it down is faulty, and the paralysis lasts far longer. Outside hospitals [[drug-rocuronium|rocuronium]] is replacing it. [[drug-rapacuronium|Rapacuronium]] was meant to do the same job, but it was withdrawn in 2001.",
  works: "Succinylcholine acts on the same receptors as acetylcholine at the junction of nerve and muscle and holds them open, so the muscle cannot contract again. An enzyme in the blood breaks it down.",
  dose: "For placing a breathing tube, an average of 0.6 mg/kg by vein.",
  spec: { family: "Depolarizing muscle relaxant", route: "Intravenous", aka: "Suxamethonium, Quelicin", made: "Reid Hunt and René Taveau, 1906", firstPatient: "Austria and Sweden, 1951", approvals: "United States, 1952", maker: "Hospira (Quelicin)", who: "Listed in 2025", formula: "C14H30N2O4+2", form: "Given as the chloride salt. The positive ion is drawn." },
  sources: ["labSux", "dorkins", "sux", "rapaTrachea", "frRapa", "whoEml", "pc5314"]
},
{
  id: "halothane", name: "Halothane", cls: "vol", year: 1956, yearIs: "first patients", who: "Charles Suckling, Michael Johnstone", status: "lim",
  one: "Halothane was the inhaled anesthetic that did not burn.",
  body: "The chemist Charles Suckling made it in 1951 at Imperial Chemical Industries in Britain. The company also made [[drug-trichloroethylene|trichloroethylene]] for anesthetists, under the name Trilene. Doctors in Britain began to use it in 1956, and Michael Johnstone published a study of it in patients that September. [[drug-ether|Ether]] and [[drug-cyclopropane|cyclopropane]], which it competed with, could explode.\n\nLater it was found to damage the liver in some patients, and sometimes the liver failed. The label says to consider another drug for anyone who had unexplained jaundice after it. In 2023 the WHO added [[drug-sevoflurane|sevoflurane]] to its list of essential medicines and marked halothane for removal in 2025. For much of the 1970s and 1980s, [[drug-enflurane|enflurane]] was the most used inhaled anesthetic.",
  works: "Halothane opens a potassium channel called TREK-1, which quiets nerve cells. It appears to share a site of action with [[drug-isoflurane|isoflurane]] and [[drug-chloroform|chloroform]].",
  dose: "To keep a patient asleep, 0.5% to 1.5% of the gas breathed.",
  spec: { route: "Inhaled", bloodGas: "2.5", family: "Organohalogen compound", made: "Charles Suckling, 1951", firstPatient: "Earliest found: Michael Johnstone, reported in September 1956", approvals: "United States, 1958", maker: "Imperial Chemical Industries", who: "Listed in 1977, removed in 2025", aka: "Fluothane", mac: "0.75%", left: "Liver damage in some patients", formula: "C2HBrClF3", form: "A mixture of two mirror image forms, so the drawing shows no wedges." },
  sources: ["labHal", "ulsterClouds", "suckling57", "asa", "natHalo", "johnstone56", "who23", "spEnfl", "chau", "chirality", "giesecke", "emlHalo", "macTable", "pc3562", "mitra"]
},
{
  id: "bupivacaine", name: "Bupivacaine", cls: "loc", year: 1957, yearIs: "chemistry published", who: "Bo af Ekenstam", status: "use",
  one: "Bupivacaine is a long-acting local anesthetic from the Swedish firm Bofors.",
  body: "Bo af Ekenstam was a chemist there, and he published the chemistry in 1957. He took the substance to his own dentist and asked to have it used for a root canal. The drug company Astra took it over.\n\nIn the bloodstream it can stop the heart, as [[case-albright|an editorial in 1979]] warned. In 1998 Guy Weinberg’s group showed in rats that an infusion of fat emulsion could reverse the collapse. In 2006 it was used for the first time to treat a patient. [[drug-ropivacaine|Ropivacaine]], a close relative, is less toxic to the heart.",
  works: "Bupivacaine stops nerves from starting and passing on their signals.",
  dose: "For an epidural in the lower back with the 0.5% solution, 50 to 100 mg. The most in a day is 400 mg. The 0.75% solution is not recommended in childbirth.",
  spec: { approvals: "United States, 1972", aka: "Marcaine", family: "Amide local anesthetic", made: "Bo af Ekenstam, 1957", firstPatient: "Ekenstam himself, under the skin and then at the dentist", maker: "Bofors, then Astra", who: "Listed in 2025", route: "Infiltration, nerve block, caudal, epidural and behind the eye", formula: "C18H28N2O", form: "Given as the hydrochloride salt. The base is drawn. It is an even mixture of two mirror image forms, so the drawing shows no wedges." },
  sources: ["flaten", "csaBupi", "lipid", "ropi", "labBup", "bupHist", "whoEml", "pc2474", "mitra"]
},
{
  id: "methoxyflurane", name: "Methoxyflurane", cls: "vol", year: 1962, yearIs: "approved in the United States", who: "Abbott Laboratories", status: "lim",
  one: "Methoxyflurane is gone from the United States and still used for pain by Australian ambulances.",
  body: "Abbott Laboratories sold it as Penthrane, a general anesthetic, from the early 1960s. The body breaks it down to fluoride, which damaged kidneys, and the damage grew with the dose. In 2005 the FDA ruled that it had been withdrawn for safety, and cited fatal damage to the kidneys and liver. US regulations list it, like [[drug-rapacuronium|rapacuronium]], among the drugs withdrawn for safety or effectiveness.\n\nIn small amounts it relieves pain. Ambulance crews in Australia have given it for more than 40 years. It was compared with [[drug-nitrous|nitrous oxide]] for pain in childbirth.",
  works: "How it relieves pain is not fully understood.",
  dose: "For injury pain, one 3 ml bottle breathed through the inhaler, and a second if needed. The most is 6 ml in a day and 15 ml in a week.",
  spec: { route: "Inhaled", aka: "Penthrane, Penthrox", left: "Kidney and liver damage, United States", family: "Fluorinated hydrocarbon", firstPatient: "Earliest found: Joseph Artusio and colleagues, 1960", approvals: "United States, 1962", maker: "Abbott Laboratories (Penthrane)", who: "Not on the 2025 list", mac: "0.2%", bloodGas: "13", formula: "C3H4Cl2F2O" },
  sources: ["fr", "porter", "cfrWithdrawn", "labMet", "jonesMethoxy", "artusio", "whoEml", "macTable", "pc4116"]
},
{
  id: "fentanyl", name: "Fentanyl", cls: "opi", year: 1960, yearIs: "first made", who: "Paul Janssen", status: "use",
  one: "Fentanyl is an opioid about a hundred times as strong as morphine by weight.",
  body: "[[person-janssen|Paul Janssen]] made it in 1960. He expected a stronger and more selective drug to be safer than [[drug-morphine|morphine]]. The American anesthesiologist Robert Dripps opposed its approval, because it was strong and could be abused. The FDA approved it in 1968 as half of a mixture called Innovar.\n\nOne dose by vein relieves pain for 30 to 60 minutes. It slows breathing. [[drug-naloxone|Naloxone]] reverses it. Illicit fentanyl began to appear on American streets in 2013.",
  works: "Fentanyl acts on opioid receptors to relieve pain and sedate.",
  dose: "Before surgery, 50 to 100 mcg into a muscle, 30 to 60 minutes ahead. During minor but painful surgery, 2 mcg/kg in all.",
  spec: { family: "Opioid", approvals: "United States, 1968, as Innovar", aka: "Sublimaze", made: "Paul Janssen, 1960", maker: "Hospira (generic injection)", who: "Listed in 2025", route: "Intravenous or intramuscular", formula: "C22H28N2O", form: "Given as the citrate salt. The base is drawn." },
  sources: ["labFen", "comer", "hektJanssen", "labSubli", "whoEml", "pc3345"]
},
{
  id: "ketamine", name: "Ketamine", cls: "ind", year: 1964, yearIs: "first patient", who: "Calvin Stevens, Edward Domino, Guenter Corssen", status: "use",
  one: "Ketamine puts patients to sleep, relieves pain and raises the blood pressure.",
  body: "It replaced a related drug, phencyclidine, which left patients delirious for a long time. The chemist Calvin Stevens made ketamine for Parke-Davis in 1962. The first person received it on August 3, 1964. Edward Domino’s wife suggested the word dissociative for the state it causes. The United States approved it in 1970.\n\nIt became a common anesthetic on battlefields. [[drug-propofol|Propofol]] lowers the blood pressure, [[drug-etomidate|etomidate]] hardly changes it, and ketamine raises it. Doctors chose it to sedate the boys rescued from the cave at [[case-tham-luang|Tham Luang]].",
  works: "Ketamine blocks the NMDA receptor, which carries excitatory signals between nerve cells.",
  dose: "To start anesthesia, 1 to 4.5 mg/kg by vein, given over a minute. Into a muscle, 6.5 to 13 mg/kg.",
  spec: { approvals: "United States, 1970", maker: "Parke-Davis", route: "Intravenous or intramuscular", aka: "Ketalar", family: "Arylcycloalkylamine", made: "Calvin Stevens, 1962", firstPatient: "August 3, 1964, University of Michigan", who: "Listed in 2025", formula: "C13H16ClNO", form: "Given as the hydrochloride salt. The base is drawn. It is a mixture of two mirror image forms, so the drawing shows no wedges." },
  sources: ["labKet", "ket", "labPro", "labEto", "deepAna", "whoEml", "pc3821"]
},
{
  id: "enflurane", name: "Enflurane", cls: "vol", year: 1972, yearIs: "approved", who: "Ross Terrell", status: "unknown",
  one: "Enflurane was the most widely used inhaled anesthetic for much of the 1970s and 1980s.",
  body: "Ross Terrell made it in 1963, and it became available in the United States in 1972. It has the same atoms as [[drug-isoflurane|isoflurane]] in a different arrangement. It belongs to the same chemical group as [[drug-halothane|halothane]].\n\nAt high concentrations it changes the electrical activity of the brain in a way that resembles epilepsy. A 1984 paper reported grand mal seizures during ear surgery. The Canadian product monograph said not to use it in people with convulsive disorders. Doctors now rarely use it because of that reputation.",
  dose: "To start anesthesia, 2.0% to 4.5% in the inhaled gas. To maintain it, 0.5% to 3.0%.",
  spec: { family: "Halogenated ether", made: "Ross Terrell, 1963", route: "Inhaled", left: "Seizure activity on the brain trace", approvals: "United States, 1972", maker: "AbbVie (Canada, 2012)", who: "Not on the 2025 list", mac: "1.68%", bloodGas: "1.91", gwp: "654", formula: "C3H2ClF5O", form: "A mixture of two mirror image forms, so the drawing shows no wedges." },
  sources: ["spEnfl", "chirality", "enfl", "dewolf", "labEnf", "whoEml", "macTable", "gwpUba", "pc3226", "mitra"]
},
{
  id: "pancuronium", name: "Pancuronium", cls: "rel", year: 1967, yearIs: "first clinical report", who: "W. L. Baird and A. M. Reid", status: "unknown",
  one: "Pancuronium is a synthetic steroid that relaxes skeletal muscle.",
  body: "Baird and Reid published their pilot study in humans in October 1967. Its effect lasted about as long as that of [[drug-curare|tubocurarine]]. Pancuronium raised the pulse and blood pressure. The liver broke down part of the drug.\n\nA single group of atoms distinguishes it from [[drug-vecuronium|vecuronium]]. Vecuronium lacks a methyl group and wears off sooner. It entered practice in the 1980s.",
  works: "Pancuronium blocks the receptors through which nerves tell muscles to contract.",
  dose: "At the start of an operation, 0.04 to 0.1 mg/kg by vein. For placing a breathing tube, 0.06 to 0.1 mg/kg.",
  spec: { family: "Aminosteroid", approvals: "Ireland, Pavulon, licensed in 1999 and withdrawn in 2003", aka: "Pavulon", firstPatient: "Baird and Reid, pilot study, 1967", maker: "Hospira (2019 label)", who: "Not on the 2025 list", route: "Intravenous", formula: "C35H60N2O4+2", form: "Given as the bromide salt. The positive ion is drawn." },
  sources: ["miller", "bairdPilot", "labPan", "pavulonIE", "whoEml", "pc441289"]
},
{
  id: "naloxone", name: "Naloxone", cls: "oan", year: 1971, yearIs: "approved", who: "Jack Fishman, Mozes Lewenstein", status: "use",
  one: "Naloxone reverses opioids and was approved for overdose in 1971.",
  body: "Jack Fishman and Mozes Lewenstein made it and patented it in 1961. Harold Blumberg of Endo Laboratories had supplied the idea. Earlier drugs that reversed opioids could slow the breathing themselves. Naloxone was the first that did not. Until 1996 it was given almost only in hospitals. That year a group in Chicago began to hand it out.\n\nThe label for [[drug-fentanyl|fentanyl]] names it as an antidote to an overdose. The label for [[drug-morphine|morphine]] says to keep it within reach. Canada dropped the need for a prescription in March 2016.",
  works: "Naloxone competes with opioids for their receptors in the brain and spinal cord.",
  dose: "For an opioid overdose in an adult, 0.4 to 2 mg by vein to start, repeated every 2 to 3 minutes if needed. For slowed breathing after surgery, 0.1 to 0.2 mg by vein every 2 to 3 minutes.",
  spec: { family: "Opioid antagonist", approvals: "United States, 1971", aka: "Narcan", made: "Jack Fishman and Mozes Lewenstein, patented in 1961", who: "Listed in 2025", route: "Into a vein, a muscle or under the skin", formula: "C19H21NO4", form: "Given as the hydrochloride salt. The base is drawn." },
  sources: ["naltHist", "britchNal", "labFen", "labMor", "cadthNal", "labNal", "dmNarcan", "whoEml", "pc5284596"]
},
{
  id: "althesin", name: "Althesin", cls: "ind", year: 1972, yearIs: "introduced", who: "Glaxo", status: "gone",
  leftYear: "1984",
  one: "Glaxo withdrew Althesin worldwide in 1984 after reports of allergic reactions.",
  body: "Althesin was a mixture of two steroids, alphaxalone and alphadolone. It was dissolved in Cremophor EL, a castor oil product. It went on sale in Britain in 1972. British regulators received 491 reports of suspected reactions. Reactions were more common and more severe when patients had it a second time.\n\nIn January 1984, after Italy suspended it, a British committee looked again and advised no action. Glaxo withdrew it at the end of February. The first version of [[drug-propofol|propofol]] was dissolved in a castor oil product too, and [[person-glen|Iain Glen’s]] team had to replace it.",
  works: "Its steroids act on the GABA receptor, which quiets nerve cells.",
  dose: "In a study of 100 patients in 1977, 52 microliters per kg worked like 3 mg/kg of [[drug-thiopental|thiopental]].",
  spec: { family: "Steroid anesthetics", route: "Intravenous", left: "Allergic reactions", aka: "CT1341", firstPatient: "Earliest found: a clinical study reported in January 1971", approvals: "Used from 1972 to 1984, never in the United States", who: "Not on the 2025 list", formula: "Alfaxalone C21H32O3 and alfadolone acetate C23H34O5", form: "Althesin was a mixture of two steroids. Both are drawn, alfaxalone first." },
  sources: ["hansard", "kharasch", "las", "cornetAlth", "ct1341", "whoEml", "pc104845", "pc24733"]
},
{
  id: "etomidate", name: "Etomidate", cls: "ind", year: 1972, yearIs: "introduced", who: "Janssen Pharmaceutica", status: "use",
  one: "Etomidate puts patients to sleep with little effect on the heart and blood vessels.",
  body: "[[person-janssen|Paul Janssen’s]] company was looking for drugs against fungus when it found etomidate. It reached patients in 1972. It works within a minute and lasts three to five.\n\nIt also stops the adrenal glands from making steroid hormones, and that lasts much longer than the sleep. In 1983 Iain Ledingham and Ian Watt reported that more intensive care patients died when it was used. Doctors stopped giving it as a long infusion. [[drug-ketamine|Ketamine]] is different again, because it raises the blood pressure.",
  works: "Etomidate acts on the GABA receptor, which quiets nerve cells. It stops an enzyme in the adrenal glands called 11β-hydroxylase.",
  dose: "To start anesthesia, 0.3 mg/kg by vein over 30 to 60 seconds. The range is 0.2 to 0.6 mg/kg.",
  spec: { maker: "Janssen", route: "Intravenous", family: "Imidazole derivative", made: "Janssen, 1964", firstPatient: "In use in Europe from 1972", approvals: "United States, September 7, 1982", who: "Not on the 2025 list", aka: "Amidate, Hypnomidate", formula: "C14H16N2O2", form: "A single mirror image form, shown by the wedge." },
  sources: ["labEto", "etom", "labKet", "valkEto", "obAmidate", "whoEml", "pc667484", "mitra"]
},
{
  id: "midazolam", name: "Midazolam", cls: "ben", year: 1973, yearIs: "first made", who: "Armin Walser, Hoffmann-La Roche", status: "use",
  one: "Midazolam is a sedative that leaves patients with little memory of a procedure.",
  body: "Armin Walser, a Swiss chemist at Hoffmann-La Roche, wanted a version of Valium that could be injected. He says that his group found it in 1973. It was made to dissolve in water. The FDA approved it in 1985.\n\nDeaths were reported in the first years, and in 1989 a California anesthesiologist urged smaller doses for older patients. [[drug-remimazolam|Remimazolam]] is a newer relative that wears off faster. A nurse looking for it in 2017 took [[drug-vecuronium|vecuronium]] by mistake, and [[case-murphey|Charlene Murphey]] died.",
  works: "Midazolam strengthens GABA, the main signal that quiets nerve cells. For patients on a ventilator there is also [[drug-dexmedetomidine|dexmedetomidine]], which sedates in another way.",
  dose: "Before surgery, 0.07 to 0.08 mg/kg into a muscle, which is about 5 mg.",
  disagree: "The Anesthesia Patient Safety Foundation gives 1985 for the approval. KJZZ gives 1984.",
  spec: { family: "Benzodiazepine", aka: "Versed", made: "Armin Walser’s team, Hoffmann-La Roche, 1973", approvals: "United States, December 20, 1985", maker: "Hoffmann-La Roche", who: "Listed in 2025", route: "Intravenous, intramuscular, rectal, nasal and oral", formula: "C18H13ClFN3", form: "Dissolved as the hydrochloride salt. The base is drawn." },
  sources: ["labMid", "kjzz", "apsfMid", "remi", "nprVandy", "labDex", "walserMid", "obVersed", "whoEml", "pc4192"]
},
{
  id: "dantrolene", name: "Dantrolene", cls: "oth", year: 1979, yearIs: "approved", who: "Keith Ellis, Gaisford Harrison", status: "use",
  one: "Dantrolene treats [[slang|malignant hyperthermia]].",
  body: "A group led by H. R. Snyder made it in 1967, as a new kind of muscle relaxant. Keith Ellis worked out how it acts. He read about pigs with stiff muscles and sent the drug to [[person-harrison|Gaisford Harrison]] in Cape Town to try. Harrison showed that it treated the condition in pigs.\n\nThe FDA approved it for people with the condition in 1979. Deaths fell from 70% or 80% of cases in the 1970s to below 10%. The condition was first described in [[case-melbourne|a student in Melbourne]].",
  works: "Dantrolene cuts the release of calcium inside muscle cells, so the muscle stops contracting and making heat.",
  dose: "At least 1 mg/kg by vein at once, repeated as needed up to 10 mg/kg in all.",
  spec: { maker: "Norwich Eaton", aka: "Ryanodex", family: "Hydantoin derivative", made: "Snyder and colleagues, 1967", approvals: "United States, 1974, and for malignant hyperthermia in 1979", who: "Not on the 2025 list", route: "Intravenous (Ryanodex)", formula: "C14H10N4O5", form: "Given as the sodium salt. The acid is drawn." },
  sources: ["labDan", "dan", "snyder67", "pollockEllis", "uctHarrison", "fdaBull79", "mhausDen", "mhausReport", "whoEml", "pc6914273"]
},
{
  id: "vecuronium", name: "Vecuronium", cls: "rel", year: 1980, yearIs: "first patients reported", who: "D. S. Savage, Organon", status: "use",
  one: "Vecuronium is pancuronium with one methyl group removed.",
  body: "[[drug-pancuronium|Pancuronium]] also blocked signals of the vagus nerve, and it raised the pulse. D. S. Savage and two colleagues found vecuronium among its relatives. In cats it left the vagus nerve alone until the dose was about sixty times what relaxes the muscles. J. F. Crul and L. D. J. Booij reported its first use in patients in 1980. Eighteen people received it under the name Org NC 45. Their pulse and blood pressure did not change at the doses tested. Repeated doses did not build up.\n\n[[drug-sugammadex|Sugammadex]] can reverse it.",
  works: "Vecuronium takes the place of acetylcholine at the receptors where nerve meets muscle, and the muscle does not contract.",
  dose: "To start, 0.08 to 0.1 mg/kg by vein, which allows a breathing tube after 2.5 to 3 minutes. That lasts about 25 to 30 minutes.",
  spec: { family: "Aminosteroid", firstPatient: "Reported in 1980 by Crul and Booij", aka: "Org NC 45", made: "D. S. Savage, T. Sleigh and I. Carlyle", approvals: "United States, April 30, 1984", maker: "Organon (Norcuron)", who: "Listed in 2025, with [[drug-atracurium|atracurium]] as an alternative", route: "Intravenous", formula: "C34H57N2O4+", form: "Given as the bromide salt. The positive ion is drawn." },
  sources: ["miller", "durant79", "savage80", "crul", "labSug", "labVec", "obNorcuron", "whoEml", "pc39765"]
},
{
  id: "isoflurane", name: "Isoflurane", cls: "vol", year: 1981, yearIs: "released", who: "Ross Terrell", status: "use",
  one: "Isoflurane was held back for years by a cancer report that turned out to be wrong.",
  body: "It was first made in 1965, two years after [[drug-enflurane|enflurane]]. It did no harm to organs in tests, and its makers planned to release it in 1975. Shortly before that, Thomas Corbett reported liver tumors in mice that had been given it. More studies showed that the cause was a contaminant in the food of the mice, polybrominated biphenyls. The drug was released in 1981.\n\n[[person-eger|Edmond Eger]] worked on early studies of it in people. Its smell limits how fast a patient can be put to sleep with it, unlike [[drug-sevoflurane|sevoflurane]].",
  works: "Isoflurane opens a potassium channel called TREK-1, which quiets nerve cells. It appears to share a site of action with [[drug-halothane|halothane]]. [[drug-enflurane|Enflurane]] has the same atoms in a different arrangement.",
  dose: "To put a patient to sleep, 1.5% to 3% of the gas breathed, for 7 to 10 minutes. To keep the patient asleep, 1% to 2.5% with nitrous oxide.",
  disagree: "A thesis from the University of Cape Town dates the release to 1981. The current label gives 1979 for the first American approval.",
  spec: { bloodGas: "1.43", route: "Inhaled", aka: "Forane", family: "Halogenated ether", made: "1965", firstPatient: "Earliest found: a report published in 1972", approvals: "United States, 1979", maker: "Baxter", who: "Listed in 2025", mac: "1.15%", gwp: "539", formula: "C3H2ClF5O", form: "A mixture of two mirror image forms, so the drawing shows no wedges." },
  sources: ["isoBall", "lEger", "labIso", "chau", "spEnfl", "homiIso", "whoEml", "macTable", "gwpUba", "pc3763", "mitra"]
},
{
  id: "atracurium", name: "Atracurium", cls: "rel", year: 1981, yearIs: "first patients reported", who: "J. B. Stenlake", status: "use",
  one: "Atracurium is a muscle relaxant that breaks down by itself in the body.",
  body: "J. B. Stenlake and four colleagues designed it around a reaction that breaks the molecule down. The reaction, called Hofmann elimination, needs no enzyme and runs at the body’s normal acidity. So the block lasts about as long in patients whose kidneys or liver work badly.\n\nR. Hughes and D. J. Chapple tested it in cats, dogs and monkeys. A report on anesthetized people followed in 1981. The block wore off quickly by itself, and [[drug-neostigmine|neostigmine]] could reverse it. [[drug-sugammadex|Sugammadex]] does not work on it, because that drug binds only steroid relaxants.",
  works: "Atracurium competes with acetylcholine for the receptors on muscle, so the nerve’s signal does not get through.",
  dose: "To start, 0.4 to 0.5 mg/kg by vein for most patients, which allows a breathing tube after 2 to 2.5 minutes. That lasts 20 to 35 minutes.",
  spec: { family: "Benzylisoquinoline", made: "J. B. Stenlake and colleagues", aka: "Tracrium", firstPatient: "Earliest found: a report in February 1981", maker: "Hospira (2021 label)", who: "Listed in 2025", route: "Intravenous", formula: "C53H72N2O12+2", form: "Given as the besylate salt. The positive ion is drawn. It is a mixture of ten isomers, so the drawing shows no wedges." },
  sources: ["fisherAtr", "stenlake83", "labAtr", "hughesAtr", "payne", "neoSug", "miller", "obTracrium", "whoEml", "pc47319"]
},
{
  id: "propofol", name: "Propofol", cls: "ind", year: 1986, yearIs: "approved", who: "John (Iain) Glen", status: "use",
  one: "Propofol is a white emulsion that puts patients to sleep in about 40 seconds.",
  body: "[[person-glen|Iain Glen]], a vet at the drug company ICI, showed in 1973 that it worked in animals. It barely dissolves in water, so the first version used a castor oil product, as [[drug-althesin|Althesin]] did. In 1979, with doubts about that version, a meeting at the company voted by five to four to go on.\n\nThe final version is an emulsion of soybean oil, with purified fats from egg. Britain approved it in 1986 and the United States in 1989. It often lowers the blood pressure. Shared vials of it spread hepatitis C at a clinic in [[case-las-vegas|Las Vegas]], and [[case-jackson|Michael Jackson]] died of it in 2009.",
  works: "Propofol strengthens the effect of GABA, the main signal that quiets nerve cells. Another sedative, [[drug-dexmedetomidine|dexmedetomidine]], is used for patients on a ventilator, who can be woken from it easily.",
  dose: "To start anesthesia in a healthy adult under 65, 2 to 2.5 mg/kg by vein. To keep the patient asleep, 100 to 200 mcg/kg each minute.",
  spec: { maker: "ICI", approvals: "Britain, 1986 and United States, 1989", route: "Intravenous", aka: "Diprivan", family: "Alkylphenol", made: "First seen to work, in mice, May 1973", firstPatient: "Kay and Rolly, Belgium, 1977", who: "Listed in 2025", formula: "C12H18O" },
  sources: ["labPro", "las", "glenEssay", "mmwrVegas", "murrayCourt", "labDex", "weerink17", "glenBio", "whoEml", "pc4943"]
},
{
  id: "sevoflurane", name: "Sevoflurane", cls: "vol", year: 1990, yearIs: "approved in Japan", who: "Bernard Regan", status: "use",
  one: "Sevoflurane is mild enough to the airway for children to breathe it to sleep.",
  body: "Japan approved it first, on January 23, 1990. The United States followed in June 1995. It has no sharp smell, and [[drug-isoflurane|isoflurane]] does.\n\nIt leaves the blood quickly, so patients wake soon after it is turned off. In 2023 the WHO added it to the lists of essential medicines for adults and for children. The committee noted that it warms the climate less than [[drug-halothane|halothane]] and isoflurane. [[person-eger|Edmond Eger]] worked on early studies of it in people.",
  works: "Drugs of this kind strengthen GABA, which quiets nerve cells, or block NMDA receptors, which excite them.",
  dose: "To keep a patient asleep, 0.5% to 3% of the gas breathed. Its [[slang|MAC]] at the age of 40 is 2.1% in oxygen.",
  spec: { approvals: "Japan, 1990 and United States, 1995", mac: "2.1% at age 40", bloodGas: "0.63 to 0.69", route: "Inhaled", aka: "Ultane", family: "Organohalogen compound", made: "Early 1970s", firstPatient: "Earliest found: six volunteers, reported in February 1981", maker: "AbbVie, under license from Maruishi", who: "Listed in 2025", gwp: "195", formula: "C4H3F7O" },
  sources: ["labSev", "whoSevo", "labIso", "who23", "lEger", "chirality", "sevoRev", "holaday", "whoEml", "gwpUba", "pc5206"]
},
{
  id: "desflurane", name: "Desflurane", cls: "vol", year: 1992, yearIs: "approved in the United States", who: "Edmond Eger and others", status: "lim",
  one: "Desflurane has been restricted in the European Union since January 1, 2026.",
  body: "The United States approved it in 1992. [[person-eger|Edmond Eger]] worked on early studies of it in people. It dissolves very little in blood, so patients wake quickly. It boils at 22.8°C, close to room temperature, and needs a vaporizer of its own. It should not be used to put children to sleep, unlike [[drug-sevoflurane|sevoflurane]].\n\nA kilogram of it warms the planet as much as 2.5 tonnes of carbon dioxide. A European regulation now allows it only when there is a medical reason.",
  dose: "To keep an adult asleep, 2.5% to 8.5% of the gas breathed.",
  spec: { approvals: "United States, 1992", bloodGas: "0.424", route: "Inhaled", aka: "Suprane", family: "Halogenated ether", firstPatient: "Earliest found: volunteers, reported in January 1990", maker: "Baxter", who: "Not on the 2025 list", mac: "5.72%", gwp: "2,590", left: "Limited in the European Union because it warms the climate", formula: "C3H2F6O", form: "A mixture of two mirror image forms, so the drawing shows no wedges." },
  sources: ["desg", "labDes", "lEger", "jonesDes", "whoEml", "macTable", "gwpUba", "pc42113"]
},
{
  id: "rocuronium", name: "Rocuronium", cls: "rel", year: 1994, yearIs: "approved", who: "Organon", status: "use",
  one: "Rocuronium is a muscle relaxant that the FDA approved on March 17, 1994.",
  body: "Organon brought it to market as Zemuron. In 1988 William Bowman’s group in Glasgow tested weaker versions of [[drug-pancuronium|pancuronium]] and [[drug-vecuronium|vecuronium]] in cats. The weaker ones started to work faster. In a study of 99 patients and five relaxants, only [[drug-sux|succinylcholine]] was faster than rocuronium.\n\nA Cochrane review pooled 50 trials with 4,151 people. Succinylcholine gave better conditions for placing a breathing tube. The difference disappeared at a higher dose of rocuronium. Succinylcholine also wears off sooner, but [[drug-sugammadex|sugammadex]] can now reverse rocuronium quickly.",
  works: "Rocuronium blocks the receptors that acetylcholine would use to make a muscle contract.",
  dose: "To place a breathing tube, 0.6 mg/kg by vein. That gives about 31 minutes of relaxation, with a range from 15 to 85. For a rapid sequence induction, 0.6 to 1.2 mg/kg.",
  spec: { family: "Aminosteroid", approvals: "United States, March 17, 1994", maker: "Organon", route: "Intravenous", aka: "Zemuron", firstPatient: "Earliest found: Wierda and colleagues, April 1990", who: "Not on the 2025 list", formula: "C32H53N2O4+", form: "Given as the bromide salt. The positive ion is drawn." },
  sources: ["dfZem", "labRoc", "bowman88", "kopman99", "coch", "neoSug", "labSug", "wierdaRoc", "whoEml", "pc441290"]
},
{
  id: "remifentanil", name: "Remifentanil", cls: "opi", year: 1996, yearIs: "approved", who: "Glaxo Wellcome", status: "use",
  one: "Remifentanil is an opioid whose effect fades within 5 to 10 minutes of stopping it.",
  body: "A team at Glaxo Wellcome discovered it, and the FDA approved it in 1996. Enzymes in the blood and tissues break it down. Other opioids depend on an organ to remove them. After it is stopped, the level in the blood halves in about 3.2 minutes in healthy adults.\n\nThe pain relief ends as fast as the drug does, so the label calls for another painkiller before it is stopped. Trials disagree on whether it causes more nausea than [[drug-fentanyl|fentanyl]] or less. The same laboratory went on to start work on [[drug-remimazolam|remimazolam]].",
  works: "Remifentanil switches on opioid receptors, which dulls pain and slows breathing.",
  dose: "To start anesthesia in adults, 0.5 to 1 mcg/kg each minute by infusion, with another anesthetic. The rate is lowered once the breathing tube is in.",
  spec: { family: "Opioid, a 4-anilidopiperidine", approvals: "United States, 1996", aka: "Ultiva", firstPatient: "Earliest found: 24 surgical patients, reported in November 1993", maker: "Glaxo Wellcome", who: "Not on the 2025 list", formula: "C20H28N2O5", form: "Given as the hydrochloride salt. The base is drawn." },
  sources: ["dcUlt", "remi", "remif", "westRemi", "whoEml", "pc60815"]
},
{
  id: "ropivacaine", name: "Ropivacaine", cls: "loc", year: 1996, yearIs: "approved", who: "Bo af Ekenstam", status: "use",
  one: "Ropivacaine is a local anesthetic that is less toxic to the heart than bupivacaine.",
  body: "Bo af Ekenstam made it at Bofors in Sweden along with [[drug-bupivacaine|bupivacaine]]. Astra took the other two drugs of the family but did not want this one. A Norwegian firm, Apothekernes Laboratorium, bought the rights. It asked for the name propivacaine, and the WHO chose ropivacaine.\n\nThe interest in it grew after [[case-albright|the reports of cardiac arrest]] with bupivacaine. It is one of two mirror-image forms of the molecule, where bupivacaine is a mixture of both. It also weakens the muscles less. The United States approved it in 1996.",
  works: "Ropivacaine keeps sodium out of nerve cells, so they cannot pass on their signals.",
  dose: "For surgery with an epidural in the lower back, 75 to 150 mg as the 0.5% solution.",
  spec: { approvals: "United States, 1996", aka: "Naropin", family: "Amide local anesthetic", made: "1957", firstPatient: "Earliest found: 12 volunteers, reported in November 1989", maker: "AstraZeneca (Naropin)", who: "Not on the 2025 list", route: "Epidural, nerve block and infiltration", formula: "C17H26N2O", form: "Given as the hydrochloride salt. The base is drawn. It is a single mirror image form, shown by the wedge." },
  sources: ["ropi", "flaten", "csaBupi", "dmNar", "ropiSynth", "scottRopi", "whoEml", "pc175805"]
},
{
  id: "rapacuronium", name: "Rapacuronium", cls: "rel", year: 1999, yearIs: "approved", who: "Organon", status: "gone",
  one: "Rapacuronium was withdrawn in 2001 after patients died of spasm of the airways.",
  body: "It was sold in the United States as Raplon. It was proposed as a replacement for [[drug-sux|succinylcholine]] when a breathing tube has to go in quickly. Some patients had bronchospasm, in which the muscle around the airways tightens, and some of them died. The company said in a letter dated March 27, 2001, that it was taking back every batch. In 2012 the FDA announced that it was withdrawing the approval.\n\nA group at Columbia University looked for the cause. In 2003 they reported that the drug binds one type of receptor in the airways, M2, more tightly than another, M3. They proposed that this makes the nerves release more acetylcholine, which tightens the airway muscle. US regulations list the drug, like [[drug-methoxyflurane|methoxyflurane]], among those withdrawn for reasons of safety or effectiveness.",
  works: "Rapacuronium belonged to the relaxants that block the muscle’s receptors without setting them off first.",
  dose: "For placing a breathing tube, 1.5 mg/kg in a trial in 1999.",
  spec: { family: "Aminosteroid", approvals: "United States, August 1999", maker: "Organon", left: "Bronchospasm", aka: "Raplon", firstPatient: "Earliest found: Wierda and colleagues, September 1993", who: "Not on the 2025 list", formula: "C37H61N2O4+", form: "Given as the bromide salt. The positive ion is drawn." },
  sources: ["frRapa", "rapaMech", "rapaTrachea", "cfrWithdrawn", "rapaPK", "flemingRap", "bartkowski", "wierdaRap", "whoEml", "pc5311399"]
},
{
  id: "dexmedetomidine", name: "Dexmedetomidine", cls: "oth", year: 1999, yearIs: "approved", who: "Abbott", status: "use",
  one: "Dexmedetomidine is a sedative from which patients wake easily.",
  body: "It came from Farmos, a company in Finland that later merged with Orion. Six healthy men had received it by 1991. The FDA approved it in 1999. At first it was only for adults in intensive care, for up to 24 hours.\n\nIt has little effect on breathing, but it can slow the heart and lower the blood pressure. In a British trial, patients on a ventilator who got it needed 80% less [[drug-midazolam|midazolam]] and 50% less [[drug-morphine|morphine]]. Healthy volunteers who got it needed less [[drug-isoflurane|isoflurane]].",
  works: "Dexmedetomidine causes sedation by acting on alpha-2 receptors in the brain. It puts people to sleep through a part of the brain stem called the locus coeruleus.",
  dose: "For adults on a ventilator, 1 mcg/kg by vein over 10 minutes, then 0.2 to 0.7 mcg/kg an hour. For adults having a procedure, the same start, then usually 0.6 mcg/kg an hour.",
  spec: { family: "Alpha-2 agonist", approvals: "United States, 1999", aka: "Precedex", made: "Farmos in Finland, from a drug it patented in 1981", firstPatient: "Earliest found: six volunteers, reported in February 1991", maker: "Orion, and Hospira in the United States", who: "Not on the 2025 list", route: "Intravenous", formula: "C13H16N2", form: "Given as the hydrochloride salt. The base is drawn. It is a single mirror image form, shown by the wedge." },
  sources: ["weerink17", "dexHist", "karhu", "fdaDex", "vennDex", "khanDex", "labDex", "naltHist", "whoEml", "pc5311068"]
},
{
  id: "sugammadex", name: "Sugammadex", cls: "rev", year: 2008, yearIs: "approved in Europe", who: "Anton Bom", status: "use",
  one: "Sugammadex reverses rocuronium by wrapping around the molecule.",
  body: "After [[drug-rocuronium|rocuronium]] went on sale, doctors asked whether it affected other kinds of muscle. Anton Bom, at Organon in Scotland, thought that ring-shaped sugar molecules called cyclodextrins would bind to it. The first batch of sugammadex was made in March 1999. The European Union approved it in 2008.\n\nThe FDA turned it down that year over allergic reactions, and again in 2013 and 2015 over how the follow-up studies were run. Approval came on December 16, 2015.",
  works: "A sugammadex molecule surrounds a molecule of rocuronium or [[drug-vecuronium|vecuronium]], and the relaxant can no longer reach the muscle. It does not work on [[drug-atracurium|atracurium]] and its relatives.",
  dose: "When the muscles have begun to recover, 2 mg/kg by vein. For a deeper block, 4 mg/kg. To reverse a large dose of rocuronium just after it was given, 16 mg/kg.",
  spec: { family: "Modified cyclodextrin", made: "March 1999, first batch", firstPatient: "Volunteers, published in 2005", approvals: "European Union, 2008 and United States, December 16, 2015", maker: "Organon, later Merck", aka: "Bridion, Org 25969", who: "Not on the 2025 list", route: "Intravenous", formula: "C72H112O48S8", form: "Given as a sodium salt. The acid is drawn, laid out as an open ring of eight sugars." },
  sources: ["neoSug", "labSug", "apsfSug", "whoEml", "pc6918585"]
},
{
  id: "remimazolam", name: "Remimazolam", cls: "ben", year: 2020, yearIs: "approved in the US", who: "Glaxo Wellcome, Paion", status: "use",
  one: "Remimazolam is a sedative for short procedures that the FDA approved in July 2020.",
  body: "The team at Glaxo Wellcome that discovered [[drug-remifentanil|remifentanil]] began the work in the late 1990s. They wanted a sedative with a short and predictable effect. The company shelved the project for strategic reasons. Smaller firms took it up, and the German company Paion bought one of them, CeNeS, in 2008.\n\nIt behaves like [[drug-midazolam|midazolam]], but patients recover sooner. Japan and South Korea approved it for general anesthesia.",
  works: "Remimazolam binds to the benzodiazepine site on GABA-A receptors in the brain. Enzymes in the tissues break it down, and flumazenil can reverse it.",
  dose: "To start sedation in most adults, 5 mg by vein over one minute. To keep it going, 2.5 mg over 15 seconds when needed. For patients with serious illness, 2.5 to 5 mg to start.",
  spec: { family: "Ester benzodiazepine", approvals: "United States, July 2020", aka: "Byfavo, CNS 7056", made: "Glaxo Wellcome, late 1990s", firstPatient: "Healthy volunteers, 2008", maker: "Paion, and Acacia Pharma in the United States", who: "Not on the 2025 list", route: "Intravenous", formula: "C21H19BrN4O2", form: "Given as the besylate salt. The base is drawn. It is a single mirror image form, shown by the wedge." },
  sources: ["dcBya", "remi", "labBya", "whoEml", "pc9867812"]
},
{
  id: "suzetrigine", name: "Suzetrigine", cls: "oth", year: 2025, yearIs: "approved", who: "Vertex", status: "use",
  one: "Suzetrigine is a painkiller that blocks a sodium channel in nerves outside the brain.",
  body: "The FDA approved it on January 30, 2025, for moderate to severe acute pain in adults. It was the first drug of its class. Vertex makes it, and it comes as a tablet.\n\nIt was tested after two operations, a tummy tuck and the removal of bunions. In both trials it worked better than a placebo. The most common side effects were itching and muscle spasms. It is not an opioid, as [[drug-morphine|morphine]] and [[drug-fentanyl|fentanyl]] are.",
  works: "Suzetrigine blocks one sodium channel, NaV1.8, that nerves use to send pain signals.",
  dose: "100 mg by mouth at first, then 50 mg every 12 hours. It has not been studied for longer than 14 days.",
  spec: { approvals: "United States, January 30, 2025", maker: "Vertex", route: "By mouth", aka: "Journavx", family: "Sodium channel blocker", made: "Vertex, 2021", who: "Not on the 2025 list", formula: "C21H20F5N3O4", form: "A single isomer with four fixed centers, shown by the wedges." },
  sources: ["labSuz", "fdaJour", "suzSynth", "whoEml", "pc156445116"]
},
{
  id: "cipepofol", name: "Cipepofol", cls: "ind", year: 2026, yearIs: "approved in the US", who: "Haisco", status: "use",
  one: "Cipepofol is a relative of propofol that hurts less at the injection site.",
  body: "Haisco Pharmaceutical Group of Chengdu, China, developed it. China approved it in 2020. The FDA followed on May 29, 2026, under the name Cypsedo. It is approved in the United States for starting general anesthesia in adults who are having surgery. Like propofol, it acts on the GABA-A receptor in the brain.\n\nA trial published in 2024 compared it with [[drug-propofol|propofol]] in 251 people. General anesthesia was induced in 97.0% of those given cipepofol and 97.6% of those given propofol. Pain at the injection site affected 18% with cipepofol and 77% with propofol. An earlier trial of 129 people, who also received [[drug-rocuronium|rocuronium]] and [[drug-remifentanil|remifentanil]], found 8% and 21%.",
  works: "Cipepofol strengthens the effect of GABA, which quiets nerve cells, as [[drug-propofol|propofol]] does.",
  dose: "To start anesthesia in a trial published in 2023, 0.4 mg/kg by vein.",
  spec: { family: "Phenol derivative", approvals: "China, 2020 and United States, May 29, 2026", maker: "Haisco Pharmaceutical Group", aka: "Cypsedo, ciprofol, HSK3486", who: "Not on the 2025 list", route: "By injection, as an emulsion", formula: "C14H20O", form: "A single mirror image form, shown by the wedge." },
  sources: ["xtalks", "ganCip", "liangCip", "dcCyp", "whoEml", "pc86301664"]
}
];

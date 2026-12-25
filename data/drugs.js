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
// House rules: history and reference only. No doses. Every claim needs a source.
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
  disagree: "Hektoen International credits Hanaoka with the name Tsusensan. Matsuki found no instance of it in documents from the Edo period.",
  spec: { family: "Herbal general anesthetic", firstPatient: "Kan Aiya, 1804", origin: "Japan", route: "Oral", replacedBy: "[[drug-ether|Ether]]", left: "Slow onset and poor control of the depth of anesthesia", aka: "Tsusensan" },
  sources: ["jsaHistory", "rscWilkinson", "matsuki1804", "izuo1804", "siLong", "matsukiName", "hektHanaoka"]
},
{
  id: "morphine", name: "Morphine", cls: "opi", year: 1805, yearIs: "letter on the discovery", who: "Friedrich Sertürner", status: "use",
  one: "Friedrich Sertürner, a German apprentice pharmacist, isolated morphine from opium.",
  body: "He reported the discovery in letters to a pharmacy journal in 1805 and 1806. The early name, morphium, came from Morpheus, the Greek god of dreams. In 1817 the French chemist Gay-Lussac proposed the name morphine.\n\nThe hypodermic needle and syringe brought morphine into wide use nearly 50 years after its isolation. It became the standard for comparing new opioids for pain after surgery. In 1997 a team from Ferrara reported a trial of morphine and [[drug-fentanyl|fentanyl]] for cesarean sections. The patients had spinal anesthesia with [[drug-bupivacaine|bupivacaine]]. The two opioids gave similar pain relief during surgery, but morphine gave better relief afterward.",
  disagree: "The Australian Society of Anaesthetists dates the isolation to 1804. Hamilton and Baskett give 1805.",
  spec: { family: "Opioid, an alkaloid from opium", made: "Isolated in 1804 or 1805", origin: "Opium", who: "Listed in 2025", route: "Oral, intravenous, epidural, spinal and nasal", aka: "Morphium" },
  sources: ["asa", "morphineLetters", "morphinePast", "sibilla1997", "who25"]
},
{
  id: "ether", name: "Diethyl ether", cls: "vol", year: 1842, yearIs: "Long’s operation on Venable", who: "Crawford Long", status: "lim",
  one: "James Venable had two growths removed under ether in 1842.",
  body: "[[person-long|Crawford Long]] took the first from Venable’s neck on March 30 in Jefferson, Georgia. Long removed the second on June 6. He waited until 1849 to publish his account.\n\nBy then [[person-morton|William Morton]] had demonstrated ether at Massachusetts General Hospital. On October 16, 1846, John Warren operated on another patient’s neck.\n\nEther remained the standard general anesthetic into the 1960s. Newer drugs such as [[drug-halothane|halothane]] caught fire less readily and caused less vomiting after surgery. A 2025 review still reported some use of ether in poorer countries because it cost so little.",
  disagree: "Chang and colleagues date the discovery of ether anesthesia to 1846. The Australian Society of Anaesthetists’ timeline lists a dental case as early as January 1842.",
  spec: { family: "Nonhalogenated ether", made: "Valerius Cordus recorded a synthesis in 1540", firstPatient: "Miss Hobbie, dental extraction attributed to January 1842", route: "Inhalation", replacedBy: "Halothane and other inhaled agents", left: "Risk of explosion", aka: "Ethoxyethane, sulfuric ether", bloodGas: "12.1" },
  sources: ["siLong", "asa", "changEther", "chirality"]
},
{
  id: "nitrous", name: "Nitrous oxide", cls: "vol", year: 1844, yearIs: "Wells’s tooth extraction", who: "Horace Wells, John Riggs, Gardner Quincy Colton", status: "use",
  one: "On December 11, 1844, the dentist Horace Wells had a molar pulled under nitrous oxide.",
  body: "The day before, [[person-wells|Wells]] had seen Gardner Quincy Colton give a public demonstration of the gas in Hartford, Connecticut. One of the participants bruised his legs and seemed untroubled. For the extraction, Colton gave the gas and John Riggs pulled the tooth.\n\n[[drug-ether|Ether]] and [[drug-chloroform|chloroform]] soon overshadowed nitrous oxide. In 1863 Colton popularized it in dentistry. Dentists still use it to sedate children.\n\nIn 2025 the World Health Organization expressed a preference for cylinders where patients receive care. Leaks from central pipes waste gas and contribute to greenhouse gas emissions.",
  disagree: "Huang and Johnson date the isolation of nitrous oxide to 1772. The Australian Society of Anaesthetists dates Joseph Priestley’s first preparation to 1773.",
  spec: { made: "Joseph Priestley, 1772 or 1773", firstPatient: "Dental use documented for Horace Wells, December 11, 1844", who: "Listed since 1977, children’s list since 2007", route: "Inhaled", aka: "Laughing gas", mac: "104%", bloodGas: "0.47" },
  sources: ["asa", "n2o", "who25"]
},
{
  id: "chloroform", name: "Chloroform", cls: "vol", year: 1847, yearIs: "Simpson’s trial", who: "James Young Simpson", status: "gone",
  one: "[[person-simpson|James Young Simpson]] tried chloroform on himself on November 4, 1847.",
  body: "That month the Edinburgh obstetrician began using it to relieve the pain of childbirth. On January 28, 1848, [[case-greener|Hannah Greener]] died under chloroform during an operation on a toenail. She was fifteen.\n\nDoctors disagreed about the deaths. Some blamed the effect on breathing alone. Others suspected a direct effect on the heart. British commissions investigated from 1864 to 1910 without settling the question. In 1911 Alfred Goodman Levy showed in animals that chloroform could disrupt the heart’s rhythm.\n\n[[person-waters|Ralph Waters]] tried unsuccessfully to bring chloroform back in 1947.",
  spec: { family: "Organohalogen compound", made: "1831, Samuel Guthrie in the United States and Eugène Soubeiran in France", maker: "Duncan and Flockhart of Edinburgh supplied Simpson", route: "Inhalation", left: "Safer alternatives became available", aka: "Trichloromethane" },
  sources: ["wawersik", "asa", "chirality", "atsdrChloroform"]
},
{
  id: "cocaine", name: "Cocaine", cls: "loc", year: 1884, yearIs: "eye surgery", who: "Carl Koller", status: "lim",
  one: "Carl Koller used cocaine to numb the eye for glaucoma surgery in Vienna in 1884.",
  body: "[[person-koller|Koller]] had tested it on a frog’s eye and on his own. The operation took place on September 11. The patient reported no pain. In 1898 [[person-bier|August Bier]] used cocaine for spinal anesthesia.\n\n[[drug-procaine|Procaine]] later overtook cocaine as a local anesthetic. In nasal surgery, cocaine both numbs the lining of the nose and narrows nearby blood vessels. The surgeon sees more clearly through a scope because there is less bleeding. The FDA approved a nasal solution called Goprelto on December 14, 2017. The label lists cocaine as a Schedule II controlled substance.",
  disagree: "The Australian Society of Anaesthetists dates Richard Willstätter’s synthesis to 1898. Drake and Scott date his first total synthesis to 1901.",
  spec: { family: "Ester local anesthetic", made: "Total synthesis, Richard Willstätter, 1901 according to Drake and Scott", firstPatient: "Koller’s first glaucoma patient, September 11, 1884", approvals: "United States, Goprelto, December 14, 2017", maker: "Genus Lifesciences (Goprelto)", origin: "Coca leaves", route: "Nasal (Goprelto)", aka: "Goprelto (cocaine hydrochloride)" },
  sources: ["asa", "greshamLocal", "redmanCoc", "cocNow", "gopApproval", "gopLabel", "drakeCoc"]
},
{
  id: "procaine", name: "Procaine", cls: "loc", year: 1905, yearIs: "first clinical use", who: "Alfred Einhorn, Heinrich Braun", status: "lim",
  origin: "Germany",
  one: "Procaine was the local anesthetic sold as Novocain.",
  body: "In 1898 the chemist Alfred Einhorn began looking for an alternative to [[drug-cocaine|cocaine]]. He developed procaine from benzocaine. The German surgeon Heinrich Braun first used it in patients in 1905.\n\nIn 1908 [[person-bier|August Bier]] used procaine for intravenous regional anesthesia, numbing part of the body through a vein. The technique still bears his name. The effect wore off quickly and the drug was unstable. Procaine remained the leading local anesthetic until [[drug-lidocaine|lidocaine]] went on sale in 1948.",
  disagree: "The Australian Society of Anaesthetists dates the development of procaine to 1899. The Royal Society of Chemistry puts its discovery in 1904. Astor and Ole Reigstad date the synthesis to 1905.",
  spec: { family: "Ester local anesthetic", made: "Disputed", origin: "Munich, Germany", firstPatient: "First clinical use by Heinrich Braun, 1905", approvals: "Germany, Procain mibe, January 12, 2004", route: "Injection", aka: "Novocain, Novocaine", replacedBy: "[[drug-lidocaine|Lidocaine]] in most uses" },
  sources: ["reigstadLocal", "einhornHall", "rscProcaine", "asa", "holmdahl", "einhornUS", "procainDE"]
},
{
  id: "cyclopropane", name: "Cyclopropane", cls: "vol", year: 1930, yearIs: "Waters’s first patient", who: "Ralph Waters", status: "gone",
  one: "Ralph Waters ran out of cyclopropane after treating a few patients in 1930 and had to wait until 1933 for more.",
  body: "In June 1929 [[person-waters|Waters]] heard Velyien Henderson present a paper on cyclopropane in Montreal. Henderson’s coauthor was George Lucas, a chemist he had hired in 1927. In October 1933 Waters invited the Anaesthetists Travel Club to see a demonstration. [[person-griffith|Harold Griffith]] attended and later introduced the gas in Canada.\n\nPatients went under quickly and woke up quickly. Like [[drug-ether|ether]], cyclopropane caused [[case-explosion|operating room explosions]]. It still saw occasional use in children in the 1980s.",
  disagree: "The Australian Society of Anaesthetists dates the first patient to October 1930. Delia Gavrus gives August 19. On August 20 Waters sent Henderson records of three patients who had already received the gas.\n\nThe society gives 1881 for August von Freund’s discovery. Gavrus dates his first synthesis to 1882.",
  spec: { family: "Hydrocarbon", made: "August von Freund, 1882 according to Gavrus", firstPatient: "August 19, 1930, according to Gavrus", route: "Inhaled", left: "Risk of explosion", bloodGas: "0.55" },
  sources: ["gavrusCyclo", "lucasCyclo", "bokochCyclo", "fireMac", "asa", "chirality"]
},
{
  id: "thiopental", name: "Thiopental", cls: "ind", year: 1934, yearIs: "first clinical use", who: "Ralph Waters, John Lundy", status: "lim",
  one: "For more than fifty years, thiopental was the leading drug for starting general anesthesia.",
  body: "On March 8, 1934, [[person-waters|Ralph Waters]] used it at the University of Wisconsin. Three months later John Lundy began a trial at the Mayo Clinic. Abbott Laboratories supplied the drug. Lundy reported his results in 1935. The Wisconsin team published a year later.\n\n[[drug-propofol|Propofol]] largely displaced thiopental because patients recovered faster. In a German survey, the three most common drugs for starting general anesthesia for cesarean sections were propofol, thiopental and [[drug-ketamine|ketamine]].",
  disagree: "Alistair McKenzie dates the synthesis of thiopental to 1932. The Australian Society of Anaesthetists gives 1934.",
  spec: { family: "Barbiturate", made: "Volwiler and Tabern, 1932 or 1934", firstPatient: "March 8, 1934, University of Wisconsin", maker: "Abbott Laboratories", who: "Alternative to propofol, 2025", route: "Intravenous", origin: "Sulfur derivative of pentobarbital", replacedBy: "Largely by propofol", aka: "Thiopentone, Pentothal" },
  sources: ["mayoCentury", "asa", "barbHistory", "chirality", "helmerCS", "mckenzieHistory", "who25", "las"]
},
{
  id: "trichloroethylene", name: "Trichloroethylene", cls: "vol", year: 1935, yearIs: "clinical series published", who: "Cecil Striker and colleagues", status: "gone",
  one: "Trichloroethylene was an industrial degreaser that also relieved pain in labor.",
  body: "Cecil Striker and colleagues reported more than 300 uses for pain relief or anesthesia in a 1935 paper. Imperial Chemical Industries made the anesthetic under the name Trilene. During the Second World War British anesthetists favored it because it did not catch fire. Both [[drug-ether|ether]] and [[drug-cyclopropane|cyclopropane]] had caused fires or explosions.\n\nIn 1955 a Trilene inhaler won approval for use by midwives. The certification still stood in 1974. Use in childbirth fell as portable [[drug-nitrous|nitrous oxide]] inhalers became available.",
  disagree: "The Science Museum Group dates the introduction of Trilene as an anesthetic to 1934. A 1953 review dates its introduction in Britain to 1940. The Association of Anaesthetists credits Christopher Langton Hewer and gives 1941.",
  spec: { family: "Organohalogen compound", made: "Fischer, 1864", maker: "Imperial Chemical Industries", route: "Inhaled", replacedBy: "Nitrous oxide in childbirth", left: "Slow onset and recovery", aka: "Trilene" },
  sources: ["watersTri", "smgTri", "strikerTri", "asa", "fireMac", "smgInhaler", "brTri", "aagbiHewer", "chirality", "rscWilkinson"]
},
{
  id: "curare", name: "Tubocurarine", cls: "rel", year: 1935, yearIs: "isolated", who: "Harold King", status: "gone",
  one: "Harold King isolated tubocurarine in 1935 from a London museum’s sample of curare.",
  body: "In 1942 [[person-griffith|Harold Griffith and Enid Johnson]] used a curare extract called Intocostrin to relax a patient’s muscles during surgery in Montreal. Johnson gave it during an operation to remove the appendix. The two then used curare regularly at the Homeopathic Hospital.\n\nTubocurarine could cause a fall in blood pressure. In 1967 Baird and Reid reported on a newer muscle relaxant, [[drug-pancuronium|pancuronium]]. It lasted about as long as tubocurarine and caused fewer problems with the circulation.",
  disagree: "The Canadian Anesthesiologists’ Society credits Griffith and Johnson with the first use of curare during anesthesia. Wilkinson describes seven patients who received curare in London in 1928.",
  spec: { family: "Curare alkaloid", made: "Isolated in 1935", firstPatient: "Clinical use reported by Ranyard West, 1935", origin: "Curare", left: "Fell out of use as safer muscle relaxants became available", aka: "d-Tubocurarine, dTc" },
  sources: ["asa", "casGriffith", "gillLetters", "mcgJohnson", "mossTubocurarine", "miller", "deCaux", "bowmanBlock", "oldRelaxants"]
},
{
  id: "neostigmine", name: "Neostigmine", cls: "rev", year: 1931, yearIs: "first made", who: "John Aeschlimann, Marc Reinert", status: "use",
  one: "The brake pedal for curare.",
  body: "It is a synthetic cousin of physostigmine, the poison in the ordeal bean of Old Calabar, where eating one was a trial and the verdict was quick. It blocks the enzyme that clears acetylcholine, so the muscle gets its messages again. Mary Walker showed what it could do for myasthenia gravis in 1935. It brought [[person-smith|Scott Smith]] back in 1946, and it stayed the standard way to undo a relaxant until [[drug-sugammadex|sugammadex]] turned up.",
  sources: ["aesch", "proud", "lWalker", "cur", "suzuki"]
},
{
  id: "lidocaine", name: "Lidocaine", cls: "loc", year: 1944, yearIs: "clinical trials began", who: "Nils Löfgren, Bengt Lundqvist, Torsten Gordh", status: "use",
  origin: "Sweden",
  firm: "Astra",
  one: "A bitter substance in barley led chemists in Sweden to lidocaine.",
  body: "The substance was gramine. When Holger Erdtman tasted it, his mouth went numb. After several changes to the molecule, Nils Löfgren and Bengt Lundqvist found a compound that lasted longer than [[drug-procaine|procaine]]. They called it LL30 after their initials.\n\nTorsten Gordh had trained with [[person-waters|Ralph Waters]] in Madison. In 1944 he began three years of trials with medical students and surgical patients. Astra called the drug Xylocain. Sales began in 1948. On November 19 that year, the FDA approved it as Xylocaine.",
  disagree: "Lee and Schraag date the first synthesis of lidocaine to 1942. The Australian Society of Anaesthetists gives 1943.",
  spec: { family: "Amide local anesthetic", made: "1942 or 1943", origin: "Stockholm, Sweden", firstPatient: "Clinical trials in 1944", approvals: "Sweden, 1948 and United States, November 19, 1948", maker: "Astra", who: "Listed in 2025", route: "Injection, topical", aka: "Lignocaine, Xylocain, Xylocaine, LL30" },
  sources: ["reigstadLocal", "lakar", "holmdahl", "fdaXylo", "leeLido", "asa", "who25"]
},
{
  id: "xenon", name: "Xenon", cls: "vol", year: 1951, yearIs: "first patient", who: "Stuart Cullen", status: "lim",
  one: "The perfect gas, priced accordingly.",
  body: "Two years earlier an ether explosion in Iowa, blamed on a pair of wool pants, had hurt a patient and an anesthetist. Cullen went looking for a gas that could not burn, and a noble gas cannot. It works fast, clears fast, is kind to the heart and does not warm the planet. It is also so scarce that a single two-hour case costs hundreds of dollars in gas.",
  sources: ["iowaXe", "xenon"]
},
{
  id: "sux", name: "Succinylcholine", cls: "rel", year: 1951, yearIs: "introduced", who: "Daniel Bovet and others", status: "use",
  one: "Everyone complains about it. Everyone keeps it in the drawer.",
  body: "Reid Hunt and René Taveau made it in 1906 and did not notice that it paralyzed things. Bovet’s group in Rome worked that out in 1949, and he later got a Nobel for this and other drugs. It is the only relaxant of its kind still in use, because nothing else comes and goes so fast. The price is a list: sore muscles, a jump in potassium, and [[slang|malignant hyperthermia]] at the top. An enzyme in the blood breaks it down. In about one case in 3,000 the enzyme is not up to it, and the patient stays paralyzed long after the surgeon has gone home.",
  sources: ["wlmSux", "sux", "miller"],
  disagree: "The museum gives 1951 for the first clinical use. American accounts often give 1952, when it reached the United States."
},
{
  id: "halothane", name: "Halothane", cls: "vol", year: 1956, yearIs: "introduced", who: "Michael Johnstone", status: "lim",
  one: "It did not burn. That was enough.",
  body: "Charles Suckling made it at ICI in 1951. Johnstone brought it into practice, and [[drug-ether|ether]] and [[drug-cyclopropane|cyclopropane]] were on their way out of rich countries. Then came reports of rare, severe liver damage, and it slowly lost its place. It stayed on where it was the drug people could afford. In 2025 the WHO struck it off the essential medicines list, and gave the liver and the climate as reasons.",
  sources: ["wlm", "wlmHalo", "who23", "who25"],
  disagree: "The Wood Library-Museum’s timeline says 1956. Its halothane page says it reached British patients in 1955."
},
{
  id: "bupivacaine", name: "Bupivacaine", cls: "loc", year: 1957, yearIs: "first made", who: "Bo af Ekenstam", status: "use",
  one: "Long labors, long blocks.",
  body: "Ekenstam made it at Bofors, an explosives firm, and was his own first patient, at the dentist. His lip was still numb the next day. In a vein it can stop the heart, and for decades nobody had a good answer. In 1998 Guy Weinberg gave rats a fat emulsion, expecting it to make the poisoning worse, and it saved them. In 2006 the same trick brought back a man whose heart had been stopped for about 20 minutes.",
  sources: ["flaten", "bupi", "lipid", "killoran"]
},
{
  id: "methoxyflurane", name: "Methoxyflurane", cls: "vol", year: 1960, yearIs: "trials began", who: "Joseph Artusio, Alan Van Poznak", status: "lim",
  one: "Off the US market, on Australian ambulances.",
  body: "Dow made it in 1958 and Abbott sold it as Penthrane. It turned out to damage kidneys, and the damage grew with the dose. In 2005 the FDA ruled that it had been withdrawn for safety, so nobody could bring it back as a generic. In small inhaled amounts it is a good painkiller, and Australian ambulances have carried it for over 40 years in a tube everyone calls the green whistle.",
  sources: ["wlm", "wlmMetho", "fr", "porter", "csiro"]
},
{
  id: "fentanyl", name: "Fentanyl", cls: "opi", year: 1960, yearIs: "first made", who: "Paul Janssen", status: "use",
  one: "The operating room workhorse with the worst press in medicine.",
  body: "[[person-janssen|Paul Janssen]] made it in 1960. Robert Dripps argued against letting it into the United States, because it was so strong and so easy to abuse, and in 1968 it got in as half of a mixture. It is quick and steady on the heart, which made it the mainstay of cardiac anesthesia. The version in the news is illicit, and it began to show up on American streets in 2013. The version in the drawer is counted, signed for and locked up.",
  sources: ["comer", "hektJanssen"]
},
{
  id: "ketamine", name: "Ketamine", cls: "ind", year: 1964, yearIs: "first patient", who: "Edward Domino, Guenter Corssen", status: "use",
  one: "You are awake. You have also left.",
  body: "Calvin Stevens made it for Parke-Davis in 1962 as a gentler cousin of PCP. The first human dose came on August 3, 1964. Domino needed a word for the state it caused, and his wife supplied it: dissociative. The FDA approved it in 1970. It does not depress breathing or drop the blood pressure, and it needs no electricity, so it earns its keep in wars, disasters and hospitals with no ventilator.",
  sources: ["ket", "whoKet"]
},
{
  id: "enflurane", name: "Enflurane", cls: "vol", year: 1966, yearIs: "trials began", who: "Ross Terrell, Robert Virtue", status: "gone",
  one: "The bridge between halothane and everything after.",
  body: "Ross Terrell made it at Ohio Medical in 1963 and it reached American practice in 1972. It was popular, and it had a quirk: at high concentrations the brain’s electrical trace began to look like a seizure. True seizures were rare. The reputation was enough. [[drug-isoflurane|Isoflurane]], its own isomer, and the drugs after it took over, and it is no longer used in the United States.",
  sources: ["wlmEnfl", "wlm", "enfl", "livEnfl"]
},
{
  id: "pancuronium", name: "Pancuronium", cls: "rel", year: 1967, yearIs: "first clinical report", who: "W. L. Baird and A. M. Reid", status: "unknown",
  one: "Pancuronium is a synthetic steroid that relaxes skeletal muscle.",
  body: "Baird and Reid published their pilot study in humans in October 1967. Its effect lasted about as long as that of [[drug-curare|tubocurarine]]. Pancuronium raised the pulse and blood pressure. The liver broke down part of the drug.\n\nA single group of atoms distinguishes it from [[drug-vecuronium|vecuronium]]. Vecuronium lacks a methyl group and wears off sooner. It entered practice in the 1980s.",
  spec: { family: "Aminosteroid", approvals: "Ireland, Pavulon, licensed in 1999 and withdrawn in 2003", aka: "Pavulon" },
  sources: ["miller", "bairdPilot", "pavulonIE"]
},
{
  id: "naloxone", name: "Naloxone", cls: "oan", year: 1971, yearIs: "approved", who: "Jack Fishman, Mozes Lewenstein", status: "use",
  one: "Invented for constipation. Known for something else.",
  body: "Fishman made it in the early 1960s, moonlighting for Lewenstein’s lab, which wanted relief for the bowels of people on opioids. Nobody saw much money in it. The FDA approved it for overdose in 1971 with little fanfare, and for years it lived in operating rooms and ambulances.",
  sources: ["camp"]
},
{
  id: "althesin", name: "Althesin", cls: "ind", year: 1972, yearIs: "introduced", who: "Glaxo", status: "gone",
  one: "A good drug in a bad solvent.",
  body: "It would not dissolve in water, so it shipped in a castor oil derivative called Cremophor EL. British regulators collected 491 reports of suspected reactions. In January 1984 their committee looked again and saw no need to act. In late February Glaxo pulled it worldwide on its own. [[drug-propofol|Propofol]] nearly met the same end and was saved by changing the recipe.",
  sources: ["hansard", "kharasch", "las"]
},
{
  id: "etomidate", name: "Etomidate", cls: "ind", year: 1972, yearIs: "introduced", who: "Janssen Pharmaceutica", status: "use",
  one: "The one you reach for when the heart is failing.",
  body: "It was meant to kill fungus. Then the test animals fell asleep. It leaves the heart and blood vessels almost alone, which nothing else in its class manages. It also switches off the adrenal glands for hours. Iain Ledingham and Ian Watt noticed in 1983 that intensive care patients on long infusions were dying more often, and the infusions stopped. Now it gets one dose and a debate.",
  sources: ["etom"]
},
{
  id: "midazolam", name: "Midazolam", cls: "ben", year: 1973, yearIs: "first made", who: "Armin Walser, Hoffmann-La Roche", status: "use",
  one: "You were awake for that. You just do not remember.",
  body: "Walser wanted a Valium that would go into a needle. Midazolam dissolves in water in the vial and turns fat-loving in the body, so it goes in without burning and reaches the brain quickly. The FDA approved it in 1985. Its gift is amnesia. Patients chat through a procedure and swear later that they slept. Walser learned years later that it was being used in executions. He was not happy about it, and said so.",
  sources: ["kjzz", "reves", "apsfMid"],
  disagree: "The Anesthesia Patient Safety Foundation dates the FDA approval to 1985. KJZZ’s interview with Walser says 1984."
},
{
  id: "dantrolene", name: "Dantrolene", cls: "oth", year: 1979, yearIs: "approved", who: "Keith Ellis, Gaisford Harrison", status: "use",
  one: "The antidote nobody wants to open.",
  body: "It grew out of a drug for bladder infections, and Ellis noticed that it slackened muscle without touching the nerves. [[person-harrison|Gaisford Harrison]] in Cape Town kept pigs that got [[slang|malignant hyperthermia]], tried nearly everything on them, and found in 1975 that this worked. Until the FDA approved it in 1979, doctors made their own from crushed pills. The disease used to kill most of the people it struck. It now kills fewer than one in ten.",
  sources: ["mhausDan", "dan", "uctHarrison"]
},
{
  id: "vecuronium", name: "Vecuronium", cls: "rel", year: 1980, yearIs: "first patients reported", who: "David Savage, Organon", status: "use",
  one: "Pancuronium, minus one small thing.",
  body: "Savage’s group took a single methyl group off [[drug-pancuronium|pancuronium]]. That end of the molecule had been talking to the heart. The result left the pulse alone and wore off sooner. The first report covered 18 patients, under the name Org NC 45. The same Scottish lab later produced [[drug-rocuronium|rocuronium]], and then the drug that undoes both.",
  sources: ["crul", "nmb", "miller", "apsfSug"]
},
{
  id: "isoflurane", name: "Isoflurane", cls: "vol", year: 1981, yearIs: "released in North America", who: "Ross Terrell, Louise Speers", status: "use",
  one: "Accused of causing cancer. It was the mouse food.",
  body: "Terrell made it in 1965 and Speers worked out how to purify it. It was close to approval in 1975 when Thomas Corbett in Michigan reported liver tumors in exposed mice, and the FDA stopped everything. A bigger study with Edmond [[person-eger|Eger]] found nothing. The mouse feed had been contaminated with a flame retardant, from an accident that poisoned farms all over the state in 1973. Isoflurane came out six years late and took over anyway.",
  sources: ["isoBall", "wlmIso", "wlm"],
  disagree: "The Wood Library-Museum’s timeline gives 1972 for clinical introduction, which is about when human trials were running. Its isoflurane page gives FDA approval as 1981."
},
{
  id: "atracurium", name: "Atracurium", cls: "rel", year: 1981, yearIs: "first patients reported", who: "John Stenlake", status: "use",
  one: "It falls apart on schedule.",
  body: "Most drugs wait for the liver or the kidneys to get rid of them. Stenlake, at the University of Strathclyde with Wellcome, built one that breaks down by itself at body temperature. Age and failing organs hardly matter to it.",
  sources: ["nmb", "payne", "miller"]
},
{
  id: "propofol", name: "Propofol", cls: "ind", year: 1986, yearIs: "approved", who: "John (Iain) Glen", status: "use",
  one: "The white one.",
  body: "[[person-glen|Iain Glen]], a vet at ICI, showed that it worked in animals in 1973. The first formula used the same solvent as [[drug-althesin|Althesin]], caused the same reactions and had to be scrapped. The company voted to carry on by five to four. His team rebuilt it as an emulsion of soybean oil, which is why it looks like milk. Britain got it in 1986 and the United States in 1989.",
  sources: ["las", "jci", "glenBio"]
},
{
  id: "sevoflurane", name: "Sevoflurane", cls: "vol", year: 1990, yearIs: "approved in Japan", who: "Bernard Regan", status: "use",
  one: "The one that does not make children fight the mask.",
  body: "Two American teams made it in the 1960s, and Regan’s at Baxter Travenol gets the credit. Neither company would pay to finish it. Maruishi in Japan did, and got approval on January 23, 1990. The United States followed on June 6, 1995. It irritates the airway less than its rivals, so a child can breathe it to sleep. The WHO added it to the essential medicines list in 2023.",
  sources: ["wlmSevo", "whoSevo", "who23"],
  disagree: "The Wood Library-Museum’s timeline has it introduced in 1994. Its own sevoflurane page and the drug’s WHO application both say Japan in 1990 and the United States in 1995."
},
{
  id: "desflurane", name: "Desflurane", cls: "vol", year: 1992, yearIs: "introduced", who: "Ross Terrell, Edmond Eger", status: "lim",
  one: "Quick on, quick off, terrible for the sky.",
  body: "It sat on a shelf from the 1960s until day surgery made fast waking valuable. It boils near room temperature, so it needed a heated, plugged-in vaporizer of its own. A kilogram of it warms the planet about as much as two and a half tonnes of carbon dioxide. Since January 1, 2026, the European Union allows it only on medical grounds.",
  sources: ["wlmTec", "wlm", "desg", "des"],
  disagree: "The Wood Library-Museum gives 1992 on its timeline and 1991 on its vaporizer page."
},
{
  id: "rocuronium", name: "Rocuronium", cls: "rel", year: 1994, yearIs: "approved", who: "Organon", status: "use",
  one: "Succinylcholine speed without the list.",
  body: "The FDA approved it on March 17, 1994. A Cochrane review still gives [[drug-sux|succinylcholine]] a slight edge for getting a tube in fast, and finds no difference once enough rocuronium is used. The catch was that it stayed. [[drug-sugammadex|Sugammadex]] removed the catch.",
  sources: ["dfZem", "coch", "sux"]
},
{
  id: "remifentanil", name: "Remifentanil", cls: "opi", year: 1996, yearIs: "approved", who: "Glaxo", status: "use",
  one: "An opioid that forgets it was there.",
  body: "Enzymes in the blood and tissues chew it up on contact. Run it for ten minutes or ten hours and it still halves in about three minutes once the pump stops. Other opioids pile up. This one leaves, and takes the pain relief with it, so somebody had better have a plan for that.",
  sources: ["remif", "dcUlt"]
},
{
  id: "ropivacaine", name: "Ropivacaine", cls: "loc", year: 1996, yearIs: "approved", who: "Bo af Ekenstam", status: "use",
  one: "Bupivacaine’s better behaved sibling.",
  body: "It came from the same family that Ekenstam made in the 1950s, and he held on to the rights until a Norwegian firm bought them in the early 1980s. It is sold as one mirror image instead of a mix of both. It is less hard on the heart than [[drug-bupivacaine|bupivacaine]] and spares movement a little more. The Norwegians wanted to call it propivacaine. The WHO overruled them.",
  sources: ["flaten", "ropi", "dmNar"]
},
{
  id: "rapacuronium", name: "Rapacuronium", cls: "rel", year: 1999, yearIs: "approved", who: "Organon", status: "gone",
  one: "Approved, sold, pulled. Under two years.",
  body: "The FDA approved it in August 1999 as a fast alternative to [[drug-sux|succinylcholine]]. Reports of severe bronchospasm followed, with five deaths, and the maker began pulling it on March 27, 2001.",
  sources: ["rap"]
},
{
  id: "dexmedetomidine", name: "Dexmedetomidine", cls: "oth", year: 1999, yearIs: "approved", who: "Abbott", status: "use",
  one: "Sedated, and still able to answer.",
  body: "Vets had calmed animals with its relatives for years. This is the active half of one of them, and people got it at the end of 1999. It works on a different switch from everything else in the sedation drawer. Patients look asleep, wake when spoken to, follow instructions and drift off again, and their breathing barely notices.",
  sources: ["dex", "fdaDex"]
},
{
  id: "sugammadex", name: "Sugammadex", cls: "rev", year: 2008, yearIs: "approved in Europe", who: "Anton Bom", status: "use",
  one: "It swallows the relaxant whole.",
  body: "A ring of sugars wraps around a [[drug-rocuronium|rocuronium]] molecule, one to one, and takes it out of play. The first batch was made in March 1999. Europe approved it in 2008. The FDA worried about allergic reactions and then about how the trials were run, turned it down three times and gave in on December 16, 2015.",
  sources: ["apsfSug", "suzuki"]
},
{
  id: "remimazolam", name: "Remimazolam", cls: "ben", year: 2020, yearIs: "approved", who: "Glaxo Wellcome, Paion", status: "use",
  one: "Midazolam with an exit plan.",
  body: "Glaxo Wellcome started it in the late 1990s and shelved it for strategic reasons. Smaller companies carried it the rest of the way. Tissue enzymes break it down quickly, as they do [[drug-remifentanil|remifentanil]], and the antidote, flumazenil, already existed. The FDA approved it for short procedures on July 2, 2020.",
  sources: ["remi", "dcBya"]
},
{
  id: "suzetrigine", name: "Suzetrigine", cls: "oth", year: 2025, yearIs: "approved", who: "Vertex", status: "use",
  one: "The first new kind of painkiller in a long time.",
  body: "It blocks a sodium channel in the nerves outside the brain, so the signal dies on the way in. The FDA approved it on January 30, 2025, for moderate to severe acute pain, on trials after tummy tucks and bunion surgery. It is a pill and not an anesthetic. It is here because the hours after surgery are the part anesthesia has never fully solved.",
  sources: ["fdaJour"]
},
{
  id: "cipepofol", name: "Cipepofol", cls: "ind", year: 2026, yearIs: "approved in the US", who: "Haisco", status: "use",
  one: "Propofol that stings less.",
  body: "It is a close relative of [[drug-propofol|propofol]], first approved in China in 2020. The FDA followed on May 29, 2026, under the name Cypsedo. In the main trial the two put people to sleep equally well. Pain at the injection site hit 77% of the propofol group and 18% of the cipepofol group.",
  sources: ["dcCyp", "xtalks"]
}
];

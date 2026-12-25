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
  spec: { family: "Ester local anesthetic", made: "Disputed. Given as 1899, 1904 and 1905", firstPatient: "First clinical use by Heinrich Braun, 1905", route: "Injection", aka: "Novocain, Novocaine", replacedBy: "[[drug-lidocaine|Lidocaine]] in most uses" },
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
  body: "On March 8, 1934, [[person-waters|Ralph Waters]] used it at the University of Wisconsin. Three months later John Lundy began a trial at the Mayo Clinic. Abbott Laboratories supplied the drug. Lundy reported his results in 1935. The Wisconsin team published a year later.\n\n[[drug-propofol|Propofol]] largely displaced thiopental because patients recovered faster. In a German survey published in 2026, the three most common drugs for starting general anesthesia for cesarean sections were propofol, thiopental and [[drug-ketamine|ketamine]].",
  disagree: "Alistair McKenzie dates the synthesis of thiopental to 1932. The Australian Society of Anaesthetists gives 1934.",
  spec: { family: "Barbiturate, a sulfur derivative of pentobarbital", made: "Volwiler and Tabern, 1932 or 1934", firstPatient: "March 8, 1934, University of Wisconsin", maker: "Abbott Laboratories", who: "Alternative to propofol, 2025", route: "Intravenous", replacedBy: "Largely by propofol", aka: "Thiopentone, Pentothal" },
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
  body: "In 1942 [[person-griffith|Harold Griffith and Enid Johnson]] used a curare extract called Intocostrin to relax a patient’s muscles during surgery in Montreal. McGill University says that Johnson gave it, during an operation to remove the appendix. The two then used curare regularly at the Homeopathic Hospital.\n\nTubocurarine could cause a fall in blood pressure. In 1967 Baird and Reid reported on a newer muscle relaxant, [[drug-pancuronium|pancuronium]]. It lasted about as long as tubocurarine and caused fewer problems with the circulation.",
  disagree: "The Canadian Anesthesiologists’ Society credits Griffith and Johnson with the first use of curare during anesthesia. The society also says that Griffith gave the drug himself. David Wilkinson describes seven patients to whom F. P. de Caux gave curare in London in 1928.",
  spec: { family: "Curare alkaloid", made: "Isolated from curare in 1935", firstPatient: "Clinical use reported by Ranyard West, 1935", left: "Fell out of use as safer muscle relaxants became available", aka: "d-Tubocurarine, dTc" },
  sources: ["asa", "casGriffith", "gillLetters", "mcgJohnson", "mossTubocurarine", "miller", "deCaux", "bowmanBlock", "oldRelaxants"]
},
{
  id: "neostigmine", name: "Neostigmine", cls: "rev", year: 1931, yearIs: "first described", who: "John Aeschlimann, Marc Reinert", status: "use",
  one: "Neostigmine undoes muscle relaxants at the end of an operation.",
  body: "John Aeschlimann and Marc Reinert described it in a 1931 paper on relatives of physostigmine. Physostigmine comes from a seed once known as the ordeal bean of Old Calabar. In 1934 Mary Walker reported that injections of physostigmine helped a patient with myasthenia gravis for a short time. Her mentor Philip Hamill said that Prostigmin, a brand of neostigmine, did the same.\n\nIn the 1940s it was sometimes given to reverse [[drug-curare|tubocurarine]]. A 2024 review found that [[drug-sugammadex|sugammadex]] works better.",
  works: "Neostigmine blocks the enzymes that break down acetylcholine, the messenger between nerve and muscle. The extra acetylcholine also slows the heart, so a second drug such as atropine or glycopyrrolate is given with it.",
  dose: "To reverse a muscle relaxant, 0.03 to 0.07 mg/kg by vein. The most in total is 0.07 mg/kg or 5 mg, whichever is less.",
  spec: { family: "Cholinesterase inhibitor", route: "Intravenous", aka: "Prostigmin, Bloxiverz" },
  sources: ["labNeo", "aesch", "proud", "viets", "neoRev", "neoSug"]
},
{
  id: "lidocaine", name: "Lidocaine", cls: "loc", year: 1944, yearIs: "clinical trials began", who: "Nils Löfgren, Bengt Lundqvist, Torsten Gordh", status: "use",
  origin: "Sweden",
  firm: "Astra",
  one: "A bitter substance in barley led chemists in Sweden to lidocaine.",
  body: "The substance was gramine. When Holger Erdtman tasted it, his mouth went numb. After several changes to the molecule, Nils Löfgren and Bengt Lundqvist found a compound that lasted longer than [[drug-procaine|procaine]]. They called it LL30 after their initials.\n\nTorsten Gordh had trained with [[person-waters|Ralph Waters]] in Madison. In 1944 he began three years of trials with medical students and surgical patients. Astra called the drug Xylocain. Sales began in 1948. On November 19 that year, the FDA approved it as Xylocaine.",
  disagree: "Lee and Schraag date the first synthesis of lidocaine to 1942. The Australian Society of Anaesthetists gives 1943.",
  spec: { family: "Amide local anesthetic", made: "Stockholm, 1942 or 1943", firstPatient: "Clinical trials in 1944", approvals: "Sweden, 1948 and United States, November 19, 1948", maker: "Astra", who: "Listed in 2025", route: "Injection, topical", aka: "Lignocaine, Xylocain, Xylocaine, LL30" },
  sources: ["reigstadLocal", "lakar", "holmdahl", "fdaXylo", "leeLido", "asa", "who25"]
},
{
  id: "xenon", name: "Xenon", cls: "vol", year: 1951, yearIs: "first patient", who: "Stuart Cullen", status: "lim",
  one: "Xenon is a noble gas that was first given to a surgical patient in Iowa in 1951.",
  body: "Two years earlier an ether explosion in Iowa, blamed on a pair of wool pants, had hurt a patient and an anesthetist. Cullen went looking for a gas that could not burn, and a noble gas cannot. It works fast, clears fast, is kind to the heart and does not warm the planet. It is also so scarce that a single two-hour case costs hundreds of dollars in gas.",
  sources: ["iowaXe", "xenon"]
},
{
  id: "sux", name: "Succinylcholine", cls: "rel", year: 1951, yearIs: "introduced", who: "Daniel Bovet and others", status: "use",
  one: "Succinylcholine is a muscle relaxant that starts and wears off quickly.",
  body: "Reid Hunt and René Taveau made it in 1906 and did not notice that it paralyzed things. Bovet’s group in Rome worked that out in 1949, and he later got a Nobel for this and other drugs. It is the only relaxant of its kind still in use, because nothing else comes and goes so fast. Its side effects include sore muscles, a jump in potassium and [[slang|malignant hyperthermia]]. An enzyme in the blood breaks it down. In about one case in 3,000 the enzyme does not work properly, and the paralysis lasts far longer.",
  sources: ["wlmSux", "sux", "miller"],
  disagree: "The museum gives 1951 for the first clinical use. American accounts often give 1952, when it reached the United States."
},
{
  id: "halothane", name: "Halothane", cls: "vol", year: 1956, yearIs: "introduced", who: "Michael Johnstone", status: "lim",
  one: "Halothane was made at ICI in 1951 and, unlike ether, did not burn.",
  body: "Charles Suckling made it at ICI in 1951. Johnstone brought it into practice, and [[drug-ether|ether]] and [[drug-cyclopropane|cyclopropane]] were on their way out of rich countries. Then came reports of rare, severe liver damage, and it slowly lost its place. It stayed on where it was the drug people could afford. In 2025 the WHO struck it off the essential medicines list, and gave the liver and the climate as reasons.",
  sources: ["wlm", "wlmHalo", "who23", "who25"],
  disagree: "The Wood Library-Museum’s timeline says 1956. Its halothane page says it reached British patients in 1955."
},
{
  id: "bupivacaine", name: "Bupivacaine", cls: "loc", year: 1957, yearIs: "first made", who: "Bo af Ekenstam", status: "use",
  one: "Bupivacaine is a long-acting local anesthetic first made in 1957.",
  body: "Ekenstam made it at Bofors, an explosives firm, and was his own first patient, at the dentist. His lip was still numb the next day. In a vein it can stop the heart, and for decades nobody had a good answer. In 1998 Guy Weinberg gave rats a fat emulsion, expecting it to make the poisoning worse, and it saved them. In 2006 the same trick brought back a man whose heart had been stopped for about 20 minutes.",
  sources: ["flaten", "bupi", "lipid", "killoran"]
},
{
  id: "methoxyflurane", name: "Methoxyflurane", cls: "vol", year: 1960, yearIs: "trials began", who: "Joseph Artusio, Alan Van Poznak", status: "lim",
  one: "Methoxyflurane is off the market in the United States and is still carried by Australian ambulances.",
  body: "Dow made it in 1958 and Abbott sold it as Penthrane. It turned out to damage kidneys, and the damage grew with the dose. In 2005 the FDA ruled that it had been withdrawn for safety, so nobody could bring it back as a generic. In small inhaled amounts it is a good painkiller, and Australian ambulances have carried it for over 40 years in a tube everyone calls the green whistle.",
  sources: ["wlm", "wlmMetho", "fr", "porter", "csiro"]
},
{
  id: "fentanyl", name: "Fentanyl", cls: "opi", year: 1960, yearIs: "first made", who: "Paul Janssen", status: "use",
  one: "Fentanyl is an opioid that Paul Janssen made in 1960.",
  body: "[[person-janssen|Paul Janssen]] made it in 1960. Robert Dripps argued against letting it into the United States, because it was so strong and so easy to abuse, and in 1968 it got in as half of a mixture. It is quick and steady on the heart, which made it the mainstay of cardiac anesthesia. Illicitly made fentanyl began to spread in the United States in 2013.",
  sources: ["comer", "hektJanssen"]
},
{
  id: "ketamine", name: "Ketamine", cls: "ind", year: 1964, yearIs: "first patient", who: "Edward Domino, Guenter Corssen", status: "use",
  one: "Ketamine was first given to a person on August 3, 1964.",
  body: "Calvin Stevens made it for Parke-Davis in 1962 as a gentler cousin of PCP. The first human dose came on August 3, 1964. Domino’s wife suggested the word dissociative for the state it caused. The FDA approved it in 1970. It does not depress breathing or drop the blood pressure, and it needs no electricity, so it is used in wars, disasters and hospitals with no ventilator.",
  sources: ["ket", "whoKet"]
},
{
  id: "enflurane", name: "Enflurane", cls: "vol", year: 1966, yearIs: "first patients", who: "Ross Terrell", status: "unknown",
  one: "Enflurane was the most widely used inhaled anesthetic for much of the 1970s and 1980s.",
  body: "Ross Terrell made it in 1963, and patients first received it in 1966. It has the same atoms as [[drug-isoflurane|isoflurane]] in a different arrangement. It belongs to the same chemical group as [[drug-halothane|halothane]].\n\nAt high concentrations it changes the electrical activity of the brain in a way that resembles epilepsy. A 1984 paper reported grand mal seizures during ear surgery. The Canadian product monograph said not to use it in people with convulsive disorders. Doctors now rarely use it because of that reputation.",
  dose: "To start anesthesia, 2.0% to 4.5% in the inhaled gas. To maintain it, 0.5% to 3.0%.",
  spec: { family: "Halogenated ether", made: "Ross Terrell, 1963", firstPatient: "1966", route: "Inhaled", left: "Seizure activity on the brain trace" },
  sources: ["spEnfl", "cdekEnfl", "chirality", "enfl", "dewolf", "labEnf"]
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
  one: "Naloxone reverses opioids and was approved for overdose in 1971.",
  body: "Jack Fishman developed it in the early 1960s, when he worked for Mozes Lewenstein at Endo Laboratories. They were looking for a way to relieve the constipation that long use of opioids causes. The company did not ask the FDA for approval until 1971. For years it was used mostly in hospitals and by emergency crews.\n\nThe label for [[drug-fentanyl|fentanyl]] names it as an antidote to an overdose. The label for [[drug-morphine|morphine]] says to keep it within reach. Italy made it easier for the public to get in 1991, during a heroin epidemic. Canada dropped the need for a prescription in March 2016.",
  works: "Naloxone competes with opioids for their receptors in the brain and spinal cord.",
  dose: "For an opioid overdose in an adult, 0.4 to 2 mg by vein to start, repeated every 2 to 3 minutes if needed. For slowed breathing after surgery, 0.1 to 0.2 mg by vein every 2 to 3 minutes.",
  spec: { family: "Opioid antagonist", approvals: "United States, 1971", maker: "Endo Laboratories" },
  sources: ["camp", "labFen", "labMor", "labNal"]
},
{
  id: "althesin", name: "Althesin", cls: "ind", year: 1972, yearIs: "introduced", who: "Glaxo", status: "gone",
  one: "Glaxo withdrew Althesin worldwide in 1984 after reports of reactions.",
  body: "It would not dissolve in water, so it shipped in a castor oil derivative called Cremophor EL. British regulators collected 491 reports of suspected reactions. In January 1984 their committee looked again and saw no need to act. In late February Glaxo pulled it worldwide on its own. [[drug-propofol|Propofol]] nearly met the same end and was saved by changing the recipe.",
  sources: ["hansard", "kharasch", "las"]
},
{
  id: "etomidate", name: "Etomidate", cls: "ind", year: 1972, yearIs: "introduced", who: "Janssen Pharmaceutica", status: "use",
  one: "Etomidate puts patients to sleep with little effect on the heart and blood vessels.",
  body: "It was developed to kill fungus, and the test animals fell asleep. It leaves the heart and blood vessels almost alone, which nothing else in its class manages. It also switches off the adrenal glands for hours. Iain Ledingham and Ian Watt noticed in 1983 that intensive care patients on long infusions were dying more often, and the infusions stopped.",
  sources: ["etom"]
},
{
  id: "midazolam", name: "Midazolam", cls: "ben", year: 1973, yearIs: "first made", who: "Armin Walser, Hoffmann-La Roche", status: "use",
  one: "Midazolam is a sedative that leaves patients with little memory of a procedure.",
  body: "Walser wanted a Valium that would go into a needle. Midazolam dissolves in water in the vial and turns fat-loving in the body, so it goes in without burning and reaches the brain quickly. The FDA approved it in 1985. Patients chat through a procedure and swear later that they slept. Walser learned years later that it was being used in executions. He said publicly that he objected.",
  sources: ["kjzz", "reves", "apsfMid"],
  disagree: "The Anesthesia Patient Safety Foundation dates the FDA approval to 1985. KJZZ’s interview with Walser says 1984."
},
{
  id: "dantrolene", name: "Dantrolene", cls: "oth", year: 1979, yearIs: "approved", who: "Keith Ellis, Gaisford Harrison", status: "use",
  one: "Dantrolene treats [[slang|malignant hyperthermia]].",
  body: "It grew out of a drug for bladder infections, and Ellis noticed that it slackened muscle without touching the nerves. [[person-harrison|Gaisford Harrison]] in Cape Town kept pigs that got [[slang|malignant hyperthermia]], tried nearly everything on them, and found in 1975 that this worked. Until the FDA approved it in 1979, doctors made their own from crushed pills. The disease used to kill most of the people it struck. It now kills fewer than one in ten.",
  sources: ["mhausDan", "dan", "uctHarrison"]
},
{
  id: "vecuronium", name: "Vecuronium", cls: "rel", year: 1980, yearIs: "first patients reported", who: "David Savage, Organon", status: "use",
  one: "Vecuronium is pancuronium with one methyl group removed.",
  body: "[[drug-pancuronium|Pancuronium]] blocked receptors in the heart and raised the pulse. David Savage made vecuronium by changing one of its rings, and the new drug spared the heart. J. F. Crul and L. D. J. Booij reported its first use in patients in 1980. Eighteen people received it under the name Org NC 45. Their pulse and blood pressure did not change at the doses tested. Repeated doses did not build up.\n\n[[drug-sugammadex|Sugammadex]] can reverse it.",
  works: "Vecuronium takes the place of acetylcholine at the receptors where nerve meets muscle, and the muscle does not contract.",
  dose: "To start, 0.08 to 0.1 mg/kg by vein, which allows a breathing tube after 2.5 to 3 minutes. That lasts about 25 to 30 minutes.",
  spec: { family: "Aminosteroid", firstPatient: "Reported in 1980 by Crul and Booij", aka: "Org NC 45" },
  sources: ["miller", "nmb", "crul", "labSug", "labVec"]
},
{
  id: "isoflurane", name: "Isoflurane", cls: "vol", year: 1981, yearIs: "released in North America", who: "Ross Terrell, Louise Speers", status: "use",
  one: "Isoflurane was delayed for six years by a cancer report that a larger study did not support.",
  body: "Terrell made it in 1965 and Speers worked out how to purify it. It was close to approval in 1975 when Thomas Corbett in Michigan reported liver tumors in exposed mice, and the FDA stopped everything. A bigger study with Edmond [[person-eger|Eger]] found nothing. The mouse feed had been contaminated with a flame retardant, from an accident that poisoned farms all over the state in 1973. Isoflurane came out six years late and took over anyway.",
  sources: ["isoBall", "wlmIso", "wlm"],
  disagree: "The Wood Library-Museum’s timeline gives 1972 for clinical introduction, which is about when human trials were running. Its isoflurane page gives FDA approval as 1981."
},
{
  id: "atracurium", name: "Atracurium", cls: "rel", year: 1981, yearIs: "first patients reported", who: "John Stenlake", status: "use",
  one: "Atracurium is a muscle relaxant that breaks down by itself in the body.",
  body: "John Stenlake’s group at the University of Strathclyde worked on it with Wellcome Laboratories. In 1956 the group had identified petaline, a salt that falls apart by itself in a process called Hofmann elimination. Atracurium does the same at the body’s normal acidity.\n\nR. Hughes and D. J. Chapple tested it in cats, dogs and monkeys. A report on anesthetized people followed in 1981. The block wore off quickly by itself, and [[drug-neostigmine|neostigmine]] could reverse it. [[drug-sugammadex|Sugammadex]] does not work on it, because that drug binds only steroid relaxants.",
  works: "Atracurium competes with acetylcholine for the receptors on muscle, so the nerve’s signal does not get through.",
  dose: "To start, 0.4 to 0.5 mg/kg by vein for most patients, which allows a breathing tube after 2 to 2.5 minutes. That lasts 20 to 35 minutes.",
  spec: { family: "Benzylisoquinoline", made: "University of Strathclyde with Wellcome Laboratories" },
  sources: ["nmb", "labAtr", "hughesAtr", "payne", "neoSug"]
},
{
  id: "propofol", name: "Propofol", cls: "ind", year: 1986, yearIs: "approved", who: "John (Iain) Glen", status: "use",
  one: "Propofol was approved in Britain in 1986 and in the United States in 1989.",
  body: "[[person-glen|Iain Glen]], a vet at ICI, showed that it worked in animals in 1973. The first formula used the same solvent as [[drug-althesin|Althesin]], caused the same reactions and had to be scrapped. The company voted to carry on by five to four. His team rebuilt it as an emulsion of soybean oil, which is why it looks like milk. Britain got it in 1986 and the United States in 1989.",
  sources: ["las", "jci", "glenBio"]
},
{
  id: "sevoflurane", name: "Sevoflurane", cls: "vol", year: 1990, yearIs: "approved in Japan", who: "Bernard Regan", status: "use",
  one: "Sevoflurane irritates the airway little enough for children to breathe it to sleep.",
  body: "Two American teams made it in the 1960s, and Regan’s at Baxter Travenol gets the credit. Neither company would pay to finish it. Maruishi in Japan did, and won approval on January 23, 1990. The United States followed on June 6, 1995. It irritates the airway less than its rivals, so a child can breathe it to sleep. The WHO added it to the essential medicines list in 2023.",
  sources: ["wlmSevo", "whoSevo", "who23"],
  disagree: "The Wood Library-Museum’s timeline has it introduced in 1994. Its own sevoflurane page and the drug’s WHO application both say Japan in 1990 and the United States in 1995."
},
{
  id: "desflurane", name: "Desflurane", cls: "vol", year: 1992, yearIs: "introduced", who: "Ross Terrell, Edmond Eger", status: "lim",
  one: "Desflurane has been restricted in the European Union since January 1, 2026.",
  body: "It sat on a shelf from the 1960s until day surgery made fast waking valuable. It boils near room temperature, so it needed a heated, plugged-in vaporizer of its own. A kilogram of it warms the planet about as much as two and a half tonnes of carbon dioxide. Since January 1, 2026, the European Union allows it only on medical grounds.",
  sources: ["wlmTec", "wlm", "desg", "des"],
  disagree: "The Wood Library-Museum gives 1992 on its timeline and 1991 on its vaporizer page."
},
{
  id: "rocuronium", name: "Rocuronium", cls: "rel", year: 1994, yearIs: "approved", who: "Organon", status: "use",
  one: "Rocuronium is a muscle relaxant that the FDA approved on March 17, 1994.",
  body: "Organon brought it to market as Zemuron. In 1988 William Bowman had shown that weaker steroid relaxants start to work faster. Rocuronium starts almost as quickly as [[drug-sux|succinylcholine]].\n\nA Cochrane review pooled 50 trials with 4,151 people. Succinylcholine gave better conditions for placing a breathing tube. The difference disappeared at a higher dose of rocuronium. Succinylcholine also wears off sooner, but [[drug-sugammadex|sugammadex]] can now reverse rocuronium quickly.",
  works: "Rocuronium blocks the receptors that acetylcholine would use to make a muscle contract.",
  dose: "To place a breathing tube, 0.6 mg/kg by vein. That gives about 31 minutes of relaxation, with a range from 15 to 85. For a rapid sequence induction, 0.6 to 1.2 mg/kg.",
  spec: { family: "Aminosteroid", approvals: "United States, March 17, 1994", maker: "Organon", route: "Intravenous", aka: "Zemuron" },
  sources: ["dfZem", "labRoc", "nmb", "coch", "neoSug", "labSug"]
},
{
  id: "remifentanil", name: "Remifentanil", cls: "opi", year: 1996, yearIs: "approved", who: "Glaxo Wellcome", status: "use",
  one: "Remifentanil is an opioid whose effect fades within 5 to 10 minutes of stopping it.",
  body: "A team at Glaxo Wellcome discovered it, and the FDA approved it in 1996. Enzymes in the blood and tissues break it down. Other opioids depend on an organ to remove them. After it is stopped, the level in the blood halves in about 3.2 minutes in healthy adults.\n\nThe pain relief ends as fast as the drug does, so the label calls for another painkiller before it is stopped. Trials disagree on whether it causes more nausea than [[drug-fentanyl|fentanyl]] or less. The same laboratory went on to start work on [[drug-remimazolam|remimazolam]].",
  works: "Remifentanil switches on opioid receptors, which dulls pain and slows breathing.",
  dose: "To start anesthesia in adults, 0.5 to 1 mcg/kg each minute by infusion, with another anesthetic. The rate is lowered once the breathing tube is in.",
  spec: { family: "Opioid, a 4-anilidopiperidine", approvals: "United States, 1996", aka: "Ultiva" },
  sources: ["dcUlt", "remi", "remif"]
},
{
  id: "ropivacaine", name: "Ropivacaine", cls: "loc", year: 1996, yearIs: "approved", who: "Bo af Ekenstam", status: "use",
  one: "Ropivacaine is a local anesthetic that is less hard on the heart than bupivacaine.",
  body: "It came from the same family that Ekenstam made in the 1950s, and he held on to the rights until a Norwegian firm bought them in the early 1980s. It is sold as one mirror image instead of a mix of both. It is less hard on the heart than [[drug-bupivacaine|bupivacaine]] and spares movement a little more. The Norwegians wanted to call it propivacaine. The WHO overruled them.",
  sources: ["flaten", "ropi", "dmNar"]
},
{
  id: "rapacuronium", name: "Rapacuronium", cls: "rel", year: 1999, yearIs: "approved", who: "Organon", status: "gone",
  one: "Rapacuronium was withdrawn in 2001, less than two years after its approval.",
  body: "Organon sold it in the United States as Raplon. It was proposed as a replacement for [[drug-sux|succinylcholine]] when a breathing tube has to go in quickly. Reports followed of bronchospasm, in which the muscle around the airways tightens. Five deaths during its use were reported to the company. The company’s withdrawal letter went out from March 27, 2001.\n\nA group at Columbia University looked for the cause. In 2003 they reported that the drug binds one type of receptor in the airways, M2, more tightly than another, M3. They proposed that this makes the nerves release more acetylcholine, which tightens the airway muscle. US regulations list the drug, like [[drug-methoxyflurane|methoxyflurane]], among those withdrawn for reasons of safety or effectiveness.",
  spec: { family: "Aminosteroid", approvals: "United States, August 1999", maker: "Organon", left: "Bronchospasm", aka: "Raplon" },
  sources: ["rap", "rapaTrachea", "rapaMech", "cfrWithdrawn", "rapaPK"]
},
{
  id: "dexmedetomidine", name: "Dexmedetomidine", cls: "oth", year: 1999, yearIs: "approved", who: "Abbott", status: "use",
  one: "Dexmedetomidine is a sedative from which patients wake easily when spoken to or touched.",
  body: "The first drug of its type was made in the early 1960s to clear blocked noses. Vets used two others, xylazine and detomidine, to calm animals and ease their pain. Dexmedetomidine is the active half of a third, medetomidine. The FDA approved it for people at the end of 1999.\n\nIt has little effect on breathing, but it lowers the pulse and blood pressure. Patients on it need less of other drugs, among them [[drug-midazolam|midazolam]] and [[drug-isoflurane|isoflurane]].",
  works: "Dexmedetomidine causes sedation by acting on alpha-2 receptors in the brain. Many of those receptors sit in a part of the brain stem called the locus coeruleus.",
  dose: "For adults on a ventilator, 1 mcg/kg by vein over 10 minutes, then 0.2 to 0.7 mcg/kg an hour. For adults having a procedure, the same start, then usually 0.6 mcg/kg an hour.",
  spec: { family: "Alpha-2 agonist, an imidazole compound", approvals: "United States, 1999", aka: "Precedex" },
  sources: ["dex", "labDex", "fdaDex"]
},
{
  id: "sugammadex", name: "Sugammadex", cls: "rev", year: 2008, yearIs: "approved in Europe", who: "Anton Bom", status: "use",
  one: "Sugammadex reverses rocuronium by wrapping around the molecule.",
  body: "After [[drug-rocuronium|rocuronium]] went on sale, doctors asked whether it affected other kinds of muscle. Anton Bom, at Organon in Scotland, thought that ring-shaped sugar molecules called cyclodextrins would bind to it. The first batch of sugammadex was made in March 1999. The European Union approved it in 2008.\n\nThe FDA turned it down that year over allergic reactions, and again in 2013 and 2015 over how the follow-up studies were run. Approval came on December 16, 2015.",
  works: "A sugammadex molecule surrounds a molecule of rocuronium or [[drug-vecuronium|vecuronium]], and the relaxant can no longer reach the muscle. It does not work on [[drug-atracurium|atracurium]] and its relatives.",
  dose: "When the muscles have begun to recover, 2 mg/kg by vein. For a deeper block, 4 mg/kg. To reverse a large dose of rocuronium just after it was given, 16 mg/kg.",
  spec: { family: "Modified cyclodextrin", made: "March 1999, first batch", firstPatient: "Volunteers, published in 2005", approvals: "European Union, 2008 and United States, December 16, 2015", maker: "Organon, later Merck", aka: "Bridion, Org 25969" },
  sources: ["neoSug", "labSug", "apsfSug"]
},
{
  id: "remimazolam", name: "Remimazolam", cls: "ben", year: 2020, yearIs: "approved in the US", who: "Glaxo Wellcome, Paion", status: "use",
  one: "Remimazolam is a sedative for short procedures that the FDA approved in July 2020.",
  body: "The team at Glaxo Wellcome that discovered [[drug-remifentanil|remifentanil]] began the work in the late 1990s. They wanted a sedative with a short and predictable effect. The company shelved the project for strategic reasons. Smaller firms took it up, and the German company Paion bought one of them, CeNeS, in 2008.\n\nIt behaves like [[drug-midazolam|midazolam]], but patients recover sooner. Japan and South Korea approved it for general anesthesia.",
  works: "Remimazolam binds to the benzodiazepine site on GABA-A receptors in the brain. Enzymes in the tissues break it down, and flumazenil can reverse it.",
  dose: "To start sedation in most adults, 5 mg by vein over one minute. To keep it going, 2.5 mg over 15 seconds when needed. For patients with serious illness, 2.5 to 5 mg to start.",
  spec: { family: "Ester benzodiazepine", approvals: "United States, July 2020", aka: "Byfavo, CNS 7056" },
  sources: ["dcBya", "remi", "labBya"]
},
{
  id: "suzetrigine", name: "Suzetrigine", cls: "oth", year: 2025, yearIs: "approved", who: "Vertex", status: "use",
  one: "Suzetrigine is a painkiller that blocks a sodium channel in nerves outside the brain.",
  body: "It blocks a sodium channel in the nerves outside the brain, so the signal dies on the way in. The FDA approved it on January 30, 2025, for moderate to severe acute pain, on trials after tummy tucks and bunion surgery. It is a pill and not an anesthetic. It is here because the hours after surgery are the part anesthesia has never fully solved.",
  sources: ["fdaJour"]
},
{
  id: "cipepofol", name: "Cipepofol", cls: "ind", year: 2026, yearIs: "approved in the US", who: "Haisco", status: "use",
  one: "Cipepofol is a relative of propofol that hurts less at the injection site.",
  body: "Haisco Pharmaceutical Group of Chengdu, China, developed it. China approved it in 2020. The FDA followed on May 29, 2026, under the name Cypsedo. It is approved in the United States for starting general anesthesia in adults who are having surgery. Like propofol, it acts on the GABA-A receptor in the brain.\n\nA trial published in 2024 compared it with [[drug-propofol|propofol]] in 251 people. General anesthesia was induced in 97.0% of those given cipepofol and 97.6% of those given propofol. Pain at the injection site affected 18% with cipepofol and 77% with propofol. An earlier trial of 129 people, who also received [[drug-rocuronium|rocuronium]] and [[drug-remifentanil|remifentanil]], found 8% and 21%.",
  spec: { family: "Phenol derivative", approvals: "China, 2020 and United States, May 29, 2026", maker: "Haisco Pharmaceutical Group", aka: "Cypsedo, ciprofol, HSK3486" },
  sources: ["xtalks", "ganCip", "liangCip", "dcCyp"]
}
];

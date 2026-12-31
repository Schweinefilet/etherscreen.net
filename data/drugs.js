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
  ban: ['Benzodiazepine antagonist', 'repeating-linear-gradient(135deg,#ff9a3c 0 9px,#fff 9px 18px)'],
  vas: ['Vasopressor', '#c9a4de'],
  hyp: ['Hypotensive agent', 'repeating-linear-gradient(135deg,#c9a4de 0 9px,#fff 9px 18px)'],
  bet: ['Beta blocker', '#d49b6c'],
  ach: ['Anticholinergic', '#a4d65e'],
  eme: ['Antiemetic', '#f6b49a'],
  loc: ['Local anesthetic', '#c3c7c9'],
  oth: ['Other', '#f4f4ef'],
  old: ['Before the labels', '#e4d3b2']
};
const STATUS = {
  unknown: ['Not confirmed', '#808080'],
  use: ['In use', '#2f8f6b'],
  lim: ['Restricted or regional', '#e2a400'],
  gone: ['Gone', '#b3261e']
};
const DRUGS = [
{
  id: "tsusensan", name: "Mafutsusan", cls: "old", year: 1804, yearIs: "first patient", who: "Hanaoka Seishu",
  status: "gone",
  one: "[[person-hanaoka|Hanaoka Seishu]] used this oral anesthetic to remove a breast tumor in [[country-japan|Japan]] in 1804.",
  body: `
    Hanaoka wanted to remove the tumor and spare the breast.
    His patient was Kan Aiya.
    [[person-long|Crawford Long]] tried [[drug-ether|ether]] 38 years later.

    Hanaoka called the drug Mafutsusan in his case report.
    Many of his students used the same name in their manuscripts.
    The name Tsusensan appears on his epitaph.

    The drug took effect slowly.
    Doctors had trouble controlling the depth of anesthesia.

    See also [[place-shunrinken|Hanaoka’s house]] and [[culture-doctors-wife|The Doctor’s Wife]].
  `,
  works: "One of its herbs, a datura, holds scopolamine and atropine, which sedate and blot out memory.",
  disagree: `
    Hektoen International credits Hanaoka with the name Tsusensan.
    Matsuki found no instance of it in documents from the Edo period.
  `,
  spec: {
    family: "Herbal general anesthetic",
    firstPatient: "Kan Aiya, 1804",
    origin: "Japan",
    route: "Per os",
    replacedBy: "[[drug-ether|Ether]]",
    left: "Slow onset and poor control of the depth of anesthesia",
    aka: "Tsusensan",
    form: "A mixture of six herbs, so no single structure stands for it."
  },
  sources: ["jsaHistory", "rscWilkinson", "matsuki1804", "izuo1804", "siLong", "matsukiName", "hektHanaoka"]
},
{
  id: "morphine", name: "Morphine", cls: "opi", year: 1805, yearIs: "letter on the discovery",
  who: "Friedrich Sertürner", status: "use",
  one: "[[person-serturner|Friedrich Sertürner]], a German apprentice pharmacist, isolated morphine from opium.",
  body: `
    He reported the discovery in letters to a pharmacy journal in 1805 and 1806.
    The early name, morphium, came from Morpheus, the Greek god of dreams.
    In 1817 the French chemist Gay-Lussac proposed the name morphine.

    The hypodermic needle and syringe brought morphine into wide use nearly 50 years after its isolation.
    It became the standard for comparing new opioids for pain after surgery.
    [[drug-hydromorphone|Hydromorphone]], made from it, came to the United States in 1932 and was wrongly promoted as less addictive.
    In 1987 a trial compared it with a nonopioid, [[drug-ketorolac|ketorolac]].
    In 1997 a team from Ferrara reported a trial of morphine and [[drug-fentanyl|fentanyl]] for cesarean sections.
    The patients had spinal anesthesia with [[drug-bupivacaine|bupivacaine]].
    The two opioids gave similar pain relief during surgery, but morphine gave better relief afterward.
  `,
  works: `
    Morphine acts mainly on the mu opioid receptor, in the brain and the spinal cord.
    [[drug-naloxone|Naloxone]] takes its place on the receptor and undoes it.
  `,
  dose: `
    For severe pain in an adult, 0.1 to 0.2 mg/kg intravenously every four hours as needed.
    In older adults the label usually starts at the low end of the range.
    In cirrhosis or kidney failure it calls for a lower starting dose and slow increases.

    For a 70 kg adult the initial intravenous dose is 2 to 10 mg.

    The first lumbar epidural dose is 5 mg and may relieve pain for up to 24 hours.
    If pain relief is inadequate after an hour, the label allows further doses of 1 to 2 mg with time to judge the effect of each.
    The limit is 10 mg in 24 hours.

    One intrathecal injection of 0.2 to 1 mg may relieve pain for up to 24 hours.
  `,
  disagree: `
    The Australian Society of Anaesthetists dates the isolation to 1804.
    Hamilton and Baskett give 1805.
  `,
  spec: {
    short: "MOR, MO",
    family: "Opioid, an alkaloid from opium",
    made: "Isolated in 1804 or 1805",
    origin: "Opium",
    who: "Listed in 2025",
    route: "Intravenous, epidural, spinal, nasal or per os",
    aka: "Morphium",
    firstPatient: "Sertürner tried it on himself and three young volunteers",
    approvals: "United States, 1941",
    maker: "Hospira, as distributor of the injection",
    formula: "C17H19NO3",
    form: "Given as the sulfate salt. The base is drawn."
  },
  sources: [
    "ketPost", "asa", "morphineLetters", "morphinePast", "reisfield", "sibilla1997", "labMor", "labNal",
    "who25", "pc5288826", "sh40492220", "sh33439911", "dmMorph", "dmDura"
  ]
},
{
  id: "ether", name: "Diethyl ether", cls: "vol", year: 1842, yearIs: "first operation, by Long",
  who: "Crawford Long", status: "lim",
  picture: "ether",
  one: "James Venable had two growths removed under ether in 1842.",
  body: `
    [[person-long|Crawford Long]] took the first from Venable’s neck on March 30 in Jefferson, Georgia.
    Long removed the second on June 6.
    He waited until 1849 to publish his account.

    By then [[person-morton|William Morton]] had demonstrated ether at Massachusetts General Hospital.
    On [[culture-first-operation-with-ether|October 16, 1846]], John Warren operated on another patient’s neck.

    Ether remained the standard general anesthetic into the 1960s.
    Newer drugs such as [[drug-halothane|halothane]] caught fire less readily and caused less vomiting after surgery.
    A 2025 review still reported some use of ether in [[field-poor-world|poorer countries]] because it cost so little.
    At the Mayo Clinic the nurse [[person-magaw|Alice Magaw]] gave it by the open drop method, in which ether is dropped onto a gauze mask over the face.
    In Germany [[drug-tribromoethanol|tribromoethanol]] was given first so that less ether was needed.
    [[drug-divinyl-ether|Divinyl ether]] was designed to combine ether with the double bond of [[drug-ethylene|ethylene]].
  `,
  works: "Ether opens a potassium channel called TREK-1, which quiets nerve cells.",
  dose: `
    Ether has been given at 2% to 15% of the gas breathed.

    Once halothane has brought sleep, ether is turned on and raised by 1% every five breaths.
    At 8% the halothane is turned off, and ether may rise to about 15% before a breathing tube is passed.

    For slack muscles, 7% to 10% is used.
    Where slack muscles are not needed it is cut to 6%.

    The lungs are ventilated with 10% ether in air until breathing resumes, and the strength is then lowered step by step to 6%.

    It starts with 10% ether in air for 3 minutes.
    Once a longer relaxant has been given, 3% keeps the patient asleep.

    With controlled breathing, 5% is described as safe and sufficient.
    A mother who breathes for herself is not adequately asleep below about 8% to 10%.

    The patients were put to sleep with [[drug-thiopental|thiopental]], and most were then ventilated with 15% ether.
  `,
  disagree: `
    Chang and colleagues date the discovery of ether anesthesia to 1846.
    The Australian Society of Anaesthetists’ timeline lists a dental case as early as January 1842.
  `,
  spec: {
    short: "DEE, Et2O",
    family: "Nonhalogenated ether",
    made: "Valerius Cordus recorded a synthesis in 1540",
    firstPatient: "Miss Hobbie, dental extraction attributed to January 1842",
    route: "Inhaled",
    replacedBy: "Halothane and other inhaled agents",
    left: "Risk of explosion",
    aka: "Ethoxyethane, sulfuric ether",
    bloodGas: "12.1",
    who: "Listed in 1977, removed in 2005",
    mac: "1.92%",
    formula: "C4H10O"
  },
  sources: [
    "siLong", "asa", "changEther", "chirality", "mayoMagaw", "openDropFilm", "avertin", "mazurek", "chau",
    "consiglio", "emlEther", "macTable", "pc3283", "sh43175624", "sh40504765", "deWho00", "deWho03"
  ]
},
{
  id: "nitrous", name: "Nitrous oxide", cls: "vol", year: 1844, yearIs: "first tooth pulled under it",
  who: "Horace Wells, John Riggs, Gardner Quincy Colton", status: "use",
  one: "On December 11, 1844, the [[field-dentistry|dentist]] Horace Wells had a molar pulled under nitrous oxide.",
  body: `
    The day before, [[person-wells|Wells]] had seen [[person-colton|Gardner Quincy Colton]] give a public demonstration of the gas in Hartford, Connecticut.
    One of the participants bruised his legs and seemed untroubled.
    For the extraction, Colton gave the gas and John Riggs pulled the tooth.

    [[drug-ether|Ether]] and [[drug-chloroform|chloroform]] soon overshadowed nitrous oxide.
    In 1863 Colton popularized it in dentistry.
    In 1868 the Chicago surgeon Edmund Andrews urged adding [[drug-oxygen|oxygen]] to it for dental work.
    Dentists still use it to sedate children.

    In 2025 the WHO expressed a preference for cylinders where patients receive care.
    Leaks from central pipes waste gas and contribute to [[field-climate|greenhouse gas emissions]].

    See also [[culture-william-james|William James and the gas]] and [[culture-gillray-laughing-gas|Gillray’s cartoon]].
  `,
  works: `
    How nitrous oxide works is not fully understood.
    Mice bred without one part of the NMDA receptor, which excites nerve cells, respond to it less.
    Like [[drug-xenon|xenon]], it also strengthens a potassium channel that quiets nerve cells.
  `,
  dose: `
    For anesthesia, 35% to 75% of the gas breathed, mixed with oxygen.
    The New Zealand ceiling is 70% to 75%, which leaves room for enough oxygen.
    A common mixture is about 66% nitrous oxide with 33% oxygen, which counts for about 63% of one MAC.

    For pain relief, 30% to 60%.

    Entonox is 50% nitrous oxide and 50% oxygen.
    In New Zealand it can be given for up to 6 hours without blood tests to patients with no risk factors.
    In the UK the limit without close supervision and blood tests is a total of 24 hours, and no more often than every 4 days.
  `,
  disagree: `
    Huang and Johnson date the isolation of nitrous oxide to 1772.
    The Australian Society of Anaesthetists dates Joseph Priestley’s first preparation to 1773.
  `,
  spec: {
    short: "N2O",
    made: "Joseph Priestley, 1772 or 1773",
    firstPatient: "Dental use documented for Horace Wells, December 11, 1844",
    who: "Listed in 1977 and since, on the children’s list since 2007",
    route: "Inhaled",
    aka: "Laughing gas",
    mac: "104%",
    bloodGas: "0.47",
    approvals: "New Zealand, November 27, 1986 (BOC)",
    maker: "BOC (New Zealand)",
    gwp: "273",
    formula: "N2O"
  },
  sources: ["asa", "n2o", "who25", "labNit", "chau", "epaGwp", "pc948", "sh40440675", "nzEnt", "ukEnt"]
},
{
  id: "chloroform", name: "Chloroform", cls: "vol", year: 1847, yearIs: "first use, by Simpson on himself",
  who: "James Young Simpson", status: "gone",
  picture: "chloroform",
  one: "[[person-simpson|James Young Simpson]] tried chloroform on himself on November 4, 1847.",
  body: `
    That month the Edinburgh obstetrician began using it to relieve the pain of childbirth.
    On January 28, 1848, [[case-greener|Hannah Greener]] died under chloroform during an operation on a toenail.
    She was fifteen.

    Doctors disagreed about the deaths.
    Some blamed the effect on breathing alone.
    Others suspected a direct effect on the heart.
    British commissions investigated from 1864 to 1910 without settling the question.
    In 1911 Alfred Goodman Levy showed in animals that chloroform could disrupt the heart’s rhythm.

    [[person-waters|Ralph Waters]] tried unsuccessfully to bring chloroform back in 1947.
  `,
  works: "Chloroform opens a potassium channel called TREK-1, which quiets nerve cells.",
  dose: `
    In 1858 [[person-snow|John Snow]] advised 4% or 5% of vapor in the air breathed.

    A paper of 1929 says that an average of 3.5% may be needed to put the patient to sleep.
    To keep the patient asleep it gives an average of 1% to 2%.
  `,
  spec: {
    short: "CF, CHCl3",
    family: "Organohalogen compound",
    made: "1831, Samuel Guthrie in the United States and Eugène Soubeiran in France",
    maker: "Duncan and Flockhart of Edinburgh supplied Simpson",
    route: "Inhaled",
    left: "Safer alternatives became available",
    aka: "Trichloromethane",
    firstPatient: "James Young Simpson himself, November 4, 1847",
    who: "Not on the 2025 list",
    mac: "0.77%",
    bloodGas: "8",
    formula: "CHCl3"
  },
  sources: [
    "wawersik", "asa", "chau", "snowBristol", "chirality", "atsdrChloroform", "whoEml", "macTable", "pc6212",
    "sh43192507", "sh19042963", "rowling29"
  ]
},
{
  id: "cocaine", name: "Cocaine", cls: "loc", year: 1884, yearIs: "first eye surgery", who: "Carl Koller",
  status: "lim",
  one: "Carl Koller used cocaine to numb the eye for glaucoma surgery in Vienna in 1884.",
  body: `
    [[person-koller|Koller]] had tested it on a frog’s eye and on his own.
    The operation took place on September 11.
    The patient reported no pain.
    In 1898 [[person-bier|August Bier]] used cocaine for spinal anesthesia.

    Ernest Fourneau based [[drug-amylocaine|amylocaine]] on the structure of cocaine.
    [[drug-procaine|Procaine]] later overtook cocaine as a [[field-regional|local anesthetic]].
    In nasal surgery, cocaine both numbs the lining of the nose and narrows nearby blood vessels.
    The surgeon sees more clearly through a scope because there is less bleeding.
    The FDA approved a nasal solution called Goprelto on December 14, 2017.
    The label lists cocaine as a Schedule II controlled substance.

    See also [[culture-sherlock-holmes|Sherlock Holmes]].
  `,
  works: "Cocaine blocks the sodium channels of nerves, so they cannot pass on their signals.",
  dose: `
    For nasal procedures in adults, a doctor places two soaked pads in each side of the nose.
    The most for one procedure is 160 mg or 3 mg/kg.
    Each pad holds 40 mg and stays in place for up to 20 minutes.

    The dose runs from 40 to 160 mg, depending on the area and the procedure.
    Each side of the nose takes one or two pads of 1 mL each for up to 20 minutes, and the total stays within 3 mg/kg.

    The most in all is 1.5 mg/kg, and one spray holds 13 mg.
  `,
  disagree: `
    The Australian Society of Anaesthetists dates Richard Willstätter’s synthesis to 1898.
    Drake and Scott date his first total synthesis to 1901.
  `,
  spec: {
    short: "COC",
    family: "Ester local anesthetic",
    made: "Total synthesis, Richard Willstätter, 1901 according to Drake and Scott",
    firstPatient: "Koller’s first glaucoma patient, September 11, 1884",
    approvals: "United States, Goprelto, December 14, 2017",
    maker: "Genus Lifesciences (Goprelto)",
    origin: "Coca leaves",
    route: "Nasal (Goprelto)",
    aka: "Goprelto (cocaine hydrochloride)",
    who: "Not on the 2025 list",
    formula: "C17H21NO4",
    form: "Given as the hydrochloride salt. The base is drawn.",
    left: "Procaine overtook it as a local anesthetic"
  },
  sources: [
    "stovHist", "asa", "greshamLocal", "redmanCoc", "cocNow", "gopApproval", "gopLabel", "drakeCoc", "whoEml",
    "pc446220", "sh42022774", "cocGop", "cocNumb", "cocUk"
  ]
},
{
  id: "procaine", name: "Procaine", cls: "loc", year: 1905, yearIs: "first clinical use",
  who: "Alfred Einhorn, Heinrich Braun", status: "lim",
  origin: "Germany",
  from: "cocaine",
  one: "Procaine was the local anesthetic sold as Novocain.",
  body: `
    In 1898 the chemist Alfred Einhorn began looking for an alternative to [[drug-cocaine|cocaine]].
    He developed procaine from [[drug-benzocaine|benzocaine]].
    The German surgeon [[person-braun|Heinrich Braun]] first used it in patients in 1905.

    Procaine and [[drug-amylocaine|Stovaine]] helped spread the use of spinal anesthesia.
    In 1908 [[person-bier|August Bier]] used procaine for intravenous regional anesthesia, numbing part of the body [[tech-bier-block|through a vein]].
    The technique still bears his name.
    The effect wore off quickly and the drug was unstable.
    Procaine remained the leading local anesthetic until [[drug-lidocaine|lidocaine]] went on sale in 1948.

    See also [[myth-allergy-to-local-anesthetic|allergy to local anesthetics]].
  `,
  works: "Procaine stops nerves from starting and passing on their signals.",
  dose: `
    For numbing a small area, 350 to 600 mg was considered a safe total for a single dose.
    The usual total in one treatment was not to go over 1,000 mg.

    The most is 15 mg/kg.

    Up to 200 mL of the 0.5% solution, 100 mL of the 1% solution or 50 mL of the 2% solution, within the same usual total of 1,000 mg.
    The 2% solution is usually kept for blocks that need only 10 to 25 mL.

    Each wheal takes up to 10 mg.
    The most in one day is 500 mg in tissue that takes the drug up fast.
    On the head, neck and genitals the most in one day is 200 mg.

    Patients got 100 mg intrathecally, in one trial as a 10% solution diluted with spinal fluid.
    In a trial of 62 patients there the same 100 mg went in with 0.3 mg of epinephrine or with salt water.
  `,
  disagree: `
    A dissertation from Hamburg puts Braun’s first trials in patients in 1904.
    The Australian Society of Anaesthetists dates the development of procaine to 1899.
    The Royal Society of Chemistry puts its discovery in 1904.
    Astor and Ole Reigstad date the synthesis to 1905.
  `,
  spec: {
    short: "PC, PRO",
    family: "Ester local anesthetic, from the study of cocaine",
    made: "Disputed. Given as 1899, 1904 and 1905",
    firstPatient: "First clinical use by Heinrich Braun, 1905",
    route: "Injected",
    aka: "Novocain, Novocaine",
    replacedBy: "[[drug-lidocaine|Lidocaine]] in most uses",
    maker: "Hospira (2007 label)",
    who: "Not on the 2025 list",
    formula: "C13H20N2O2",
    form: "Given as the hydrochloride salt. The base is drawn.",
    left: "Short effect, and unstable"
  },
  sources: [
    "brownRegional", "reigstadLocal", "einhornHall", "rscProcaine", "asa", "labNov", "hofmannDiss",
    "holmdahl", "biscop00", "procainDE", "whoEml", "pc4914", "sh27592116", "sh32316479", "pcSpLid", "pcSpEpi"
  ]
},
{
  id: "cyclopropane", name: "Cyclopropane", cls: "vol", year: 1930, yearIs: "first patient",
  who: "Ralph Waters", status: "gone",
  one: "Ralph Waters ran out of cyclopropane after treating a few patients in 1930 and had to wait until 1933 for more.",
  body: `
    In June 1929 [[person-waters|Waters]] heard Velyien Henderson present a paper on cyclopropane in Montreal.
    Henderson’s coauthor was George Lucas, a chemist he had hired in 1927.
    In October 1933 Waters invited the Anaesthetists Travel Club to see a demonstration.
    [[person-griffith|Harold Griffith]] attended and later introduced the gas in Canada.

    Both onset and recovery were rapid.
    Like [[drug-ether|ether]], cyclopropane caused [[case-explosion|operating room explosions]].
    It took over from [[drug-ethylene|ethylene]], which could also explode and had to be given at very high strength.
    It still saw occasional use in children in the 1980s.
  `,
  works: "Cyclopropane strengthens a potassium channel called TREK-1, which quiets nerve cells.",
  disagree: `
    The Australian Society of Anaesthetists dates the first patient to October 1930.
    Delia Gavrus gives August 19.
    On August 20 Waters sent Henderson records of three patients who had already received the gas.

    The society gives 1881 for August von Freund’s discovery.
    Gavrus dates his first synthesis to 1882.
  `,
  spec: {
    short: "C3H6",
    family: "Hydrocarbon",
    made: "August von Freund, 1882 according to Gavrus",
    firstPatient: "August 19, 1930, according to Gavrus",
    route: "Inhaled",
    left: "Risk of explosion",
    bloodGas: "0.55",
    who: "Not on the 2025 list",
    mac: "9.2%",
    formula: "C3H6"
  },
  sources: [
    "gavrusCyclo", "lucasCyclo", "bokochCyclo", "fireMac", "asa", "chau", "chirality", "whoEml", "macTable",
    "pc6351", "sh16851953", "cyKris79"
  ],
  dose: `
    To put the patient to sleep, 40% cyclopropane was breathed for 2 to 3 minutes.
    To keep the patient asleep, the level was 7.5%.
  `
},
{
  id: "thiopental", name: "Thiopental", cls: "ind", year: 1934, yearIs: "first clinical use",
  who: "Ralph Waters, John Lundy", status: "lim",
  one: "For more than fifty years, thiopental was the leading drug for starting general anesthesia.",
  body: `
    On March 8, 1934, [[person-waters|Ralph Waters]] used it at the University of Wisconsin.
    Three months later [[person-lundy|John Lundy]] began a trial at the Mayo Clinic.
    Abbott Laboratories supplied the drug.
    Lundy reported his results in 1935.
    The Wisconsin team published a year later.

    Before thiopental some patients in Germany had [[drug-tribromoethanol|tribromoethanol]] through a tube in the rectum.
    A relative of thiopental made in 1956, [[drug-methohexital|methohexital]], was stronger and patients recovered sooner.
    [[drug-propofol|Propofol]] largely displaced thiopental because patients recovered faster.
    In a German survey published in 2026, the three most common drugs for starting general anesthesia for cesarean sections were propofol, thiopental and [[drug-ketamine|ketamine]].

    See also [[person-ore|Pierre-Cyprien Oré]] and [[myth-pearl-harbor|the Pearl Harbor myth]].
  `,
  works: "Barbiturates change how nerve cells signal to each other, mostly where GABA is the messenger.",
  dose: `
    To start anesthesia in an adult, 4 to 6 mg/kg intravenously.
    The label advises a test dose of 25 to 75 mg intravenously first, followed by at least 60 seconds of watching.
    For a moderately slow start in a healthy adult of 60 to 80 kg, 50 to 75 mg intravenously at intervals of 20 to 40 seconds, guided by the reaction.

    Once anesthesia is established, 25 to 50 mg more intravenously whenever the patient moves.

    In newborns, 3 to 4 mg/kg intravenously, then 1 mg/kg as needed.
    In infants, 5 to 8 mg/kg intravenously, then 1 mg/kg as needed.
    In children, 5 to 6 mg/kg intravenously, then 1 mg/kg as needed.

    In adults, 75 to 125 mg intravenously as soon as possible after the seizure begins.
    In children, 2 mg/kg intravenously at first, then adjusted to the effect, with no more than 5 mg/kg an hour.

    Repeated single injections of 1.5 to 3 mg/kg intravenously.
  `,
  disagree: `
    Alistair McKenzie dates the synthesis of thiopental to 1932.
    The Australian Society of Anaesthetists gives 1934.
  `,
  spec: {
    short: "TS, TP, STP",
    family: "Barbiturate, a sulfur derivative of pentobarbital",
    made: "Volwiler and Tabern, 1932 or 1934",
    firstPatient: "March 8, 1934, University of Wisconsin",
    maker: "Abbott Laboratories",
    who: "Named on the 2025 list as an alternative to propofol",
    route: "Intravenous",
    replacedBy: "Largely by propofol",
    aka: "Thiopentone, Pentothal",
    approvals: "Britain, current product, February 21, 2017",
    formula: "C11H18N2O2S",
    form: `
      Given as the sodium salt.
      The drawing shows thiopental without sodium.
      It is a mixture of two mirror image forms, so the drawing shows no wedges.
    `,
    left: "Patients recover faster from propofol"
  },
  sources: [
    "mayoCentury", "asa", "barbHistory", "avertin", "chirality", "helmerCS", "labThi", "mckenzieHistory",
    "who25", "las", "pc3000715", "mitra", "sh42255701", "sh42743852", "sh34376153"
  ]
},
{
  id: "trichloroethylene", name: "Trichloroethylene", cls: "vol", year: 1935,
  yearIs: "first patients reported", who: "Cecil Striker and colleagues", status: "gone",
  one: "Trichloroethylene was an industrial degreaser that also relieved pain in labor.",
  body: `
    Cecil Striker and colleagues reported more than 300 uses for pain relief or anesthesia in a 1935 paper.
    Imperial Chemical Industries made the anesthetic under the name Trilene.
    During the Second World War British anesthetists favored it because it did not catch fire.
    Both [[drug-ether|ether]] and [[drug-cyclopropane|cyclopropane]] had caused fires or explosions.

    In 1955 a Trilene inhaler won approval for use by midwives.
    The certification still stood in 1974.
    Use in childbirth fell as portable [[drug-nitrous|nitrous oxide]] inhalers became available.
  `,
  disagree: `
    The Science Museum Group dates the introduction of Trilene as an anesthetic to 1934.
    A 1953 review dates its introduction in Britain to 1940.
    The Association of Anaesthetists credits Christopher Langton Hewer and gives 1941.
  `,
  spec: {
    short: "TCE",
    family: "Organohalogen compound",
    made: "Fischer, 1864",
    maker: "Imperial Chemical Industries",
    route: "Inhaled",
    replacedBy: "Nitrous oxide in childbirth",
    left: "Slow onset and recovery",
    aka: "Trilene",
    firstPatient: "Earliest found: more than 300 uses reported by Striker in 1935",
    who: "Not on the 2025 list",
    formula: "C2HCl3"
  },
  sources: [
    "watersTri", "smgTri", "strikerTri", "asa", "fireMac", "smgInhaler", "brTri", "aagbiHewer", "chirality",
    "rscWilkinson", "whoEml", "pc6575", "sh43231657", "tceCraw85", "tceCraw75"
  ],
  dose: `
    Of the concentrations tried, 0.2 and 0.3 vol%, the authors recommend 0.3 vol%.

    That study used 0.1%, and awareness rose from 3.5% to 5.1%.
  `
},
{
  id: "curare", name: "Tubocurarine", cls: "rel", year: 1935, yearIs: "first clinical use reported",
  who: "Harold King", status: "gone",
  one: "Harold King isolated tubocurarine in 1935 from a London museum’s sample of curare.",
  body: `
    In 1942 [[person-griffith|Harold Griffith and Enid Johnson]] used a curare extract called Intocostrin to relax a patient’s muscles during surgery in Montreal.
    McGill University says that Johnson gave it, during an operation to remove the appendix.
    The two then used curare regularly at the Homeopathic Hospital.
    [[drug-edrophonium|Edrophonium]], sold as Tensilon, was described as a new drug to reverse it in 1952.

    Tubocurarine could cause a fall in blood pressure.
    In 1967 Baird and Reid reported on a newer muscle relaxant, [[drug-pancuronium|pancuronium]].
    It lasted about as long as tubocurarine and caused fewer problems with the circulation.

    See also [[drug-gallamine|gallamine]] and [[doc-beecher-todd|Beecher and Todd’s study of deaths]].
  `,
  works: `
    Tubocurarine blocks the receptors through which nerves tell muscles to contract.
    It does not dull the mind, as [[person-smith|Scott Smith]] showed when he was paralyzed with it while awake.
  `,
  dose: `
    In a study published in 1981, surgical patients received 0.25 to 0.75 mg/kg.
    In twenty patients given an infusion at a constant rate, with the nerve stimulated once every ten seconds, the mean dose that produced 95% paralysis was 0.53 mg/kg.
    Patients in a study of kidney function were given 0.5 mg/kg intravenously under halothane and nitrous oxide.

    The dose that produced 95% paralysis was 414 mcg/kg in infants, 499 in children and 445 in adolescents.
    Children of one to eight years received 0.8 mg/kg to allow tracheal intubation.
    A paper of 1976 recommended 250 mcg/kg at birth, rising to 500 mcg/kg at 28 days of age, and a smaller dose with prematurity, acidosis, a low body temperature or certain other drugs.

    Forty women in one study received 3 mg per 70 kg before succinylcholine.
    Women having a cesarean section or a tubal ligation in another study received 0.05 mg/kg before succinylcholine.

    Twenty anephric patients received 0.5 mg/kg, and 0.6 mg/kg went to twenty-one normal and twenty anephric patients.
  `,
  disagree: `
    The Canadian Anesthesiologists’ Society credits Griffith and Johnson with the first use of curare during anesthesia.
    The society also says that Griffith gave the drug himself.
    David Wilkinson describes seven patients to whom F. P. de Caux gave curare in London in 1928.
  `,
  spec: {
    short: "dTC",
    family: "Curare alkaloid",
    made: "Isolated from curare in 1935",
    firstPatient: "Clinical use reported by Ranyard West, 1935",
    left: "Fell out of use as safer muscle relaxants became available",
    aka: "d-Tubocurarine, dTc",
    maker: "Squibb (Intocostrin)",
    who: "Listed in 1977, removed in 1982",
    replacedBy: "Relaxants modeled on it",
    formula: "C37H41N2O6+",
    form: "Given as the chloride salt. The positive ion is drawn."
  },
  sources: [
    "asa", "casGriffith", "gillLetters", "mcgJohnson", "hunter52", "mossTubocurarine", "miller",
    "curareStruct", "cur", "deCaux", "bowmanBlock", "oldRelaxants", "mcgCurare", "emlTubo", "pc6000",
    "sh22128328", "curInfusion", "curPkRenal", "curKidsDose", "curKidsIntub", "curNeonate", "curDefasc",
    "curObstetric", "curAnephric"
  ]
},
{
  id: "neostigmine", name: "Neostigmine", cls: "rev", year: 1932, yearIs: "first patient reported",
  who: "John Aeschlimann, Marc Reinert", status: "use",
  from: "physostigmine",
  one: "Neostigmine undoes muscle relaxants at the end of an operation.",
  body: `
    John Aeschlimann and Marc Reinert made 45 relatives of physostigmine, and number 32 became neostigmine.
    [[drug-physostigmine|Physostigmine]] comes from a seed once known as the ordeal bean of Old Calabar.
    In 1934 [[person-walker|Mary Walker]] reported that injections of physostigmine helped a patient with myasthenia gravis for a short time.
    Her mentor Philip Hamill said that Prostigmin, a brand of neostigmine, did the same.

    In the 1940s it was seldom given to reverse [[drug-curare|tubocurarine]].
    A 2024 review found that [[drug-sugammadex|sugammadex]] works better.
    A study published in 1982 found [[drug-edrophonium|edrophonium]] much quicker.

    See also [[kit-nerve-stimulator|the nerve stimulator]].
  `,
  works: `
    Neostigmine blocks the enzymes that break down acetylcholine, the messenger between nerve and muscle.
    The extra acetylcholine also slows the heart, so a second drug such as [[drug-atropine|atropine]] or [[drug-glycopyrrolate|glycopyrrolate]] is given with it.
  `,
  dose: `
    To reverse a muscle relaxant, 0.03 to 0.07 mg/kg intravenously.
    The most in total is 0.07 mg/kg or 5 mg, whichever is less.
    The label gives 0.03 mg/kg for shorter-acting relaxants such as rocuronium, or once the first twitch is well above 10% of normal or a second has appeared.
    It gives 0.07 mg/kg for longer-acting ones such as vecuronium and pancuronium, for a weak first twitch, or for a faster recovery.
    In the United Kingdom the adult dose is 2.5 mg over a minute, repeated if necessary, with at most 5 mg in one dose.

    At all ages the US label uses the adult range of 0.03 to 0.07 mg/kg.
    UK children up to 17 years get 50 mcg/kg over a minute, at most 2.5 mg from one month of age, and then 25 mcg/kg if required.

    From the age of 12, each dose is 1 to 2.5 mg, and adults usually need 5 to 20 mg a day.
    From one month to 11 years it is 200 to 500 mcg.
    Newborns get 150 mcg/kg every 6 to 8 hours, half an hour before feeds, which can rise to 300 mcg/kg every 4 hours.

    Adults get 0.5 to 2.5 mg and children 0.125 to 1 mg, subcutaneously or intramuscularly.
  `,
  spec: {
    short: "NEO",
    family: "Cholinesterase inhibitor",
    route: "Intravenous",
    aka: "Prostigmin, Bloxiverz",
    made: "John Aeschlimann and Marc Reinert, published in 1931",
    firstPatient: "Earliest found: a patient with myasthenia gravis, reported by Lazar Remen in 1932",
    approvals: "United States, 1939",
    maker: "Roche (Prostigmin)",
    who: "Listed in 2025",
    formula: "C12H19N2O2+",
    form: "Given as the methylsulfate salt. The positive ion is drawn."
  },
  sources: [
    "labNeo", "viets", "proud", "neoRev", "neoSug", "cronnelly82", "litflWalker", "whoEml", "pc4456",
    "sh38025572", "exNeo", "ukNeo"
  ]
},
{
  id: "lidocaine", name: "Lidocaine", cls: "loc", year: 1944, yearIs: "first clinical trials",
  who: "Nils Löfgren, Bengt Lundqvist, Torsten Gordh", status: "use",
  origin: "Sweden",
  firm: "Astra",
  one: "A bitter substance in barley led chemists in Sweden to lidocaine.",
  body: `
    The substance was gramine.
    When Holger Erdtman tasted it, his mouth went numb.
    After several changes to the molecule, Nils Löfgren and Bengt Lundqvist found a compound that lasted longer than [[drug-procaine|procaine]].
    They called it LL30 after their initials.

    [[person-gordh|Torsten Gordh]] had trained with [[person-waters|Ralph Waters]] in Madison.
    In 1944 he began trials with volunteer students of medicine and with surgical patients.
    Astra called the drug Xylocain.
    Sales began in 1948.
    On November 19 that year, the FDA approved it as Xylocaine.
  `,
  works: `
    Lidocaine keeps charged particles from crossing the wall of the nerve cell, so no signal starts.
    [[drug-suzetrigine|Suzetrigine]], a pain tablet, blocks one kind of sodium channel in the nerves that carry pain.
  `,
  dose: `
    Without epinephrine, the most for a healthy adult is 4.5 mg/kg, and in general no more than 300 mg in all.
    With epinephrine, the most for a healthy adult is 7 mg/kg, and in general no more than 500 mg in all.

    For infiltration through the skin the label lists 5 to 300 mg as a 0.5 or 1% solution.

    A block of the brachial plexus, the nerves to the arm, takes 225 to 300 mg as a 1.5% solution.
    Between the ribs the figure is 30 mg, and beside the spine 30 to 50 mg, both as a 1% solution.
    A dental block takes 20 to 100 mg as a 2% solution.
    For a pudendal block, low in the pelvis, it is 100 mg on each side as a 1% solution.
    Blocking sympathetic nerves takes 50 mg at the stellate ganglion in the neck and 50 to 100 mg in the lower back, both as a 1% solution.

    For pain relief in obstetrics the label lists 100 mg on each side as a 1% solution.
    In any 90 minutes the most is 200 mg in all, whether or not the patient is pregnant.

    The label lists 50 to 300 mg as the 0.5% solution, and no more than 4 mg/kg.

    In the chest the label lists 200 to 300 mg as a 1% solution.
    For pain relief in the lower back it lists 250 to 300 mg as a 1% solution.
    For anesthesia there it lists 225 to 300 mg as a 1.5% solution or 200 to 300 mg as a 2% solution.
    Each portion is 3 to 5 mL, with enough time in between to spot an injection into a vessel or the spinal fluid.
    With a catheter in place, the maximum may not be repeated in less than 90 minutes.
    Outside obstetrics a higher total may be given this way if it is needed for good anesthesia.

    For pain relief in obstetrics the label lists 200 to 300 mg as a 1% solution.
    For surgery it lists 225 to 300 mg as a 1.5% solution.

    For a child of 5 years who weighs about 23 kg, the label puts the most at about 75 to 100 mg, or 3.3 to 4.4 mg/kg.
    For intravenous regional anesthesia it recommends a dilute 0.25 to 0.5% solution and no more than 3 mg/kg.

    For laryngoscopy, bronchoscopy or intubation the label lists 40 to 200 mg, or 0.6 to 3 mg/kg.
    The total of this solution stays below 300 mg and never above 4.5 mg/kg in a healthy adult.

    For a person of 70 kg the label suggests 120 to 200 mg, or 1.7 to 3 mg/kg.

    The usual first dose is 50 to 100 mg, or 0.7 to 1.4 mg/kg, at about 25 to 50 mg per minute.
    If that does not work, a second dose may follow after five minutes.
    No more than 200 to 300 mg goes in during one hour.
    An infusion may then run at 1 to 4 mg per minute.

    That is a bolus of 1 mg/kg, then an infusion of 20 to 50 mcg/kg per minute.
    The infusion stays at or below 20 mcg/kg per minute when the body clears the drug more slowly, as in shock, heart failure or cardiac arrest.
  `,
  disagree: `
    Lee and Schraag date the first synthesis of lidocaine to 1942.
    The Australian Society of Anaesthetists gives 1943.
    Holmdahl writes that the substance with a weak numbing effect was isogramine, not gramine.
    Astor and Reigstad write that the trials ran for three years from 1944, and a Swedish medical journal says that they ran to 1948.
  `,
  spec: {
    short: "LID, LIDO",
    family: "Amide local anesthetic",
    made: "Stockholm, 1942 or 1943",
    firstPatient: "Clinical trials in 1944",
    approvals: "Sweden, 1948 and United States, November 19, 1948",
    maker: "Astra",
    who: "Listed in 2025",
    route: "Injected or topical",
    aka: "Lignocaine, Xylocain, Xylocaine, LL30",
    formula: "C14H22N2O",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "reigstadLocal", "lakar", "holmdahl", "fdaXylo", "labLid", "labSuz", "fdaJour", "leeLido", "asa",
    "lakGordh98", "who25", "pc3676", "sh42546409", "sh42349631", "lidHos", "lidFour", "lidHeart"
  ]
},
{
  id: "xenon", name: "Xenon", cls: "vol", year: 1951, yearIs: "first patient", who: "Stuart Cullen",
  status: "lim",
  one: "Xenon is a noble gas that was first given to a surgical patient in 1951.",
  body: `
    Stuart Cullen ran anesthesia at the University of Iowa.
    In 1949 [[drug-ether|ether]] exploded in an operating room there, set off by wool pants, and Cullen began to study inert gases such as xenon as anesthetics.
    Xenon [[idea-uptake|leaves the blood]] quickly and has little effect on the heart and blood vessels.

    It is distilled from liquid air, and it is scarce and expensive.
    Russia approved it for anesthesia in 2000 and Germany in 2005.
    In a trial at six centers, patients recovered faster after xenon than after [[drug-isoflurane|isoflurane]] with [[drug-nitrous|nitrous oxide]].
  `,
  works: "Xenon blocks the NMDA receptor, which carries excitatory signals between nerve cells.",
  dose: `
    In a trial at six centers, the patients given xenon breathed about 60% of it in oxygen.
    In the other trial the level was also 60%, together with remifentanil as needed.

    In adult surgical patients [[slang|MAC]] came to 63.1%.
    From the age of 65 it was 69.3% in men and 51.1% in women.

    The women woke at a mean of 32.6%, a little under half of MAC.
  `,
  spec: {
    short: "Xe",
    family: "Noble gas",
    approvals: "Russia, 2000 and Germany, 2005",
    bloodGas: "0.115",
    route: "Inhaled",
    made: "Discovered by William Ramsay, 1898",
    firstPatient: "Given by Stuart Cullen and Gross, 1951",
    who: "Not on the 2025 list",
    gwp: "None, it is part of the atmosphere",
    formula: "Xe",
    form: "Xenon is a single atom, so there are no bonds to draw.",
    left: "Scarce and expensive"
  },
  sources: [
    "xenon", "cullen51", "iowaHist", "rossaint", "chau", "whoEml", "pc23991", "sh40120378", "coburn05",
    "nakataMac01", "gotoOld02", "gotoAwake00"
  ]
},
{
  id: "sux", name: "Succinylcholine", cls: "rel", year: 1951, yearIs: "first clinical trials",
  who: "Daniel Bovet, Stephen Thesleff and others", status: "use",
  from: "decamethonium",
  one: "Given intravenously, the muscle relaxant succinylcholine starts within a minute and lasts about five.",
  body: `
    Researchers studied it because its two nitrogen atoms have the same spacing as those in [[drug-decamethonium|decamethonium]].
    Reid Hunt tested it on animals in 1906, but he had already given them curare, so he did not see that it paralyzed.
    Daniel Bovet observed the paralysis in 1949, and he won a Nobel Prize in 1957.
    In 1951 doctors in Austria and Sweden reported early trials in patients.
    It reached the United States in 1952.

    It can raise the potassium in the blood enough to stop the heart, and it can set off malignant hyperthermia, which [[drug-dantrolene|dantrolene]] treats.
    In about one patient in 2,500 the enzyme that breaks it down is faulty, and the paralysis lasts far longer.
    Outside hospitals [[drug-rocuronium|rocuronium]] is replacing it.
    [[drug-rapacuronium|Rapacuronium]] was meant to do the same job, but it was [[case-rapacuronium|withdrawn]] in 2001.
    [[drug-magnesium-sulfate|Magnesium sulfate]] can prolong the paralysis.
  `,
  works: `
    Succinylcholine acts on the same receptors as acetylcholine at the junction of nerve and muscle, and no new signal gets through while enough of it stays there.
    An enzyme in the blood breaks it down.
  `,
  dose: `
    For placing a breathing tube in an adult, an average of 0.6 mg/kg intravenously.
    The range is 0.3 to 1.1 mg/kg.
    The label also describes a test dose of 5 to 10 mg intravenously to assess sensitivity and recovery time.

    The first dose is 0.3 to 1.1 mg/kg, with further doses of 0.04 to 0.07 mg/kg.

    With a dilution of 1 mg/mL, the rate ranges from 0.5 to 10 mg per minute.
    The label gives an average range of 2.5 to 4.3 mg per minute in adults.

    For infants and other small children, 2 mg/kg intravenously, and for older children and adolescents, 1 mg/kg.

    The label gives up to 3 to 4 mg/kg intramuscularly, with a total no greater than 150 mg.
  `,
  spec: {
    short: "SCh",
    family: "Depolarizing muscle relaxant",
    route: "Intravenous or intramuscular",
    aka: "Suxamethonium, Quelicin",
    made: "Reid Hunt and René Taveau, 1906",
    firstPatient: "Early trials reported from Austria and Sweden, 1951",
    approvals: "United States, 1952",
    maker: "Hospira, as distributor of Quelicin",
    who: "Listed in 2025",
    formula: "C14H30N2O4+2",
    form: "Given as the chloride salt. The positive ion is drawn."
  },
  sources: [
    "rx8", "labSux", "dorkins", "sux", "rapaTrachea", "frRapa", "asa", "whoEml", "pc5314", "sh39205780"
  ]
},
{
  id: "halothane", name: "Halothane", cls: "vol", year: 1956, yearIs: "first patients",
  who: "Charles Suckling, Michael Johnstone", status: "lim",
  one: "Halothane was an inhaled anesthetic that did not burn.",
  body: `
    The chemist Charles Suckling made it in 1951 at Imperial Chemical Industries in Britain.
    The company also made [[drug-trichloroethylene|trichloroethylene]] for anesthetists, under the name Trilene.
    Doctors in Britain began to use it in 1956, and Michael Johnstone published a study of it that September.
    [[drug-fluroxene|Fluroxene]], the first inhaled anesthetic with fluorine in it, had reached a patient three years earlier.
    [[drug-ether|Ether]] and [[drug-cyclopropane|cyclopropane]] could explode.

    Later it was found to [[case-halothane-study|damage the liver]] in some patients, and sometimes the liver failed.
    The label says to consider another drug for anyone who had unexplained jaundice after it.
    For much of the 1970s and 1980s, [[drug-enflurane|enflurane]] was the most used inhaled anesthetic.
    In 2023 the WHO added [[drug-sevoflurane|sevoflurane]] to its list of essential medicines and marked halothane for removal in 2025.
  `,
  works: `
    Halothane opens a potassium channel called TREK-1, which quiets nerve cells.
    It appears to share a site of action with [[drug-isoflurane|isoflurane]] and [[drug-chloroform|chloroform]].
  `,
  dose: "To keep a patient asleep, 0.5% to 1.5% of the gas breathed.",
  disagree: "The Royal Society of Chemistry Historical Group dates the first preparation of halothane to January 1953.",
  spec: {
    short: "HAL",
    route: "Inhaled",
    bloodGas: "2.5",
    family: "Organohalogen compound",
    made: "Charles Suckling, 1951",
    firstPatient: "Trials by Michael Johnstone in Manchester, first use in people reported in January 1956",
    approvals: "United States, 1958",
    maker: "Imperial Chemical Industries",
    who: "Listed in 1977, removed in 2025",
    aka: "Fluothane",
    mac: "0.75%",
    left: "Liver damage in some patients",
    formula: "C2HBrClF3",
    form: "The molecule has two mirror image forms, and the drawing does not say which one is shown."
  },
  sources: [
    "labHal", "ulsterClouds", "asa", "suckling57", "natHalo", "johnstone56", "fiserova", "fireMac", "who23",
    "spEnfl", "chau", "rscWilkinson", "chirality", "giesecke", "emlHalo", "macTable", "pc3562", "mitra",
    "sh32764093"
  ]
},
{
  id: "bupivacaine", name: "Bupivacaine", cls: "loc", year: 1957, yearIs: "chemistry published",
  who: "Bo af Ekenstam", status: "use",
  from: "mepivacaine",
  one: "Bupivacaine is a long-acting [[field-regional|local anesthetic]] from the Swedish firm Bofors.",
  body: `
    Bo af Ekenstam was a chemist there, and he published the chemistry in 1957.
    He took the substance to his own dentist and asked to have it used for a root canal.
    The drug company Astra took it over.

    In the bloodstream it can stop the heart, as [[case-albright|an editorial in 1979]] warned.
    In 1998 [[doc-weinberg-lipid|Guy Weinberg]]’s group showed in rats that a [[drug-lipid-emulsion|fat emulsion]] could prevent the collapse or make resuscitation work better.
    In 2006 doctors reported the first use of it to treat a patient poisoned by local anesthetics.
    [[drug-ropivacaine|Ropivacaine]], a close relative, seems to be less toxic to the heart.
  `,
  works: "Bupivacaine stops nerves from starting and passing on their signals.",
  dose: `
    The most in a day for an adult is 400 mg.
    A dose may be repeated once every three hours within that limit of 400 mg.

    Without epinephrine the label lists up to 175 mg, and with it up to 225 mg.

    As a 0.5% solution, 25 to 175 mg without epinephrine or 25 to 225 mg with it.
    As a 0.25% solution, 12.5 to 175 mg without epinephrine or 12.5 to 225 mg with it.
    A sympathetic nerve block takes 50 to 125 mg as a 0.25% solution without epinephrine.
    A block behind the eye takes 15 to 30 mg as the 0.75% solution.

    For an epidural in the lower back of an adult, 50 to 100 mg as the 0.5% solution.
    With the 0.25% solution it is 25 to 50 mg, which weakens muscles less.
    With the 0.75% solution it is 75 to 150 mg as one dose, not in childbirth and not through a catheter in repeated doses.
    The 0.5 and 0.75% solutions go in by portions of 3 to 5 mL, with enough time in between to notice an injection into a vessel or the spinal fluid.

    The 0.75% solution is not recommended in childbirth.
    The 0.5% solution goes in by portions of 3 to 5 mL, up to 50 to 100 mg at one time.

    The label lists 75 to 150 mg as a 0.5% solution or 37.5 to 75 mg as a 0.25% solution.

    A test dose is 3 mL, which holds 15 mg of bupivacaine and 15 mcg of epinephrine.

    Each site usually needs 9 mg, and sometimes a second 9 mg after 2 to 10 minutes.
    The recommended limit for one sitting is 90 mg.

    For vaginal delivery the starting dose is 6 mg, and for cesarean delivery 7.5 to 10.5 mg.
    Operations on the legs or perineum take 7.5 mg and those low in the abdomen 12 mg.

    In adults the most is 266 mg, chosen by the size of the wound and the patient.
    From age 6 to under 17 it is 4 mg/kg, up to 266 mg.

    For each of these the label gives 133 mg.
    In the adductor canal it is mixed with 50 mg of plain 0.5% bupivacaine.
  `,
  spec: {
    short: "BUP, BPV",
    approvals: "United States, 1972",
    aka: "Marcaine",
    family: "Amide local anesthetic",
    made: "Bo af Ekenstam, 1957",
    firstPatient: "Ekenstam himself, subcutaneously and then at the dentist",
    maker: "Bofors, then Astra",
    who: "Listed in 2025",
    route: "Infiltration, nerve block, caudal, epidural or behind the eye",
    formula: "C18H28N2O",
    form: `
      Given as the hydrochloride salt.
      The base is drawn.
      It is an even mixture of two mirror image forms, so the drawing shows no wedges.
    `
  },
  sources: [
    "flaten", "patBofors", "mitra", "csaBupi", "lipid", "ropi", "labBup", "bupHist", "asa", "whoEml",
    "pc2474", "sh42398609", "sh39598408", "bupHos", "bupSpin", "bupLipo"
  ]
},
{
  id: "methoxyflurane", name: "Methoxyflurane", cls: "vol", year: 1960, yearIs: "first patients reported",
  who: "Abbott Laboratories", status: "lim",
  one: "Methoxyflurane is gone from the [[country-united-states|United States]] and still used for pain by Australian ambulances.",
  body: `
    Abbott Laboratories sold it as Penthrane, a general anesthetic, from the early 1960s.
    The body breaks it down to fluoride, which damaged kidneys, and the damage grew with the dose.
    In 2005 the FDA ruled that it had been withdrawn for safety, and cited fatal damage to the kidneys and liver.
    US regulations list it, like [[drug-rapacuronium|rapacuronium]], among the drugs withdrawn for safety or effectiveness.

    In small amounts it relieves pain.
    Ambulance crews in Australia have given it for more than 40 years.
    It was compared with [[drug-nitrous|nitrous oxide]] for pain in childbirth.
  `,
  works: "How it relieves pain is not fully understood.",
  dose: `
    For moderate to severe injury pain in a conscious patient from the age of six, one 3 mL bottle breathed through the inhaler, and a second if needed.
    The most is 6 mL in a day and 15 mL in a week.

    New Zealand also has a 1.5 mL bottle, and another bottle may follow the first up to 6 mL in a day.
  `,
  spec: {
    short: "MOF, MF",
    route: "Inhaled",
    aka: "Penthrane, Penthrox",
    left: "Kidney and liver damage, United States",
    family: "Halogenated ether",
    firstPatient: "Earliest found: neurosurgical patients, reported in May 1960",
    approvals: "United States, 1962",
    maker: "Abbott Laboratories (Penthrane)",
    who: "Not on the 2025 list",
    mac: "0.2%",
    bloodGas: "13",
    formula: "C3H4Cl2F2O"
  },
  sources: [
    "fr", "porter", "cfrWithdrawn", "labMet", "jonesMethoxy", "poznakMeth", "whoEml", "macTable", "pc4116",
    "sh38278910", "sh10951660", "penthroxNz"
  ]
},
{
  id: "fentanyl", name: "Fentanyl", cls: "opi", year: 1960, yearIs: "first made", who: "Paul Janssen",
  status: "use",
  one: "Fentanyl is an opioid about a hundred times as strong as morphine by weight.",
  body: `
    [[person-janssen|Paul Janssen]] made it in 1960.
    The search that led to fentanyl had begun with [[drug-meperidine|meperidine]].
    He expected a stronger and more selective drug to be safer than [[drug-morphine|morphine]].
    Robert Dripps, who headed anesthesiology at the University of Pennsylvania, opposed its approval, because it was strong and could be abused.
    The FDA approved it in 1968 as one of two drugs in a mixture called Innovar.
    Janssen Pharmaceutica later made [[drug-sufentanil|sufentanil]] in 1974 and [[drug-alfentanil|alfentanil]] in 1976.

    One small intravenous dose usually relieves pain for 30 to 60 minutes.
    It slows breathing.
    [[drug-naloxone|Naloxone]] reverses it.
    Illicit fentanyl began to appear on American streets in 2013.
  `,
  works: "Fentanyl acts on opioid receptors to relieve pain and sedate.",
  dose: `
    Before surgery in adults, 50 to 100 mcg intramuscularly, 30 to 60 minutes ahead.

    During minor but painful surgery, 2 mcg/kg in all.
    In major surgery, 2 to 20 mcg/kg.
    In open heart surgery and certain longer, more complicated neurosurgical and orthopedic operations where the stress response would be harmful, 20 to 50 mcg/kg.

    In the middle range, 25 to 100 mcg intravenously or intramuscularly as needed.
    In the high range, from 25 mcg up to half of the first dose.

    Another 50 to 100 mcg, intramuscularly or slowly intravenously over 1 to 2 minutes.

    After surgery, 50 to 100 mcg, which may be repeated in 1 to 2 hours as needed.

    A reduced dose, as low as 2 to 3 mcg/kg.

    To blunt the stress of surgery, 50 to 100 mcg/kg.
    In certain cases up to 150 mcg/kg may be necessary.

    In ventilated patients, about 1 mcg/kg per minute for the first 10 minutes, then about 0.1 mcg/kg per minute.
    When patients are to breathe for themselves, lower rates such as 0.05 to 0.08 mcg/kg per minute.
  `,
  spec: {
    short: "FEN, FENT",
    family: "Opioid, a 4-anilidopiperidine",
    approvals: "United States, 1968, as Innovar",
    aka: "Sublimaze",
    made: "Paul Janssen, 1960",
    maker: "Hospira, as distributor of a generic injection",
    who: "Listed in 2025",
    route: "Intravenous or intramuscular",
    formula: "C22H28N2O",
    form: "Given as the citrate salt. The base is drawn."
  },
  sources: [
    "labFen", "comer", "fentSeries", "hektJanssen", "asa", "labSubli", "whoEml", "pc3345", "sh37428855",
    "sh30792614", "dmFen", "ukFen"
  ]
},
{
  id: "ketamine", name: "Ketamine", cls: "ind", year: 1964, yearIs: "first patient",
  who: "Calvin Stevens, Edward Domino, Guenter Corssen", status: "use",
  from: "phencyclidine",
  one: "Ketamine puts patients to sleep, relieves pain and raises the blood pressure.",
  body: `
    It replaced a related drug, [[drug-phencyclidine|phencyclidine]], which could leave patients delirious for a long time.
    The S form is also sold separately as [[drug-esketamine|esketamine]].
    The chemist Calvin Stevens made ketamine for Parke-Davis in 1962.
    The first person received it on August 3, 1964.
    Edward Domino’s wife suggested the word dissociative for the state it causes.
    The United States approved it in 1970.

    It became a common anesthetic on battlefields.
    [[drug-propofol|Propofol]] lowers the blood pressure, [[drug-etomidate|etomidate]] hardly changes it, and ketamine raises it.
    Doctors chose it to sedate the boys rescued from the cave at [[case-tham-luang|Tham Luang]].
  `,
  works: "Ketamine blocks the NMDA receptor, which carries excitatory signals between nerve cells.",
  dose: `
    To start anesthesia, 1 to 4.5 mg/kg intravenously, given over a minute.
    On average, 2 mg/kg gives 5 to 10 minutes of surgical anesthesia.

    Intramuscularly, 6.5 to 13 mg/kg.

    To keep a patient asleep, half to all of the first dose is repeated as needed.
    For an adult, the label also gives a slow infusion of 0.1 to 0.5 mg per minute.
  `,
  spec: {
    short: "KET",
    approvals: "United States, 1970",
    maker: "Parke-Davis",
    route: "Intravenous or intramuscular",
    aka: "Ketalar",
    family: "Arylcycloalkylamine",
    made: "Calvin Stevens, 1962",
    firstPatient: "August 3, 1964, University of Michigan",
    who: "Listed in 2025",
    formula: "C13H16ClNO",
    form: `
      Given as the hydrochloride salt.
      The base is drawn.
      It is a mixture of two mirror image forms, so the drawing shows no wedges.
    `
  },
  sources: [
    "eskUK", "rx0", "labKet", "ket", "labPro", "labEto", "deepAna", "chau", "whoEml", "pc3821", "sh42468942",
    "dmKet"
  ]
},
{
  id: "enflurane", name: "Enflurane", cls: "vol", year: 1972, yearIs: "available in the US",
  who: "Ross Terrell", status: "unknown",
  one: "Enflurane was the most widely used inhaled anesthetic for much of the 1970s and 1980s.",
  body: `
    Ross Terrell made it in 1963, and it became available in the [[country-united-states|United States]] in 1972.
    It has the same atoms as [[drug-isoflurane|isoflurane]] in a different arrangement.
    It belongs to the same chemical group as [[drug-halothane|halothane]].

    At high concentrations it changes the electrical activity of the brain in a way that resembles epilepsy.
    A 1984 paper reported grand mal seizures during ear surgery.
    The Canadian product monograph said not to use it in people with convulsive disorders.
    Doctors now rarely use it because of that reputation.
    After it came out, the maker of [[drug-fluroxene|fluroxene]] stopped production.
  `,
  dose: `
    To start anesthesia, 2.0% to 4.5% in the inhaled gas.

    To maintain it, 0.5% to 3.0%.

    For pain relief during a vaginal birth, 0.25% to 1.0% in the inhaled gas.
    During a cesarean section, 0.5% to 1.0% in the inhaled gas.
  `,
  spec: {
    short: "ENF",
    family: "Halogenated ether",
    made: "Ross Terrell, 1963",
    route: "Inhaled",
    left: "Seizure activity on the brain trace",
    approvals: "United States, available by 1972. Approval date not found",
    maker: "AbbVie (Canada, 2012)",
    who: "Not on the 2025 list",
    mac: "1.68%",
    bloodGas: "1.91",
    gwp: "654",
    formula: "C3H2ClF5O",
    form: "The molecule has two mirror image forms, and the drawing does not say which one is shown."
  },
  sources: [
    "spEnfl", "chirality", "enfl", "dewolf", "labEnf", "fiserova", "whoEml", "macTable", "gwpUba", "pc3226",
    "mitra", "sh2686490"
  ]
},
{
  id: "pancuronium", name: "Pancuronium", cls: "rel", year: 1967, yearIs: "first clinical report",
  who: "W. L. Baird and A. M. Reid", status: "unknown",
  one: "Pancuronium is a synthetic steroid that relaxes skeletal muscle.",
  body: `
    Baird and Reid published their pilot study in humans in October 1967.
    Its effect lasted about as long as that of [[drug-curare|tubocurarine]].
    Pancuronium raised the pulse and blood pressure.
    The liver broke down part of the drug.

    A single group of atoms distinguishes it from [[drug-vecuronium|vecuronium]].
    Vecuronium lacks a methyl group and wears off sooner.
    It entered practice in the 1980s.
    The paralysis can last longer with [[drug-magnesium-sulfate|magnesium sulfate]].
  `,
  works: "Pancuronium blocks the receptors through which nerves tell muscles to contract.",
  dose: `
    At the start of an operation in adults, 0.04 to 0.1 mg/kg intravenously.
    Later intravenous doses start at 0.01 mg/kg.

    For placing a breathing tube, 0.06 to 0.1 mg/kg.
    Conditions are usually good enough for the tube within 2 to 3 minutes.

    Beyond the first month of life, children need the same intravenous doses as adults.
    Newborns first get an intravenous test dose of 0.02 mg/kg.

    The dose is the same as for general surgery, also after succinylcholine for the breathing tube.
  `,
  spec: {
    short: "PB, PAN",
    family: "Aminosteroid",
    approvals: "Ireland, Pavulon, licensed in 1999 and withdrawn in 2003",
    aka: "Pavulon",
    firstPatient: "Baird and Reid, pilot study, 1967",
    maker: "Hospira, as distributor (2019 label)",
    who: "Not on the 2025 list",
    route: "Intravenous",
    formula: "C35H60N2O4+2",
    form: "Given as the bromide salt. The positive ion is drawn."
  },
  sources: [
    "rx8", "miller", "bairdPilot", "labPan", "pavulonIE", "whoEml", "pc441289", "sh8100283", "sh26540149"
  ]
},
{
  id: "naloxone", name: "Naloxone", cls: "oan", year: 1971, yearIs: "approved in the US",
  who: "Jack Fishman, Mozes Lewenstein", status: "use",
  one: "Naloxone reverses opioids and was approved for overdose in 1971.",
  body: `
    Jack Fishman and Mozes Lewenstein made it and patented it in 1961.
    Harold Blumberg of Endo Laboratories had supplied the idea.
    Earlier drugs that reversed opioids could slow the breathing themselves.
    Naloxone was the first that did not.
    Until 1996 it was given almost only in hospitals.
    That year a group in Chicago began to hand it out.

    The label for [[drug-fentanyl|fentanyl]] names it as an antidote to an overdose.
    The label for [[drug-morphine|morphine]] says to keep it within reach.
    Canada dropped the need for a prescription in March 2016.
    The slowing of breathing from [[drug-buprenorphine|buprenorphine]] can outlast its reversal by naloxone.
  `,
  works: "Naloxone competes with opioids for their receptors in the brain and spinal cord.",
  dose: `
    For an opioid overdose in an adult, 0.4 to 2 mg intravenously to start, repeated every 2 to 3 minutes if needed.
    If 10 mg has brought no response, the diagnosis of an opioid overdose is in question.

    For an adult whose breathing is slowed by opioids after surgery, 0.1 to 0.2 mg intravenously every 2 to 3 minutes.
    Repeat doses may be needed within one to two hours.

    In adults and children, 4 mg as one spray in one nostril.
    If the person does not respond or relapses, another 4 mg spray every 2 to 3 minutes in the other nostril until help arrives.

    In adults and children, 5 mg to start.
    If the desired response is missing after 2 or 3 minutes, another 5 mg may follow, and more every 2 to 3 minutes until help arrives.

    In children, usually 0.01 mg/kg intravenously to start.
    If that is not enough, 0.1 mg/kg may follow.

    In children, steps of 0.005 to 0.01 mg every 2 to 3 minutes, to the degree of reversal wanted.

    In newborns, usually 0.01 mg/kg to start, intravenously, intramuscularly or subcutaneously.
    It may be repeated as in adults after surgery.
  `,
  spec: {
    short: "NAL, NLX",
    family: "Opioid antagonist",
    approvals: "United States, 1971",
    aka: "Narcan",
    made: "Jack Fishman and Mozes Lewenstein, patented in 1961",
    who: "Listed in 2025",
    route: "Intravenous, intramuscular, subcutaneous or nasal",
    formula: "C19H21NO4",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "bupRev", "naltHist", "britchNal", "asa", "labFen", "labMor", "cadthNal", "labNal", "dmNarcan", "whoEml",
    "pc5284596", "sh32858809", "sh43125603", "dmNalH", "dmNarcanRx", "dmZimhi"
  ]
},
{
  id: "althesin", name: "Althesin", cls: "ind", year: 1971, yearIs: "first patients reported", who: "Glaxo",
  status: "gone",
  leftYear: 1984,
  one: "Glaxo withdrew Althesin worldwide in 1984 after reports of allergic reactions.",
  body: `
    Althesin was a mixture of two steroids, alphaxalone and alphadolone.
    It was dissolved in Cremophor EL, a castor oil product.
    It went on sale in Britain in 1972.
    British regulators received 491 reports of suspected reactions.
    Reactions were more common and more severe when patients had it a second time.

    In January 1984, after Italy suspended it, a British committee looked again and advised no action.
    Glaxo withdrew it at the end of February.
    The first version of [[drug-propofol|propofol]] was dissolved in a castor oil product too, and [[person-glen|Iain Glen’s]] team had to replace it.
    [[drug-propanidid|Propanidid]], another drug to start anesthesia, used the same solvent and had the same trouble.
  `,
  works: "Its steroids act on the GABA receptor, which quiets nerve cells.",
  dose: `
    In a study of 100 patients published in 1977, 52 microliters/kg worked like 3 mg/kg of [[drug-thiopental|thiopental]].
    For electroconvulsive therapy, 50 patients of 16 to 60 years received 0.07 mL/kg intravenously.
    For planned cesarean birth, 50 healthy mothers received 60 to 70 microliters/kg.

    To start anesthesia, 0.055 mL/kg.

    In patients of 20 to 60 years, 13.7 mcg/kg per minute was enough for half of them and 18.1 mcg/kg per minute for 95%.
    In patients of 55 to 80 years, 11.0 mcg/kg per minute was enough for half of them and 16.4 mcg/kg per minute for 95%.
  `,
  spec: {
    short: "ALF, ALFX",
    family: "Steroid anesthetics",
    route: "Intravenous",
    left: "Allergic reactions",
    aka: "CT1341",
    firstPatient: "Earliest found: a clinical study reported in January 1971",
    approvals: "Used from 1972 to 1984, never in the United States",
    who: "Not on the 2025 list",
    form: "Althesin was a mixture of two steroids. Both are drawn, alphaxalone first.",
    formula: "Alphaxalone C21H32O3 and alphadolone acetate C23H34O5",
    maker: "Glaxo"
  },
  sources: [
    "hansard", "kharasch", "las", "baldo23", "orguc", "cornetAlth", "ct1341", "whoEml", "pc104845", "pc24733",
    "sh40918226", "sh42864009", "alEct", "alCes", "alEars", "alRates", "alAge"
  ]
},
{
  id: "etomidate", name: "Etomidate", cls: "ind", year: 1972, yearIs: "introduced",
  who: "Janssen Pharmaceutica", status: "use",
  one: "Etomidate puts patients to sleep with little effect on the heart and blood vessels.",
  body: `
    [[person-janssen|Paul Janssen’s]] company was looking for drugs against fungus when it found etomidate.
    It reached patients in 1972.
    It works within a minute and lasts three to five.

    It also stops the adrenal glands from making steroid hormones, and that lasts much longer than the sleep.
    In 1983 Ledingham and Watt reported that more intensive care patients died when they were sedated with long infusions of it than with benzodiazepines.
    Doctors stopped giving it as a long infusion.
    [[drug-ketamine|Ketamine]] is different again, because it raises the blood pressure.
    As drugs such as etomidate and propofol arrived, barbiturates such as [[drug-methohexital|methohexital]] were used less in anesthesia.
  `,
  works: `
    Etomidate acts on the GABA receptor, which quiets nerve cells.
    It stops an enzyme in the adrenal glands called 11β-hydroxylase.
  `,
  dose: `
    To start anesthesia in patients over the age of ten, 0.3 mg/kg intravenously over 30 to 60 seconds.
    For them the range is 0.2 to 0.6 mg/kg.

    To start anesthesia in an older adult, 0.15 to 0.2 mg/kg, then adjusted to the effect.
    Children under 15 sometimes need up to 30% more than the adult dose of 0.3 mg/kg.

    To put a breathing tube into a critically ill adult, 0.2, 0.25 or 0.3 mg/kg intravenously.

    Repeat doses that are usually smaller than the first, set for each patient.
  `,
  spec: {
    short: "ETO, ET",
    maker: "Janssen",
    route: "Intravenous",
    family: "Imidazole derivative",
    made: "Janssen, 1964",
    firstPatient: "In use in Europe from 1972",
    approvals: "United States, September 7, 1982",
    who: "Not on the 2025 list",
    aka: "Amidate, Hypnomidate",
    formula: "C14H16N2O2",
    form: "A single mirror image form, shown by the wedge."
  },
  sources: [
    "labEto", "etom", "labKet", "barbHistory", "valkEto", "obAmidate", "whoEml", "pc667484", "mitra",
    "sh40068374", "sh41834878", "dmEto", "ukEtoEmul", "rsi26"
  ]
},
{
  id: "midazolam", name: "Midazolam", cls: "ben", year: 1973, yearIs: "first made",
  who: "Armin Walser, Hoffmann-La Roche", status: "use",
  from: "diazepam",
  one: "Midazolam is a sedative that leaves patients with little memory of a procedure.",
  body: `
    Armin Walser, a Swiss chemist at Hoffmann-La Roche, wanted an injectable replacement for Valium.
    He says that his group found it in 1973.
    It was made to dissolve in water.
    The FDA approved it in 1985.

    Deaths were reported in the first years, and in 1989 a California anesthesiologist urged smaller doses for older patients.
    [[drug-remimazolam|Remimazolam]] is a newer relative that wears off faster.
    A nurse looking for it in 2017 took [[drug-vecuronium|vecuronium]] by mistake, and [[case-murphey|Charlene Murphey]] died.

    See also [[hard-executions|drugs and executions]].
  `,
  works: `
    Midazolam strengthens GABA, the main signal that quiets nerve cells.
    For patients on a ventilator there is also [[drug-dexmedetomidine|dexmedetomidine]], which sedates in another way.
  `,
  dose: `
    Before surgery in low-risk adults under 60, 0.07 to 0.08 mg/kg intramuscularly, which is about 5 mg.
    In a study of people of 60 or more who had no opioid, 2 to 3 mg was enough.
    For some older patients 1 mg may do, if lighter and shorter sedation is acceptable.

    In healthy adults under 60, no more than 2.5 mg over at least 2 minutes to begin, and as little as 1 mg may be enough.
    A total above 5 mg is not usually needed.
    For people of 60 or more, and for the weakened or chronically ill, no more than 1.5 mg over at least 2 minutes to begin.
    In them a total above 3.5 mg is not usually needed.
    To maintain sedation, steps of a quarter of the dose that first worked.

    Without other sedatives, adults under 55 usually need 0.3 to 0.35 mg/kg over 20 to 30 seconds.
    Above 55 the label recommends 0.3 mg/kg.
    With severe illness and no other sedative, 0.2 to 0.25 mg/kg is usually enough.
    After an opioid or another sedative, 0.25 mg/kg is usually enough under 55.
    After such a drug, low-risk patients over 55 receive 0.2 mg/kg.
    With severe illness after such a drug, as little as 0.15 mg/kg may be enough.

    If a first dose is needed, 0.01 to 0.05 mg/kg intravenously, given slowly.
    Then 0.02 to 0.1 mg/kg per hour.

    From 6 months to 5 years, 0.05 to 0.1 mg/kg intravenously to begin.
    The total may reach 0.6 mg/kg but does not usually exceed 6 mg.
    From 6 to 12 years, 0.025 to 0.05 mg/kg to begin and up to 0.4 mg/kg in total, usually not above 10 mg.
    From 12 to 16 years the label uses the adult doses.
    Intramuscularly, 0.1 to 0.15 mg/kg is usually effective.

    A single dose of 0.25 to 0.5 mg/kg, up to 20 mg.

    In children, 0.05 to 0.2 mg/kg over at least 2 to 3 minutes to begin.
    Then 0.06 to 0.12 mg/kg per hour.
    In newborns under 32 weeks, 0.03 mg/kg per hour.
    In newborns over 32 weeks, 0.06 mg/kg per hour.

    For status epilepticus in adults, 10 mg once intramuscularly.
    For a cluster of seizures, 5 mg intranasally in one nostril.
    If the first has not worked after 10 minutes, a second 5 mg may follow in the other nostril.
  `,
  disagree: "The Anesthesia Patient Safety Foundation gives 1985 for the approval. KJZZ gives 1984.",
  spec: {
    short: "MDZ",
    family: "Benzodiazepine",
    aka: "Versed",
    made: "Armin Walser’s team, Hoffmann-La Roche, 1973",
    approvals: "United States, December 20, 1985",
    maker: "Hoffmann-La Roche",
    who: "Listed in 2025",
    route: "Intravenous, intramuscular, rectal, nasal or per os",
    formula: "C18H13ClFN3",
    form: "Dissolved as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "labMid", "kjzz", "apsfMid", "remi", "nprVandy", "gabaRev", "labDex", "walserMid", "obVersed", "whoEml",
    "pc4192", "sh40068645", "dmMidH", "dmMidSyr", "dmMidRafa", "dmNayz"
  ]
},
{
  id: "dantrolene", name: "Dantrolene", cls: "oth", year: 1979, yearIs: "approved for malignant hyperthermia",
  who: "Keith Ellis, Gaisford Harrison", status: "use",
  one: "Dantrolene treats [[slang|malignant hyperthermia]].",
  body: `
    H. R. Snyder and three colleagues made it in 1967, as a new kind of muscle relaxant.
    Keith Ellis worked out how it acts.
    He read about pigs with stiff muscles and sent the drug to [[person-harrison|Gaisford Harrison]] in Cape Town to try.
    Harrison showed that it treated the condition in pigs.

    The FDA approved it for people with the condition in 1979.
    Deaths fell from 70% or 80% of cases in the 1970s to below 10%.
    The condition was first described in [[case-melbourne|a student in Melbourne]].
  `,
  works: "Dantrolene cuts the release of calcium inside muscle cells, so the muscle stops contracting and making heat.",
  dose: `
    At least 1 mg/kg intravenously at once, repeated as needed up to 10 mg/kg in all.
    If the signs come back, dosing starts again at 1 mg/kg.

    The injection starts at a minimum of 1 mg/kg and goes on without a break until the signs fade or 10 mg/kg has been given.
    After the crisis, capsules of 4 to 8 mg/kg a day in four parts follow for 1 to 3 days.
    When capsules are not practical, the intravenous drug may be used after surgery, starting with 1 mg/kg or more as the situation requires.

    Agilus starts at 2.5 mg/kg intravenously, at most 300 mg for one dose, and the dose is repeated every 10 minutes while the main signs last.
    If a total of 10 mg/kg or more is considered, the diagnosis is examined again.

    Ryanodex is given at 2.5 mg/kg intravenously over at least 1 minute, about 75 minutes before surgery.
    The older vials of Dantrium give the same 2.5 mg/kg over about an hour, starting about an hour and a quarter before anesthesia.
    Capsules of 4 to 8 mg/kg a day in three or four parts can be taken for one or two days before surgery, the last one 3 to 4 hours before it.

    Adults start with 25 mg once a day, then take 25 mg, 50 mg and 100 mg three times a day in turn, and never more than 100 mg four times a day.
    Children start with 0.5 mg/kg once a day, then take 0.5, 1 and 2 mg/kg three times a day in turn, with the same upper limit.

    Adults start with 25 mg once a day and reach 50 mg three times a day in the fourth week.
    Long treatment stays at or below 200 mg a day, and up to 400 mg a day is for a limited time of at most 2 months.
  `,
  spec: {
    short: "DAN, DNT",
    maker: "Norwich Eaton",
    aka: "Ryanodex",
    family: "Hydantoin derivative",
    made: "Snyder and colleagues, 1967",
    approvals: "United States, 1974, and for malignant hyperthermia in 1979",
    who: "Not on the 2025 list",
    route: "Intravenous (Ryanodex)",
    formula: "C14H10N4O5",
    form: "Given as the sodium salt. The drawing shows dantrolene without sodium."
  },
  sources: [
    "dan", "labDan", "snyder67", "pollockEllis", "uctHarrison", "fdaBull79", "mhausDen", "lDen", "mhReview",
    "mhausReport", "whoEml", "pc6914273", "sh8361166", "sh42826010", "danRya", "danIvUs", "danAgil",
    "danCapUs", "danCapUk"
  ],
  disagree: "A 2015 review puts deaths from malignant hyperthermia lower, at under 5% in 2006."
},
{
  id: "vecuronium", name: "Vecuronium", cls: "rel", year: 1980, yearIs: "first patients reported",
  who: "D. S. Savage, Organon", status: "use",
  from: "pancuronium",
  one: "Vecuronium is pancuronium with one methyl group removed.",
  body: `
    [[drug-pancuronium|Pancuronium]] also blocked signals of the vagus nerve, and it raised the pulse.
    D. S. Savage and two colleagues found vecuronium among its relatives.
    In cats it left the vagus nerve alone until the dose was about sixty times what relaxes the muscles.
    J. F. Crul and L. D. J. Booij reported its first use in patients in 1980.
    Eighteen people received it under the name Org NC 45.
    At the doses tested, no fast pulse and no change in blood pressure was seen.
    Repeated doses did not build up.

    [[drug-sugammadex|Sugammadex]] can reverse it.
    The block can last longer with [[drug-magnesium-sulfate|magnesium sulfate]].
  `,
  works: "Vecuronium takes the place of acetylcholine at the receptors where nerve meets muscle, and the muscle does not contract.",
  dose: `
    To start, 0.08 to 0.1 mg/kg intravenously, which allows a breathing tube after 2.5 to 3 minutes.
    Under [[tech-balanced|balanced anesthesia]], that lasts about 25 to 30 minutes.
    The twitch returns to 25% of its starting height in about 25 to 40 minutes and to 95% in about 45 to 65 minutes.

    More than 5 minutes after the inhaled agent starts, or once it reaches a steady level, the label allows a reduction of about 15%, to 0.06 to 0.085 mg/kg.

    The starting dose may have to fall to 0.04 to 0.06 mg/kg under inhalation anesthesia or 0.05 to 0.06 mg/kg under balanced anesthesia.

    The maintenance dose is 0.01 to 0.015 mg/kg, usually first needed within 25 to 40 minutes of the initial injection.
    Further doses may follow about every 12 to 15 minutes if needed.

    After an intubating dose of 80 to 100 mcg/kg, the infusion can start about 20 to 40 minutes later at 1 mcg/kg per minute.
    The rate is adjusted to keep the twitch response to nerve stimulation 90% below its starting value.
    Average rates range from 0.8 to 1.2 mcg/kg per minute.
    With enflurane or isoflurane at a steady level, the rate may need to fall by 25 to 60% at 45 to 60 minutes after the intubating dose.

    At 10 to 16 years the dose per kilogram is about the same as in adults.
    From 1 to 10 years children may need a slightly larger first dose and more frequent supplements.
    Infants older than 7 weeks and under a year are more sensitive than adults at the same dose per kilogram.
  `,
  spec: {
    short: "VEC, VB",
    family: "Aminosteroid",
    firstPatient: "Reported in 1980 by Crul and Booij",
    aka: "Org NC 45",
    made: "D. S. Savage, T. Sleigh and I. Carlyle",
    approvals: "United States, April 30, 1984",
    maker: "Organon (Norcuron)",
    who: "Listed in 2025, with [[drug-atracurium|atracurium]] as an alternative",
    route: "Intravenous",
    formula: "C34H57N2O4+",
    form: "Given as the bromide salt. The positive ion is drawn."
  },
  sources: [
    "rx8", "miller", "durant79", "savage80", "crul", "labSug", "labVec", "obNorcuron", "whoEml", "pc39765",
    "sh34820250", "sh33552259", "dmVec"
  ]
},
{
  id: "isoflurane", name: "Isoflurane", cls: "vol", year: 1971, yearIs: "first clinical report",
  who: "Ross Terrell", status: "use",
  from: "enflurane",
  one: "Isoflurane was held back for years by a cancer report that turned out to be wrong.",
  body: `
    It was first made in 1965, two years after [[drug-enflurane|enflurane]].
    It did no harm to organs in tests, and its makers planned to release it in 1975.
    Shortly before that, Thomas Corbett reported liver tumors in mice that had been given it.
    More studies showed that the cause was a contaminant in the food of the mice, polybrominated biphenyls.
    The drug was released in 1981.

    [[person-eger|Edmond Eger]] worked on early studies of it in people.
    Its smell limits how fast a patient can be put to sleep with it, unlike [[drug-sevoflurane|sevoflurane]].
  `,
  works: `
    Isoflurane opens a potassium channel called TREK-1, which quiets nerve cells.
    It appears to share a site of action with [[drug-halothane|halothane]].
    [[drug-enflurane|Enflurane]] has the same atoms in a different arrangement.
  `,
  dose: `
    To put a patient to sleep, 1.5% to 3% of the gas breathed usually brings surgical anesthesia in 7 to 10 minutes.
    The UK text begins at 0.5% and gives 1.3% to 3% for the same effect in the same time.

    To keep the patient asleep, 1% to 2.5% with nitrous oxide.
    With oxygen alone, another 0.5% to 1% may be needed.
    The UK text puts the range with pure oxygen at 1.5% to 3.5%.

    It is cut to 0.5% at the end of the operation, or to 0% while the wound is closed.

    Up to 0.75% has been shown to be safe.

    The pump starts at 3 mL an hour and is adjusted in steps of 0.5 to 1 mL an hour.
    At the end of a breath the long-term limit is 1%, with up to 1.5% for short periods.

    The pump starts at 2 mL an hour and is adjusted in steps of 0.5 to 1 mL an hour.

    In oxygen it is 1.28% at 19 to 30 years, 1.15% at 31 to 55 and 1.05% at 55 to 83.
    With 70% nitrous oxide the same groups need 0.56%, 0.5% and 0.37%.
    The need is highest from 1 to 6 months of age, at 1.87%, and in infants born before 32 weeks it is 1.28%.
  `,
  disagree: `
    A thesis from the University of Cape Town dates the release to 1981.
    The current label gives 1979 for the first American approval.
  `,
  spec: {
    short: "ISO",
    bloodGas: "1.43",
    route: "Inhaled",
    aka: "Forane",
    family: "Halogenated ether",
    made: "1965",
    firstPatient: "Earliest found: a report published in May 1971",
    approvals: "United States, 1979",
    maker: "Made for Baxter",
    who: "Listed in 2025",
    mac: "1.15% at ages 31 to 55",
    gwp: "539",
    formula: "C3H2ClF5O",
    form: "The molecule has two mirror image forms, and the drawing does not say which one is shown."
  },
  sources: [
    "isoBall", "lEger", "labIso", "labSev", "chau", "spEnfl", "dobkinFor", "whoEml", "macTable", "gwpUba",
    "pc3763", "mitra", "sh42662488", "ukIso", "seSeda"
  ]
},
{
  id: "atracurium", name: "Atracurium", cls: "rel", year: 1981, yearIs: "first patients reported",
  who: "J. B. Stenlake", status: "use",
  one: "Atracurium is a muscle relaxant that breaks down by itself in the body.",
  body: `
    J. B. Stenlake and four colleagues designed it around a reaction that breaks the molecule down.
    The reaction, called Hofmann elimination, needs no enzyme and runs at the body’s normal acidity.
    So the block lasts about as long in patients whose kidneys or liver work badly.

    R. Hughes and D. J. Chapple tested it in cats, dogs and monkeys.
    A report on anesthetized people came out in 1981.
    The block wore off quickly by itself, and [[drug-neostigmine|neostigmine]] could reverse it.
    [[drug-sugammadex|Sugammadex]] does not work on it, because that drug binds only steroid relaxants.
    The block can last longer with [[drug-magnesium-sulfate|magnesium sulfate]].
  `,
  works: "Atracurium competes with acetylcholine for the receptors on muscle, so the nerve’s signal does not get through.",
  dose: `
    To start, 0.4 to 0.5 mg/kg intravenously for most adults, which allows a breathing tube after 2 to 2.5 minutes.
    Under [[tech-balanced|balanced anesthesia]], that generally lasts 20 to 35 minutes.

    For maintenance the label gives 0.08 to 0.10 mg/kg, generally first needed 20 to 45 minutes after the initial injection.
    Under balanced anesthesia the usual interval thereafter is about 15 to 25 minutes.

    With isoflurane or enflurane already at steady state the label reduces the initial dose to 0.25 to 0.35 mg/kg.
    After succinylcholine for intubation under balanced anesthesia it gives 0.3 to 0.4 mg/kg.

    From one month to two years under halothane anesthesia the label gives 0.3 to 0.4 mg/kg.
    From two years it makes no adjustment for age.

    The first intravenous dose is 0.3 to 0.4 mg/kg, slowly or in divided doses over one minute.

    After an initial injection of 0.3 to 0.5 mg/kg the infusion may need to start at 9 to 10 mcg/kg/min.
    Under balanced anesthesia 5 to 9 mcg/kg/min then maintains 89% to 99% block in most patients.
    The label reduces the rate by about a third under steady-state isoflurane or enflurane.
    In bypass surgery with cooling to 25 to 28°C, about half the usual rate was needed.

    The average rates in the studies were 11 to 13 mcg/kg/min, with a range of 4.5 to 29.5 mcg/kg/min.
  `,
  spec: {
    short: "ATR, ATC",
    family: "Benzylisoquinoline",
    made: "J. B. Stenlake and colleagues",
    aka: "Tracrium",
    firstPatient: "Earliest found: a report in January 1981",
    maker: "Wellcome (Tracrium), later Gland Pharma for Hospira (2021 label)",
    who: "Listed in 2025",
    route: "Intravenous",
    formula: "C53H72N2O12+2",
    form: `
      Given as the besylate salt.
      The positive ion is drawn.
      The molecule’s symmetry limits it to ten possible isomers.
    `
  },
  sources: [
    "rx8", "fisherAtr", "stenlake83", "labAtr", "hughesAtr", "payne", "payneAtr", "neoSug", "miller",
    "obTracrium", "whoEml", "pc47319", "sh10357341", "sh39512828", "meiAtr", "smrAtr", "wellTrac"
  ]
},
{
  id: "propofol", name: "Propofol", cls: "ind", year: 1977, yearIs: "first patients", who: "Iain Glen",
  status: "use",
  one: `
    “Why does a propofol injection look milky?”
    Pure propofol is an oil.
    Diprivan carries it in a white emulsion of tiny oil droplets in water.
    Anesthesia usually begins [[myth-counting-backward|within 40 seconds]] of the start of injection.
  `,
  body: `
    In 1973 [[person-glen|Iain Glen]]’s team tested propofol in [[field-animals|mice]].
    Poor water solubility led to trials with Cremophor EL, a castor oil derivative used in [[drug-althesin|Althesin]] and [[drug-propanidid|propanidid]].
    Despite concerns about Cremophor, the team voted five to four to continue in 1979.
    With better manufacturing methods, the team revisited emulsions in 1981.
    Clinical trials of the emulsion began in 1983.
    Britain approved it in 1986 and the United States in 1989.

    Diprivan contains soybean oil and [[myth-egg-allergy-propofol|purified egg phospholipids]].
    It often lowers the blood pressure.
    Sedation with it in intensive care has been linked, in adults and children, to [[case-propofol-infusion|propofol infusion syndrome]], a failure of several organs that has caused deaths.
    Long, high-dose infusions are a major risk.
    The CDC linked hepatitis C at a clinic in [[case-las-vegas|Las Vegas]] to shared vials of it and reused syringes, and [[case-jackson|Michael Jackson]] died of it in 2009.
  `,
  works: `
    Propofol is thought to strengthen the effect of GABA, the main signal that quiets nerve cells.
    Another sedative, [[drug-dexmedetomidine|dexmedetomidine]], is used for patients on a ventilator, who can be woken from it easily.
  `,
  dose: `
    To start anesthesia in a healthy adult under 65, 2 to 2.5 mg/kg intravenously.
    In an older, weakened or seriously ill adult, 1 to 1.5 mg/kg.
    In a healthy child of 3 to 16, 2.5 to 3.5 mg/kg.

    To keep an adult asleep during general surgery, 100 to 200 mcg/kg per minute with nitrous oxide.
    In an older, weakened or seriously ill adult, 50 to 100 mcg/kg per minute.
    In a healthy child between 2 months and 16 years, 125 to 300 mcg/kg per minute.

    To keep most healthy adults under 65 sedated during a procedure, 25 to 75 mcg/kg per minute.
    Most older, weakened or seriously ill adults need 80% of the usual dose.

    To keep an adult sedated on a ventilator in intensive care, usually 5 to 50 mcg/kg per minute, and no more than 4 mg/kg per hour unless the benefit outweighs the risk.

    The label does not recommend it for sedating children, whether for a procedure or in intensive care.
  `,
  spec: {
    short: "PPF, PRO",
    maker: "ICI",
    approvals: "Britain, 1986 and United States, 1989",
    route: "Intravenous",
    aka: "Diprivan",
    family: "Phenol derivative",
    made: "Chosen from ICI’s collection, and first seen to work in mice in May 1973",
    firstPatient: "Kay and Rolly, Belgium, 1977",
    who: "Listed in 2025",
    formula: "C12H18O"
  },
  sources: [
    "labPro", "diprivan26", "las", "dmPro", "glenEssay", "mmwrVegas", "murrayCourt", "cdcTable", "gabaRev",
    "labDex", "weerink17", "whoEml", "pc4943", "sh41456946", "sh41013225"
  ]
},
{
  id: "sevoflurane", name: "Sevoflurane", cls: "vol", year: 1981, yearIs: "first volunteers reported",
  who: "Bernard Regan", status: "use",
  one: "Sevoflurane is mild enough to the airway for children to breathe it to sleep.",
  body: `
    Japan approved it first, on January 23, 1990.
    The United States followed in June 1995.
    It has no sharp smell, and [[drug-isoflurane|isoflurane]] has a mild one.

    It leaves the blood quickly, so patients wake soon after it is turned off.
    In 2023 the WHO added it to the lists of essential medicines for adults and for children.
    The committee noted that it [[field-climate|warms the climate]] less than [[drug-halothane|halothane]] and isoflurane.
    [[person-eger|Edmond Eger]] worked on early studies of it in people.

    See also [[myth-children-and-one-anesthetic|children and one anesthetic]].
  `,
  works: "Drugs of this kind strengthen GABA, which quiets nerve cells, block NMDA receptors, which excite them, or do both.",
  dose: `
    An adult who breathes in up to 5% usually reaches surgical anesthesia in less than 2 minutes.

    For a child the figure is up to 7%, again usually with surgical anesthesia in less than 2 minutes.

    The first breaths hold 0.5% to 1%, and steps of the same size follow up to a maximum of 8%.

    To keep a patient asleep, 0.5% to 3% of the gas breathed.

    Its [[slang|MAC]] at the age of 40 is 2.1% in oxygen.
    In oxygen it is 3.3% in the first month of life after a full-term birth and 3% from then to 6 months.
    Children from 6 months to under 3 years have 2.8%, and those aged 3 to 12 have 2.5%.
    It is 2.6% at age 25, 1.7% at 60 and 1.4% at 80.
    With 65% nitrous oxide the figures are 1.4% at 25, 1.1% at 40, 0.9% at 60 and 0.7% at 80.
  `,
  spec: {
    short: "SEV, SEVO",
    approvals: "Japan, 1990 and United States, 1995",
    mac: "2.1% at age 40",
    bloodGas: "0.63 to 0.69",
    route: "Inhaled",
    aka: "Ultane",
    family: "Halogenated ether",
    made: "Early 1970s",
    firstPatient: "Earliest found: six volunteers, reported in February 1981",
    maker: "AbbVie, under license from Maruishi",
    who: "Listed in 2025",
    gwp: "195",
    formula: "C4H3F7O"
  },
  sources: [
    "labSev", "whoSevo", "labIso", "who23", "lEger", "gabaRev", "chau", "sevoRev", "holaday", "whoEml",
    "gwpUba", "pc5206", "sh43079635", "sh41061010", "ukSevo"
  ]
},
{
  id: "desflurane", name: "Desflurane", cls: "vol", year: 1990, yearIs: "first volunteers reported",
  who: "Edmond Eger and others", status: "lim",
  from: "isoflurane",
  one: "Desflurane has been restricted in the European Union since January 1, 2026.",
  body: `
    The United States approved it in 1992.
    [[person-eger|Edmond Eger]] worked on early studies of it in people.
    It [[idea-uptake|dissolves very little in blood]], so patients wake quickly.
    It boils at 22.8°C, close to room temperature, and needs a vaporizer of its own.
    The US label rules out [[term-induction|induction]] in children because of the frequency of serious airway problems, while [[drug-sevoflurane|sevoflurane]] is suitable for it.

    A kilogram of it warms the planet as much as 2.5 tonnes of carbon dioxide.
    A European regulation now allows it only when there is a medical reason.

    See also [[myth-redheads|the myth about redheads]].
  `,
  dose: `
    Adults often began with 3%, raised by 0.5% to 1% every 2 to 3 breaths.
    With 4% to 11% at the end of a breath, with or without nitrous oxide, they were anesthetized within 2 to 4 minutes.

    Desflurane can then be started at about 0.5 to 1 MAC.

    To keep an adult asleep, 2.5% to 8.5% of the gas breathed.
    With nitrous oxide the UK text lowers this to 2% to 6%.

    For children, 5.2% to 10%.

    Here the label’s ceiling is 0.8 MAC.

    With nitrous oxide and oxygen, 1% to 4% has been used.

    In oxygen the MAC is 7.3% at age 25, 6% at 45 and 5.2% at 70.
    With 60% nitrous oxide these fall to 4%, 2.8% and 1.7%.
    In oxygen it is 9.2% at 2 weeks of age, peaks at 10% at 9 months and is 8.1% at 7 years.
  `,
  spec: {
    short: "DES",
    approvals: "United States, 1992",
    bloodGas: "0.424",
    route: "Inhaled",
    aka: "Suprane",
    family: "Halogenated ether, isoflurane with fluorine in place of chlorine",
    firstPatient: "Earliest found: volunteers, reported in January 1990",
    maker: "Made for Baxter",
    who: "Not on the 2025 list",
    mac: "6% at age 45",
    gwp: "2,590",
    left: "Limited in the European Union because it warms the climate",
    formula: "C3H2F6O",
    form: "A mixture of two mirror image forms, so the drawing shows no wedges."
  },
  sources: [
    "desg", "labDes", "lEger", "jonesDes", "labSev", "whoEml", "macTable", "gwpUba", "pc42113", "targHalo",
    "sh36170891", "ukDes"
  ]
},
{
  id: "rocuronium", name: "Rocuronium", cls: "rel", year: 1990, yearIs: "first patients reported",
  who: "Organon", status: "use",
  from: "vecuronium",
  one: "Rocuronium is a muscle relaxant that the FDA approved on March 17, 1994.",
  body: `
    Organon got the approval, under the name Zemuron.
    In 1988 W. C. Bowman’s group in Glasgow reported on weaker versions of [[drug-pancuronium|pancuronium]] and [[drug-vecuronium|vecuronium]] in cats.
    The weaker ones started to work faster.
    In a study of 99 patients and five relaxants, only [[drug-sux|succinylcholine]] was faster than rocuronium.

    A Cochrane review pooled 50 trials with 4,151 people.
    Succinylcholine gave better conditions for placing a breathing tube.
    The difference disappeared at a higher dose of rocuronium.
    Succinylcholine also wears off sooner, but [[drug-sugammadex|sugammadex]] can now reverse rocuronium quickly.
    [[drug-magnesium-sulfate|Magnesium sulfate]] can prolong the block.
  `,
  works: "Rocuronium blocks the receptors that acetylcholine would use to make a muscle contract.",
  dose: `
    To place a breathing tube, 0.6 mg/kg intravenously.
    Under an opioid and nitrous oxide, that gives about 31 minutes of relaxation, with a range from 15 to 85.
    The label also allows 0.45 mg/kg, with a median of 22 minutes of clinical relaxation under the same anesthesia.
    In adults aged 65 or more the median at 0.6 mg/kg was 46 minutes.

    For a rapid sequence induction, 0.6 to 1.2 mg/kg.
    Most patients have good or excellent conditions for intubation in less than 2 minutes.

    When the first twitch had returned to 25% of its starting height, maintenance doses of 0.1, 0.15 and 0.2 mg/kg gave median durations of 12, 17 and 24 minutes respectively.

    The starting rate is 10 to 12 mcg/kg per minute.
    Rates in trials ranged from 4 to 16 mcg/kg per minute.
    With steady levels of enflurane or isoflurane the rate may need to fall by 30 to 50% at 45 to 60 minutes after the intubating dose.

    The recommended dose is 0.6 mg/kg, with 0.45 mg/kg as an alternative.
    With sevoflurane for induction both doses generally give good or excellent conditions within 75 seconds.

    When the third twitch returns, the label gives a bolus of 0.15 mg/kg.
    Alternatively, at the return of the second twitch it gives an infusion of 7 to 10 mcg/kg per minute.
    Requirements are lowest in newborns and highest in children over 2 through 11 years.
  `,
  spec: {
    short: "ROC, RB",
    family: "Aminosteroid, a relative of vecuronium",
    approvals: "United States, March 17, 1994",
    maker: "Organon",
    route: "Intravenous",
    aka: "Zemuron",
    firstPatient: "Earliest found: Wierda and colleagues, April 1990",
    who: "Not on the 2025 list",
    formula: "C32H53N2O4+",
    form: "Given as the bromide salt. The positive ion is drawn."
  },
  sources: [
    "rx8", "dfZem", "labRoc", "bowman88", "kopman99", "coch", "neoSug", "labSug", "wierdaRoc", "whoEml",
    "pc441290", "tianRoc", "sh41834878", "sh33552259", "dmRoc"
  ]
},
{
  id: "remifentanil", name: "Remifentanil", cls: "opi", year: 1993, yearIs: "first patients reported",
  who: "Glaxo Wellcome", status: "use",
  from: "fentanyl",
  one: "Remifentanil is an opioid whose pain relief fades within 5 to 10 minutes of stopping it.",
  body: `
    A team at Glaxo Wellcome discovered it, and the FDA approved it in 1996.
    Enzymes in the blood and tissues break it down.
    Other opioids depend on an organ to remove them.
    After it is stopped, the level in the blood halves in about 3.2 minutes in healthy adults.

    The pain relief [[idea-half-time|ends as fast]] as the drug does, so the label calls for another painkiller before it is stopped.
    Postoperative nausea and vomiting were more common with remifentanil than with [[drug-fentanyl|fentanyl]] in a gynecologic study, but the reverse was true in children having eye surgery.
    The same team went on to start the work that led to [[drug-remimazolam|remimazolam]].
    It belongs to the same chemical family as fentanyl, [[drug-sufentanil|sufentanil]] and [[drug-alfentanil|alfentanil]].
  `,
  works: "Remifentanil switches on opioid receptors, which dulls pain and slows breathing.",
  dose: `
    To start anesthesia in adults, 0.5 to 1 mcg/kg per minute by infusion, with another anesthetic.
    If the breathing tube is to go in less than 8 minutes after the infusion starts, a first dose of 1 mcg/kg may be given over 30 to 60 seconds.
    The rate is lowered once the breathing tube is in.

    With isoflurane or propofol, 0.25 mcg/kg per minute, in a range from 0.05 to 2.
    With nitrous oxide, 0.4 mcg/kg per minute, in a range from 0.1 to 2.
    Every 2 to 5 minutes the rate can go up by 25 to 100% or down by 25 to 50%.
    For light anesthesia or a brief surge of surgical stress, an added 1 mcg/kg may be given every 2 to 5 minutes.

    From 1 to 12 years, with nitrous oxide and halothane, sevoflurane or isoflurane, 0.25 mcg/kg per minute, in a range from 0.05 to 1.3.
    From birth to 2 months, with nitrous oxide, 0.4 mcg/kg per minute, in a range from 0.4 to 1.

    To begin, 0.1 mcg/kg per minute.
    Every 5 minutes the rate may change by 0.025 mcg/kg per minute.
    Rates above 0.2 mcg/kg per minute are linked with fewer than 8 breaths a minute.

    One intravenous dose of 0.5 to 1 mcg/kg over 30 to 60 seconds, 90 seconds before the block.
    Or an infusion of 0.1 mcg/kg per minute from 5 minutes before the block, lowered to 0.05 after it.
    With 2 mg of midazolam, the table gives a single intravenous dose of 0.5 mcg/kg over 30 to 60 seconds or an infusion of 0.05 mcg/kg per minute before the block and 0.025 after it.

    Over 65, the starting dose is cut by 50%.
    More than 30% above ideal weight, the starting dose is based on ideal weight.

    To begin, 0.1 to 0.15 mcg/kg per minute.
    The rate changes in steps of 0.025 mcg/kg per minute, at least 5 minutes apart.
  `,
  spec: {
    short: "REM, REMI",
    family: "Opioid, a 4-anilidopiperidine",
    approvals: "United States, 1996",
    aka: "Ultiva",
    firstPatient: "Earliest found: ten volunteers and 24 surgical patients, in two reports of November 1993",
    maker: "Glaxo Wellcome",
    who: "Not on the 2025 list",
    formula: "C20H28N2O5",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "dcUlt", "remi", "remif", "fentSeries", "westRemi", "eganRemi", "whoEml", "pc60815", "sh39294818",
    "sh41744507", "dmUltiva", "ukRemi"
  ]
},
{
  id: "ropivacaine", name: "Ropivacaine", cls: "loc", year: 1989, yearIs: "first volunteers reported",
  who: "Bo af Ekenstam", status: "use",
  from: "bupivacaine",
  one: "Ropivacaine is a local anesthetic that seems to be less toxic to the heart than bupivacaine.",
  body: `
    Bo af Ekenstam made it at Bofors in Sweden along with [[drug-bupivacaine|bupivacaine]].
    Astra took the other two drugs of the family but did not want this one.
    A Norwegian firm, Apothekernes Laboratorium, got the rights in the early 1980s.
    It asked for the name propivacaine, and the WHO chose ropivacaine.

    The discovery that bupivacaine could [[case-albright|poison the heart]] spurred its development.
    It is one of two mirror-image forms of the molecule, where bupivacaine is a mixture of both.
    It also weakens the muscles less.
    The United States approved it in 1996.
    In 2006 doctors in Dresden reported that a woman of 84 recovered from an accidental overdose of it after they gave her [[drug-lipid-emulsion|lipid emulsion]].
  `,
  works: "Ropivacaine keeps sodium out of nerve cells, so they cannot pass on their signals.",
  dose: `
    Up to 770 mg in 24 hours has been well tolerated.

    For surgery in adults with an epidural in the lower back, 75 to 150 mg as the 0.5% solution.
    That works within 15 to 30 minutes and lasts 2 to 4 hours.
    With the 0.75% solution it is 113 to 188 mg, which works in 10 to 20 minutes and lasts 3 to 5 hours.
    With the 1% solution it is 150 to 200 mg, which works in 10 to 20 minutes and lasts 4 to 6 hours.
    In the chest it is 25 to 75 mg as the 0.5% solution or 38 to 113 mg as the 0.75% solution, both working in 10 to 20 minutes.
    Each portion is 3 to 5 mL, with time in between to notice a misplaced injection.

    As the 0.5% solution, 100 to 150 mg works in 15 to 25 minutes and lasts 2 to 4 hours.
    As the 0.75% solution, 113 to 150 mg works in 10 to 20 minutes and lasts 3 to 5 hours.

    For a major nerve block, such as the brachial plexus, the 0.5% solution takes 175 to 250 mg, works in 15 to 30 minutes and lasts 5 to 8 hours.
    The 0.75% solution takes 75 to 300 mg, works in 10 to 25 minutes and lasts 6 to 10 hours.
    For small nerves or numbing tissue for surgery, the 0.5% solution takes 5 to 200 mg, works in 1 to 15 minutes and lasts 2 to 6 hours.

    The first dose is 20 to 40 mg, which works in 10 to 15 minutes and lasts 0.5 to 1.5 hours.
    After it comes an infusion of 12 to 28 mg an hour, or further injections of 20 to 30 mg an hour.

    The infusion runs at 12 to 28 mg an hour.

    The 0.2% solution takes 2 to 200 mg and the 0.5% solution 5 to 200 mg, both working in 1 to 5 minutes and lasting 2 to 6 hours.
  `,
  spec: {
    short: "ROP, ROPI",
    approvals: "United States, 1996",
    aka: "Naropin",
    family: "Amide local anesthetic",
    made: "1957",
    firstPatient: "Earliest found: 12 volunteers, reported in November 1989",
    maker: "AstraZeneca (Naropin)",
    who: "Not on the 2025 list",
    route: "Epidural, nerve block or infiltration",
    formula: "C17H26N2O",
    form: `
      Given as the hydrochloride salt.
      The base is drawn.
      It is a single mirror image form, shown by the wedge.
    `
  },
  sources: [
    "ropi", "flaten", "asa", "csaBupi", "dmNar", "litz06", "ropiSynth", "scottRopi", "whoEml", "pc175805",
    "sh42846397", "sh36454013", "ropNow"
  ]
},
{
  id: "rapacuronium", name: "Rapacuronium", cls: "rel", year: 1993, yearIs: "first patients reported",
  who: "Organon", status: "gone",
  from: "pancuronium",
  one: "Rapacuronium was [[case-rapacuronium|withdrawn]] in 2001 after patients died of spasm of the airways.",
  body: `
    It was sold in the United States as Raplon.
    It was proposed as a replacement for [[drug-sux|succinylcholine]] when a breathing tube has to go in quickly.
    Some patients had bronchospasm, in which the muscle around the airways tightens, and some of them died.
    The company said in a letter dated March 27, 2001, that it was taking back every batch.
    In 2012 the FDA announced that it was withdrawing the approval.

    A group at Columbia University looked for the cause.
    In 2003 they reported that the drug binds one type of receptor in the airways, M2, more tightly than another, M3.
    They proposed that this makes the nerves release more acetylcholine, which tightens the airway muscle.
    US regulations list the drug, like [[drug-methoxyflurane|methoxyflurane]], among those withdrawn for reasons of safety or effectiveness.
  `,
  works: "Rapacuronium belonged to the relaxants that block the muscle’s receptors without setting them off first.",
  dose: `
    For placing a breathing tube, 1.5 mg/kg in a trial published in 1999.
    In a trial of adults from 18 to 85 years, 1.5 to 2 mg/kg allowed quick intubation with a short block.
    In a trial of rapid-sequence induction in nine hospitals, patients received 2 or 2.5 mg/kg.

    In a 1999 trial, 20 women received 2.5 mg/kg.

    In infants under one year, 1.5 mg/kg.
    In children from 1 to 12 years, 2 mg/kg.

    In infants from 1 to 12 months, 2.8 mg/kg intramuscularly.
    In children from 1 to 3 years, 4.8 mg/kg intramuscularly.

    A further dose of 0.5 mg/kg.
  `,
  spec: {
    short: "Org 9487",
    family: "Aminosteroid, similar to pancuronium",
    approvals: "United States, August 1999",
    maker: "Organon",
    left: "Bronchospasm",
    aka: "Raplon",
    firstPatient: "Earliest found: Wierda and colleagues, September 1993",
    who: "Not on the 2025 list",
    formula: "C37H61N2O4+",
    form: "Given as the bromide salt. The positive ion is drawn.",
    route: "Injected"
  },
  sources: [
    "frRapa", "rapaMech", "bartkowski", "rapaTrachea", "cfrWithdrawn", "rapaPK", "flemingRap", "delboyRapa",
    "wierdaRap", "whoEml", "pc5311399", "sh17016344", "rpOld", "rpNine", "rpCes", "rpPeds", "rpMuscle",
    "rpGas"
  ],
  leftYear: 2001
},
{
  id: "dexmedetomidine", name: "Dexmedetomidine", cls: "oth", year: 1989, yearIs: "first volunteers reported",
  who: "Abbott", status: "use",
  one: "Dexmedetomidine is a sedative from which patients can easily be woken.",
  body: `
    It came from Farmos, a company in Finland that later merged with Orion.
    A study published in 1989 gave it to five healthy men.
    The FDA approved it in 1999.
    At first it was only for adults in intensive care, for up to 24 hours.

    It has little effect on breathing, but it can slow the heart and lower the blood pressure.
    In a British trial, patients on a ventilator who got it needed 80% less [[drug-midazolam|midazolam]] and 50% less [[drug-morphine|morphine]].
    Healthy volunteers who got it needed less [[drug-isoflurane|isoflurane]].

    See also [[tech-awake-craniotomy|awake brain surgery]] and [[myth-anesthesia-and-the-old-brain|anesthesia and the old brain]].
  `,
  works: `
    Dexmedetomidine causes sedation by acting on alpha-2 receptors in the brain.
    It puts people to sleep through a part of the brain stem called the locus coeruleus.
  `,
  dose: `
    For adults on a ventilator, 1 mcg/kg intravenously over 10 minutes, then 0.2 to 0.7 mcg/kg per hour.

    As a first rate the EU label gives 0.7 mcg/kg per hour intravenously, adjusted in steps between 0.2 and 1.4.
    The rate should not go above 1.4 mcg/kg per hour.

    For adults having a procedure, the usual US starting dose is 1 mcg/kg intravenously over 10 minutes, followed by an infusion that usually starts at 0.6 mcg/kg per hour.
    The rate then runs between 0.2 and 1 mcg/kg per hour.
    For less invasive procedures such as eye surgery, a start of 0.5 mcg/kg over 10 minutes may be suitable.
    Over 65, the start for a procedure is 0.5 mcg/kg over 10 minutes.

    After 1 mcg/kg over 10 minutes, 0.7 mcg/kg per hour until the tube is secured.

    From 1 month to under 2 years, 1.5 mcg/kg intravenously over 10 minutes to begin.
    From 2 to under 18 years, 2 mcg/kg over 10 minutes to begin.
    The maintenance infusion usually starts at 1.5 mcg/kg per hour and runs between 0.5 and 1.5.

    For mild or moderate agitation, 120 mcg to begin.
    For severe agitation, 180 mcg to begin.
    If the agitation persists, up to two further doses of half the first, at least 2 hours apart.

    At 65 or more, 120 mcg to begin at any severity, with further doses of 60 mcg and at most 240 mcg in a day.

    One dose of 120 mcg, and another 120 mcg only after at least 12 hours if the agitation returns.
  `,
  spec: {
    short: "DEX",
    family: "Alpha-2 agonist",
    approvals: "United States, 1999",
    aka: "Precedex",
    made: "Farmos in Finland, from a drug it patented in 1981",
    firstPatient: "Earliest found: five volunteers, reported in July 1989",
    maker: "Orion, and Hospira in the United States",
    who: "Not on the 2025 list",
    route: "Intravenous",
    formula: "C13H16N2",
    form: `
      Given as the hydrochloride salt.
      The base is drawn.
      It is a single mirror image form, shown by the wedge.
    `
  },
  sources: [
    "weerink17", "dexHist", "kallioDex", "fdaDex", "vennDex", "khanDex", "labDex", "naltHist", "whoEml",
    "pc5311068", "sh43097344", "emaDex", "dmIgalmi"
  ]
},
{
  id: "sugammadex", name: "Sugammadex", cls: "rev", year: 2005, yearIs: "first volunteers reported",
  who: "Anton Bom", status: "use",
  one: "Sugammadex reverses rocuronium by wrapping around the molecule.",
  body: `
    Soon after [[drug-rocuronium|rocuronium]] went on sale, questions arose about whether it also acted on smooth muscle.
    Anton Bom, at Organon in Scotland, thought that ring-shaped sugar molecules called cyclodextrins would bind to it.
    The first batch of sugammadex was made in March 1999.
    The European Union approved it in 2008.

    The FDA turned it down that year over allergic reactions, and again in 2013 and 2015 over how the follow-up studies were run.
    Approval came on December 16, 2015.

    See also [[kit-nerve-stimulator|the nerve stimulator]].
  `,
  works: `
    A sugammadex molecule surrounds a molecule of rocuronium or [[drug-vecuronium|vecuronium]], and the relaxant can no longer reach the muscle.
    It does not work on [[drug-atracurium|atracurium]] and its relatives.
  `,
  dose: `
    Once the second of the four twitches has returned, 2 mg/kg intravenously.
    For a deeper block, with no twitch after four pulses but 1 or 2 after a tetanic burst, 4 mg/kg intravenously.

    To reverse a single large dose of rocuronium soon after it was given, 16 mg/kg intravenously.
    The label describes this about 3 minutes after a single 1.2 mg/kg of rocuronium.

    The repeat dose is 4 mg/kg intravenously.
  `,
  spec: {
    short: "SUG, SGX",
    family: "Modified gamma cyclodextrin, a ring of eight sugar units",
    made: "March 1999, first batch",
    firstPatient: "Volunteers, published in 2005",
    approvals: "European Union, 2008 and United States, December 16, 2015",
    maker: "Organon, later Merck",
    aka: "Bridion, Org 25969",
    who: "Not on the 2025 list",
    route: "Intravenous",
    formula: "C72H112O48S8",
    form: "Supplied as a sodium salt. The drawing shows sugammadex without sodium."
  },
  sources: [
    "neoSug", "labSug", "apsfSug", "welliver09", "whoEml", "pc6918585", "sh35105573", "sh37306271", "mskSug",
    "emaSug"
  ]
},
{
  id: "remimazolam", name: "Remimazolam", cls: "ben", year: 2008, yearIs: "first volunteers",
  who: "Glaxo Wellcome, Paion", status: "use",
  from: "midazolam",
  one: "The FDA approved remimazolam in July 2020 for sedation in adults during short procedures.",
  body: `
    The team at Glaxo Wellcome that discovered [[drug-remifentanil|remifentanil]] began the work in the late 1990s.
    They wanted a sedative with a short and predictable effect.
    The company shelved the project for strategic reasons.
    Smaller firms took it up, and the German company Paion bought one of them, CeNeS, in 2008.

    It behaves like [[drug-midazolam|midazolam]], but patients recover sooner.
    Japan and [[country-south-korea|South Korea]] approved it for general anesthesia.
  `,
  works: `
    Remimazolam binds to the benzodiazepine site on GABA-A receptors in the brain.
    Enzymes in the tissues break it down, and [[drug-flumazenil|flumazenil]] can reverse it.
  `,
  dose: `
    To start sedation in most adults, 5 mg intravenously over one minute.
    To maintain sedation in most adults, 2.5 mg over 15 seconds when needed, at least 2 minutes after the last dose.
    For adults with serious illness, 2.5 to 5 mg to start, then 1.25 to 2.5 mg.

    To start anesthesia, an infusion of 6 mg per minute, raised to 12 mg per minute at most.
    Most adults need 10 to 40 mg.
    To maintain it, 1 mg per minute at first, within a range of 0.1 to 2.5 mg per minute.
    If more is needed during the infusion, 6 mg over one minute.
    At most three such doses may be given within an hour, at least 5 minutes apart.
  `,
  spec: {
    short: "RMZ, REM",
    family: "Ester benzodiazepine",
    approvals: "United States, July 2, 2020",
    aka: "Byfavo, CNS 7056",
    made: "Glaxo Wellcome, late 1990s",
    firstPatient: "Healthy volunteers, 2008",
    maker: "Paion, and Acacia Pharma in the United States",
    who: "Not on the 2025 list",
    route: "Intravenous",
    formula: "C21H19BrN4O2",
    form: `
      Given as the besylate salt.
      The base is drawn.
      It is a single mirror image form, shown by the wedge.
    `
  },
  sources: [
    "fdaBya", "remi", "labBya", "dcBya", "whoEml", "pc9867812", "sh41360113", "sh43144822", "dmBya", "emaBya"
  ]
},
{
  id: "suzetrigine", name: "Suzetrigine", cls: "oth", year: 2025, yearIs: "approved in the US", who: "Vertex",
  status: "use",
  one: "Suzetrigine is a painkiller that blocks a sodium channel in nerves outside the brain.",
  body: `
    The FDA approved it on January 30, 2025, for moderate to severe acute pain in adults.
    It was the first drug of its class.
    Vertex makes it, and it comes as a tablet.

    It was tested after two operations, a tummy tuck and the removal of bunions.
    In both trials it worked better than a placebo.
    The most common side effects were itching and muscle spasms.
    It is not an opioid, as [[drug-morphine|morphine]] and [[drug-fentanyl|fentanyl]] are.
  `,
  works: "Suzetrigine blocks one sodium channel, NaV1.8, that nerves use to send pain signals.",
  dose: `
    For adults, 100 mg per os at first, then 50 mg every 12 hours.
    For this kind of pain it has not been studied for longer than 14 days.

    The first dose stays at 100 mg per os, and the next three are 50 mg each, 12 hours apart.
    The fifth dose is 50 mg per os 12 hours after the fourth, and from then on it is 50 mg every 24 hours.
    A missed dose is taken as soon as possible, and if the next one is due within 6 hours, that one is skipped.

    After one missed dose, that dose is taken as soon as possible and the next one at its usual time.
    After two or more, 100 mg per os is taken, and then the next dose at its usual time.
  `,
  spec: {
    short: "VX-548",
    approvals: "United States, January 30, 2025",
    maker: "Vertex",
    route: "Per os",
    aka: "Journavx",
    family: "Sodium channel blocker",
    made: "Vertex, 2021",
    who: "Not on the 2025 list",
    formula: "C21H20F5N3O4",
    form: "A single isomer with four fixed centers, shown by the wedges."
  },
  sources: ["labSuz", "fdaJour", "suzSynth", "whoEml", "pc156445116", "sh42591799", "dmSuz"]
},
{
  id: "cipepofol", name: "Cipepofol", cls: "ind", year: 2020, yearIs: "approved in China", who: "Haisco",
  status: "use",
  from: "propofol",
  one: "Cipepofol is a relative of propofol that hurts less at the injection site.",
  body: `
    Haisco Pharmaceutical Group of Chengdu, [[country-china|China]], developed it.
    China approved it in 2020.
    The FDA followed on May 29, 2026, under the name Cypsedo.
    It is approved in the United States for starting general anesthesia in adults who are having surgery.
    Like propofol, it acts on the [[idea-gaba|GABA-A receptor]].

    A trial published in 2024 compared it with [[drug-propofol|propofol]] in 251 people.
    General anesthesia was induced in 97.0% of those given cipepofol and 97.6% of those given propofol.
    Pain at the injection site affected 18% with cipepofol and 77% with propofol.
    An earlier trial of 129 people, who also received [[drug-rocuronium|rocuronium]] and [[drug-remifentanil|remifentanil]], found 8% and 21%.
  `,
  works: "Cipepofol strengthens the effect of GABA, which quiets nerve cells, as [[drug-propofol|propofol]] does.",
  dose: `
    To start anesthesia under the age of 65 in someone healthy or mildly ill, 0.4 mg/kg intravenously over 30 seconds.
    At 65 or over, or in someone seriously ill, 0.3 mg/kg over 30 to 60 seconds.
    If that is not enough, half as much again over 10 seconds, about a minute after the first dose ends.

    To start anesthesia, 0.2 to 0.25 mg/kg intravenously over 30 seconds, or over 30 to 60 seconds in someone seriously ill.
    A second dose, if needed, is half of the first.
  `,
  spec: {
    short: "CIP",
    family: "Phenol derivative",
    approvals: "China, 2020 and United States, May 29, 2026",
    maker: "Haisco Pharmaceutical Group",
    aka: "Cypsedo, ciprofol, HSK3486",
    who: "Not on the 2025 list",
    route: "Injected, as an emulsion",
    formula: "C14H20O",
    form: "A single mirror image form, shown by the wedge."
  },
  sources: [
    "liangCip", "ganCip", "hu26", "fdaNovel26", "cypLetter", "labCyp", "gabaRev", "whoEml", "pc86301664",
    "sh41908937"
  ]
},
{
  id: "sufentanil", name: "Sufentanil", cls: "opi", year: 1976, yearIs: "first patients reported",
  who: "Janssen Pharmaceutica", status: "use",
  from: "fentanyl",
  one: "Sufentanil is a relative of fentanyl that can be as much as ten times as strong.",
  body: `
    Chemists at [[person-janssen|Janssen Pharmaceutica]] made it in 1974 by changing the [[drug-fentanyl|fentanyl]] molecule.
    In rats it was about 4,500 times as strong as [[drug-morphine|morphine]].
    By 1977 healthy volunteers had received it while their brain waves were recorded.

    In 1982 doctors reported using it as the main anesthetic in 40 patients having heart surgery.
    They found the heart and circulation stable on the whole, though 16 patients had high blood pressure when the breastbone was opened.
    The United States approved it in 1984.
    Its main side effects are a rigid trunk and slow breathing that can last.
    It is also given by epidural during labor, mixed with [[drug-bupivacaine|bupivacaine]].
  `,
  works: "Sufentanil switches on the mu opioid receptor, which dulls pain and slows breathing.",
  dose: `
    Alongside other anesthetics for one to two hours of general anesthesia in adults, a total of 1 to 2 mcg/kg intravenously.
    For two to eight hours of anesthesia, the intravenous total is 2 to 8 mcg/kg.
    For either range the total with a maintenance infusion is limited to 1 mcg/kg per hour of expected surgery, including induction.

    The increments are 10 to 25 mcg for the shorter operations and 10 to 50 mcg for the longer ones.

    As the main anesthetic with pure oxygen, 8 to 30 mcg/kg.
    Further intravenous doses of 0.5 to 10 mcg/kg depend on the first dose and the stress expected from surgery.
    With a maintenance infusion the total for the operation is limited to 30 mcg/kg.

    The label gives 10 to 25 mcg/kg with pure oxygen.
    For maintenance it gives supplemental doses of up to 25 to 50 mcg.

    By epidural in labor, 10 to 15 mcg with bupivacaine.
    The bupivacaine is 10 mL of a 0.125% solution, with or without epinephrine.
    The label allows three doses in all, at least an hour apart, until delivery.
  `,
  spec: {
    short: "SUF, SF",
    family: "Opioid, a 4-anilidopiperidine",
    made: "Janssen Pharmaceutica, 1974",
    firstPatient: "Earliest found: 22 patients having X-rays of the arteries, reported in August 1976",
    approvals: "United States, 1984",
    route: "Intravenous or epidural",
    aka: "R 30 730",
    who: "Not on the 2025 list",
    formula: "C22H30N2O2S",
    form: "It is given as the citrate salt. The drug itself is drawn, without the citrate."
  },
  sources: [
    "fentSeries", "labSuf", "asa", "nieSuf", "kugler77", "sebelSuf", "rosowSuf", "kalendaSuf", "whoEml",
    "pc41693", "sh37092309", "sh41918693", "dmSuf"
  ]
},
{
  id: "alfentanil", name: "Alfentanil", cls: "opi", year: 1980, yearIs: "first patients reported",
  who: "Janssen Pharmaceutica", status: "use",
  from: "fentanyl",
  one: "Alfentanil is a relative of fentanyl that is weaker, starts fast and [[idea-half-time|wears off within minutes]].",
  body: `
    [[person-janssen|Janssen Pharmaceutica]] made it from [[drug-fentanyl|fentanyl]] in 1976, two years after [[drug-sufentanil|sufentanil]].
    In October 1980 Kay and Pleuvry reported tests on five volunteers.
    Two months later Kay described 22 patients who had it for minor surgery.
    Fifteen of them woke within a minute.
    Many moved, stopped breathing for a time, or had nausea and vomiting.

    In 1981 doctors reported trying it as the main anesthetic in 15 heart bypass patients.
    Patients were unconscious in about 75 seconds, but 27% of them had rigid muscles.
    The United States approved it in 1986.
  `,
  works: "Alfentanil switches on opioid receptors to relieve pain and sedate.",
  dose: `
    For pain relief during general anesthesia in a patient who is still breathing, 8 to 20 mcg/kg intravenously to start.
    For maintenance, 3 to 5 mcg/kg every 5 to 20 minutes or an infusion of 0.5 to 1 mcg/kg/min, with a total of 8 to 40 mcg/kg.

    The first dose for pain relief is 20 to 50 mcg/kg, then 5 to 15 mcg/kg every 5 to 20 minutes, up to 75 mcg/kg in all.

    The starting dose is 50 to 75 mcg/kg and the infusion runs at 0.5 to 3 mcg/kg/min.
    For general anesthesia the label stops the infusion at least 10 to 15 minutes before surgery ends.

    To start anesthesia, 130 to 245 mcg/kg over three minutes.
    For maintenance the table gives 0.5 to 1.5 mcg/kg/min or a general anesthetic.
    After induction with alfentanil the infusion rate needed in the first hour of maintenance falls by 30% to 50%.

    The intravenous starting dose is 3 to 8 mcg/kg.
    For maintenance, 3 to 5 mcg/kg every 5 to 20 minutes or an infusion of 0.25 to 1 mcg/kg/min, for a total of 3 to 40 mcg/kg.
    Here the infusion can continue to the end of the procedure.

    In older patients the first intravenous dose is reduced by up to 40%.
    For patients more than 20% above ideal body weight the calculation uses lean body weight.
  `,
  spec: {
    short: "ALF",
    family: "Opioid, a 4-anilidopiperidine",
    made: "Janssen Pharmaceutica, 1976",
    firstPatient: "Earliest found: five volunteers, reported in October 1980",
    approvals: "United States, 1986",
    route: "Intravenous",
    aka: "R39209",
    who: "Not on the 2025 list",
    formula: "C21H32N6O3",
    form: "It is given as the hydrochloride salt. The drug itself is drawn."
  },
  sources: [
    "kayVol", "asa", "leeuwen", "kayAlf", "langeAlf", "labAlf", "fentSeries", "whoEml", "pc51263",
    "sh21873092", "alf25"
  ]
},
{
  id: "meperidine", name: "Meperidine", cls: "opi", year: 1939, yearIs: "first clinical report",
  who: "Otto Eisleb, Otto Schaumann", status: "lim",
  one: "Two German scientists looking for a drug to relax muscle spasms found the opioid meperidine by accident.",
  body: `
    Otto Eisleb was a chemist at Hoechst and Otto Schaumann a pharmacologist.
    [[drug-morphine|Morphine]] makes a mouse hold its tail stiffly along its back, and so did their new compound.
    They published in 1939, and Bayer sold it as Dolantin.
    The United States approved it in 1942 and knew it as Demerol.
    The London company Burroughs Wellcome, which sold it as pethidine, advertised that it had little tendency to form a habit.
    Addiction was soon seen, and Congress brought it under the narcotic laws.

    [[person-janssen|Paul Janssen]] began with this family of drugs in the search that led to [[drug-fentanyl|fentanyl]].
    The body turns meperidine into normeperidine, which can build up and cause seizures.
    Many countries withdrew it for that reason.
  `,
  works: "Meperidine switches on opioid receptors, much as morphine does.",
  dose: `
    For pain in an adult, 50 to 150 mg intramuscularly or subcutaneously every 3 to 4 hours as needed.
    If the intravenous route is needed, the label calls for a smaller dose, injected very slowly and preferably diluted.
    With phenothiazines and many other tranquilizers the dose is usually cut by 25 to 50%.

    For moderate to severe pain, 25 to 100 mg intramuscularly or subcutaneously, or 25 to 50 mg intravenously.
    In an older or weakened adult the first dose should not exceed 25 mg.

    For pain in a child, 0.5 to 0.8 mg per pound of body weight intramuscularly or subcutaneously every 3 to 4 hours as necessary.

    Before an operation in adults, 50 to 100 mg intramuscularly or subcutaneously, 30 to 90 minutes ahead.
    For a child it is 0.5 to 1 mg per pound of body weight by the same routes and with the same timing.

    The label calls for slow intravenous injections of small divided doses from a solution such as 10 mg/mL, or a continuous infusion of a weaker one such as 1 mg/mL.

    In labor the usual dose is 50 to 100 mg intramuscularly or subcutaneously, which may be repeated at intervals of 1 to 3 hours.

    For severe acute pain in adults, 50 to 150 mg per os every 3 or 4 hours as needed.
    For children the range is 1.1 to 1.8 mg/kg per os every 3 or 4 hours as needed, up to the adult dose.
    If 600 mg or less a day does not control the pain, the label calls for tapering off and choosing another drug.

    In that trial 25 mg was given intravenously over 15 minutes.
  `,
  spec: {
    short: "MEP, PET",
    family: "Opioid, a phenylpiperidine",
    made: "Otto Eisleb and Otto Schaumann, Germany, 1932",
    approvals: "United States, 1942",
    maker: "Bayer, as Dolantin",
    route: "Intravenous, intramuscular or subcutaneous",
    left: "A breakdown product, normeperidine, can cause seizures",
    aka: "Pethidine, Demerol, Dolantin",
    who: "Not on the 2025 list, after being taken off it",
    formula: "C15H21NO2",
    form: "It is given as the hydrochloride salt. The drug itself is drawn."
  },
  sources: [
    "mather", "labMep", "fentSeries", "mepDecline", "whoEml", "pc4058", "sh38123932", "sh37647794",
    "dmDemerol", "ukPeth", "dmMepTab", "mepShiver"
  ]
},
{
  id: "methadone", name: "Methadone", cls: "opi", year: 1942, yearIs: "first clinical trials",
  who: "Max Bockmühl, Gustav Ehrhart", status: "use",
  one: "Methadone is a long-acting opioid that German chemists made in 1939.",
  body: `
    Max Bockmühl and Gustav Ehrhart at Hoechst found it in the years after their firm discovered [[drug-meperidine|meperidine]].
    It was tested on patients in the autumn of 1942, and the German army received samples.
    After the war, American officials took the company’s research, and Eli Lilly began selling the drug in 1947.
    Lilly’s name for it, Dolophine, comes from the Latin words for pain and end.
    The story that it honored Adolf Hitler is unfounded.

    In 1986 Gourlay’s team reported a trial that gave it during surgery and compared it with [[drug-morphine|morphine]].
    Once pain was under control, the methadone patients went about 21 hours on average before needing more, against 6 with morphine.
    Serious disturbances of heart rhythm have occurred in patients treated with it.
    In a later trial of spine surgery, patients given it needed about half as much [[drug-hydromorphone|hydromorphone]] the next day.
  `,
  works: `
    Methadone switches on the mu opioid receptor.
    It may also block the NMDA receptor, the target of [[drug-ketamine|ketamine]].
  `,
  dose: `
    In a trial of spinal fusion surgery, 0.2 mg/kg intravenously at the start of the operation.
    In a trial of heart surgery, 0.3 mg/kg during the operation.

    For severe pain in adults who are not used to opioids, 2.5 to 10 mg intravenously every 8 to 12 hours to start.
    For someone who already takes methadone per os, the starting ratio is 2 to 1, so 10 mg per os becomes 5 mg by injection.

    The usual dose is 5 to 10 mg every 6 to 8 hours, adjusted to the response, and no more than twice a day in prolonged use.

    Increases come no more often than every 3 to 5 days, and some patients need up to 12 days between them.

    A first dose of 20 to 30 mg per os will often be enough to suppress withdrawal, and it should not exceed 30 mg.
    If withdrawal persists or returns after 2 to 4 hours, the label adds 5 to 10 mg.
    The total on the first day should not ordinarily exceed 40 mg.

    Patients most commonly become stable at 80 to 120 mg a day.
    After maintenance each reduction should generally be less than 10% of the dose, with 10 to 14 days between reductions.
    For a short detoxification the label calls for about 40 mg a day in divided doses, then a gradual decrease after 2 to 3 days.
  `,
  spec: {
    short: "MET, MTD",
    family: "Opioid, a diphenylmethane",
    made: "Hoechst, Germany, 1939",
    firstPatient: "Clinical tests in autumn 1942",
    maker: "Eli Lilly, from 1947",
    route: "Intravenous, also during surgery, or per os",
    aka: "Dolophine, Amidon, Polamidon",
    who: "Listed in 2025, on the complementary list, for cancer pain and opioid use disorder",
    formula: "C21H27NO",
    form: "It is given as a mixture of two mirror image forms, and the R form is about 50 times as strong as the S. The drawing does not separate them."
  },
  sources: [
    "indro", "khaMtd", "inhnEhrhart", "gourlay86", "labMtd", "murphyMtd", "labKet", "murphyAln", "whoEml",
    "pc4095", "sharmaMtd", "sh35616047", "sh41755881", "mtdCardiac", "dmMtd", "ukPhys", "dmMtdTab"
  ]
},
{
  id: "hydromorphone", name: "Hydromorphone", cls: "opi", year: 1932, yearIs: "introduced in the US",
  who: "Knoll", status: "use",
  from: "morphine",
  one: "Hydromorphone, made from morphine, was promoted in the 1930s as stronger and less addictive.",
  body: `
    It was made and first used in [[country-germany|Germany]] after the First World War.
    A doctor named Alvarez at the Mayo Clinic promoted it in the United States, where it arrived in 1932.
    An Alabama newspaper called it five times as strong as [[drug-morphine|morphine]] and “as harmless as water.”
    It was even praised for a short time as a possible cure for morphine addiction.
    From 1929 to 1939 a national committee studied morphine and drugs like it.
    None of them, hydromorphone included, turned out to have few side effects and little risk of addiction.

    Its label now opens with a warning about addiction and overdose.
    A 2011 review of eight studies found a small advantage over morphine for pain relief that disappeared when the authors left out one study.
    In a trial of spine surgery, patients who had [[drug-methadone|methadone]] at the start needed about half as much hydromorphone the next day.
  `,
  works: "Hydromorphone switches on opioid receptors, mainly the mu receptor.",
  dose: `
    For severe pain, 0.2 to 1 mg intravenously every 2 to 3 hours, each dose over at least 2 to 3 minutes.
    In an older or weakened adult the starting dose may be as low as 0.2 mg.

    The usual starting dose is 1 to 2 mg intramuscularly or subcutaneously every 2 to 3 hours as needed.

    With liver disease the label starts at one quarter to one half of the usual starting dose.
    It gives the same range for kidney disease.
  `,
  spec: {
    short: "HM",
    family: "Opioid, made from morphine",
    made: "Germany, after the First World War",
    approvals: "The label gives January 1984 for the United States, though it was in use there from 1932",
    maker: "Knoll, as Dilaudid",
    route: "Intravenous, intramuscular or subcutaneous",
    aka: "Dilaudid, dihydromorphinone",
    who: "Named on the 2025 list as an alternative to morphine",
    formula: "C17H19NO3",
    form: "It is given as the hydrochloride salt. The drug itself is drawn, as a single mirror image form."
  },
  sources: [
    "reisfield", "labHyd", "felden", "murphyMtd", "labDil", "whoEml", "pc5284570", "sh42734176", "dmDilaudid"
  ]
},
{
  id: "methohexital", name: "Methohexital", cls: "ind", year: 1957, yearIs: "first clinical report",
  who: "S. M. Chernish, V. K. Stoelting", status: "use",
  from: "thiopental",
  one: "Methohexital is a fast barbiturate that still puts patients to sleep for electroconvulsive therapy.",
  body: `
    S. M. Chernish’s group at Lilly in Indianapolis developed it in 1956.
    Stoelting published a preliminary report the next year, when the drug was only a number, 25398.
    In clinical trials it was stronger than [[drug-thiopental|thiopental]] and patients recovered sooner.

    In [[country-united-kingdom|Britain]] it led to a long court case.
    The [[field-dentistry|dentist]] Stanley Drummond-Jackson gave his patients repeated injections of it, and in 1969 the BMJ printed an article condemning the method.
    He sued for libel at his own expense, and the case was settled after 38 days.

    As newer drugs such as [[drug-etomidate|etomidate]] and [[drug-propofol|propofol]] arrived, barbiturates were used less in anesthesia.
    It kept a place in electroconvulsive therapy, where seizures last longer with it than with propofol.
  `,
  works: "Methohexital is a barbiturate, and one dose wears off as the drug moves to other parts of the body.",
  dose: `
    To start anesthesia in adults, 1 to 1.5 mg/kg intravenously, which lasts 5 to 7 minutes.
    The whole dose averages about 70 mg and may range from 50 to 120 mg or more.

    By repeated injection, about 20 to 40 mg as required, usually every 4 to 7 minutes.
    By continuous infusion, about 3 mL a minute of a solution that holds 2 mg in each mL.

    Intramuscularly, 6.6 to 10 mg/kg.
    Rectally, 25 mg/kg.

    Before the treatment, 0.75, 1 or 1.5 mg/kg intravenously.
  `,
  spec: {
    short: "MHX, MTH",
    family: "Barbiturate",
    made: "Lilly Research Laboratories, Indianapolis, 1956",
    firstPatient: "Earliest found: a report of May 1957",
    maker: "Lilly Research Laboratories",
    route: "Intravenous in adults, rectal or intramuscular in children",
    replacedBy: "Partly by newer drugs such as etomidate and propofol",
    aka: "Methohexitone, Brevital, Brietal",
    who: "Not on the 2025 list",
    formula: "C14H18N2O3",
    form: `
      It is given as the sodium salt, a mixture of mirror image forms.
      The drug itself is drawn, and the drawing does not separate them.
    `
  },
  sources: [
    "labBrev", "huopEct", "barbHistory", "stoelt57", "pcNames9034", "drumJack", "ect26", "asa", "whoEml",
    "pc9034", "sh28330689", "sh9732376", "dmBrev", "avramov95"
  ]
},
{
  id: "propanidid", name: "Propanidid", cls: "ind", year: 1964, yearIs: "first patients",
  who: "J. W. Dundee, R. S. J. Clarke, Bayer", status: "lim",
  one: "Propanidid is a short-acting anesthetic whose first solvent caused severe allergic reactions.",
  body: `
    Bayer developed it, and Dundee and Clarke in Belfast were among the first to use it, in 1964.
    Bayer sold it as Epontol, first in West Germany in 1965.
    Enzymes in the blood break it down at once, so patients woke quickly.

    It was dissolved in Cremophor, the same solvent as [[drug-althesin|Althesin]].
    Some patients had allergic reactions that ranged from a rash to fatal shock, and doctors later traced them to the solvent.
    Propanidid was withdrawn in the 1970s and never sold in the United States.
    [[drug-propofol|Propofol]] began in the same solvent, was given a new one and survived.
    Mexico did the same with propanidid and has used it for about 20 years.
  `,
  works: "Propanidid strengthens the GABA-A receptor, which quiets nerve cells.",
  dose: `
    In a 1975 study of cesarean births, 7 mg/kg to start anesthesia.
    Three minutes later the mothers received a further 1 mg/kg, meant to keep them unaware until the gas took hold.

    For electroconvulsive therapy, 40 patients received 5 mg/kg intravenously as a 5% solution, followed by succinylcholine.
    For planned cardioversion, a group of 50 patients received 4.6 mg/kg.

    In a 1988 trial, 10.6 mg/kg given over 3 minutes and then 37 mg/kg per hour.
    In a study of 13 patients published in 2025, the rate during unconsciousness averaged 285.3 mcg/kg per minute.
  `,
  spec: {
    family: "Eugenol derivative",
    made: "Farbenfabriken Bayer AG, 1950s",
    firstPatient: "1964",
    approvals: `
      Approval dates not found.
      Introduced in West Germany in 1965, Italy in 1967 and Japan in 1970.
      Never marketed in the United States.
    `,
    maker: "Bayer",
    route: "Intravenous",
    replacedBy: "Propofol and etomidate",
    left: "Severe allergic reactions to its solvent",
    aka: "Epontol, Fabontal",
    who: "Not on the 2025 list",
    formula: "C18H27NO5"
  },
  sources: [
    "orguc", "asa", "baldo23", "kharasch", "gabaRev", "mahom75", "whoEml", "pc15004", "ppEct", "ppCardiov",
    "ppRate"
  ]
},
{
  id: "tribromoethanol", name: "Tribromoethanol", cls: "ind", year: 1926, yearIs: "first adult patient",
  who: "Richard Willstätter, Walther Duisberg, Butzengeiger", status: "gone",
  one: "Tribromoethanol, sold as Avertin, was given through a tube in the rectum so that patients fell asleep calmly.",
  body: `
    The German chemists Richard Willstätter and Walther Duisberg made it in 1923.
    A children’s doctor, Albert Eckstein, tried it against whooping cough and noticed that it made babies sleep.
    The surgeon Butzengeiger gave it to the first adult on March 27, 1926.
    The surgeon Ferdinand Sauerbruch reported that his patients fell asleep calmly and woke without vomiting or headache.

    Once given, the dose could not be corrected.
    One of them had a severe burn of the rectum, and there were many deaths at the clinics that tested it.
    Butzengeiger and the pharmacologist Walther Straub advised giving it only as a base, with other anesthetics such as [[drug-ether|ether]] on top.
    Hexobarbital, introduced in 1933, pushed it aside as an injected anesthetic, a year before [[drug-thiopental|thiopental]] reached patients.
    It was still used to prepare children and anxious adults for anesthesia into the 1970s.
    Vets still use it to anesthetize rodents.
  `,
  works: "In mice, drugs that block the GABA-A receptor cut its effect short, so that receptor is probably involved.",
  spec: {
    short: "TBE",
    family: "Alcohol with three bromine atoms",
    made: "Richard Willstätter and Walther Duisberg, Germany, 1923",
    firstPatient: "First adult March 27, 1926, after tests on babies with whooping cough",
    route: "Rectal",
    replacedBy: "Hexobarbital, as an injected anesthetic",
    left: "Hard to control, with deaths and side effects",
    aka: "Avertin",
    who: "Not on the 2025 list",
    formula: "C2H3Br3O"
  },
  sources: ["asa", "avertin", "liTbe", "pc6400", "whoEml", "sh40024017", "tbYoung"],
  dose: "0.08 to 0.1 grams per kilogram of body weight rectally was then held to be the safest maximum."
},
{
  id: "droperidol", name: "Droperidol", cls: "eme", year: 1961, yearIs: "made", who: "Janssen Pharmaceutica",
  status: "use",
  one: "Droperidol calms patients and prevents vomiting, and its sales fell 90% within a year of a warning in December 2001.",
  body: `
    [[person-janssen|Paul Janssen]]’s company discovered it in 1961.
    [[drug-chlorpromazine|Chlorpromazine]] was used in surgery before it, and made patients indifferent without putting them to sleep.
    Combined with [[drug-fentanyl|fentanyl]] and [[drug-nitrous|nitrous oxide]], droperidol was used for neuroleptanalgesia, a method that left patients detached and free of pain.
    The United States approved the mixture, Innovar, in 1968.
    Patients were often drowsy and restless afterward, and in 1999 reviewers wrote that the method might be nearly extinct.

    Droperidol stayed on as a drug against vomiting.
    In a 1992 trial [[drug-ondansetron|ondansetron]] prevented more vomiting.
    In December 2001 the FDA put a boxed warning on droperidol, after reports of deaths linked to a disturbed heart rhythm.
    Sales fell by 90% within a year.
    A 2007 review of the FDA’s files found 65 separate cases, only two of them possibly caused by the doses used in the United States.
    After years of shortage it became widely available there again in 2019.
  `,
  works: "Droperidol blocks dopamine receptors, including those in the brain that set off vomiting.",
  dose: `
    Against nausea and vomiting in adults, at most 2.5 mg to start, intramuscularly or by slow intravenous injection.
    Another 1.25 mg may follow if needed.
    For children from 2 to 12 years, at most 0.1 mg/kg to start, depending on age and other clinical factors.

    For adults, 0.625 to 1.25 mg intravenously.
    Over 65, or with kidney or liver disease, 0.625 mg.
    From 2 to 18 years, 10 to 50 mcg/kg, up to 1.25 mg.
    The dose may be repeated every 6 hours as required.

    For each milligram of morphine, 15 to 50 mcg, and at most 5 mg in a day.

    As a single dose, 2.5 to 5 mg intravenously or intramuscularly.
    A further dose waits at least 20 minutes, and the total stays at or below 20 mg in 24 hours.
  `,
  spec: {
    short: "DRO, DPD",
    family: "Butyrophenone",
    made: "Janssen Pharmaceutica, Belgium, 1961",
    approvals: "United States, 1968 with fentanyl. On the market from 1970",
    maker: "Janssen Pharmaceutica",
    route: "Intravenous or intramuscular",
    who: "Not on the 2025 list",
    formula: "C22H22FN3O2"
  },
  sources: [
    "edDrop", "labDrop", "hektJanssen", "asa", "banFifty", "opioidHist", "bissNla", "alon92", "apsfDrop",
    "jackDrop", "amisul", "whoEml", "pc3168", "sh28505233", "sh8214666", "dmDropAR", "ieDrop", "nzDrop"
  ]
},
{
  id: "chlorpromazine", name: "Chlorpromazine", cls: "oth", year: 1952, yearIs: "first patients reported",
  who: "Paul Charpentier, Henri Laborit", status: "use",
  one: "Chlorpromazine was tested to strengthen anesthesia and became a psychiatric drug used around the world.",
  body: `
    Henri Laborit, a surgeon in the French Navy, wanted a drug that would ease patients’ fear and strengthen the anesthetic.
    He asked the drug company Rhône-Poulenc for one like promethazine, an allergy drug.
    Paul Charpentier had made chlorpromazine there, and Laborit received a supply in 1951.
    He added it to surgical anesthetics as part of a “lytic cocktail,” which lowered body temperature and was meant to prevent shock.
    In February 1952 he reported that patients lost interest in their surroundings without losing consciousness.

    Laborit suggested it for psychiatry, and a month later doctors at a Paris military hospital reported the first patient.
    Within three years psychiatrists around the world were using it.
    Its label still lists fear before surgery, and also vomiting, which [[drug-droperidol|droperidol]] and [[drug-ondansetron|ondansetron]] treat too.
  `,
  works: "Chlorpromazine blocks dopamine receptors, though its label says exactly how it helps is unknown.",
  dose: `
    For fear before surgery in adults, 12.5 to 25 mg intramuscularly, one to two hours ahead.

    An adult gets 12.5 mg intramuscularly, which may be repeated after half an hour.
    Intravenously the drug is diluted and given in portions of 2 mg, two minutes apart, up to 25 mg.

    The first dose is 25 mg intramuscularly.
    Then 25 to 50 mg every three to four hours as needed, until vomiting stops.

    An intramuscular dose is 25 to 50 mg.
    If they still persist, 25 to 50 mg in 500 to 1,000 mL of salt solution runs in slowly intravenously, with the patient flat in bed.

    The first dose is 25 mg intramuscularly, and 25 to 50 mg more can follow in an hour.

    Treatment starts with 25 mg per os three times a day, or 75 mg at bedtime, and rises by 25 mg a day.
    Upkeep usually takes 75 to 300 mg a day, though some patients may need up to 1 g.

    For fear before surgery, 1/4 mg/lb intramuscularly, one to two hours ahead.
    For vomiting during surgery, 1/8 mg/lb intramuscularly, which may be repeated after half an hour if the blood pressure has not fallen.
  `,
  disagree: `
    The same author dates the synthesis to December 11, 1950 in one paper and December 11, 1951 in another.
    A third review gives 1950, which fits better with Laborit having the drug in 1951.
  `,
  spec: {
    short: "CPZ",
    family: "Phenothiazine",
    made: "Paul Charpentier, Rhône-Poulenc, France, December 1950",
    firstPatient: "Earliest found: Henri Laborit’s surgical patients, reported in February 1952",
    maker: "Rhône-Poulenc",
    route: "Intravenous or intramuscular, in surgery",
    aka: "Largactil, 4560 RP",
    who: "Named on the 2025 list as an alternative to haloperidol",
    formula: "C17H19ClN2S",
    form: "It is given as the hydrochloride salt. The drug itself is drawn."
  },
  sources: [
    "banSer", "banFifty", "labCpz", "labDrop", "labOnd", "cpzRev", "whoEml", "pc2726", "sh41158882", "dmCpz",
    "ukCpz"
  ]
},
{
  id: "ondansetron", name: "Ondansetron", cls: "eme", year: 1991, yearIs: "approved in the US", who: "Glaxo",
  status: "use",
  one: "Ondansetron, given to prevent vomiting after surgery, began as a possible treatment for migraine.",
  body: `
    Glaxo developed it in 1984.
    It aimed the drug at migraine, then at depression, schizophrenia and anxiety.
    Meanwhile a new cancer drug, cisplatin, was making patients vomit badly.
    Animal tests showed that drugs of this kind could stop it.
    A rival company, Beecham, patented that use, so Glaxo had to pay it royalties.

    The United States approved ondansetron in 1991.
    That June doctors in Amsterdam reported on 84 patients who had gynecologic surgery.
    In the first hour after recovery from anesthesia, 12% of those given ondansetron vomited, against 40% of those given a placebo.
    A Zurich trial the next year found less vomiting than with [[drug-droperidol|droperidol]].
    Before the patent ran out, it sold for a billion dollars a year.
    Like droperidol and [[drug-methadone|methadone]], it can disturb the rhythm of the heart.
    Before it there were older drugs such as [[drug-chlorpromazine|chlorpromazine]].
    A trial in 2004 found a similar reduction in sickness with [[drug-dexamethasone|dexamethasone]].
  `,
  works: "Ondansetron blocks one type of serotonin receptor, 5-HT3, on the nerves that signal nausea.",
  dose: `
    To prevent vomiting after surgery in adults, 4 mg intravenously over at least 30 seconds, just before anesthesia.
    An adult who had nothing to prevent it and has nausea or vomiting within two hours of surgery can have that dose then.
    Adults and children older than 12 may receive the same 4 mg intramuscularly.

    Above 40 kg, 4 mg intravenously over at least 30 seconds.
    At 40 kg or less, 0.1 mg/kg intravenously over at least 30 seconds.

    For adults, 4 mg intramuscularly or by slow intravenous injection.
    After general anesthesia in children from 1 month, 0.1 mg/kg intravenously over at least 30 seconds, up to 4 mg.

    To prevent vomiting after surgery, 16 mg per os an hour before anesthesia starts.

    Each dose is 0.15 mg/kg intravenously over 15 minutes, never above 16 mg.
    There are three doses, the first of them 30 minutes before chemotherapy and the others 4 and 8 hours later.
    In severe liver disease a single dose of at most 8 mg is infused over 15 minutes, 30 minutes before chemotherapy.

    For most patients, 8 mg intramuscularly or by slow intravenous injection right before treatment, followed by 8 mg per os every 12 hours.
    Before drugs such as high-dose cisplatin the first intravenous dose can reach 16 mg, infused over at least 15 minutes.
    Two more doses of 8 mg may follow it intravenously or intramuscularly, four hours apart.
    At 75 or older the first intravenous dose stays at or below 8 mg.
  `,
  spec: {
    short: "OND",
    family: "Serotonin receptor blocker",
    made: "Glaxo, 1984",
    approvals: "United States, 1991",
    maker: "Glaxo",
    route: "Intravenous or intramuscular, around surgery",
    aka: "Zofran, GR38032F",
    who: "Listed in 2025",
    formula: "C18H19N3O",
    form: `
      It is given as the hydrochloride salt, a mixture of two mirror image forms.
      The drug itself is drawn, and the drawing does not separate them.
    `
  },
  sources: [
    "apfel04", "sangerEm", "labOnd", "asa", "leeser91", "alon92", "apsfDrop", "labMtd", "labCpz", "labZof",
    "whoEml", "pc4595", "sh40844263", "dmOnd", "ukOnd", "dmOndTab"
  ]
},
{
  id: "ethylene", name: "Ethylene", cls: "vol", year: 1923, yearIs: "first patients",
  who: "Arno Luckhardt, J. B. Carter, W. Easson Brown, Isabella Herb", status: "gone",
  one: "Ethylene is a plant hormone and a gas that became a general anesthetic in 1923.",
  body: `
    Carnations in a Chicago greenhouse seemed to fall asleep in it, and that led Arno Luckhardt and J. B. Carter to test it.
    They tried it on [[field-animals|animals]], then on themselves and others.
    In Toronto W. Easson Brown was at work on the same gas without knowing of them.
    On March 10, 1923, Brown tested it on a former classmate, Frederick Banting, who had just become famous for insulin.
    The next day [[person-herb|Isabella Herb]] saw the Chicago team’s demonstration, and three days after that she gave it to four patients.

    It could cause [[case-explosion|fires and explosions]] in the operating room.
    Herb worked with Chicago’s electric company to prevent the sparks.
    It also had to be given at very high strength, and [[drug-cyclopropane|cyclopropane]] replaced it.
  `,
  spec: {
    short: "ET, C2H4",
    family: "Hydrocarbon",
    firstPatient: "Frederick Banting in Toronto, March 10, 1923, as a test, and four patients of Isabella Herb in Chicago days later",
    route: "Inhaled",
    replacedBy: "[[drug-cyclopropane|Cyclopropane]]",
    left: "Risk of explosion and the high strength it needed",
    who: "Not on the 2025 list",
    formula: "C2H4"
  },
  sources: [
    "asa", "strickland", "gavrusCyclo", "fireMac", "chirality", "whoEml", "pc6325", "sh43219143",
    "sh43197598", "leake24", "hewer26"
  ],
  dose: `
    A paper of 1924 says that 85% to 87% ethylene, with 15% to 13% oxygen, could be used in many patients to put them to sleep.

    The same paper gives 80% to 85% ethylene, with 20% to 15% oxygen, to keep the patient asleep.
    In 1926 the London anesthetist C. Langton Hewer wrote that 80% ethylene with 20% oxygen was usually enough.
  `
},
{
  id: "divinyl-ether", name: "Divinyl ether", cls: "vol", year: 1932, yearIs: "first patient",
  who: "Chauncey Leake, Mei-Yu Chen", status: "gone",
  from: "ether",
  one: "Divinyl ether was planned on paper as a cross between ether and ethylene.",
  body: `
    Chauncey Leake had worked on [[drug-ether|ether]] and [[drug-ethylene|ethylene]] in Wisconsin, and wanted to join the strengths of both in one molecule.
    He got impure samples from Princeton, tested them on mice with Mei-Yu Chen, and published in 1930.
    In November 1931 he called it “a damn good anesthetic” in a letter to [[person-waters|Ralph Waters]].
    Waters tried it on a few dogs, and the heart of one stopped.
    Both men blamed impurities.

    By Leake’s account Mary Botsford in San Francisco gave it to the first patient, for a hysterectomy in January 1932.
    Sold as Vinethene, it suited only short operations, because longer use was toxic.
    Doctors worried about the liver, it spoiled in storage, and it could catch fire.
    In 1966 doctors published a review of 4,196 childbirth cases in which it was used.
  `,
  disagree: `
    The University of Alberta says Samuel Gelfan and Irving Bell were the first to give it to a person, in 1932.
    Leake said that Mary Botsford was the first to use it in an operation.
  `,
  spec: {
    family: "Nonhalogenated ether with two double bonds",
    made: "Known from 1887, and studied as an anesthetic by Leake and Chen in 1930",
    firstPatient: "A hysterectomy patient in San Francisco, January 1932, according to Leake",
    route: "Inhaled",
    left: "Fire, fear of liver damage and poor storage",
    aka: "Vinethene, Vinesthene, divinyl oxide",
    who: "Not on the 2025 list",
    formula: "C4H6O"
  },
  sources: ["mazurek", "asa", "gavrusCyclo", "oleary66", "gelfBell", "pc8024", "whoEml"]
},
{
  id: "ethyl-chloride", name: "Ethyl chloride", cls: "vol", year: 1851, yearIs: "used by John Snow",
  who: "Pierre Flourens, John Snow, Carlson", status: "lim",
  one: "Ethyl chloride once put patients to sleep when sprayed on a mask, and is now a spray that numbs the skin.",
  body: `
    Pierre Flourens in France described its anesthetic effect in 1847.
    [[person-snow|John Snow]] gave it in 1851, but it fell out of favor.
    It came back by accident.
    In June 1895 a dentist in Gothenburg named Carlson sprayed it to numb a tooth, and two patients went fully to sleep.
    Lotheissen of Innsbruck then collected 2,500 cases with one death.

    In Britain W. J. McCardie of Birmingham made it popular.
    By 1903 it was often used in place of [[drug-nitrous|nitrous oxide]], [[drug-ether|ether]] and [[drug-chloroform|chloroform]].
    It was toxic if given for long, and by the 1900s anesthetists thought it better for starting an anesthetic than for keeping one going.
    Children went to sleep with it until about 1950.
    Today it cools the skin, especially after sports injuries.
  `,
  works: "On the skin it evaporates and chills the area until it is numb.",
  spec: {
    short: "EC, EtCl",
    family: "Organohalogen compound",
    firstPatient: "Used by John Snow in 1851, then by Carlson in June 1895",
    maker: "Duncan, Flockhart and Company, Britain",
    route: "Inhaled, or sprayed on the skin",
    left: "Toxic if given for long",
    aka: "Chloroethane",
    who: "Not on the 2025 list",
    formula: "C2H5Cl"
  },
  sources: [
    "smgEc", "asa", "ec1903", "ecThesis", "ec1902", "gavrusCyclo", "rcpsgEc", "pc6337", "whoEml",
    "sh42688293", "sh30982516", "maitland08", "gebauer"
  ],
  dose: `
    In 1908 the rule for adults was 5 mL, breathed in from an inhaler.
    A second dose of 3 mL gave about another minute.

    Children were given 3 mL.

    The bottle is sprayed for 3 to 7 seconds or the can for 4 to 10 seconds, from 3 to 9 inches away, or until the skin turns white.
  `
},
{
  id: "fluroxene", name: "Fluroxene", cls: "vol", year: 1953, yearIs: "first patient",
  who: "Julius Shukys, John Krantz, M. Sadove", status: "gone",
  one: "Fluroxene was the first inhaled anesthetic that contained fluorine, three years before halothane reached patients.",
  body: `
    John Krantz, a pharmacologist in Maryland, asked for an anesthetic with fluorine in it that would be harder to set on fire.
    Julius Shukys made it in 1951.
    Two years later Krantz gave it to a doctor, M. Sadove, who was the first person to have it.
    It could still burn, though not easily, and the United States approved it in 1956.

    Doctors thought it very safe.
    In 22 years only four patients were reported harmed, and all four had taken other drugs.
    It was poisonous to mice, dogs, cats and rabbits.
    A 1977 review said it would never have passed the safety tests of that time.
    [[drug-halothane|Halothane]] had come in 1956, and after [[drug-enflurane|enflurane]] arrived too, the maker stopped making fluroxene in 1975.
  `,
  disagree: "One review dates its introduction to 1953, and an Australian timeline lists it under 1961.",
  spec: {
    family: "Halogenated ether",
    made: "Julius Shukys, 1951",
    firstPatient: "M. Sadove, a doctor, in 1953",
    approvals: "United States, 1956",
    route: "Inhaled",
    replacedBy: "[[drug-enflurane|Enflurane]]",
    left: "The maker stopped in 1975",
    aka: "Fluoromar, trifluoroethyl vinyl ether",
    who: "Not on the 2025 list",
    formula: "C4H5F3O"
  },
  sources: ["fiserova", "asa", "whoEml", "pc9844", "flEikard75"],
  leftYear: 1975,
  dose: "Six patients breathed 4% to 5% fluroxene."
},
{
  id: "lipid-emulsion", name: "Lipid emulsion", cls: "oth", year: 2006,
  yearIs: "first patient treated for local anesthetic poisoning",
  who: "Arvid Wretlind, Guy Weinberg, Meg Rosenblatt", status: "use",
  one: "Lipid emulsion is liquid fat for intravenous feeding that also rescues people poisoned by local anesthetics.",
  body: `
    Arvid Wretlind and O. Schuberth introduced it in 1961, as Intralipid, and it became the main fat for feeding patients intravenously.
    In 1998 Guy Weinberg’s team in Chicago reported on something they had noticed by chance.
    Rats given the emulsion needed far more [[drug-bupivacaine|bupivacaine]] to stop their hearts.

    The first patient, in New York, was reported in July 2006.
    His heart had stopped after a nerve block, and about 20 minutes of resuscitation had failed.
    Soon after the emulsion went in his heart was working again, and he recovered fully.
    A month later doctors in Dresden described an 84-year-old woman saved in the same way after an accidental overdose of [[drug-ropivacaine|ropivacaine]].
    The American Society of Regional Anesthesia and Pain Medicine covers it in its advice on this poisoning.
  `,
  works: `
    The fat in the blood is thought to soak up the local anesthetic and pull it out of the tissue it is poisoning.
    It also seems to make the heart beat more strongly.
  `,
  dose: `
    For local anesthetic poisoning, 1.5 mL/kg of a 20% emulsion intravenously, then 0.25 mL/kg per minute.

    The woman was given 1.5 mL/kg of a 20% emulsion intravenously and then 0.25 mL/kg per minute, which went on for an hour after her symptoms had gone.

    Stable adults start at 1 g/kg of fat a day and the critically ill at 1 g/kg or less, with a ceiling of 2.5 g/kg a day.
    The first day’s total is no more than 500 mL.
    In adults the infusion begins at 0.2 mL/kg an hour for 10 to 15 minutes and is not to pass 0.5 mL/kg an hour.

    From birth to 2 years the start is 0.5 g/kg of fat a day and the ceiling 3 g/kg a day.
    Children from 2 to under 12 start at 1 to 2 g/kg a day, with a ceiling of 2.5 g/kg.
    From 12 to 17 years it is 1 g/kg a day at first and no more than 2 g/kg.
    At every one of these ages the infusion is not to pass 0.75 mL/kg an hour.
  `,
  spec: {
    short: "ILE, LE",
    made: "Arvid Wretlind and O. Schuberth, 1961",
    firstPatient: "For local anesthetic poisoning, a man in New York, reported in July 2006",
    approvals: "United States, 1975, for intravenous feeding",
    route: "Intravenous",
    aka: "Intralipid",
    form: `
      It is a mixture of tiny drops of soybean oil in water, held together by egg yolk phospholipids, with glycerin added.
      A mixture has no single formula to draw.
    `
  },
  sources: [
    "labLip", "lipid", "ivle17", "weinb98", "rosenb06", "litz06", "asra17", "lastCase", "sh42866603",
    "sh40535839", "linLast17", "dmLip"
  ]
},
{
  id: "epinephrine", name: "Epinephrine", cls: "vas", year: 1900, yearIs: "first crystallized",
  who: "Jokichi Takamine, Keizo Uenaka", status: "use",
  one: "Epinephrine, also called adrenaline, treats anaphylaxis, a severe allergic reaction.",
  body: `
    In the 1890s George Oliver tested extracts of animal glands, and one from the adrenal gland raised a dog’s blood pressure.
    Jokichi Takamine crystallized the hormone in the summer of 1900, with Keizo Uenaka as his assistant.
    His product was later found to contain [[drug-norepinephrine|norepinephrine]] too.
    In 1902 the German surgeon [[person-braun|Heinrich Braun]] added it to [[drug-cocaine|cocaine]] to slow the absorption of the local anesthetic.

    George Crile reported in 1903 that it raised the blood pressure of animals in every degree of shock, but only briefly.
    In 1911 Alfred Goodman Levy linked deaths under light [[drug-chloroform|chloroform]] to ventricular fibrillation, a chaotic heart rhythm, in experiments on cats and dogs and warned that epinephrine could make it worse.
    The label still lists [[drug-halothane|halothane]] among the drugs that make abnormal rhythms more common.
  `,
  works: `
    Epinephrine acts on alpha and beta receptors, the sites where adrenaline-like messengers bind.
    It speeds the heart and narrows blood vessels away from the heart.
    [[drug-vasopressin|Vasopressin]] narrows them through a different receptor.
  `,
  dose: `
    For anaphylaxis in adults, 0.3 to 0.5 mg intramuscularly or subcutaneously in the outer thigh, every 5 to 10 minutes as needed.
    Children of 30 kg or more get the same dose.
    Lighter children get 0.01 mg/kg, never more than 0.3 mg in one injection, repeated on the same schedule.

    EpiPen delivers 0.3 mg and is for people of 30 kg or more.
    EpiPen Jr delivers 0.15 mg and is for children of 15 to 30 kg.

    Adults and children over 12 get 0.5 mg intramuscularly, or 0.3 mg if the child is small or has not reached puberty.
    The intramuscular dose is 0.3 mg from 6 to 12 years, 0.15 mg from 6 months to 6 years, and 0.1 to 0.15 mg below 6 months.
    Intravenously, adults get 0.05 mg at a time from the dilute syringe, adjusted to the response.

    Adults get 1 mg every 3 to 5 minutes.
    Children above 5 kg get 0.01 mg/kg every 3 to 5 minutes, at most 1 mg at a time.
    After heart surgery the intravenous dose is far smaller, 0.05 or 0.1 mg given very cautiously.

    For low blood pressure in septic shock in adults, 0.05 to 2 mcg/kg per minute intravenously, adjusted to the blood pressure.
    The rate can be changed by 0.05 to 0.2 mcg/kg per minute every 10 to 15 minutes.

    The mixture has 1 part epinephrine in 200,000, and with it a single dose of lidocaine may reach 500 mg.
    The label also keeps a single injection to 15 mL unless there is a reason for more.
  `,
  disagree: "The Australian Society of Anaesthetists’ timeline gives 1901 for the isolation.",
  spec: {
    short: "EPI, EP",
    family: "Catecholamine",
    made: "Jokichi Takamine, 1900",
    approvals: "United States, 1939",
    maker: "Parke-Davis (Adrenalin)",
    route: "Intravenous, intramuscular or subcutaneous",
    aka: "Adrenaline, Adrenalin",
    who: "Listed in 2025",
    formula: "C9H13NO3",
    form: "It is a single mirror image form, shown by the wedge."
  },
  sources: [
    "labEpi", "mightyPen", "takamine", "asa", "crileReview", "labVaso", "whoEml", "pc5816", "sh42379106",
    "sh40651847", "adr26", "epiPen", "ukEpiIm", "ukEpi", "adrBag", "ukLidoEpi"
  ]
},
{
  id: "norepinephrine", name: "Norepinephrine", cls: "vas", year: 1950, yearIs: "approved in the US",
  who: "Ulf von Euler", status: "use",
  one: "Norepinephrine narrows blood vessels to bring a low blood pressure back up.",
  body: `
    The Swedish physiologist Ulf von Euler found in the 1940s that it carries signals between nerves.
    Stolz had synthesized it in 1904.
    It differs from [[drug-epinephrine|epinephrine]] by one missing methyl group, a carbon with three hydrogens.
    The United States approved it in July 1950 under the brand name Levophed.

    Leakage from a vein can kill nearby tissue, and doctors have reported gangrene of the limbs in patients who received prolonged or high infusions.
    In 1989 the journal Chest printed an article titled “Is Levophed lethal?”
    A 2010 trial in 1,679 patients in shock found no significant difference in deaths between norepinephrine and dopamine, but fewer abnormal heart rhythms with norepinephrine.
    In a 2015 trial during spinal anesthesia for cesarean delivery, mothers given it had a faster heart rate than those given [[drug-phenylephrine|phenylephrine]].
    In adults whose shock comes from widened blood vessels, [[drug-vasopressin|vasopressin]] may be added when it is not enough.
  `,
  works: "Norepinephrine acts on alpha receptors to narrow blood vessels and on beta receptors to make the heart beat harder.",
  dose: `
    For low blood pressure in adults, 8 to 12 mcg per minute intravenously at first, then adjusted to the response.
    The usual rate after that is 2 to 4 mcg per minute.

    At a body weight of 70 kg the infusion starts at 0.4 to 0.8 mg per hour, though some doctors begin at 0.2 mg per hour.
    It is then adjusted in steps of 0.05 to 0.1 mcg/kg per minute.

    An infusion starts at 0.02 to 0.05 mcg/kg per minute.
    An intravenous injection of 5 to 10 mcg may come before the infusion or be given when the pressure has to rise quickly.
  `,
  disagree: "The Nobel Prize site dates von Euler’s discovery to 1947, and the Australian Society of Anaesthetists’ timeline to 1946.",
  spec: {
    short: "NE, NA",
    family: "Catecholamine",
    made: "Stolz, 1904",
    approvals: "United States, 1950",
    maker: "Hospira (Levophed)",
    route: "Intravenous",
    aka: "Noradrenaline, levarterenol, Levophed",
    who: "Not on the 2025 list",
    formula: "C8H11NO3",
    form: "Given as the bitartrate salt. The base is drawn."
  },
  sources: [
    "labNorepi", "asa", "eulerFacts", "eulerLecture", "fdaLevophed", "levoLethal", "soap2", "nganKee15",
    "labVaso", "whoEml", "pc439260", "sh43112840", "sh40481171", "levo25", "ukNor", "ukNorVip"
  ]
},
{
  id: "phenylephrine", name: "Phenylephrine", cls: "vas", year: 1933,
  yearIs: "US patent on its chemical family", who: "Helmut Legerlotz", status: "use",
  one: "Anesthesiologists use phenylephrine when anesthesia relaxes the blood vessels and the blood pressure falls.",
  body: `
    Helmut Legerlotz of Berlin worked out a way to make its chemical family, and a US patent went to Frederick Stearns & Company of Detroit in 1933.
    In 1951 W. Kreul and O. S. Orth wrote about treating the low blood pressure of spinal anesthesia with it, under the name Neosynephrin.

    The injection was sold in the United States for decades without formal review.
    The FDA first approved an injection of it in December 2012, on evidence drawn from published studies.
    It replaced [[drug-ephedrine|ephedrine]] in cesarean delivery after reports that ephedrine could upset the acid balance of the fetus.
    Phenylephrine can slow the mother’s heart, and [[drug-norepinephrine|norepinephrine]] has been tested against it.
  `,
  works: "Phenylephrine turns on alpha-1 receptors, which narrow blood vessels.",
  dose: `
    For low blood pressure during anesthesia in adults, 50 to 250 mcg intravenously as a single injection.
    Doctors most often report starting with 50 or 100 mcg.
    As an infusion, 0.5 to 1.4 mcg/kg per minute, adjusted to the blood pressure, and never more than 200 mcg per minute.

    The first intravenous injection is 40 to 100 mcg, and further ones of up to 200 mcg may follow every 1 to 2 minutes as needed.
    If the pressure is still below its goal, an infusion starts at 10 to 35 mcg per minute and stays at or under 200 mcg per minute.

    A single intravenous injection is normally 50 to 100 mcg, never more than 100 mcg at once, and can be repeated until it works.
    An infusion starts at 25 to 50 mcg per minute and can rise to 100 mcg per minute.
  `,
  spec: {
    short: "PE",
    family: "Synthetic sympathomimetic",
    approvals: "United States, 2012",
    maker: "Hikma (FDA application 203826)",
    route: "Intravenous",
    aka: "Neosynephrine",
    who: "Not on the 2025 list",
    formula: "C9H13NO2",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "labPhenyl", "patPhenyl", "kreulOrth", "fdaPhenylMed", "fdaPhenyl", "fdaPhenylSum", "csPressors",
    "nganKee15", "neosynNz", "whoEml", "pc6041", "sh42428501", "bior26", "ukPhe"
  ]
},
{
  id: "ephedrine", name: "Ephedrine", cls: "vas", year: 1887, yearIs: "first isolated",
  who: "Nagai Nagayoshi, Ko Kuei Chen, Carl Schmidt", status: "use",
  one: "The Chinese herb ma huang is the source of ephedrine, which raises blood pressure during anesthesia.",
  body: `
    The Japanese pharmacologist Nagai Nagayoshi isolated it in 1887, but he and a colleague judged it highly toxic.
    Ko Kuei Chen learned from his uncle that ma huang could relieve asthma.
    In 1924 he and Carl Schmidt reported that ephedrine acted much like [[drug-epinephrine|epinephrine]], lasted longer and could be swallowed.
    Eli Lilly hired Chen to develop it as an asthma drug.

    For years it was the usual drug for low blood pressure in cesarean delivery, because it keeps up blood flow to the uterus.
    Reports of an acid imbalance in the fetus moved practice to [[drug-phenylephrine|phenylephrine]].
    The WHO still lists ephedrine for spinal anesthesia during delivery.
    In 2016 the FDA approved it for low blood pressure during anesthesia, after decades of use without approval.
  `,
  works: `
    Ephedrine acts on alpha and beta receptors and also makes nerves release [[drug-norepinephrine|norepinephrine]].
    Repeated doses can lose their effect, which is called tachyphylaxis.
  `,
  dose: `
    For low blood pressure during anesthesia, 5 to 10 mg intravenously at first, with more as needed up to 50 mg in total.
    The premixed Emerphed has the same dose.

    A slow intravenous injection of 3 to 6 mg, 9 mg at most, repeated every 3 to 4 minutes as needed up to 30 mg.
    If 30 mg has not worked, the label calls for thinking again about the choice of drug.
    No more than 150 mg may be given in 24 hours.

    Up to 30 mg by slow intravenous injection, in steps of 3 to 7.5 mg.
  `,
  spec: {
    short: "EPH, EP",
    family: "Plant alkaloid",
    made: "Nagai Nagayoshi, 1887",
    approvals: "United States, 2016, for low blood pressure under anesthesia",
    route: "Intravenous",
    who: "Listed in 2025",
    formula: "C10H15NO",
    form: "Given as the sulfate or hydrochloride salt. The base is drawn."
  },
  sources: [
    "chenBio", "labEphed", "hkuEphed", "csPressors", "whoEml", "fdaEphedSum", "pc9294", "sh32866937",
    "sh7933491", "emEph", "ukEph", "ukEph30"
  ]
},
{
  id: "vasopressin", name: "Vasopressin", cls: "vas", year: 1928, yearIs: "isolated and first sold",
  who: "George Oliver, Edward Schafer, Vincent du Vigneaud", status: "use",
  one: "Vasopressin is a pituitary hormone given to adults in shock from widened blood vessels when fluids and other drugs do not raise the blood pressure enough.",
  body: `
    Oliver and Schafer found its effect in 1895 in an extract of the back part of the pituitary gland, which sits under the brain.
    It was isolated and put on sale in the United States in 1928.
    In the early 1950s Vincent du Vigneaud worked out its structure and synthesized it, and he won the 1955 Nobel Prize.

    Until the 1990s it was used for diabetes insipidus, in which the kidneys lose too much water, and for bleeding in the gut.
    In 1997 Landry and colleagues studied whether a shortage of the hormone helps cause the low blood pressure of septic shock.
    Under general anesthesia, patients who take ACE inhibitors, a kind of blood pressure pill, may not respond to [[drug-norepinephrine|norepinephrine]] or [[drug-ephedrine|ephedrine]], and vasopressin can work.
    No company sought US approval until 2012, and the price rose 5,400% between 2010 and 2020.
  `,
  works: `
    Vasopressin narrows blood vessels through V1 receptors in their muscle.
    Through V2 receptors it makes the kidneys hold on to water.
  `,
  dose: `
    For shock after heart surgery in adults, 0.03 to 0.1 units per minute intravenously.
    For septic shock, 0.01 to 0.07 units per minute intravenously.
    The infusion starts at the lower figure for each kind of shock and goes up by 0.005 units per minute every 10 to 15 minutes until the pressure reaches its target.
    Once the target has held for 8 hours without catecholamines such as norepinephrine, the rate comes down by 0.005 units per minute every hour as tolerated.

    The infusion starts at 0.01 units per minute intravenously and may go up every 15 to 20 minutes to 0.03 units per minute.
    Higher rates are kept for emergencies, because they can kill tissue in the gut and skin and raise the risk of cardiac arrest.

    A dose of 20 units, diluted, may be infused intravenously over 15 minutes.

    The dose is 5 to 20 units subcutaneously or intramuscularly every four hours.
  `,
  spec: {
    short: "AVP, VP",
    family: "Peptide hormone",
    made: "Synthesized by Vincent du Vigneaud, 1950s",
    approvals: "United States, 2014",
    maker: "Par, as packager of Vasostrict",
    route: "Intravenous",
    aka: "Antidiuretic hormone, Vasostrict",
    who: "Not on the 2025 list",
    formula: "C46H65N15O12S2"
  },
  sources: [
    "labVaso", "vasoRev", "vasoPrice", "landry97", "whoEml", "pc644077", "sh43181548", "sh42524721",
    "vasoBax", "ukArgi", "seEmp"
  ]
},
{
  id: "atropine", name: "Atropine", cls: "ach", year: 1831, yearIs: "first made as pure crystals",
  who: "Heinrich Mein", status: "use",
  one: "Belladonna, or deadly nightshade, contains atropine, which speeds a slow heart and dries saliva.",
  body: `
    The German apothecary Heinrich Mein obtained atropine as pure crystals in 1831.
    The nightshade it came from is named for Atropos, the Greek Fate who cut the thread of life.
    In 1867 Albert von Bezold found that it stops the vagus nerve and [[drug-chloroform|chloroform]] from slowing the heart.

    In 1882 Morat described the experience he and Dastre had with an anesthetic combined with [[drug-morphine|morphine]] and atropine injected subcutaneously.
    A review in 1883 explained the theory: atropine would remove the main danger by blocking the vagus.
    In 1962 A. T. Holt argued in The Lancet against giving it to every patient before surgery.
    Atropine enters the brain and can cause confusion and hallucinations, which [[drug-glycopyrrolate|glycopyrrolate]] does less often.
  `,
  works: "Atropine blocks muscarinic receptors, where the messenger acetylcholine slows the heart and starts saliva.",
  dose: `
    To dry saliva or treat a slow heart in adults, 0.5 to 1 mg intravenously, repeated every 1 to 2 hours.
    In people with coronary artery disease, the total is limited to 0.03 to 0.04 mg/kg.

    For an adult in cardiac arrest with a very slow rhythm or none, 1 mg intravenously, repeated every 3 to 5 minutes if the heart stays still, up to 3 mg in total.

    The usual first dose is 0.01 to 0.03 mg/kg.

    In adults, 2 to 3 mg, repeated every 20 to 30 minutes.
    The UK label gives children 0.05 mg/kg intravenously or intramuscularly, repeated every 10 to 30 minutes until the signs subside.

    For two or more mild symptoms, one 2 mg injection.
    If a severe symptom then develops, two more 2 mg injections in quick succession, 10 minutes after the first.
    For a person who is unconscious or already has a severe symptom, three 2 mg injections at once in quick succession.

    Before anesthesia, 0.3 to 0.6 mg intravenously just before induction, or intramuscularly or subcutaneously an hour ahead.
    With neostigmine, 0.6 to 1.2 mg intravenously.
  `,
  disagree: "The Australian Society of Anaesthetists’ timeline also credits Louis Nicolas Vauquelin with isolating atropine in 1809, though without saying it was pure.",
  spec: {
    short: "ATR",
    family: "Belladonna alkaloid",
    made: "Heinrich Mein, pure crystals in 1831",
    approvals: "United States, 1960",
    route: "Intravenous",
    who: "Listed in 2025",
    formula: "C17H23NO3",
    form: "Given as the sulfate salt, an equal mixture of two mirror image forms. The base is drawn."
  },
  sources: [
    "labAtro", "asa", "aubert83", "holt62", "atroDelir", "labGlyco", "whoEml", "pc174174", "sh41133045",
    "labAtr2", "holmberg19", "ukAtro", "autoAtro"
  ]
},
{
  id: "glycopyrrolate", name: "Glycopyrrolate", cls: "ach", year: 1961, yearIs: "approved in the US",
  who: "Carl Lunsford", status: "use",
  one: "Glycopyrrolate dries the mouth and airway before anesthesia and keeps the heart from slowing.",
  body: `
    Carl Lunsford invented it for the A. H. Robins Company of Richmond, Virginia, and the patent was filed in 1959.
    The patent presented it and its relatives as drugs to slow the gut.
    Robinul tablets were approved in the United States in August 1961.

    Ramamurthy and colleagues published a preliminary report in 1971 on using it in place of [[drug-atropine|atropine]].
    In 1972 Ramamurthy’s group reported on it alongside [[drug-neostigmine|neostigmine]], which reverses muscle relaxants but slows the heart.
    The two drugs are now commonly given together, and a review published in 2017 noted repeated shortages of glycopyrrolate.
    The molecule carries a permanent electric charge and enters the brain less easily than atropine or [[drug-scopolamine|scopolamine]].
  `,
  works: "Glycopyrrolate blocks the messenger acetylcholine in the glands, the heart and smooth muscle.",
  dose: `
    Before anesthesia in adults, 0.004 mg/kg intramuscularly, 30 to 60 minutes ahead.
    Children get the same dose per kilogram, and those under 2 years may require up to 0.009 mg/kg.

    For a slow heart during surgery in adults, 0.1 mg intravenously, repeated every 2 to 3 minutes as needed.
    In children, 0.004 mg/kg intravenously, no more than 0.1 mg at a time, repeated every 2 to 3 minutes.

    With neostigmine, 0.2 mg for each 1 mg of neostigmine.
    With pyridostigmine, 0.2 mg for each 5 mg of pyridostigmine.

    The usual dose is 0.1 mg intravenously or intramuscularly every 4 hours, 3 or 4 times a day.
    Where a stronger effect is required, 0.2 mg may be given.

    Before anesthesia, 0.2 to 0.4 mg intravenously or intramuscularly.
    During surgery, a single dose of 0.2 to 0.4 mg intravenously, repeated if necessary.
  `,
  spec: {
    short: "GLY, GP",
    family: "Synthetic quaternary ammonium anticholinergic",
    made: "Carl Lunsford, patent filed 1959",
    approvals: "United States, tablets in 1961 and injection in 1975",
    maker: "A. H. Robins (Robinul)",
    route: "Intravenous or intramuscular",
    aka: "Robinul",
    formula: "C19H28NO3+",
    form: "Given as the bromide salt. The positive ion is drawn."
  },
  sources: [
    "labGlyco", "patGlyco", "fdaRobinul", "ramamurthy71", "ramamurthy72", "neoSug", "howardGly",
    "hpraRobinul", "pc3494", "sh36294532", "sh32917556", "ukGlyco"
  ]
},
{
  id: "scopolamine", name: "Scopolamine", cls: "ach", year: 1900, yearIs: "first patients, or 1899",
  who: "Albert Ladenburg, Dr. Schneiderlin", status: "use",
  one: "A skin patch of scopolamine is used to prevent nausea and vomiting after surgery.",
  body: `
    Albert Ladenburg isolated it in Germany in 1881 from a plant of the nightshade family.
    The herbs in [[drug-tsusensan|tsusensan]], the Japanese surgical anesthetic, also contained it.
    A German doctor named Schneiderlin combined scopolamine with [[drug-morphine|morphine]] for operations on mentally ill patients.

    In 1906 Bernhardt Kronig and Karl Gauss used the same pair of drugs in childbirth and called it twilight sleep.
    Women forgot the birth but still felt pain, and Gauss tied them to padded beds with leather straps.
    Demand fell in the United States from 1915, after doctors left the injections to untrained nurses, who made many errors.
    Bertha Van Hoosen, a Chicago gynecologist, reported in 1915 on 5,000 cases under the mixture and 27 deaths.
    In 1997 two London doctors described patients who woke abnormally from anesthesia after being given it beforehand, and [[drug-physostigmine|physostigmine]] quickly brought them back to normal.
    The label of injected [[drug-lorazepam|lorazepam]] says that adding scopolamine brings no benefit.

    See also [[myth-you-will-tell-your-secrets|telling secrets under anesthesia]].
  `,
  works: "Scopolamine blocks acetylcholine at muscarinic receptors.",
  dose: `
    To prevent nausea and vomiting after surgery other than cesarean section in adults, one patch the evening before, taken off 24 hours after surgery.
    The patch gives about 1 mg over 3 days.

    One patch at least 4 hours before the effect is needed, worn for up to 3 days.
    For longer than 3 days, the first patch comes off and a new one goes behind the other ear.

    In adults, 0.2 to 0.6 mg, 30 to 60 minutes before induction.
    In children, 0.015 mg/kg, 30 to 60 minutes before induction.

    In adults, a single dose of 0.2 mg.
    In children, a single dose of 0.006 mg/kg.

    In adults, one 0.3 mg tablet every 6 hours if required, and no more than 3 in 24 hours.
  `,
  disagree: "Van Hoosen dates Schneiderlin’s use to 1900, and the Australian Society of Anaesthetists’ timeline to 1899.",
  spec: {
    short: "SCOP, SCO",
    family: "Belladonna alkaloid",
    made: "Albert Ladenburg, 1881",
    firstPatient: "Earliest found: Schneiderlin’s patients, 1899 or 1900",
    approvals: "United States, patch in 1979",
    maker: "Baxter (Transderm Scop)",
    route: "Transdermal, also subcutaneous, intramuscular or intravenous in the UK",
    aka: "Hyoscine, Transderm Scop",
    who: "Listed in 2025, as hyoscine hydrobromide",
    formula: "C17H21NO4",
    form: "The patch holds the base, which is drawn. It is a single mirror image form, shown by the wedges."
  },
  sources: [
    "labScop", "asa", "vanHoosen", "twilight", "martin97", "labLoraz", "whoEml", "pc3000322", "sh41800070",
    "sh43027664", "ukScop", "kwells"
  ]
},
{
  id: "diazepam", name: "Diazepam", cls: "ben", year: 1963, yearIs: "entered medical practice",
  who: "Leo Sternbach", status: "use",
  one: "Diazepam, sold as Valium, calms patients before surgery.",
  body: `
    Leo Sternbach, a chemist at Hoffmann-La Roche in New Jersey, recalled that he was told to stop work on this group of drugs and kept going unofficially.
    It entered practice in 1963, and it was the most prescribed medicine in the United States from 1969 to 1982.

    Stovner and Endresen wrote about it in intravenous anesthesia in The Lancet in 1965.
    Diazepam does not dissolve in water, and the solvents used to inject it probably irritated veins.
    In a study published in 1978, 87% of surgical patients given it undiluted felt pain at the injection.
    [[drug-lorazepam|Lorazepam]] was much gentler on the veins in the same study.
    In a study published in 1981, a version in a fat emulsion caused pain and vein inflammation less often.
    [[drug-midazolam|Midazolam]] is a later relative that dissolves in water.
  `,
  works: "Diazepam acts at GABA-A receptors, which quiet nerve cells.",
  dose: `
    Before surgery in adults, 10 mg, preferably intramuscularly.

    Before an electric shock to reset the heart rhythm in adults, 5 to 15 mg intravenously, within 5 to 10 minutes of the procedure.
    Each 5 mg takes at least a minute to inject.

    Intravenously, 10 mg or less is generally enough, but up to 20 mg may be given, particularly when no opioid is used.
    If the intravenous route cannot be used, 5 to 10 mg intramuscularly about 30 minutes before.

    Usually 2 to 5 mg.

    To begin, 5 to 10 mg, preferably intravenously.
    If necessary it may be repeated every 10 to 15 minutes, up to 30 mg.

    First, 0.2 mg/kg, at most 8 mg.
    If needed, 0.1 mg/kg follows five minutes later, at most 4 mg.

    From 2 to 5 years 0.5 mg/kg, from 6 to 11 years 0.3 mg/kg, and from 12 years 0.2 mg/kg.
    If a second dose is needed, it may follow after at least 4 hours, and one episode gets no more than two doses.

    For moderate anxiety 2 to 5 mg, and for severe anxiety 5 to 10 mg.
    If necessary, either is repeated in 3 to 4 hours.

    For alcohol withdrawal, 10 mg at first, then 5 to 10 mg after 3 to 4 hours if needed.
    For muscle spasm, 5 to 10 mg at first, then the same after 3 to 4 hours if needed.

    In infants over 30 days old, 1 to 2 mg, repeated every 3 to 4 hours as necessary.
    From 5 years, 5 to 10 mg repeated every 3 to 4 hours may be required.

    For anxiety in adults under 65, 2 to 10 mg two to four times a day.
    For alcohol withdrawal in adults, 10 mg three or four times in the first 24 hours, then 5 mg three or four times a day as needed.
    Beside other treatment in adults, 2 to 10 mg three or four times a day for muscle spasm, or two to four times a day for seizures.
    From 65 years, or in weakened patients, 2 to 2.5 mg once or twice a day to begin.
    In children from 6 months, 1 to 2.5 mg three or four times a day to begin.
  `,
  spec: {
    short: "DZP, DZ",
    family: "Benzodiazepine",
    made: "Leo Sternbach, 1959",
    approvals: "United States, injection in 1966",
    maker: "Roche (Valium)",
    route: "Intravenous or intramuscular",
    aka: "Valium",
    who: "Listed in 2025",
    formula: "C16H13ClN2O"
  },
  sources: [
    "labDiaz", "rscValium", "sternbachOral", "stovner65", "selander81", "graham78", "kjzz", "labMid", "asa",
    "fdaValium", "whoEml", "pc3016", "sh43128033", "sh20885003", "dmValtoco", "labVal"
  ]
},
{
  id: "lorazepam", name: "Lorazepam", cls: "ben", year: 1977, yearIs: "approved in the US",
  who: "Stanley Bell", status: "use",
  one: "Before surgery lorazepam can ease anxiety and make events around the operation hard to remember.",
  body: `
    Stanley Bell described how to make it in a patent assigned to the American Home Products Corporation.
    D. V. Heisterkamp and P. J. Cohen reported in 1975 on 69 patients given it, another drug or a placebo before regional anesthesia, which numbs one part of the body.
    Larger doses of lorazepam weakened memory for what happened afterward, and [[drug-diazepam|diazepam]] did not.

    The FDA approved Ativan tablets for anxiety in 1977 and the injection in 1980.
    A 1978 study found that it irritated veins very little, while undiluted diazepam usually hurt.
    The label of the injection says that adding [[drug-scopolamine|scopolamine]] brings no benefit and may cause more sedation, hallucinations and irrational behavior.
    [[drug-flumazenil|Flumazenil]] can reverse its effects.
  `,
  works: "Lorazepam makes GABA, a messenger that quiets nerve cells, bind more tightly to its receptor.",
  dose: `
    Before surgery in adults, 0.05 mg/kg intramuscularly, up to 4 mg.

    Intravenously, 2 mg or 0.044 mg/kg to start, whichever is smaller.
    Where more loss of memory would help, up to 0.05 mg/kg and no more than 4 mg in total.
    It is injected no faster than 2 mg a minute.

    For status epilepticus, 4 mg given slowly, at 2 mg a minute.
    If seizures go on or come back after 10 to 15 minutes, another 4 mg may follow.

    The dose is cut by 50%.

    Most patients start with 2 to 3 mg a day, in two or three doses.
    The usual range is 2 to 6 mg a day.
    For older or weakened patients, 1 to 2 mg a day to begin.
  `,
  spec: {
    short: "LZP, LOR",
    family: "Benzodiazepine",
    made: "Stanley Bell, 1963 patent filing",
    approvals: "United States, tablets in 1977 and injection in 1980",
    maker: "Hikma, as packager of Ativan injection",
    route: "Intravenous or intramuscular",
    aka: "Ativan",
    who: "Listed in 2025",
    formula: "C15H10Cl2N2O2",
    form: "The molecule has two mirror image forms, and the drawing does not separate them."
  },
  sources: [
    "labLoraz", "patLoraz", "heister75", "fdaLoraz", "graham78", "labFlum", "whoEml", "pc3958", "sh3554086",
    "sh27382293", "dmLzTab"
  ]
},
{
  id: "flumazenil", name: "Flumazenil", cls: "ban", year: 1987, yearIs: "first sold", who: "Walter Hunkeler",
  status: "use",
  one: "Flumazenil reverses the sedation caused by benzodiazepines, the drug family that includes [[drug-diazepam|diazepam]] and [[drug-midazolam|midazolam]].",
  body: `
    Walter Hunkeler and his colleagues at Hoffmann-La Roche in Basel found the first antidote while looking for something else.
    In September 1979 they sedated a rat with diazepam and injected a related compound, and the rat got up and walked off before the injection was finished.
    They made flumazenil itself that October.

    It went on sale in Switzerland and France in 1987 as Anexate, and the United States approved it in December 1991.
    Its US label warns that its use has been linked to seizures.
    In studies of sedation, 3 to 9% of patients became sleepy again after waking.
    It does not reverse opioids such as [[drug-fentanyl|fentanyl]].
  `,
  works: "Flumazenil occupies the place on the receptor where benzodiazepines bind and keeps them off.",
  dose: `
    After general anesthesia in adults, 0.2 mg intravenously over 15 seconds.
    If the patient is not awake enough after a further 45 seconds, the same dose can be given again and repeated at 60-second intervals, up to 1 mg in total.
    Most patients respond to 0.6 to 1 mg in total.

    After sedation in adults, 0.2 mg intravenously over 15 seconds.
    If the patient is still not awake enough after a further 45 seconds, 0.2 mg more, which can be repeated each minute up to 1 mg in total.

    Further doses at 20-minute intervals, each no more than 1 mg given at 0.2 mg per minute.
    No more than 3 mg in any one hour.

    To start, 0.2 mg intravenously over 30 seconds.
    If the patient is not awake enough after another 30 seconds, 0.3 mg over 30 seconds.
    Then 0.5 mg over 30 seconds at 1-minute intervals, up to 3 mg in total.
    On rare occasions a patient who has responded in part at 3 mg may need up to 5 mg.
    If the patient has not responded 5 minutes after a total of 5 mg, benzodiazepines are probably not the main cause.
    If sleepiness returns, up to 1 mg at 0.5 mg per minute can be repeated every 20 minutes, with no more than 3 mg in any one hour.

    A slower rate of 0.1 mg per minute and a lower total.

    In children over 1 year, 0.01 mg/kg over 15 seconds, and no more than 0.2 mg.
    If the child is not awake enough after a further 45 seconds, the same dose can be given up to four more times at one-minute intervals, to a total of 0.05 mg/kg or 1 mg, whichever is lower.

    In anesthesia, 0.2 mg over 15 seconds, then 0.1 mg at 60-second intervals where necessary, up to 1 mg in total.
    In intensive care or unexplained unconsciousness, the starting dose is 0.3 mg intravenously.
    If the desired level of consciousness is not reached within 60 seconds, the data sheet allows further injections until the patient wakes or the total reaches 2 mg.
    If drowsiness recurs, further doses or an infusion of 0.1 to 0.4 mg per hour.
  `,
  spec: {
    short: "FMZ, FLU",
    family: "Imidazobenzodiazepine",
    made: "Hunkeler’s group at Roche, October 1979",
    approvals: "United States, 1991",
    maker: "Roche (Anexate, Romazicon)",
    route: "Intravenous",
    aka: "Anexate, Romazicon",
    who: "Not on the 2025 list",
    formula: "C15H14FN3O3"
  },
  sources: [
    "labFlum", "labDiaz", "hunkeler93", "fdaRomazicon", "whoEml", "pc3373", "sh39888422", "sh40049390",
    "dmFlum", "nzFlum"
  ]
},
{
  id: "physostigmine", name: "Physostigmine", cls: "rev", year: 1864,
  yearIs: "first used against atropine poisoning", who: "Niemetschek, Kleinwächter", status: "lim",
  one: "Calabar beans contain physostigmine, an antidote to [[drug-atropine|atropine]] and [[drug-scopolamine|scopolamine]].",
  body: `
    The beans were used in trials by ordeal in Old Calabar, and missionaries who came in 1846 put the deaths at about 120 a year.
    Robert Christison ate part of one in 1855 to study its effects.
    In Prague in 1864 an eye doctor named Kleinwächter was treating a young man poisoned by atropine.
    His colleague Niemetschek suggested an extract of the bean, and the patient improved dramatically.

    In 1900 Jacob Pal of Vienna showed in a dog that physostigmine reverses [[drug-curare|curare]].
    [[drug-neostigmine|Neostigmine]] was later made as one of 45 relatives of physostigmine.
    A 1997 paper recommended it for patients who wake abnormally from anesthesia because of drugs that block acetylcholine.
    The US injection was sold without approval, and a 2025 paper said its maker had recently stopped production.
  `,
  works: "Physostigmine blocks the enzyme that breaks down acetylcholine, a messenger between nerve cells, so more of it builds up.",
  dose: `
    After anesthesia in adults, 0.5 to 1 mg intramuscularly or intravenously.
    Intravenously it is given no faster than 1 mg per minute.
    If the response is not the one wanted, the dose may be repeated every 10 to 30 minutes.

    The label gives 2 mg intramuscularly or slowly intravenously, allows a repeat for life-threatening signs, and sets a separate dose for children.

    The dose is 0.02 mg/kg, and intravenously no more than 0.5 mg per minute.
    It may be repeated every 5 to 10 minutes until it works or the total reaches 2 mg.
  `,
  spec: {
    short: "PHY",
    family: "Cholinesterase inhibitor from the Calabar bean",
    firstPatient: "Earliest found: Kleinwächter’s patient in Prague, 1864",
    approvals: "Not approved in the United States (2022 label)",
    maker: "Akorn (US injection)",
    route: "Intravenous or intramuscular",
    aka: "Eserine",
    who: "Not on the 2025 list",
    formula: "C15H21N3O2",
    form: "Given as the salicylate salt. The base is drawn.",
    left: "The US injection was never approved, and its maker recently stopped production"
  },
  sources: [
    "labPhys", "martin97", "proud", "pal1900", "asa", "viets", "berg25", "whoEml", "pc5983", "sh17717233"
  ]
},
{
  id: "edrophonium", name: "Edrophonium", cls: "rev", year: 1951, yearIs: "approved in the US",
  who: "A. R. Hunter", status: "lim",
  one: "Edrophonium starts to reverse muscle relaxants such as [[drug-curare|tubocurarine]] within a minute.",
  body: `
    The United States approved it in May 1951 as Tensilon.
    The next year A. R. Hunter described it in the British Journal of Anaesthesia as a new drug against curare.
    Doctors also used it to test for myasthenia gravis, a disease that weakens the muscles.

    A 1982 study during [[drug-halothane|halothane]] anesthesia found that it reached its peak far sooner than [[drug-neostigmine|neostigmine]] and lasted about as long.
    It also needed less [[drug-atropine|atropine]] to keep the heart from slowing.
    It does not reverse the block from [[drug-sux|succinylcholine]].
    A 2026 paper from Vienna says that the FDA discontinued the myasthenia test in 2018 over safety and false positive results, and that the drug is hard to get in many countries.
  `,
  works: "Edrophonium blocks the enzyme that breaks down acetylcholine, the messenger from nerve to muscle.",
  dose: `
    To reverse a muscle relaxant, 10 mg intravenously over 30 to 45 seconds, repeated as needed up to 40 mg.

    A 1981 study used 0.5 or 1 mg/kg intravenously.

    Intravenously, 2 mg goes in over 15 to 30 seconds, and the other 8 mg only if there is no reaction after 45 seconds.
    The test may be repeated after half an hour.
    Intramuscularly the dose is 10 mg.
    Someone who reacts strongly to that is tested again after half an hour with 2 mg intramuscularly.

    Up to 75 pounds the first intravenous dose is 1 mg, and above that 2 mg.
    Without a response after 45 seconds the intravenous dose can rise by 1 mg every 30 to 45 seconds, to 5 mg in the lighter group, and to 10 mg in heavier children.
    For infants the label gives 0.5 mg.
    Intramuscularly it is 2 mg up to 75 pounds and 5 mg above.

    The dose is 1 to 2 mg intravenously.

    An intravenous dose of 1 mg comes first, and another 1 mg may follow after a minute if the patient is no worse.
  `,
  spec: {
    short: "EDR",
    family: "Cholinesterase inhibitor",
    approvals: "United States, 1951",
    route: "Intravenous or intramuscular",
    aka: "Tensilon, Enlon",
    who: "Not on the 2025 list",
    formula: "C10H16NO+",
    form: "Given as the chloride salt. The positive ion is drawn.",
    left: "Its test for myasthenia gravis was discontinued in 2018 over safety and false results"
  },
  sources: [
    "labEnlon", "fdaTensilon", "hunter52", "viennaEdro", "cronnelly82", "fdaEnlon", "whoEml", "pc3202",
    "sh7887118", "morris81"
  ]
},
{
  id: "oxygen", name: "Oxygen", cls: "oth", year: 1868, yearIs: "recommended with nitrous oxide",
  who: "Carl Wilhelm Scheele, Joseph Priestley, Edmund Andrews", status: "use",
  one: "Patients under general anesthesia breathe oxygen as part of the gas supply.",
  body: `
    Carl Wilhelm Scheele isolated the gas in 1772 and Joseph Priestley in 1774.
    Reports in 1781 described the use of oxygen to revive newborns in Paris, where the obstetrician François Chaussier had built a machine to make the gas.
    In 1868 the Chicago surgeon Edmund Andrews urged adding it to [[drug-nitrous|nitrous oxide]] for dental work, while [[person-colton|Gardner Quincy Colton]] believed that only pure nitrous oxide would do.

    Oxygen was costly to make and hard to give without a break, which held back its use as a treatment.
    John Scott Haldane, who studied breathing, pioneered it early in the 1900s.
    By the mid 1950s doctors knew that oxygen was blinding premature babies, and they cut back on it.
    In 1973 [[case-sudbury|crossed gas lines]] at a hospital in Sudbury, Ontario, killed at least nine people.
  `,
  works: "Every tissue needs a steady supply of oxygen to make energy in its cells.",
  dose: `
    During general anesthesia about 30% oxygen is usually enough, and it can be raised to 100%.
    In a gas mixture it is kept at 21% or more.

    Normal breathing of oxygen for 3 to 5 minutes fills the lungs with oxygen as well as can be done.
    Eight deep breaths within 60 seconds, at 10 L/min, can replace the traditional 3 minutes.

    Treatment aims for an arterial oxygen pressure of at least 60 mmHg or a saturation of at least 90%.
    In emergencies, nasal prongs commonly carry 2 to 6 L/min and a face mask 5 to 10 L/min.
    A patient whose saturation starts below 85% and who is not at risk of respiratory failure can be treated with 10 to 15 L/min through a mask with a reservoir.

    A saturation between 88 and 92% is commonly judged adequate.

    A flow of 7 to 10 L/min is usually enough and up to 15 L/min may be needed.
    Treatment lasts about 15 minutes or until the pain has gone.

    Concentrations up to 100% should not be given for more than 6 hours, and those above 60 to 70% for no more than 24 hours.
    Anything above 40% can cause damage after 2 days.

    The pressure should not pass 3 atmospheres.
    At 2 to 3 atmospheres one treatment normally lasts from 60 minutes to between 4 and 6 hours.
  `,
  spec: {
    short: "O2",
    family: "Medical gas",
    made: "Carl Wilhelm Scheele, 1772, and Joseph Priestley, 1774",
    route: "Inhaled",
    who: "Listed in 2025",
    formula: "O2"
  },
  sources: [
    "spcOxygen", "stratling02", "asa", "sternbachVaron", "reedy04", "cbcSudbury", "whoEml", "pc977",
    "sh42232421", "nimma01", "baraka99"
  ]
},
{
  id: "mivacurium", name: "Mivacurium", cls: "rel", year: 1988, yearIs: "first patients reported",
  who: "John Savarese and colleagues", status: "use",
  one: "Mivacurium is a short-acting muscle relaxant that an enzyme in the blood breaks down.",
  body: `
    Chemists at Burroughs Wellcome developed it with doctors at the Massachusetts General Hospital.
    Its paralysis lasts about 2 to 2.5 times as long as that of [[drug-sux|succinylcholine]], which the same enzyme breaks down.
    In an early study of 97 patients, some had a red face for a few minutes as histamine rose in the blood.

    About one person in 2,500 inherits two copies of a gene for a weak form of the enzyme, and is extremely sensitive to the drug.
    A French center measured the paralysis in patients sent to it for a long block.
    It lasted 301 minutes on average after mivacurium and 90 minutes after succinylcholine.

    The FDA approved the drug in January 1992.
    Abbott stopped selling it in 2006, and the FDA found that safety was not the reason.
    A related relaxant, [[drug-cisatracurium|cisatracurium]], does not need the enzyme.

    See also [[drug-gantacurium|gantacurium]].
    The beta blocker [[drug-esmolol|esmolol]] can prolong the block.
  `,
  works: "Mivacurium competes with acetylcholine for the receptors on muscle, so the nerve’s signal does not get through.",
  dose: `
    For healthy adults, 0.07 to 0.25 mg/kg intravenously.
    The block then lasts about 13 to 23 minutes.
    The label allows 5 to 15 seconds for doses up to 0.15 mg/kg and specifies 30 seconds for larger doses to limit effects on the circulation.
    With established steady anesthesia under isoflurane or enflurane, it reduces the initial dose by up to 25%.

    With 0.2 mg/kg over 30 seconds the time is 2 to 2.5 minutes or less.
    With 0.25 mg/kg in two parts, 0.15 mg/kg followed 30 seconds later by 0.1 mg/kg, it is within 1.5 to 2 minutes of finishing the first part.

    Each further dose of 0.1 mg/kg adds about 15 minutes of effective block.

    The initial rate is 8 to 10 micrograms/kg/min.
    Changes are in steps of about 1 microgram/kg/min, generally at least three minutes apart.
    Under opioid anesthesia an average of 6 to 7 micrograms/kg/min maintains 89% to 99% block.
    The label considers a reduction of up to 40% during steady anesthesia with isoflurane or enflurane and cites a study supporting up to 50% with sevoflurane.

    At 2 to 6 months the dose is 0.15 mg/kg under halothane.
    From 7 months through 12 years it is 0.2 mg/kg under halothane or opioid anesthesia.

    An additional injection of 0.1 mg/kg gives six to nine minutes of effective block.
    The average infusion rate for 89% to 99% block is 11 to 14 micrograms/kg/min.
    With sevoflurane the label cites a reduction of up to 70% in the infusion rate for children aged 2 to 12 years.

    At 30% or more above ideal weight for height, the initial dose is based on ideal weight.
    For patients with burns the label describes a test dose of 0.015 to 0.020 mg/kg, then further doses guided by a nerve stimulator.
  `,
  spec: {
    short: "MIV",
    family: "Benzylisoquinoline",
    made: "Burroughs Wellcome and the Massachusetts General Hospital",
    firstPatient: "Earliest found: 72 patients, reported in May 1988",
    approvals: "United States, January 22, 1992",
    maker: "Aspen (United Kingdom)",
    route: "Intravenous",
    aka: "Mivacron, BW B1090U",
    who: "Not on the 2025 list",
    formula: "C58H80N2O14+2",
    form: `
      Given as the chloride salt.
      The positive ion is drawn.
      It is a mixture of three stereoisomers, forms that differ only in how their atoms point in space.
    `
  },
  sources: [
    "rx4", "miva88", "mivaUk", "mivaHist", "miva89", "mivaLab", "mivaLong", "mivaFr", "cisLab", "savMiva",
    "mivaFda", "whoEml", "pc5281042", "sh15845682"
  ]
},
{
  id: "cisatracurium", name: "Cisatracurium", cls: "rel", year: 1995, yearIs: "first patients reported",
  who: "Mary Jackson, James Wisowaty", status: "use",
  from: "atracurium",
  one: "Cisatracurium is one of the ten molecules in the relaxant [[drug-atracurium|atracurium]], sold on its own.",
  body: `
    Mary Jackson and James Wisowaty made it at Burroughs Wellcome in 1989.
    The company tested six of the ten molecules in anesthetized cats.
    At large doses, all but cisatracurium affected the heart and blood vessels.
    It makes up about 15% of atracurium.
    It is three to four times as potent as atracurium.

    A report on 99 surgical patients came out in May 1995, and the FDA approved the drug that December.

    It is too slow for [[tech-rapid-sequence|rapid sequence intubation]], in which the breathing tube must go in fast.
    In intensive care, a French trial of 340 patients with severe lung failure, published in 2010, found better survival at 90 days once the figures were adjusted.
    A larger trial of 1,006 patients, published in 2019, was stopped early and found no significant difference in deaths at 90 days.

    See also [[drug-gantacurium|gantacurium]].
    [[drug-magnesium-sulfate|Magnesium sulfate]] can prolong its action.
  `,
  works: `
    It competes with acetylcholine for the receptors on muscle.
    Most of it falls apart by itself at the body’s acidity and temperature, without the liver or kidneys.
  `,
  dose: `
    For a breathing tube in adults, 0.15 to 0.2 mg/kg intravenously.
    Under propofol, the lower dose lasted a median of 55 minutes to 25% recovery of the twitch.
    In adults with diseases such as myasthenia gravis the first dose is at most 0.02 mg/kg.

    For maintenance the US label gives 0.03 mg/kg, with smaller or larger doses for the duration needed.
    The first one starts 40 to 50 minutes after 0.15 mg/kg or 50 to 60 minutes after 0.2 mg/kg.

    From 1 to 23 months the dose is 0.15 mg/kg intravenously.
    From 2 to 12 years it is 0.1 to 0.15 mg/kg intravenously.

    The infusion starts at 3 mcg/kg/min and then comes down to 1 to 2 mcg/kg/min.
    After at least 30 minutes of stable isoflurane at 1.25 [[idea-mac|MAC]] with nitrous oxide, the label suggests a cut of up to 30% to 40%.
    In coronary bypass surgery with cooling it suggests half the usual rate.

    The recommended rate is 3 mcg/kg/min, with a range of 0.5 to 10.2 mcg/kg/min.
  `,
  spec: {
    short: "CIS",
    family: "Benzylisoquinoline, one isomer of atracurium",
    made: "Mary Jackson and James Wisowaty, Burroughs Wellcome, 1989",
    firstPatient: "Earliest found: 68 children, reported in January 1995",
    approvals: "United States, December 15, 1995",
    maker: "AbbVie (Nimbex)",
    route: "Intravenous",
    aka: "Nimbex, 51W89",
    who: "Not on the 2025 list, which has atracurium",
    formula: "C53H72N2O12+2",
    form: "Given as the besylate salt. The positive ion is drawn. It is a single isomer, shown by the wedges."
  },
  sources: [
    "rx8", "cisFirst", "asa", "cisIsomers", "cisLab", "cisPot", "cisFda", "acurasys", "roseTrial",
    "meretojaCis", "whoEml", "pc62887", "sh26540149", "hosCis", "ukCis"
  ]
},
{
  id: "gallamine", name: "Gallamine", cls: "rel", year: 1949, yearIs: "first clinical use",
  who: "Daniel Bovet", status: "gone",
  one: "Gallamine was the first synthetic nondepolarizing muscle relaxant used in patients.",
  body: `
    Daniel Bovet and two colleagues described it in 1947.
    William Mushin and colleagues at the Welsh National School of Medicine gave it to patients in 1949.
    Bovet’s search for [[drug-curare|curare]] substitutes also led to [[drug-sux|succinylcholine]], and he won the Nobel Prize in 1957.

    The drug makes the heart beat faster, by blocking the vagus, the nerve that slows the heart, and by making nerves in the heart release norepinephrine.
    It stays in the body more than five times as long when the kidneys have failed.
    A patient with failed kidneys could not breathe well after surgery with gallamine, in a report from 1950.
    Doctors no longer use it.
    The FDA lists its American brand, Flaxedil, as discontinued.
  `,
  works: `
    Gallamine blocks acetylcholine at the receptors on muscle without setting them off.
    Three positively charged nitrogen atoms explain its effect on the vagus nerve.
  `,
  spec: {
    short: "GALL",
    made: "Daniel Bovet, with Depierre and de Lestrange, 1947",
    firstPatient: "1949, Welsh National School of Medicine",
    maker: "Davis and Geck (United States)",
    route: "Injected",
    left: "Discontinued in the United States, date not given",
    aka: "Flaxedil, gallamine triethiodide",
    who: "Not on the 2025 list",
    formula: "C24H45N3O3",
    form: "It was given as the triethiodide salt. The base is drawn."
  },
  sources: [
    "asa", "flaxFirst", "bovetLecture", "miller", "bovetBio", "oldRelaxants", "flaxFda", "whoEml", "pc67425",
    "sh857690", "curOnset", "galPkOne", "galPkTwo", "galInfusion", "galHeart", "galPrecurFive", "galKids",
    "galRenal", "galLissive"
  ],
  dose: `
    In a study of 55 adult women, the dose of gallamine that produced 95% paralysis was measured as 2.38 mg/kg.
    Six patients in a kinetic study received a single injection of 2 mg/kg and eleven more received further doses of 0.5 to 2 mg/kg.
    Fourteen other patients received a single injection of 4 or 6 mg/kg.
    For continuous relaxation, eleven patients received 2.5 mg/kg followed by an infusion of 0.8 mg/kg per hour.

    Forty adults in one study received 0.3 mg/kg intravenously before induction.
    In a comparison of five relaxants, patients received 0.25 mg/kg four minutes before succinylcholine.
    Children of 3 to 15 years in a later study received 0.04 mg/kg two minutes before a rapid sequence induction.

    Seven patients with failing kidneys received 2 mg/kg, and one received that dose followed by two doses of 1 mg/kg.

    Twenty patients breathing nitrous oxide, oxygen and halothane received 40 mg intravenously.
  `
},
{
  id: "gantacurium", name: "Gantacurium", cls: "rel", year: 2004, yearIs: "first volunteers reported",
  who: "John Savarese", status: "unknown",
  one: "Gantacurium is an experimental relaxant that a common amino acid switches off within minutes.",
  body: `
    Researchers wanted a drug as fast and short as [[drug-sux|succinylcholine]] that works without first setting off the muscle.
    Gantacurium was the first of a new chemical family, the chlorofumarates.
    In 2004 M. R. Belmont and colleagues reported a test in 31 volunteers.
    It acted fast and wore off very quickly.
    At higher doses it also had brief effects on the heart and blood vessels, which pointed to a release of histamine.

    The amino acid cysteine takes the place of a chlorine atom in the molecule.
    In monkeys, extra cysteine ended the block within two to three minutes.
    In 2018 the same laboratory described a related compound, meant to keep the short action without the histamine.
    A review that year still asked whether gantacurium might replace succinylcholine.
    [[drug-mivacurium|Mivacurium]], a short-acting relaxant from the same lead researcher, did reach patients.
  `,
  works: "It keeps acetylcholine from acting on the muscle, without setting the muscle off.",
  spec: {
    family: "Chlorofumarate",
    firstPatient: "Volunteers, reported in April 2004",
    aka: "GW280430A, AV430A",
    who: "Not on the 2025 list",
    formula: "C53H69ClN2O14+2",
    form: "The positive ion is drawn. It is a single isomer."
  },
  sources: [
    "gantaMonkey", "gantaRev", "gantaVol", "gantaCys", "gantaNext", "mivaHist", "mivaFr", "whoEml",
    "pc10102486"
  ],
  dose: "In 31 volunteers the dose that blocked 95% of the thumb’s response was 0.19 mg/kg."
},
{
  id: "carfentanil", name: "Carfentanil", cls: "opi", year: 1986, yearIs: "first veterinary use",
  who: "Wildlife Laboratories", status: "gone",
  from: "fentanyl",
  one: "Carfentanil is an opioid for large animals and was never meant for people.",
  body: `
    Veterinarians have used this relative of [[drug-fentanyl|fentanyl]] since 1986, mainly to make big animals lie still.
    It is too strong for people, and it has no approved use as a medicine for them.

    In 2002 Russian forces used a chemical aerosol to free hostages in a [[case-moscow|Moscow theater]].
    British chemists later examined clothing from two survivors and urine from a third.
    They found traces of carfentanil and [[drug-remifentanil|remifentanil]].
    Their paper blames 125 deaths on the aerosol together with poor medical care.

    The drug later turned up in the illegal supply and was tied to hundreds of deaths and poisonings, notably in North America.
    In February 2017 China announced controls on it from March 1.
    That December the WHO backed its expert committee, which had asked for the strictest international control.
    Veterinary groups feared that it would be harder to get for large animals.
    In 2018 the FDA withdrew approval of the American product, Wildnil, at its maker’s request.
  `,
  works: "Carfentanil binds tightly to mu opioid receptors, and less tightly to two related kinds.",
  spec: {
    short: "CFN, CRF",
    family: "Opioid, a relative of fentanyl",
    approvals: "United States, for animals only. Withdrawn April 9, 2018",
    maker: "Wildlife Laboratories (United States)",
    left: "No longer made or sold. US approval ended April 9, 2018",
    aka: "Wildnil",
    who: "Not on the 2025 list",
    formula: "C24H30N2O3",
    form: "It was sold as the citrate salt. The base is drawn.",
    route: "Injected, in animals only"
  },
  sources: [
    "whoCarf", "trs1009", "fentSeries", "riches", "deaChina", "wildnil", "whoEml", "pc62156", "sh42631870",
    "sh43145796"
  ],
  leftYear: 2018
},
{
  id: "oliceridine", name: "Oliceridine", cls: "opi", year: 2014, yearIs: "first volunteers reported",
  who: "Xiao-Tao Chen and colleagues", status: "lim",
  one: "Oliceridine is an opioid designed to relieve pain with fewer side effects than [[drug-morphine|morphine]].",
  body: `
    An opioid can set off two kinds of signal inside a cell, one through G proteins and one through a protein called beta-arrestin.
    Mice that lacked beta-arrestin 2 got more pain relief from morphine and fewer side effects.
    Chemists at Trevena in Pennsylvania therefore looked for a drug that favors the G protein signal.
    The first study in people appeared in 2014.

    In a later trial, a combined score of breathing trouble did not differ significantly between oliceridine and morphine.
    In October 2018 a committee that advises the FDA voted eight to seven against approval.
    In November the agency turned the drug down and asked for more data on its effect on the heart’s rhythm.
    It approved the drug in August 2020.
    Trevena stopped selling it at the end of 2024 for business and financial reasons.
    China approved it in April 2023.
    Doctors there have compared it with [[drug-sufentanil|sufentanil]].

    See also [[field-pain|pain medicine]].
  `,
  works: "Oliceridine turns on the mu opioid receptor and favors one of its two signals, the one through G proteins.",
  dose: `
    For severe short-term pain in adults, 1.5 mg intravenously to start.
    From one hour after the first dose, staff may give 0.75 mg every hour as needed.
    A single dose should not exceed 3 mg.
    The limit is 27 mg a day, because more may disturb the heart’s rhythm.

    Patients who press a button for more get 0.35 mg each time, at least 6 minutes apart.
    For some patients the demand dose may be 0.5 mg.
  `,
  spec: {
    short: "TRV130",
    made: "Trevena, King of Prussia, Pennsylvania",
    firstPatient: "Volunteers, reported in January 2014",
    approvals: "United States, August 7, 2020 and China, April 2023",
    maker: "Trevena (United States, until 2024)",
    route: "Intravenous",
    left: "Business and financial reasons, December 31, 2024 (United States)",
    aka: "Olinvyk, TRV130",
    who: "Not on the 2025 list",
    formula: "C22H30N2O2S",
    form: `
      Given as the fumarate salt.
      The base is drawn.
      It is a single mirror image form, shown by the wedge.
    `
  },
  sources: [
    "oliMade", "oliRev", "oliFirst", "azevedoBias", "trevCrl", "oliFda", "oliSec", "oliChina", "oliLab",
    "whoEml", "pc66553195", "sh29686804", "dmOli"
  ]
},
{
  id: "tetracaine", name: "Tetracaine", cls: "loc", year: 1933, yearIs: "first clinical use",
  who: "Otto Eisleb", status: "use",
  from: "procaine",
  one: "In 1928 the German chemist Otto Eisleb made tetracaine, a relative of [[drug-procaine|procaine]] that is used for spinal anesthesia of two to three hours.",
  body: `
    Doctors first used it in 1933.
    The American patent of 1932 says that it numbs strongly without irritating.
    Eisleb later made [[drug-meperidine|meperidine]] with the pharmacologist Otto Schaumann.

    Tetracaine became a drug for [[tech-spinal|spinal anesthesia]], an injection into the fluid around the spinal nerves.
    In 1992 two doctors used it on the surface of the eye for cataract surgery.
    The WHO lists it as eye drops.

    A trial published in 1997 compared spinal tetracaine with and without [[drug-phenylephrine|phenylephrine]].
    Pain or odd feelings in the legs or buttocks followed in 10 patients who got both drugs and in one who got tetracaine without it.
  `,
  works: `
    Tetracaine steadies the membrane of a nerve cell, so that the nerve’s signal neither starts nor travels.
    Enzymes in the blood break it down.
  `,
  dose: `
    For the perineum alone, 5 mg.
    For spinal anesthesia of the perineum and legs, 10 mg.
    For anesthesia up to the lower edge of the ribs, 15 to 20 mg, but more than 15 mg is rarely needed.
    For a saddle block in vaginal delivery, 2 to 5 mg in dextrose.
    The solution goes in at about 1 mL every 5 seconds.

    One drop in the eye, repeated as needed.

    Two sprays of 0.2 mL go into the nostril 4 to 5 minutes apart, and each spray holds 6 mg of tetracaine.
    A third spray may follow if the tooth is not numb 10 minutes after the second.

    Two sprays of 0.2 mL, 4 to 5 minutes apart, without a third.

    The amount follows the area, from 1 g of cream for 2 square inches to 53 g for 62 square inches.
    It stays on for 20 to 30 minutes before a filler injection or pulsed dye laser, and for 60 minutes before a tattoo is removed by laser.
  `,
  spec: {
    short: "TTC, TC",
    family: "Ester local anesthetic",
    made: "Otto Eisleb, 1928",
    firstPatient: "1933, by Kless",
    maker: "BPI Labs (2020 label)",
    route: "Spinal, or as eye drops",
    aka: "Amethocaine",
    who: "Listed in 2025, as eye drops",
    formula: "C15H24N2O2",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "asa", "mather", "tetraLab", "tetraPat", "whoEml", "tetraTns", "pc5411", "sh41698916", "sh27362370",
    "dmTtc", "tetEye", "tetKov", "tetPli"
  ]
},
{
  id: "cinchocaine", name: "Cinchocaine", cls: "loc", year: 1929, yearIs: "first clinical use",
  who: "Karl Miescher", status: "lim",
  one: "Cinchocaine, also called dibucaine, is a local anesthetic that is used in a blood test for an abnormal enzyme.",
  body: `
    Karl Miescher made it for the Swiss company Ciba, which sold it as Nupercaine.
    It reached patients in 1929 and was the first synthetic local anesthetic of the amide type on the market.
    The amide type also includes [[drug-lidocaine|lidocaine]].

    In 1947 it was the drug in the spinal injections of [[case-woolley-roe|Albert Woolley and Cecil Roe]], who were both left paralyzed.
    The trial judge found that phenol had seeped into the glass ampoules and done the damage.

    Werner Kalow’s group in Toronto introduced the blood test in 1957.
    It finds people with an abnormal form of the blood enzyme, in whom [[drug-sux|succinylcholine]] can last far too long.
    In people with two copies of the faulty gene, the paralysis lasts four to eight hours.
    The FDA lists an injection called Heavy Solution Nupercaine as discontinued, and dibucaine is now used as an ointment for hemorrhoids and small burns.

    See also [[drug-tetracaine|tetracaine]].
  `,
  works: "Cinchocaine keeps a nerve from sending its signal along.",
  disagree: `
    One history says that Miescher made it in 1911, and another says 1925.
    He applied for a German patent in May 1926.
  `,
  spec: {
    short: "DBC, Dib",
    family: "Amide local anesthetic",
    made: "Karl Miescher, Ciba, Basel",
    firstPatient: "1929",
    maker: "Ciba, later Novartis (Nupercaine)",
    route: "Once spinal, now on the skin",
    aka: "Dibucaine, Nupercaine",
    who: "Not on the 2025 list",
    formula: "C20H29N3O2",
    form: "The injection held the hydrochloride salt. The base is drawn.",
    left: "The spinal injection was discontinued in the United States"
  },
  sources: [
    "dibuTox", "miller", "dibuPat", "asa", "roeCourt", "dibuMono", "labLid", "dibuFda", "bupHist", "whoEml",
    "pc3025", "sh32567452", "sh41118453", "dibRug", "dibSch", "dibUniO", "dibUniS", "dibShrib", "dibRob",
    "dibHira", "dibMich", "dibIwa"
  ],
  dose: `
    The ointment goes on the sore area up to three or four times a day.

    A thin layer goes on twice a day.
    On the first day it may go on three or four times for faster relief.

    A small amount of the ointment goes on morning and evening and after each bowel movement.
    Of the suppositories, each with 5 mg of cinchocaine, one goes in morning and evening and after each bowel movement.

    For prostate surgery through the urethra, one group in a trial of 1986 got 1.5 mL of the 0.5% solution in 6% dextrose.
    In an Australian trial of 1989, one group of patients in good health or with mild illness got 2 mL of the 0.5% solution.
    Sixty patients in a Japanese study of 1995 each got 7.2 mg intrathecally.

    One group of women in the Glasgow trial got 2 mL of the 0.5% solution in 6% dextrose.
    In the Japanese trial the injection was 2 mL of a 0.3% solution.
  `
},
{
  id: "chloroprocaine", name: "Chloroprocaine", cls: "loc", year: 1952, yearIs: "first clinical report",
  who: "F. F. Foldes, P. G. McNall", status: "use",
  from: "procaine",
  one: "Chloroprocaine is a short-acting local anesthetic that an enzyme in the blood quickly destroys.",
  body: `
    F. F. Foldes and P. G. McNall described it in 1952.
    Its molecule is [[drug-procaine|procaine]] with one chlorine atom in place of a hydrogen.
    A preservative, sodium bisulfite, was added after 1956.

    Around 1980 doctors reported nerve damage in several women who had an epidural during labor.
    A large dose meant for the [[tech-epidural|epidural space]] outside the spinal sac had apparently entered the fluid inside it by accident.
    Doctors then gave up the drug for spinal anesthesia.
    Whether the drug or the preservative did the harm was still not settled in a review from 2014.

    It came back in this century for short operations, because spinal [[drug-lidocaine|lidocaine]] often left patients with nerve symptoms for a while.
    In 2005 a hospital in Seattle reported its first ten months of use.
    The FDA approved a version made for spinal use in 2017.
  `,
  works: "Chloroprocaine keeps a nerve from starting its signal or passing it on.",
  dose: `
    For spinal anesthesia in an adult of average height and weight, 50 mg of the spinal version.
    More than 50 mg has not been tested enough.

    The test dose is 3 mL of the 3% solution or 5 mL of the 2% solution.
    For an epidural in the lower back of an average adult, the usual total is 15 to 25 mL of a 2 or 3% solution.
    That is 2 to 2.5 mL for each segment of the spine to be numbed.
    It may be repeated every 40 to 50 minutes with 2 to 6 mL less than the first time.
    A caudal block starts with 15 to 25 mL of a 2 or 3% solution, which may be repeated every 40 to 60 minutes.

    A block of the brachial plexus, the nerves to the arm, takes 600 to 800 mg as a 2% solution.
    In the face it is 40 to 60 mg for the nerve of the lower jaw and 10 to 20 mg for the nerve below the eye, both as a 2% solution.
    For a finger or toe it is 30 to 40 mg as a 1% solution without epinephrine.

    A pudendal block takes 10 mL of a 2% solution on each side, 400 mg in all.
    A paracervical block takes 3 mL of a 1% solution at each of four places, up to 120 mg in all.

    In adults, without [[drug-epinephrine|epinephrine]], the limit is 11 mg/kg and no more than 800 mg.
    With epinephrine at 1:200,000, it is 14 mg/kg and no more than 1000 mg.

    The limit is 11 mg/kg.
    For a child of 5 years who weighs 23 kg, that is 250 mg without epinephrine.
    The label suggests a 0.5 to 1% solution for infiltration and 1 to 1.5% for a nerve block.

    The recommended dose is 3 drops on the surface of the eye, where the procedure will be.
  `,
  spec: {
    short: "2-CP, CP",
    family: "Ester local anesthetic",
    firstPatient: "Earliest found: a report in May 1952",
    approvals: "United States, March 11, 1955, and a spinal version on September 26, 2017",
    maker: "Fresenius Kabi (Nesacaine)",
    route: "Nerve block, infiltration or spinal",
    aka: "Nesacaine, Clorotekal",
    who: "Not on the 2025 list",
    formula: "C13H19ClN2O2",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "chloroRev", "chloroLab", "chloro52", "pc8612", "pc4914", "chloroTox", "chloroNeuro", "chloroSeattle",
    "cloroFda", "cloroLab", "chloroFda", "whoEml", "sh33776083", "sh36534717", "nesNow", "chlHik", "chlEye"
  ]
},
{
  id: "mepivacaine", name: "Mepivacaine", cls: "loc", year: 1957, yearIs: "first clinical use",
  who: "Bo af Ekenstam, Börje Egnér", status: "use",
  from: "lidocaine",
  one: "Bo af Ekenstam and Börje Egnér made mepivacaine in Sweden in 1957, and patients got it the same year.",
  body: `
    Ekenstam also made its close relative [[drug-bupivacaine|bupivacaine]].
    Astra took over both, but neither was ever more successful than its own [[drug-lidocaine|lidocaine]].
    The FDA approved it in 1960.
    It suits dentistry because it numbs within about two minutes.

    Some babies died after their mothers got mepivacaine during birth, in a block beside the cervix or of a nerve in the pelvis.
    The label warns of slow heartbeat, weak breathing and seizures in the baby.

    An American label says that it is not intended for [[tech-spinal|spinal anesthesia]], but doctors have also used it for that.
    A review of 14 trials found that patients moved again sooner and left earlier than after bupivacaine.

    See also [[drug-etidocaine|etidocaine]].
  `,
  works: "Mepivacaine keeps a nerve from starting its signal or passing it on.",
  dose: `
    For a block of the nerves in the neck, to the arm or between the ribs in an adult, 5 to 40 mL of a 1% solution.
    As a 2% solution it is 5 to 20 mL, or 100 to 400 mg.
    A small block to treat pain takes 1 to 5 mL of a 1 or 2% solution.

    A healthy adult of normal size who is not sedated should usually get no more than 400 mg in one procedure.
    The label also sets a limit of 1,000 mg in 24 hours and at least 1.5 hours between doses.

    For infiltration the label lists up to 40 mL of a 1% solution, or 400 mg.

    The label lists 15 to 30 mL of a 1% solution, 10 to 25 mL of a 1.5% solution or 10 to 20 mL of a 2% solution.
    The test dose should hold 45 to 50 mg of mepivacaine and 10 to 15 mcg of epinephrine.

    A pudendal block takes 2.5 to 20 mL of a 1% solution or 2.5 to 10 mL of a 2% solution on each side.
    A paracervical block takes up to 10 mL of a 1% solution on each side, which is the most allowed in 90 minutes.
    When the two are combined, up to 15 mL of a 1% solution goes on each side.

    A child should get no more than 5 to 6 mg/kg.
    Under 3 years or under 13.6 kg, the solution should be weaker than 2%, for example 0.5 to 1.5%.

    One cartridge of 1.7 mL, which holds 51 mg of the 3% or 34 mg of the 2% solution, is usually enough for an injection in the upper or lower jaw.
    The whole mouth usually takes 270 mg of the 3% solution or 180 mg of the 2% solution.
    The most is 3 mg for each pound of body weight and no more than 400 mg at one sitting.

    The table on the label allows 3 mg for each pound, up to 270 mg of the 3% solution or 180 mg of the 2% solution.
  `,
  spec: {
    short: "MPV, MVC",
    family: "Amide local anesthetic, related to lidocaine",
    made: "Bo af Ekenstam and Börje Egnér, Sweden, 1957",
    firstPatient: "1957, by Dhunér",
    approvals: "United States, May 17, 1960",
    maker: "Hospira (Carbocaine)",
    route: "Nerve block or epidural",
    aka: "Carbocaine, Polocaine",
    who: "Not on the 2025 list",
    formula: "C15H22N2O",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "asa", "flaten", "mepiFda", "reigstadLocal", "mepiLab", "mepiTns", "mepiSpinal", "fregert79", "whoEml",
    "pc4062", "sh30069037", "sh17079635", "polNow", "dmMepDent"
  ]
},
{
  id: "prilocaine", name: "Prilocaine", cls: "loc", year: 1960, yearIs: "first clinical use",
  who: "Nils Löfgren, C. Tegner", status: "use",
  from: "lidocaine",
  one: "Nils Löfgren, who had helped make [[drug-lidocaine|lidocaine]], also helped develop prilocaine, which can turn a patient’s blood brown.",
  body: `
    Löfgren and C. Tegner made it in 1959, and patients got it the next year.
    Astra sold it for dentistry and for [[tech-bier-block|numbing a whole arm]] through a vein.
    In 1985 a cream of prilocaine and lidocaine, called EMLA, was reported to numb the skin of volunteers.
    An Italian hospital has used prilocaine for [[tech-spinal|spinal anesthesia]] in 3,291 day patients.

    The body turns prilocaine into a substance called ortho-toluidine.
    That substance changes hemoglobin, which carries oxygen in the blood, into a form that cannot hold oxygen.
    Doctors described the trouble, called methemoglobinemia, in a paper from 1965.
    Three women in Wisconsin got it from the same oral surgeon’s injections in 1993.
    A review in 2009 advised against prilocaine for babies under six months and for pregnant women.
  `,
  works: "Prilocaine steadies the membrane of a nerve cell and stops the flow of ions that carries the nerve’s signal.",
  dose: `
    In dentistry, 1 to 2 mL of a 4% solution is usually enough.
    Healthy adults of 150 pounds or more should get no more than 600 mg at once.
    Below that weight the limit is 8 mg/kg, or 4 mg for each pound.

    One tooth rarely needs more than 40 mg, which is about half a cartridge.
    As an example of the most, the label gives 150 to 200 mg for a child of five who weighs 50 pounds.

    Before a needle in a vein, 2.5 g goes on 20 to 25 square centimeters for at least an hour.
    Before a skin graft is taken, 2 g goes on every 10 square centimeters for at least 2 hours.
    On male genital skin it is 1 g for every 10 square centimeters for 15 minutes, before an injection of local anesthetic.
    On the outer female genitals it is 5 to 10 g for 5 to 10 minutes.

    Up to 3 months or under 5 kg, 1 g on 10 square centimeters for an hour.
    From 3 to 12 months and over 5 kg, 2 g on 20 square centimeters for 4 hours.
    From 1 to 6 years and over 10 kg, 10 g on 100 square centimeters for 4 hours.
    From 7 to 12 years and over 20 kg, 20 g on 200 square centimeters for 4 hours.

    One cartridge of 1.7 g or less is typically enough for a quarter of the teeth, and five cartridges, or 8.5 g, are the most at one session.

    For numbness up to the tenth thoracic segment, 40 to 60 mg intrathecally.
    The most the label recommends as a guide is 80 mg.
    An Italian hospital gave every patient a fixed 40 mg.
    A trial of operations shorter than an hour compared 40 mg with 60 mg and found both suited to outpatients.
  `,
  spec: {
    short: "PLC, PRL",
    family: "Amide local anesthetic, related to lidocaine",
    made: "Nils Löfgren and C. Tegner, 1959",
    firstPatient: "1960, by Wielding",
    approvals: "United States, November 18, 1965",
    maker: "Novocol, for Dentsply (2018 label)",
    route: "Nerve block, or on the skin in a cream",
    aka: "Citanest, propitocaine, L-67",
    who: "Not on the 2025 list",
    formula: "C13H20N2O",
    form: "Given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "reigstadLocal", "lakar", "priloCdc", "asa", "emla85", "priloSpinal", "priloLab", "priloMeth", "guayMeth",
    "fregert79", "priloFda", "lundPropito", "whoEml", "pc4906", "sh41377174", "sh20109055", "citNow",
    "dmEmla", "dmOraqix", "ukPrilo", "priloCam"
  ]
},
{
  id: "articaine", name: "Articaine", cls: "loc", year: 1976, yearIs: "introduced in Germany",
  who: "Not found", status: "use",
  one: "Dentists in much of the world inject articaine, a German drug from 1969.",
  body: `
    It reached German patients in 1976, then the rest of Europe and [[country-canada|Canada]].
    The American dentist S. F. Malamed calls it the first and only local anesthetic designed for dentistry.
    Its core is a ring called thiophene, which holds a sulfur atom.
    An enzyme in the blood breaks it down to an inactive substance.

    Trials in 1,325 people compared it with [[drug-lidocaine|lidocaine]] and found it safe and effective.
    The FDA approved it in April 2000.

    Some patients have been left with a numb or tingling lip or tongue that lasts.
    Studies have suggested that this is more common after dentistry’s two 4% solutions, articaine and [[drug-prilocaine|prilocaine]], a Toronto dental researcher wrote in 2006.
  `,
  works: "Articaine keeps a nerve from starting its signal or passing it on.",
  dose: `
    The dental solution is 4%, with [[drug-epinephrine|epinephrine]].
    For numbing the gum around a tooth in an adult, 0.5 to 2.5 mL, and for a nerve block, 0.5 to 3.4 mL.
    For surgery in the mouth, 1 to 5.1 mL, which holds 40 to 204 mg.
    For a healthy adult the limit is 7 mg/kg.
    That is 0.175 mL/kg of either solution.

    The most is 7 mg/kg, the same as for adults.
  `,
  spec: {
    short: "ATC, ART",
    family: "Amide local anesthetic with a thiophene ring",
    made: "Germany, 1969",
    firstPatient: "In use from 1976, Germany",
    approvals: "United States, April 3, 2000",
    maker: "Novocol, for Septodont (Septocaine)",
    route: "Injected in the mouth",
    aka: "Carticaine, Septocaine",
    who: "Not on the 2025 list",
    formula: "C13H20N2O3S",
    form: `
      Given as the hydrochloride salt.
      The base is drawn.
      It is an even mixture of two mirror image forms, so the drawing shows no wedges.
    `
  },
  sources: [
    "artiForty", "artiTrial", "artiLab", "pc32170", "artiFda", "artiHaas", "carti74", "whoEml", "sh37111303",
    "sh32687258", "artiNow"
  ]
},
{
  id: "benzocaine", name: "Benzocaine", cls: "loc", year: 1900, yearIs: "first patients, date approximate",
  who: "Eduard Ritsert", status: "use",
  one: "Benzocaine hardly dissolves in water, so it is not injected but numbs from the surface, in sprays, lozenges and creams.",
  body: `
    Eduard Ritsert, a German pharmacist, found that it numbs in 1890.
    The company Hoechst would not sell it, because it did not dissolve in water.
    About ten years later he gave it to the physician Carl von Noorden, who tried it on patients.
    Doctors began to use it as a treatment in 1902, under the name Anaesthesin.
    Alfred Einhorn then built on it to make [[drug-procaine|procaine]], which does dissolve.

    Benzocaine can change hemoglobin so that the blood no longer carries oxygen well, and the blood may turn the color of chocolate.
    The same trouble is known from [[drug-prilocaine|prilocaine]].
    At the Mayo Clinic it struck 19 patients in 28,478 heart scans through the throat, and all recovered.
    In 2018 the FDA estimated more than 400 cases since 1971 and warned against benzocaine for teething in children under two.
  `,
  works: "Benzocaine blocks sodium channels, pores in the wall of a nerve cell that it needs to send a signal.",
  disagree: "One history says that Ritsert made it in 1888, and a paper from 1902 says 1890.",
  spec: {
    short: "BZC",
    family: "Ester local anesthetic",
    made: "Eduard Ritsert, 1888 or 1890",
    firstPatient: "About 1900, by Carl von Noorden",
    route: "On the surface of the mouth and throat",
    aka: "Anaesthesin, Anesthesin",
    who: "Not on the 2025 list",
    formula: "C9H11NO2"
  },
  sources: [
    "rscProcaine", "noorden", "ritsertDb", "ritsertPz", "guayMeth", "priloCdc", "benzoTee", "benzoFda18",
    "benzoChannel", "whoEml", "pc2337", "sh39074333", "benHur", "benSpray", "benCep", "benTooth", "dmCet",
    "benDerm", "benRect"
  ],
  dose: `
    The gel goes on the sore spot, stays for at least 1 minute and is spat out, up to 4 times a day.

    It is used up to 4 times a day.

    One lozenge of 15 mg dissolves slowly in the mouth, and another may follow every 2 hours.

    A piece of gel the size of a pea goes into the cavity up to 4 times a day.

    A spray lasts about one second or less, and one of a full second gives about 200 mg of the mixture, with 28 mg of benzocaine in it.
    Spraying for more than two seconds is contraindicated.
    The liquid is applied as 200 mg, about 0.2 mL, and more than 400 mg is contraindicated.

    It is sprayed on the skin no more than 3 to 4 times a day.

    Products of 5 to 20% go on the sore area up to 6 times a day.
  `
},
{
  id: "etidocaine", name: "Etidocaine", cls: "loc", year: 1974, yearIs: "first clinical report found",
  who: "B. H. Takman, Peere Lund", status: "gone",
  one: "In a study of epidurals, etidocaine paralyzed the legs longer than it kept them numb.",
  body: `
    B. H. Takman made it in the United States in 1971, and Peere Lund first used it in patients.
    Lund’s group published an evaluation in 1974.
    Three years later the group reported on 81 women who got it as an [[tech-epidural|epidural]], an injection outside the spinal sac, for cesarean birth.
    Every one of them had fully relaxed muscles.
    The FDA had approved the drug in August 1976.

    In a study of 30 volunteers, all who got etidocaine were fully paralyzed in the legs.
    After epidurals for major gynecologic surgery, pain came back sooner than with [[drug-bupivacaine|bupivacaine]].
    When impacted wisdom teeth came out, patients bled more than with [[drug-lidocaine|lidocaine]], which was given with more [[drug-epinephrine|epinephrine]].
    In 1979 [[case-albright|George Albright]] named etidocaine together with bupivacaine in his warning about sudden cardiac arrest.
    A history from 2024 says that it is no longer used.
    The FDA lists it as discontinued and says that safety was not the reason.
  `,
  works: "Etidocaine is an amide local anesthetic, and it blocks the nerves that move muscles completely.",
  spec: {
    short: "EDC",
    family: "Amide local anesthetic",
    made: "B. H. Takman, United States, 1971",
    firstPatient: "By Peere Lund, date not given",
    approvals: "United States, August 30, 1976",
    maker: "AstraZeneca (Duranest)",
    route: "Injected, including epidural",
    left: "Discontinued in the United States, date not given",
    aka: "Duranest",
    who: "Not on the 2025 list",
    formula: "C17H28N2O",
    form: "It was given as the hydrochloride salt. The base is drawn."
  },
  sources: [
    "etidoMotor", "asa", "etido74", "etidoCs", "etidoFda", "etidoPain", "etidoBlood", "csaBupi", "bupHist",
    "whoEml", "pc37497", "sh36738810", "etiPeridural", "etiExtradural", "etiFetalFlow", "etiLabour",
    "etiCaudal", "etiAxillary", "etiUlnar", "etiThoracotomy", "etiObturator", "etiDental", "etiEye",
    "etiTolerance"
  ],
  dose: `
    Ten healthy volunteers received 20 mL of the 1% solution with epinephrine through a catheter placed at the second lumbar space.
    In a comparison with bupivacaine, the 1% solution was used with epinephrine at one part in two hundred thousand.
    For a cesarean section, women in a study of fetal blood flow received the 1.5% solution with epinephrine.

    In labor, plain solutions of several strengths were given in 10 mL doses, and the stronger ones worked faster and blocked movement more.
    For vaginal delivery, twenty women received the 0.5% solution with epinephrine by repeated caudal injection.

    For a block of the arm at the armpit, 32 patients received 30 mL of the 0.5 or the 1.0% solution with epinephrine.
    In ulnar nerve block in volunteers, the 0.5 and 1% solutions were compared with two strengths of bupivacaine.
    For pain after an operation on the chest, intercostal blocks were made with the 1% solution with epinephrine.
    To stop the obturator reflex during bladder surgery, dilute solutions were used in 55 cases, and in nine of the patients levels were measured after the 0.5% solution, 30 mL on one side and 60 mL on both.

    Into the bone beside a lower molar, 48 subjects received 1.8 mL of the 1.5% solution with epinephrine.
    Around the eye, patients received the 1.5% solution, and those given hyaluronidase with it needed less of it.

    Volunteers received the drug at 10 mg a minute, and at that rate they tolerated twice the dose of etidocaine as of bupivacaine.
    Tolerance was lower when the rate was doubled to 20 mg a minute.
  `
},
{
  id: "phencyclidine", name: "Phencyclidine", cls: "ind", year: 1956, yearIs: "made at Parke Davis",
  who: "Parke Davis", status: "gone",
  spec: {
    short: "PCP",
    family: "Arylcyclohexylamine",
    maker: "Parke Davis",
    left: "Prolonged delirium on waking",
    replacedBy: "[[drug-ketamine|Ketamine]]",
    aka: "PCP, Sernyl",
    formula: "C17H25N"
  },
  one: "Phencyclidine was the parent drug of [[drug-ketamine|ketamine]].",
  body: `
    Chemists at Parke Davis made it in 1956.
    It produced [[tech-general|anesthesia]] in monkeys.
    In 1958 Greifenstein and his colleagues published a study of it as an anesthetic.
    It worked in people, but patients could wake in a state of confusion that lasted a long time.

    Researchers wanted a shorter acting relative that would cause less confusion on waking.
    In 1962 Calvin Stevens, a consultant to Parke Davis, made one called CI-581.
    It was ketamine.
  `,
  works: "Phencyclidine and ketamine both reduce the response of nerve cells to N-methyl-aspartate.",
  disagree: "Li and Vlisides date the first synthesis to 1956, but Journey and Bentley date the discovery to 1926.",
  sources: ["pcpRev", "ket", "greif58", "pc6468", "sh42497458"]
},
{
  id: "esketamine", name: "Esketamine", cls: "ind", year: 2005, yearIs: "brain blood flow study",
  who: "J. W. Långsjö", status: "use",
  from: "ketamine",
  spec: {
    short: "ESK, S-KET",
    family: "Arylcycloalkylamine",
    approvals: "Netherlands, 1999 and United Kingdom, 2024 for the injection",
    route: "Intravenous or intramuscular for anesthesia",
    aka: "S-ketamine, Ketanest-S, Spravato for the nasal spray",
    form: "The injection contains the hydrochloride. The drawing shows the base.",
    maker: "Pfizer holds the Dutch license for Ketanest-S",
    formula: "C13H16ClNO"
  },
  one: `
    Standard [[drug-ketamine|ketamine]] contains two mirror images of the same molecule.
    Esketamine is the S form on its own.
  `,
  body: `
    In 2005 J. W. Långsjö and colleagues measured blood flow in the brains of eight healthy men.
    They scanned each man awake and again during an infusion of esketamine.
    Under [[tech-general|general anesthesia]], blood flow to the whole brain rose by 36.4%.
    The brain used no more oxygen or glucose than before.

    The [[country-united-kingdom|United Kingdom]] authorized an injectable form in February 2024.
    It can prolong the action of the muscle relaxants [[drug-pancuronium|pancuronium]] and [[drug-sux|succinylcholine]].
  `,
  works: "Esketamine relieves pain mainly by blocking NMDA receptors.",
  dose: `
    To start general anesthesia in adults, 0.5 to 1 mg/kg intravenously or 2 to 4 mg/kg intramuscularly.
    For intramuscular injection the Dutch label gives a higher range, 3.3 to 6.5 mg/kg.
    A patient in shock gets about half the normal dose.

    To keep an adult asleep, half of the first dose is injected as needed, generally every 10 to 15 minutes.
    As an infusion, 0.5 to 3 mg/kg per hour.

    Beside regional or local anesthesia, an infusion of 0.125 to 0.25 mg/kg per hour.
    In emergency medicine, 0.25 to 0.5 mg/kg intramuscularly or 0.125 to 0.25 mg/kg by slow intravenous injection.

    From the limited information available, the UK label expects doses for children to be close to those for adults.

    For depression that has resisted other treatment, 56 or 84 mg twice a week for four weeks, once a week for the next four, and then every one or two weeks.
    For depressive symptoms in adults with major depression and acute suicidal thoughts or behavior, 84 mg twice a week for four weeks beside an oral antidepressant, or 56 mg for those who tolerate it poorly.
  `,
  sources: ["eskNL", "ket", "rx0", "eskFlow", "eskUK", "pc182137", "sh40274117", "sh28521255"]
},
{
  id: "dexamethasone", name: "Dexamethasone", cls: "eme", year: 2004, yearIs: "trial of six interventions",
  who: "C. C. Apfel", status: "use",
  spec: {
    short: "DEX",
    family: "Glucocorticoid",
    route: "Intravenous or intramuscular",
    approvals: "United Kingdom, 2006 for the hameln injection",
    who: "Listed in 2025",
    form: "The injection contains dexamethasone sodium phosphate. The drawing shows dexamethasone.",
    aka: "Decadron",
    maker: "Sagent Pharmaceuticals, packager",
    formula: "C22H29FO5"
  },
  one: "A steroid, dexamethasone, cut the risk of nausea and vomiting after surgery by about a quarter in a large trial.",
  body: `
    In 2004 C. C. Apfel and colleagues reported on 5,199 patients at high risk of sickness after surgery.
    The trial tested six ways to prevent it.
    For 4,123 of the patients the researchers drew from 64 possible combinations.
    They counted nausea and vomiting in the first 24 hours.

    Dexamethasone, [[drug-ondansetron|ondansetron]] and [[drug-droperidol|droperidol]] each cut the risk by about 26%.
    The effects were independent of one another.
    Even the choice of anesthetic mattered. [[drug-propofol|Propofol]] cut the risk by 19% compared with an inhaled anesthetic.
  `,
  works: `
    Dexamethasone binds to the glucocorticoid receptor.
    This reduces the production of proteins that promote inflammation.
  `,
  dose: `
    To prevent nausea and vomiting after surgery, 4 mg in the Apfel trial.
    It was given intravenously within 20 minutes after anesthesia started.

    A single dose of 3.3 to 6.6 mg of the base intravenously, before surgery starts.
    For children older than 2 years, 0.12 mg/kg of the base, up to 4.13 mg.

    Before chemotherapy starts, 6.6 to 16.5 mg intravenously.
    Then 3.3 to 6.6 mg once or twice a day, for two to three days as necessary, or up to three to four days when the chemotherapy is very likely to cause vomiting.

    At first 10 mg intravenously, then 4 mg intramuscularly every six hours until the signs of swelling subside.
    The amount may be cut after two to four days and stopped little by little over five to seven days.
    For brain tumors that come back or cannot be removed, 2 mg two or three times a day may be effective.

    Treatment starts at 0.5 to 9 mg a day, intravenously or intramuscularly.
    Severe diseases may need more than 9 mg.
    For an acute allergic disorder that ends by itself, 4 or 8 mg intramuscularly on the first day, followed by tablets.

    A dose of 6 mg intravenously once a day, for up to 10 days.
  `,
  sources: [
    "decName", "apfel04", "dexUK", "dexPK", "rx1", "whoEml", "pc5743", "sh43040059", "apfel04full", "dex2",
    "dmDex"
  ]
},
{
  id: "tranexamic-acid", name: "Tranexamic acid", cls: "oth", year: 1986, yearIs: "approved in the US",
  who: "CRASH-2 collaborators", status: "use",
  spec: {
    short: "TXA",
    family: "Synthetic derivative of lysine",
    route: "Intravenous",
    approvals: "United States, 1986",
    aka: "TXA, Cyklokapron, Transamin",
    maker: "Pfizer, Cyklokapron",
    who: "Listed in 2025",
    form: "The drug is the trans form. The drawing does not specify the stereochemistry.",
    formula: "C8H15NO2"
  },
  one: "Tranexamic acid slows the breakdown of the threads of fibrin that hold a blood clot together.",
  body: `
    Tranexamic acid came from Shosuke Okamoto’s laboratory in the early 1960s.
    The [[country-united-states|United States]] approved the injection in 1986.
    In 2008 a trial in [[field-heart|heart surgery]] compared it with aprotinin and aminocaproic acid.

    In 2010 the CRASH-2 investigators reported on 20,211 adults with serious bleeding or a risk of it after injury.
    Of those given tranexamic acid, 4.9% died of bleeding, against 5.7% on placebo.
    In 2014 J. Poeran and colleagues reviewed records from 510 American hospitals.
    After hip or knee replacement, patients who received the drug had fewer transfusions.
    The WOMAN trial also found fewer deaths from bleeding after [[field-childbirth|childbirth]].
  `,
  works: `
    Tranexamic acid binds to plasminogen and displaces it from fibrin.
    This slows the dissolution of the clot.
  `,
  dose: `
    A single dose of 10 mg/kg of actual body weight is given intravenously immediately before the extraction.
    Afterward the same dose may be given intravenously 3 to 4 times a day for 2 to 8 days.

    With a serum creatinine of 1.36 to 2.83 mg/dL the label gives 10 mg/kg intravenously twice daily, and from 2.83 to 5.66 mg/dL the same dose once daily.
    Above 5.66 mg/dL it is 10 mg/kg intravenously every 48 hours or 5 mg/kg every 24 hours.

    For adults with or at risk of serious bleeding after injury, the CRASH-2 trial used 1 g over 10 minutes, then an infusion of 1 g over 8 hours.

    The WOMAN trial gave 1 g intravenously, and a second dose of 1 g could follow if bleeding went on after 30 minutes or came back within 24 hours of the first.

    The trial gave 1 g intravenously over 10 minutes.

    POISE-3 used 1 g intravenously at the start of surgery and 1 g at the end.

    The lower schedule was a bolus of 10 mg/kg, then 2 mg/kg per hour, with 1 mg/kg in the prime.
    The higher schedule was a bolus of 30 mg/kg, then 16 mg/kg per hour, with 2 mg/kg in the prime.

    For local fibrinolysis, the breakdown of clots in one place, the dose is 0.5 to 1 g intravenously two to three times a day.
    For general fibrinolysis it is 1 g intravenously every 6 to 8 hours.

    In children from 1 year of age the dose is in the region of 20 mg/kg per day intravenously.

    The dose is 1300 mg per os three times a day for at most 5 days during menstruation.
  `,
  sources: [
    "txaName", "txHist", "rx2", "bart08", "crashTwo", "txJoint", "txWoman", "whoEml", "pc5526", "txJapan",
    "sh42836382", "labTxa", "crashEarly", "pacheco23", "poise3", "optimal22", "ukTxa", "txaTab"
  ]
},
{
  id: "oxytocin", name: "Oxytocin", cls: "oth", year: 1953, yearIs: "amino acid sequence published",
  who: "V. du Vigneaud, C. Ressler, S. Trippett", status: "use",
  spec: {
    short: "OT, OXT",
    family: "Peptide hormone",
    origin: "Pituitary gland",
    route: "Intravenous infusion or intramuscular injection",
    maker: "Made for Par Health USA",
    aka: "Pitocin",
    who: "Listed in 2025",
    approvals: "United Kingdom, 2017 for the Panpharma infusion",
    made: "Vincent du Vigneaud",
    formula: "C43H66N12O12S2"
  },
  one: "Oxytocin makes the uterus contract during [[field-childbirth|labor]] and helps control bleeding after delivery.",
  body: `
    Oxytocin was the first peptide hormone whose amino acid sequence was known.
    In November 1953 S. P. Taylor, V. du Vigneaud and H. G. Kunkel published a study of oxytocin and [[drug-vasopressin|vasopressin]].
    In December du Vigneaud, C. Ressler and S. Trippett reported the order of the amino acids in oxytocin and proposed a structure for it.

    The pituitary gland contains oxytocin.
    Pitocin is synthetic, to keep vasopressin and other small peptides out of the preparation.
    The number of oxytocin receptors in the muscle of the uterus rises during pregnancy and peaks early in labor at term.
  `,
  works: "Oxytocin raises the calcium level inside the muscle cells of the uterus, making them contract.",
  dose: `
    To control uterine bleeding after childbirth, 10 units intramuscularly after delivery of the placenta.
    Or 10 to 40 units are added to the bottle of an infusion already running intravenously, at most 40 units in 1000 mL.

    The infusion starts at 0.5 to 1 milliunit per minute and goes up by 1 to 2 milliunits per minute every 30 to 60 minutes until the contractions follow the desired pattern.
    At term more than 9 to 10 milliunits per minute is rarely required.

    The infusion starts at 1 to 4 milliunits per minute and rises by no more than 1 to 2 milliunits per minute, at intervals of at least 20 minutes.
    In pregnancy near term the recommended maximum is 20 milliunits per minute intravenously.
    If regular contractions have not started in a woman at or near term after 5 units in all, the label advises ending the attempt for that day.

    The dose is 5 units as an intravenous infusion over 5 minutes.

    The trial gave 3 units intravenously and added more only if the uterus was still soft when checked at 3, 6, 9 and 12 minutes.

    For prevention and for treatment the dose is 5 units as an intravenous infusion over 5 minutes.
    In severe cases 5 to 20 units in 500 mL follow as an intravenous infusion.

    After the uterus has been emptied by curettage, the US label gives 10 units in 500 mL as an intravenous infusion.
    The UK label gives 5 units intravenously over 5 minutes, then 20 to 40 milliunits per minute if necessary.
  `,
  sources: [
    "oxyNobel", "oxUK", "rx3", "oxVas", "oxSeq", "whoEml", "pc439302", "sh42269311", "sh41666492", "pitUS",
    "oxThrees"
  ]
},
{
  id: "esmolol", name: "Esmolol", cls: "bet", year: 1986, yearIs: "approved in the US", who: "J. P. Ebert",
  status: "use",
  spec: {
    short: "ESM",
    family: "Selective beta 1 blocker",
    route: "Intravenous",
    approvals: "United States, 1986",
    aka: "Brevibloc",
    maker: "Baxter, packager",
    form: `
      The injection contains the hydrochloride.
      The drawing shows the base without separating its two mirror forms.
    `,
    formula: "C16H25NO4"
  },
  one: "Red blood cells break down esmolol, a beta blocker with a half-life of about nine minutes.",
  body: `
    Esmolol won approval in the [[country-united-states|United States]] in 1986.
    In 1989 J. P. Ebert and colleagues compared esmolol, [[drug-fentanyl|fentanyl]] and a placebo in 60 surgical patients.
    They measured the response to looking at the larynx for 30 seconds and then putting a tube into the windpipe.
    Esmolol limited the rise in heart rate.
    Fentanyl brought the rate below its starting point.
    Esmolol preserved blood pressure better.

    Esmolol also prolongs the muscle block from [[drug-sux|succinylcholine]] and [[drug-mivacurium|mivacurium]].
    A trial in 2000 tested esmolol and [[drug-nicardipine|nicardipine]] separately and together at intubation.
  `,
  works: "It blocks mainly beta 1 receptors in heart muscle and slows the heart.",
  dose: `
    For immediate control of a fast heart rate or high blood pressure during or after surgery, 1 mg/kg over 30 seconds, followed if needed by 150 micrograms/kg/min.
    For gradual control, 500 micrograms/kg over 1 minute, then 50 micrograms/kg/min for 4 minutes, with further steps according to the response.
    An infusion above 200 micrograms/kg/min is not recommended for a fast heart rate, while high blood pressure may need 250 to 300 micrograms/kg/min.

    The infusion starts at 50 micrograms/kg/min for 4 minutes and may go up in steps to 100, 150 and 200 micrograms/kg/min.
    Each of the first three steps may begin with 500 micrograms/kg over 1 minute.
    The infusion may run for up to 48 hours.

    A single intravenous injection of 80 mg goes in over 15 to 30 seconds, followed by 150 micrograms/kg/min, which may rise to 300 micrograms/kg/min.
    On waking, 500 micrograms/kg/min for 4 minutes is followed by 300 micrograms/kg/min.
  `,
  sources: ["nicEsm", "rx4", "esmInt", "pc59768", "sh30234542", "ukBrevi"]
},
{
  id: "nicardipine", name: "Nicardipine", cls: "hyp", year: 1988, yearIs: "approved in the US",
  who: "N. A. Halpern", status: "use",
  spec: {
    short: "NIC",
    family: "Dihydropyridine calcium channel blocker",
    approvals: "United States, 1988",
    route: "Intravenous infusion",
    maker: "Baxter, packager",
    aka: "Cardene IV",
    form: "The injection contains the hydrochloride. The drawing shows the base.",
    formula: "C26H29N3O6"
  },
  one: "An infusion of nicardipine starts to lower blood pressure within minutes.",
  body: `
    In 1991 the IV Nicardipine Study Group reported a trial in 122 patients with high blood pressure after surgery.
    The trial included 17 patients after [[field-heart|heart surgery]].
    The researchers counted a fall of at least 15% as a response.
    By that measure 94% responded to nicardipine and 12% to placebo.

    In 1992 N. A. Halpern and colleagues compared nicardipine with sodium nitroprusside.
    Nicardipine controlled the pressure in 14 minutes, against 30.4 minutes for nitroprusside.
    In 2000 J. L. Atlee and colleagues tested nicardipine and [[drug-esmolol|esmolol]] at intubation, when a tube goes into the windpipe.
  `,
  works: `
    Nicardipine blocks calcium entry into muscle cells.
    It acts more strongly on the walls of blood vessels than on heart muscle.
  `,
  dose: `
    For short-term control of high blood pressure in adults when treatment per os is not feasible and the patient is not taking nicardipine per os, the initial intravenous infusion is 5 mg/hour.
    If the pressure is still too high, the rate goes up by 2.5 mg/hour every 15 minutes, or every 5 minutes for a faster fall, to at most 15 mg/hour.
    Once rapid steps have brought the pressure to its goal, the rate comes down to 3 mg/hour.
    After a stop for a pressure that was falling too low or a heart that was speeding up, the infusion may restart at 3 to 5 mg/hour once the pressure is stable.

    An infusion of 0.5 mg/hour matches 20 mg per os every 8 hours, 1.2 mg/hour matches 30 mg, and 2.2 mg/hour matches 40 mg.

    Each vial of 25 mg goes into 240 mL of a suitable fluid, which gives 0.1 mg/mL.

    For angina and for high blood pressure the capsules start at 20 mg three times a day, and 20 to 40 mg three times a day has been effective.
    When the liver works very poorly, a start of 20 mg twice a day is suggested.
  `,
  sources: ["rx5", "nicPost", "nicTrial", "nicEsm", "pc4474", "sh28820038", "nicFres", "nicVial", "nicCap"]
},
{
  id: "ketorolac", name: "Ketorolac", cls: "oth", year: 1987, yearIs: "postoperative trial",
  who: "D. A. O’Hara", status: "use",
  spec: {
    short: "KT, KET",
    family: "Nonsteroidal anti-inflammatory drug",
    route: "Intravenous or intramuscular",
    maker: "Sagent Pharmaceuticals, packager",
    form: `
      The injection contains the tromethamine salt.
      The drawing shows ketorolac without distinguishing the mirror forms.
    `,
    aka: "Toradol",
    formula: "C15H13NO3"
  },
  one: "Ketorolac relieves [[field-pain|pain]] after surgery without the sedative action of an opioid.",
  body: `
    D. A. O’Hara and colleagues compared ketorolac with [[drug-morphine|morphine]] in 1987.
    The 155 patients had moderate to severe pain after surgery.
    Each received one intramuscular injection.
    The researchers recorded pain scores after half an hour and then hourly for six hours.
    They also rated pain relief at each assessment.

    Ketorolac comes as a mixture of two mirror images.
    The S form accounts for its biological activity.
    Its half-life is about two and a half hours, half that of the R form.
  `,
  works: `
    Ketorolac may relieve pain by inhibiting the enzyme that makes prostaglandins.
    Its mechanism is not fully understood.
  `,
  dose: `
    For one intravenous injection in adults under 65 weighing at least 50 kg with normal kidney function, 30 mg.
    The single dose is 15 mg at 65 or older, below 50 kg or with kidney impairment short of advanced disease.

    Under 65, at 50 kg or more and with normal kidneys, 60 mg.
    At 65 or older, below 50 kg or with impaired kidneys, 30 mg.

    Under 65, at 50 kg or more and with normal kidneys, 30 mg every six hours, up to 120 mg a day.
    At 65 or older, below 50 kg or with impaired kidneys, 15 mg every six hours, up to 60 mg a day.

    From 17 to 64 years, at 50 kg or more and with normal kidneys, 20 mg once, then 10 mg every four to six hours as needed, up to 40 mg a day.
    At 65 or older, below 50 kg or with impaired kidneys, the first dose is 10 mg and the rest stays the same.

    The first dose is 10 mg, followed by 10 to 30 mg every four to six hours as required.
    Early after the operation it may be given as often as every two hours if needed.
    A day’s total stays at or below 90 mg, or 60 mg in older people, in milder kidney impairment and below 50 kg.
  `,
  sources: ["torName", "ketPost", "rx6", "pc3826", "sh33747319", "sh9882077", "dmKet2", "dmKetTab", "ukKet"]
},
{
  id: "buprenorphine", name: "Buprenorphine", cls: "opi", year: 1980, yearIs: "study in surgical patients",
  who: "R. E. Bullingham", status: "use",
  spec: {
    short: "BUP",
    family: "Partial mu opioid agonist",
    route: "Intravenous or intramuscular for pain",
    maker: "Gland Pharma, packager",
    form: "The injection contains the hydrochloride. The drawing shows the base.",
    who: "Listed as an alternative to methadone in 2025",
    aka: "Buprenex",
    formula: "C29H41NO4"
  },
  one: "The body cleared buprenorphine more slowly under anesthesia than when the same patients were awake.",
  body: `
    In 1976 G. Rolly and L. Versichelen reported using buprenorphine for pain in 30 patients just after surgery.
    In 1980 R. E. Bullingham and colleagues measured this opioid in blood plasma from 24 surgical patients.
    The concentration fell in three stages.
    The half-life in the first was two minutes and in the last about three hours.

    In 1984 S. Pausawasdi and colleagues compared it with [[drug-morphine|morphine]] for pain just after surgery in Thai patients.
    In 2006 E. van Dorp and colleagues reported that [[drug-naloxone|naloxone]] could reverse the slowing of breathing caused by buprenorphine.
    The slowing can outlast the reversal.
  `,
  works: `
    Buprenorphine partly activates the mu opioid receptor and blocks the kappa receptor.
    In laboratory tests it leaves its receptor very slowly.
  `,
  dose: `
    For severe pain requiring an opioid when alternatives are inadequate, the initial adult dose is 0.3 mg by deep intramuscular injection or intravenously over at least two minutes.
    It may be given again at intervals of up to 6 hours as needed.
    If required, up to 0.3 mg more may follow once, 30 to 60 minutes after the first dose.
    A single dose of up to 0.6 mg is occasionally necessary, only intramuscularly and only in adults who are not at high risk.

    Doses of 2 to 6 micrograms/kg have been used every 4 to 6 hours.

    In a person who is not used to opioids the start is one patch of 5 mcg an hour.
    Increases come at least 72 hours apart, and the limit is 20 mcg an hour because more may lengthen the QT interval.

    In a person who is not used to opioids the start is 75 mcg once a day or, if tolerated, every 12 hours, for at least 4 days, and then 150 mcg every 12 hours.
    The limit is 900 mcg every 12 hours, again for the sake of the QT interval.

    With Suboxone film the first dose is 2 or 4 mg of buprenorphine, with steps of 2 or 4 mg about every 2 hours under supervision.
    The label recommends up to 8 mg of buprenorphine on the first day, in divided doses, and up to 16 mg once on the second.

    The recommended dose after the first days is 16 mg a day, adjusted to the patient, and the usual range is 4 to 24 mg.

    The recommended first two doses are 300 mg each, and 100 mg a month follows.
    A patient on long-term treatment whose symptoms are controlled on 8 to 18 mg a day may get 100 mg as the second dose.
    The second may come as early as one week after the first, and maintenance doses are at least 26 days apart.
    A patient who tolerates 100 mg without a satisfactory response may be given 300 mg a month.

    For someone not yet on buprenorphine the recommended dose of the weekly product is 24 mg a week, given in the first week as 16 mg and then 8 mg within 3 days.
    The most is 32 mg a week or 128 mg a month.

    In that trial 0.3 mg was added to the local anesthetic.
  `,
  sources: [
    "bupName", "whoEml", "bupFirst", "bupPK", "rx7", "bupPost", "bupRev", "pc644073", "sh43180202", "dmBup",
    "dmButrans", "dmBelbuca", "dmSubox", "dmBupTab", "dmSubloc", "dmBrix", "bupAxil"
  ]
},
{
  id: "magnesium-sulfate", name: "Magnesium sulfate", cls: "oth", year: 1941, yearIs: "approved in the US",
  who: "Magpie Trial Collaboration Group", status: "use",
  spec: {
    short: "MgSO4",
    family: "Magnesium salt",
    approvals: "United States, 1941",
    route: "Intravenous infusion",
    maker: "Baxter, packager",
    who: "Listed in 2025",
    form: "The injection uses the heptahydrate. The drawing omits the seven water molecules.",
    formula: "MgO4S"
  },
  one: "Magnesium sulfate prevents seizures in preeclampsia and can prolong the paralysis from muscle relaxants.",
  body: `
    In 1988 D. Tzivoni and colleagues reported on 12 patients with torsade de pointes, a fast heart rhythm with a prolonged QT interval.
    The rhythm stopped after magnesium sulfate in all 12.
    In five other patients with a similar rhythm but a normal QT interval it did not work.

    In 2002 the Magpie trial reported on women with preeclampsia before or just after [[field-childbirth|childbirth]] in 33 countries.
    Eclampsia occurred in 0.8% of those assigned magnesium sulfate and 1.9% of those assigned placebo.

    The relaxants whose action magnesium can prolong include [[drug-sux|succinylcholine]], [[drug-atracurium|atracurium]], [[drug-cisatracurium|cisatracurium]], [[drug-pancuronium|pancuronium]], [[drug-rocuronium|rocuronium]] and [[drug-vecuronium|vecuronium]].
  `,
  works: "Magnesium reduces the amount of acetylcholine a motor nerve releases where it meets a muscle.",
  dose: `
    For preeclampsia or eclampsia without severe kidney impairment or low urine output, the label gives 4 to 6 g intravenously over 15 minutes, then 1 to 2 g per hour.
    If eclampsia comes back, an extra 2 g intravenously may be considered.
    The most in 24 hours is 30 to 40 g.

    The loading dose is 4 g intravenously, followed by 1 g per hour, with no more than 20 g over 48 hours.

    The label gives 4 to 5 g intravenously and at the same time up to 10 g intramuscularly, half in each buttock.
    Then 4 to 5 g go in intramuscularly every 4 hours as needed.

    For a mild deficiency the dose is 1 g intramuscularly every 6 hours, four times.
    For a severe one, 5 g in a liter of fluid may run in intravenously over 3 hours.
    Adults fed intravenously receive 1 to 3 g a day for maintenance.

    Adults may receive 8 to 12 g, usually intravenously, in the first 24 hours, then 4 to 6 g per day for 3 or 4 days, at no more than 2 g per hour.

    The study gave a single intravenous dose of 2 g, and three patients needed a second one 5 to 15 minutes later.

    The trial gave 2.5 g intravenously over 20 minutes and another 2.5 g over 2 hours.

    The trial in adults gave 1.2 g as an intravenous infusion.
    The trial in children gave 25 mg/kg intravenously over 20 minutes, at most 2 g.

    The trial gave 6 g intravenously, then 2 g per hour.
  `,
  sources: [
    "rx8", "torsadesMg", "magpieTrial", "whoEml", "pc24083", "mgPK", "sh42960331", "mgBax", "mgFres", "mgUK",
    "mgAf", "mgAsth", "mgAsthKid", "mgPalsy"
  ]
},
{
  id: "decamethonium", name: "Decamethonium", cls: "rel", year: 1948, yearIs: "described",
  who: "Richard Barlow, Harry Ing, William Paton, Eleanor Zaimis", status: "gone",
  spec: {
    short: "C10",
    family: "Depolarizing muscle relaxant",
    firstPatient: "Clinical use reported in 1949",
    replacedBy: "[[drug-sux|Succinylcholine]]",
    form: "The drawing shows the ion with two positive charges.",
    aka: "C10, decamethonium iodide",
    formula: "C16H38N2+2"
  },
  one: "The success of decamethonium helped turn researchers toward another muscle relaxant, [[drug-sux|succinylcholine]].",
  body: `
    Two British groups described decamethonium in 1948.
    Richard Barlow and Harry Ing worked at Oxford.
    William Paton and Eleanor Zaimis worked at the National Institute of Medical Research.
    Organe and colleagues reported trials in people in 1949.

    Ing showed his students what decamethonium and [[drug-curare|tubocurarine]] had in common.
    Ten atoms separated their two charged nitrogen atoms.
    The same spacing made succinylcholine a promising candidate.
    Its short action counted against it at first.
    Researchers wanted a drug that lasted a long time.
  `,
  works: "Decamethonium opens ion channels where the nerve meets the muscle and then blocks them.",
  sources: ["cTen", "dorkins", "asa", "pc2968", "sh12067008", "decVecPrior", "decVecAfter"],
  dose: `
    Six healthy patients received increasing doses, and 37 mcg/kg depressed the twitch by 80%.
    Patients in a study of its interaction with vecuronium received 0.1 mg/kg intravenously.

    After vecuronium the dose needed for the same effect rose to 89 mcg/kg.
  `
},
{
  id: "amylocaine", name: "Amylocaine", cls: "loc", year: 1903, yearIs: "patented", who: "Ernest Fourneau",
  status: "gone",
  from: "cocaine",
  spec: {
    family: "Benzoate local anesthetic",
    route: "Spinal",
    maker: "May & Baker, Dagenham",
    origin: "Based on cocaine",
    aka: "Stovaine",
    formula: "C14H21NO2"
  },
  one: "Ernest Fourneau used the structure of [[drug-cocaine|cocaine]] to design a local anesthetic called Stovaine.",
  body: `
    Fourneau patented amylocaine under that name in 1903.
    It went on sale in France in 1904.
    Alfred Einhorn made [[drug-procaine|procaine]] the next year.
    The two drugs helped spread the use of [[tech-spinal|spinal anesthesia]].

    In 1907 Albert Barker of University College Hospital in London reported on a heavy solution of Stovaine for spinal anesthesia.
    His three papers covered 300 patients.
    Doctors reported heart failure during long operations with amylocaine.
  `,
  works: `
    Amylocaine belongs to the local anesthetics.
    Drugs of this class block sodium channels to interrupt pain signals.
  `,
  sources: [
    "stovHist", "drakeCoc", "brownRegional", "asa", "benzoChannel", "pc10767", "amHospital", "amChieneNote"
  ],
  dose: `
    The Hospital of 1921 gave 0.05 grams intrathecally as the average dose, in a 5% solution with 5% glucose.

    Chiene gave adults 8 to 10 centigrams intrathecally.
  `
},
{
  id: "aprotinin", name: "Aprotinin", cls: "oth", year: 1930, yearIs: "discovered",
  who: "M. Kunitz, John Northrop, D. Royston", status: "lim",
  one: "Aprotinin is a protein from cow lungs that reduces bleeding in heart surgery.",
  body: `
    It was discovered in 1930 in the lymph nodes of cattle, as something that switched off the enzyme kallikrein.
    In 1936 M. Kunitz and John H. Northrop described crystals from beef pancreas that stopped trypsin, a digestive enzyme.
    In 1960 E. Asang reported on a year of treating inflammation of the pancreas with it.

    Its effect on bleeding was noticed by chance in [[field-heart|heart surgery]].
    In 1987 D. Royston’s team in London reported that 11 patients given it for repeat operations lost less than a fifth as much blood as 11 others.

    In October 2007 a trial against [[drug-tranexamic-acid|tranexamic acid]] and aminocaproic acid was stopped, because more patients on aprotinin were dying.
    The maker halted shipments worldwide.
    Canada lifted its suspension in 2011.
    The drug came back to Europe in February 2016, only for hospitals that agreed to report to a registry.
    In 2014 American doctors wrote that it was no longer available in the United States.
  `,
  works: `
    Aprotinin sits in the active site of enzymes that cut other proteins.
    One of them is plasmin, which dissolves clots.
    Another is kallikrein, part of a system that switches on when blood first passes through a heart-lung machine.
  `,
  dose: `
    A test dose of 10,000 KIU is given intravenously at least 10 minutes before the loading dose.

    The full regimen is a loading dose of 2 million KIU, another 2 million KIU in the prime and an infusion of 0.5 million KIU an hour during surgery.
    The total was not to exceed 7 million KIU.

    The half regimen is a loading dose of 1 million KIU, another 1 million KIU in the prime and an infusion of 0.25 million KIU an hour during surgery.

    The study gave a bolus of 25,000 KIU/kg, 35,000 KIU/kg in the prime and an infusion of 12,500 KIU/kg an hour.

    The trial gave a test dose of 10,000 KIU, then 2 million KIU and an infusion of 0.5 million KIU an hour.
  `,
  spec: {
    short: "APR",
    family: "Serine protease inhibitor",
    made: "Crystallized from beef pancreas by M. Kunitz and John H. Northrop, 1936",
    approvals: "1959, country not named. Canada lifted its suspension in 2011",
    maker: "Bayer first, Nordic Pharma in Europe since 2016",
    route: "Intravenous",
    aka: "Trasylol, bovine pancreatic trypsin inhibitor",
    origin: "Cow lung",
    left: `
      Studies pointed to more deaths, and the European license was suspended in 2008.
      It returned there for adults at high risk of major blood loss in coronary bypass surgery alone
    `,
    form: `
      It is a protein, one chain of 58 amino acids linked by three sulfur bridges.
      A chain that long is too large to draw as a skeleton.
    `
  },
  sources: [
    "apPadin24", "apReg22", "apIvach23", "apKunitz36", "apAsang60", "apWestaby93", "apRoyston87", "bart08",
    "apKristeller08", "apMakam24", "apAhmed14", "apLevy04", "apGrant08", "apHalf25", "apOliver04",
    "apColwell07", "apCost23", "apMangano06", "apEma"
  ]
},
{
  id: "heparin", name: "Heparin", cls: "oth", year: 1916, yearIs: "discovered",
  who: "Jay McLean, William Howell, Emmett Holt", status: "use",
  one: "Heparin stops blood from clotting and is the usual anticoagulant for heart surgery on a heart-lung machine.",
  body: `
    In 1916 Jay McLean found a substance that keeps blood from clotting, at Johns Hopkins Hospital in Baltimore.
    Emmett Holt and William Howell gave heparin its name in 1918.
    Who discovered it is disputed, and one history credits Howell, around 1922.
    Companies began to make it in the 1920s, and the first clinical trials followed in the 1930s.

    It solved a basic problem of the heart-lung machine, that blood clots inside it, and so opened the way to much of modern [[field-heart|heart surgery]].
    In 1977 the results of a large trial were published again without one doubtful hospital, which left 4,031 surgical patients.
    At autopsy 15 patients without heparin and none with it were found to have died of a massive clot in the lungs.

    In the winter of 2007 to 2008 contaminated heparin made 113 patients in 13 American states ill.
    [[drug-aprotinin|Aprotinin]], a drug against bleeding, stretches one form of the clotting test that guides heparin during bypass.
  `,
  works: `
    Heparin does not stop clotting by itself but speeds up antithrombin, a protein in the blood that blocks clotting enzymes.
    Only about one chain in three carries the short sequence of sugars that antithrombin holds on to.
  `,
  dose: `
    The US label gives a first dose of at least 150 units/kg intravenously.
    It says that 300 units/kg is often used when the operation should last less than 60 minutes and 400 units/kg when it should last longer.
    The first dose in the control group of an American trial was 300 units/kg.
    A Dutch trial gave the same first dose to bring the clotting time above 400 seconds.
    In an older American trial the control group began with 250 units/kg and got 5,000 units more each time the clotting time was under 480 seconds.

    The trial gave a single bolus of 5,000 units intravenously.

    The study gave every patient 5,000 units as an intravenous bolus.

    The US label gives adults 5,000 units intravenously and then an infusion of 20,000 to 40,000 units over 24 hours.
    In a trial, an intravenous bolus of 80 units/kg was followed by an infusion of 18 units/kg an hour.

    The US label gives a bolus of 75 to 100 units/kg intravenously over 10 minutes.
    Infants then get 25 to 30 units/kg an hour, and children over 1 year of age 18 to 20 units/kg an hour.

    The US label gives 5,000 units subcutaneously 2 hours before surgery.
    It then gives 5,000 units every 8 to 12 hours for 7 days or until the patient can walk about, whichever is longer.
    In a trial after knee replacement the dose was 5,000 units subcutaneously every 8 hours.
    In a trial around cancer surgery it was 5,000 units twice a day.
  `,
  spec: {
    short: "UFH",
    family: "Sulfated polysaccharide, an anticoagulant",
    route: "Intravenous, subcutaneous",
    replacedBy: "Low-molecular-weight heparins, in many uses",
    aka: "Unfractionated heparin, standard heparin",
    origin: "Pig intestine",
    form: "It is a mixture of sugar chains of many lengths, so there is no single molecule to draw."
  },
  sources: [
    "hpRes22", "hpCentury19", "hpBarrow12", "hpStory08", "hpHemker16", "hpLancet77", "hpContam08",
    "apWendel93", "hpHms22", "hpModel15", "hpKaolin17", "hpDespotis95", "hpAction25", "hpPoisik99",
    "hpRaschke93", "hpColwell95", "hpGallus93", "hpReview24", "hpLmwh08", "hpAlHakim21", "hepLabel"
  ]
}
];

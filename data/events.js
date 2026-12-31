// The timeline. "on" is a year, a year and month, or a full date. Full dates feed the "This week in anesthesia history" box.
// "kind" is one of: Birth, Case, Culture, Death, Drug, First, Idea, Kit, Profession, Safety, Withdrawn.
const EVENTS = [
{
  id: "1540-ether", on: "1540", kind: "Drug",
  text: "Valerius Cordus records how to make [[drug-ether|ether]].",
  sources: ["asa"]
},
{
  id: "1800-nitrous", on: "1800", kind: "Idea",
  text: "Humphry Davy suggests that [[drug-nitrous|nitrous oxide]] could be used in surgery.",
  sources: ["gaDavy", "aaDavy"]
},
{
  id: "1804-hanaoka", on: "1804-10-13", kind: "First",
  text: "[[person-hanaoka|Hanaoka Seishu]] removes a breast tumor under [[drug-tsusensan|mafutsusan]].",
  sources: ["jsaHistory"]
},
{
  id: "1842-long", on: "1842-03-30", kind: "First",
  text: "[[person-long|Crawford Long]] gives [[drug-ether|ether]] to James Venable in Jefferson, Georgia, and removes a tumor from his neck.",
  sources: ["siLong"]
},
{
  id: "1844-wells", on: "1844-12-11", kind: "First",
  text: "[[person-wells|Horace Wells]] has a tooth pulled under [[drug-nitrous|nitrous oxide]].",
  sources: ["asa"]
},
{
  id: "1845-wells-demonstrates-it", on: "1845-01", kind: "Drug",
  text: `
    [[person-wells|Horace Wells]] demonstrates [[drug-nitrous|nitrous oxide]] in Boston.
    The patient groans and the audience calls Wells a humbug.
  `,
  sources: ["lhWells"]
},
{
  id: "1846-morton", on: "1846-10-16", kind: "First",
  text: "[[person-morton|William Morton]] demonstrates [[drug-ether|ether]] at Massachusetts General Hospital.",
  sources: ["changEther"]
},
{
  id: "1846-morton-and-charles", on: "1846-11-12", kind: "Idea",
  text: "[[person-morton|William Morton]] and [[person-jackson|Charles Jackson]] get patent 4,848 for surgery under [[drug-ether|ether]].",
  sources: ["siMorton", "patent4848"]
},
{
  id: "1846-james-robinson-gives", on: "1846-12-19", kind: "First",
  text: "The dentist James Robinson gives [[drug-ether|ether]] in London and pulls a tooth.",
  sources: ["asa"]
},
{
  id: "1846-william-scott-in", on: "1846-12-21", kind: "First",
  text: `
    Robert Liston amputates a leg under [[drug-ether|ether]] at University College Hospital.
    William Scott had operated with ether in Dumfries two days earlier, as he reported in 1872.
  `,
  sources: ["asa", "hekRobinson"]
},
{
  id: "1847-first-reported-ether", on: "1847-07-10", kind: "Death",
  text: "Alexis Montigny, a blacksmith in Auxerre, France, dies in the first reported death under [[drug-ether|ether]].",
  sources: ["asa"]
},
{
  id: "1847-simpson", on: "1847-11-04", kind: "First",
  text: "[[person-simpson|James Young Simpson]] tries [[drug-chloroform|chloroform]] on himself and some of his dinner guests in Edinburgh.",
  sources: ["wawersik", "asa"]
},
{
  id: "1848-greener", on: "1848-01-28", kind: "Death",
  text: "[[case-greener|Hannah Greener]], aged 15, dies under [[drug-chloroform|chloroform]].",
  sources: ["wawersik"]
},
{
  id: "1853-snow", on: "1853", kind: "First",
  text: "[[person-snow|John Snow]] gives [[drug-chloroform|chloroform]] to Queen Victoria.",
  sources: ["hektSnow", "asa"]
},
{
  id: "1884-koller", on: "1884-09-15", kind: "Drug",
  text: "[[person-koller|Carl Koller’s]] findings on [[drug-cocaine|cocaine]] and the eye are presented in Heidelberg.",
  sources: ["lKoller"]
},
{
  id: "1894-codman-and-cushing", on: "1894", kind: "Safety",
  text: "Two students of medicine in Boston, Ernest Codman and Harvey Cushing, keep the first anesthesia records, on a chart for [[drug-ether|ether]].",
  sources: ["sundar", "shmCodman"]
},
{
  id: "1898-bier", on: "1898-08-16", kind: "First",
  text: "[[person-bier|August Bier]] performs the first operation under spinal anesthesia, with [[drug-cocaine|cocaine]].",
  sources: ["lBier"]
},
{
  id: "1902-mathias-seifert-coins", on: "1902", kind: "Profession",
  text: `
    Mathias Seifert of Chicago coins the word anesthesiology.
    In 1927 [[person-waters|Ralph Waters]] makes it a separate university department.
  `,
  sources: ["seifert", "mcgoldrick"]
},
{
  id: "1905-procaine", on: "1905", kind: "First",
  text: "Heinrich Braun is the first to use [[drug-procaine|procaine]] in patients.",
  sources: ["asa"]
},
{
  id: "1917-herb", on: "1917-03-03", kind: "Kit",
  text: "[[person-herb|Isabella Herb]] publishes “A new anesthetic shield”, her design for the [[kit-screen|ether screen]].",
  sources: ["strickland", "herb17"]
},
{
  id: "1920-guedel", on: "1920", kind: "Safety",
  text: "[[person-guedel|Arthur Guedel]] writes about his eye signs of [[drug-ether|ether]] anesthesia.",
  sources: ["ucsfGuedel"]
},
{
  id: "1923-herb", on: "1923-03-14", kind: "First",
  text: "[[person-herb|Isabella Herb]] gives ethylene and oxygen to four patients, three days after she saw it demonstrated.",
  sources: ["strickland"]
},
{
  id: "1927-waters", on: "1927", kind: "Profession",
  text: "[[person-waters|Ralph Waters]] arrives at the University of Wisconsin.",
  sources: ["mcgoldrick"]
},
{
  id: "1928-cuff", on: "1928", kind: "Kit",
  text: "[[person-guedel|Arthur Guedel]] and [[person-waters|Ralph Waters]] publish the [[kit-cuff|cuffed tube]].",
  sources: ["lGuedel", "lWaters"]
},
{
  id: "1930-cyclopropane", on: "1930-08-19", kind: "First",
  text: "[[person-waters|Ralph Waters]] gives [[drug-cyclopropane|cyclopropane]] to his first patient.",
  sources: ["gavrusCyclo"]
},
{
  id: "1934-thiopental", on: "1934-03-08", kind: "First",
  text: "[[person-waters|Ralph Waters]] uses [[drug-thiopental|thiopental]] to start a general anesthetic.",
  sources: ["asa"]
},
{
  id: "1937-macintosh", on: "1937", kind: "Profession",
  text: "[[person-macintosh|Robert Macintosh]] becomes professor of anesthetics at Oxford.",
  sources: ["aaMac"]
},
{
  id: "1938-explosion", on: "1938", kind: "Case",
  text: "A [[case-explosion|fatal explosion]] of [[drug-cyclopropane|cyclopropane]] and oxygen occurs at the Lahey Clinic.",
  sources: ["woodbridge"]
},
{
  id: "1940-the-journal-anesthesiology", on: "1940", kind: "Profession",
  text: `
    The journal Anesthesiology begins publication.
    In 1942 it prints the report by [[person-griffith|Griffith and Johnson]] on [[drug-curare|curare]].
  `,
  sources: ["theroux"]
},
{
  id: "1941-pearl-harbor", on: "1941-12-07", kind: "Case",
  text: `
    The attack on Pearl Harbor later gives rise to [[case-pearl-harbor|the story that thiopental killed hundreds]].
    A review of the records found that the story was exaggerated.
  `,
  sources: ["crowhurst", "bennetts"]
},
{
  id: "1942-griffith", on: "1942-01-23", kind: "First",
  text: "[[person-griffith|Griffith and Johnson]] use [[drug-curare|curare]] during an operation.",
  sources: ["casGriffith"]
},
{
  id: "1943-blade", on: "1943-02-13", kind: "Kit",
  text: "[[person-macintosh|Robert Macintosh]] publishes his curved [[kit-blade|laryngoscope blade]] in The Lancet.",
  sources: ["lMacBlade"]
},
{
  id: "1946-smith", on: "1946-01-10", kind: "First",
  text: "[[person-smith|Scott Smith]] is given [[drug-curare|curare]] while awake to test whether it dulls the mind.",
  sources: ["cur"]
},
{
  id: "1947-woolley-roe", on: "1947-10-13", kind: "Case",
  text: "[[case-woolley-roe|Albert Woolley and Cecil Roe]] are paralyzed after spinal anesthetics for minor operations in Chesterfield.",
  sources: ["roeCourt", "asa"]
},
{
  id: "1951-xenon", on: "1951", kind: "First",
  text: "Stuart Cullen and a colleague give [[drug-xenon|xenon]] for surgery for the first time.",
  sources: ["xenon"]
},
{
  id: "1952-ibsen", on: "1952-08-27", kind: "First",
  text: "[[person-ibsen|Bjørn Ibsen]] ventilates [[case-ebert|Vivi Ebert]] by hand in Copenhagen.",
  sources: ["ibs"]
},
{
  id: "1953-apgar", on: "1953", kind: "Safety",
  text: "[[person-apgar|Virginia Apgar]] publishes the score for newborns that has her name.",
  sources: ["apg"]
},
{
  id: "1954-beecher-and-todd", on: "1954", kind: "Safety",
  text: `
    Beecher and Todd publish an anesthetic [[mortality|death rate]] of 1 in 1,560.
    The death rate among patients given [[drug-curare|tubocurarine]] was six times that among patients given no muscle relaxant.
  `,
  sources: ["bt", "miller"]
},
{
  id: "1956-halothane", on: "1956", kind: "Drug",
  text: "Doctors in Britain begin using [[drug-halothane|halothane]], a potent inhaled anesthetic that does not burn.",
  sources: ["natHalo"]
},
{
  id: "1960-melbourne", on: "1960", kind: "Safety",
  text: "Michael Denborough and Richard Lovell describe [[slang|malignant hyperthermia]] in The Lancet, after [[case-melbourne|a student]] says that ten of his relatives died under anesthesia.",
  sources: ["lDen"]
},
{
  id: "1963-eger", on: "1963", kind: "Idea",
  text: "Merkel and [[person-eger|Edmond Eger]] publish a way to compare the strength of [[drug-halothane|halothane]] and halopropane.",
  sources: ["lEger", "merkel63"]
},
{
  id: "1964-ketamine", on: "1964-08-03", kind: "First",
  text: "The first person receives an anesthetic dose of [[drug-ketamine|ketamine]].",
  sources: ["ket"]
},
{
  id: "1973-sudbury", on: "1973-05", kind: "Case",
  text: "Sudbury General admits the first patients to a new wing where [[case-sudbury|the gas pipes are mixed up]].",
  sources: ["cbcSudbury"]
},
{
  id: "1974-aoyagi", on: "1974", kind: "Kit",
  text: "[[person-aoyagi|Takuo Aoyagi]] publishes the principle of the [[kit-oximeter|pulse oximeter]].",
  sources: ["aoyagi"]
},
{
  id: "1975-harrison", on: "1975", kind: "Safety",
  text: "[[person-harrison|Gaisford Harrison]] reports that [[drug-dantrolene|dantrolene]] controls malignant hyperthermia in pigs.",
  sources: ["dan", "asa"]
},
{
  id: "1979-albright", on: "1979", kind: "Case",
  text: "George Albright warns that [[case-albright|bupivacaine can stop the heart]].",
  sources: ["csaBupi"]
},
{
  id: "1982-pierce", on: "1982-04-22", kind: "Safety",
  text: `
    ABC broadcasts “The Deep Sleep”, on deaths under anesthesia.
    [[person-pierce|Ellison Pierce]] then sets up a safety committee in the American Society of Anesthesiologists.
  `,
  sources: ["apsfPierce"]
},
{
  id: "1984-althesin", on: "1984-02", kind: "Withdrawn",
  text: "Glaxo decides to withdraw [[drug-althesin|Althesin]] worldwide.",
  sources: ["hansard"]
},
{
  id: "1985-the-anesthesia-patient", on: "1985", kind: "Safety",
  text: "The Anesthesia Patient Safety Foundation starts work, with [[person-pierce|Ellison Pierce]] as its first president.",
  sources: ["apsfHist", "apsfPierce"]
},
{
  id: "1986-the-american-society", on: "1986-10", kind: "Safety",
  text: `
    The American Society of Anesthesiologists adopts its first monitoring standard.
    It encourages the [[kit-capnograph|capnograph]].
  `,
  sources: ["apsfStd", "apsfCap"]
},
{
  id: "1986-propofol", on: "1986", kind: "Drug",
  text: "Britain approves [[drug-propofol|propofol]].",
  sources: ["las"]
},
{
  id: "1988-lma", on: "1988", kind: "Kit",
  text: "[[person-brain|Archie Brain’s]] [[kit-lma|laryngeal mask]] becomes available in Britain.",
  sources: ["brainOral"]
},
{
  id: "1990-sevoflurane", on: "1990-01-23", kind: "Drug",
  text: "Japan approves [[drug-sevoflurane|sevoflurane]].",
  sources: ["whoSevo"]
},
{
  id: "1992-desflurane", on: "1992", kind: "Drug",
  text: "The FDA approves [[drug-desflurane|desflurane]].",
  sources: ["labDes"]
},
{
  id: "1994-rocuronium", on: "1994-03-17", kind: "Drug",
  text: "The FDA approves [[drug-rocuronium|rocuronium]].",
  sources: ["dfZem"]
},
{
  id: "1995-sevoflurane", on: "1995-06-07", kind: "Drug",
  text: "The FDA approves [[drug-sevoflurane|sevoflurane]].",
  sources: ["whoSevo"]
},
{
  id: "2001-rapacuronium", on: "2001-03-27", kind: "Withdrawn",
  text: "The maker announces the withdrawal of [[drug-rapacuronium|rapacuronium]] after fatal airway spasms.",
  sources: ["frRapa", "rapaMech"]
},
{
  id: "2002-moscow", on: "2002-10-26", kind: "Case",
  text: "The rescue at the [[case-moscow|Dubrovka Theater in Moscow]] frees more than 730 hostages.",
  sources: ["echrFull"]
},
{
  id: "2005-bromiley", on: "2005-03-29", kind: "Case",
  text: "The team abandons [[case-bromiley|Elaine Bromiley’s]] planned sinus operation after trouble securing her airway.",
  sources: ["harmerFull"]
},
{
  id: "2008-las-vegas", on: "2008-01-02", kind: "Case",
  text: "Nevada calls the CDC about [[case-las-vegas|a hepatitis C cluster]].",
  sources: ["mmwrVegas"]
},
{
  id: "2009-jackson", on: "2009-06-25", kind: "Death",
  text: "[[case-jackson|Michael Jackson]] dies of [[drug-propofol|propofol]] intoxication in Los Angeles.",
  sources: ["levyMJ", "murrayCourt"]
},
{
  id: "2011-thiopental", on: "2011-01-21", kind: "Withdrawn",
  text: "Hospira, the only maker in the United States, says it will stop producing [[drug-thiopental|thiopental]].",
  sources: ["dpi"]
},
{
  id: "2015-sugammadex", on: "2015-12-16", kind: "Drug",
  text: "The FDA approves [[drug-sugammadex|sugammadex]] after it had sent the application back three times.",
  sources: ["apsfSug"]
},
{
  id: "2017-desai-ruling", on: "2017-07-27", kind: "Case",
  text: "Nevada’s Supreme Court reverses the murder conviction in [[case-las-vegas|the Las Vegas hepatitis case]] and upholds the others.",
  sources: ["desaiCourt"]
},
{
  id: "2017-murphey", on: "2017-12-27", kind: "Death",
  text: "[[case-murphey|Charlene Murphey]] dies after she was given the wrong drug.",
  sources: ["nprVandy", "cmsVandy"]
},
{
  id: "2018-tham-luang", on: "2018-07-02", kind: "Case",
  text: "Twelve boys and their coach are found alive in [[case-tham-luang|the cave at Tham Luang]].",
  sources: ["globalHarris", "aaHarris"]
},
{
  id: "2020-remimazolam", on: "2020-07-02", kind: "Drug",
  text: "The FDA approves [[drug-remimazolam|remimazolam]].",
  sources: ["fdaBya"]
},
{
  id: "2020-logsdail", on: "2020-08-18", kind: "Case",
  text: "[[case-logsdail|Glenda Logsdail]] is admitted with appendicitis.",
  sources: ["pfdLogsdail"]
},
{
  id: "2025-suzetrigine", on: "2025-01-30", kind: "Drug",
  text: "The FDA approves [[drug-suzetrigine|suzetrigine]], a pain tablet that is not an opioid.",
  sources: ["fdaJour"]
},
{
  id: "2025-halothane", on: "2025", kind: "Withdrawn",
  text: "The WHO takes [[drug-halothane|halothane]] off its list of essential medicines.",
  sources: ["emlHalo"]
},
{
  id: "2026-desflurane", on: "2026-01-01", kind: "Drug",
  text: "The EU restricts [[drug-desflurane|desflurane]] to cases of medical need.",
  sources: ["desg", "des"]
},
{
  id: "2026-cipepofol", on: "2026-05-29", kind: "Drug",
  text: "The FDA approves [[drug-cipepofol|cipepofol]].",
  sources: ["fdaNovel26"]
},
{
  id: "1802-gillray", on: "1802-05-23", kind: "Culture",
  text: "James Gillray’s [[culture-gillray-laughing-gas|print of a gas lecture]] at the Royal Institution is published in London.",
  sources: ["smgGil"]
},
{
  id: "1814-colton-born", on: "1814-02-07", kind: "Birth",
  text: "Gardner Quincy Colton, whose stage show with [[drug-nitrous|nitrous oxide]] gave [[person-wells|Horace Wells]] the idea of using it on teeth, is born in Vermont.",
  sources: ["coltonObit", "lhWells"]
},
{
  id: "1841-serturner-dies", on: "1841-02-20", kind: "Death",
  text: "[[person-serturner|Friedrich Sertürner]], the first to isolate [[drug-morphine|morphine]] from opium, dies.",
  sources: ["morphineLetters", "klockSerturner"]
},
{
  id: "1847-simpson-ether", on: "1847-01-19", kind: "First",
  text: "[[person-simpson|James Young Simpson]] brings [[drug-ether|ether]] into obstetrics in Edinburgh.",
  sources: ["embSimpson", "asa"]
},
{
  id: "1847-pirogov-ether", on: "1847-02-14", kind: "First",
  text: "[[person-pirogov|Nikolay Pirogov]] does his first two operations under [[drug-ether|ether]], at a military hospital in Saint Petersburg.",
  sources: ["hendriksPirogov20"]
},
{
  id: "1847-longfellow", on: "1847-04-07", kind: "First",
  text: "[[person-longfellow|Fanny Longfellow]] gives birth to her third child under [[drug-ether|ether]], given by the dentist Nathan Keep.",
  sources: ["lhBulletin"]
},
{
  id: "1847-montevideo", on: "1847-05-02", kind: "First",
  text: "In Montevideo a soldier hurt by a cannon loses part of his arm under [[drug-ether|ether]], the first time it is given in Uruguay.",
  sources: ["venturini"]
},
{
  id: "1848-wells-dies", on: "1848-01-24", kind: "Death",
  text: "[[person-wells|Horace Wells]] dies in a New York prison cell at 33, and since 1908 he has lain at [[place-cedar-hill|Cedar Hill]] in Hartford.",
  sources: ["lhWells", "ced2"]
},
{
  id: "1856-einhorn-born", on: "1856-02-27", kind: "Birth",
  text: "Alfred Einhorn, the German chemist who will invent [[drug-procaine|procaine]], is born.",
  sources: ["einhornHall"]
},
{
  id: "1862-braun-born", on: "1862-01-01", kind: "Birth",
  text: "[[person-braun|Heinrich Braun]], who will be the first to use [[drug-procaine|procaine]] in patients, is born in Rawitsch, now in Poland.",
  sources: ["hofmannDiss", "asa"]
},
{
  id: "1866-lee-offers-monument", on: "1866-03-13", kind: "Culture",
  text: "Thomas Lee offers Boston a fountain in thanks for the discovery of ether anesthesia, which becomes the [[place-ether-monument|Ether Monument]].",
  sources: ["nlmMon"]
},
{
  id: "1870-simpson-dies", on: "1870-05-06", kind: "Death",
  text: "[[person-simpson|James Young Simpson]] dies at home, at [[place-simpson-house|52 Queen Street]] in Edinburgh.",
  sources: ["embSimpson"]
},
{
  id: "1882-mahfouz-born", on: "1882-01-05", kind: "Birth",
  text: "[[person-mahfouz|Naguib Mahfouz]], who will introduce spinal anesthesia to Egypt, is born.",
  sources: ["rcpMahfouz"]
},
{
  id: "1889-agnew-clinic", on: "1889-05-01", kind: "Culture",
  text: "Thomas Eakins’s painting [[culture-gross-and-agnew-clinics|The Agnew Clinic]] is unveiled at a graduation in Philadelphia.",
  sources: ["penn", "phEnc"]
},
{
  id: "1901-braun-apparatus", on: "1901-04-11", kind: "Kit",
  text: "[[person-braun|Heinrich Braun’s]] apparatus, which gives [[drug-chloroform|chloroform]] and [[drug-ether|ether]] vapor together or apart, is presented to German surgeons in Berlin.",
  sources: ["zmBraun"]
},
{
  id: "1905-euler-born", on: "1905-02-07", kind: "Birth",
  text: "Ulf von Euler, who will discover that nerves use [[drug-norepinephrine|norepinephrine]] as a signal, is born in Stockholm.",
  sources: ["eulerFacts"]
},
{
  id: "1907-bovet-born", on: "1907-03-23", kind: "Birth",
  text: "Daniel Bovet, who will make the muscle relaxant [[drug-gallamine|gallamine]], is born in Neuchâtel, Switzerland.",
  sources: ["bovetBio", "bovetLecture"]
},
{
  id: "1908-frias-born", on: "1908-01-16", kind: "Birth",
  text: "[[person-frias|Ernesto Frías]], later the first president of Chile’s society of anesthesiology, is born in Santiago.",
  sources: ["alvarezFrias"]
},
{
  id: "1908-sternbach-born", on: "1908-05-07", kind: "Birth",
  text: "Leo Sternbach, the chemist who will discover Valium, or [[drug-diazepam|diazepam]], is born in Abbazia, then in Austria.",
  sources: ["sternbachOral", "fdaValium"]
},
{
  id: "1912-marx-born", on: "1912-02-13", kind: "Birth",
  text: "[[person-marx|Gertie Marx]], later called the mother of obstetric anesthesia, is born in Frankfurt, Germany.",
  sources: ["sphereMarx"]
},
{
  id: "1917-bonica-born", on: "1917-02-16", kind: "Birth",
  text: "[[person-bonica|John Bonica]], whom many call the father of the field of [[idea-pain|pain]] relief, is born on an Italian island.",
  sources: ["uwBonica"]
},
{
  id: "1920-vieira-born", on: "1920-05-19", kind: "Birth",
  text: "[[person-vieira|Zairo Vieira]], later president of the Brazilian society of anesthesiology, is born in Santos.",
  sources: ["magaVieira"]
},
{
  id: "1922-schleich-dies", on: "1922-03-07", kind: "Death",
  text: "[[person-schleich|Carl Ludwig Schleich]], the Berlin surgeon who numbed tissue by injecting salt water with [[drug-cocaine|cocaine]] added, dies in Bad Saarow.",
  sources: ["ndbSchleich"]
},
{
  id: "1923-ethylene-banting", on: "1923-03-10", kind: "First",
  text: "In Toronto the anesthetist Easson Brown tests [[drug-ethylene|ethylene]] on Frederick Banting, newly famous for the discovery of insulin.",
  sources: ["gavrusCyclo"]
},
{
  id: "1924-mayo-department", on: "1924-04-01", kind: "Profession",
  text: "The Mayo Clinic counts this day as the start of its department of anesthesiology, a few days after [[person-lundy|John Lundy]] arrives.",
  sources: ["mayoCentury", "baconLundy"]
},
{
  id: "1926-avertin", on: "1926-03-27", kind: "First",
  text: "The German surgeon Otto Butzengeiger tries [[drug-tribromoethanol|tribromoethanol]], sold as Avertin, on adults for the first time.",
  sources: ["avertin"]
},
{
  id: "1926-dibucaine-patent", on: "1926-05-03", kind: "Drug",
  text: "Karl Miescher of Basel, the chemist behind [[drug-cinchocaine|cinchocaine]], applies in Germany for a patent on quinoline compounds.",
  sources: ["dibuPat", "asa"]
},
{
  id: "1929-kuhn-dies", on: "1929-03-28", kind: "Death",
  text: "[[person-kuhn|Franz Kuhn]], a German pioneer of breathing tubes passed through the mouth, dies in Berlin.",
  sources: ["laekhKuhn"]
},
{
  id: "1932-lighthouse-seal", on: "1932-04-13", kind: "Profession",
  text: "The New York Society of Anesthetists approves [[culture-asa-seal|the lighthouse seal]], which is now that of the American Society of Anesthesiologists.",
  sources: ["asa3"]
},
{
  id: "1934-australian-society", on: "1934-01-19", kind: "Profession",
  text: "The Australian Society of Anaesthetists is founded, in part through the lobbying of [[person-kaye|Geoffrey Kaye]].",
  sources: ["asa", "kayeFellow"]
},
{
  id: "1934-braun-dies", on: "1934-04-26", kind: "Death",
  text: "[[person-braun|Heinrich Braun]], the first to use [[drug-procaine|procaine]] in patients, dies in Überlingen on Lake Constance.",
  sources: ["hofmannDiss", "zmBraun", "asa"]
},
{
  id: "1935-walker-london", on: "1935-02-08", kind: "Drug",
  text: "[[person-walker|Mary Walker]] shows her second patient with myasthenia gravis, a disease of weak muscles, to the Royal Society of Medicine.",
  sources: ["viets"]
},
{
  id: "1936-aoyagi-born", on: "1936-02-14", kind: "Birth",
  text: "[[person-aoyagi|Takuo Aoyagi]], who will invent [[kit-oximeter|pulse oximetry]], is born.",
  sources: ["aoyagi"]
},
{
  id: "1940-long-stamp", on: "1940-04-08", kind: "Culture",
  text: "The United States issues [[culture-stamps|a stamp]] of [[person-long|Crawford Long]] in Jefferson, Georgia.",
  sources: ["baus"]
},
{
  id: "1940-gordh-returns", on: "1940-04-08", kind: "Profession",
  text: "[[person-gordh|Torsten Gordh]] lands in Gothenburg with an anesthesia machine and a year and a half of training under [[person-waters|Ralph Waters]], a day before Germany invades Norway and Denmark.",
  sources: ["lakGordh98"]
},
{
  id: "1945-hodgins-dies", on: "1945-03-24", kind: "Death",
  text: "[[person-hodgins|Agatha Hodgins]], a nurse who pioneered anesthesia with [[drug-nitrous|nitrous oxide]], dies.",
  sources: ["echHodgins"]
},
{
  id: "1945-asa-name", on: "1945-05-12", kind: "Profession",
  text: "The American Society of Anesthetists becomes the American Society of Anesthesiologists, and dots on [[culture-asa-seal|its lighthouse seal]] recall its earlier names.",
  sources: ["asa3"]
},
{
  id: "1947-epidural-catheter", on: "1947-01-13", kind: "Kit",
  text: "In Havana a woman of 40 has a giant ovarian cyst removed under continuous epidural anesthesia, given through [[kit-epidural-catheter|a silk catheter]] by [[person-martinez-curbelo|Manuel Martínez Curbelo]].",
  sources: ["vilaCurbelo"]
},
{
  id: "1947-bogota-school", on: "1947-03-05", kind: "Profession",
  text: "[[person-marin|Juan Marín Osorio]] opens Colombia’s first school of anesthesia, at Hospital de San José.",
  sources: ["redMarin"]
},
{
  id: "1951-edrophonium", on: "1951-05-03", kind: "Drug",
  text: "The FDA approves [[drug-edrophonium|edrophonium]], sold as Tensilon.",
  sources: ["fdaTensilon"]
},
{
  id: "1952-chlorpromazine", on: "1952-01-19", kind: "First",
  text: "[[drug-chlorpromazine|Chlorpromazine]], tried at first as an aid to anesthesia, is given in Paris to its first psychiatric patient, a man of 24.",
  sources: ["banFifty", "banSer"]
},
{
  id: "1954-roe-judgment", on: "1954-04-08", kind: "Case",
  text: "Britain’s Court of Appeal finds no negligence in the case of [[case-woolley-roe|Albert Woolley and Cecil Roe]], who were paralyzed at [[place-chesterfield|the hospital in Chesterfield]].",
  sources: ["roeCourt", "asa"]
},
{
  id: "1955-chloroprocaine", on: "1955-03-11", kind: "Drug",
  text: "The FDA approves [[drug-chloroprocaine|chloroprocaine]], a local anesthetic sold as Nesacaine.",
  sources: ["chloroFda", "chloroLab"]
},
{
  id: "1956-halothane-manchester", on: "1956-01-20", kind: "First",
  text: "An ICI report says that [[drug-halothane|halothane]], sold as Fluothane, was used on people for the first time that morning, at Manchester Royal Infirmary.",
  sources: ["rscWilkinson"]
},
{
  id: "1956-turkey-specialty", on: "1956-01-20", kind: "Profession",
  text: "A new regulation makes anesthesiology a separate specialty in Turkey. [[person-sun|Sadi Sun]] soon holds its first diploma.",
  sources: ["akpirSun"]
},
{
  id: "1956-sun-diploma", on: "1956-03-26", kind: "Profession",
  text: "[[person-sun|Sadi Sun]] receives Turkey’s first diploma in anesthesiology, for a thesis on [[drug-trichloroethylene|trichloroethylene]].",
  sources: ["akpirSun"]
},
{
  id: "1959-tuohy-dies", on: "1959-02-12", kind: "Death",
  text: "Edward Tuohy, whose [[kit-tuohy-needle|needle]] made it easier to place an [[kit-epidural-catheter|epidural catheter]] exactly, dies.",
  sources: ["martiniTuohy"]
},
{
  id: "1959-glycopyrrolate-patent", on: "1959-02-26", kind: "Drug",
  text: "The chemist Carl Lunsford’s application for an American patent on [[drug-glycopyrrolate|glycopyrrolate]] and related drugs is filed.",
  sources: ["patGlyco"]
},
{
  id: "1960-mepivacaine", on: "1960-05-17", kind: "Drug",
  text: "The FDA approves an injection of [[drug-mepivacaine|mepivacaine]], a local anesthetic sold as Carbocaine.",
  sources: ["mepiFda", "mepiLab"]
},
{
  id: "1963-santiago-explosion", on: "1963-05-06", kind: "Case",
  text: "[[drug-cyclopropane|Cyclopropane]] explodes at a children’s hospital in Santiago and kills four doctors. [[person-frias|Ernesto Frías]] leads the inquiry.",
  sources: ["alvarezFrias"]
},
{
  id: "1973-propofol-mice", on: "1973-05-23", kind: "Drug",
  text: "A test in mice at the British company ICI shows that [[drug-propofol|propofol]] is an anesthetic.",
  sources: ["glenEssay", "las", "glenBio"]
},
{
  id: "1974-propofol-patent", on: "1974-03-28", kind: "Drug",
  text: "Iain Glen and Roger James file the patent that leads to [[drug-propofol|propofol]].",
  sources: ["glenBio"]
},
{
  id: "1974-oximeter-patent", on: "1974-03-29", kind: "Kit",
  text: "Nihon Kohden files a patent on [[person-aoyagi|Takuo Aoyagi’s]] idea for the [[kit-oximeter|pulse oximeter]], weeks before Minolta files its own.",
  sources: ["aoyagi"]
},
{
  id: "1977-coma-novel", on: "1977-04-26", kind: "Culture",
  text: "Robin Cook’s medical novel [[culture-coma|Coma]] is published.",
  sources: ["coma1"]
},
{
  id: "1984-vecuronium", on: "1984-04-30", kind: "Drug",
  text: "The FDA approves [[drug-vecuronium|vecuronium]], a muscle relaxant sold as Norcuron.",
  sources: ["obNorcuron", "labVec"]
},
{
  id: "1985-lawson-dies", on: "1985-03-31", kind: "Death",
  text: "The baby [[case-jeffrey-lawson|Jeffrey Lawson]] dies five weeks after heart surgery done under a paralyzing drug, without an anesthetic.",
  sources: ["birnie21"]
},
{
  id: "1992-mivacurium", on: "1992-01-22", kind: "Drug",
  text: "The FDA approves [[drug-mivacurium|mivacurium]], a muscle relaxant sold as Mivacron.",
  sources: ["mivaFr", "mivaLab"]
},
{
  id: "1995-loveday", on: "1995-01-12", kind: "Death",
  text: "Joshua Loveday dies on the operating table in Bristol, and [[case-bristol|an outside review of the children’s heart surgery]] follows.",
  sources: ["brisReport"]
},
{
  id: "1995-frostick", on: "1995-01-23", kind: "Case",
  text: "[[case-frostick|Margaret Frostick]], aged 78, is admitted to Porter Memorial Hospital for surgery on an artery, in which her oxygen mask catches fire.",
  sources: ["goldIshak"]
},
{
  id: "2000-denholm-inquiry", on: "2000-02-23", kind: "Case",
  text: "A sheriff in Edinburgh rules on the death of a boy of ten who had gone to [[case-dental-deaths|a dental clinic]] to have a tooth out under a general anesthetic.",
  sources: ["denholmFai"]
},
{
  id: "2000-articaine", on: "2000-04-03", kind: "Drug",
  text: "The FDA approves [[drug-articaine|articaine]], a local anesthetic for dentistry sold as Septocaine.",
  sources: ["artiFda", "artiLab"]
},
{
  id: "2004-cabrera", on: "2004-05-11", kind: "Death",
  text: "Mayra Cabrera dies in Swindon, England, after [[case-epidural-iv|an epidural drug goes into a vein]].",
  sources: ["chopsy10", "niSwindon"]
},
{
  id: "2005-bromiley-dies", on: "2005-04-11", kind: "Death",
  text: "[[case-bromiley|Elaine Bromiley]] dies, 13 days after an operation in which her airway could not be secured.",
  sources: ["harmerFull"]
},
{
  id: "2006-ewing-dies", on: "2006-05-04", kind: "Death",
  text: "[[case-ewing|Gordon Ewing]] dies in an anesthetic room at the Victoria Infirmary in Glasgow.",
  sources: ["ewingFai"]
},
{
  id: "2007-epidural-alert", on: "2007-03-28", kind: "Safety",
  text: "A British safety agency tells hospitals how to make epidural injections safer, after three deaths from [[case-epidural-iv|epidural drugs given into veins]].",
  sources: ["npsa21"]
},
{
  id: "2008-las-vegas-letters", on: "2008-02-27", kind: "Case",
  text: "Health officials begin to warn about 40,000 people who had anesthesia at [[case-las-vegas|a clinic in southern Nevada]] to be tested for hepatitis and HIV.",
  sources: ["mmwrVegas"]
},
{
  id: "2010-long-museum", on: "2010-01-09", kind: "Culture",
  text: "The [[place-crawford-long-museum|Crawford Long Museum]] in Jefferson, Georgia, reopens after eighteen months of renovations.",
  sources: ["long2", "siLong"]
},
{
  id: "2011-pierce-dies", on: "2011-04-03", kind: "Death",
  text: "[[person-pierce|Ellison Pierce]], the founding leader of the Anesthesia Patient Safety Foundation, dies at 82.",
  sources: ["apsfPierce"]
},
{
  id: "2013-vieira-dies", on: "2013-01-10", kind: "Death",
  text: "[[person-vieira|Zairo Vieira]], a leader of anesthesiology in Brazil, dies in Round Lake, Illinois.",
  sources: ["magaVieira"]
},
{
  id: "2014-denborough-dies", on: "2014-02-08", kind: "Death",
  text: "[[person-denborough|Michael Denborough]], who with colleagues first described malignant hyperthermia, dies.",
  sources: ["mhausDen"]
},
{
  id: "2017-carfentanil-china", on: "2017-03-01", kind: "Drug",
  text: "Legal controls on [[drug-carfentanil|carfentanil]] and three other drugs of the [[drug-fentanyl|fentanyl]] class are set to begin in China.",
  sources: ["deaChina"]
},
{
  id: "2018-wildnil", on: "2018-04-09", kind: "Withdrawn",
  text: "The FDA’s approval of Wildnil, a [[drug-carfentanil|carfentanil]] injection for animals, ends at the request of its sponsor, Wildlife Laboratories.",
  sources: ["wildnil"]
},
{
  id: "2020-aoyagi-dies", on: "2020-04-18", kind: "Death",
  text: "[[person-aoyagi|Takuo Aoyagi]], who invented [[kit-oximeter|pulse oximetry]], dies in the first spring of the COVID-19 pandemic.",
  sources: ["aoyagi"]
},
{
  id: "2022-murphey-sentence", on: "2022-05-13", kind: "Case",
  text: "In Tennessee the nurse convicted in the death of [[case-murphey|Charlene Murphey]] is sentenced to three years of probation.",
  sources: ["nprVandy"]
},
{
  id: "1934-walker-letter", on: "1934-06-02", kind: "Drug",
  text: "[[person-walker|Mary Walker]] publishes a letter in The Lancet on treating myasthenia gravis with [[drug-physostigmine|physostigmine]].",
  sources: ["litflWalker"]
},
{
  id: "1842-long-second", on: "1842-06-06", kind: "Drug",
  text: "[[person-long|Crawford Long]] removes a second tumor from the same patient under [[drug-ether|ether]].",
  sources: ["asa"]
},
{
  id: "1909-apgar-born", on: "1909-06-07", kind: "Birth",
  text: "[[person-apgar|Virginia Apgar]] is born in New Jersey.",
  sources: ["apc"]
},
{
  id: "1858-snow-dies", on: "1858-06-16", kind: "Death",
  text: "[[person-snow|John Snow]] dies in London.",
  sources: ["snowg3"]
},
{
  id: "1966-beecher-ethics", on: "1966-06-16", kind: "Idea",
  text: "[[person-beecher|Henry Beecher]] publishes [[doc-beecher-ethics|“Ethics and Clinical Research”]] in the New England Journal of Medicine.",
  sources: ["beecher66"]
},
{
  id: "1878-long-dies", on: "1878-06-16", kind: "Death",
  text: "[[person-long|Crawford Long]] dies shortly after helping to deliver a baby.",
  sources: ["georgiaLong"]
},
{
  id: "1998-bristol-inquiry", on: "1998-06-18", kind: "Case",
  text: "Britain’s health secretary tells Parliament that there will be a public inquiry into [[case-bristol|children’s heart surgery in Bristol]].",
  sources: ["brisReport"]
},
{
  id: "1783-serturner-born", on: "1783-06-19", kind: "Birth",
  text: "[[person-serturner|Friedrich Sertürner]] is born in Neuhaus.",
  sources: ["morphineLetters"]
},
{
  id: "1906-curbelo-born", on: "1906-06-20", kind: "Birth",
  text: "[[person-martinez-curbelo|Manuel Martínez Curbelo]] is born in Nueva Paz, Cuba.",
  sources: ["vilaCurbelo"]
},
{
  id: "1805-jackson-born", on: "1805-06-21", kind: "Birth",
  text: "[[person-jackson|Charles Jackson]] is born in Plymouth, Massachusetts.",
  sources: ["ambJackson"]
},
{
  id: "1929-cyclopropane-paper", on: "1929-06-21", kind: "Drug",
  text: "G. H. W. Lucas and V. E. Henderson report on [[drug-cyclopropane|cyclopropane]] as a new anesthetic to the Canadian Medical Association.",
  sources: ["lucasCyclo"]
},
{
  id: "1868-ether-monument", on: "1868-06-27", kind: "Culture",
  text: "Boston dedicates the [[place-ether-monument|Ether Monument]] in the Public Garden.",
  sources: ["nlmMon"]
},
{
  id: "1989-zion-hours", on: "1989-07-01", kind: "Safety",
  text: "New York State limits trainee doctors to an average of 80 hours a week, five years after [[case-zion|Libby Zion’s]] death.",
  sources: ["nycrr405"]
},
{
  id: "2018-gunan-dies", on: "2018-07-06", kind: "Death",
  text: "The diver Saman Gunan dies while taking oxygen tanks into [[case-tham-luang|the cave in Thailand]].",
  sources: ["kunan"]
},
{
  id: "1871-clover-letter", on: "1871-07-08", kind: "Idea",
  text: "[[person-clover|Joseph Clover]] disputes Joseph Lister’s views on deaths under [[drug-chloroform|chloroform]] in the British Medical Journal.",
  sources: ["mckClover"]
},
{
  id: "1861-longfellow-burned", on: "1861-07-09", kind: "Death",
  text: "[[person-longfellow|Fanny Longfellow]] is badly burned in an accidental fire at home and dies the next morning.",
  sources: ["npsFanny"]
},
{
  id: "2012-propofol-export", on: "2012-07-11", kind: "Drug",
  text: "The British government announces a control on exports of [[drug-propofol|propofol]] after Missouri decides to use it in [[case-execution-drugs|executions]].",
  sources: ["ukPropExp"]
},
{
  id: "1950-levophed", on: "1950-07-13", kind: "Drug",
  text: "The FDA approves [[drug-norepinephrine|norepinephrine]], sold as Levophed.",
  sources: ["fdaLevophed"]
},
{
  id: "2001-bristol-commons", on: "2001-07-18", kind: "Case",
  text: "The House of Commons hears the findings of the [[case-bristol|Bristol inquiry]].",
  sources: ["hcBristol"]
},
{
  id: "1859-schleich-born", on: "1859-07-19", kind: "Birth",
  text: "[[person-schleich|Carl Ludwig Schleich]] is born in Stettin.",
  sources: ["ndbSchleich"]
},
{
  id: "1992-pump-replica", on: "1992-07-20", kind: "Culture",
  text: "A replica of [[place-broad-street-pump|the Broad Street pump]] is unveiled in honor of [[person-snow|John Snow]].",
  sources: ["snowucla"]
},
{
  id: "1875-wells-statue", on: "1875-07-22", kind: "Culture",
  text: "A statue of [[person-wells|Horace Wells]] is unveiled in [[place-wells-hartford|Hartford]].",
  sources: ["hstage"]
},
{
  id: "2013-thiopental-ruling", on: "2013-07-23", kind: "Drug",
  text: "A federal appeals court rules that the FDA broke the law by letting in unapproved [[drug-thiopental|thiopental]] for [[case-execution-drugs|executions]].",
  sources: ["cookFda"]
},
{
  id: "1974-mahfouz-dies", on: "1974-07-25", kind: "Death",
  text: "[[person-mahfouz|Naguib Mahfouz]] dies at 92.",
  sources: ["rcpMahfouz"]
},
{
  id: "1980-lorazepam-injection", on: "1980-07-25", kind: "Drug",
  text: "The FDA approves an injection of [[drug-lorazepam|lorazepam]] for use before anesthesia.",
  sources: ["fdaLoraz"]
},
{
  id: "1953-ibsen-icu", on: "1953-08-01", kind: "First",
  text: "[[person-ibsen|Bjørn Ibsen]] moves to Copenhagen’s Municipal Hospital, where he opens an intensive care unit for patients of every kind.",
  sources: ["ibsen24"]
},
{
  id: "2007-ibsen-dies", on: "2007-08-07", kind: "Death",
  text: "[[person-ibsen|Bjørn Ibsen]] dies on a morning walk in his garden.",
  sources: ["ibsen24"]
},
{
  id: "1949-sun-intubation", on: "1949-08-03", kind: "First",
  text: "[[person-sun|Sadi Sun]] places a breathing tube for an operation in the chest at Istanbul University, the first [[term-intubation|intubation]] in the account of his department.",
  sources: ["akpirSun"]
},
{
  id: "1951-dogliotti-bypass", on: "1951-08-07", kind: "First",
  text: "[[person-dogliotti|Achille Dogliotti]] reports a human operation in which the blood circulated entirely [[tech-hypothermia|outside the body]].",
  sources: ["litflDog"]
},
{
  id: "2020-oliceridine", on: "2020-08-07", kind: "Drug",
  text: "The FDA approves [[drug-oliceridine|oliceridine]], sold as Olinvyk.",
  sources: ["oliFda"]
},
{
  id: "1819-morton-born", on: "1819-08-09", kind: "Birth",
  text: "[[person-morton|William Morton]] is born in Charlton, Massachusetts.",
  sources: ["siMorton"]
},
{
  id: "1898-colton-dies", on: "1898-08-09", kind: "Death",
  text: "[[person-colton|Gardner Quincy Colton]] dies in Rotterdam on his way home to the United States.",
  sources: ["coltonObit"]
},
{
  id: "1961-glycopyrrolate", on: "1961-08-11", kind: "Drug",
  text: "The FDA approves [[drug-glycopyrrolate|glycopyrrolate]] tablets, sold as Robinul.",
  sources: ["fdaRobinul"]
},
{
  id: "1994-bonica-dies", on: "1994-08-15", kind: "Death",
  text: "[[person-bonica|John Bonica]] dies at 77 after a stroke.",
  sources: ["uwBonica"]
},
{
  id: "1983-bupivacaine-letter", on: "1983-08-23", kind: "Safety",
  text: "The FDA writes to every doctor in the United States to advise against the strongest [[drug-bupivacaine|bupivacaine]] for epidurals in [[case-albright|childbirth]].",
  sources: ["csaBupi"]
},
{
  id: "1898-bier-hildebrandt", on: "1898-08-24", kind: "First",
  text: "[[person-bier|August Bier]] and August Hildebrandt try [[tech-spinal|spinal anesthesia]] with [[drug-cocaine|cocaine]] on each other in [[place-kiel|Kiel]].",
  sources: ["kiel1", "oehmeBier"]
},
{
  id: "1966-diazepam-injection", on: "1966-08-24", kind: "Drug",
  text: "The FDA approves an injection of [[drug-diazepam|diazepam]], sold as Valium.",
  sources: ["fdaValium"]
},
{
  id: "2017-eger-dies", on: "2017-08-26", kind: "Death",
  text: "[[person-eger|Edmond Eger]] dies at 86.",
  sources: ["lEger", "ucsfEger"]
},
{
  id: "1880-jackson-dies", on: "1880-08-28", kind: "Death",
  text: "[[person-jackson|Charles Jackson]] dies after seven years in retirement.",
  sources: ["ambJackson"]
},
{
  id: "1915-ibsen-born", on: "1915-08-30", kind: "Birth",
  text: "[[person-ibsen|Bjørn Ibsen]] is born in Denmark.",
  sources: ["ibsen24"]
},
{
  id: "1958-acupuncture", on: "1958-08-30", kind: "First",
  text: "Doctors at Shanghai First People’s Hospital take out tonsils with [[tech-acupuncture|acupuncture]] as the only anesthetic.",
  sources: ["acuMed"]
},
{
  id: "1976-etidocaine", on: "1976-08-30", kind: "Drug",
  text: "The FDA approves [[drug-etidocaine|etidocaine]], a local anesthetic sold as Duranest.",
  sources: ["etidoFda", "etidoMotor"]
},
{
  id: "1930-eger-born", on: "1930-09-03", kind: "Birth",
  text: "[[person-eger|Edmond Eger]] is born in Chicago.",
  sources: ["ucsfEger"]
},
{
  id: "1966-halothane-study", on: "1966-09-05", kind: "Safety",
  text: "The Journal of the American Medical Association prints the summary of the [[case-halothane-study|National Halothane Study]].",
  sources: ["halo66"]
},
{
  id: "1982-etomidate", on: "1982-09-07", kind: "Drug",
  text: "The FDA approves [[drug-etomidate|etomidate]], sold as Amidate.",
  sources: ["obAmidate"]
},
{
  id: "1854-pump-handle", on: "1854-09-08", kind: "Idea",
  text: "The handle of [[place-broad-street-pump|the Broad Street pump]] in London is removed during a cholera epidemic that [[person-snow|John Snow]] traced to its water.",
  sources: ["snowucla"]
},
{
  id: "1884-koller-glaucoma", on: "1884-09-11", kind: "First",
  text: "[[person-koller|Carl Koller]] uses [[drug-cocaine|cocaine]] in an operation for glaucoma.",
  sources: ["greshamLocal"]
},
{
  id: "1950-cuban-society", on: "1950-09-12", kind: "Profession",
  text: "Cuba’s national society of anesthesia is founded, and [[person-martinez-curbelo|Manuel Martínez Curbelo]] later leads it.",
  sources: ["vilaCurbelo"]
},
{
  id: "1992-propofol-children", on: "1992-09-12", kind: "Safety",
  text: "The British Medical Journal reports the deaths of five children after infusions of [[drug-propofol|propofol]], a danger later named [[case-propofol-infusion|propofol infusion syndrome]].",
  sources: ["parke92", "bray98"]
},
{
  id: "1949-colombian-society", on: "1949-09-23", kind: "Profession",
  text: "[[person-marin|Juan Marín Osorio]] founds the Colombian Society of Anesthesia at Hospital San José.",
  sources: ["redMarin"]
},
{
  id: "2017-clorotekal", on: "2017-09-26", kind: "Drug",
  text: "The FDA approves a [[tech-spinal|spinal]] form of [[drug-chloroprocaine|chloroprocaine]], sold as Clorotekal.",
  sources: ["cloroFda"]
},
{
  id: "1916-nabi-born", on: "1916-09-29", kind: "Birth",
  text: "[[person-nabi|Rustam Ali Nabi]] is born in Rahon, in what is now the Indian part of Punjab.",
  sources: ["manzarNabi"]
},
{
  id: "1846-morton-tooth", on: "1846-09-30", kind: "First",
  text: "[[person-morton|William Morton]] pulls a tooth painlessly with [[drug-ether|ether]] in Boston.",
  sources: ["siMorton"]
},
{
  id: "1817-longfellow-born", on: "1817-10-06", kind: "Birth",
  text: "[[person-longfellow|Fanny Longfellow]] is born Frances Appleton in Boston.",
  sources: ["npsFanny"]
},
{
  id: "2004-awareness-alert", on: "2004-10-06", kind: "Safety",
  text: "The Joint Commission issues an alert on [[idea-awareness|awareness]] under anesthesia.",
  sources: ["ictAware"]
},
{
  id: "1913-laerdal-born", on: "1913-10-11", kind: "Birth",
  text: "[[person-laerdal|Asmund Laerdal]] is born.",
  sources: ["safarLaerdal"]
},
{
  id: "1984-morton-stamp", on: "1984-10-12", kind: "Culture",
  text: "Transkei, in South Africa, issues [[culture-stamps|a stamp]] of [[person-morton|William Morton]].",
  sources: ["baus2"]
},
{
  id: "1946-chile-society", on: "1946-10-16", kind: "Profession",
  text: "Chile’s society of anesthesiology is founded, with [[person-frias|Ernesto Frías]] as its first president.",
  sources: ["alvarezFrias"]
},
{
  id: "1889-brunton-hyderabad", on: "1889-10-22", kind: "Safety",
  text: "Lauder Brunton arrives in Hyderabad, and a second commission on [[drug-chloroform|chloroform]] is formed under Edward Lawrie, head of the medical school where [[person-rupa-bai|Rupa Bai]] studied.",
  sources: ["dentHyd", "ijaRupa"]
},
{
  id: "1946-huber-patent", on: "1946-10-22", kind: "Kit",
  text: "The dentist Ralph Huber gets an American patent on the curved needle tip that [[person-tuohy|Edward Tuohy]] used in [[kit-tuohy-needle|his needle]].",
  sources: ["martiniTuohy", "huberBio"]
},
{
  id: "1933-phenylephrine-patent", on: "1933-10-24", kind: "Drug",
  text: "Helmut Legerlotz of Berlin gets an American patent that covers [[drug-phenylephrine|phenylephrine]].",
  sources: ["patPhenyl"]
},
{
  id: "1986-kaye-dies", on: "1986-10-28", kind: "Death",
  text: "[[person-kaye|Geoffrey Kaye]] dies at 83.",
  sources: ["kayeFellow"]
},
{
  id: "1815-long-born", on: "1815-11-01", kind: "Birth",
  text: "[[person-long|Crawford Long]] is born in Danielsville, Georgia.",
  sources: ["georgiaLong"]
},
{
  id: "1931-leake-letter", on: "1931-11-14", kind: "Drug",
  text: "Chauncey Leake writes to [[person-waters|Ralph Waters]] about [[drug-divinyl-ether|divinyl ether]].",
  sources: ["mazurek"]
},
{
  id: "1860-schimmelbusch-born", on: "1860-11-16", kind: "Birth",
  text: "Curt Schimmelbusch, who will design [[kit-wire-mask|a mask]] for [[drug-ether|ether]] and [[drug-chloroform|chloroform]], is born in West Prussia.",
  sources: ["schimLife"]
},
{
  id: "1965-prilocaine", on: "1965-11-18", kind: "Drug",
  text: "The FDA approves [[drug-prilocaine|prilocaine]], sold as Citanest.",
  sources: ["priloFda"]
},
{
  id: "1948-lidocaine", on: "1948-11-19", kind: "Drug",
  text: "The FDA approves [[drug-lidocaine|lidocaine]], sold as Xylocaine.",
  sources: ["fdaXylo"]
},
{
  id: "1981-laerdal-dies", on: "1981-11-19", kind: "Death",
  text: "[[person-laerdal|Asmund Laerdal]] dies.",
  sources: ["safarLaerdal"]
},
{
  id: "1846-holmes-letter", on: "1846-11-21", kind: "Idea",
  text: "Oliver Wendell Holmes suggests the word [[culture-word-anesthesia|anesthesia]] in [[doc-holmes-letter|a letter]] to [[person-morton|William Morton]].",
  sources: ["mor2"]
},
{
  id: "1928-kittens", on: "1928-11-22", kind: "Drug",
  text: "In Toronto the chemist G. H. W. Lucas gives two kittens [[drug-cyclopropane|cyclopropane]], which he expects to be poisonous.",
  sources: ["gavrusCyclo"]
},
{
  id: "1932-tetracaine-patent", on: "1932-11-29", kind: "Drug",
  text: "Otto Eisleb gets the American patent on [[drug-tetracaine|tetracaine]].",
  sources: ["tetraPat"]
},
{
  id: "1999-halothane-dental", on: "1999-11-29", kind: "Safety",
  text: "A British committee advises that [[drug-halothane|halothane]] for children’s dental anesthesia be kept to [[case-dental-deaths|hospitals]].",
  sources: ["denholmFai"]
},
{
  id: "1967-heart-transplant", on: "1967-12-03", kind: "First",
  text: "Christiaan Barnard’s team performs the first successful human heart transplant at [[place-groote-schuur|Groote Schuur Hospital]] in Cape Town.",
  sources: ["ct6"]
},
{
  id: "2001-droperidol-warning", on: "2001-12-04", kind: "Safety",
  text: "The FDA puts a boxed warning on [[drug-droperidol|droperidol]] over a dangerous heart rhythm.",
  sources: ["edDrop"]
},
{
  id: "2004-ruben-dies", on: "2004-12-04", kind: "Death",
  text: "[[person-ruben|Henning Ruben]], who invented the [[kit-self-inflating-bag|self-inflating bag]], dies.",
  sources: ["zorabRuben"]
},
{
  id: "1844-wells-exhibition", on: "1844-12-10", kind: "Idea",
  text: "[[person-wells|Horace Wells]] goes with his wife to a show of laughing gas by [[person-colton|Gardner Colton]] in Hartford.",
  sources: ["lhWells"]
},
{
  id: "2017-carfentanil-who", on: "2017-12-13", kind: "Drug",
  text: "The WHO announces its advice to put [[drug-carfentanil|carfentanil]] under the strictest international control.",
  sources: ["whoCarf"]
},
{
  id: "1995-cisatracurium", on: "1995-12-15", kind: "Drug",
  text: "The FDA approves [[drug-cisatracurium|cisatracurium]], sold as Nimbex.",
  sources: ["cisFda"]
},
{
  id: "1999-frostick-appeal", on: "1999-12-15", kind: "Case",
  text: "Indiana’s Court of Appeals overturns the ruling for the surgeon, the anesthesiologist and the hospital in the case of [[case-frostick|Margaret Frostick]] and sends it back.",
  sources: ["goldIshak"]
},
{
  id: "1985-versed", on: "1985-12-20", kind: "Drug",
  text: "The FDA approves [[drug-midazolam|midazolam]], sold as Versed.",
  sources: ["obVersed"]
},
{
  id: "1991-flumazenil", on: "1991-12-20", kind: "Drug",
  text: "The FDA approves [[drug-flumazenil|flumazenil]], sold as Romazicon.",
  sources: ["fdaRomazicon"]
},
{
  id: "2011-eu-barbiturates", on: "2011-12-20", kind: "Drug",
  text: "The European Union puts [[drug-thiopental|thiopental]] on its list of goods that could be used for [[case-execution-drugs|executions]].",
  sources: ["eu1352"]
},
{
  id: "2006-gross-clinic", on: "2006-12-21", kind: "Culture",
  text: "A campaign to keep [[culture-gross-and-agnew-clinics|The Gross Clinic]] in Philadelphia matches the offer for the painting.",
  sources: ["pbsE"]
},
{
  id: "1846-mutter", on: "1846-12-23", kind: "Drug",
  text: "Thomas Dent Mütter removes a tumor from a cheek under [[drug-ether|ether]] in [[place-mutter-museum|Philadelphia]].",
  sources: ["mut1"]
},
{
  id: "1845-long-daughter", on: "1845-12-27", kind: "First",
  text: "[[person-long|Crawford Long]] gives his wife [[drug-ether|ether]] at the birth of their daughter Frances, by the daughter’s account.",
  sources: ["asa"]
},
{
  id: "1956-phencyclidine", on: "1956", kind: "Drug",
  text: "Chemists at Parke Davis make [[drug-phencyclidine|phencyclidine]].",
  sources: ["ket"]
},
{
  id: "2005-esketamine", on: "2005", kind: "Drug",
  text: "Långsjö and colleagues report increased blood flow to the brain under [[drug-esketamine|esketamine]] anesthesia.",
  sources: ["eskFlow"]
},
{
  id: "2004-dexamethasone", on: "2004", kind: "Drug",
  text: "Apfel and colleagues report that [[drug-dexamethasone|dexamethasone]] and [[drug-ondansetron|ondansetron]] each reduce sickness after surgery.",
  sources: ["apfel04"]
},
{
  id: "1986-tranexamic-acid", on: "1986", kind: "Drug",
  text: "The United States approves [[drug-tranexamic-acid|tranexamic acid]].",
  sources: ["rx2"]
},
{
  id: "1953-oxytocin", on: "1953", kind: "Drug",
  text: "Du Vigneaud, Ressler and Trippett publish the amino acid sequence of [[drug-oxytocin|oxytocin]].",
  sources: ["oxSeq"]
},
{
  id: "1986-esmolol", on: "1986", kind: "Drug",
  text: "The United States approves the beta blocker [[drug-esmolol|esmolol]].",
  sources: ["rx4"]
},
{
  id: "1988-nicardipine", on: "1988", kind: "Drug",
  text: "The United States approves [[drug-nicardipine|nicardipine]].",
  sources: ["rx5"]
},
{
  id: "1987-ketorolac", on: "1987", kind: "Drug",
  text: "O’Hara and colleagues compare [[drug-ketorolac|ketorolac]] with [[drug-morphine|morphine]] for pain after surgery.",
  sources: ["ketPost"]
},
{
  id: "1980-buprenorphine", on: "1980", kind: "Drug",
  text: "Bullingham and colleagues compare the clearance of [[drug-buprenorphine|buprenorphine]] in the same patients awake and under anesthesia.",
  sources: ["bupPK"]
},
{
  id: "1941-magnesium-sulfate", on: "1941", kind: "Drug",
  text: "The United States approves [[drug-magnesium-sulfate|magnesium sulfate]].",
  sources: ["rx8"]
},
{
  id: "1948-decamethonium", on: "1948", kind: "Drug",
  text: "Two groups describe the muscle relaxant [[drug-decamethonium|decamethonium]].",
  sources: ["asa", "dorkins"]
},
{
  id: "1903-amylocaine", on: "1903", kind: "Drug",
  text: "Ernest Fourneau patents [[drug-amylocaine|amylocaine]] as Stovaine.",
  sources: ["drakeCoc"]
},
{
  id: "1987-aprotinin", on: "1987-12-05", kind: "Drug",
  text: "A team in London reports in The Lancet that [[drug-aprotinin|aprotinin]] greatly reduces blood loss in repeat heart surgery.",
  sources: ["apRoyston87"]
},
{
  id: "2007-aprotinin", on: "2007-11", kind: "Withdrawn",
  text: "[[drug-aprotinin|Aprotinin]] is taken off the market worldwide after a trial in heart surgery is stopped.",
  sources: ["apMartin11", "apKristeller08"]
},
{
  id: "1975-heparin", on: "1975-07-12", kind: "Drug",
  text: "A trial in 4,121 surgical patients reports in The Lancet that low doses of [[drug-heparin|heparin]] prevent fatal clots in the lungs.",
  sources: ["hpLancet75"]
},
{
  id: "2008-heparin", on: "2008-01", kind: "Drug",
  text: "The US Centers for Disease Control and Prevention begins a nationwide investigation of severe reactions that are traced to contaminated [[drug-heparin|heparin]].",
  sources: ["hpContam08"]
}
];

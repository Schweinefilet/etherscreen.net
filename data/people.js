// People. Same rules as drugs.js: link with [[id|text]], list sources by key, no claim without one.
//   life     dates as a reader should see them
//   born     a year, used only for sorting
//   disagree optional, for when the sources contradict each other
const PEOPLE = [
{
  id: "hanaoka", name: "Hanaoka Seishu", life: "1760 to 1835", born: 1760, died: 1835, country: "Japan",
  base: "JP",
  one: "Hanaoka Seishu removed a breast tumor under general anesthesia on October 13, 1804.",
  body: `
    He was born on October 23, 1760, the son of a doctor.
    From 1782 he studied medicine in Kyoto for three years, and then he went back to his village, Hirayama.
    There he worked on an anesthetic that patients could drink.
    He called it [[drug-tsusensan|Mafutsusan]], and it held six herbs.
    His mother, Otsugi, and his wife, Kae, both offered to try it first.

    The operation of 1804 came 38 years before [[person-long|Crawford Long]] used [[drug-ether|ether]] in Georgia.

    See also [[person-hua-tuo|Hua Tuo]] and [[culture-doctors-wife|The Doctor’s Wife]].
  `,
  sources: ["jsaHistory", "kotler", "rscWilkinson", "izuo1804", "siLong"]
},
{
  id: "long", name: "Crawford Long", life: "1815 to 1878", born: 1815, died: 1878, country: "United States",
  base: "US",
  picture: "long",
  one: "Crawford Long gave ether for surgery in 1842 and published his account in 1849.",
  body: `
    He was born in Danielsville, Georgia, and studied medicine in Lexington, Kentucky, and then in Philadelphia.
    In 1841 he took over a country practice in Jefferson, Georgia.
    He and James Venable had both taken part in “ether frolics,” using [[drug-ether|ether]] for fun.
    On March 30, 1842, he removed a tumor from Venable’s neck while Venable was under ether.

    [[person-morton|William Morton]] gave his public demonstration in Boston four years later.
    Long waited seven years to publish.
    He died on June 16, 1878, shortly after he had helped to deliver a baby.

    See also [[hard-long-enslaved-patients|the enslaved patients of Crawford Long]].
  `,
  sources: ["siLong", "georgiaLong", "changEther"]
},
{
  id: "wells", name: "Horace Wells", life: "1815 to 1848", born: 1815, died: 1848, country: "United States",
  base: "US",
  picture: "wells",
  one: "Horace Wells was a Hartford dentist who had his own tooth pulled under nitrous oxide in 1844.",
  body: `
    The eldest son of a farmer and miller in Vermont, he began to practice in Hartford in 1836.
    [[person-morton|William Morton]] was his partner for a time.
    On December 10, 1844, he went to [[person-colton|Gardner Quincy Colton]]’s public show of [[drug-nitrous|nitrous oxide]].
    The next day Colton gave him the gas, and the dentist John Riggs pulled the tooth.

    Wells then took the gas to Boston, where a student agreed to have a tooth out in front of an audience.
    The audience called him a fraud and a humbug.
    Later he experimented with [[drug-chloroform|chloroform]].
    He died in New York on January 24, 1848.

    See also [[culture-ether-dome-play|the play Ether Dome]].
  `,
  disagree: `
    The Smithsonian’s guide to Morton’s papers ends the partnership in the fall of 1843.
    The Linda Hall Library says the fall of 1844.
  `,
  sources: ["asa", "lhWells", "siMorton"]
},
{
  id: "morton", name: "William T. G. Morton", life: "1819 to 1868 or 1869", born: 1819, died: 1869,
  country: "United States", base: "US",
  picture: "morton",
  one: "William Morton gave ether in public at Massachusetts General Hospital on [[culture-world-anaesthesia-day|October 16, 1846]].",
  body: `
    He was born in Charlton, Massachusetts, on August 9, 1819.
    His partnership with the dentist [[person-wells|Horace Wells]] lost money and ended.
    In March 1844 he began to study medicine with the chemist [[person-jackson|Charles Jackson]].
    The surgeon John Collins Warren invited him to show his discovery at the hospital.

    A patent for him and Jackson followed on November 12, 1846, and its text names sulphuric [[drug-ether|ether]].
    His advertisement of December 9, 1846, is the earliest known use of the name [[term-letheon|Letheon]].
    Two bills in Congress would have paid $200,000 for the discovery, and neither passed.

    See also [[place-morton-grave|his grave]], [[doc-letheon-circular|his circular]] and [[culture-great-moment|the film The Great Moment]].
  `,
  disagree: `
    The Smithsonian’s guide to his papers dates his death to July 15, 1869.
    The Science Museum in London gives 1868.
  `,
  sources: ["changEther", "siMorton", "patent4848", "haridasLetheon", "smgMorton"]
},
{
  id: "simpson", name: "James Young Simpson", life: "1811 to 1870", born: 1811, died: 1870,
  country: "Scotland", base: "GB",
  picture: "simpson",
  one: "James Young Simpson was the Edinburgh obstetrician who introduced chloroform in 1847.",
  body: `
    Born in Bathgate in 1811, he won the chair of midwifery at Edinburgh in 1840 by one vote.
    In January 1847 he began to use [[drug-ether|ether]] in childbirth.
    On November 4 he tried [[drug-chloroform|chloroform]] on himself, and that month he gave it to a patient.
    The first death under it, that of [[case-greener|Hannah Greener]], came within three months.

    Simpson answered religious objections to painless birth with his own reading of the Hebrew Bible.
    He was made a baronet in 1866.

    See also [[place-simpson-house|his house]] and [[doc-simpson-chloroform|his pamphlet]].
  `,
  sources: ["asa", "embSimpson", "wawersik"]
},
{
  id: "snow", name: "John Snow", life: "1813 to 1858", born: 1813, died: 1858, country: "England", base: "GB",
  picture: "snow",
  one: "John Snow gave anesthetics in London and showed that cholera spreads through water.",
  body: `
    He was the son of a laborer in York.
    He was apprenticed to a surgeon and apothecary in Newcastle.
    In December 1846 he saw [[drug-ether|ether]] used in London, days after it first came to [[country-united-kingdom|England]].
    He made an inhaler of his own in August 1847.
    [[doc-snow-ether|His book]] on ether came out in 1847.
    He described five stages of anesthesia.

    He gave [[drug-chloroform|chloroform]] to [[myth-queen-victoria-church|Queen Victoria]] at the birth of Prince Leopold in 1853, and gave her an anesthetic again when Princess Beatrice was born in 1857.
    In 1854 cholera killed about 600 people in Soho.
    Snow mapped the cases and found that nearly all the deaths were close to one water pump.
    He persuaded the local authorities to take the handle off the pump.
    He died of a stroke in June 1858, at 45.
    He also gave [[drug-ethyl-chloride|ethyl chloride]] in 1851.

    See also [[place-snow-grave|his grave]] and [[doc-snow-chloroform|his last book]].
  `,
  sources: ["hektSnow", "asa", "ec1903"]
},
{
  id: "magaw", name: "Alice Magaw", life: "1860 to 1928", born: 1860, died: 1928, country: "United States",
  base: "US",
  one: "Alice Magaw was a nurse who gave the anesthetics for the Mayo brothers.",
  body: `
    She trained as a nurse at the Chicago Women’s Hospital and graduated in 1889.
    From 1893 to 1900 she was the only anesthetist for Charles and William Mayo in Rochester, Minnesota.
    She gave [[drug-ether|ether]] by the open drop method.
    She described it in five papers between 1899 and 1906.

    The Mayo Clinic credits her with 14,000 anesthetics and no death from any of them.
    Charles Mayo called her the Mother of Anesthesia.
    In 1899 [[person-herb|Isabella Herb]] joined the clinic as its first physician anesthetist.
    In 1908 Magaw married George Kessel, a surgeon in Cresco, Iowa.

    See also [[hard-women-pushed-out|the women who were pushed out]].
  `,
  sources: ["mayoMagaw", "strickland"]
},
{
  id: "koller", name: "Carl Koller", life: "1857 to 1944", born: 1857, died: 1944,
  country: "Austria, then United States", base: "AT",
  one: "Carl Koller showed in 1884 that cocaine numbs the eye.",
  body: `
    Koller met Sigmund Freud as a medical student in Vienna, and the two tested [[drug-cocaine|cocaine]] on themselves.
    In 1884, as a young doctor at the general hospital in Vienna, Koller put it in a frog’s eye and then in his own, and found that the surface lost all feeling.
    He could not get to the congress in Heidelberg that September, so Josef Brettauer presented the work for him.

    In January 1885 an antisemitic remark at the hospital led to a duel with a colleague.
    Koller moved to the United States in 1888 and later led eye care at Mount Sinai Hospital in New York.
    Ten years after that move [[person-bier|August Bier]] used cocaine for the first spinal anesthetic.

    See also [[doc-koller-cocaine|his report]].
  `,
  sources: ["asa", "aaoKoller", "lKoller", "pbsKoller", "redmanCoc", "lBier"]
},
{
  id: "bier", name: "August Bier", life: "1861 to 1949", born: 1861, died: 1949, country: "Germany",
  base: "DE",
  one: "August Bier gave the first spinal anesthetic with cocaine in [[place-kiel|Kiel]] in 1898.",
  body: `
    He injected [[drug-cocaine|cocaine]] into the back of a man of 34 with tuberculosis, removed the diseased ankle joint, and was told afterward that it had not hurt.
    On August 24, 1898, Bier and his assistant, August Hildebrandt, tried the method on each other.
    The syringe did not fit the needle, so Bier’s own injection failed.
    Hildebrandt’s worked, and he felt no pain when his shin was hit hard with an iron hammer.
    Bier then spent nine days in bed, because pressure in his head and dizziness came back whenever he got up.
    Hildebrandt had a severe headache that night and felt unwell for three or four days more.

    In 1908 he numbed a limb by injecting [[drug-procaine|procaine]] into its veins, and the method still has his name.
  `,
  disagree: `
    In 1905 Hildebrandt wrote that the credit belonged to J. Leonard Corning, a neurologist in New York.
    Bier answered that Corning had undoubtedly done the groundwork, but that it had been forgotten.
  `,
  sources: ["lBier", "bier99", "oehmeBier", "reigstadLocal"]
},
{
  id: "herb", name: "Isabella Herb", life: "1863 or 1864 to 1943", born: 1863, died: 1943,
  country: "United States", base: "US",
  one: "Isabella Herb was the first physician anesthetist at the Mayo Clinic.",
  body: `
    She was born Isabella Coler, probably in Clyman, Wisconsin, and grew up there.
    In November 1899 she joined the Mayo Clinic, where the nurse [[person-magaw|Alice Magaw]] had been giving the anesthetics.
    She later moved to Presbyterian Hospital and Rush Medical College in Chicago, at the invitation of the head of surgery there.
    In 1917 she described a new design for the [[kit-screen|ether screen]].
    She was president of the American Association of Anesthetists in 1922.

    On March 11, 1923, she agreed to be the first to use a new gas, [[drug-ethylene|ethylene]], on patients.
    Ethylene [[case-explosion|explodes]], so the machines, the tables and the staff were all grounded.

    See also [[hard-women-pushed-out|the women who were pushed out]].
  `,
  disagree: `
    Herb published her screen in 1917.
    A medical journal in Indianapolis had already written in 1907 that a number of hospitals used one.
  `,
  sources: ["strickland", "mayoMagaw", "herb17", "monitor07"]
},
{
  id: "waters", name: "Ralph Waters", life: "1883 to 1979", born: 1883, died: 1979, country: "United States",
  base: "US",
  one: "Ralph Waters set up a separate department of anesthesiology at the University of Wisconsin in 1927.",
  body: `
    His [[job-training|training]] program in Madison took three years.
    [[person-apgar|Virginia Apgar]] was one of his trainees.
    [[person-gordh|Torsten Gordh]] was another, and later led trials of [[drug-lidocaine|lidocaine]] in medical students and patients.
    At least 27 of the department’s former trainees became heads of departments themselves.

    Waters first gave [[drug-cyclopropane|cyclopropane]] to a patient in August 1930.
    On March 8, 1934, he used [[drug-thiopental|thiopental]] to start an anesthetic.
    In 1947 he tried to bring back [[drug-chloroform|chloroform]] and failed.
    After a letter from Chauncey Leake in November 1931 he tried [[drug-divinyl-ether|divinyl ether]] on a few dogs, and the heart of one stopped.
  `,
  sources: ["mcgoldrick", "reigstadLocal", "lakar", "gavrusCyclo", "asa", "wawersik", "mazurek"]
},
{
  id: "guedel", name: "Arthur Guedel", life: "1883 to 1956", born: 1883, died: 1956, country: "United States",
  base: "US",
  one: "Arthur Guedel charted the signs of ether depth and designed an airway that carries his name.",
  body: `
    Guedel was born in Cambridge City, Indiana, and left school at 13 to help support his family.
    In the First World War he was an Army doctor in France, in charge of anesthesia at six hospitals.
    He went round them each week by motorcycle.
    In 1920 he published his signs, which tell how deep a patient is under [[drug-ether|ether]], in part from the eyes.

    With [[person-waters|Ralph Waters]] he developed the [[kit-cuff|cuffed tube]].
    He introduced the rubber airway in 1933.
  `,
  sources: ["lGuedel", "ucsfGuedel", "lWaters"]
},
{
  id: "magill", name: "Ivan Magill", life: "1888 to 1986", born: 1888, died: 1986,
  country: "Northern Ireland, then England", base: "GB",
  one: "Ivan Magill developed breathing tubes for facial surgery after the First World War.",
  body: `
    He was born in Larne, in County Antrim, and graduated in Belfast in 1913.
    In 1919 he joined a hospital for facial and jaw injuries at Sidcup, in Kent.
    The drugs they had were [[drug-chloroform|chloroform]], [[drug-ether|ether]], [[drug-ethyl-chloride|ethyl chloride]] and nitrous oxide.
    The surgeon Harold Gillies asked him to find a way to get the anesthetic out of the patient again, so that Gillies was not anesthetized too.
    Magill chose rubber tubes, because rubber did not injure the throat.

    He published a description of forceps for guiding the tubes in 1920 and a laryngoscope in 1926.
    His breathing circuit was on every British anesthetic machine for more than 50 years.
    For [[place-brompton-hospital|chest surgery]] he came to prefer a mix with [[drug-cyclopropane|cyclopropane]] in it, unless the surgeon needed electric cautery, and he called cyclopropane a godsend.
    He was knighted in 1960.
    He gave his last anesthetic at 84.

    See also [[place-sidcup|the hospital at Sidcup]].
  `,
  sources: ["mclachlan"]
},
{
  id: "griffith", name: "Harold Griffith and Enid Johnson",
  life: "Griffith 1894 to 1985, Johnson died 2001 at 91", born: 1894, died: 1985, country: "Canada",
  base: "CA",
  one: "Harold Griffith and Enid Johnson used curare during an operation in Montreal in 1942.",
  body: `
    Griffith was born in Montreal and led anesthesia at the Homeopathic Hospital there from 1923.
    In 1933 he saw [[person-waters|Ralph Waters]] demonstrate [[drug-cyclopropane|cyclopropane]], and he brought it into use in [[country-canada|Canada]].
    Johnson was his resident.
    On January 23, 1942, a young man had his appendix removed with [[drug-curare|curare]] to relax his muscles.
    Griffith was the first president of the Canadian society of anesthetists.

    Johnson went to work in Sydney, on Cape Breton Island.
    She was not allowed to use curare there, because it was thought too dangerous.
  `,
  disagree: `
    McGill University says that Johnson gave the curare.
    The Canadian Anesthesiologists’ Society says that Griffith did.
  `,
  sources: ["casGriffith", "gavrusCyclo", "asa", "mcgJohnson"]
},
{
  id: "macintosh", name: "Robert Macintosh", life: "1897 to 1989", born: 1897, died: 1989,
  country: "New Zealand, then England", base: "GB",
  one: "Robert Macintosh became professor of anesthetics at [[place-nuffield-oxford|Oxford]] in 1937.",
  body: `
    He was born in Timaru, New Zealand, and came to Britain in the First World War.
    He was a pilot, and he was shot down over France in 1917.
    He tried several times to escape.
    Lord Nuffield insisted on the Oxford chair, and the university did not want it.
    In the Second World War he advised the air force and the navy, and he helped to test life jackets.

    [[person-magill|Ivan Magill]] had published a laryngoscope for anesthetists in 1926.
    Macintosh gave his a [[kit-blade|curved blade]].
    His book on spinal anesthesia warned of the danger behind [[case-woolley-roe|the Woolley and Roe case]].
    He was knighted in 1955.
  `,
  sources: ["aaMac", "lMac", "mclachlan", "roeCourt"]
},
{
  id: "apgar", name: "Virginia Apgar", life: "1909 to 1974", born: 1909, died: 1974, country: "United States",
  base: "US",
  teachers: ["waters"],
  one: "Virginia Apgar was the anesthesiologist who devised the newborn score that carries her name.",
  body: `
    She wanted to be a surgeon, but the chair of surgery at Columbia, Alan Whipple, discouraged her.
    She trained in anesthesia at the University of Wisconsin, under [[person-waters|Ralph Waters]], and at Bellevue Hospital.
    Waters had been giving [[drug-cyclopropane|cyclopropane]] to patients since 1930.
    In 1938 she returned to Columbia to run its new division of anesthesia.
    In 1949 she became the first woman to be a full professor at its medical school.

    She [[doc-apgar-proposal|presented her score]] for newborns in 1952.
    It gives zero, one or two points each for heart rate, breathing, muscle tone, reflexes and color.
    From 1959 she directed research on birth defects at the March of Dimes.
    She died in August 1974.
  `,
  sources: ["apc", "apg", "mcgoldrick", "gavrusCyclo"]
},
{
  id: "smith", name: "Scott Smith", life: "Dates not found", country: "United States", base: "US",
  order: 1911,
  one: "Scott Smith was paralyzed with curare while awake in 1946 to find out whether it also dulls the mind.",
  body: `
    Four years earlier doctors in Montreal had used [[drug-curare|curare]] in surgery.
    The question was whether the drug also acted on the brain.
    On January 10, 1946, colleagues gave Smith curare until he lost all voluntary movement, and put a tube in his windpipe.
    He stayed fully conscious.
    When they lifted his eyelids he saw double, because his eyes could not move.
    He could feel pain.
    They recorded his brain waves to confirm that he was awake.
    The paralysis was then reversed with [[drug-neostigmine|neostigmine]].

    The paper appeared in January 1947, in the journal Anesthesiology.
    After it was published, doctors recognized that drugs that paralyze do not put a patient to sleep.
    Decades later Smith still remembered the panic.
  `,
  sources: ["cur", "asa", "smith"]
},
{
  id: "ibsen", name: "Bjørn Ibsen", life: "1915 to 2007", born: 1915, died: 2007, country: "Denmark",
  base: "DK",
  one: "Bjørn Ibsen treated polio patients in [[country-denmark|Copenhagen]] in 1952 with a tube in the windpipe and air pushed in by hand.",
  body: `
    He trained in anesthesiology at the Massachusetts General Hospital in Boston in 1949.
    There he learned to breathe for patients with a bag squeezed by hand.
    In 1952 polio filled the [[place-blegdam-hospital|Blegdam Hospital]], and its chief physician sent for him.
    About 80% of the patients who could not breathe or swallow well were dying.
    Ibsen argued that carbon dioxide was building up in them.

    Ibsen treated [[case-ebert|Vivi Ebert]], aged 12.
    He used a [[kit-cuff|cuffed tube]] and a bag, and she lived.
    About 1,500 students then squeezed bags for the other patients.
    In December 1953 he opened the first intensive care unit, at another hospital in Copenhagen.
  `,
  sources: ["ibs", "ibsen24", "berthelsen03"]
},
{
  id: "janssen", name: "Paul Janssen", life: "1926 to 2003", born: 1926, died: 2003, country: "Belgium",
  base: "BE",
  one: "Paul Janssen founded the company that made fentanyl and etomidate.",
  body: `
    He qualified as a doctor at Ghent in 1951.
    His father, also a doctor, imported and sold medicines.
    In 1960 Paul Janssen made [[drug-fentanyl|fentanyl]].
    He expected a stronger and more selective drug to be safer than [[drug-morphine|morphine]].
    His company’s other drugs for anesthesia include [[drug-droperidol|droperidol]] and [[drug-etomidate|etomidate]].

    The American anesthesiologist Robert Dripps opposed approval of fentanyl, because it was strong and could be abused.
    In 1968 the FDA approved it only in a mixture with droperidol, called Innovar.
    Janssen’s company developed more than 80 drugs.
  `,
  sources: ["hektJanssen", "etom", "comer"]
},
{
  id: "harrison", name: "Gaisford Harrison", life: "1926 to 2003", born: 1926, died: 2003,
  country: "South Africa", base: "ZA",
  one: "Gaisford Harrison found that dantrolene treats malignant hyperthermia in pigs.",
  body: `
    He finished his training in Britain in 1955 and spent his career at the University of Cape Town.
    Some of his Landrace pigs developed [[slang|malignant hyperthermia]] under anesthesia.
    They gave researchers the first animal in which to study the condition.
    He then tried [[drug-dantrolene|dantrolene]].
    His university says that in the pigs it cut deaths from 70% or 80% of attacks to almost none.

    He also studied [[mortality|deaths under anesthesia]] over 30 years and recorded how much safer it became.
    He led the department from 1981 until he retired in 1987.

    See also [[person-denborough|Michael Denborough]] and [[case-melbourne|the student in Melbourne]], whose case was the first to be described.
  `,
  sources: ["uctHarrison", "lDen", "mhausDen"]
},
{
  id: "pierce", name: "Ellison “Jeep” Pierce", life: "Died 2011, aged 82", born: 1928, died: 2011,
  country: "United States", base: "US",
  one: "Ellison Pierce founded the Anesthesia Patient Safety Foundation and was its first president.",
  body: `
    He said that he became interested in patient safety in 1962.
    The 18-year-old daughter of a friend died under anesthesia for dental surgery, because the breathing tube had gone into her gullet and nobody saw it in time.
    In the 1970s he led anesthesia at the New England Deaconess Hospital.
    It was one of four departments in Jeffrey Cooper’s first studies of [[doc-cooper-mishaps|critical incidents]] in anesthesia.

    On April 22, 1982, the ABC program 20/20 reported on [[mortality|deaths under anesthesia]].
    The American Society of Anesthesiologists then set up a committee on patient safety.
    The idea for a foundation came to him after a symposium in Boston on preventable deaths.
    Malpractice insurers later opened their files to a study of closed claims.
    He died on April 3, 2011.
  `,
  sources: ["apsfPierce"]
},
{
  id: "eger", name: "Edmond Eger II", life: "1930 to 2017", born: 1930, died: 2017, country: "United States",
  base: "US",
  one: "Edmond Eger gave anesthesia a standard way to compare the strength of inhaled drugs.",
  body: `
    He was born in Chicago on September 3, 1930, and joined the University of California, San Francisco, in 1960.
    In 1963 he and Merkel published a way to compare the strength of [[drug-halothane|halothane]] and halopropane.
    In 1965 he and two colleagues proposed one measure for all of them, [[slang|MAC]], the minimum alveolar concentration.
    It is the concentration of gas in the lungs that stops half of patients from moving when something painful is done to them.

    He worked on early studies in people of [[drug-isoflurane|isoflurane]], [[drug-sevoflurane|sevoflurane]] and [[drug-desflurane|desflurane]].
    In his last two decades of research he tried to find out how inhaled anesthetics work.
    He died on August 26, 2017.

    See also [[person-severinghaus|John Severinghaus]] and [[doc-eger-mac|the paper that defined MAC]].
  `,
  sources: ["lEger", "ucsfEger", "merkel63", "mac65"]
},
{
  id: "aoyagi", name: "Takuo Aoyagi", life: "1936 to 2020", born: 1936, died: 2020, country: "Japan",
  base: "JP",
  one: "Takuo Aoyagi worked out the principle of the pulse oximeter in [[country-japan|Japan]].",
  body: `
    He worked in research at the Tokyo company Nihon Kohden.
    He wanted to measure how much blood the heart pumps, without a needle in an artery.
    The pulse disturbed his readings, so he found a way to cancel it.
    That led him to a way to read the oxygen in arterial blood from the pulse itself.
    He published it in Japanese in 1974.
    An ear oximeter was built on the idea, and in 1987 his team at Nihon Kohden brought out later models.

    Another company, Nellcor, made the [[kit-oximeter|pulse oximeter]] common after 1983.
    The American standard of 1986 encouraged pulse oximetry and the [[kit-capnograph|capnograph]], and the version of 1989 required the oximeter.
    Aoyagi died on April 18, 2020.
  `,
  sources: ["aoyagi", "apsfStd", "apsfCap"]
},
{
  id: "glen", name: "Iain Glen", life: "Dates not found", born: 1940, country: "Scotland", base: "GB",
  one: "Iain Glen was the vet who developed propofol at ICI.",
  body: `
    He grew up on the island of Arran and qualified as a vet in Glasgow in 1963.
    He taught veterinary anesthesia from 1965 and joined ICI in 1972.
    In 1973 he showed that [[drug-propofol|propofol]] worked in animals.

    The first version was dissolved in a castor oil product, as [[drug-althesin|Althesin]] was.
    In 1979, with doubts about that version, a company meeting voted by five to four to carry on.
    His team turned the drug into an emulsion of [[myth-egg-allergy-propofol|soybean oil]].
    Britain approved it in 1986 and the United States in 1989.
    Glen received a Lasker Award in 2018.
  `,
  sources: ["las", "glenBio", "glenEssay"]
},
{
  id: "brain", name: "Archie Brain", life: "Born 1942", born: 1942, country: "Britain, born in Japan",
  base: "GB",
  one: "Archie Brain invented the laryngeal mask.",
  body: `
    He was born in Kobe, Japan, to parents who were diplomats.
    He worked in the Netherlands and the Seychelles before he returned to Britain in 1980.
    To learn the shape of the throat, he put plaster against specimens from post mortems.
    He finished his first prototype of the [[kit-lma|laryngeal mask]] at his home in London in 1981.
    He kept the first masks in his car for six weeks before he dared to use one.

    The manufacturer Portex was not interested.
    A businessman, whom Brain remembers meeting in about 1983, backed him, and the mask went on sale in Britain in 1988.
    Unlike the [[kit-cuff|cuffed tube]], it does not go into the windpipe.
    Since the 1980s it has been used more than 350 million times around the world.
  `,
  sources: ["brainOral", "lBrain"]
},
{
  id: "hua-tuo", name: "Hua Tuo", life: "140 to 208", born: 140, died: 208, country: "China", base: "CN",
  one: "Hua Tuo gave patients a powder in wine and cut them open once they felt nothing, according to a history of the Later Han dynasty.",
  body: `
    The powder was called mafeisan, and he kept it for illness that needles and medicines could not reach.
    If the trouble was in the bowel, he cut the bowel, washed it, sewed up the belly and rubbed on an ointment.
    The chronicle says that the patients were well within a month.
    He was made to attend the warlord Cao Cao, went home, and kept giving his wife’s illness as a reason to stay away.
    Cao Cao had him jailed and put to death.
    Before he died he offered a book to the jailer, who was afraid to take it, and he burned it.

    No record of what was in the powder has been found.
    In Japan [[person-hanaoka|Hanaoka Seishu]] knew the story when he made [[drug-tsusensan|his own anesthetic]].

    See also [[doc-sleeping-sponge|the sleeping sponge]].
  `,
  disagree: `
    Some Chinese writers doubt that the powder, or even Hua Tuo, existed.
    His dates also differ, and one history puts him at about 111 to 207.
  `,
  sources: ["houhanshu82", "sanguozhi29", "zhaoMafeisan", "jsaHistory", "deHert1846"]
},
{
  id: "ibn-sina", name: "Ibn Sina (Avicenna)", life: "980 to 1037", born: 980, died: 1037, country: "Persia",
  base: "IR",
  picture: "ibn-sina",
  one: "Ibn Sina wrote recipes for dulling pain before surgery into a textbook that Europe used for centuries.",
  body: `
    The book was the Canon of Medicine, and the plants he named include mandrake, henbane and [[drug-morphine|opium]].
    It also describes a tube passed through the mouth and an opening made in the windpipe for patients who were struggling to breathe.
    He warned that opium is dangerous when the bowel is blocked, because it stops the bowel from moving.
    He listed three ways to relieve pain and preferred the first, which was to remove its cause.
    Ibn Sina believed that opium relieved pain by cooling the nerves.

    He also wrote that Arabic physicians held a [[doc-sleeping-sponge|sponge]] soaked in a herbal potion under the nose to make a patient [[tech-general|unconscious]].

    See also [[country-iran|Iran]].
  `,
  disagree: "The sponge has more than one claimant, and a review from Iran gives it to the earlier physician Rhazes.",
  sources: ["azizCanon", "canonAnalgesics", "canonOpium", "deHert1846", "iranAnesth"]
},
{
  id: "serturner", name: "Friedrich Sertürner", life: "1783 to 1841", born: 1783, died: 1841,
  country: "Germany", base: "DE",
  one: "Friedrich Sertürner separated morphine from opium in a pharmacy in Paderborn in 1804, soon after his apprenticeship.",
  body: `
    Opium varied in strength, so the same amount could do too little or could poison.
    The young pharmacist ran 57 experiments and tried what he found on dogs and mice.
    His paper of 1806 was careless about quantities and got little notice.
    In 1817 he published again and described a trial of [[drug-morphine|morphine]] on himself and three friends, and all four had to vomit to save their lives.
    The French chemist Gay-Lussac read that paper and had it translated.

    French chemists later disputed that he was first, and in 1831 the academy in Paris decided for him and gave him a prize.
    His work opened a new class of drugs, the alkaloids, and one of these is [[drug-curare|tubocurarine]].
  `,
  disagree: "The year has been given as anything from 1803 to 1816.",
  sources: ["meyerMorphin", "klockSerturner", "bowmanBlock"]
},
{
  id: "pirogov", name: "Nikolay Pirogov", life: "1810 to 1881", born: 1810, died: 1881, country: "Russia",
  base: "RU",
  picture: "pirogov",
  one: "Nikolay Pirogov gave ether at war, with the Russian army in the Caucasus in the summer of 1847.",
  body: `
    At first the surgeon distrusted [[drug-ether|ether]] and worried about how patients would wake from it.
    He experimented with it in January 1847 and changed his mind.
    On February 14 he did his first two operations with it in a military hospital in Saint Petersburg, using a green bottle and a rubber tube.
    Within a year he had operated on more than 300 patients under ether, some of them [[field-war|on the battlefield]].
    He also gave ether through the rectum, but lost his enthusiasm for it, and the method never spread.

    That December he turned to [[drug-chloroform|chloroform]], which does not burn and needs only a rag and a bottle.
    He was the first to study deaths and harm from anesthesia in a systematic way, according to historians in Leiden.
    In the Crimean War he sorted the wounded into four groups: the hopeless, those who needed surgery at once, those who could wait, and the slightly wounded.
  `,
  sources: ["houghtonWar", "hendriksPirogov20", "hendriksPirogov15", "koutsPirogov"]
},
{
  id: "ore", name: "Pierre-Cyprien Oré", life: "1828 to 1889", born: 1828, died: 1889, country: "France",
  base: "FR",
  one: "Pierre-Cyprien Oré put a patient to sleep [[tech-tiva|through a vein]] in Bordeaux on August 5, 1874, for the removal of a tumor.",
  body: `
    A year earlier the same man, a rope maker of 40, had nearly died after breathing [[drug-chloroform|chloroform]].
    So Oré, who was professor of physiology, injected chloral hydrate, a sedative, into a vein of the leg.
    The patient lay for three quarters of an hour like “a corpse that breathes”.
    Feeling came back at noon, and he then slept until the next morning.

    Two professors in Ghent took up the method, but the Academy of Medicine and the Society of Surgery in Paris did not support it.
    By 1876 it had been used 65 times, and one patient had died.
    A later study says that Oré’s amounts were in the toxic range and that this held the method back.
    [[drug-thiopental|Thiopental]] was first injected to start an anesthetic sixty years later, in 1934.
  `,
  sources: ["ore1874", "gmnOre", "boyland1876", "hofmannDiss", "asa"]
},
{
  id: "braun", name: "Heinrich Braun", life: "1862 to 1934", born: 1862, died: 1934, country: "Germany",
  base: "DE",
  one: "Heinrich Braun found that adding epinephrine to a local anesthetic made it last longer and made it less poisonous.",
  body: `
    He was born in Rawicz, now in Poland, lost his parents early and went to boarding school in Dresden at nine.
    Music nearly became his profession.
    As a surgeon in Leipzig he built a machine that gave ether, chloroform or a mixture of the two, and showed it in Berlin in 1901.
    Then he worked on numbing single nerves, first for operations on the jaw.
    In 1904 he first tested [[drug-procaine|procaine]] in patients as a replacement for [[drug-cocaine|cocaine]], which was very poisonous.

    His textbook on local anesthesia came out in 1905 and reached nine more editions by 1951.
    In 1906 he took over the hospital in Zwickau, and he designed its new buildings himself.
    The hospital was later named after him.
  `,
  sources: ["hofmannDiss", "zmBraun", "asa"],
  disagree: "The Australian Society of Anaesthetists puts his first use of procaine in 1905."
},
{
  id: "kuhn", name: "Franz Kuhn", life: "1866 to 1929", born: 1866, died: 1929, country: "Germany",
  base: "DE",
  one: "Franz Kuhn put bendable metal tubes through the mouth into the windpipe so that he could ventilate patients during operations.",
  body: `
    The son of farmers, he became head surgeon of a new hospital in Kassel in 1899.
    He took up the idea after a study trip in 1897 to New York and other American cities.
    Through the tube he could ventilate a patient under [[tech-general|general anesthesia]], and pressure in the lungs stopped them from collapsing when the chest was open.
    He set out the method in a book in 1911.

    The chest surgeon Ferdinand Sauerbruch was against the tube, and [[tech-nerve-blocks|local and regional anesthesia]] was gaining ground.
    The value of Kuhn’s work was not seen until forty years later.
    Until then Germans knew him for the germ-free surgical thread he had developed with a pharmacist.
  `,
  sources: ["laekhKuhn", "thierKuhn", "hofmannDiss"]
},
{
  id: "rupa-bai", name: "Rupa Bai Furdoonji", life: "Dates not found", country: "India", base: "IN",
  order: 1868,
  one: "Rupa Bai Furdoonji gave anesthetics in the hospitals of Hyderabad from 1889 to 1917.",
  body: `
    The surgeon Edward Lawrie took over the medical school there in 1885, and with his encouragement five women joined the course, Rupa Bai among them.
    His students learned to give [[drug-chloroform|chloroform]].
    In a lecture he told them how she had kept one patient asleep with it for an hour and a half with no help from anyone.
    She appears in a photograph of the second Hyderabad Chloroform Commission, which Lawrie set up to prove that chloroform was safe as long as someone watched the breathing.
    In 1909 she was sent to Edinburgh to learn more about anesthetics, and because no diploma in anesthesia existed she took one in physics and chemistry.
    She retired in about 1920, and an author who tried to trace her after that found nothing.

    One of her historians thinks she may have been the first woman anesthetist in the world.
    [[person-magaw|Alice Magaw]], a nurse in the United States, was the only anesthetist of the Mayo brothers from 1893 to 1900.
  `,
  sources: ["ijaRupa", "aagbiLeading", "dentHyd", "mayoMagaw"]
},
{
  id: "mahfouz", name: "Naguib Mahfouz", life: "1882 to 1974", born: 1882, died: 1974, country: "Egypt",
  base: "EG",
  one: "Naguib Mahfouz introduced spinal anesthesia to [[country-egypt|Egypt]] while he was an anesthetist at Kasr el-Aini Hospital in Cairo.",
  body: `
    He graduated at the top of his year from the medical school there in 1902, and soon came back to replace an anesthetist who had retired, Amin Naseem.
    [[tech-spinal|Spinal anesthesia]] was only a few years old.
    What moved him to change his work was an obstructed labor that ended in death.
    He had been giving the woman her anesthetic, and he turned to [[field-childbirth|childbirth]].

    He persuaded the dean to open a clinic for women, and it did so well that the hospital gave it two wards and released him from anesthesia.
    As a surgeon he went on using [[drug-chloroform|chloroform]], [[drug-ether|ether]] and spinal injections.
    In 1929 he became the first Egyptian professor of obstetrics and gynecology.
    He gave the medical school his collection of specimens, which became a museum with his name.
  `,
  disagree: "The Royal College of Physicians dates his move to Kasr el-Aini to 1903, and a study of his books puts his years as anesthetist there at 1904 to 1906.",
  sources: ["rcpMahfouz", "takrouri", "asa"]
},
{
  id: "pages", name: "Fidel Pagés", life: "1886 to 1923", born: 1886, died: 1923, country: "Spain",
  base: "ES",
  one: "In 1921 Fidel Pagés published the [[doc-pages-metameric|first account]] of epidural anesthesia in people at the level of the chest and lower back.",
  body: `
    Born into a wealthy family in Huesca, he became an army surgeon and served in North Africa.
    In peacetime he was a surgeon at the General Hospital of [[country-spain|Madrid]], and he founded a Spanish journal of surgery.
    One day, while giving a [[tech-spinal|spinal anesthetic]], he had the idea of stopping the needle before it pierced the membrane around the spinal fluid.
    The drug then numbed the nerves outside that membrane, and this is an [[tech-epidural|epidural]].
    A first patient had a hernia repaired without discomfort.

    His paper of 1921 appeared in a Spanish journal and was not widely read.
    He was 37 when he died in a car crash on the way home from a family vacation.
    [[person-dogliotti|Achille Dogliotti]] in Italy later described his own epidural and at first gave him no credit.
  `,
  sources: ["chinnPages"]
},
{
  id: "gutierrez", name: "Alberto Gutiérrez", life: "1892 to 1945", born: 1892, died: 1945,
  country: "Argentina", base: "AR",
  one: "Alberto Gutiérrez saw a hanging drop vanish into his needle in 1933, and made it a sign that an epidural needle was in the right place.",
  body: `
    He was the head of surgery at the Spanish Hospital in Buenos Aires.
    That day he was giving an [[tech-epidural|epidural]] for an operation on varicose veins, with the method of [[person-dogliotti|Achille Dogliotti]], and the needle met strong resistance.
    He took off the syringe and noticed a drop of [[drug-procaine|procaine]] hanging from the end of the needle.
    He left the syringe off and pushed on very slowly, and the drop was sucked in.
    He reported it the same year in two journals in Buenos Aires, and the method spread to other countries.

    He also wrote that the epidural had begun with [[person-pages|Fidel Pagés]], whose work might otherwise have been forgotten.
    In 1939 he founded the first anesthesia journal in the Spanish language.
  `,
  sources: ["venturini", "chinnPages"]
},
{
  id: "dogliotti", name: "Achille Dogliotti", life: "1897 to 1966", born: 1897, died: 1966, country: "Italy",
  base: "IT",
  one: "Achille Dogliotti described how to find the epidural space by feeling the resistance to the syringe disappear.",
  body: `
    In the First World War he volunteered, served as an orderly and then as a medical officer, and won two crosses for bravery.
    He presented his [[tech-epidural|epidural]] in Italian in 1931 and in English in 1933.
    He saw it as standing between the spinal method of Corning and [[person-bier|August Bier]] and the numbing of nerves beside the spine.
    At first he gave no credit to [[person-pages|Fidel Pagés]], who had described an epidural ten years before.
    Whether he knew of that paper is uncertain, and he gave Pagés credit in 1939.

    Later he worked on the heart in Turin.
    On August 7, 1951, while he was removing a tumor from a man’s chest, the man was close to cardiac arrest and the team put the patient on a machine that moved and oxygenated the blood.
    The man recovered.
  `,
  sources: ["chinnPages", "litflDog", "morgoDog"]
},
{
  id: "kaye", name: "Geoffrey Kaye", life: "1903 to 1986", born: 1903, died: 1986, country: "Australia",
  base: "AU",
  one: "Geoffrey Kaye designed anesthesia equipment, edited the first Australian textbook on the subject and started a [[place-kaye-museum|museum]] of the machines.",
  body: `
    Born in Melbourne and mostly schooled in England, he turned to anesthesia as a young doctor at the Alfred Hospital in 1927.
    He traveled to Britain, Germany, Scandinavia and North America to see how others worked.
    He pressed for a national society of anesthetists, which was founded in 1934, and was its secretary for twelve years.

    He enlisted in 1939, became the adviser on anesthesia to the Australian infantry forces and served in the Middle East.
    He was the only specialist anesthetist in a hospital with up to 1,500 patients.
    The preferred anesthetic there was [[drug-ether|ether]], usually from a [[kit-wire-mask|mask]] or from a simple vaporizer he had designed for the army.
    He ran the museum until 1955, and in 1957 he resigned his fellowship of the anesthetists’ faculty.
    The faculty made him an honorary fellow twenty years later.
  `,
  sources: ["kayeFellow", "kayeTrail"]
},
{
  id: "martinez-curbelo", name: "Manuel Martínez Curbelo", life: "1906 to 1962", born: 1906, died: 1962,
  country: "Cuba", base: "CU",
  one: "Manuel Martínez Curbelo left a thin silk tube in a patient’s back in Havana in 1947, so that an epidural could be kept going.",
  body: `
    He qualified as a doctor in Havana in 1929.
    Four years later he described a change to the way the [[tech-nerve-blocks|nerves of the arm]] were numbed, and it made punctured lungs less common.
    The patient of January 13, 1947 was a woman of 40 with a giant ovarian cyst.
    The tube for his continuous [[tech-epidural|epidural]] was a catheter made for the ureter, the duct between kidney and bladder.

    He showed the method at the Mayo Clinic in Minnesota and published it in an American journal in 1949.
    He used it for women in [[field-childbirth|labor]] too, at a maternity hospital in Havana.
    In 1955 the new World Federation of Societies of Anesthesiologists elected him a vice president.
    He died of a brain hemorrhage at 55.
  `,
  sources: ["vilaCurbelo", "curbelo49", "chinnPages"]
},
{
  id: "gordh", name: "Torsten Gordh", life: "1907 to 2010", born: 1907, died: 2010, country: "Sweden",
  base: "SE",
  teachers: ["waters"],
  one: "Torsten Gordh was the first doctor in Sweden to work full time as a hospital anesthetist.",
  body: `
    He wanted to be a surgeon, and as the youngest assistant in Stockholm he spent half a year dripping [[drug-ether|ether]] onto masks.
    In 1938 a visiting London anesthetist talked with him for several hours, and Gordh changed course.
    He crashed his 1928 Packard on the way to the meeting.
    He trained for a year and a half with [[person-waters|Ralph Waters]] in Wisconsin and landed in Gothenburg on April 8, 1940, the day before Germany invaded Norway and Denmark.

    At the new Karolinska Hospital he kept his equipment in a closet.
    He insisted on an open airway during operations and put up mock signs that said snoring was forbidden.
    Many thought his specialty unnecessary, but he could soon show that fewer patients died.
    From 1944 to 1948 he ran the trials in patients of [[drug-lidocaine|lidocaine]].
    He lectured to students in his nineties and died in 2010.
  `,
  sources: ["lakGordh98", "wikiGordh"]
},
{
  id: "marin", name: "Juan Marín Osorio", life: "1907 to 2001", born: 1907, died: 2001, country: "Colombia",
  base: "CO",
  one: "Juan Marín Osorio taught himself anesthesia in [[country-colombia|Bogotá]] and opened the first school for it in Colombia.",
  body: `
    In 1932 he gave his first anesthetic, [[drug-ether|ether]], as a surgeon called out the numbers on the dial of an Ombredanne apparatus.
    The patient lived, by pure chance as Marín told it.
    At a children’s hospital the next year he became an expert with [[drug-chloroform|chloroform]], and he said that in his first year as an anesthetist nobody paid him or even gave him a cup of coffee.
    He believed that listening to the heart prevented deaths, and he made a stethoscope for it from a wax disk and a pig’s bladder.
    A child whose mouth he was clearing bit him, and the infection cost him a fingernail.

    His school opened on March 5, 1947.
    He also drew an emblem of a sun on the horizon above the twin torches of sleep and death, and the world federation of anesthesiologists took it as its own in 1972.
  `,
  sources: ["redMarin"]
},
{
  id: "ruben", name: "Henning Ruben", life: "1914 to 2004", born: 1914, died: 2004, country: "Denmark",
  base: "DK",
  one: "Henning Ruben invented [[kit-self-inflating-bag|the self-inflating bag]], which a rescuer squeezes to push air into the lungs of someone who is not breathing.",
  body: `
    He was a dentist, a tango dancer and a magician before he was a doctor, and he fenced for Denmark.
    He came from an orthodox Jewish family, and during the [[hard-nazi-rule|Nazi occupation]] he escaped to Sweden at night on a fishing boat.
    In 1947 the Swedish illusionists invited him to perform, and on that trip he introduced himself to the anesthetists of two hospitals.
    A year later he had a post at a hospital in Stockholm.

    He tried to copy a valve from an American journal, misread the drawing and ended up with a new one, of which over a million were made.
    In 1954 a strike of truck drivers left Danish hospitals short of oxygen.
    Ruben had four bicycle spokes welded together and put them inside an [[tech-general|anesthesia]] bag, which now sprang open after each squeeze.
    With his valve added it became the [[kit-self-inflating-bag|self-inflating bag]], and it was copied all over the world.
  `,
  sources: ["zorabRuben"]
},
{
  id: "nabi", name: "Rustam Ali Nabi", life: "1916 to 1993", born: 1916, died: 1993, country: "Pakistan",
  base: "PK",
  one: "Rustam Ali Nabi was the first professor of anesthesia in [[country-pakistan|Pakistan]].",
  body: `
    At twelve he left a small town in Punjab for London with his father, and he studied medicine at St. Bartholomew’s Hospital.
    The British army called him up in 1942.
    He volunteered for the [[country-india|India]]n Medical Service, which sent him to Poona to learn anesthesia.
    He gave [[tech-general|anesthetics]] as an [[field-war|army doctor]] in Burma, Malaya and Java until December 1947.
    India had been divided that year, and he was told to go to Lahore in the new country of Pakistan, instead of a hospital in Amritsar.

    The college created the country’s first chair of anesthesia in 1959 and gave it to him.
    He taught [[tech-spinal|spinal anesthesia]] to doctors he trained, and in 1962 he ran the first examination for the diploma in anesthesia of the University of Punjab.
    Many remembered that he would sit up all night, smoking and thinking over a patient’s problem.
  `,
  sources: ["manzarNabi"]
},
{
  id: "sun", name: "Sadi Sun", life: "Dates not found", country: "Turkey", base: "TR",
  order: 1922,
  one: "Sadi Sun was the first doctor in [[country-turkey|Turkey]] to make anesthesia his work.",
  body: `
    In 1948 the medical school of Istanbul University got an anesthesia machine for [[drug-nitrous|nitrous oxide]], oxygen and ether, and Sun, a trainee surgeon, was told to run it.
    On August 3, 1949 he gave the anesthetic for an operation on the gullet, and for the first time in Turkey the patient breathed through a tube in the windpipe.
    By the end of that year he had given 169 general anesthetics, some of them with [[drug-thiopental|thiopental]].

    A visiting chest surgeon sent by the WHO invited him to its anesthesia course in [[country-denmark|Denmark]] in 1952.
    In March 1956 he received the country’s first specialist diploma in anesthesia, for a thesis on [[drug-trichloroethylene|trichloroethylene]].
    That year he helped found the Turkish society of anesthesia, and he was its president from 1958 to 1994.
  `,
  sources: ["akpirSun", "bilkSun", "tjarSun"]
},
{
  id: "vieira", name: "Zairo Vieira", life: "1920 to 2013", born: 1920, died: 2013, country: "Brazil",
  base: "BR",
  one: "Zairo Vieira opened the first [[field-intensive-care|intensive care]] unit in Brazil’s Federal District with four beds.",
  body: `
    As a young doctor in Rio de Janeiro he bought an anesthesia machine from the United States with a colleague, but the instructions were in English, which neither of them had mastered.
    He took English lessons, won a trip to the United States and in 1948 began his training in Indiana.
    Back in Brazil he led the national society and created its title of specialist in anesthesiology.

    In 1967 he joined the new medical school in Brasília.
    His intensive care unit had four beds, and his department had every [[tech-general|anesthetic]] then in use, including [[drug-cyclopropane|cyclopropane]].
    His trainees met him at seven each morning, over breakfast, to discuss the day’s patients.
    The university made him retire at 70, so he moved to the United States and worked until he was 82.
  `,
  sources: ["magaVieira"]
},
{
  id: "denborough", name: "Michael Denborough", life: "1929 to 2014", born: 1929, died: 2014,
  country: "Australia", base: "AU",
  one: "Michael Denborough showed that a deadly reaction to anesthetics, now called malignant hyperthermia, runs in families.",
  body: `
    He was born in Rhodesia, trained in Cape Town and Oxford, and moved to Melbourne in 1960.
    Because he was interested in genetics, his professor there asked him to look into [[case-melbourne|a family]] in which many people had died under anesthesia.
    Ten relatives of one young man had died after being given [[drug-ether|ether]].
    He reported the family in a letter to The Lancet in 1960 and in a longer paper two years later.
    He studied the condition for the rest of his career, from 1974 in Canberra.

    He was also a campaigner against nuclear weapons, and in 1984 he helped found a political party, which won two seats in the Australian senate.
    In 2003, at 73, he kept a vigil alone outside parliament for 52 days to protest the war in Iraq.
  `,
  sources: ["emhgDen", "mhausDen", "greensDen"]
},
{
  id: "brandstater", name: "Bernard Brandstater", life: "Dates not found", country: "Lebanon", base: "LB",
  order: 1929,
  one: "Bernard Brandstater wrote the first report of babies kept breathing for a long time through a plastic tube in the windpipe.",
  body: `
    A graduate of Adelaide in Australia, he drove across Europe to Beirut with his wife and two small daughters to take up a teaching post offered in 1956.
    Two years later anesthesia became a department of its own, and he ran it until 1969.

    At that time a baby who could not breathe for days needed a [[case-ebert|hole cut in the neck]], and in [[field-children|small children]] that often went wrong.
    Brandstater left a [[term-intubation|tube in the windpipe]], passed through the voice box, instead.
    Plastic tubes grow soft in the warmth of the body, and they scar the airway much less often than metal or rubber.
    Only then could infants be treated well on a ventilator for a long time.
  `,
  sources: ["brandTube", "creaBrand", "aubHistory"]
},
{
  id: "baraka", name: "Anis Baraka", life: "1930 to 2016", born: 1930, died: 2016, country: "Lebanon",
  base: "LB",
  one: "Anis Baraka ran the anesthesia department of the American University of Beirut during the civil [[field-war|war]] in Lebanon.",
  body: `
    He was an Egyptian who qualified in [[country-egypt|Cairo]] in 1953 and wrote his thesis on muscle relaxants, the drugs that paralyze a patient for surgery.
    [[person-gray|Cecil Gray]], a leader in the use of these drugs in Britain, read it and invited him to Liverpool, where he went in 1963.
    [[person-brandstater|Bernard Brandstater]] then offered him a job in Beirut.

    Baraka was the only head of a department who stayed there during the war.
    When oxygen and [[drug-nitrous|nitrous oxide]] ran out, he and his staff found they could still give good general anesthesia without them.
    His slide collections show the terrible injuries of people caught in the war.
    He went on giving anesthetics himself as chairman, and said that he went to his office only for official meetings.
  `,
  disagree: `
    One notice of his death says he was born in Faiyum and began in Beirut in 1965.
    Others name Al Minufiyah as his birthplace and 1964 as the year.
  `,
  sources: ["barakaTwo", "serajBaraka", "barakaThree"]
},
{
  id: "oduro", name: "Kofi Oduro", life: "Dates not found", country: "Ghana", base: "GH",
  order: 1931,
  one: "Kofi Oduro was the first Ghanaian to earn a fellowship in anesthesia, a specialist qualification.",
  body: `
    He worked as a medical officer at Korle Bu Hospital in Accra, went to Glasgow in 1960 to train and passed the Irish fellowship in May 1963 and the English one in June.
    That August he was back at Korle Bu.
    He gave [[tech-epidural|epidurals]] there with metal needles that were sterilized and used again.
    He became a full professor in 1976, retired in 1988 and worked on under contract for ten more years.

    A history of anesthesia in Ghana says that it evolved around him.
    Few young doctors followed him, and the [[access|shortage]] lasted.
    In the harsh economy of the 1970s to 1990s almost none of the doctors sent abroad to train came home.
  `,
  sources: ["ampoGhana", "ghanaRa"]
},
{
  id: "eziashi", name: "Thaddeus Eziashi", life: "Dates not found", country: "Nigeria", base: "NG",
  order: 1935,
  one: "Thaddeus Eziashi built a portable anesthesia machine for the wounded of Biafra during the [[country-nigeria|Nigerian]] civil war.",
  body: `
    He was at the start of his career when he made it, working on the [[field-war|battlefield]].
    The machine used a draw-over [[term-vaporizer|vaporizer]], in which the patient’s own breath pulls air across the liquid anesthetic, and it could work without extra oxygen.
    He and a colleague, P. O. Nwachukwu, were the first two specialists in the anesthesia department of the University of Nigeria in Enugu.

    In 1971 they started a course that trained nurses to give anesthetics, because the country had [[access|far too few people]] who could.
    The course still runs and takes nurses from other West African countries.
  `,
  sources: ["unnEziashi", "safeVap"]
},
{
  id: "davy", name: "Humphry Davy", life: "1778 to 1829", born: 1778, died: 1829, country: "England",
  base: "GB",
  picture: "davy",
  one: "Humphry Davy breathed nitrous oxide in Bristol and wrote in 1800 that it might be used in surgery.",
  body: `
    A woodcarver’s son from Penzance, he was apprenticed to a surgeon there at 17.
    Three years later he took charge of an institute in Bristol that tried to treat illness with inhaled gases.
    He tested gases on himself, among them [[drug-nitrous|nitrous oxide]], nitric oxide and carbon monoxide.
    When a wisdom tooth came through and his gum swelled, he found that nitrous oxide eased the pain for a few minutes.
    His book was the first to record a measurement of the air left in the lungs after breathing out.

    He later discovered potassium, sodium and four other elements, and invented a safety lamp for coal miners.
    In 1824 [[person-hickman|Henry Hill Hickman]] sent him a pamphlet on painless surgery, and it attracted no attention in Britain.
    It was 44 years before [[person-wells|Horace Wells]] had a tooth pulled under the gas.

    See also [[doc-davy-researches|his book]] and [[culture-william-james|William James and the gas]].
  `,
  sources: ["davyRes", "aaDavy", "spriggeDavy", "aaHickman", "asa"]
},
{
  id: "hickman", name: "Henry Hill Hickman", life: "1800 to 1830", born: 1800, died: 1830, country: "England",
  base: "GB",
  one: "Henry Hill Hickman operated on animals made unconscious with carbon dioxide, and in 1824 proposed the same for people.",
  body: `
    He was the seventh of 13 children of a tenant farmer near Ludlow, and set up practice there in 1821.
    He put puppies under a glass cover until they stopped breathing, then cut off part of an ear.
    In other animals he used carbonic acid gas, now called carbon dioxide.
    He reported that they healed and showed no sign of pain.

    He wrote that a patient could be kept in this state “with perfect safety” for the longest operation.
    In fact the animals were unconscious from lack of oxygen.
    He sent his [[doc-hickman-letter|pamphlet]] to [[person-davy|Humphry Davy]], president of the Royal Society.
    Britain ignored it, and in France only Napoleon’s surgeon Dominique Jean Larrey took an interest.
    He died two years after he came home, 16 years before [[drug-ether|ether]] was shown in public in Boston.
  `,
  sources: ["hickmanLetter", "aaHickman", "pilgrimJackson"]
},
{
  id: "jackson", name: "Charles Jackson", life: "1805 to 1880", born: 1805, died: 1880,
  country: "United States", base: "US",
  one: "Charles Jackson, a Boston chemist and geologist, claimed the discovery of ether anesthesia and printed his own history of it in 1861.",
  body: `
    [[person-morton|William Morton]], a dentist, had been his student.
    Jackson said he had taught Morton the properties of [[drug-ether|ether]] and its use as an anesthetic.
    Morton said Jackson had given him only general information.
    Jackson was invited to the operation under ether at Massachusetts General Hospital on October 16, 1846, and refused to go.
    The French Academy of Sciences split a prize between the two men, Jackson for the discovery and Morton for its use in surgery.

    He made other claims of the same kind.
    He said that he had explained the telegraph to Samuel Morse aboard a ship in 1832.
    Others on the ship backed Morse.
    He was state geologist of Maine, Rhode Island and New Hampshire.
    He was committed to an asylum in 1873 and died there.

    See also [[doc-patent-4848|the patent]].
  `,
  sources: ["landaJackson", "ambJackson", "pilgrimJackson"]
},
{
  id: "colton", name: "Gardner Quincy Colton", life: "1814 to 1898", born: 1814, died: 1898,
  country: "United States", base: "US",
  one: "Gardner Quincy Colton toured with nitrous oxide as a stage show and later built a chain of dental offices on it.",
  body: `
    The twelfth child in his family, he learned to make chairs before he studied medicine in New York.
    On December 10, 1844, the dentist [[person-wells|Horace Wells]] came to his show in Hartford.
    The next day Colton gave Wells [[drug-nitrous|nitrous oxide]] while another dentist pulled one of his teeth.

    In 1849 he went to California, where he looked for gold and treated the miners.
    In 1863 he established the gas in dentistry.
    He opened an office at the Cooper Institute in New York and within a few years had a record of 20,000 anesthetics.
    His association had recorded about 194,000 by 1897.
    Colton believed that dentists needed pure nitrous oxide, but in 1868 the surgeon Edmund Andrews recommended adding oxygen for dental work.
  `,
  sources: ["coltonObit", "asa", "n2o"]
},
{
  id: "longfellow", name: "Fanny Longfellow", life: "1817 to 1861", born: 1817, died: 1861,
  country: "United States", base: "US",
  one: "Fanny Longfellow inhaled ether for the birth of her daughter in 1847, reportedly the first woman in America to do so.",
  body: `
    She was born Frances Appleton in Boston, a merchant’s daughter, and married the poet Henry Wadsworth Longfellow in 1843.
    On April 7, 1847, the dentist Nathan Keep gave her [[drug-ether|ether]] in labor.
    Her husband’s relatives thought it rash.
    She answered in May that she had never “got through a confinement so comfortably”.
    By the end of August she had heard of many other women using it.
    More than one had thanked her “for pioneering to such a blessing”.

    The baby, also called Fanny, died the next year.
    Fanny Longfellow’s dress caught fire at home on July 9, 1861, and she died of the burns the next morning.
    [[person-simpson|James Young Simpson]] had begun to use ether in childbirth in Edinburgh in January 1847.
  `,
  disagree: "The Park Service says she was reportedly the first in the western hemisphere, but [[person-long|Crawford Long]]’s daughter wrote that he gave his own wife ether in labor in December 1845.",
  sources: ["npsFanny", "lhBulletin", "fannyMay", "fannyAug", "embSimpson", "asa"]
},
{
  id: "clover", name: "Joseph Clover", life: "1825 to 1882", born: 1825, died: 1882, country: "England",
  base: "GB",
  one: "Joseph Clover followed [[person-snow|John Snow]] as London’s leading anesthetist and built his own inhalers.",
  body: `
    Born in Aylsham in Norfolk, he was apprenticed to a surgeon at 16 and qualified in 1847.
    In 1862 he built an apparatus for [[drug-chloroform|chloroform]] with a silk bag of ready mixed vapor that hung on his back.
    It worked in his hands but never became popular.

    The next year he led a medical society’s inquiry into chloroform, which advised watching the pulse all the way through.
    Clover himself watched the breathing as well, and kept the airway open by pushing the jaw forward.
    The surgeon Joseph Lister said that Clover told doctors to disregard pulling the tongue forward, and called that “most mischievous doctrine”.
    In the late 1860s he helped to bring in [[drug-nitrous|nitrous oxide]].
    He is best known for a portable ether inhaler.
    He died of kidney failure at 57.
  `,
  sources: ["mckClover", "aaClover", "smgClover"]
},
{
  id: "schleich", name: "Carl Ludwig Schleich", life: "1859 to 1922", born: 1859, died: 1922,
  country: "Germany", base: "DE",
  one: "Carl Ludwig Schleich numbed patients for surgery by injecting salt water with a little cocaine, and was sent out of a surgeons’ congress in 1892.",
  body: `
    He was born in Stettin, now Szczecin in Poland, and opened a private surgical clinic in Berlin in 1889.
    There he worked out infiltration anesthesia, in which the [[drug-cocaine|cocaine]] goes straight into the tissue that will be cut.
    In 1892 he told the German Society of Surgery that general anesthesia, where his method would do, was a crime.
    The chairman asked who agreed, nobody raised a hand, and he sent Schleich out.
    The official minutes later replaced the word “crime” with “quite unjustified”.

    Leading surgeons rejected local anesthesia, and he never got an academic career.
    He turned to writing, and his memoirs sold in the millions.
    [[person-bier|August Bier]] wrote in his obituary that party hatred and favor had blurred the picture of him.
  `,
  sources: ["ndbSchleich", "goerigSchleich"]
},
{
  id: "hodgins", name: "Agatha Hodgins", life: "1877 to 1945", born: 1877, died: 1945,
  country: "Canada, then United States", base: "US",
  one: "Agatha Hodgins, a nurse in Cleveland, opened a school of anesthesia in 1915 and founded the American nurse anesthetists’ association.",
  body: `
    Born in Toronto, she trained as a nurse in Boston and graduated in 1900.
    In 1908 the surgeon George Crile put her in charge of anesthesia for his private patients at Lakeside Hospital.
    She became known for her work with [[drug-nitrous|nitrous oxide]].
    In 1915 she spent several months at the American Ambulance Hospital in Paris, where her team showed its way of giving anesthetics to patients in shock.

    Her school took nurses, doctors and dentists.
    In 1923 she organized its graduates into a society, and the national association of nurse anesthetists grew out of it.
    She retired from the school in 1933.
    Another nurse, [[person-magaw|Alice Magaw]], had given the anesthetics for the Mayo brothers from 1893.
  `,
  sources: ["echHodgins", "mayoMagaw"]
},
{
  id: "walker", name: "Mary Walker", life: "1888 to 1974", born: 1888, died: 1974, country: "Scotland",
  base: "GB",
  one: "Mary Walker showed in 1934 that physostigmine could give strength back for a time to people with myasthenia gravis, a disease of weak muscles.",
  body: `
    Born in Wigtown, Scotland, she graduated in medicine in 1913 and served with the army medical corps in Malta.
    From 1920 she was an assistant doctor at a Poor Law hospital in Greenwich, London.
    The neurologist Denny-Brown had compared myasthenia to [[drug-curare|curare]] poisoning, so she tried [[drug-physostigmine|physostigmine]].
    The effect was striking and wore off.
    She then used [[drug-neostigmine|neostigmine]], and that worked as well.

    Denny-Brown spoke against her findings.
    She never held a post in a teaching hospital.
    A German doctor may have reported the effect of such drugs before her.
  `,
  sources: ["scieloWalker", "mccWalker", "jllWalker", "viets"]
},
{
  id: "lundy", name: "John Lundy", life: "1894 to 1973", born: 1894, died: 1973, country: "United States",
  base: "US",
  students: ["waters"],
  one: "John Lundy built the anesthesia section at the Mayo Clinic and brought in [[tech-balanced|balanced anesthesia]], the use of several methods together.",
  body: `
    He gave anesthetics for doctors in his home town while he was still a student, and set up practice in Seattle in 1920.
    William Mayo met him there in 1924 and offered him a job.
    He opened an anatomy laboratory where doctors practiced [[tech-nerve-blocks|nerve blocks]].
    [[person-waters|Ralph Waters]] came as a pupil in the summer of 1926.
    [[person-magill|Ivan Magill]] visited in 1930, and the two traded skills: Magill learned to inject barbiturates and Lundy learned to place a breathing tube.

    In 1934 he began a trial of [[drug-thiopental|thiopental]], three months after Waters first gave it.
    In 1935 he set up a blood bank that Mayo historians call the first in the country.
    Early on, he wrote, he felt like the last person a patient saw “between the attending physician or surgeon and the undertaker”.
    He retired from Mayo in 1959.
  `,
  sources: ["mayoArt", "ellisLundy", "baconLundy", "asa"]
},
{
  id: "beecher", name: "Henry Beecher", life: "1904 to 1976", born: 1904, died: 1976,
  country: "United States", base: "US",
  one: "Henry Beecher exposed [[hard-prisoners-and-patients|unethical experiments on patients]] in 1966, after drug research of his own on people who had not agreed to it.",
  body: `
    He came from Kansas as Harry Unangst and had a new name by the time he entered medical school at Harvard.
    He became head of anesthesia at Massachusetts General Hospital in 1936, and in 1941 took the first endowed chair in the field.
    He and Todd found a [[mortality|death rate]] six times as high with [[drug-curare|tubocurarine]] as with no muscle relaxant.

    In the 1950s the United States Army paid for his studies of LSD.
    From 1951 he worked with intelligence agencies that wanted a “truth serum” for interrogation.
    His 1966 paper described 22 studies that put people at risk without proper consent.
    It did not mention his own.
    A year earlier he had said in a lecture that work in his laboratory “could have been criticized”.

    See also [[doc-beecher-todd|his study with Todd]].
  `,
  disagree: "Harvard Magazine says the CIA sponsored the research, while the anesthesiologist George Mashour wrote only that the agency may have paid for or supported it.",
  sources: ["harvBeecher", "mashBeecher", "millerBeecher", "beecher66", "bt", "miller", "facsBeecher"]
},
{
  id: "frias", name: "Ernesto Frías", life: "1908 to 1977", born: 1908, died: 1977, country: "Chile",
  base: "CL",
  one: "Ernesto Frías helped run [[country-chile|Chile]]’s first organized anesthesia school, set up after an explosion in his hospital in 1944.",
  body: `
    As a teenager he gave [[drug-ether|ether]] in a field while a doctor amputated the leg of a worker pinned by a tree.
    Two years later, dynamite detonators went off in his hands and took the ends of his right thumb and index finger, which ended his hope of becoming a surgeon.
    In 1935 he sailed to New York as a ship’s doctor to learn anesthesia at Bellevue Hospital.
    The Foregger company of New York built a portable machine to his ideas, the Chilean Midget, with oxygen and [[drug-cyclopropane|cyclopropane]].

    In 1944 a doctor in his hospital died when a cyclopropane cylinder exploded.
    Two years later Frías became the first president of the Chilean society of anesthesiology.
    He also led the inquiry into a fatal explosion at a children’s hospital in 1963, and its rules were applied across Chile.
  `,
  sources: ["alvarezFrias"]
},
{
  id: "tuohy", name: "Edward Tuohy", life: "1908 to 1959", born: 1908, died: 1959, country: "United States",
  base: "US",
  one: "Edward Tuohy put a catheter through a needle with a curved tip, and the needle has carried his name since.",
  body: `
    He was born in Duluth, Minnesota, and trained at the Mayo Clinic, where he moved from internal medicine to anesthesia.
    In 1944, as an army captain, he described [[tech-spinal|spinal anesthesia]] kept going through a thin nylon tube left in the back.
    William Lemmon’s method of 1940 left the needle itself in place, and needles broke.
    In 1945 Tuohy described the [[kit-tuohy-needle|needle with the curved tip]], which steers the tube up or down.

    The tip was the design of Ralph Huber, a dentist in Seattle.
    Tuohy’s paper did not say where it came from, though he never claimed to have invented it.
    In 1946 [[person-martinez-curbelo|Manuel Martínez Curbelo]] saw the needle on a visit to the Mayo Clinic and took it up for [[tech-epidural|epidurals]].
  `,
  sources: ["martiniTuohy"]
},
{
  id: "marx", name: "Gertie Marx", life: "1912 to 2004", born: 1912, died: 2004,
  country: "Germany, then United States", base: "US",
  teachers: ["hingson"],
  one: "Gertie Marx spent her career in New York making the case for pain relief in [[field-childbirth|childbirth]].",
  body: `
    She was a medical student in Frankfurt when she heard Adolf Hitler speak, and she persuaded her Jewish family to leave Germany.
    She finished medical school in Bern in 1937.
    In the United States a hospital chose her as an intern but could not take her, because it had too few living quarters for women.
    In 1940 she became the first anesthesiology resident at Beth Israel Hospital.
    [[person-hingson|Robert Hingson]] taught her to give pain relief through a tube at the base of the spine.

    Several obstetricians and midwives thought that [[tech-epidural|epidurals]] slowed labor and led to more cesarean sections.
    Marx was convinced that they were safer than sedating the mother, and collected data to show it.
    She worked at the Albert Einstein College of Medicine for 40 years, and a spinal needle bears her name.
  `,
  sources: ["sphereMarx"]
},
{
  id: "pask", name: "Edgar Pask", life: "1912 or 1913 to 1966", born: 1912, died: 1966, country: "England",
  base: "GB",
  teachers: ["macintosh"],
  one: "Edgar Pask was anesthetized and put into a pool in wartime to find out which life jackets kept an unconscious man’s face out of the water.",
  body: `
    By 1940 he was assistant to [[person-macintosh|Robert Macintosh]] in Oxford.
    He joined the Royal Air Force in 1941 and went to its research center at Farnborough.
    To learn how high up a crew could bail out and live, he hung in a parachute harness and breathed gas with less and less oxygen, until he passed out and twitched.
    The old life jackets often turned an unconscious man face down.
    For the tests he was under [[drug-ether|ether]] and paralyzed, and a film studio’s pool supplied the waves.
    He also parachuted into the sea off Shetland to try out a survival suit.

    After the war he became professor of anesthesia in the north of England, at the University of Durham.
  `,
  disagree: "The Association of Anaesthetists gives his birth year as 1913 on one page and as 1912 on another.",
  sources: ["aaPaskWar", "aaPask"]
},
{
  id: "hingson", name: "Robert Hingson", life: "1913 to 1996", born: 1913, died: 1996,
  country: "United States", base: "US",
  students: ["marx"],
  one: "Robert Hingson and Waldo Edwards kept women free of pain through whole labors in 1942 with a needle left in at the base of the spine.",
  body: `
    Born in Anniston, Alabama, he studied medicine at Emory University.
    He worked at the Marine Hospital on Staten Island, which cared for the wives of Coast Guard men.
    The local anesthetic ran in below the spinal column and could be topped up, and the mothers stayed awake.
    Some doctors warned of injured nerves and blood vessels.
    Hingson reported broken needles and blocks that worked on one side only.
    [[person-marx|Gertie Marx]] came to Staten Island to learn the method.
    In 1944 [[person-tuohy|Edward Tuohy]] described continuous spinal anesthesia through a catheter in place of a needle left in the back.

    Hingson also invented a jet injector that vaccinated crowds of people without needles.
    From 1958 he ran the Brother’s Brother Foundation, a charity that sends out medical supplies, books and food.
  `,
  sources: ["gliwa", "hofmHingson", "ahofHingson", "timeHingson", "martiniTuohy", "sphereMarx"]
},
{
  id: "gray", name: "Cecil Gray", life: "1913 to 2008", born: 1913, died: 2008, country: "England",
  base: "GB",
  one: "Cecil Gray and Jack Halton reported curare in more than 1,000 operations in Liverpool in 1946.",
  body: `
    Gray joined a monastery as a novice and left after two months to study medicine in Liverpool.
    He worked as a family doctor, took a diploma in anesthetics in 1941, sold his practice and made anesthesia his career.
    [[person-griffith|Harold Griffith and Enid Johnson]] had used [[drug-curare|curare]] in Montreal in 1942.
    Gray and Halton’s report was the first large one in Britain, and many doctors were skeptical of what seemed a poison.

    After more work, Gray’s method became known as the Liverpool technique.
    In 1947 he became head of the university’s new department of anesthetics.
    There he started the first course in the country that gave junior anesthetists regular days off work to study.
  `,
  sources: ["rcpGray", "aaGray", "casGriffith"]
},
{
  id: "laerdal", name: "Asmund Laerdal", life: "1913 to 1981", born: 1913, died: 1981, country: "Norway",
  base: "NO",
  one: "Asmund Laerdal, a toymaker in Stavanger, made the first Resusci Anne in 1960, the doll on which people learn [[doc-safar-mouth-to-mouth|mouth to mouth]] breathing.",
  body: `
    He started a small printing business in 1940 and made children’s books, calendars and toys.
    His soft plastic doll Anne was toy of the year.
    In 1958 [[country-norway|Norway]]’s civil defense asked him for a mask through which people could practice rescue breathing on volunteers.
    He wanted to make a whole body, and the anesthesiologist Bjørn Lind told him whom to ask in America.
    In 1959 he took a model to [[person-safar|Peter Safar]] in Baltimore.
    The face came from the death mask of a young woman of Paris that was in his in-laws’ home.

    The doll was later adapted for training in cardiopulmonary resuscitation (CPR).
    His company also made an improved version of [[person-ruben|Henning Ruben’s]] breathing bag.
  `,
  disagree: "The memorial article gives his birth year as 1913, and the Science Museum in London gives 1916.",
  sources: ["safarLaerdal", "ntmLaerdal", "asa", "smgLaerdal"]
},
{
  id: "bonica", name: "John Bonica", life: "1917 to 1994", born: 1917, died: 1994,
  country: "Italy, then United States", base: "US",
  one: "John Bonica, once a professional wrestler, wrote The Management of Pain in 1953 and is often called the founder of [[field-pain|pain medicine]].",
  body: `
    He was born on an Italian island and came to New York with his family in 1928.
    Wrestling paid his way through college and medical school.
    In the Second World War he ran anesthesia at an army hospital in Fort Lewis, Washington, and used [[tech-nerve-blocks|nerve blocks]] on wounded soldiers.
    His wife nearly died under [[drug-ether|ether]] at the birth of their first child, and after that he worked on regional anesthesia for childbirth.

    He led the anesthesiology department at the University of Washington from 1960 to 1978 and set up a clinic where several kinds of specialists treated pain together.
    He was not the first anesthesiologist to run a pain clinic: [[person-lundy|John Lundy]] and Emery Rovenstine had done it before him with blocks.
    Some of his ideas may have come from Lundy, through an army surgeon who had trained at the Mayo Clinic.
  `,
  sources: ["uwBonica", "senBonica"]
},
{
  id: "severinghaus", name: "John Severinghaus", life: "1922 to 2021", born: 1922, died: 2021,
  country: "United States", base: "US",
  students: ["eger"],
  one: "John Severinghaus built the first machine to measure oxygen, carbon dioxide and acidity in one sample of blood.",
  body: `
    He was born in Madison, Wisconsin, while his mother was under [[drug-chloroform|chloroform]].
    In the Second World War he designed radar, and after the atom bomb was dropped he turned to medicine.
    As a resident he had [[person-safar|Peter Safar]] try out [[drug-sux|succinylcholine]] on him, and to his surprise he stopped breathing for a time.
    In 1953 he heard Richard Stow describe an electrode for carbon dioxide that would not hold a steady reading, and he fixed it by adding baking soda.
    He joined it with Leland Clark’s oxygen electrode, and the result is now in the Smithsonian.

    He had built it for his own lung research and did not see at first what it would mean for patients.
    [[person-eger|Edmond Eger]] came to his laboratory in San Francisco as a fellow in 1960.
  `,
  sources: ["bicklerSev", "sevSelf", "ucsfSev"]
},
{
  id: "safar", name: "Peter Safar", life: "1924 to 2003", born: 1924, died: 2003,
  country: "Austria, then United States", base: "US",
  one: "Peter Safar put together the ABC of resuscitation in the late 1950s: airway, breathing by mouth to mouth, and circulation.",
  body: `
    Vienna was his birthplace, and both his parents were doctors.
    His mother was of Jewish descent, and he played up a skin complaint to stay out of the German army.
    He came to the United States in 1949.
    In Baltimore he tested rescue breathing on sedated volunteers paralyzed with [[drug-curare|curare]].
    He joined it to chest compression, which others had worked out.
    [[person-laerdal|Asmund Laerdal]] brought him a model of a training doll in 1959.

    In 1958 he opened an [[field-intensive-care|intensive care unit]] in Baltimore that a colleague called the first of the modern kind.
    Units for particular illnesses already existed.
    His memoir tells of the Freedom House ambulances in Pittsburgh, regarded as the first in the country staffed by paramedics.
    His later research was on resuscitation that also saves the brain, and it used cooling to buy time.

    See also [[doc-safar-mouth-to-mouth|his paper on mouth-to-mouth breathing]].
  `,
  sources: ["safar58", "pittSafar", "metroSafar", "apSafar", "safarLaerdal"]
},
{
  id: "melman", name: "Estela Melman", life: "1939 to 2022", born: 1939, died: 2022, country: "Mexico",
  base: "MX",
  one: "Estela Melman was among the first to show that a [[tech-epidural|block at the base of the spine]] works in [[field-children|children]], though one journal editor turned her study down.",
  body: `
    Rheumatic fever kept her in bed for a long time as a girl, and she decided to become a doctor.
    She studied in [[country-mexico|Mexico]] City and trained in the United States.
    In 1963 she joined the Hospital Infantil de México, a children’s hospital, and two years later she led its anesthesia service.
    She replaced its anesthesia technicians with doctors, step by step.

    Until the 1980s children rarely had [[tech-nerve-blocks|regional anesthesia]].
    By her account, the editor wrote that it would only ever interest “underdeveloped countries like Mexico”.
    Others at the journal disagreed, and the block is now used around the world.
    In 1978 she started what became the first recognized school of pediatric anesthesia in Latin America.
  `,
  sources: ["spaMelman", "ahmedMelman", "moyaoMelman"]
},
{
  id: "cooper", name: "Jeffrey Cooper", life: "Dates not found", country: "United States", base: "US",
  order: 1946,
  one: "Jeffrey Cooper, an engineer, asked anesthesiologists in the 1970s to describe their mistakes and found that people, more often than machines, had failed.",
  body: `
    As a student he worked at the chemical company DuPont, where he was, in his words, “infected with an obsession about safety”.
    He came to Massachusetts General Hospital in 1972.
    In 1974 he gave a talk called “The Anesthesia Machine: An Accident Waiting to Happen”.
    A listener suggested that he collect people’s stories of such errors and study them.
    His team’s [[doc-cooper-mishaps|1978 paper]] drew on 47 interviews and 359 incidents.
    Breathing circuits came apart, gas flows were changed by accident and syringes were mixed up.
    Poor equipment design had a part in many of the human errors.

    In 1984 he, [[person-pierce|Ellison Pierce]] and Richard Kitz organized an international meeting on preventable [[mortality|deaths]] and injuries.
    He later directed the Center for Medical Simulation in Cambridge, Massachusetts.

    See also [[job-hours-and-handoffs|hours and handoffs]].
  `,
  sources: ["cooper78", "cooperStory"]
},
{
  id: "anand", name: "Kanwaljeet Anand", life: "Dates not found", country: "England, then United States",
  base: "US",
  order: 1957,
  one: "Kanwaljeet Anand measured what surgery does to [[hard-newborns-without-pain-relief|newborn]] babies given weak anesthesia, and published the results in 1987.",
  body: `
    Doctors had denied for over a century that infants feel pain, he later wrote.
    In Oxford, Anand measured hormones and sugar in the blood of 29 newborns and found that they reacted strongly to surgery.
    Then he ran a trial on premature babies having a heart vessel tied off.
    All had [[drug-nitrous|nitrous oxide]] and [[drug-curare|curare]], and half also had [[drug-fentanyl|fentanyl]].
    The babies without fentanyl had larger stress reactions, and more trouble with circulation and metabolism afterward.

    At Harvard later that year, he and P. R. Hickey published a review of pain in newborns.
    In 2000 the American and Canadian pediatric societies stated that newborns do feel pain and that it should be treated.
  `,
  sources: ["anand87", "anandThesis", "anand2020", "anandNejm"]
}
];

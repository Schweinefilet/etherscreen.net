// People. Same rules as drugs.js: link with [[id|text]], list sources by key, no claim without one.
//   life     dates as a reader should see them
//   born     a year, used only for sorting
//   disagree optional, for when the sources contradict each other
const PEOPLE = [
{
  id: "hanaoka", name: "Hanaoka Seishu", life: "1760 to 1835", born: 1760, died: 1835, country: "Japan", base: "JP",
  one: "Hanaoka Seishu removed a breast tumor under general anesthesia on October 13, 1804.",
  body: "He was born on October 23, 1760, the son of a doctor. From 1782 he studied medicine in Kyoto for three years, and then he went back to his village, Hirayama. There he worked on an anesthetic that patients could drink. He called it [[drug-tsusensan|Mafutsusan]], and it held six herbs. His mother, Otsugi, and his wife, Kae, both offered to try it first.\n\nThe operation of 1804 came 38 years before [[person-long|Crawford Long]] used [[drug-ether|ether]] in Georgia.",
  sources: ["jsaHistory", "kotler", "rscWilkinson", "izuo1804"]
},
{
  id: "long", name: "Crawford Long", life: "1815 to 1878", born: 1815, died: 1878, country: "United States", base: "US",
  one: "Crawford Long gave ether for surgery in 1842 and published his account in 1849.",
  body: "He was born in Danielsville, Georgia, and studied medicine in Lexington, Kentucky. In 1841 he took over a country practice in Jefferson, Georgia. He and his friend James Venable had both sniffed [[drug-ether|ether]] for fun at parties. On March 30, 1842, he removed a tumor from Venable’s neck while Venable was under ether.\n\n[[person-morton|William Morton]] gave his public demonstration in Boston four years later. Long waited seven years to publish. He died on June 16, 1878, shortly after he had helped to deliver a baby.",
  sources: ["siLong", "georgiaLong", "changEther"]
},
{
  id: "wells", name: "Horace Wells", life: "1815 to 1848", born: 1815, died: 1848, country: "United States", base: "US",
  one: "Horace Wells was a Hartford dentist who had his own tooth pulled under nitrous oxide in 1844.",
  body: "The eldest son of a farmer and miller in Vermont, he began to practice in Hartford in 1836. [[person-morton|William Morton]] was his partner for a time. On December 10 that year he went to Gardner Quincy Colton’s public show of [[drug-nitrous|nitrous oxide]]. The next day Colton gave him the gas, and the dentist John Riggs pulled the tooth.\n\nWells then took the gas to Boston, where a student agreed to have a tooth out in front of an audience. The audience called him a fraud and a humbug. Later he experimented with [[drug-chloroform|chloroform]]. He died in New York on January 24, 1848.",
  disagree: "The Smithsonian’s guide to Morton’s papers ends the partnership in the fall of 1843. The Linda Hall Library says the fall of 1844.",
  sources: ["asa", "lhWells", "siMorton"]
},
{
  id: "morton", name: "William T. G. Morton", life: "1819 to 1868 or 1869", born: 1819, died: 1869, country: "United States", base: "US",
  one: "William Morton gave ether in public at Massachusetts General Hospital on October 16, 1846.",
  body: "He was born in Charlton, Massachusetts, on August 9, 1819. His partnership with the dentist [[person-wells|Horace Wells]] lost money and ended. In March 1844 he began to study medicine with the chemist Charles Jackson. The surgeon John Collins Warren invited him to show his discovery at the hospital.\n\nA patent followed on November 12, 1846, with the drug called [[slang|Letheon]]. He and Jackson did not say that the drug was [[drug-ether|ether]], but that soon came out. Two bills in Congress would have paid $200,000 for the discovery, and neither passed.",
  disagree: "The Smithsonian’s guide to his papers dates his death to July 15, 1869. The Science Museum in London gives 1868.",
  sources: ["changEther", "siMorton", "smgMorton"]
},
{
  id: "simpson", name: "James Young Simpson", life: "1811 to 1870", born: 1811, died: 1870, country: "Scotland", base: "GB",
  one: "James Young Simpson was the Edinburgh obstetrician who introduced chloroform in 1847.",
  body: "Born in Bathgate in 1811, he won the chair of midwifery at Edinburgh in 1840 by one vote. In January 1847 he began to use [[drug-ether|ether]] in childbirth. On November 4 he tried [[drug-chloroform|chloroform]] on himself, and that month he gave it to patients. The first death under it, that of [[case-greener|Hannah Greener]], came within three months.\n\nSimpson answered religious objections to painless birth in print. He was made a baronet in 1866.",
  sources: ["asa", "embSimpson", "wawersik"]
},
{
  id: "snow", name: "John Snow", life: "1813 to 1858", born: 1813, died: 1858, country: "England", base: "GB",
  one: "John Snow gave anesthetics in London and showed that cholera spreads through water.",
  body: "He was the son of a laborer in York. He was apprenticed to a surgeon and apothecary in Newcastle. In December 1846 he saw [[drug-ether|ether]] used in London, days after it first came to England. He made an inhaler of his own in August 1847. His book on ether came out in 1847. He described five stages of anesthesia.\n\nHe gave [[drug-chloroform|chloroform]] to Queen Victoria at the birth of Prince Leopold in 1853, and looked after her again when Princess Beatrice was born in 1857. In 1854 cholera killed about 600 people in Soho. Snow mapped the cases and found that nearly all the deaths were close to one water pump. He persuaded the local authorities to take the handle off the pump. He died of a stroke in June 1858, at 45. He also gave [[drug-ethyl-chloride|ethyl chloride]] in 1851.",
  sources: ["hektSnow", "asa", "ec1903"]
},
{
  id: "magaw", name: "Alice Magaw", life: "1860 to 1928", born: 1860, died: 1928, country: "United States", base: "US",
  one: "Alice Magaw was a nurse who gave the anesthetics for the Mayo brothers.",
  body: "She trained as a nurse at the Chicago Women’s Hospital and graduated in 1889. From 1893 to 1900 she was the only anesthetist for Charles and William Mayo in Rochester, Minnesota. Her method was [[drug-ether|ether]], dripped onto an open mask. She described it in five papers between 1899 and 1906.\n\nThe Mayo Clinic credits her with 14,000 anesthetics and no death from any of them. Charles Mayo called her the Mother of Anesthesia. In 1899 [[person-herb|Isabella Herb]] became the first physician to give anesthetics at the clinic. In 1908 Magaw married George Kessel, a surgeon in Cresco, Iowa.",
  sources: ["mayoMagaw", "strickland"]
},
{
  id: "koller", name: "Carl Koller", life: "1857 to 1944", born: 1857, died: 1944, country: "Austria, then United States", base: "AT",
  one: "Carl Koller showed in 1884 that cocaine numbs the eye.",
  body: "He was a young doctor in Vienna, and he and Sigmund Freud tested [[drug-cocaine|cocaine]] on themselves. Koller put it in a frog’s eye and then in his own, and found that the surface lost all feeling. He could not get to the congress in Heidelberg that September, so Josef Brettauer read the paper for him.\n\nIn January 1885 an antisemitic remark at the hospital led to a duel with a colleague. Koller moved to the United States in 1888 and later led eye care at Mount Sinai Hospital in New York. Ten years after that move [[person-bier|August Bier]] used cocaine for the first spinal anesthetic.",
  sources: ["asa", "aaoKoller", "lKoller", "pbsKoller", "redmanCoc"]
},
{
  id: "bier", name: "August Bier", life: "1861 to 1949", born: 1861, died: 1949, country: "Germany", base: "DE",
  one: "August Bier gave the first spinal anesthetic with cocaine in Kiel in 1898.",
  body: "He injected [[drug-cocaine|cocaine]] into the back of a man of 34 who needed part of his leg removed, and the man felt no pain. On August 24, 1898, Bier and his assistant, August Hildebrandt, tried the method on each other. The syringe did not fit the needle, so Bier’s own injection failed. Hildebrandt’s worked, and he felt no pain when his shin was hit hard with an iron hammer. Both had severe headaches that lasted almost a week.\n\nIn 1908 he numbed a limb by injecting [[drug-procaine|procaine]] into its veins, and the method still has his name.",
  disagree: "In 1905 Hildebrandt wrote that the credit belonged to J. Leonard Corning, a neurologist in New York. Bier answered that Corning had undoubtedly done the groundwork, but that it had been forgotten.",
  sources: ["lBier", "oehmeBier", "reigstadLocal"]
},
{
  id: "herb", name: "Isabella Herb", life: "1863 or 1864 to 1943", born: 1863, died: 1943, country: "United States", base: "US",
  one: "Isabella Herb was the first physician anesthetist at the Mayo Clinic.",
  body: "She was born Isabella Coler in Wisconsin. In November 1899 she joined the Mayo Clinic, where the nurse [[person-magaw|Alice Magaw]] had been giving the anesthetics. She later moved to Presbyterian Hospital and Rush Medical College in Chicago, at the invitation of the head of surgery there. In 1917 she described a new design for the [[kit-screen|ether screen]]. She was president of the American Association of Anesthetists in 1922.\n\nOn March 11, 1923, she agreed to be the first to use a new gas, [[drug-ethylene|ethylene]], on patients. Ethylene [[case-explosion|explodes]], so the machines, the tables and the staff were all grounded.",
  disagree: "Herb published her screen in 1917. A medical journal in Indianapolis had already written in 1907 that a number of hospitals used one.",
  sources: ["strickland", "mayoMagaw", "herb17", "monitor07"]
},
{
  id: "waters", name: "Ralph Waters", life: "1883 to 1979", born: 1883, died: 1979, country: "United States", base: "US",
  one: "Ralph Waters set up a separate department of anesthesiology at the University of Wisconsin in 1927.",
  body: "His training program in Madison took three years. [[person-apgar|Virginia Apgar]] was one of his trainees. Torsten Gordh was another, and went on to run the first trials of [[drug-lidocaine|lidocaine]] in Stockholm. At least 27 of the department’s former trainees became heads of departments themselves.\n\nWaters gave [[drug-cyclopropane|cyclopropane]] to his first patient in August 1930. On March 8, 1934, he used [[drug-thiopental|thiopental]] to start an anesthetic. In 1947 he tried to bring back [[drug-chloroform|chloroform]] and failed. In 1931 he tried [[drug-divinyl-ether|divinyl ether]] on a few dogs, and the heart of one stopped.",
  sources: ["mcgoldrick", "lakar", "gavrusCyclo", "asa", "wawersik", "mazurek"]
},
{
  id: "guedel", name: "Arthur Guedel", life: "1883 to 1956", born: 1883, died: 1956, country: "United States", base: "US",
  one: "Arthur Guedel charted the signs of ether depth and designed an airway that carries his name.",
  body: "Guedel grew up in Cambridge City, Indiana, and left school at 13 to help support his family. In the First World War he was an Army doctor in France, in charge of anesthesia at six hospitals. He went round them each week by motorcycle. In 1920 he published his signs, which tell from the eyes how deep a patient is under [[drug-ether|ether]].\n\nWith [[person-waters|Ralph Waters]] he developed the [[kit-cuff|cuffed tube]]. He introduced the rubber airway in 1933.",
  sources: ["lGuedel", "ucsfGuedel", "lWaters"]
},
{
  id: "magill", name: "Ivan Magill", life: "1888 to 1986", born: 1888, died: 1986, country: "Northern Ireland, then England", base: "GB",
  one: "Ivan Magill developed breathing tubes for facial surgery after the First World War.",
  body: "He was born in Larne, in County Antrim, and graduated in Belfast in 1913. In 1919 he joined a hospital for facial and jaw injuries at Sidcup, in Kent. The drugs they had were [[drug-chloroform|chloroform]], [[drug-ether|ether]], [[drug-ethyl-chloride|ethyl chloride]] and nitrous oxide. The surgeon Harold Gillies asked him to find a way to get the anesthetic gas out of the patient’s airway. Magill chose rubber tubes, because rubber did not injure the throat.\n\nHe designed forceps for guiding the tubes in 1920 and a laryngoscope in 1926. His breathing circuit was on every British anesthetic machine for more than 50 years. For chest surgery he came to prefer [[drug-cyclopropane|cyclopropane]], and called it a godsend. He was knighted in 1960. He gave his last anesthetic at 84.",
  sources: ["mclachlan"]
},
{
  id: "griffith", name: "Harold Griffith and Enid Johnson", life: "Griffith 1894 to 1985, Johnson died 2001 at 91", born: 1894, died: 1985, country: "Canada", base: "CA",
  one: "Harold Griffith and Enid Johnson used curare during an operation in Montreal in 1942.",
  body: "Griffith was born in Montreal and led anesthesia at the Homeopathic Hospital there from 1923. In 1933 he saw [[person-waters|Ralph Waters]] demonstrate [[drug-cyclopropane|cyclopropane]], and he brought it into use in Canada. Johnson was his resident. On January 23, 1942, a young man had his appendix removed with [[drug-curare|curare]] to relax his muscles. Griffith was the first president of the Canadian society of anesthetists.\n\nJohnson went to work in Sydney, on Cape Breton Island. She was not allowed to use curare there, because it was thought too dangerous.",
  disagree: "McGill University says that Johnson gave the curare. The Canadian Anesthesiologists’ Society says that Griffith did.",
  sources: ["casGriffith", "gavrusCyclo", "asa", "mcgJohnson"]
},
{
  id: "macintosh", name: "Robert Macintosh", life: "1897 to 1989", born: 1897, died: 1989, country: "New Zealand, then England", base: "GB",
  one: "Robert Macintosh became professor of anesthetics at Oxford in 1937.",
  body: "He was born in Timaru, New Zealand, and came to Britain in the First World War. He was a pilot, and he was shot down over France in 1917. He tried several times to escape from the Germans. Lord Nuffield insisted on the Oxford chair, and the university did not want it. In the Second World War he advised the air force and the navy, and he helped to test life jackets.\n\n[[person-magill|Ivan Magill]] had published a laryngoscope for anesthetists in 1926. Macintosh gave his a [[kit-blade|curved blade]]. His book on spinal anesthesia warned of the danger behind [[case-woolley-roe|the Woolley and Roe case]]. He was knighted in 1955.",
  sources: ["aaMac", "lMac", "mclachlan", "roeCourt"]
},
{
  id: "apgar", name: "Virginia Apgar", life: "1909 to 1974", born: 1909, died: 1974, country: "United States", base: "US",
  teachers: ["waters"],
  one: "Virginia Apgar was the anesthesiologist who devised the newborn score that carries her name.",
  body: "She wanted to be a surgeon, but the chair of surgery at Columbia, Alan Whipple, discouraged her. She trained in anesthesia at the University of Wisconsin, under [[person-waters|Ralph Waters]], and at Bellevue Hospital. Waters was then introducing [[drug-cyclopropane|cyclopropane]]. In 1938 she returned to Columbia to run its new division of anesthesia. In 1949 she became the first woman to be a full professor at its medical school.\n\nShe presented her score for newborns in 1952. It gives zero, one or two points each for heart rate, breathing, muscle tone, reflexes and color. From 1959 she directed research on birth defects at the March of Dimes. She died in August 1974.",
  sources: ["apc", "apg", "mcgoldrick", "gavrusCyclo"]
},
{
  id: "smith", name: "Scott Smith", life: "Dates not found", country: "United States", base: "US",
  order: 1911,
  one: "Scott Smith was paralyzed with curare while awake in 1946 to show that it does not dull the mind.",
  body: "Doctors had begun to use [[drug-curare|curare]] in surgery four years before. The question was whether the drug also acted on the brain. On January 10, 1946, colleagues gave Smith enough to stop every muscle, and put a tube in his windpipe. He stayed fully conscious. When they lifted his eyelids he saw double, because his eyes could not move. He could feel pain. They recorded his brain waves to confirm that he was awake. The paralysis was then reversed with [[drug-neostigmine|neostigmine]].\n\nThe paper appeared in January 1947, in the journal Anesthesiology. It meant that a paralyzed patient needs another drug to be asleep. Decades later Smith still remembered the panic.",
  sources: ["cur", "asa", "smith"]
},
{
  id: "ibsen", name: "Bjørn Ibsen", life: "1915 to 2007", born: 1915, died: 2007, country: "Denmark", base: "DK",
  one: "Bjørn Ibsen treated polio patients in Copenhagen in 1952 with a tube in the windpipe and air pushed in by hand.",
  body: "He trained in anesthesiology at the Massachusetts General Hospital in Boston in 1949. There he learned to breathe for patients with a bag squeezed by hand. In 1952 polio filled the Blegdam Hospital, and its chief physician sent for him. About 80% of the patients who could not breathe or swallow well were dying. Ibsen argued that carbon dioxide was building up in them.\n\nHis first patient was [[case-ebert|Vivi Ebert]], aged 12. He used a [[kit-cuff|cuffed tube]] and a bag, and she lived. About 1,500 students then squeezed bags for the other patients. In December 1953 he opened the first intensive care unit, at another hospital in Copenhagen.",
  sources: ["ibsen24", "ibs", "berthelsen03"]
},
{
  id: "janssen", name: "Paul Janssen", life: "1926 to 2003", born: 1926, died: 2003, country: "Belgium", base: "BE",
  one: "Paul Janssen founded the company that made fentanyl and etomidate.",
  body: "He qualified as a doctor at Ghent in 1951. His father, also a doctor, imported and sold medicines. In 1960 Paul Janssen made [[drug-fentanyl|fentanyl]]. He expected a stronger and more selective drug to be safer than [[drug-morphine|morphine]]. His company’s other drugs for anesthesia include [[drug-droperidol|droperidol]] and [[drug-etomidate|etomidate]].\n\nThe American anesthesiologist Robert Dripps opposed approval of fentanyl, because it was strong and could be abused. In 1968 the FDA approved it as half of a mixture with droperidol, called Innovar. Janssen’s company developed more than 80 drugs.",
  sources: ["hektJanssen", "etom", "comer"]
},
{
  id: "harrison", name: "Gaisford Harrison", life: "1926 to 2003", born: 1926, died: 2003, country: "South Africa", base: "ZA",
  one: "Gaisford Harrison found that dantrolene treats malignant hyperthermia in pigs.",
  body: "He finished his training in Britain in 1955 and spent his career at the University of Cape Town. Some of his Landrace pigs developed [[slang|malignant hyperthermia]] under anesthesia. They gave researchers the first animal in which to study the condition. He then tried [[drug-dantrolene|dantrolene]]. His university says it cut deaths from 70% or 80% of attacks to almost none.\n\nHe also studied [[mortality|deaths under anesthesia]] over 30 years and recorded how much safer it became. He led the department from 1981 until he retired in 1987. See also [[case-melbourne|the student in Melbourne]], whose case was the first to be described.",
  sources: ["uctHarrison", "mhausDen"]
},
{
  id: "pierce", name: "Ellison “Jeep” Pierce", life: "Died 2011, aged 82", born: 1928, died: 2011, country: "United States", base: "US",
  one: "Ellison Pierce founded the Anesthesia Patient Safety Foundation and was its first president.",
  body: "He said that he became interested in patient safety in 1962. Later the 18-year-old daughter of a friend was the patient in an anesthetic accident. At the time he led anesthesia at the New England Deaconess Hospital.\n\nOn April 22, 1982, the ABC program 20/20 reported on [[mortality|deaths under anesthesia]]. The American Society of Anesthesiologists then set up a committee on patient safety. The idea for a foundation came to him after a symposium in Boston on preventable deaths. Malpractice insurers later opened their files to a study of closed claims. He died on April 3, 2011. The foundation later published the history of [[drug-sugammadex|sugammadex]] that this site cites.",
  sources: ["apsfPierce", "apsfSug"]
},
{
  id: "eger", name: "Edmond Eger II", life: "1930 to 2017", born: 1930, died: 2017, country: "United States", base: "US",
  one: "Edmond Eger gave anesthesia a standard way to compare the strength of inhaled drugs.",
  body: "He was born in Chicago on September 3, 1930, and joined the University of California, San Francisco, in 1960. In 1963 he and Giles Merkel published a way to find doses of two inhaled drugs that are equally strong. In 1965 he and two colleagues proposed one measure for all of them, [[slang|MAC]], the minimum alveolar concentration. It is the amount of gas in the lungs that stops half of patients from moving.\n\nHe worked on early studies in people of [[drug-isoflurane|isoflurane]], [[drug-sevoflurane|sevoflurane]] and [[drug-desflurane|desflurane]]. In his last two decades of research he tried to find out how inhaled anesthetics work. He died on August 26, 2017.",
  sources: ["lEger", "ucsfEger", "merkel63", "mac65"]
},
{
  id: "aoyagi", name: "Takuo Aoyagi", life: "1936 to 2020", born: 1936, died: 2020, country: "Japan", base: "JP",
  one: "Takuo Aoyagi worked out the principle of the pulse oximeter in Japan.",
  body: "He worked in research at the Tokyo company Nihon Kohden. He wanted to measure how much blood the heart pumps, without a needle in an artery. The pulse disturbed his readings, so he found a way to cancel it. That led him to a way to read the oxygen in arterial blood from the pulse itself. He published it in Japanese in 1974. Nihon Kohden sold it as an ear oximeter.\n\nAnother company, Nellcor, made the [[kit-oximeter|pulse oximeter]] common after 1983. The American standard of 1986 encouraged pulse oximetry and the [[kit-capnograph|capnograph]], and the version of 1989 required the oximeter. Aoyagi died on April 18, 2020.",
  sources: ["aoyagi", "apsfCap"]
},
{
  id: "glen", name: "John (Iain) Glen", life: "Dates not found", born: 1940, country: "Scotland", base: "GB",
  one: "Iain Glen was the vet who developed propofol at ICI.",
  body: "He grew up on the island of Arran and qualified as a vet in Glasgow in 1963. He taught veterinary anesthesia from 1965 and joined ICI in 1972. In 1973 he showed that [[drug-propofol|propofol]] worked in animals.\n\nThe first version was dissolved in a castor oil product, as [[drug-althesin|Althesin]] was. In 1979, with doubts about that version, a company meeting voted by five to four to carry on. His team turned the drug into an emulsion of soybean oil. Britain approved it in 1986 and the United States in 1989. Glen received a Lasker Award in 2018.",
  sources: ["las", "glenBio", "glenEssay"]
},
{
  id: "brain", name: "Archie Brain", life: "Born 1942", born: 1942, country: "Britain, born in Japan", base: "GB",
  one: "Archie Brain invented the laryngeal mask.",
  body: "He was born in Kobe, Japan, to parents who were diplomats. He worked in the Netherlands and the Seychelles before he returned to Britain in 1980. To learn the shape of the throat, he poured plaster over specimens from post mortems. He finished the first [[kit-lma|laryngeal mask]] at his home in London in 1981. He kept the first masks in his car for six weeks before he dared to use one.\n\nThe manufacturer Portex was not interested. A businessman, whom Brain remembers meeting in about 1983, backed him, and the mask went on sale in Britain in 1988. It is now used beside the [[kit-cuff|cuffed tube]].",
  sources: ["brainOral"]
}
];

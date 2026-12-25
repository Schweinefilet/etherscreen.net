// People. Same rules as drugs.js: link with [[id|text]], list sources by key, no claim without one.
//   life     dates as a reader should see them
//   born     a year, used only for sorting
//   disagree optional, for when the sources contradict each other
const PEOPLE = [
{
  id: "hanaoka", name: "Hanaoka Seishu", life: "1760 to 1835", born: 1760, country: "Japan",
  one: "Hanaoka Seishu removed a breast tumor under general anesthesia on October 13, 1804.",
  body: "He spent almost 20 years on a drinkable anesthetic, [[drug-tsusensan|tsusensan]], and his wife was among the first people he tried it on. On October 13, 1804, he used it to remove a breast tumor, and he went on to do more than 150 of those operations. Boston held its famous demonstration 42 years later. Japan was closed, so news of his work barely left.",
  sources: ["izuo", "hektHanaoka", "wlm"]
},
{
  id: "long", name: "Crawford Long", life: "1815 to 1878", born: 1815, died: 1878, country: "United States", base: "US",
  one: "Crawford Long gave ether for surgery in 1842 and published his account in 1849.",
  body: "He was born in Danielsville, Georgia, and studied medicine in Lexington, Kentucky. In 1841 he took over a country practice in Jefferson, Georgia. He and his friend James Venable had both sniffed [[drug-ether|ether]] for fun at parties. On March 30, 1842, he removed a tumor from Venable’s neck while Venable was under ether.\n\n[[person-morton|William Morton]] gave his public demonstration in Boston four years later. Long waited seven years to publish. He died on June 16, 1878, shortly after he had helped to deliver a baby.",
  sources: ["siLong", "georgiaLong", "changEther"]
},
{
  id: "wells", name: "Horace Wells", life: "1815 to 1848", born: 1815, country: "United States",
  one: "Horace Wells was a Hartford dentist who had his own tooth pulled under nitrous oxide in 1844.",
  body: "A Hartford dentist who saw a [[drug-nitrous|nitrous oxide]] show on December 10, 1844, and had his own tooth pulled under the gas the next day. In January 1845 he demonstrated it in Boston. The patient groaned, the crowd called it humbug, and the patient said afterwards that he had felt almost nothing. His former partner [[person-morton|Morton]] was paying attention. Wells died in New York at 33.",
  sources: ["lhWells", "wlm", "asa"],
  disagree: "The Smithsonian ends the partnership with Morton in the fall of 1843. The Linda Hall Library says 1844."
},
{
  id: "morton", name: "William T. G. Morton", life: "1819 to 1868 or 1869", born: 1819, died: 1869, country: "United States", base: "US",
  one: "William Morton gave ether in public at Massachusetts General Hospital on October 16, 1846.",
  body: "He was born in Charlton, Massachusetts, on August 9, 1819. His partnership with the dentist [[person-wells|Horace Wells]] lost money and ended. In March 1844 he began to study medicine with the chemist Charles Jackson. The surgeon John Collins Warren invited him to show his discovery at the hospital.\n\nA patent followed on November 12, 1846, with the drug called [[slang|Letheon]]. He and Jackson did not say that the drug was [[drug-ether|ether]], but that soon came out. Two bills in Congress would have paid $200,000 for the discovery, and neither passed.",
  disagree: "The Smithsonian’s guide to his papers dates his death to July 15, 1869. The Science Museum in London gives 1868.",
  sources: ["changEther", "siMorton", "smgMorton"]
},
{
  id: "simpson", name: "James Young Simpson", life: "1811 to 1870", born: 1811, country: "Scotland",
  one: "James Young Simpson was the Edinburgh obstetrician who introduced chloroform in 1847.",
  body: "On November 4, 1847, the Edinburgh obstetrician tried [[drug-chloroform|chloroform]] on himself and his guests. Within days he was using it on patients. The story goes that he then beat back the clergy, who thought childbirth ought to hurt. One doctor who went back through the story in the BMJ decided that Simpson had made up the objections himself, and then demolished them.",
  sources: ["asa", "embSimpson", "dalrymple"]
},
{
  id: "snow", name: "John Snow", life: "1813 to 1858", born: 1813, died: 1858, country: "England", base: "GB",
  one: "John Snow gave anesthetics for a living and traced how cholera spreads.",
  body: "Snow came from York and was apprenticed to a surgeon and apothecary in Newcastle. After he saw [[drug-ether|ether]] demonstrated in London, he designed an inhaler that controlled how much the patient breathed. His book on ether came out in 1847. On April 7, 1853, he gave [[drug-chloroform|chloroform]] to Queen Victoria during the birth of Prince Leopold.\n\nDuring a cholera outbreak, a London parish took the handle off the Broad Street water pump after he presented his findings. He recorded more than 5,000 anesthetics in 12 years. He died of a stroke in June 1858, at 45.",
  sources: ["ramsaySnow", "asa", "hektSnow"]
},
{
  id: "magaw", name: "Alice Magaw", life: "1860 to 1928", born: 1860, died: 1928, country: "United States", base: "US",
  one: "Alice Magaw was a nurse who gave the anesthetics for the Mayo brothers.",
  body: "She trained as a nurse at the Chicago Women’s Hospital and graduated in 1889. From 1893 to 1900 she was the only anesthetist for Charles and William Mayo in Rochester, Minnesota. Her method was [[drug-ether|ether]], dripped onto an open mask. She described it in five papers between 1899 and 1906.\n\nThe Mayo Clinic credits her with 14,000 anesthetics and no death from any of them. Charles Mayo called her the Mother of Anesthesia. In 1899 [[person-herb|Isabella Herb]] became the first physician to give anesthetics at the clinic. In 1908 Magaw married George Kessel, a surgeon in Cresco, Iowa.",
  sources: ["mayoMagaw", "strickland"]
},
{
  id: "koller", name: "Carl Koller", life: "1857 to 1944", born: 1857, country: "Austria, then United States",
  one: "Carl Koller showed in 1884 that cocaine numbs the eye.",
  body: "In September 1884 he showed that [[drug-cocaine|cocaine]] numbs the eye. He could not get to the Heidelberg meeting, so a friend read the paper for him. Sigmund Freud had noted the numbing too, and moved on, and regretted it in print later. In January 1885 Koller fought a duel over an antisemitic insult. Vienna was finished for him after that. He was in New York by 1888.",
  sources: ["wlm", "bdj", "lKoller"]
},
{
  id: "bier", name: "August Bier", life: "1861 to 1949", born: 1861, country: "Germany",
  one: "August Bier gave the first spinal anesthetic with cocaine in Kiel in 1898.",
  body: "He put [[drug-cocaine|cocaine]] around a patient’s spinal cord in Kiel on August 16, 1898. Eight days later he and his assistant, August Hildebrandt, tried it on each other. The syringe did not fit the needle, so Bier leaked spinal fluid and felt everything. Hildebrandt’s worked. To make sure, Bier hit him in the shin with an iron hammer. They went to dinner, with wine and cigars. Bier then spent nine days in bed, because he could not stand up without feeling ill.",
  sources: ["bier", "wlm"]
},
{
  id: "herb", name: "Isabella Herb", life: "about 1863 to 1943", born: 1863, country: "United States",
  one: "Isabella Herb was the first physician anesthetist at the Mayo Clinic.",
  body: "She became the Mayo Clinic’s first physician anesthetist in November 1899, then ran anesthesia at Rush and Presbyterian in Chicago from 1909. In 1917 she published “A new anesthetic shield” in JAMA. It was a new design for the [[kit-screen|ether screen]]. In March 1923 she gave the first surgical anesthetics with ethylene and oxygen, three days after seeing it demonstrated. Ethylene explodes, so everything that moved in the room, people included, was grounded to the hospital water pipes. She was president of the American Association of Anesthetists in 1922.",
  sources: ["strickland", "wlmHerb", "wlm"]
},
{
  id: "waters", name: "Ralph Waters", life: "1883 to 1979", born: 1883, died: 1979, country: "United States", base: "US",
  one: "Ralph Waters set up a separate department of anesthesiology at the University of Wisconsin in 1927.",
  body: "His training program in Madison took three years. [[person-apgar|Virginia Apgar]] was one of his trainees. Torsten Gordh was another, and went on to run the first trials of [[drug-lidocaine|lidocaine]] in Stockholm. At least 27 of the department’s former trainees became heads of departments themselves.\n\nWaters gave [[drug-cyclopropane|cyclopropane]] to his first patient in August 1930. On March 8, 1934, he used [[drug-thiopental|thiopental]] to start an anesthetic. In 1947 he tried to bring back [[drug-chloroform|chloroform]] and failed.",
  sources: ["mcgoldrick", "lakar", "gavrusCyclo", "asa", "wawersik"]
},
{
  id: "guedel", name: "Arthur Guedel", life: "1883 to 1956", born: 1883, country: "United States",
  one: "Arthur Guedel charted the signs of ether depth and designed an airway that carries his name.",
  body: "In the First World War he taught nurses and orderlies to give [[drug-ether|ether]], then rode a motorcycle around six hospitals to check on them. They needed something simple to go by, so he drew up a chart of eye signs and published it in 1920. The curved airway in every crash cart carries his name. He also helped to develop the [[kit-cuff|cuffed tube]].",
  sources: ["ucsfGuedel", "wlmGuedel", "lGuedel", "wlm"]
},
{
  id: "magill", name: "Ivan Magill", life: "1888 to 1986", born: 1888, died: 1986, country: "Northern Ireland, then England", base: "GB",
  one: "Ivan Magill developed breathing tubes for facial surgery after the First World War.",
  body: "He was born in Larne, in County Antrim, and graduated in Belfast in 1913. In 1919 he joined a hospital for facial and jaw injuries at Sidcup, in Kent. The drugs they had were [[drug-chloroform|chloroform]], [[drug-ether|ether]], ethyl chloride and nitrous oxide. The surgeon Harold Gillies asked him to find a way to get the anesthetic gas out of the patient’s airway. Magill chose rubber tubes, because rubber did not injure the throat.\n\nHe designed forceps for guiding the tubes in 1920 and a laryngoscope in 1926. His breathing circuit was on every British anesthetic machine for more than 50 years. For chest surgery he came to prefer [[drug-cyclopropane|cyclopropane]], and called it a godsend. He was knighted in 1960. He gave his last anesthetic at 84.",
  sources: ["mclachlan"]
},
{
  id: "griffith", name: "Harold Griffith and Enid Johnson", life: "Griffith 1894 to 1985, Johnson 1909 to 2001", born: 1894, country: "Canada",
  one: "Harold Griffith and Enid Johnson used curare during an operation in Montreal in 1942.",
  body: "On January 23, 1942, in Montreal, a young man had his appendix out with [[drug-curare|curare]] on board. It let him relax without being pushed dangerously deep. Griffith became the first president of the Canadian society in 1943. Johnson, the resident who gave the injection, is often left out of the account. She moved to Cape Breton, where the hospital told her she could not use curare because it was too dangerous.",
  sources: ["casGriffith", "mcgJohnson", "asa", "wlm"]
},
{
  id: "macintosh", name: "Robert Macintosh", life: "1897 to 1989", born: 1897, country: "New Zealand, then England",
  one: "Robert Macintosh held the first chair of anesthetics outside the United States, at Oxford.",
  body: "Born Rewi Rawhiti in Timaru, he became Robert later. He was shot down over France in 1917 and tried several times to escape. He played golf with Lord Nuffield, who made cars and money. Nuffield would not pay for Oxford’s new medical chairs unless one was for anesthesia, and in 1937 Macintosh became the first professor of it outside the United States. The curved [[kit-blade|laryngoscope blade]] followed in 1943. He was knighted in 1955.",
  sources: ["rcoaMac", "rcsMac", "wlmMac"],
  disagree: "He died in August 1989. The surgeons’ college says the 23rd and the anaesthetists’ college says the 28th."
},
{
  id: "apgar", name: "Virginia Apgar", life: "1909 to 1974", born: 1909, died: 1974, country: "United States", base: "US",
  teachers: ["waters"],
  one: "Virginia Apgar was the anesthesiologist who devised the newborn score that carries her name.",
  body: "She wanted to be a surgeon, but the chair of surgery at Columbia, Alan Whipple, discouraged her. She trained in anesthesia at the University of Wisconsin, under [[person-waters|Ralph Waters]], and at Bellevue Hospital. Waters was then introducing [[drug-cyclopropane|cyclopropane]]. In 1938 she returned to Columbia to run its new division of anesthesia. In 1949 she became the first woman to be a full professor at its medical school.\n\nShe presented her score for newborns in 1952. It gives zero, one or two points each for heart rate, breathing, muscle tone, reflexes and color. From 1959 she directed research on birth defects at the March of Dimes. She died in August 1974.",
  sources: ["apc", "apg", "mcgoldrick", "gavrusCyclo"]
},
{
  id: "smith", name: "Scott Smith", life: "Dates wanted", born: 1911, country: "United States",
  one: "Scott Smith was paralyzed with curare while awake in 1946 to show that it does not dull the mind.",
  body: "Some doctors thought [[drug-curare|curare]] might also dull the mind. On January 10, 1946, in Salt Lake City, colleagues gave the 34-year-old enough to stop every muscle, including the ones he breathed with. They ventilated him. He stayed fully conscious, remembered all of it, and dictated his notes once [[drug-neostigmine|neostigmine]] gave him his voice back. The paper came out in January 1947. In 1955 he became president of the American Society of Anesthesiologists.",
  sources: ["smith", "cur", "wlmSmith"]
},
{
  id: "ibsen", name: "Bjørn Ibsen", life: "1915 to 2007", born: 1915, country: "Denmark",
  one: "Bjørn Ibsen treated polio patients in Copenhagen in 1952 with a tube in the windpipe and air pushed in by hand.",
  body: "Copenhagen, August 27, 1952. [[case-ebert|Vivi Ebert]], 12, was dying of polio. He had a tube put in her windpipe, squeezed air in by hand, and she lived. About 200 medical students at a time then squeezed bags in shifts for the rest, about 1,500 of them before it was over. Deaths among the sickest fell from 87% to 11% by the following March. Intensive care grew out of that ward.",
  sources: ["ibs", "cph", "asa"]
},
{
  id: "janssen", name: "Paul Janssen", life: "1926 to 2003", born: 1926, died: 2003, country: "Belgium", base: "BE",
  one: "Paul Janssen founded the company that made fentanyl and etomidate.",
  body: "He qualified as a doctor at Ghent in 1951. His father, also a doctor, imported and sold medicines. In 1960 Paul Janssen made [[drug-fentanyl|fentanyl]]. He expected a stronger and more selective drug to be safer than [[drug-morphine|morphine]]. His company’s other drugs for anesthesia include droperidol and [[drug-etomidate|etomidate]].\n\nThe American anesthesiologist Robert Dripps opposed approval of fentanyl, because it was strong and could be abused. In 1968 the FDA approved it as half of a mixture with droperidol, called Innovar. Janssen’s company developed more than 80 drugs.",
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
  body: "He was born in Chicago on September 3, 1930, and joined the University of California, San Francisco, in 1960. In 1963 he and Giles Merkel published the first paper on [[slang|MAC]], the minimal anesthetic concentration. They measured how much gas had to be in the lungs to stop a dog from moving. The drug they studied was halopropane, which was later dropped.\n\nHe helped to develop [[drug-isoflurane|isoflurane]], [[drug-sevoflurane|sevoflurane]] and [[drug-desflurane|desflurane]]. In his last two decades of research he tried to find out how inhaled anesthetics work. A former colleague wrote that the question is still open. He died on August 26, 2017.",
  sources: ["csaEger", "ucsfEger", "snaccEger"]
},
{
  id: "aoyagi", name: "Takuo Aoyagi", life: "1936 to 2020", born: 1936, country: "Japan",
  one: "Takuo Aoyagi worked out the principle of the pulse oximeter in Japan.",
  body: "In 1972, at Nihon Kohden, he was trying to measure blood flow by shining light through an ear. The pulse kept spoiling the reading. He worked out how to cancel it, and saw that the thing he was canceling could tell him how much oxygen the arteries carried. He published in 1974, in Japanese. His company’s version never went on sale, and rivals built the [[kit-oximeter|pulse oximeter]] that everyone knows. The credit reached him in the 1980s, when John Severinghaus told the Americans whose idea it was.",
  sources: ["aoyagi", "jst", "ieee"]
},
{
  id: "glen", name: "John (Iain) Glen", life: "Dates not found", born: 1940, country: "Scotland", base: "GB",
  one: "Iain Glen was the vet who developed propofol at ICI.",
  body: "He grew up on the island of Arran and qualified as a vet in Glasgow in 1963. He taught veterinary anesthesia from 1965 and joined ICI in 1972. In 1973 he showed that [[drug-propofol|propofol]] worked in animals.\n\nThe first version was dissolved in a castor oil product, as [[drug-althesin|Althesin]] was. When that version failed, a company meeting voted by five to four to carry on. His team turned the drug into an emulsion of soybean oil. Britain approved it in 1986 and the United States in 1989. Glen received a Lasker Award in 2018.",
  sources: ["las", "glenBio", "jci"]
},
{
  id: "brain", name: "Archie Brain", life: "Born 1942", born: 1942, country: "Britain, born in Japan", base: "GB",
  one: "Archie Brain invented the laryngeal mask.",
  body: "He was born in Kobe, Japan, to parents who were diplomats. He worked in the Netherlands and the Seychelles before he returned to Britain in 1980. To learn the shape of the throat, he poured plaster over specimens from post mortems. He finished the first [[kit-lma|laryngeal mask]] at his home in London in 1981. He kept the first masks in his car for six weeks before he dared to use one.\n\nThe manufacturer Portex was not interested. A businessman, whom Brain remembers meeting in about 1983, backed him, and the mask went on sale in Britain in 1988. It is now used beside the [[kit-cuff|cuffed tube]].",
  sources: ["brainOral"]
}
];

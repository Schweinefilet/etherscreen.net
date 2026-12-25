// People. Same rules as drugs.js: link with [[id|text]], list sources by key, no claim without one.
//   life     dates as a reader should see them
//   born     a year, used only for sorting
//   disagree optional, for when the sources contradict each other
const PEOPLE = [
{
  id: 'hanaoka', name: 'Hanaoka Seishu', life: '1760 to 1835', born: 1760, country: 'Japan',
  one: 'Operated under general anesthesia in 1804.',
  body: 'He spent almost 20 years on a drinkable anesthetic, [[drug-tsusensan|tsusensan]], and his wife was among the first people he tried it on. On October 13, 1804, he used it to remove a breast tumor, and he went on to do more than 150 of those operations. Boston held its famous demonstration 42 years later. Japan was closed, so news of his work barely left.',
  sources: ['izuo', 'hektHanaoka', 'wlm']
},
{
  id: 'long', name: 'Crawford Long', life: '1815 to 1878', born: 1815, country: 'United States',
  one: 'Did it first. Forgot to mention it.',
  body: 'He knew [[drug-ether|ether]] from parties, where the guests bruised themselves and felt nothing. On March 30, 1842, in Jefferson, Georgia, he gave it to James Venable and cut a growth off his neck. He published in 1849, three years after [[person-morton|Morton]] had become famous, and explained that he had wanted more cases first. Lesson: write it up.',
  sources: ['wlm', 'asa', 'siLong']
},
{
  id: 'wells', name: 'Horace Wells', life: '1815 to 1848', born: 1815, country: 'United States',
  one: 'Right idea, wrong audience.',
  body: 'A Hartford dentist who saw a [[drug-nitrous|nitrous oxide]] show on December 10, 1844, and had his own tooth pulled under the gas the next day. In January 1845 he demonstrated it in Boston. The patient groaned, the crowd called it humbug, and the patient said afterwards that he had felt almost nothing. His former partner [[person-morton|Morton]] was paying attention. Wells died in New York at 33.',
  sources: ['lhWells', 'wlm', 'asa'],
  disagree: 'The Smithsonian ends the partnership with Morton in the fall of 1843. The Linda Hall Library says 1844.'
},
{
  id: 'morton', name: 'William T. G. Morton', life: '1819 to 1868', born: 1819, country: 'United States',
  one: 'October 16, 1846.',
  body: 'A dentist who gave [[drug-ether|ether]] to Edward Gilbert Abbott at Massachusetts General Hospital in front of people who mattered. That date is still World Anaesthesia Day. He then patented it with the chemist Charles Jackson under the name [[slang|Letheon]] and tried to hide what was in it. It did not stay hidden. Friends in Congress brought two bills to pay him $200,000, and neither passed.',
  sources: ['wlm', 'asa', 'siMorton'],
  disagree: 'The Wood Library-Museum puts his death in 1868. The Smithsonian’s guide to his papers says July 1869.'
},
{
  id: 'simpson', name: 'James Young Simpson', life: '1811 to 1870', born: 1811, country: 'Scotland',
  one: 'Drugged his own dinner party.',
  body: 'On November 4, 1847, the Edinburgh obstetrician tried [[drug-chloroform|chloroform]] on himself and his guests. Within days he was using it on patients. The story goes that he then beat back the clergy, who thought childbirth ought to hurt. One doctor who went back through the story in the BMJ decided that Simpson had made up the objections himself, and then demolished them.',
  sources: ['asa', 'embSimpson', 'dalrymple']
},
{
  id: 'snow', name: 'John Snow', life: '1813 to 1858', born: 1813, country: 'England',
  one: 'The cholera man had a day job.',
  body: 'Epidemiologists claim him for the pump. He earned his living giving anesthetics. He built an ether inhaler in 1847 with a water bath to control the vapor, and gave [[drug-chloroform|chloroform]] to Queen Victoria for two births, on April 7, 1853, and April 14, 1857.',
  sources: ['wlm', 'asa', 'lSnow']
},
{
  id: 'magaw', name: 'Alice Magaw', life: '1860 to 1928', born: 1860, country: 'United States',
  one: 'Fourteen thousand anesthetics. No deaths.',
  body: 'She was a nurse, and she gave the anesthetics for the Mayo brothers. She published her cases between 1899 and 1906, and the last count was 14,000 without a death from the anesthetic. Her method was [[drug-ether|ether]], one drop at a time, on an open mask. Charles Mayo called her the Mother of Anesthesia.',
  sources: ['mayoMagaw']
},
{
  id: 'koller', name: 'Carl Koller', life: '1857 to 1944', born: 1857, country: 'Austria, then United States',
  one: 'Beat Freud to it.',
  body: 'In September 1884 he showed that [[drug-cocaine|cocaine]] numbs the eye. He could not get to the Heidelberg meeting, so a friend read the paper for him. Sigmund Freud had noted the numbing too, and moved on, and regretted it in print later. In January 1885 Koller fought a duel over an antisemitic insult. Vienna was finished for him after that. He was in New York by 1888.',
  sources: ['wlm', 'bdj', 'lKoller']
},
{
  id: 'bier', name: 'August Bier', life: '1861 to 1949', born: 1861, country: 'Germany',
  one: 'Gave the first spinal, then had one.',
  body: 'He put [[drug-cocaine|cocaine]] around a patient’s spinal cord in Kiel on August 16, 1898. Eight days later he and his assistant, August Hildebrandt, tried it on each other. The syringe did not fit the needle, so Bier leaked spinal fluid and felt everything. Hildebrandt’s worked. To make sure, Bier hit him in the shin with an iron hammer. They went to dinner, with wine and cigars. Bier then spent nine days in bed, because he could not stand up without feeling ill.',
  sources: ['bier', 'wlm']
},
{
  id: 'herb', name: 'Isabella Herb', life: 'about 1863 to 1943', born: 1863, country: 'United States',
  one: 'Built a better ether screen.',
  body: 'She became the Mayo Clinic’s first physician anesthetist in November 1899, then ran anesthesia at Rush and Presbyterian in Chicago from 1909. In 1917 she published “A new anesthetic shield” in JAMA. It was a new design for the [[kit-screen|ether screen]]. In March 1923 she gave the first surgical anesthetics with ethylene and oxygen, three days after seeing it demonstrated. Ethylene explodes, so everything that moved in the room, people included, was grounded to the hospital water pipes. She was president of the American Association of Anesthetists in 1922.',
  sources: ['strickland', 'wlmHerb', 'wlm']
},
{
  id: 'waters', name: 'Ralph Waters', life: '1883 to 1979', born: 1883, country: 'United States',
  one: 'Turned a chore into a department.',
  body: 'He arrived at Wisconsin in 1927 and built the first academic anesthesiology department. He brought in [[drug-cyclopropane|cyclopropane]] and was there at the start of [[drug-thiopental|thiopental]]. His trainees called themselves the [[slang|Aqualumni]]. [[person-apgar|Virginia Apgar]], Torsten Gordh and Emery Rovenstine were all among them, and between them they started a good share of everyone else’s departments.',
  sources: ['wlmTree', 'asa', 'wlm']
},
{
  id: 'guedel', name: 'Arthur Guedel', life: '1883 to 1956', born: 1883, country: 'United States',
  one: 'Read the depth of sleep in the eyes.',
  body: 'In the First World War he taught nurses and orderlies to give [[drug-ether|ether]], then rode a motorcycle around six hospitals to check on them. They needed something simple to go by, so he drew up a chart of eye signs and published it in 1920. The curved airway in every crash cart carries his name. He is also half of the reason a dog called Airway spent an hour under water. See the [[kit-cuff|cuffed tube]].',
  sources: ['ucsfGuedel', 'wlmGuedel', 'lGuedel', 'wlm']
},
{
  id: 'magill', name: 'Ivan Magill', life: '1888 to 1986', born: 1888, country: 'Northern Ireland, then England',
  one: 'Made room for the surgeon in the face.',
  body: 'After the First World War he and Stanley Rowbotham worked at Sidcup, where Harold Gillies was rebuilding soldiers’ faces. A mask on a face is no use when the face is the operation, so they worked out how to put a tube in the windpipe instead, and he designed much of the plumbing that went with it. He gave his last anesthetic at 84.',
  sources: ['rcoaMagill']
},
{
  id: 'griffith', name: 'Harold Griffith and Enid Johnson', life: 'Griffith 1894 to 1985, Johnson 1909 to 2001', born: 1894, country: 'Canada',
  one: 'Put arrow poison to work.',
  body: 'On January 23, 1942, in Montreal, a young man had his appendix out with [[drug-curare|curare]] on board. It let him relax without being pushed dangerously deep. Griffith became the first president of the Canadian society in 1943. Johnson, the resident who gave the injection, usually gets left out of the sentence. She moved to Cape Breton, where the hospital told her she could not use curare because it was too dangerous.',
  sources: ['casGriffith', 'mcgJohnson', 'asa', 'wlm']
},
{
  id: 'macintosh', name: 'Robert Macintosh', life: '1897 to 1989', born: 1897, country: 'New Zealand, then England',
  one: 'The blade came by accident. The job came by way of golf.',
  body: 'Born Rewi Rawhiti in Timaru, he became Robert later. He was shot down over France in 1917 and tried several times to escape. He played golf with Lord Nuffield, who made cars and money. Nuffield would not pay for Oxford’s new medical chairs unless one was for anesthesia, and in 1937 Macintosh became the first professor of it outside the United States. The curved [[kit-blade|laryngoscope blade]] followed in 1943. He was knighted in 1955.',
  sources: ['rcoaMac', 'rcsMac', 'wlmMac'],
  disagree: 'He died in August 1989. The surgeons’ college says the 23rd and the anaesthetists’ college says the 28th.'
},
{
  id: 'apgar', name: 'Virginia Apgar', life: '1909 to 1974', born: 1909, country: 'United States',
  one: 'The score is an anesthesiologist’s work.',
  body: 'In 1949 she became the first woman named full professor at Columbia’s medical school. She presented her newborn score in 1952 and published it in 1953: heart rate, breathing, tone, reflexes and color, zero to two each. It gave delivery rooms a reason to look at the baby.',
  sources: ['apg', 'apc', 'asa']
},
{
  id: 'smith', name: 'Scott Smith', life: 'Dates wanted', born: 1911, country: 'United States',
  one: 'Had himself paralyzed, awake, to settle a bet with biology.',
  body: 'Some doctors thought [[drug-curare|curare]] might also dull the mind. On January 10, 1946, in Salt Lake City, colleagues gave the 34-year-old enough to stop every muscle, including the ones he breathed with. They ventilated him. He stayed fully conscious, remembered all of it, and dictated his notes once [[drug-neostigmine|neostigmine]] gave him his voice back. The paper came out in January 1947. In 1955 he became president of the American Society of Anesthesiologists.',
  sources: ['smith', 'cur', 'wlmSmith']
},
{
  id: 'ibsen', name: 'Bjørn Ibsen', life: '1915 to 2007', born: 1915, country: 'Denmark',
  one: 'Two hundred students and a rubber bag.',
  body: 'Copenhagen, August 27, 1952. [[case-ebert|Vivi Ebert]], 12, was dying of polio. He had a tube put in her windpipe, squeezed air in by hand, and she lived. About 200 medical students at a time then squeezed bags in shifts for the rest, about 1,500 of them before it was over. Deaths among the sickest fell from 87% to 11% by the following March. Intensive care grew out of that ward.',
  sources: ['ibs', 'cph', 'asa']
},
{
  id: 'janssen', name: 'Paul Janssen', life: '1926 to 2003', born: 1926, country: 'Belgium',
  one: 'Made the molecule everyone is afraid of.',
  body: 'His father imported medicines. He wanted to discover them, so he set up a research company, and in 1960 it made [[drug-fentanyl|fentanyl]]. It was built for the operating room and it still runs there. His company also gave the specialty [[drug-etomidate|etomidate]].',
  sources: ['hektJanssen', 'comer', 'etom']
},
{
  id: 'harrison', name: 'Gaisford Harrison', life: '1926 to 2003', born: 1926, country: 'South Africa',
  one: 'Saved a breed of pig, and then everyone else.',
  body: 'At the University of Cape Town he kept pigs that got [[slang|malignant hyperthermia]] under anesthesia, much as unlucky humans do. In 1975 he reported that [[drug-dantrolene|dantrolene]] treated them. It has been the treatment ever since.',
  sources: ['uctHarrison', 'mhausDan']
},
{
  id: 'pierce', name: 'Ellison “Jeep” Pierce', life: 'Died 2011, aged 82', born: 1928, country: 'United States',
  one: 'Made a specialty count its own mistakes.',
  body: 'In April 1982 a television program called “The Deep Sleep” told America how many people anesthesia was killing. Most professions would have hired a publicist. Pierce, then first vice president of the American society, started a safety committee, and in 1985 the Anesthesia Patient Safety Foundation. He was its first president. See what happened to the [[mortality|death rates]].',
  sources: ['apsfPierce', 'wlmPierce', 'wlm']
},
{
  id: 'eger', name: 'Edmond Eger II', life: '1930 to 2017', born: 1930, country: 'United States',
  one: 'Gave the gases a common ruler.',
  body: 'In 1963 he described [[slang|MAC]], the minimum alveolar concentration: how much gas keeps half of patients from moving when cut. Before that, comparing two agents was mostly opinion. Every [[drugs|inhaled agent]] since gets a MAC.',
  sources: ['wlm', 'lEger']
},
{
  id: 'aoyagi', name: 'Takuo Aoyagi', life: '1936 to 2020', born: 1936, country: 'Japan',
  one: 'The noise was the signal.',
  body: 'In 1972, at Nihon Kohden, he was trying to measure blood flow by shining light through an ear. The pulse kept spoiling the reading. He worked out how to cancel it, and saw that the thing he was canceling could tell him how much oxygen the arteries carried. He published in 1974, in Japanese. His company’s version never went on sale, and rivals built the [[kit-oximeter|pulse oximeter]] that everyone knows. The credit reached him in the 1980s, when John Severinghaus told the Americans whose idea it was.',
  sources: ['aoyagi', 'jst', 'ieee']
},
{
  id: 'glen', name: 'John (Iain) Glen', life: 'Dates wanted', born: 1940, country: 'Scotland',
  one: 'A vet found propofol.',
  body: 'He qualified in Glasgow in 1963, taught veterinary anesthesia, and joined ICI in 1972. [[drug-propofol|Propofol]] turned up early, in 1973, and then the solvent failed and the company nearly dropped it. He argued for it, reformulated it and argued again. He won a Lasker in 2018.',
  sources: ['las', 'jci', 'glenBio']
},
{
  id: 'brain', name: 'Archie Brain', life: 'Born 1942', born: 1942, country: 'Britain, born in Japan',
  one: 'Built hundreds of masks to get one right.',
  body: 'He wanted something kinder than a tube and less trouble than a mask, and got the idea from handling the throats of the dead. The [[kit-lma|laryngeal mask]] took hundreds of prototypes, which he made himself. The first patient had one in 1981, in Ashford, Kent.',
  sources: ['lBrain', 'wlmLma']
}
];

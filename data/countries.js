// Countries. Change entries with tools/entry.mjs, which keeps the evidence in step.
const COUNTRIES = [
{
  id: "nigeria", name: "Nigeria",
  one: "After the civil war a hospital in Enugu began to train nurses to give anesthetics, and nurses from other West African countries came to learn there too.",
  body: `
    General practitioners in colonial hospitals gave [[drug-ether|ether]] and [[drug-chloroform|chloroform]] in Nigeria in the middle of the 20th century, without formal training.
    From 1953 to 1958 Phyllis Edwards led the anesthesia service at the university in Ibadan.
    The first Nigerian to complete a British fellowship in anesthesia, a specialist qualification, was Philip Nwachukwu, who joined the hospital in Ibadan in 1963.

    In 1962 a Nigerian delegation went to the University of Toronto to ask for teachers for a new medical school in Lagos.
    Shirley Fleming was recommended for the job, and she worked in Lagos from 1962 to 1968.
    Two Nigerian doctors who write about this history say that her department was the first in West Africa to train doctors formally in anesthesia after medical school.
    By the late 1960s the country had 11 fully qualified Nigerian anesthesiologists.

    During the civil war [[person-eziashi|Thaddeus Eziashi]] built a portable anesthesia machine for wounded Biafran soldiers.
    In 1971 he and Nwachukwu began a course for nurse anesthetists in Enugu.
    From 1978 nurses from Liberia, Ghana, Sierra Leone, Cameroon and the Gambia could train there too.

    The national society was launched in 1979 and had to be started again in 1992.
    In 2025 its members were still helping to run courses for the people who give anesthesia without being doctors, most of them nurses.
  `,
  disagree: `
    The University of Nigeria says that Eziashi’s machine did not need a supply of oxygen, and the history of 2025 says that it used one.
    That history gives two years for the founding of the society, 1971 and 1979.
  `,
  sources: ["unnEziashi", "wfsaNigeria", "ampoGhana"]
},
{
  id: "ghana", name: "Ghana",
  one: "Nurses give a large share of the anesthetics in Ghana, by an account of 2013, because few doctors do the work.",
  body: `
    A Briton named Graham, who came to the Gold Coast in 1953, was the first doctor to work as an anesthetist at Korle Bu Hospital in Accra.
    The first Ghanaian doctor to give anesthesia in the country, named Tagoe, later went to Sierra Leone.
    Most anesthetics were therefore given by people who were not doctors, at Korle Bu and in the rest of the country.

    In 1963 [[person-oduro|Kofi Oduro]], who had gone to Glasgow to train, became the first Ghanaian with a specialist fellowship in anesthesia.
    He spent more than thirty years in the department.
    Young doctors were sent abroad to train, mainly at the cost of the British government, and from the late 1970s to the 1990s almost none of them came back.

    Before 1970 nurses had only three months of training for this work, mainly on the job.
    A school in Kumasi started again in 1986 with British help, and by 2013 it had trained more than 500 people.
    In 2009 a third school for nurse anesthetists opened, in Accra.
    A survey of the nurses who graduated there from 2011 to 2014 found that 71% of those who answered worked in a hospital with no doctor trained in [[tech-general|anesthesia]].
  `,
  sources: ["ampoGhana", "kybeleGhana"]
},
{
  id: "uganda", name: "Uganda",
  one: "Most of the people who give anesthesia in Uganda are anesthetic officers, who hold a diploma in the subject and are not doctors.",
  body: `
    In 1879 a visitor, Robert Felkin, saw a cesarean section in the kingdom of Bunyoro-Kitara, done by African surgeons on a woman who had been given banana wine.
    The earliest modern operations under anesthesia that are on record were done by the brothers Albert and Jack Cook at Mengo Hospital from 1897.
    By 1901 they did more than 200 a year with [[drug-chloroform|chloroform]].
    Before 1970 surgeons gave the anesthetic themselves, or a medical assistant gave [[drug-ether|ether]] or chloroform on their instructions.

    The health ministry opened a three-year course in 1971 for school leavers with no medical background.
    From 1985 applicants had to be clinical officers, nurses or midwives first.

    George Kityo, who trained in Britain, was the first Ugandan specialist, and he set up the unit at Mulago Hospital in the mid-1970s.
    Makerere University began to train specialists in 1985, with two students.
    By 2022 about a third of the graduates had left the country, most of them for other parts of Africa.

    In 2022 Uganda had 68 specialists and more than 600 others trained to give anesthesia.
    Most of them worked in Kampala and other towns.
    The regional hospital in Gulu, in the north, had gone without a specialist for many years, by a study printed in 2025.
  `,
  sources: ["guluUganda", "bulambaUganda"]
},
{
  id: "south-africa", name: "South Africa",
  one: "The medical council of South Africa decided in 1938 that only doctors and dentists could give anesthetics.",
  body: `
    News of William Morton’s [[drug-ether|ether]] demonstration of October 1846 spread fast, and Cape Town was using ether in April 1847.
    In June of that year Guybon Atherstone gave ether in Grahamstown and took off part of the leg of a deputy sheriff, who said he had felt no pain at all.
    George Daniell came as a doctor in the Anglo-Boer War, and in 1907 the Johannesburg Hospital made him its anesthetist, the country’s first specialist.
    Most anesthetics in his day were given by general practitioners in private homes, with ether or [[drug-chloroform|chloroform]] dripped on a mask.

    Deaths led to a government inquiry in 1936, which wanted trained anesthetists in the hospitals.
    The national society was founded in August 1943, when 26 anesthetists were on the register, three of them women.

    The first professor was O. V. S. Kok in Pretoria in 1959.
    In Cape Town [[person-harrison|Gaisford Harrison]] studied deaths under anesthesia over 30 years, and showed in pigs that [[drug-dantrolene|dantrolene]] controls [[term-malignant-hyperthermia|malignant hyperthermia]], a harmful reaction to anesthetics.
    Joseph Ozinsky was the anesthetist at the first heart transplant, at [[place-groote-schuur|Groote Schuur Hospital]] in 1967.
    In 2022 the country still did not register nurses to give anesthesia on their own.
  `,
  sources: ["gordonSa", "ct6", "nurseSa"]
},
{
  id: "india", name: "India",
  one: "The Nizam, the ruler of Hyderabad, had two commissions study the safety of chloroform, in 1888 and 1889.",
  body: `
    Calcutta Medical College used [[drug-ether|ether]] on March 22, 1847, and [[drug-chloroform|chloroform]] followed in January 1848.
    A few years earlier the surgeon James Esdaile had operated on people in a [[tech-hypnosis|mesmeric trance]] at Hooghly.
    Chloroform stayed in use well into the 20th century because it was cheap and suited the climate.

    The surgeon Edward Lawrie led the first study in Hyderabad, and said that chloroform was safe if the breathing was watched closely.
    [[person-rupa-bai|Rupa Bai Furdoonji]] gave anesthetics in the hospitals of that city from 1889 to 1917.
    Mahatma Gandhi was given chloroform by a doctor named Date in Pune in 1924, for the removal of his appendix.

    The Indian Society of Anaesthesiologists was founded on December 30, 1947.
    For years it met together with the surgeons, and it held its first meeting of its own in Hyderabad in 1965.
    Its journal dates from 1953.
    The degree of MD in anesthesia began at Darbhanga in 1955.
    In 2025 more than 6,000 doctors a year were finishing training in the field.
  `,
  disagree: "One history gives two years for the first diploma course in anesthesia in Bombay, now Mumbai, 1946 and 1952.",
  sources: ["wfsaIndia", "dentHyd", "ijaRupa"]
},
{
  id: "pakistan", name: "Pakistan",
  one: "Pakistan had no department of anesthesia when it became independent in August 1947.",
  body: `
    In the first years major hospitals hired assistant anesthetists, who learned the basics from ear, nose and throat surgeons.
    They used [[drug-ether|ether]] most, and [[tech-spinal|spinal anesthesia]] was popular for operations below the navel.

    [[person-nabi|Rustam Ali Nabi]], who had given anesthetics as an army doctor in Burma, Malaya and Java, began to work in Lahore after independence.
    He founded the first department in the country there, and in 1959 he became its first professor.
    Until 1960 no formal training was on offer in the country, and some assistant anesthetists went to Britain or Denmark for it.
    In 1962 Nabi started a one-year diploma, and the first full fellowship was awarded in 1968.

    Pain-relieving drugs such as [[drug-morphine|morphine]] and [[drug-fentanyl|fentanyl]] have always been hard to get, and the shortage lasts, by a history written in 2025.
    The same history says that few doctors chose anesthesia before the 1990s, and that the field has grown more popular since 2000.
    In 2025 many areas, above all in the smaller provinces, still had too few specialists.
  `,
  sources: ["wfsaPakistan", "manzarNabi"]
},
{
  id: "lebanon", name: "Lebanon",
  one: "In 1954 the American University of Beirut in Lebanon began a two-year course for doctors who wanted to become anesthesiologists.",
  body: `
    George Post, an American missionary surgeon, used [[drug-chloroform|chloroform]] on a dog in a mountain village in 1865, and Lebanese doctors date the start of anesthesia in the country from that day.
    In 1873 he published a book of surgery in Arabic that described its use in patients.
    Before 1922 surgeons or medical students gave the anesthetics.
    Nurses then took over until 1944, and the first of them was Alice Osborn, who came to the American University of Beirut in 1922.

    Veronika Bakamjian became the head of anesthesia at the American University in 1947.
    The university made anesthesia a department of its own in 1958, with [[person-brandstater|Bernard Brandstater]] as its first chairman.
    [[person-baraka|Anis Baraka]] led the department until 2007.

    In the civil war of 1975 to 1990 the hospitals ran short of staff, oxygen and [[drug-nitrous|nitrous oxide]].
  `,
  sources: ["wfsaLebanon", "aubHistory"]
},
{
  id: "colombia", name: "Colombia",
  one: "Colombia’s first school of anesthesia opened in Bogotá in 1946 or 1947, and its first class was six young women.",
  body: `
    On May 24, 1847 Estevan Pardey pulled a tooth in Barranquilla from a patient who had breathed [[drug-ether|ether]] from a machine brought from Jamaica.
    The report was found by Pedro Felipe Ibarra, who had given a talk on the first anesthetic in Colombia in May 2025.
    In 1891 the student Teodoro Castrillón argued that in Bogotá, close to 8,000 feet above the sea, [[drug-chloroform|chloroform]] and ether should be mixed with air or oxygen.

    For a time doctors stopped giving anesthetics, and the work fell mostly to nuns, and not rarely to technicians from outside medicine, such as a hospital’s electrician.
    A nun, Sister María Hermelinda, taught [[person-marin|Juan Marín]], who later founded the school.
    The first group of doctors entered it in 1948.

    The national society was founded on September 23, 1949.
    By 1958 four centers in the country trained doctors in the specialty.

    See also [[country-chile|Chile]].
  `,
  disagree: "A history of 2025 puts the founding of the school in 1946, the year after Marín became head of anesthesia at the hospital, and a biography of him gives March 5, 1947.",
  sources: ["wfsaColombia", "redMarin"]
},
{
  id: "chile", name: "Chile",
  one: "Twenty years passed in Chile between the first operation under chloroform and the next, by a history written by two Chilean anesthesiologists.",
  body: `
    On October 8, 1848 the naval surgeon Francisco Javier Villanueva was called to a hospital in the port of Valparaíso, where a woman of 90 had shattered her arm in a fall.
    He took the arm off while she was under [[drug-chloroform|chloroform]], and a newspaper reported on October 23 that she had felt no pain.
    The two authors do not know who gave the chloroform.
    The next known operation was in 1868, when a surgeon in Concepción took out an ovary under chloroform.

    In 1944 an anesthetic [[case-explosion|exploded]] in a hospital where [[person-frias|Ernesto Frías]] worked.
    The welfare board then set up the first organized course in anesthesia in the country, and he helped to run it.
    He became the first president of the Chilean society of anesthesiology, which dates from October 16, 1946, one hundred years after the [[place-ether-dome|public demonstration of ether]] by William Morton.
  `,
  sources: ["wfsaChile", "alvarezFrias"]
},
{
  id: "papua-new-guinea", name: "Papua New Guinea",
  one: "In 2025 health workers who are not doctors still gave about 80% of the anesthetics in the provincial hospitals of Papua New Guinea.",
  body: `
    The first anesthetic on record in the country killed the patient.
    In September 1871 the Russian scientist Nikolai Miklouho-Maclay gave [[drug-chloroform|chloroform]] to his traveling companion, a Polynesian who was already dying.

    Around 1900 the German colonists trained villagers to assist at operations.
    During the Second World War a dentist, Alan Watson, was one of the main people who gave anesthetics to Australian soldiers along the Kokoda Track.
    From 1967 to 2003 apprentices learned the work in a one-year course.
    A university diploma took its place.

    Himson Mulas was the first specialist anesthetist from the country.
    The university began to train medical specialists in 1974, but nobody graduated in anesthesia until Noel Yaubihi in 1991.
    A short course on treating [[idea-pain|pain]] that was first taught there in 2010 has since run in more than 70 countries.
  `,
  sources: ["wfsaPng"]
},
{
  id: "australia", name: "Australia",
  one: "News of ether took about six months to reach Australia, and in June 1847 it was used in two cities at almost the same time.",
  body: `
    The dentist John Belisario and the surgeon Charles Nathan gave [[drug-ether|ether]] in Sydney, and William Russ Pugh gave it in Launceston, Tasmania.
    [[drug-chloroform|Chloroform]] soon became the main anesthetic, and it stayed in use for many years.

    In 1909 Rupert Hornabrook became the first full-time anesthetist in the country.
    Seven men founded the Australian Society of Anaesthetists in Hobart in 1934, at a meeting arranged by [[person-kaye|Geoffrey Kaye]].
    Melbourne has a [[place-kaye-museum|museum]] that began with his collection.

    New South Wales began to report deaths linked to anesthesia in 1960, in one of the earliest compulsory systems in the world.
    For 2018 to 2020 Australia and New Zealand together counted one such death in about 64,000 anesthetics.
  `,
  sources: ["wfsaAustralia", "kayeFellow", "gk1"]
},
{
  id: "south-korea", name: "South Korea",
  one: "War brought trained anesthesiologists to South Korea, and Korean doctors met them for the first time on a Danish hospital ship and in a Norwegian field hospital.",
  body: `
    The earliest record of [[drug-chloroform|chloroform]] in Korea is in the 1885 report of the country’s first Western hospital, founded that year on the proposal of the American missionary doctor Horace Allen.
    By the 1920s [[drug-ether|ether]] was the main general anesthetic.
    Surgeons or their assistants gave it, because nobody specialized in the work.

    In 1951, during the Korean War, H. S. Parmar, an Indian anesthesiologist with the British Army, held two short courses for Korean army doctors.
    In 1955 Yoo Seung-heon was the first Korean to join the course of the WHO in Copenhagen.

    The Korean Society of Anesthesiology was founded on November 10, 1956, with about 30 people in the room.
    Korea recognized the specialty in 1962 and held the first examinations for it in 1963.
  `,
  sources: ["wfsaKorea"]
},
{
  id: "ethiopia", name: "Ethiopia",
  one: "In 2009 Ethiopia had 11 specialist anesthetists for about 96 million people.",
  body: `
    Most of the people who gave anesthetics then were nurses with four years of training.
    The university in Addis Ababa had started to train doctors in the specialty in 1990.
    Some of the other specialists had trained in Eastern Europe while Ethiopia was communist.
    Between 1991 and 2003 the course took in 31 doctors, and 10 of its graduates moved to other countries.
    The two new doctors who entered it in 2009 were the first in seven years.

    From 2011 anesthetists from a hospital in Bergen, Norway, came in turns to help teach.
    The aim was to train doctors at home, so that they would stay.
    The course includes [[person-ibsen|intensive care]] as well as anesthesia, and residents have practiced [[tech-epidural|epidurals]] on bananas.
    Five more training sites have opened in other hospitals.
    By May 2022 these courses had produced 112 specialists, and 195 more doctors were in training, some of them from Somalia and South Sudan.

    See also [[field-poor-world|anesthesia in the poor world]].
  `,
  sources: ["holmaasEthiopia", "patelEthiopia"]
},
{
  id: "iran", name: "Iran",
  one: "An Austrian teacher at the first modern college in Tehran operated under ether in 1852, by a history written by Iranian doctors.",
  body: `
    The teacher was Jakob Polak, and the college was Dar al-Fonun, founded in 1851.
    In the 1940s a French anesthetist named Boué dripped [[drug-ether|ether]] for the surgeons at Sina Hospital in Tehran.

    Ali Far, an Iranian doctor, went to England to learn anesthesia and came back after he took a diploma there in 1950.
    Tehran University hired him in 1951 as the first anesthesiologist in the country, and he used a machine that he had brought from England.
    Mohammad Esmaeil Tashayod wrote the first Persian reference book on the subject in 1965.

    Training for specialists began in 1960 with three doctors.
    The national society began in 1976.
    Long before all of them [[person-ibn-sina|Ibn Sina]], or Avicenna, who was born in 980, wrote down recipes for anesthesia and for dulling [[idea-pain|pain]] before surgery.

    See also [[country-turkey|Turkey]].
  `,
  sources: ["salimiIran", "azizCanon"]
},
{
  id: "nepal", name: "Nepal",
  one: "In 1985 Nepal had 16 million people and seven Nepali anesthetists, all at two hospitals in Kathmandu.",
  body: `
    That year the Institute of Medicine in Kathmandu and the University of Calgary in Canada started a diploma course in anesthesia for doctors.
    It lasted one year.
    By the end of 1989 it had 19 graduates, and nine of them worked in hospitals outside the capital.
    Hospitals that had not had a trained anesthetist before took them on, and the number of operations there doubled.
    Drugs and equipment were scarce in these hospitals.
    A survey of 1992 found that they often used [[tech-nerve-blocks|regional anesthesia]], drugs given only into a vein, and [[term-vaporizer|vaporizers]] that work by drawing in air.

    The Society of Anesthesiologists of Nepal was formed in 1987.
    A longer course of three years, for a full specialist degree, began in 1996.
    By 2005 the diploma course had trained 43 doctors, and 13 of them had left the country.
    Only two of the 19 who took the longer course had left.
  `,
  sources: ["nepal1991", "nepal2006", "nepal1993"]
},
{
  id: "zambia", name: "Zambia",
  one: "Zambia began to train doctors as anesthesiologists in 2011, and within four years had six times as many.",
  body: `
    At the University Teaching Hospital in Lusaka staff, equipment and drugs were all short in 2006.
    There was no way to train a doctor as an anesthesiologist in the country.
    A partnership of the governments of Britain and Zambia, which began in 2009, changed that.
    A course of four years opened in 2011, with volunteer teachers from Britain and Canada.
    Eight Zambian doctors passed the first year.

    By 2015 the hospital had better monitoring and drugs, and many more cesarean sections were done under [[tech-spinal|spinal anesthesia]].
    The anesthesiologists there had not yet taken charge of treating [[idea-pain|pain]].
    In 2017 people who are not doctors made up about three of every four people trained to give anesthesia.
    In the same year Zambia became the first country in Africa south of the Sahara with a national plan for surgery, childbirth care and anesthesia.
  `,
  sources: ["zambia2013", "zambia2017", "taskZambia"]
},
{
  id: "new-zealand", name: "New Zealand",
  one: "News of [[drug-ether|ether]] reached New Zealand in July 1847, and a patient in Wellington was given it 84 days later.",
  body: `
    The news came by mail, 283 days after the [[place-ether-dome|demonstration in Boston]].
    Sydney and Cape Town had moved faster once they heard.
    Wellington had to wait because the chemicals could not be had.
    On September 27, 1847, a Mr. Marriot gave ether with an inhaler he had made himself, and the colonial surgeon, J. P. Fitzgerald, pulled a tooth.
    The doctor William Purdie brought [[drug-chloroform|chloroform]] with him when he landed in Dunedin in December 1849.

    [[person-macintosh|Robert Macintosh]], later professor of anesthetics at Oxford, was born in Timaru.
    The New Zealand Society of Anaesthetists was formed in 1948.
    Since 1992 the country has shared a college of anesthetists with [[country-australia|Australia]].
  `,
  disagree: "A paper of 1975 puts the first anesthetic in the Wellington jail, and a paper of 2006 by an author of the same name puts it in the new Colonial Hospital.",
  sources: ["newson06", "newson75", "nzsaHist", "lMac", "aaMac", "wfsaAustralia"]
},
{
  id: "turkey", name: "Turkey",
  one: "In Turkey a surgeon and a trainee put a [[term-intubation|breathing tube]] into the windpipe of a patient for the first time in 1949.",
  body: `
    The surgeon Rudolph Nissen brought the first anesthesia machine to the medical school of Istanbul University in 1937, and nobody volunteered to use it.
    Another machine came in 1948 at the request of the surgeon Burhanettin Toker.
    His trainee [[person-sun|Sadi Sun]] was told to run it, and became the first doctor in Turkey to make anesthesia his work.
    In 1950 Toker asked the minister of health to make anesthesiology a specialty of its own.

    In 1955 Wolfgang Wirtinger, from Vienna, opened the first anesthesia clinic in the country, at Haydarpaşa Numune Hospital.
    Turkish anesthesiologists count that year as the official start of the specialty.
    Cemalettin Öner was the first official trainee.

    See also [[country-iran|Iran]].
  `,
  sources: ["tjarSun", "bilkSun"]
},
{
  id: "mexico", name: "Mexico",
  one: "[[drug-ether|Ether]] came to Mexico with the war against the United States in 1847, and the first to give it was Edward Barton, in Veracruz.",
  body: `
    Doctors of both armies used it on the wounded.
    Pablo Martínez del Río and Miguel Jiménez are thought to have been the first Mexican doctors to use it, and they went on to [[drug-chloroform|chloroform]].
    On June 4, 1847, José Matilde Sansores took off a hand under ether at a hospital in Mérida, the first use in Yucatán.
    Ramón Pardo gave the first [[tech-spinal|spinal anesthetic]] in Mexico in Oaxaca on July 25, 1900.

    Five doctors founded a society of anesthetists in Mexico City in 1934, and it calls itself the oldest in Latin America.
    They had no record of the exact day, so they chose November 20.
    The first national congress met in 1946, and the society’s journal began in 1951.
    In 1963 [[person-melman|Estela Melman]] joined the children’s hospital in Mexico City and later replaced its technicians with doctors.
  `,
  sources: ["mexInhal", "mexCollege", "mexSociety", "moyaoMelman"]
},
{
  id: "denmark", name: "Denmark",
  one: "In December 1953 the first intensive care unit in the world opened in Copenhagen, under the anesthesiologist [[person-ibsen|Bjørn Ibsen]].",
  body: `
    The first anesthetic with [[drug-ether|ether]] in Denmark was given in Copenhagen in about the third week of February 1847.
    Anesthesiology was accepted as the country’s twentieth specialty in 1950, and Ibsen was one of the first six specialists a year later.
    In the same year the WHO chose Copenhagen for its courses in anesthesia, which lasted a year.
    By 1961 they had trained 160 doctors from 45 countries.

    When polio filled the [[place-blegdam-hospital|Blegdam Hospital]] in 1952, Ibsen had air pushed by hand into the lungs of patients who could not breathe.
    In April 1953 Ole Secher and [[person-ruben|Henning Ruben]] became the heads of the first independent departments of anesthesia.
    Ruben invented [[kit-self-inflating-bag|the self-inflating bag]] that rescuers use.
  `,
  sources: ["berthelsenDk", "secherNordic", "wfsaKorea", "ibs", "ibsen24", "zorabRuben"]
},
{
  id: "norway", name: "Norway",
  one: "Norway’s first anesthetic with [[drug-ether|ether]] was a trial on a healthy man, on March 4, 1847, at Rikshospitalet in Oslo.",
  body: `
    A letter about ether from the young doctor Peter Winge, who was studying in Paris, had been read to the medical society two weeks before.
    The effect on the healthy man was so strong that the surgeons did not dare to use ether for a leg amputation on a weak patient.
    In early April Frans Christian Faye gave it to a woman in childbirth.
    The surgical department did 36 operations in 1846 and 53 in 1847.

    Nurse anesthetists work in Norway, and their practice has become more restricted since 1979.
    In a survey that year 39% said that an anesthesiologist was present when they gave an anesthetic, and in 2018 it was 90%.
    The doll that people around the world learn rescue breathing on, Resusci Anne, comes from [[person-laerdal|Asmund Laerdal’s]] toy company in Stavanger.
  `,
  sources: ["stromskag", "secherNordic", "leonardsen23", "ntmLaerdal", "safarLaerdal"]
},
{
  id: "brazil", name: "Brazil",
  one: "Roberto Haddock Lobo gave the first general anesthetic with [[drug-ether|ether]] in Brazil, in Rio de Janeiro in May 1847.",
  body: `
    One history says that the first person to breathe it was a medical student, Francisco Paes Leme, in an experiment.
    In 1938 doctors in Rio formed a group to give anesthetics, and São Paulo followed in 1942.
    One member of the São Paulo group, who was also a veterinarian, anesthetized a jaguar for the film O Cangaceiro.

    A meeting of anesthesiologists in Rio on February 25, 1948, turned into the founding of the Brazilian society of anesthesiology.
    [[person-vieira|Zairo Vieira]], who had trained in Indiana, later led it and created its title of specialist.
    He also opened the first intensive care unit in the district of the capital, Brasília.
  `,
  disagree: "A Brazilian science magazine gives May 25, 1847, for the first anesthetic, and a history of South America gives May 20.",
  sources: ["fapespEther", "venturini", "machadoSma", "sbaPatury", "magaVieira"]
},
{
  id: "china", name: "China",
  one: "China had 92,726 anesthesiologists when its hospitals were counted in 2018 and 2019, about 7 for every 100,000 people.",
  body: `
    The count covered 11,432 departments in mainland China.
    Fewer than half of them were independent departments.
    Richer regions had more anesthesiologists for each person.
    The number of anesthesia nurses tripled, from 9,147 in 2015 to 28,200 in 2018.

    According to an old chronicle, [[person-hua-tuo|Hua Tuo]] put patients to sleep with a powder in wine and operated on them, near the end of the Han dynasty.
    Anesthesiology as a specialty dates from the 1950s.
    In 1958 doctors in Shanghai took out tonsils with [[tech-acupuncture|acupuncture]] and no drug.
    The method gained ground in the 1960s and 1970s.
    In 1972 members of President Nixon’s party watched operations done with it.
  `,
  sources: ["chinaCensus", "chinaNurses", "houhanshu82", "acuMed", "acuTrends"]
},
{
  id: "canada", name: "Canada",
  one: "[[person-griffith|Harold Griffith and Enid Johnson]] used [[drug-curare|curare]] to relax a patient’s muscles during surgery in Montreal in 1942, the first time this was done.",
  body: `
    The first anesthetic with [[drug-ether|ether]] reported in what is now Canada was given on January 18, 1847, by a visiting American dentist in Saint John, New Brunswick.
    On February 20 the Montreal dentist John Webster became the first Canadian to give it.
    The surgeon who helped him, Horace Nelson, had led tests of ether on animals and people in the city since January.

    In 1943 Griffith opened the first recovery room in Canada and became the first president of the national society of anesthetists.
    The society now has more than 2,500 members.
    Nurses were tried as anesthetists in Canada in the 20th century, but it did not last.
  `,
  sources: ["casGriffith", "craig14", "casAbout", "tenedios18"]
},
{
  id: "japan", name: "Japan",
  one: "[[person-hanaoka|Hanaoka Seishu]] removed a breast tumor under general anesthesia in Japan in 1804, about 40 years before ether was shown in Boston.",
  body: `
    He used a drink of [[drug-tsusensan|six herbs]], which was slow to work and hard to control, and its use declined.
    Japan was closed to most of the world, and learned of [[drug-ether|ether]] in 1850 through the Dutch.
    Seikei Sugita translated a book about it and tried it in 1855, but he failed.

    In 1950 the American anesthesiologist [[idea-physical-status|Meyer Saklad]] lectured to Japanese professors of surgery, and about 50 doctors then went to the United States to study the specialty.
    The University of Tokyo opened the first academic department of anesthesia in 1952.
    A national society followed in 1954, and it had about 14,000 members in 2019.
    [[person-aoyagi|Takuo Aoyagi]] published the principle of the [[kit-oximeter|pulse oximeter]] in Japanese in 1974.
    Japan is short of anesthesiologists, and nurses and others help them in surgery.
  `,
  sources: ["jsaHistory", "aoyagi", "jpAssist"]
},
{
  id: "germany", name: "Germany",
  one: "[[person-bier|August Bier]] performed the first operation under [[tech-spinal|spinal anesthesia]] in Kiel, Germany, on August 16, 1898.",
  body: `
    Johann Heyfelder gave the first anesthetic with [[drug-ether|ether]] in Germany in Erlangen on January 24, 1847.
    Albert Niemann isolated [[drug-cocaine|cocaine]] in 1860, and Carl Koller’s [[doc-koller-cocaine|report]] that it numbs the eye was given at a congress in Heidelberg in 1884.
    From 1900 [[person-kuhn|Franz Kuhn]] promoted breathing tubes in the windpipe.
    In 1925 the Dräger company in Lübeck built an anesthesia machine that let the patient breathe the gas again after the carbon dioxide had been taken out.

    For a long time a surgeon was in charge of the anesthetic too.
    In 1950 [[person-macintosh|Robert Macintosh]] of Oxford spoke at the German surgeons’ congress, and that helped to make anesthesia a profession there.
    The German society was founded on April 10, 1953, and that September doctors voted to make anesthesia a specialty.
  `,
  sources: ["wawersikDe", "hofmannDiss", "petermann05"]
},
{
  id: "spain", name: "Spain",
  one: "[[person-pages|Fidel Pagés]], a Spanish army surgeon, published the first account of [[tech-epidural|epidural anesthesia]] at the level of the chest and lower back in 1921.",
  body: `
    The surgeon Diego de Argumosa was the first to operate with [[drug-ether|ether]] in Spain, in Madrid on January 13, 1847.
    A dentist, Oliverio Machechan, gave it to two patients at the end of that month.
    Many writers had thought that doctors in Santiago de Compostela were as early as Argumosa or even earlier.
    The first [[tech-spinal|spinal anesthetic]] in Spain dates from 1899, with [[drug-cocaine|cocaine]], and accidents soon made doctors uneasy about it.

    The first anesthesia service in the country opened in 1941 at the Hospital de la Santa Cruz y San Pablo in Barcelona.
    José Miguel Martínez, who worked there, was then the only doctor in Spain who did nothing but anesthesia.
  `,
  sources: ["chinnPages", "franco91", "hervas00", "unzueta02"]
},
{
  id: "egypt", name: "Egypt",
  one: "[[person-mahfouz|Naguib Mahfouz]] brought [[tech-spinal|spinal anesthesia]] to Egypt while he was an anesthetist in Cairo, in the first years of the 20th century.",
  body: `
    The British surgeon Herbert Milton had brought [[drug-chloroform|chloroform]] to the same hospital, Kasr el-Aini, near the end of the 19th century.
    Mahfouz was not the first anesthetist there.
    He took over from Amin Naseem, who had retired.
    A woman whom Mahfouz was giving an anesthetic died in obstructed labor, and he left the work for obstetrics.
    As a surgeon he went on using chloroform, [[drug-ether|ether]] and spinal injections himself.

    In 1929 he became the first Egyptian professor of obstetrics and gynecology.
    In a book on medical education he recorded the names of the doctors who had been pioneers of anesthesia in Egypt.
  `,
  sources: ["rcpMahfouz", "takrouri"]
},
{
  id: "united-kingdom", name: "United Kingdom",
  one: "Britain has had a society of doctors who give anesthetics since 1932, a diploma since 1935 and a professor since 1937.",
  body: `
    The dental surgeon James Robinson gave [[drug-ether|ether]] in London on December 19, 1846, the first general anesthetic in England.
    [[person-snow|John Snow]] saw it used a few days later and made anesthetics his practice.
    In Edinburgh in November 1847 [[person-simpson|James Young Simpson]] tried [[drug-chloroform|chloroform]] on himself and then on a patient.

    The founder of the Association of Anaesthetists, Henry Featherstone, wanted to raise the standing of anesthetists and make patients safer.
    The university of Oxford did not want its new chair of anesthetics, but the donor, [[place-nuffield-oxford|Lord Nuffield]], insisted, and [[person-macintosh|Robert Macintosh]] got it.
    The Association saw to it that anesthetists had the rank of consultant when the National Health Service began in 1948.
    Nurse anesthetists were tried in Britain in the 20th century, but it did not last.
  `,
  sources: ["aaHistory", "aaMac", "hektSnow", "wawersik", "embSimpson", "tenedios18"]
},
{
  id: "united-states", name: "United States",
  one: "Surgery under [[drug-ether|ether]] began in the United States, where about as many nurses as doctors now give anesthetics.",
  body: `
    [[person-long|Crawford Long]] used ether for surgery in Georgia in 1842, and [[person-morton|William Morton]] showed it in Boston in 1846.
    From 1893 the nurse [[person-magaw|Alice Magaw]] gave the anesthetics for the Mayo brothers in Minnesota.
    In 1905 Adolph Erdmann and other doctors in Brooklyn began the Long Island Society of Anesthetists, with a fee of one dollar a year.
    [[person-hodgins|Agatha Hodgins]] opened a school of anesthesia in Cleveland in 1915, and later founded the national association of nurse anesthetists.

    In 1927 [[person-waters|Ralph Waters]] set up a separate department of anesthesiology in Wisconsin, where doctors trained for three years.
    [[term-crna|Nurse anesthetists]] are more than half of the people who give anesthesia today, and more than 80% in rural areas.
    Since 2001 the governor of a state can drop the federal rule that a doctor must supervise them.
  `,
  sources: [
    "changEther", "tenedios18", "siLong", "georgiaLong", "mayoMagaw", "downstateHist", "echHodgins",
    "mcgoldrick", "tGhosh26"
  ]
}
];

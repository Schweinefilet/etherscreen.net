// Culture. Change entries with tools/entry.mjs, which keeps the evidence in step.
const CULTURE = [
{
  id: "first-operation-with-ether", name: "The First Operation with Ether", year: 1893,
  type: "Painting",
  one: "Robert Cutler Hinckley worked from 1882 to 1893 on a painting of the ether operation of 1846.",
  body: `
    It shows [[person-morton|William Morton]] giving [[drug-ether|ether]] while the surgeon John Collins Warren operates on a patient’s neck.
    The canvas is 96 inches high and 115 inches wide.
    There is still a dispute about the people he put in the room.
    Four of the men he painted were very probably absent.
    He left out Samuel Parkman and George Hayward, two surgeons who very probably were in the room.

    The painting hangs in the library of UMass Chan Medical School in Massachusetts.
    It comes from the Boston Medical Library.
    A newer mural of the same scene is in the [[place-ether-dome|Ether Dome]].

    See also [[culture-ether-daguerreotypes|the ether daguerreotypes]].
  `,
  sources: ["umassL", "rusdome"]
},
{
  id: "ether-daguerreotypes", name: "The ether daguerreotypes", year: 1847,
  type: "Photograph",
  one: "Albert Southworth and Josiah Hawes photographed surgeons with ether in Boston in 1847.",
  body: `
    The surgeon John Collins Warren had asked them for a picture of a real operation.
    It was taken in the operating room of Massachusetts General Hospital, now called the [[place-ether-dome|Ether Dome]].
    In the picture at the Getty Museum a man holds a sponge with [[drug-ether|ether]] near the patient’s head, and the patient still wears his socks.
    The doctors’ heads are blurred because they moved during the long exposure.

    For decades that picture had captions that place it at the first public operation, on October 16, 1846.
    It shows a later operation, and no photograph of that day is known.
    Harvard lists another plate as a scene acted out afterward.
    The Russell Museum in Boston says that the man at the patient’s head in one picture is [[person-morton|William Morton]].
  `,
  sources: ["gac", "linda", "fst", "harv1", "rusdome"]
},
{
  id: "gross-and-agnew-clinics", name: "The Gross Clinic and The Agnew Clinic", year: 1875,
  type: "Painting",
  one: "Thomas Eakins painted two operations in [[place-mutter-museum|Philadelphia]], in 1875 and 1889, and both patients are under anesthesia.",
  body: `
    In the first, the surgeon Samuel Gross stands with a bloody hand while his assistants cut into a patient’s thigh.
    One of them holds a cloth over the patient’s face.
    Eakins made the picture for the Centennial Exhibition of 1876, but the art jury turned it down.
    It was shown in a model army hospital instead.

    The medical class of 1889 at the University of Pennsylvania ordered the second, of the surgeon D. Hayes Agnew.
    Gross’s team works in street clothes, and Agnew’s wears clean white gowns.
    Agnew’s patient breathes [[drug-ether|ether]] from a cone.
  `,
  disagree: `
    Two sources in Philadelphia say that the cloth in the first painting holds [[drug-chloroform|chloroform]].
    A doctor writing for PBS says ether.
  `,
  sources: ["pafa", "phEnc", "pbsE", "pmaG", "penn"]
},
{
  id: "awake", name: "Awake", year: 2007,
  type: "Film",
  one: "The thriller Awake is about a man who wakes during heart surgery and cannot move.",
  body: `
    Hayden Christensen plays the patient, and Jessica Alba is also in the film.
    The New Zealand Society of Anaesthetists answered it in November 2007.
    Its president said that the film sensationalized something very rare.
    The society gave a figure of one patient in 1,400 from a recent study.
    It also said that [[term-awareness|awareness]] can be very distressing for a patient.

    It described awareness as remembering things from an operation done under [[tech-general|a full general anesthetic]].

    See also [[case-awareness-campaign|the campaign on awareness]].
  `,
  sources: ["awk3"]
},
{
  id: "coma", name: "Coma", year: 1977,
  type: "Novel and film",
  one: "In Robin Cook’s novel Coma, patients go in for small operations and never wake up.",
  body: `
    Susan Wheeler, a medical student in Boston, finds that her hospital has more of these comas than others do.
    The book came out in April 1977.
    Carbon monoxide let in during [[tech-general|the anesthetic]] comes under suspicion.

    Michael Crichton wrote and directed the film of 1978.
    He had a medical degree from Harvard, but he had chosen to write.
    In the film the trail leads to the chief anesthesiologist and a trade in organs for transplant.
    The victims are kept alive for their body parts.
    Another thriller about death under anesthesia is [[culture-green-for-danger|Green for Danger]].

    See also [[culture-tv-medical-dramas|television]].
  `,
  sources: ["coma1", "sfeC", "tcmC", "tcmG"]
},
{
  id: "green-for-danger", name: "Green for Danger", year: 1946,
  type: "Film",
  one: "A patient dies on the operating table in this British film, and the doctors and nurses who were there are suspects.",
  body: `
    Sidney Gilliat directed it, and it is a film of 1946 taken from a novel by Christianna Brand.
    The dead man is a postman hurt by a flying bomb, and Trevor Howard plays the anesthetist.
    Gilliat said that the [[tech-general|anesthetics]] had drawn him to the story more than the detective had.
    He liked the flow meters, the hissing gas cylinders and the rubber bags.
    The title refers to the colors on the gas cylinders of anesthetists.

    The British censor banned the film at first, and later passed it with one cut.
    He feared that wounded soldiers who saw it would be afraid of being murdered by a nurse.
    The hospital in the novel was a military one, and the hospital in the film is not.
    A later thriller with a crime in the operating room is [[culture-coma|Coma]].

    See also [[culture-tv-medical-dramas|television]].
  `,
  sources: ["bfiG", "tcmG", "wikGFDf", "sfeC"]
},
{
  id: "great-moment", name: "The Great Moment", year: 1944,
  type: "Film",
  one: "Preston Sturges’s film about William Morton and the discovery of ether anesthesia came out in 1944, two years late.",
  body: `
    Joel McCrea plays [[person-morton|Morton]].
    The story starts in 1868, after his death, and then goes back.
    Sturges took it from the book Triumph over Pain by René Fülöp-Miller.
    Many people disputed the claim in the book that Morton was the first or only discoverer.
    [[person-long|Crawford Long]] had used [[drug-ether|ether]] in an operation in 1842.

    The film was first called Great Without Glory.
  `,
  sources: ["tcmGM", "smgMorton"]
},
{
  id: "tv-medical-dramas", name: "Hospital dramas on television", year: 2015,
  type: "Television",
  one: "Researchers have checked how television hospital dramas show breathing tubes and the restarting of hearts.",
  body: `
    In 2009 the journal Resuscitation printed a note from two authors in Canada on how patients are positioned for [[term-intubation|intubation]] in a television drama.

    A study in 2015 looked at 91 episodes of Grey’s Anatomy and House from 2010 and 2011.
    Cardiopulmonary resuscitation came up 46 times, and about 70% of the patients survived it at first.
    The study put that at nearly twice the real rate.
    The authors wrote that such scenes may misinform viewers.
    The anesthesiologist [[person-safar|Peter Safar]] pioneered the airway, breathing and circulation steps of resuscitation.
  `,
  sources: ["er1", "cprtv", "pittSafar"]
},
{
  id: "stamps", name: "Stamps for anesthesia", year: 1940,
  type: "Stamps",
  one: "The first American stamp for a pioneer of anesthesia showed Crawford Long in 1940.",
  body: `
    The stamp cost 2 cents and was printed in rose carmine.
    It went on sale on April 8 in Jefferson, Georgia, where [[person-long|Long]] had given [[drug-ether|ether]] in 1842.
    It belonged to a series of famous Americans chosen by the public.

    India and Palau also issued tributes to pioneers of anesthesia.
    Transkei, in southern Africa, put [[person-morton|William Morton]] on a stamp in 1984 and [[person-simpson|James Young Simpson]] on one in 1992.
    India’s post office marked 150 years of anesthesia with a picture of Morton.
    Palau showed Long giving ether on a handkerchief.
  `,
  sources: ["lindaL", "baus", "stpmc", "baus2"]
},
{
  id: "world-anaesthesia-day", name: "World Anaesthesia Day", year: 1846,
  type: "Holiday",
  one: "World Anaesthesia Day falls on October 16, the day of the ether operation in Boston in 1846.",
  body: `
    On that day [[person-morton|William Morton]] gave [[drug-ether|ether]] in public at Massachusetts General Hospital.
    The date was soon known as Ether Day.

    The World Federation of Societies of Anaesthesiologists picks a theme for the day each year.
    The theme was health emergencies in 2025, and care before, during and beyond surgery in 2026.
    The federation uses the day to point out that nearly 5 billion people still lack access to safe anesthesia.
    Ether was not new in 1846, since [[person-long|Crawford Long]] had used it for surgery in 1842.
  `,
  sources: ["wfsa", "ct1", "changEther", "linda", "smgMorton"]
},
{
  id: "word-anesthesia", name: "The word anesthesia", year: 1846,
  type: "Word",
  one: "[[doc-holmes-letter|Oliver Wendell Holmes]] suggested the name anesthesia to William Morton in 1846.",
  body: `
    Holmes, a doctor and poet, wrote to [[person-morton|Morton]] a little over a month after the [[drug-ether|ether]] operation in Boston.
    “The state should, I think, be called anaesthesia”, he wrote.
    He said that the naturalist Linnaeus and the doctor Cullen had already used the word.
    The letter itself was probably lost, and it is known from a pamphlet of 1847 and a biography of Morton.

    The word was much older in English.
    A medical dictionary explained it in 1684, and a general one in 1708.
    The longer word anesthesiology came in 1902.
  `,
  sources: ["hol1", "hol2", "umassL", "wordpm", "seifert"]
},
{
  id: "ether-dome-play", name: "Ether Dome, the play", year: 2011,
  type: "Play",
  one: "Elizabeth Egloff’s play Ether Dome tells the story of Horace Wells and the discovery of anesthesia.",
  body: `
    The director Michael Wilson got the idea when he came across the statue of [[person-wells|Wells]] in Bushnell Park in Hartford.
    That statue is [[place-wells-hartford|still there]].
    He asked Egloff to write the play in 2005.
    It was first shown at the Alley Theatre in Houston in 2011.

    A later production joined four theaters, among them Hartford Stage and the Huntington Theatre Company in Boston.
    The title is the name of the [[place-ether-dome|operating room]] where ether was shown in public in 1846.
  `,
  sources: ["hswil", "bushn", "bu", "npsEtherT"]
},
{
  id: "sherlock-holmes", name: "Sherlock Holmes and cocaine", year: 1890,
  type: "Novel",
  one: "The Sign of the Four, published in 1890, opens with Sherlock Holmes injecting cocaine.",
  body: `
    “Which is it to-day?” asks his friend Watson, “morphine or cocaine?”
    Holmes uses it when he has no case to work on.
    Watson, a doctor, warns him that it may do lasting harm.
    His creator, Arthur Conan Doyle, was a doctor himself.

    [[drug-cocaine|Cocaine]] was believed to be a new wonder drug at the time.
    It became widely known in 1884, when [[person-koller|Carl Koller]] of Vienna found that it worked as a local anesthetic.
  `,
  sources: ["shht", "sign", "shsm"]
},
{
  id: "gillray-laughing-gas", name: "Gillray’s print of laughing gas", year: 1802,
  type: "Print",
  one: "James Gillray made fun of a lecture on gases at the Royal Institution in a print of May 23, 1802.",
  body: `
    A gentleman, Sir John Coxe Hippisley, is breathing [[drug-nitrous|nitrous oxide]] before an audience in London.
    An explosion bursts his breeches.
    Next to the lecturer stands [[person-davy|Humphry Davy]] with a pair of bellows.
    Politicians, diplomats and learned women look on, amused or disgusted.

    The [[place-science-museum|Science Museum]] says that this was one of the public attacks that led to the end of research on the gas.
    Two years earlier [[doc-davy-researches|Davy had written]] that it might be used in surgery.
  `,
  disagree: `
    The Science Museum says that the doctor Thomas Garnett is giving the gas.
    The Wellcome Collection cites a scholar who identified the lecturer as Thomas Young.
  `,
  sources: ["smgGil", "welG", "davyRes", "aaDavy"]
},
{
  id: "ether-monument-words", name: "The words on the Ether Monument", year: 1868,
  type: "Inscription",
  one: "The monument to ether in Boston has words on all four sides.",
  body: `
    One side says that it is there “to commemorate the discovery that the inhalation of ether causes insensibility to pain”.
    It goes on that this was “first proved to the world” at Massachusetts General Hospital in October 1846.
    That line names the hospital, not the man who gave the [[drug-ether|ether]], [[person-morton|William Morton]].

    The second side has words from the Book of Revelation, “Neither shall there be any more pain”.
    The third calls the giver of the [[place-ether-monument|monument]] “a citizen of Boston”.
    The fourth has a verse from Isaiah.
    In July 1868 the city council voted to add “The Gift of Thomas Lee” at the base.
  `,
  sources: ["nlmMon", "changEther"]
},
{
  id: "doctors-wife", name: "The Doctor’s Wife", year: 1966,
  type: "Novel and film",
  one: "Sawako Ariyoshi’s novel is about the wife and the mother of the surgeon Hanaoka Seishu.",
  body: `
    It begins around 1780, when Kae marries [[person-hanaoka|Hanaoka]], who is studying medicine.
    Kae and his mother, Otsugi, become rivals.
    Both offer to try [[drug-tsusensan|the drug]] he is working on, and it ends badly.
    The museum park at Hanaoka’s home says that the two women did volunteer.
    The novel is partly historical, and many of its events were added for drama.

    Yasuzo Masumura directed a black and white film of it, dated 1967.
    Raizo Ichikawa, Ayako Wakao and Hideko Takamine are in the cast.
    The house where Hanaoka worked, [[place-shunrinken|Shunrinken]], can be visited.
  `,
  disagree: `
    Wikipedia dates the novel to 1966.
    The Japan Times gives 1978, the year of the English translation.
  `,
  sources: ["docjt", "kotler", "wikDW", "kado"]
},
{
  id: "william-james", name: "William James on nitrous oxide", year: 1902,
  type: "Essay and lectures",
  one: "The philosopher William James wrote about what nitrous oxide did to his mind.",
  body: `
    A pamphlet of 1874 by a man named Blood, called The Anaesthetic Revelation, had made him curious.
    James wrote that every opposition seemed to vanish in a higher unity.
    As the gas wore off the insight faded, and he was left staring at a few disjointed words.
    What he had written down looked like “meaningless drivel” to a sober reader.

    He came back to [[drug-nitrous|nitrous oxide]] and [[drug-ether|ether]] in The Varieties of Religious Experience.
    The book grew out of lectures he gave in Edinburgh in 1901 and 1902.
    Three authors from departments of anesthesiology wrote in 2018 that the gas had an important part in shaping his views.
    In 1800 [[person-davy|Humphry Davy]] had written about breathing the same gas, and had thought of surgery.
  `,
  sources: ["wjws", "wjvar", "wjpm", "davyRes", "aaDavy"]
},
{
  id: "asa-seal", name: "The lighthouse seal", year: 1932,
  type: "Emblem",
  one: "Paul Wood designed the seal of American anesthesiologists in 1932, with a ship, a lighthouse and the word vigilance.",
  body: `
    The New York Society of Anesthetists approved it on April 13, 1932.
    In 1945 the group took its present name, the American Society of Anesthesiologists.

    The ship is the patient, on a rough sea under clouds of doubt.
    The anesthetist is the pilot.
    Stars stand for watchfulness without end, and the lighthouse for knowledge that can be relied on.
    The moon stands for sleep.
    Wood also started the [[place-wood-library-museum|library and museum]] that have his name.
    Poppies are carved on two monuments to anesthesia, the [[place-ether-monument|Ether Monument]] and the [[place-cedar-hill|grave of Horace Wells]].
  `,
  sources: ["asa2", "asa3", "wikW", "nlmMon", "ced1"]
},
{
  id: "twilight-sleep-magazines", name: "Twilight sleep in the magazines", year: 1914,
  type: "Magazine",
  one: "An article in McClure’s Magazine in 1914 told American women about childbirth they would not remember.",
  body: `
    Marguerite Tracy and Constance Leupp had visited a clinic in Freiburg, Germany.
    The method, called [[term-twilight|twilight sleep]], used [[drug-morphine|morphine]] and [[drug-scopolamine|scopolamine]] together.
    The article was called “Painless Childbirth”.
    The magazine later said that no other article had drawn so much attention.
    More stories followed, with women telling of their own births.
    There were photographs of smiling mothers and their babies.

    Scopolamine took away the memory of the birth but did not stop the pain.
    Frances Carmody, a leader of the campaign, died giving birth to her third child.
  `,
  disagree: `
    The Embryo Project at Arizona State University dates the first article to May 1914.
    Atlas Obscura gives June 1914.
  `,
  sources: ["atlT", "twilight", "bmjT"]
}
];

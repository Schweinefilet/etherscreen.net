// Documents. Change entries with tools/entry.mjs, which keeps the evidence in step.
const DOCUMENTS = [
{
  id: "bigelow-insensibility", name: "Insensibility during Surgical Operations Produced by Inhalation",
  year: 1846, who: "Henry Jacob Bigelow",
  link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10424980",
  one: "Henry Jacob Bigelow’s report of November 1846 told other doctors about the ether operations in Boston.",
  body: `
    He read it to the Boston Society of Medical Improvement on November 9.
    It describes teeth pulled in the rooms of [[person-morton|William Morton]] and operations at [[place-ether-dome|Massachusetts General Hospital]].
    A boy of 12 said after losing two teeth that “it was the best fun he ever saw”.
    The girl who lost her leg could not say whether it had been removed.

    Bigelow also recorded a man who became cold and slow to breathe, and who needed an hour to come round fully.
    He called the substance a “prepared vapor”, and it soon became known that it was [[drug-ether|ether]].
  `,
  sources: ["buffalo46", "letheonCircular", "bigelowWest", "siMorton"]
},
{
  id: "long-first-use",
  name: "An Account of the First Use of Sulphuric Ether by Inhalation as an Anæsthetic in Surgical Operations",
  year: 1849, who: "Crawford Long",
  link: "https://archive.org/details/southmed1849medi",
  one: "In December 1849 Crawford Long wrote that he had used ether for surgery since March 1842.",
  body: `
    [[person-long|Long]] had noticed that friends who fell while under [[drug-ether|ether]] at parties felt no pain.
    He then removed a small growth from the neck of James Venable, who breathed ether from a towel.
    A sworn statement from Venable and certificates from witnesses back up the account.

    His third patient was a Black boy whom he calls the property of a Mrs. Hemphill.
    He also amputated two fingers of a Black boy, one with ether and one without.
    The boy suffered in one operation and not in the other.
    Long wrote that he had waited because he wanted more cases, to be sure that the relief was not imagined.
    While he waited, [[person-morton|Morton]], Jackson and Wells began to dispute the discovery.

    See also [[hard-long-enslaved-patients|the enslaved patients of Crawford Long]].
  `,
  sources: ["long1849", "long2"]
},
{
  id: "patent-4848", name: "United States Patent 4,848, Improvement in Surgical Operations", year: 1846,
  who: "Charles T. Jackson and William T. G. Morton",
  link: "https://patents.google.com/patent/US4848A/en",
  one: "United States patent 4,848 claimed surgery under ether vapor as an invention.",
  body: `
    [[person-jackson|Charles Jackson]] and [[person-morton|William Morton]] signed the text on October 27, 1846.
    It was issued on November 12.
    Jackson signed his rights over to Morton.

    The text names the vapor of sulphuric [[drug-ether|ether]] as the one they preferred, and says that other ethers may be used.
    The two men admitted that patients undergoing surgery had been given narcotics, but always, they believed, by way of the stomach.
    Their own method, they wrote, worked “through the lungs”.
    The Australian Society of Anaesthetists says the patent failed because too many people knew what the substance was.
  `,
  sources: ["siMorton", "patent4848", "asa"]
},
{
  id: "letheon-circular", name: "Circular: Morton’s Letheon", year: 1846, who: "William T. G. Morton",
  link: "https://archive.org/details/66950130R.nlm.nih.gov",
  one: "Morton’s circular advertised his patented vapor to dentists and surgeons and threatened to sue anyone who used it without a license.",
  body: `
    This printed pamphlet from Boston is mostly made of other men’s words.
    It reprints accounts by [[doc-bigelow-insensibility|Bigelow]], Warren and Hayward of operations under [[drug-ether|ether]].
    Even patients could be taken to court, it says, if they were treated by someone without a license.

    Warren’s report in it tells how his hospital stopped using the vapor for a time, because [[person-morton|Morton]] wanted a patent and its contents were secret.
    Morton then told the surgeons what it was.
    The name Letheon is first known from an advertisement of December 9, 1846.
    In October 1847 a dental supply firm announced that Morton had stopped selling rights to it.
  `,
  sources: ["letheonRecord", "letheonCircular", "haridasLetheon", "stocktonLetheon"]
},
{
  id: "holmes-letter", name: "Oliver Wendell Holmes’s Letter on the Word Anaesthesia", year: 1846,
  who: "Oliver Wendell Holmes",
  link: "https://archive.org/details/61840210R.nlm.nih.gov",
  one: "Oliver Wendell Holmes’s letter of November 21, 1846, proposed the word anaesthesia to William Morton.",
  body: `
    “Every body wants to have a hand in a great discovery”, it begins.
    Holmes offered [[person-morton|Morton]] “a hint or two as to names” for the state and for the substance that caused it.
    He gave the adjective “anaesthetic” too.
    He advised Morton to ask a scholar before he chose words that would be repeated by “every civilized race of mankind”.

    Morton named his product Letheon.
    The [[culture-word-anesthesia|word anesthesia]] was older and stood in an English medical dictionary of 1684.
    The original letter was probably lost.
    Two printed versions survive, from 1847 and 12 years later, and what is known does not show which is correct.

    See also [[culture-ether-monument-words|the words on the Ether Monument]].
  `,
  sources: ["warrenLetheon", "hol1", "wordpm"]
},
{
  id: "simpson-chloroform",
  name: "Account of a New Anæsthetic Agent, as a Substitute for Sulphuric Ether in Surgery and Midwifery",
  year: 1847, who: "James Young Simpson",
  link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6074708",
  one: "This pamphlet by James Young Simpson of Edinburgh recommended chloroform in place of ether.",
  body: `
    [[person-simpson|Simpson]] gave the account to a medical society in Edinburgh on November 10, 1847.
    He had looked for something without the lasting smell of [[drug-ether|ether]], and tried several liquids on himself and others.
    [[drug-chloroform|Chloroform]] was better than the rest, he wrote, after giving it to more than 30 people.
    He listed its advantages as speed, a pleasant smell, a cost that he expected to be lower and no need for an inhaler.

    A postscript reports three operations at the Royal Infirmary of Edinburgh.
    An earlier version, called a Notice, went on sale on November 13, two or three days before this one.
    [[case-greener|Hannah Greener]] died under chloroform on January 28, 1848.
  `,
  sources: ["simpson47", "haridasSimpson", "wawersik"]
},
{
  id: "snow-ether", name: "On the Inhalation of the Vapour of Ether in Surgical Operations", year: 1847,
  who: "John Snow",
  link: "https://archive.org/details/b33098402_0001",
  one: "John Snow’s book on ether divided its effects into five degrees.",
  body: `
    Snow dated the preface September 1847, and covered nearly 80 operations at two London hospitals.
    He wrote it because visitors and students kept asking him questions after operations.
    In the first degree a person still knows where he is.
    In the third there is no sign of thought.
    In the fourth the only movements are those of breathing.
    Snow had not seen the fifth, in which breathing fails, in a human being.

    He noted that a Dr. Plomley of Maidstone had already described three stages that year.
    Such [[idea-stages|stages]] were later charted in more detail by [[person-guedel|Arthur Guedel]].
  `,
  sources: ["snow47", "ucsfGuedel"]
},
{
  id: "snow-chloroform", name: "On Chloroform and Other Anaesthetics", year: 1858, who: "John Snow",
  link: "https://archive.org/details/onchloroformothe1858snow",
  one: "Snow’s last book gathered what he knew of chloroform, and examined 50 deaths under it case by case.",
  body: `
    [[person-snow|John Snow]] had his fatal illness while he was writing its last sentence, a footnote says.
    Benjamin W. Richardson edited the book and added a memoir.
    Snow had notes on more than 4,000 people to whom he had given [[drug-chloroform|chloroform]].
    He believed that he had not lost a patient from it, though one had died while under it.

    From the fatal cases and from tests on animals he argued that too strong a vapor stopped the heart.
    He thought [[drug-ether|ether]] could not cause that kind of sudden death.
    The memoir records that he gave chloroform to the queen in 1853 and 1857.
  `,
  sources: ["snow58"]
},
{
  id: "davy-researches", name: "Researches, Chemical and Philosophical, Chiefly Concerning Nitrous Oxide",
  year: 1800, who: "Humphry Davy",
  link: "https://gutenberg.org/cache/epub/66955/pg66955-images.html",
  one: "Humphry Davy’s book on nitrous oxide suggested, in one sentence, that the gas might be used in surgery.",
  body: `
    [[person-davy|Davy]] ran a Bristol institution that studied gases as medicine.
    The book opens with the chemistry of nitric acid and the making of [[drug-nitrous|nitrous oxide]].
    One part prints reports by people who breathed the gas, among them the poets Robert Southey and Samuel Taylor Coleridge.
    Davy himself once cried out, “Nothing exists but thoughts!”

    The gas eased the pain of his inflamed gum, and near the end he wrote that it “appears capable of destroying physical pain”.
    In 1844 [[person-wells|Horace Wells]] had a tooth pulled under it.
  `,
  sources: ["davyRes", "aaDavy", "asa"]
},
{
  id: "hickman-letter", name: "A Letter on Suspended Animation", year: 1824, who: "Henry Hill Hickman",
  link: "https://gutenberg.org/cache/epub/58071/pg58071-images.html",
  one: "Hickman’s pamphlet proposed that patients could safely be kept unconscious during an operation.",
  body: `
    [[person-hickman|Henry Hill Hickman]], a doctor in Shifnal, wrote it as a letter to T. A. Knight of Downton Castle and dated it August 14, 1824.
    It describes tests on dogs and mice that had stopped responding in closed vessels or in carbonic acid gas, now called carbon dioxide.
    Mice that lost a foot under carbonic acid gas had healed by the third day, he reported, with no sign that they had felt pain.

    Hickman would not advise a patient to risk it, but said that he would take it himself if he needed a long or severe operation.
    The animals were in fact unconscious because they were short of oxygen.
    He sent the pamphlet to [[person-davy|Humphry Davy]], and it drew no attention in Britain.
  `,
  sources: ["hickmanLetter", "aaHickman"]
},
{
  id: "koller-cocaine", name: "On the Use of Cocaine for Producing Anæsthesia on the Eye", year: 1884,
  who: "Carl Koller",
  link: "https://zenodo.org/records/1587966",
  one: "Carl Koller’s paper showed that cocaine drops make the surface of the eye numb.",
  body: `
    [[person-koller|Koller]] read it to a medical society in Vienna, and The Lancet printed an English translation in December 1884.
    An earlier note had been read for him at a meeting of eye doctors in Heidelberg that September, to secure his claim to be first.
    He started from a known fact, that [[drug-cocaine|cocaine]] numbs the tongue.
    He tested it on animals, then on his own eye and those of colleagues, and then on many other people.

    He credited his colleague Sigmund Freud with bringing the drug to notice in Vienna.
    In 1898 [[person-bier|August Bier]] used cocaine for a spinal anesthetic.

    See also [[culture-sherlock-holmes|Sherlock Holmes]].
  `,
  sources: ["kollerLancet", "asa", "kollerRecord", "lKoller", "redmanCoc"]
},
{
  id: "bier-spinal", name: "Versuche über Cocainisirung des Rückenmarkes", year: 1899, who: "August Bier",
  link: "https://zenodo.org/records/1428422",
  one: "August Bier’s German paper on spinal anesthesia with cocaine described six patients and two tests on doctors.",
  body: `
    The title means “experiments on cocainizing the spinal cord”.
    The first patient, on August 16, 1898, was a laborer of 34 who had suffered badly after earlier general anesthetics.
    On August 24 [[person-bier|Bier]] had his assistant Hildebrandt inject him, but the syringe did not fit the needle and most of the [[drug-cocaine|cocaine]] ran out.
    Hildebrandt then took his turn, and a hard blow on the shin with an iron hammer did not hurt.

    Afterward they ate, drank wine and smoked cigars.
    Bier then had to stay in bed for nine days, because pressure in his head and dizziness came back whenever he got up.
    Because of such aftereffects he did not feel justified in more tests on people.
    Others gave [[tech-spinal|spinal anesthesia]] in San Francisco in October 1899.
  `,
  sources: ["bier99", "asa", "bierZen"]
},
{
  id: "meyer-narcosis", name: "Zur Theorie der Alkoholnarkose", year: 1899, who: "Hans Horst Meyer",
  link: "https://zenodo.org/records/2139638",
  one: "Hans Horst Meyer’s German paper linked the strength of anesthetics to how well they dissolve in fat.",
  body: `
    Meyer called this first report “On the theory of alcohol narcosis”.
    The subtitle asks which property of the anesthetics causes their effect.
    Charles Ernest Overton backed the idea in 1901, and it is now called the [[idea-meyer-overton|Meyer and Overton rule]].

    It suggested that all these drugs [[idea-mechanism|work in the same way]].
    Later work found the rule only approximate.
  `,
  sources: ["meyer99", "asa", "chau"]
},
{
  id: "beecher-todd", name: "A Study of the Deaths Associated with Anesthesia and Surgery", year: 1954,
  who: "Henry Beecher and D. P. Todd",
  link: "https://pubmed.ncbi.nlm.nih.gov/13159140/",
  one: "Beecher and Todd’s study counted deaths among 599,548 anesthetics in ten university hospitals.",
  body: `
    [[person-beecher|Beecher]] and Todd reviewed 7,977 deaths from 1948 to 1952 and assigned each a main cause.
    They found one death from anesthesia for every 1,560 patients.
    In 1952, they said, anesthesia killed 2.4 times as many people as polio.
    They called for it to be seen as a major public health problem.

    The death rate among patients given [[drug-curare|tubocurarine]] was six times that among patients given no muscle relaxant.
    In 1955 J. Abajian and 15 other authors published a critique in the same journal.
  `,
  sources: ["bt", "miller", "abajian55"]
},
{
  id: "apgar-proposal", name: "A Proposal for a New Method of Evaluation of the Newborn Infant", year: 1953,
  who: "Virginia Apgar",
  link: "https://pubmed.ncbi.nlm.nih.gov/13083014/",
  one: "Virginia Apgar’s paper introduced the score that rates a baby’s condition just after birth.",
  body: `
    [[person-apgar|Apgar]], an anesthesiologist, presented the score at a meeting in 1952, and an anesthesia journal printed it in the summer of 1953.
    It gives points for heart rate, breathing, muscle tone, reflexes and color.
    She meant it as a guide to which babies needed resuscitation.
    Scores at one and five minutes later became standard.

    American guidelines now say that the [[idea-apgar|Apgar score]] should not be used to decide whether a baby needs help.
    American pediatricians and obstetricians said in 2015 that it does not predict death or brain outcome in the individual child.
  `,
  sources: ["apgar53", "apg", "apc", "apgStat", "aap15"]
},
{
  id: "beecher-ethics", name: "Ethics and Clinical Research", year: 1966, who: "Henry Beecher",
  link: "https://pubmed.ncbi.nlm.nih.gov/5327352/",
  one: "Ethics and Clinical Research, an article of June 1966, described 22 studies that its author thought unethical.",
  body: `
    The anesthesiologist [[person-beecher|Henry Beecher]] took his examples from published research and named none of the researchers.
    One journal had turned the paper down as too long and controversial.
    At the New England Journal of Medicine, six of seven reviewers opposed it, and the editor overruled them.
    In one of the [[case-beecher-paper|studies]], doctors held back penicillin from soldiers with strep throat, and some of them developed rheumatic fever.

    The National Institutes of Health made new rules that required proof of consent in the research it paid for.
    None of Beecher’s own studies was in the article.
  `,
  sources: ["beecher66", "facsBeecher", "statBeecher"]
},
{
  id: "sellick-cricoid",
  name: "Cricoid Pressure to Control Regurgitation of Stomach Contents during Induction of Anaesthesia",
  year: 1961, who: "Brian Sellick",
  link: "https://pubmed.ncbi.nlm.nih.gov/13749923/",
  one: "Brian Sellick’s Lancet paper of August 1961 proposed pressing on the neck to keep stomach contents out of the lungs.",
  body: `
    Sellick had tested the idea on dead bodies whose stomachs he filled with water.
    He said that it was not original.
    [[term-cricoid-pressure|Cricoid pressure]] became one of the steps of [[tech-rapid-sequence|rapid sequence induction]], described in 1970.

    A trial of 3,472 patients, published in 2019, compared it with a pretended version.
    Stomach contents reached the airway in 10 patients with the pressure and in 9 without it.
    The trial still could not show that leaving it out is as safe.
  `,
  sources: ["sellick61", "asa", "rsiAvery", "iris19"]
},
{
  id: "safar-mouth-to-mouth", name: "Ventilatory Efficacy of Mouth-to-Mouth Artificial Respiration",
  year: 1958, who: "Peter Safar",
  link: "https://pubmed.ncbi.nlm.nih.gov/13538712/",
  one: "Peter Safar’s paper of May 1958 tested mouth-to-mouth breathing and methods worked by hand.",
  body: `
    [[person-safar|Safar]] ran an experiment at Baltimore City Hospital on a Saturday in December 1956.
    Volunteers were sedated and their breathing muscles paralyzed with [[drug-curare|curare]].
    Each was then given mouth-to-mouth breathing.
    The method was not well known at the time.
    Safar later said that the results had “convinced the world in one year”.

    He joined it to chest compression, which others had already worked out.
  `,
  sources: ["safar58", "metroSafar", "apSafar"]
},
{
  id: "eger-mac", name: "Minimum Alveolar Anesthetic Concentration: A Standard of Anesthetic Potency",
  year: 1965, who: "Edmond Eger, Lawrence Saidman and Bernard Brandstater",
  link: "https://pubmed.ncbi.nlm.nih.gov/5844267/",
  one: "Edmond Eger and two colleagues proposed in this 1965 paper one measure for the strength of inhaled anesthetics.",
  body: `
    The measure is the concentration of the gas in the lungs at which half of people do not move when cut.
    In 1963 Merkel and [[person-eger|Eger]] had published a way to compare the strength of halothane and halopropane.
    Doctors had judged depth until then by signs that changed from one gas to the next.

    [[idea-mac|MAC]] has been the standard measure since.
    It measures movement, and isoflurane was later found to stop movement by acting on the spinal cord and not the brain.
  `,
  sources: ["mac65", "macStat", "ucsfEger", "merkel63", "kissin23"]
},
{
  id: "anand-fentanyl", name: "Randomised Trial of Fentanyl Anaesthesia in Preterm Babies Undergoing Surgery",
  year: 1987, who: "Kanwaljeet Anand and colleagues",
  link: "https://pubmed.ncbi.nlm.nih.gov/2879174/",
  one: "This small trial, published in The Lancet in January 1987, showed that premature babies react strongly to surgery under nitrous oxide and curare.",
  body: `
    [[person-anand|Kanwaljeet Anand]] and his colleagues in Oxford studied 16 babies having a heart vessel tied off.
    All received nitrous oxide and a muscle relaxant, and chance decided which half also got [[drug-fentanyl|fentanyl]].
    Stress hormones and blood sugar changed more in the babies without it.
    Those babies also had more trouble with circulation and metabolism afterward.

    The authors wrote only that fentanyl “may be associated” with a better outcome.
    The Lancet printed a corrected version three weeks later.
  `,
  sources: ["anand87", "anandThesis"]
},
{
  id: "cooper-mishaps", name: "Preventable Anesthesia Mishaps: A Study of Human Factors", year: 1978,
  who: "Jeffrey Cooper and colleagues",
  link: "https://pubmed.ncbi.nlm.nih.gov/727541/",
  one: "Preventable Anesthesia Mishaps, a paper of December 1978, found human error behind most of the incidents it studied.",
  body: `
    [[person-cooper|Jeffrey Cooper]], an engineer, and three colleagues interviewed anesthesiologists at one teaching hospital.
    The 47 interviews gave them 359 incidents that could have been prevented.
    Breathing tubes came apart, gas flows were changed by accident and syringes were mixed up.
    Equipment failure alone made up 14%, but poor design played a part in many human errors.

    The method came from a listener at one of Cooper’s talks, who suggested collecting accounts of such incidents.
    In 1984 Cooper, [[person-pierce|Ellison Pierce]] and Richard Kitz organized an international meeting on preventing them.

    See also [[job-hours-and-handoffs|hours and handoffs]] and [[doc-haynes-checklist|the checklist study of 2009]].
  `,
  sources: ["cooper78", "cooperStory"]
},
{
  id: "harvard-monitoring",
  name: "Standards for Patient Monitoring during Anesthesia at Harvard Medical School", year: 1986,
  who: "John Eichhorn, Jeffrey Cooper and colleagues",
  link: "https://pubmed.ncbi.nlm.nih.gov/3735628/",
  one: "Harvard’s monitoring standards, published in August 1986, set out the least that must be watched during every anesthetic at its hospitals.",
  body: `
    The cost of malpractice cases started the work.
    A committee looked at past claims, and its study suggested that closer watching would help prevent such accidents.
    An anesthetist had to stay with the patient, and blood pressure and heart rate had to be measured at least every five minutes.
    Breathing and circulation had to be followed without a break.

    The authors, among them [[person-cooper|Jeffrey Cooper]], had expected resistance and met none.
    The American Society of Anesthesiologists then adopted standards for the whole country.
    The national version of 1986 only encouraged the use of [[kit-oximeter|pulse oximeters]], and they became standard in 1989.
  `,
  sources: ["harvard86", "pandya21", "apsfHarvard", "cooperStory", "apsfStd"]
},
{
  id: "weinberg-lipid",
  name: "Pretreatment or Resuscitation with a Lipid Infusion Shifts the Dose-Response to Bupivacaine-Induced Asystole in Rats",
  year: 1998, who: "Guy Weinberg and colleagues",
  link: "https://pubmed.ncbi.nlm.nih.gov/9579517/",
  one: "Guy Weinberg and colleagues found that the hearts of rats given a fat solution stopped at higher doses of the local anesthetic bupivacaine.",
  body: `
    The team in Chicago set out to confirm something that had been noticed by chance.
    Rats given [[drug-lipid-emulsion|lipid emulsion]] first needed more [[drug-bupivacaine|bupivacaine]] before their hearts stopped.
    Rats given it as a rescue also survived larger amounts.
    The authors thought that the drug moving into the fat might explain part of the effect.

    They suggested a possible use in treating people poisoned by the drug.
    Doctors in New York reported the [[case-lipid-rescue|rescue of a patient]] in 2006.
    Weinberg later warned that rescues that fail are probably reported less often.
  `,
  sources: ["weinb98", "rosenb06", "lipid"]
},
{
  id: "haynes-checklist",
  name: "A Surgical Safety Checklist to Reduce Morbidity and Mortality in a Global Population", year: 2009,
  who: "A. B. Haynes, Atul Gawande and colleagues",
  link: "https://pubmed.ncbi.nlm.nih.gov/19144931/",
  one: "A 2009 study in eight hospitals around the world reported fewer deaths after surgical teams began to use a checklist.",
  body: `
    The hospitals were in Toronto, New Delhi, Amman, Auckland, Manila, Ifakara, London and Seattle.
    Researchers followed 3,733 patients aged 16 or older before the [[kit-checklist|19-item checklist]] came in and 3,955 after, all having surgery other than on the heart.
    Complications fell from 11 to 7%.
    One item on the list is a [[kit-oximeter|pulse oximeter]].

    The study compared patients before and after, and its authors wrote only that the checklist was “associated with” the change.
  `,
  disagree: "After a policy in Ontario encouraged all hospitals to use checklists, deaths went from 0.71 to 0.65%, which was not a clear fall.",
  sources: ["haynes09", "checkTen", "urbach14"]
},
{
  id: "pages-metameric", name: "Anestesia Metamérica", year: 1921, who: "Fidel Pagés",
  link: "https://pubmed.ncbi.nlm.nih.gov/1792403/",
  one: "Fidel Pagés’s Spanish paper of 1921 was the first description of epidural anesthesia in people at the level of the chest and lower back.",
  body: `
    [[person-pages|Pagés]] tells how he had the idea during a spinal anesthetic, of stopping the needle before it pierced the membrane around the spinal fluid.
    He describes the sounds that the needle makes as it passes through a ligament of the spine and then the dura.
    In one patient he repaired a hernia “without the least discomfort”.

    Few people read the paper at the time, and he died in 1923.
    [[person-dogliotti|Achille Dogliotti]] described [[tech-epidural|epidurals]] again in the 1930s and at first did not credit him.
    A Spanish anesthesia journal reprinted the paper in 1991.
  `,
  sources: ["chinnPages", "pagesReprint"]
},
{
  id: "sleeping-sponge", name: "The Soporific Sponges (XIth-XVIIth centuries)", year: 2000,
  who: "P. Juvin and J. M. Desmonts",
  link: "https://pubmed.ncbi.nlm.nih.gov/10861170/",
  one: "Medieval writers gave recipes for a sponge that was meant to put a patient to sleep before an operation.",
  body: `
    Such sponges belong to the 11th to 17th centuries and went under the name spongia somnifera.
    One is in a work on surgery by Theodoric, who lived in Italy in the later 13th century and gave a “Dominus Hugo” as his source.
    [[person-snow|John Snow]] printed it in English in his book of 1858 on [[drug-chloroform|chloroform]].

    See also [[person-ibn-sina|Ibn Sina]].
  `,
  disagree: `
    Plinio Prioreschi reviewed the writings in 2003 and found evidence that the sponge did not work and none that medieval patients had general anesthesia.
    In 2000 Juvin and Desmonts described a technique that had been recommended everywhere and then suddenly dropped.
  `,
  sources: ["juvin00", "snow58", "prioreschi03"]
}
];

// Myths. Change entries with tools/entry.mjs, which keeps the evidence in step.
const MYTHS = [
{
  id: "pearl-harbor", name: "Anesthesia killed more at Pearl Harbor than the bombs",
  one: "The story that [[drug-thiopental|thiopental]] killed hundreds of the wounded at Pearl Harbor is not borne out by the records.",
  body: `
    The story goes back to a paper of 1943 by a surgeon in Hawaii, F. J. Halford, who warned against anesthesia by vein for patients in shock.
    Casualty figures were secret until the war was over.
    F. E. Bennetts later read the records of the time and put the deaths from thiopental at about four or five.
    The danger that Halford described was real, and after Pearl Harbor doctors began to give patients in shock small doses at intervals.
    The full account is in [[case-pearl-harbor|the case file]].
  `,
  sources: ["bennetts", "crowhurst"]
},
{
  id: "redheads", name: "Redheads need more anesthetic",
  one: "Two studies of redheads disagree, and the larger one found that they need no more anesthetic than anyone else.",
  body: `
    In 2004 researchers in Louisville gave [[drug-desflurane|desflurane]] to ten women with bright red hair and ten with dark hair.
    The redheads needed a concentration of 6.2%, and the others 5.2%.
    Nine of the ten redheads had two altered copies of the gene for the melanocortin-1 receptor, which red hair comes from.

    In 2015 another group compared 319 surgical patients who said they had natural red hair with 1,595 who did not.
    They found no difference in response to the drugs, in waking or in [[idea-awareness|awareness]] during surgery.
    The authors advised against changing an anesthetic because of a patient’s red hair.
  `,
  sources: ["liem", "gradwohl"]
},
{
  id: "counting-backward", name: "You have to count backward from 100",
  one: "Counting backward does nothing to put a patient to sleep, and one anesthesiologist says that his patients never get below 90.",
  body: `
    The author of the book Counting Backwards, an anesthesiologist, calls the count a tradition and still asks for it as the drugs go in.
    His guess is that it began when quick barbiturates such as [[drug-thiopental|thiopental]] arrived, and somebody wanted to see how fast they worked.
    We found no record of who did it first.
    [[drug-propofol|Propofol]] usually works within 40 seconds of the start of the injection.
  `,
  sources: ["przybylo", "labPro"]
},
{
  id: "they-give-you-gas", name: "They give you gas",
  one: "Most anesthetics today use more than one drug, and some of them go into a vein.",
  body: `
    In the first decades gas or vapor was all there was, from [[drug-ether|ether]] in 1846 to [[drug-chloroform|chloroform]] in 1847.
    [[drug-thiopental|Thiopental]], given by vein, was first used in 1934.
    Gas has not gone away.
    [[drug-sevoflurane|Sevoflurane]] can put a child to sleep through a mask, and it can also keep a patient asleep after a drug by vein has started the anesthetic.
    It is also possible to use no gas at all, with [[drug-propofol|propofol]] running into a vein from start to finish.
  `,
  sources: ["medGa", "changEther", "wawersik", "asa", "labSev", "labPro"]
},
{
  id: "truth-serum", name: "Truth serum",
  one: "No drug makes people tell the truth, though [[drug-scopolamine|scopolamine]] and [[drug-thiopental|thiopental]] have both been used in the hope that they would.",
  body: `
    Women who were given scopolamine in childbirth, in what was called [[culture-twilight-sleep-magazines|twilight sleep]], sometimes spoke very freely.
    In 1922 Robert House, an obstetrician in Dallas, tried it on two prisoners.
    Both denied their crimes under the drug, and both were later found not guilty.
    House concluded that nobody could lie under scopolamine, and the newspapers took it up.

    Barbiturates such as thiopental came later.
    Critics have said since the 1920s that such drugs make people talkative and also open to suggestion, so that they pick up what the questioner wants to hear.

    See also [[myth-you-will-tell-your-secrets|telling secrets under anesthesia]].
  `,
  sources: ["sciamTruth", "ciaTruth"]
},
{
  id: "it-is-sleep", name: "Anesthesia is sleep",
  one: "General anesthesia is closer to a coma that can be undone than to sleep.",
  body: `
    A sleeper wakes when something hurts, and a patient under anesthesia does not.
    Three doctors compared the two states in the New England Journal of Medicine in 2010.
    Sleep is made by the brain itself, and it goes back and forth between two states about every 90 minutes.
    The electrical traces of the brain under general anesthesia often look like those of a patient in a coma.

    The authors wrote that anesthesiologists say “sleep” so as not to worry patients.
    What becomes of [[idea-consciousness|consciousness]] under [[tech-general|general anesthesia]] is still being studied.
  `,
  sources: ["brown10", "nprBrown", "alkire08"]
},
{
  id: "the-anesthesiologist-leaves", name: "The anesthesiologist gives a shot and leaves",
  one: "The American standard says that trained anesthesia staff must be in the room from the beginning to the end of an anesthetic.",
  body: `
    The reason it gives is that a patient’s condition can change fast.
    There is an exception for a danger such as radiation, when the patient may have to be watched from a distance for a time.
    Blood pressure, pulse and breathing are followed the whole time.
    The Harvard hospitals had already made it a rule in [[doc-harvard-monitoring|standards published in 1986]].

    Many patients do not know what happens behind the [[kit-screen|screen]].
    In a hospital in Nigeria nearly half of the patients asked had no idea what an anesthesiologist does.
  `,
  sources: ["asaPresence", "medGa", "apsfHarvard", "harvard86", "patientKnow"]
},
{
  id: "epidural-back-pain", name: "An epidural leaves you with back pain for years",
  one: "In a randomized trial of 369 women, those offered an [[tech-epidural|epidural]] in labor had no more back pain two years later than the others.",
  body: `
    The worry has a source.
    In 1990 a survey of 11,701 mothers in Birmingham, England, found lasting backache in 19% of those who had had an epidural and 11% of those who had not.
    The authors thought that the epidural was probably the cause.
    But a survey cannot tell whether the women who chose an epidural differed in other ways.

    In the later trial chance decided which women were offered one.
    Nearly a third of the women in each group had had back pain in the week before they were asked, so it is common after childbirth with or without an epidural.
    Not everyone kept to her group, and the trial counted each woman where chance had put her.
    The first epidural in people at this level of the back was described by [[person-pages|Fidel Pagés]] in 1921.
  `,
  sources: ["howell02", "macarthur90", "chinnPages"]
},
{
  id: "chewing-gum", name: "Chewing gum means your surgery is off",
  one: "Studies of chewing gum before surgery found either no change in stomach fluid or a small increase.",
  body: `
    Patients are told to stop eating before an anesthetic, for a reason given under [[term-npo|NPO]], and some turn up chewing.
    In 1994 doctors in Georgia tested sugarless gum in 77 patients and measured what was in the stomach.
    They found no difference between those who chewed and those who did not.
    A later review put several studies together and found slightly more fluid after gum, too little to matter in healthy patients in the authors’ view.

    This is about gum and not about food, and the hospital decides.
    Food in the stomach can come up while a patient is unconscious, which is why some patients get [[tech-rapid-sequence|a rapid sequence induction]].
  `,
  sources: ["ouanes15", "dubin94", "tMittal23"]
},
{
  id: "queen-victoria-church", name: "Queen Victoria silenced the church",
  one: "Historians have found little trace of the clergy who are said to have fought against pain relief in childbirth until Queen Victoria used [[drug-chloroform|chloroform]].",
  body: `
    Late in 1847 [[person-simpson|James Young Simpson]] published a pamphlet called Answer to the Religious Objections.
    Biographers and later writers took it from there, and the tale grew.
    In 1980 A. D. Farr went through the arguments of the time and found that most of the resistance came from people who thought that pain was useful, as a guide to the doctor or for survival.

    [[person-snow|John Snow]] gave chloroform to the queen in 1853.
  `,
  disagree: `
    A study of 2016 found that anesthesia became more common at the maternity hospital in Edinburgh after the pamphlet, and took this as a sign that there had been real opposition.
    Farr had called religious opposition a myth.
  `,
  sources: ["farr80", "mckenzie16", "hektSnow"]
},
{
  id: "you-will-tell-your-secrets", name: "You will tell your secrets",
  one: "Anesthesiologists say that most patients come out with nothing unusual, and that whatever they do say stays in the room.",
  body: `
    Under [[tech-general|general anesthesia]] nobody talks.
    The time to talk is just after waking, when a patient can be groggy and confused.
    Another is during sedation, which can leave a patient relaxed and awake enough to speak.
    We found no study that counted how often a secret comes out, so this rests on what two groups of anesthesiologists tell patients.
    The fear is close to the old belief in [[myth-truth-serum|a truth serum]].
  `,
  sources: ["piedmontSay", "nysoraMyth", "medGa"]
},
{
  id: "allergy-to-local-anesthetic", name: "Allergic to the dentist’s needle",
  one: "Fewer than 1 in 100 patients in studies of suspected allergy to a local anesthetic turned out to have an immediate one.",
  body: `
    That figure comes from 23 studies with 2,978 patients, of whom 29 had an allergy of the immediate kind.
    Most bad reactions have other causes.
    One is fear, with panic or a faint.
    Another is [[drug-epinephrine|epinephrine]], which is often added to the injection.
    A third is too much of the drug, or drug that goes into a blood vessel by accident, which can lead to [[term-local-anesthetic-toxicity|local anesthetic toxicity]].

    True allergy does happen, and it can be severe.
    An allergy clinic can sort it out with skin tests and small trial doses.
  `,
  sources: ["laAllergy"]
},
{
  id: "egg-allergy-propofol", name: "No propofol with an egg allergy",
  one: "A Danish study found no link between allergy to eggs, soy or peanuts and allergy to [[drug-propofol|propofol]], though the American label still warns of one.",
  body: `
    The worry comes from the recipe.
    Propofol is given as an emulsion that holds soybean oil and a fat from egg yolk, the same idea as in [[drug-lipid-emulsion|lipid emulsion]].
    The researchers looked at 99 patients who had antibodies to egg, soy or peanut and had been given propofol 171 times, and saw no sign of an allergic reaction.
    Four other patients were allergic to propofol itself, and none of them had trouble with these foods.

    A review of 2021 found no firm evidence that such patients must always avoid the drug.
    It called the drug safe where the food allergy had never caused anaphylaxis, the most severe kind of reaction.
  `,
  sources: ["asserhoj16", "labPro", "propAllergy21"]
},
{
  id: "anesthesia-and-the-old-brain", name: "The anesthetic gave her dementia",
  one: "Older people who had [[tech-general|general anesthesia]] for planned surgery were no more likely to get dementia than those who had only part of the body numbed.",
  body: `
    That comes from the records of 7,499 matched pairs of patients in Ontario.
    It does not clear surgery itself, because every patient in the study had an operation.
    A study of 1,819 older people at the Mayo Clinic found that their thinking declined a little faster after surgery than that of people who had none.
    It made no great difference whether they had been unconscious or had had a [[tech-spinal|block]].
    Memory was the exception, and got worse faster only after general anesthesia.
    Neither study can prove a cause.
    Sudden confusion after surgery is another matter and is called [[term-delirium|delirium]].
  `,
  sources: ["velkers21", "mayoRa", "tShiraishi26", "tUnver26"]
},
{
  id: "children-and-one-anesthetic", name: "One anesthetic harms a child’s brain",
  one: "Infants who had one short general anesthetic did as well on tests at the age of five as infants who had been kept awake for the same surgery.",
  body: `
    The fear comes from laboratory animals, in which most general anesthetics can kill nerve cells in the young brain.
    A trial at 28 hospitals in seven countries let chance decide which of 722 infants got a general anesthetic and which got a [[tech-spinal|block]] while awake.
    At five the two groups had almost the same average score on an intelligence test, 99.
    Half of the anesthetics lasted 54 minutes or less, and most of the children were boys.

    Several anesthetics are less clear.
    A study of 997 children found the same general intelligence with none, one or several before the age of three.
    But those who had had several were slower on some tests, and their parents reported more trouble with behavior and reading.

    See also [[doc-anand-fentanyl|the study of pain relief for newborns in surgery]].
  `,
  sources: ["gas19", "mask18"]
},
{
  id: "anesthesiologists-are-not-doctors", name: "The anesthesiologist is not a doctor",
  one: "In the United States an anesthesiologist is a doctor, though anesthetics are also given by [[term-crna|nurse anesthetists]].",
  body: `
    How many patients know this depends on where they are asked.
    A review of surveys found that 33% of patients in New Delhi knew it, and 99% in Switzerland.
    Even among the Swiss, 45% thought that the surgeon was in charge of the anesthesia team.

    The words add to the confusion.
    In Britain and in Australia the doctor is an anaesthetist, while in the United States an anesthetist can be a nurse.
    The specialty had to win its place, and one step was a [[person-waters|department of its own]] at the University of Wisconsin in 1927.
  `,
  sources: ["medGa", "patientKnow", "aaHistory", "tTracy26", "mcgoldrick"]
}
];

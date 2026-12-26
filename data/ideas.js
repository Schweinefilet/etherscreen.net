// Ideas. Change entries with tools/entry.mjs, which keeps the evidence in step.
const IDEAS = [
{
  id: "mechanism", name: "How anesthetics work", year: 1984, who: "N. P. Franks and W. R. Lieb",
  one: "Most general anesthetics are thought to act on proteins in nerve cells, and no single target explains them all.",
  body: `
    It was long common to believe that anesthetics act on the fat in cell membranes.
    In 1984 N. P. Franks and W. R. Lieb reported trying them on a pure protein dissolved in water, the light-making enzyme of the firefly.
    They blocked it at about the same concentrations that put animals under.
    The match held over a 100,000-fold range of strength.

    Attention turned from fats to proteins.
    Many anesthetics, [[drug-propofol|propofol]] among them, strengthen [[idea-gaba|GABA]], the brain’s main calming signal.
    [[drug-ketamine|Ketamine]], [[drug-nitrous|nitrous oxide]] and [[drug-xenon|xenon]] mostly block a different receptor, called NMDA.
    In 2003 a team in Zürich reported on mice in which one building block of the [[idea-gaba|GABA]] receptor had been changed.
    Propofol and [[drug-etomidate|etomidate]] no longer stopped those mice from moving when hurt.
    Halothane and enflurane still worked almost as well.

    Place matters as well as target.
    Isoflurane stops movement mainly in the spinal cord, not the brain.
    Whether proteins or fats matter more has long been debated.

    See also [[doc-meyer-narcosis|Meyer’s paper]] and [[myth-it-is-sleep|the myth that it is sleep]].
  `,
  sources: ["chau", "kissin23", "franks84", "gabaRev", "jurd03", "baiTrek"]
},
{
  id: "meyer-overton", name: "The Meyer and Overton rule", year: 1899,
  who: "Hans Horst Meyer and Charles Ernest Overton",
  one: "The better an anesthetic dissolves in oil, the less of it is needed.",
  body: `
    Hans Horst Meyer, a German professor of pharmacology, linked the strength of anesthetics to how well they dissolve in fat in 1899.
    Charles Ernest Overton, a British biologist who became a professor in Sweden, backed the idea in 1901.
    It was the first attempt to explain how general anesthetics work.
    The drugs that fit the rule look nothing like one another, and some are single elements, such as [[drug-xenon|xenon]].
    That suggested that they all work in the same way.

    Another clue came in 1950, when Johnson and Flagler found that very high pressure can undo the anesthesia that alcohol brings.

    Later work showed that the rule is only a rough one.
    Some alcohols are stronger than it predicts.
    A paper of 1984 showed that a [[idea-mechanism|protein from fireflies]] can lose half its activity at nearly the same concentrations that anesthetize animals.
    The authors suggested that anesthetics work by competing for binding sites on specific receptors.

    See also [[doc-meyer-narcosis|Meyer’s paper]].
  `,
  sources: ["wiest26", "asa", "chau", "franks84"]
},
{
  id: "gaba", name: "GABA", year: 1950, who: "Eugene Roberts, Sam Frankel and Jorge Awapara",
  one: "GABA is the main signal that quiets nerve cells, and most anesthetics make it stronger.",
  body: `
    The letters stand for gamma aminobutyric acid.
    Eugene Roberts and Sam Frankel found it in the brain in 1950, and so did Jorge Awapara.
    The receptor that matters most in anesthesia, called GABA-A, is a channel made of five parts.
    When it opens, chloride flows into the cell.
    The cell then becomes harder to excite, and the signal stops there.

    Drugs attach to different spots on the same receptor.
    [[drug-midazolam|Benzodiazepines]] have one site, barbiturates such as [[drug-thiopental|thiopental]] have others, and [[drug-etomidate|etomidate]] has its own.
    Through this receptor drugs bring sleep, block memory and dampen reflexes in the spinal cord.

    Evidence in living animals came from Zürich, in a paper of 2003.
    Mice with one altered spot in the receptor kept moving in response to pain under [[drug-propofol|propofol]] or etomidate.
    The team concluded that this one spot largely decides how those two drugs act.
    Anesthetic gases seem to act on a wider range of targets.
    [[drug-ketamine|Ketamine]], nitrous oxide and xenon work mainly elsewhere, by blocking the NMDA receptor.
  `,
  sources: ["gabaRev", "gabaPhen", "gabaGhit", "jurd03"]
},
{
  id: "mac", name: "MAC", year: 1965, who: "Edmond Eger, Lawrence Saidman and Bernard Brandstater",
  one: "MAC is the amount of an anesthetic gas in the lungs at which half of patients do not move when cut.",
  body: `
    The letters stand for minimum alveolar concentration.
    Before it, doctors judged depth by signs, such as the [[idea-stages|stages of ether]], which changed from one gas to the next.
    [[person-eger|Edmond Eger]] and his colleagues replaced the signs with one thing that can be counted, whether the patient moves.
    Their 1965 paper called it a standard of anesthetic potency.
    In people the test stimulus was at first a screw pressed against the shin bone.

    The gas is measured at the end of a breath out, which reflects the level in the lungs and, in turn, in the brain and spinal cord.
    A low MAC means a strong gas, so MAC lets very different gases be compared.
    It falls by about 6% with each decade of age after the first year of life.

    MAC measures stillness, and one such number may not suit the other parts of [[idea-triad|anesthesia]].
    Under isoflurane, stillness depends mainly on the spinal cord and not on the brain.
    The figure for each gas is on its page, for example [[drug-sevoflurane|sevoflurane]] and [[drug-desflurane|desflurane]].

    See also [[idea-meyer-overton|the rule of Meyer and Overton]], [[doc-eger-mac|the paper that defined MAC]] and [[myth-redheads|the myth about redheads]].
  `,
  sources: ["macStat", "asa", "mac65", "kumarMac", "kissin23"]
},
{
  id: "stages", name: "The stages of ether", year: 1847, who: "John Snow, Francis Plomley and Arthur Guedel",
  one: "Doctors divided the deepening effect of [[drug-ether|ether]] into stages, which they read from signs such as breathing and the eyes.",
  body: `
    In 1847 [[person-snow|John Snow]] and Francis Plomley made the first attempts to describe the stages of [[drug-ether|ether]].
    [[doc-snow-ether|Snow’s book]] of that year announced them on its cover.

    Four stages came to be accepted.
    The first runs from the start until the patient loses consciousness.
    The second is a time of struggling, breath-holding and delirium.
    The third, with deep and regular breathing, is the stage for surgery.
    In the fourth, breathing becomes irregular and the pupils stop responding to light.

    [[person-guedel|Arthur Guedel]] split the third stage into four planes and added signs from the eyes.
    He was serving with the United States Army in France in the First World War, and had to train beginners fast.
    They took his chart with them to the hospitals where they worked alone.
    He published the planes in 1920 and a full book in 1937.
    A number took over as the measure of an anesthetic gas in 1965, with [[idea-mac|MAC]].
  `,
  sources: ["lGuedel", "asa", "ucsfGuedel", "macStat"]
},
{
  id: "triad", name: "The parts of anesthesia", year: 1926,
  who: "John Lundy, Thomas Cecil Gray and Philip Woodbridge",
  one: "General anesthesia can be seen as a set of separate effects.",
  body: `
    [[person-lundy|John Lundy]] of the Mayo Clinic wrote in 1926 of [[tech-balanced|balanced anesthesia]], which shared the work among several drugs.
    The aims are now listed as no memory, no pain, no consciousness and loose muscles.

    [[drug-curare|Curare]] relaxes muscles but does not dull the mind, as [[person-smith|Scott Smith]] found when he was paralyzed with it while awake.
    In the late 1940s [[person-gray|Thomas Cecil Gray]] and his colleagues promoted the Liverpool Technique, with light anesthesia, extra breaths and deep muscle relaxation.
    In 1963 Philip Woodbridge set out the parts in a paper called “The components of general anesthesia”.

    Later research found that the parts can work through quite different mechanisms.
    Under isoflurane, stillness comes from the spinal cord, while the other parts depend on the brain.
    So one number for depth may not suit every part.
    Splitting the work also carries a risk: a patient can be paralyzed and [[idea-awareness|awake]].
  `,
  sources: ["kissin23", "opioidHist", "cur", "asa", "woodb63", "woodbridge", "nap5a"]
},
{
  id: "uptake", name: "Uptake and distribution", year: 1951, who: "Seymour Kety and Edmond Eger",
  one: "How fast an anesthetic gas works depends on how it moves from the lungs into the blood and then into the rest of the body.",
  body: `
    Seymour Kety set out the theory of how gases pass through the lungs and tissues in 1951.
    [[person-eger|Edmond Eger]] worked out the details for anesthetics, and his book on the subject came out in 1974.

    A gas that dissolves well in blood works more slowly and wears off more slowly.
    Blood flow and the size of each tissue matter too.
    Fat stores some of the gas and gives it back to the blood later.
    Eger and Lawrence Saidman argued in 2005 that this might matter little for waking up.

    In the concentration effect, a gas breathed in at a high concentration rises faster in the lungs, even in proportion.
    In the second gas effect, plenty of [[drug-nitrous|nitrous oxide]] also speeds up another gas given with it.
    A study of patients breathing nitrous oxide with [[drug-desflurane|desflurane]], published in 1999, showed both.
  `,
  sources: ["egerSaid05", "kety51", "lEger", "chirality", "ucsfEger", "taheri99"]
},
{
  id: "half-time", name: "Context-sensitive half-time", year: 1992,
  who: "M. A. Hughes, P. S. Glass and J. R. Jacobs",
  one: "It is the time a drug’s level in the blood takes to halve once a drip stops, and it depends on how long the drip ran.",
  body: `
    Drug tables usually give an elimination half-life, one fixed number for each drug.
    In 1992 M. A. Hughes and colleagues at Duke University called it “of no value” for the hours that matter in anesthesia.
    They simulated six drugs given by drip, for one minute up to eight hours and beyond.
    The fixed half-lives ran from 111 to 577 minutes.
    The simulated times to halve ran from 1 to 306 minutes.
    The “context” in the name is how long the drip has run.

    Drugs that dissolve in fat, such as [[drug-fentanyl|fentanyl]], build up in other tissues and leak back into the blood.
    Fentanyl’s half-time climbs steeply the longer it runs.
    [[drug-sufentanil|Sufentanil]] stays more predictable.
    [[drug-remifentanil|Remifentanil]] halves in 3 to 5 minutes however long it has run.
    Enzymes break it down without relying on any one organ.
  `,
  sources: ["hughes92", "remiNeo", "sufIcu"]
},
{
  id: "awareness", name: "Awareness", year: 1950, who: "E. H. Winterbottom and Michael Tunstall",
  one: "Awareness means being awake by accident during general anesthesia, and in Britain and Ireland it was reported after about 1 in 19,600 general anesthetics.",
  body: `
    The Australian Society of Anaesthetists dates the first report to 1950 and credits E. H. Winterbottom.
    A woman of 46 felt severe pain and heard the surgeons talk for up to half an hour.
    In 1977 Michael Tunstall of Aberdeen found a way to ask a paralyzed patient.
    A cuff keeps the relaxant out of one forearm, so that hand can still move.

    The fifth National Audit Project of Britain and Ireland, published in 2014, collected reports of such cases.
    With a muscle relaxant the figure was about 1 in 8,200, and without one about 1 in 135,900.
    In cesarean sections under general anesthesia it was about 1 in 670.
    Two thirds of cases arose while going under or waking up.
    Three quarters of the experiences lasted under five minutes.
    Even so, 41% of the patients suffered longer-term harm.
    Distress and lasting harm were particularly likely when the patient had felt paralyzed.

    Among 4,183 closed American malpractice claims, 79 were about awareness.
    Monitors for it are described on the page about the [[kit-brain-monitor|brain monitor]], and the wider question under [[idea-consciousness|consciousness]].

    See also [[job-patient-side|an anesthetic from the patient’s side]] and [[culture-awake|the film Awake]].
  `,
  sources: ["nap5a", "asa", "pandIft", "nap5b", "claimsAware"]
},
{
  id: "consciousness", name: "Consciousness", year: 2008,
  who: "Michael Alkire, Anthony Hudetz and Giulio Tononi",
  one: "A patient who does not respond and remembers nothing may still have been conscious.",
  body: `
    Three researchers put the problem plainly in the journal Science in 2008.
    Their answer was that anesthetics seem to take consciousness away when they stop the brain from joining up information.
    That happens when regions toward the back of the brain are cut off from one another.

    One test, introduced to detect [[idea-awareness|accidental awareness]], keeps the relaxant out of a forearm and asks the patient to squeeze.
    In a study of 260 patients, 12 answered just after the [[term-intubation|breathing tube]] went in.
    Five of the 12 signaled that they felt pain.
    None of the patients questioned after surgery remembered anything that happened during it.
    In a later study of adults aged 18 to 40, 11% answered.

    Waking up is gradual too.
    Researchers tested 30 healthy volunteers after three hours of anesthesia and compared them with 30 who stayed awake.
    They expected planning and reasoning to return last, but these came back first.
  `,
  sources: ["alkire08", "sanders17", "pandIft", "lennertz23", "mashour21"]
},
{
  id: "pain", name: "Pain as a thing worth treating", year: 1953,
  who: "John Bonica, Ronald Melzack, Patrick Wall and Kanwaljeet Anand",
  one: "Many of today’s ideas about treating lasting pain go back to an anesthesiologist, John Bonica.",
  body: `
    [[person-bonica|John Bonica]] founded the first pain clinic in the United States in 1947.
    His book The Management of Pain followed in 1953.
    He built on others, since Emery Rovenstine and [[person-lundy|John Lundy]] had run clinics for painful conditions before him.
    In 1965 Ronald Melzack and Patrick Wall published the gate control theory.
    It changed how pain is understood and opened the way to new treatments.

    R. M. Marks and E. J. Sachar reported in 1973 that medical inpatients got too little opioid.
    In 1987 [[person-anand|Kanwaljeet Anand]] and his colleagues reported a trial in premature babies having a vessel near the heart closed.
    The stress reaction was much greater in babies who got no [[drug-fentanyl|fentanyl]].

    The International Association for the Study of Pain adopted a definition in 1979 and revised it in 2020.
    It calls pain an unpleasant sensory and emotional experience, linked to real or possible damage or resembling it.
  `,
  sources: ["senBonica", "pain5000", "uwBonica", "marks73", "anand87", "anandThesis", "iasp20"]
},
{
  id: "physical-status", name: "The physical status score", year: 1941,
  who: "Meyer Saklad, Emery Rovenstine and Ivan Taylor",
  one: "A single number, from the American Society of Anesthesiologists, says how sick a patient is before surgery.",
  body: `
    The society asked three doctors, Meyer Saklad, Emery Rovenstine and Ivan Taylor, to classify the risk of an operation.
    Rovenstine had also run one of the early clinics for pain, before [[person-bonica|John Bonica]].
    The three decided that rating an operation’s risk could not be done, and rated the patient instead.
    Saklad wrote that the score should not predict how a particular operation would affect a patient.
    Their scale came out in 1941, as a way to gather and sort statistics.
    Class 1 was a patient with no disease affecting the whole body.

    Dripps and his colleagues proposed a new version in 1961, and the society accepted it in 1962.
    The separate classes for emergencies went, and an E is now added to any class.

    The [[term-asa-class|ASA class]] is now used for much more, from predicting complications to billing.
    Staff often disagree about which class a patient belongs in.
    Approved examples for each class came in 2014, and differences remain.

    See also [[idea-aldrete|the Aldrete score]].
  `,
  sources: ["asa", "asapsYil", "senBonica", "asapsYoon"]
},
{
  id: "mallampati", name: "Mallampati", year: 1985, who: "S. Rao Mallampati",
  one: "The Mallampati score predicts how hard it will be to place a breathing tube.",
  body: `
    S. Rao Mallampati of Boston published it in 1985.
    It had three levels at first.
    Samsoon and Young added a fourth in 1987.
    That modified version is the one most studied.

    It is one of several quick tests done at the bedside.
    A Cochrane review of 2018 covered 133 studies with 844,206 patients.
    The modified test picked out about half of the patients whose [[term-intubation|intubation]] turned out to be difficult.
    For a poor view of the voice box, the best at spotting trouble was another test, which asks patients to bite their upper lip.

    Danish records show how often such predictions fail.
    Of 3,391 difficult intubations, 93% had not been expected.
    When trouble was expected, it came in only a quarter of cases.
    The Difficult Airway Society’s 2025 guidelines set out what to do once an unexpected [[term-difficult-airway|difficult airway]] shows itself.

    See also [[tech-awake-intubation|awake intubation]].
  `,
  sources: ["asa", "roth18", "lipBite", "tPaterno26"]
},
{
  id: "apgar", name: "The Apgar score", year: 1953, who: "Virginia Apgar",
  one: "The Apgar score rates a newborn baby on five signs, minutes after birth.",
  body: `
    [[person-apgar|Virginia Apgar]], an anesthesiologist at Columbia in New York, thought of it at breakfast.
    She presented it in 1952 and published it in 1953.
    The paper called it a proposal for a new method of evaluation of the newborn infant.
    Color, heart rate, reflexes, muscle tone and breathing each get 0, 1 or 2 points.

    Apgar meant it to be taken once, a minute after birth, to show which babies needed help.
    Others repeated it later to see whether the help had worked.
    Scores at one and five minutes became the standard.
    In 1962 Joseph Butterfield, a children’s doctor in Denver, turned her name into a memory aid: appearance, pulse, grimace, activity, respiration.

    It is no longer used to decide whether a baby needs help.
    That help starts before the first score is taken.
    American pediatricians and obstetricians said in 2015 that it cannot predict how one child will do.
    The wording for healthy skin, “pink”, has been criticized as made for white babies.
    In 1970 it inspired the [[idea-aldrete|Aldrete score]] for patients waking from anesthesia.

    See also [[doc-apgar-proposal|Apgar’s paper]].
  `,
  disagree: "Columbia says she wrote the first version on a cafeteria sign, and the Australian Society of Anaesthetists says on a table napkin.",
  sources: ["apc", "apgStat", "apgar53", "apg", "asa", "aap15", "apgRace", "pacuTools"]
},
{
  id: "aldrete", name: "The Aldrete score", year: 1970, who: "Jorge Antonio Aldrete and D. Kroulik",
  one: "The Aldrete score says when a patient has recovered enough from anesthesia to leave the recovery room.",
  body: `
    Jorge Antonio Aldrete was chief of anesthesia at the Veterans Administration Hospital in Denver.
    Junior nurses in the recovery ward kept calling for help, and he spent three years developing the score.
    He published it in 1970 with D. Kroulik.
    The model was the [[idea-apgar|Apgar score]] for newborn babies.
    Like Apgar’s, it has five signs, each scored 0, 1 or 2.

    In 1995 Aldrete changed one of them.
    Skin color gave way to the oxygen level measured by a [[kit-oximeter|pulse oximeter]], which is more sensitive to a shortage.
    The other four are breathing, circulation, consciousness and movement.
    The highest total is 10, and 9 or more is taken to mean the patient can safely leave.

    It does not fully account for pain, nausea and vomiting.
    Other scores have been built from it since, such as an Australian one of 2004.
  `,
  sources: ["pacuTools", "asa", "aldrete70", "apgStat"]
}
];

// Hard history. Change entries with tools/entry.mjs, which keeps the evidence in step.
const HARD = [
{
  id: "long-enslaved-patients", name: "Long’s enslaved patients",
  one: "The third person operated on under ether by Crawford Long was an enslaved boy, and the record names his owner and not him.",
  body: `
    [[person-long|Crawford Long]] of Jefferson, Georgia, used [[drug-ether|ether]] for surgery from March 1842.
    He told the story himself [[doc-long-first-use|in a paper printed in December 1849]].
    His first patient was James Venable, who had a growth taken from his neck.
    Venable later swore a statement about it.

    The third operation was on July 3, 1842.
    The patient was a Black boy, whom Long called the property of a Mrs. Hemphill.
    The boy had a diseased toe, and it was cut off without any sign of pain.
    As proof Long printed what Mrs. Hemphill said that the boy had told her when he came home.

    In a later case Long cut two fingers from a Black boy.
    He gave the boy ether for one and not for the other.
    The boy suffered in one operation and felt nothing in the other.
    Long had the boy’s owner sign for the result.
    He wrote that such cases were done to test what ether could do.
    He did the same to a patient with three tumors, and gave ether for the second one only.
    Her husband watched, and both of them gave statements of their own.
    Long wrote that he had held back from publishing because he wanted enough cases to be sure.
    These boys were among them.
    Long is remembered for [[place-crawford-long-museum|a discovery]], and their part in it is easy to miss.

    See also [[hard-sims|J. Marion Sims]] and [[hard-race-and-pain|race and pain]].
  `,
  sources: ["long1849"]
},
{
  id: "sims", name: "Surgery on enslaved women without ether",
  one: "Between 1845 and 1849 a surgeon in Alabama tried out an operation on enslaved women without anesthesia, while ether was coming into use elsewhere.",
  body: `
    J. Marion Sims wanted to repair a tear left by a long and blocked birth, called a fistula.
    It was common in the 19th century, and it had no reliable cure.
    He worked one out on a group of enslaved women in Alabama.
    Their owners brought them to him.
    He operated again and again over about four years.
    Three are named in his writing, and one of them, Anarcha, was 17.
    The others were Lucy and Betsey.

    Sims gave no anesthesia.
    [[drug-ether|Ether]] was given in public in Boston [[place-ether-dome|in October 1846]], and [[drug-chloroform|chloroform]] came into use in November 1847.
    The historian Vanessa Northington Gamble says that people then believed that Black people did not feel pain in the same way, and that he later used anesthesia for white women.
    After he had moved to New York he opened a women’s hospital there in 1855.
    He is often called the founder of modern surgery for women.

    Historians do not agree on how to judge him.
    L. Lewis Wall, a surgeon who has written on the case, holds that the women wanted to be cured, that no other treatment existed, and that anesthesia was itself in dispute at the time.
    Wall also grants that enslaved women in the American South were a vulnerable group.
    A statue of Sims in Central Park was taken down in 2018 after protests.
  `,
  disagree: "Wall gives the years of the operations as 1845 to 1849 in one article and 1846 to 1849 in another.",
  sources: ["wall06", "nprAnarcha", "wall20", "changEther", "asa"]
},
{
  id: "beecher-two-sides", name: "Beecher’s paper and his own past",
  one: "The anesthesiologist who exposed unethical research in 1966 had done secret research of the same kind.",
  body: `
    In June 1966 [[person-beecher|Henry Beecher]] of Harvard published [[doc-beecher-ethics|22 examples]] of research that had put people at risk without proper consent.
    In one, researchers held back penicillin from more than 500 men with strep throat.
    In another, disabled children were given hepatitis on purpose.
    One journal turned the paper down as too long and controversial.
    The New England Journal of Medicine took it.
    Six of its seven reviewers had advised against printing it.
    In Britain, Maurice Pappworth had already published such a list in 1962, and the two men wrote to each other.
    Pappworth wanted to name the researchers, and Beecher hid their names.

    Beecher’s own work was missing from the paper.
    From 1951 he had worked with American intelligence agencies to find a [[myth-truth-serum|“truth serum”]] for interrogations.
    The army paid for the research, which was about the drugs mescaline and LSD.
    Some of the people it was done on did not know.
    At times he asked former Nazi doctors for advice.
    Who his subjects were is still not known.
    None of this stands in the famous article.
    The nearest he came to saying so in public was a lecture in 1965, where he allowed that work in his laboratory “could have been criticized”.

    The paper did its work all the same.
    The National Institutes of Health began to demand proof of consent in the research that it paid for.

    See also [[case-beecher-paper|the case file]].
  `,
  sources: ["harvBeecher", "beecher66", "statBeecher", "facsBeecher", "gaw12"]
},
{
  id: "women-pushed-out", name: "Women pushed out",
  one: "Women were unusually welcome among the first American doctors to specialize in anesthesia, and then the door narrowed.",
  body: `
    In 1922 the first American journal of anesthesia began.
    Women who were doctors were few then, and usually cut off from the rest of medicine.
    Its founders, Frank and Laurette McMechan, wanted a society that was open to everyone.
    Three women became presidents of early societies of anesthesia.
    One was [[person-herb|Isabella Herb]], president of the American Association of Anesthetists in 1922.

    The welcome did not last.
    One account puts the change after the Flexner Report of 1910, which set out what was wrong with American medical schools.
    Getting into medical school became one of the hurdles for women.
    Hospitals could also say no.
    In New York around 1940 one of them chose [[person-marx|Gertie Marx]] as an intern and then turned her away, because it had too few rooms for women.

    Nurses met a different version of the same thing.
    Surgeons hired [[job-nurse-anesthetists|women as nurse anesthetists]] in part because they expected them to accept low pay and a lower place.

    In 2016 women made up 35% of American residents in anesthesiology and 36% of the teaching staff.
    Their share of the main research grants in the field had grown from 21% to 32% within about ten years.
    They ran 14% of the anesthesiology departments, which was hardly more than ten years before.
    When that count was published, neither of the two main American journals of anesthesia had ever had a woman as editor in chief.
  `,
  sources: ["womenJournal", "strickland", "sphereMarx", "clioNurse", "bissing19"]
},
{
  id: "executions", name: "Executions and the profession’s refusal",
  one: "American executions borrowed the look of anesthesia, and American anesthesiologists told their members to stay away.",
  body: `
    In February 2006 a federal judge in California ruled on the execution of Michael Morales at San Quentin.
    The state chose two anesthesiologists, whose task was to certify that he was unconscious.
    On February 21, as it was about to begin, both refused on ethical grounds.
    The execution did not go ahead.
    In December the judge held that it would be unconstitutional to inject a prisoner who was not unconscious, and told the state to change its procedures.

    That October the American Society of Anesthesiologists approved a statement.
    It says that an execution is not the practice of medicine in any form, and should not need an anesthesiologist or any other doctor.
    In February 2010 the American Board of Anesthesiology, which certifies the specialists, took over the rule of the American Medical Association.
    An anesthesiologist who takes part can lose the certificate.
    A review in 2024 says that doctors’ organizations in all Western countries hold it unethical for a doctor to take part.
    In a survey published in 2001, 41% of the American doctors who answered said that they would do at least one thing the American Medical Association forbids.

    The drugs became a fight of their own.
    European firms objected to being tied to executions through drugs made for medicine.
    In January 2011 the only American maker of [[drug-thiopental|thiopental]] gave it up, and Europe later limited its export.
    [[case-execution-drugs|The case file]] tells that story.
  `,
  sources: ["asaExec", "moralesCase", "abaCapital", "rockoff24", "farber01", "eu1352", "dpi", "ukPropExp"]
},
{
  id: "newborns-without-pain-relief", name: "Newborns operated on without pain relief",
  one: "Into the 1980s many newborns had surgery with a drug to keep them still and little or nothing for pain.",
  body: `
    The reasons given were safety and belief.
    Doctors feared that the drugs would harm small and sick babies.
    Some believed that a newborn’s nerves were too immature to carry pain, though not all doctors agreed.
    Much of that belief went back to a study by McGraw in 1941.

    In 1985 a review of more than 40 reports on premature babies found that 76% had been given only a muscle relaxant, with or without [[drug-nitrous|nitrous oxide]].

    Change came from two sides.
    [[case-jeffrey-lawson|Jill Lawson]] read the records of her premature son and found that he had been given no anesthesia for an operation in 1985, though a doctor had told her he would be.
    The Washington Post printed her account in 1987, and the public was angry.
    Other parents came forward.
    [[person-anand|Kanwaljeet Anand]] in Oxford measured the stress of surgery in babies.
    [[doc-anand-fentanyl|His trial of 1987]] found that premature babies given [[drug-fentanyl|fentanyl]] as well reacted less and had less trouble with circulation and metabolism afterward.
    In September of that year the American Academy of Pediatrics published a paper on anesthesia for newborns.
    In 2000 that academy and the Canadian society stated that newborns do feel pain and that it should be treated.
    In 2020 Anand wrote that medicine had denied the pain of infants for over a century.
    A journal for operating room nurses printed a piece by Jill Lawson in 1988, and a later article says that her campaign helped to start the study of pain in children.
    [[field-children|The page on children]] tells the longer story.
  `,
  sources: [
    "friesen", "avma01", "byersCue", "pabisPain", "lawson88", "birnie21", "anandThesis", "anand87", "aap87",
    "anand2020"
  ]
},
{
  id: "race-and-pain", name: "Unequal pain treatment by race",
  one: "American studies have found again and again that patients who are not white get less treatment for pain.",
  body: `
    In 1993 doctors in Los Angeles compared 139 patients who had come to one emergency room with a broken arm or leg bone.
    Hispanic patients were twice as likely as white patients to be given nothing for pain.
    Language, insurance and the injury itself did not explain it.

    The study had set aside patients who were drunk or confused and those hurt more than six hours before.

    In 2016 a study asked white medical students and residents about false ideas, such as that Black people have thicker skin.
    Of the white students and residents asked, half held at least some of these ideas.
    Those who did rated a Black patient’s pain lower, and made worse choices for treatment.
    The idea is old.
    It was around when [[hard-sims|enslaved women were operated on without ether]].

    [[field-childbirth|Childbirth]] shows it too.
    A review of 15 American studies found differences by race and ethnicity in who got an [[tech-epidural|epidural]] in labor, in the anesthetic for a cesarean section and in the care of pain after it.
    At one hospital in Texas, Hispanic and Black women were less likely than white women to have an epidural in 2019 and 2020.
    In several of the studies in the review the difference went away once other factors were counted in.

    Even [[kit-oximeter|the pulse oximeter]] works less well on some.
    A study in 2020 found that it missed low oxygen in the blood nearly three times as often in Black patients as in white patients.
  `,
  sources: ["hoffman16", "todd93", "nprAnarcha", "obDisp23", "torres23", "sjoding20"]
},
{
  id: "prisoners-and-patients", name: "Prisoners and patients as subjects",
  one: "Prisoners, soldiers and disabled children were used to test drugs and ideas in the 20th century.",
  body: `
    In 1922 Robert House, an obstetrician in Dallas, tried [[drug-scopolamine|scopolamine]] on two prisoners to see whether it would make them tell the truth.
    Doctors had noticed that women in “twilight sleep” during childbirth often spoke freely.
    Both men denied their crimes, and he decided that nobody could lie under it, but [[myth-truth-serum|no such drug exists]].

    [[person-beecher|Henry Beecher’s]] list of 1966 shows how common it was to use people who had not agreed.
    Doctors gave hepatitis to disabled children, held back penicillin from sick soldiers and injected live cancer cells into 22 people.
    One of the penicillin studies took in more than 500 men, and about 5% of them came down with rheumatic fever.
    These studies had been printed in leading journals.
    [[hard-beecher-two-sides|Beecher’s own subjects]] included people who did not know what was being done to them.

    In Germany and the lands it occupied, [[hard-nazi-rule|at least 15,750 people]] are known to have been victims of experiments under the Nazis.

    On August 30, 1966, the FDA published a policy on consent for tests of new drugs in people.

    Doctors also tested drugs on themselves.
    [[person-simpson|James Young Simpson]] breathed [[drug-chloroform|chloroform]] before he gave it to a patient.
    [[person-pask|Edgar Pask]] was put under ether, paralyzed and lowered into a pool in the Second World War, to find out which life jackets would save an unconscious man.
    [[person-severinghaus|John Severinghaus]] let a colleague give him [[drug-sux|succinylcholine]], and to his surprise he stopped breathing for a time.
  `,
  sources: [
    "ciaTruth", "facsBeecher", "sciamTruth", "harvBeecher", "statBeecher", "weindling16", "fdaConsent66",
    "wawersik", "asa", "aaPaskWar", "sevSelf"
  ]
},
{
  id: "nazi-rule", name: "Anesthesiologists under Nazi rule",
  one: "Jewish doctors helped to found Germany’s first journals of anesthesia, and after 1933 they were driven out.",
  body: `
    In 1928 two journals started in [[country-germany|Germany]], Der Schmerz, which means pain, and Narkose und Anaesthesie.
    They merged a year later to save money.
    Jewish doctors had pushed for both of them, and served as editors for years.
    When the Nazi party took power, many had to give up their posts and were replaced by people whom the regime counted as Aryan.
    They were persecuted, and often arrested or forced to leave the country, and some took their own lives.

    Ernst von der Porten of Hamburg was one of those who worked to make anesthesia a field of its own.
    He was shut out because his family was Jewish, and had to leave.
    The humiliation went on in exile, and he killed himself.
    German anesthesiologists have for many years given a medal in his name.

    Other German doctors experimented on prisoners.
    Historians have documented at least 15,750 victims.
    Poles, both Jewish and Catholic, were the largest group.
    More of the victims survived than were killed, many of them badly injured.
    The number of experiments peaked in 1943.
    After the war [[person-beecher|Henry Beecher]] of Harvard at times consulted former Nazi doctors in his own [[hard-beecher-two-sides|secret work for the American army]].
    Germany’s society of anesthesia was founded only on April 10, 1953, in Munich.
    For anyone thinking about suicide, help exists, and in the United States a call or text to 988 is free and confidential.

    See also [[hard-prisoners-and-patients|prisoners and patients]].
  `,
  sources: ["goerigEditors", "goerigPorten", "weindling16", "harvBeecher", "hofmannDiss", "life988"]
}
];

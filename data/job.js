// The job. Change entries with tools/entry.mjs, which keeps the evidence in step.
const JOB = [
{
  id: "patient-side", name: "The patient’s side",
  one: "A general anesthetic from the patient’s side is a short stretch before, a gap, and a slow return.",
  body: `
    Many people arrive worried.
    In a survey of 3,087 patients waiting for surgery, 40.5% had high anxiety.
    Of eight fears about the anesthetic, a mistake by the anesthesiologist worried them most.

    Before the day, the team asks about medicines, drugs, supplements and pregnancy.
    The patient is told when to [[term-fasting|stop eating and drinking]].
    The state of the patient’s health is summed up in [[idea-physical-status|a single number]].

    Some medicines go into a vein, and the patient may also breathe a gas through a mask.
    [[drug-propofol|Propofol]] usually works [[myth-counting-backward|within 40 seconds]] of the start of the injection.
    Then the patient knows nothing of what goes on.
    A tube may be put into the windpipe once the patient is asleep.
    Blood pressure, pulse and breathing are watched throughout.

    People often wake tired and groggy.
    They may feel sick or cold, or have a sore throat, for a few hours.
    A nurse keeps watch in [[term-pacu|the recovery room]].
    Most people recover completely.

    See also [[myth-the-anesthesiologist-leaves|the myth that the anesthesiologist leaves]] and [[myth-chewing-gum|gum and food before surgery]].
  `,
  sources: ["medGa", "fears20", "asa", "labPro"]
},
{
  id: "at-the-head-of-the-table", name: "At the head of the table",
  one: "Somebody gives the drugs, watches the patient and writes it all down, from before the first drug until the patient wakes.",
  body: `
    The first rule is to be there.
    Harvard’s hospitals wrote it down in [[doc-harvard-monitoring|their standards of 1986]], and the American Society of Anesthesiologists then adopted standards for the country.
    Blood pressure and heart rate had to be measured at least every five minutes.
    Breathing and circulation had to be followed all the time.

    [[kit-record|The record]] of an anesthetic goes back to 1894, when two medical students in Boston made a bet over who gave ether better.
    Writing the pulse down made them watch the patient more closely.

    Researchers have sat in operating rooms to see what the work consists of.
    One team sorted it into 38 kinds of task.
    Another watched 319 cases at a teaching hospital, looking for people who turned to something else.
    In 54% of the cases there was at least one such moment, mostly in the quiet middle of the operation.
    Together they took up 2% of the time, and half of them were over within about two seconds.
    The most common one was personal use of the internet.
    Three came close in time to an unplanned event, and none was found to have caused one.
    The old line about [[term-hours-of-boredom-moments-of-terror|hours of boredom and moments of terror]] leaves out the watching.

    See also [[myth-the-anesthesiologist-leaves|the myth that they leave]] and [[kit-checklist|the surgical checklist]].
  `,
  sources: ["apsfHarvard", "recordTest", "harvard86", "pandya21", "apsfRecord", "slagle02", "slagle18"]
},
{
  id: "training", name: "Training, country by country",
  one: "How long it takes to train an anesthesiologist depends on the country, and in some places most people who give anesthesia trained in another way.",
  body: `
    [[person-waters|Ralph Waters]] set the pattern in Madison, Wisconsin, with three years of demanding training.

    A survey reached all 41 European countries on its list.
    Training as a specialist took 4.7 years on average, and under 5 years in 29% of the countries.
    A written examination was compulsory in 78%.

    Elsewhere the specialty often began with a short diploma.
    In [[country-pakistan|Pakistan]] a one-year course started in 1962, and the first full fellowship came in 1968.
    In [[country-nepal|Nepal]] a diploma course opened in 1985 with help from Calgary in Canada.
    By 2005 it had trained 43 doctors, and 13 of them had left the country.
    [[country-ethiopia|Ethiopia’s]] university in Addis Ababa began to train doctors in the specialty in 1990.

    In [[country-ghana|Ghana]] before 1970, nurses had three months of training for the work, mostly on the job.
    In rural Tanzania a project gave ten clinicians and midwives three months of training in anesthesia for emergency births, and then kept in touch with them.

    See also [[myth-anesthesiologists-are-not-doctors|the myth that anesthesiologists are not doctors]].
  `,
  sources: [
    "euTraining23", "malawi14", "mcgoldrick", "wfsaPakistan", "nepal1991", "nepal2006", "holmaasEthiopia",
    "ampoGhana", "tanz23"
  ]
},
{
  id: "subspecialties", name: "Subspecialties",
  one: "Anesthesiologists can train further in intensive care, pain medicine or anesthesia for heart and chest surgery, children or childbirth.",
  body: `
    Intensive care grew out of the operating room.
    [[person-ibsen|Bjørn Ibsen]], a Danish anesthesiologist, opened a unit for all kinds of very sick patients in Copenhagen in December 1953.
    Some of the first clinics for pain gave nerve blocks.
    Emery Rovenstine and [[person-lundy|John Lundy]] ran early ones, before [[person-bonica|John Bonica]].

    A doctor in the United States who wants to go further now takes a fellowship after the main training.
    There are accredited ones for the heart and chest, critical care, childbirth, pain and children.
    Regional anesthesia joined them in 2016.
    The Mayo Clinic in Rochester and Virginia Mason in Seattle probably had the first organized programs in it, both from 1982.
    There were 36 fellows for every 100 graduating residents in 2008, and 59 in 2022.
    Those training for children stayed at about 10 or 11 in 100.
    In 2023 every kind had more places than applicants.

    See also [[job-training|the training]].
  `,
  sources: ["berthelsenIcu", "senBonica", "fellows24", "shapiroRa"]
},
{
  id: "nurse-anesthetists", name: "Nurse anesthetists",
  one: "In the United States about as many nurses as doctors give anesthetics, and they have done so since the 19th century.",
  body: `
    American surgeons wanted somebody who would do the job well and do only that.
    They recruited nurses, from the Civil War on.
    [[person-magaw|Alice Magaw]] was the only anesthetist for the Mayo brothers in Minnesota from 1893 to 1900.
    [[person-hodgins|Agatha Hodgins]] worked with the surgeon George Crile in Cleveland on anesthesia with [[drug-nitrous|nitrous oxide]] and oxygen.
    She opened a school in 1915 that took nurses, doctors and dentists.
    The national association of nurse anesthetists grew out of its society of graduates.

    In California two doctors asked the courts to stop a nurse, Dagmar Nelson, from giving anesthetics.
    They said that it was the illegal practice of medicine.
    On May 18, 1936, the state’s supreme court ruled for her, because she had worked under the immediate direction and supervision of the surgeon.

    Nurse anesthetists did not take hold everywhere.
    A review of the seven large industrial countries found that the 20th century brought attempts in all of them but Japan, and that outside the United States only France kept the practice.
    American nurse anesthetists are now [[term-crna|certified]], and they are more than 80% of the people who give anesthesia in rural areas.

    See also [[job-anesthesiologist-assistants|anesthesiologist assistants]] and [[job-who-may-do-it|who may give an anesthetic]].
  `,
  sources: ["tenedios18", "koch15", "mayoMagaw", "echHodgins", "chalmers36", "tGhosh26"]
},
{
  id: "anesthesiologist-assistants", name: "Anesthesiologist assistants",
  one: "Three American professors worried about a shortage in the 1960s and thought up a new job.",
  body: `
    Joachim Gravenstein, John Steinhaus and Perry Volpitto each ran a department of anesthesiology.
    Surgery was growing in amount and in difficulty, and there were not enough people to give anesthetics.
    The three men studied the tasks that make up an anesthetic and described an assistant to the doctor [[job-at-the-head-of-the-table|at the head of the table]].
    Where [[job-nurse-anesthetists|nurse anesthetists]] begin as nurses, the assistants need the science courses that American medical schools ask for.

    The first two programs took students in 1969, at Emory University in Atlanta and at Case Western Reserve University in Cleveland.
    Today every program gives a master’s degree and has an anesthesiologist as its medical director.
    A national commission has certified graduates since 1989.
    In June 2022 there were 17 programs, and more than 300 people finished them each year.
    The assistants work only in a team led by an anesthesiologist, and only where state law or a medical board allows it.
  `,
  sources: ["asaCaa", "caseMsa", "echHodgins"]
},
{
  id: "clinical-officers", name: "Clinical officers",
  one: "In parts of Africa most anesthetics are given by people trained for the work who are not doctors.",
  body: `
    The Malawi School of Anaesthesia began to train anesthesia clinical officers in 1988.
    A later survey of 27 government hospitals counted 109 people who gave anesthesia.
    Of these, 95% were not doctors, and they were called anesthesia clinical officers.
    In 24 of the hospitals nobody else gave anesthetics.
    The survey also found that all the hospitals lost their outside electricity at times.
    The authors called clinical officers the backbone of surgery and anesthesia in Malawi, and asked for better equipment, training and support for them.

    In [[country-uganda|Uganda]] the work falls to anesthetic officers with a diploma.
    A study in Sierra Leone found 198 full-time posts in 2022 and 2023, and only 40% of the people in them were trained to give anesthesia on their own.
    [[drug-ketamine|Ketamine]] and [[tech-spinal|spinals]] were used most.
    General anesthesia with a protected airway made up 5% of procedures.

    See also [[country-zambia|Zambia]], [[country-papua-new-guinea|Papua New Guinea]] and [[job-who-may-do-it|who may give an anesthetic]].
  `,
  sources: ["malawi14", "sierra26", "guluUganda"]
},
{
  id: "hours-and-handoffs", name: "Hours, handoffs and fatigue",
  one: "Tired people do worse on tests of alertness, but studies disagree on whether a change of anesthesiologist harms the patient.",
  body: `
    The death of [[case-zion|Libby Zion]] in a New York hospital in 1984 led to limits on the hours of doctors in training.
    From July 1989 New York limited them to 80 hours a week on average.
    In 2003 researchers reported on twelve anesthesia residents who each looked after a simulated patient for four hours, once rested and once after at least 25 hours awake.
    Without sleep they were less alert, and some of them dozed.
    Their handling of the case was about the same.
    In a survey of anesthetists in [[country-australia|Australia]] and [[country-new-zealand|New Zealand]], those who had had less than five hours off between shifts were more likely to have fallen asleep while giving an anesthetic.

    Going home means handing over the patient.
    In Ontario the records of 313,066 adults having major surgery showed more deaths and complications when one anesthesiologist had fully handed over to another.
    Records cannot show cause.
    A German trial then let chance decide for 1,817 patients.
    Within 30 days 30% of those handed over had died, come back to the hospital or had a serious complication, against 33% of the others, a difference that could be chance.
  `,
  sources: ["howard03", "jones18", "handicap22", "bell03", "nycrr405", "anzFatigue"]
},
{
  id: "addiction", name: "Addiction in the profession",
  one: "Anesthesiologists work with addictive drugs every day, and more of them become addicted than doctors in other fields.",
  body: `
    In 1885 the surgeon William Halsted, who used [[drug-cocaine|cocaine]] for some of the first [[tech-nerve-blocks|nerve blocks]], became addicted to it and had to go into a hospital.

    An American study followed 44,612 doctors who began training in anesthesiology from 1975 to 2009.
    It found evidence of a substance use disorder during training in 384 of them.
    Twenty-eight of these died while still in training.
    The authors estimated that 43% of the survivors would relapse at least once in 30 years.
    Another study compared American anesthesiologists with internists from 1979 to 1995, and found that they had a higher risk of death from drugs and from suicide.

    Treatment works.
    A Canadian review says that anesthesiologists who are treated and then monitored do about as well as other doctors.
    Whether they should go back to anesthesia, and when, is still argued over.
    Some programs test their trainees at random.

    Help exists.
    In the United States the 988 Lifeline is open day and night for anyone worried about drugs, alcohol or suicide, by call or text, and it is free and confidential.
  `,
  sources: [
    "lefebvre17", "halstedRev", "asa", "warner13", "alexander00", "skipper09", "fitzsimons08", "life988"
  ]
},
{
  id: "who-may-do-it", name: "Who may do it",
  one: "Whether nurses may give anesthetics was in court by 1936, and whether they need a doctor in charge is still argued over.",
  body: `
    In 1936 California’s supreme court let [[job-nurse-anesthetists|a nurse]] go on giving anesthetics under a surgeon’s direction.
    The opinion leaned on an older case from Kentucky.

    Later the fight moved to federal payment rules.
    Medicare had required that a doctor supervise nurse anesthetists.
    From 2001 a state could opt out, and by 2005 fourteen had.
    One study of Medicare records found no more deaths or complications after states opted out.
    Another suggested that results differ with how much an anesthesiologist is involved.

    In 2014 a Cochrane review tried to settle it.
    It found six studies fit to use, five of them from American records and one from Haiti, and they could not be added together.
    Some favored nurses, some favored doctors and some found no difference.
    None of the six had let chance decide who gave the anesthetic, and the authors said that no definite answer was possible.

    Elsewhere the question is often whether [[job-clinical-officers|anybody trained]] is there at all.
    In [[country-south-africa|South Africa]] nurses could not register to give anesthesia on their own in 2022.

    See also [[job-anesthesiologist-assistants|anesthesiologist assistants]] and [[myth-anesthesiologists-are-not-doctors|the myth that they are not doctors]].
  `,
  sources: ["chalmers36", "silberLdi", "dulisse10", "lewis14", "sierra26", "nurseSa"]
}
];

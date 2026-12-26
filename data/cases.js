// Case files. One patient, one day or one place that changed how the job is done.
// Three short parts each: what happened, why, and what changed. No blame that a court, a coroner or a review did not give.
const CASES = [
{
  id: "greener", name: "Hannah Greener", year: 1848, where: "Winlaton, England", cause: "toxicity",
  people: [
    { name: "Hannah Greener", status: "historic" },
    { name: "Meggison", status: "historic" },
    { name: "John Snow", status: "historic" },
    { name: "John Fife", status: "historic" },
    { name: "James Young Simpson", status: "historic" }
  ],
  one: "Hannah Greener, 15, died under chloroform on January 28, 1848.",
  happened: `
    She lived near Newcastle and needed a toenail removed.
    About a teaspoon of [[drug-chloroform|chloroform]] was poured on a tablecloth and held to her nose.
    After about half a minute Dr. Meggison, who attended her, saw the muscles of her arm go stiff.
    He gave her brandy, and she had difficulty swallowing it.
    [[doc-snow-chloroform|John Snow wrote]] that she was dead within two minutes of starting to breathe it.
    Hers is the first known death under chloroform, and it came less than three months after [[person-simpson|James Young Simpson]] had introduced the drug.
  `,
  why: `
    The inquest found that congestion of the lungs had most probably caused the death.
    Sir John Fife thought that something unusual in her constitution was to blame.
    [[person-snow|Snow]] disagreed and said that the drug had acted on the nervous system.
    He thought that a cloth let the drug act too fast, and that another method would avoid it.
    A local history says that her heart most likely lost its rhythm.
  `,
  changed: `
    Snow collected the deaths that followed and wrote about them.
    In 1858 he advised that the vapor should make up 4% or 5% of the air.
  `,
  sources: ["wawersik", "snowList", "snowPaper", "winlaton", "snowLetter", "snowBristol"]
},
{
  id: "explosion", name: "The exploding anesthetic", year: 1938, where: "United States", cause: "fire",
  people: [
    { name: "Maude Branton", status: "historic" },
    { name: "Philip Woodbridge", status: "historic" },
    { name: "Ralph Tovell", status: "historic" },
    { name: "Warren Horton", status: "historic" }
  ],
  notPeople: "Lahey Clinic, Los Angeles, Hartford Hospital, Massachusetts Institute, Second World, War British",
  one: "Anesthetic gases caused fatal explosions in 1931 and 1938.",
  happened: `
    [[drug-ether|Ether]] and [[drug-cyclopropane|cyclopropane]] burn, and mixed with oxygen they explode.
    In 1931 Time magazine reported the death of Maude Branton, 43, a clergyman’s wife.
    The ether, oxygen and nitrous oxide she was breathing had exploded in a Los Angeles hospital.
    A coroner’s jury found that nobody was to blame.
    A fatal explosion at the Lahey Clinic in 1938 involved cyclopropane and oxygen.
    The staff had taken all the precautions known at the time.
    Soon after, Hartford Hospital in Connecticut had an explosion like it.
  `,
  why: `
    At the Lahey Clinic, sparks of static electricity set the gases off.
    The precautions of the day did not stop the sparks.
  `,
  changed: `
    Philip Woodbridge at Lahey and Ralph Tovell at Hartford looked for a way to stop the sparks.
    They worked with Warren Horton, who ran biological engineering at the Massachusetts Institute of Technology.
    The result was the Horton intercoupler, a device that linked the patient, the table, the gas machine and the anesthesiologist to keep the electrical potential between them safe.
    In 1939 Woodbridge also wrote to a maker of equipment about another danger, giving the wrong gas, and asked for pins and holes that match for each gas.

    In the Second World War British anesthetists favored [[drug-trichloroethylene|trichloroethylene]], because it did not catch fire.
    Doctors came to use far fewer drugs that burn, and such explosions may now be history.
    [[drug-halothane|Halothane]], which does not burn, came into use in Britain in 1956.
  `,
  sources: ["timeBranton", "woodbridge", "fireMac", "asa", "bokochCyclo", "labHal", "natHalo"]
},
{
  id: "pearl-harbor", name: "Thiopental at Pearl Harbor", year: 1941, where: "Hawaii, United States",
  cause: "toxicity",
  people: [{ name: "Halford", status: "historic" }, { name: "F. E. Bennetts", status: "recent" }],
  notPeople: "Tripler Army, Pearl Harbor, Mayo Clinic, Army Hospital",
  one: "The records do not support the story that thiopental killed hundreds at Pearl Harbor.",
  happened: `
    Japan attacked Pearl Harbor on December 7, 1941.
    A story spread afterward that [[drug-thiopental|thiopental]] had killed hundreds of the wounded in surgery.
    Nurses gave nearly all the anesthetics.
    Tripler Army Hospital had three nurse anesthetists.
    In January 1943 the surgeon F. J. Halford, who had been assigned to Tripler in the emergency, published a paper against thiopental in war surgery.
    He called anesthesia by vein “an ideal method of euthanasia”.
  `,
  why: `
    Halford warned that drugs given by vein were dangerous for patients in shock from heavy blood loss.
    Casualty figures were kept secret until the war ended.
    Tripler received 344 people who were wounded and alive, and 13 of them died.
  `,
  changed: `
    Halford and his civilian colleagues favored open drop [[drug-ether|ether]] for war surgery.
    An editorial printed with his paper explained how to use thiopental safely, and it did much to bring the drug back.

    In an article published in 1995, F. E. Bennetts, a British anesthetist, used wartime papers that had since been released.
    He put the extra deaths at about four or five.

    See also [[myth-pearl-harbor|the myth in short]].
  `,
  disagree: `
    Bennetts thought that the story had been grossly exaggerated.
    A later article in the Journal of Military and Veterans’ Health holds that the death rate was well above the official wartime rate of 1 in 450.
    It also says that the true number will never be known.
  `,
  sources: ["bennetts", "crowhurst"]
},
{
  id: "woolley-roe", name: "Woolley and Roe", year: 1947, where: "Chesterfield, England",
  cause: "contamination",
  people: [
    { name: "Albert Woolley", status: "historic" },
    { name: "Cecil Roe", status: "historic" },
    { name: "J. M. Graham", status: "historic" },
    { name: "Robert Macintosh", status: "historic" }
  ],
  notPeople: "Court of Appeal, North Derbyshire, Derbyshire Royal, Royal Hospital, Las Vegas",
  one: "Two men were left paralyzed by spinal anesthetics given at one hospital on the same day.",
  happened: `
    On October 13, 1947, Albert Woolley and Cecil Roe had minor operations at a hospital in Chesterfield.
    J. M. Graham gave each of them a spinal anesthetic.
    The drug was cinchocaine, sold as Nupercaine.
    It came in glass ampoules.
    Both men were left paralyzed from the waist down.
    They sued the hospital and Graham.
  `,
  why: `
    The ampoules had been kept in phenol, a disinfectant, to sterilize the glass.
    Graham looked at each one for cracks before he used it.
    The court accepted that phenol had leaked in through cracks too fine to see.
    [[person-macintosh|Robert Macintosh]] warned of that danger in a book, but it came out in 1951.
  `,
  changed: `
    The case reached the Court of Appeal in April 1954.
    The judges ruled that Graham had not been negligent.
    In 1947, they said, a competent anesthetist would not have known of the risk.
    Woolley and Roe lost, and they were never paid compensation.

    The ruling set out that doctors are judged by what was known at the time.

    See also [[place-chesterfield|the hospital in Chesterfield]] and [[case-las-vegas|the Las Vegas vials]], a later case of contaminated drugs.
  `,
  sources: ["roeCourt", "asa", "mmwrVegas"]
},
{
  id: "ebert", name: "Vivi Ebert", year: 1952, where: "Copenhagen, Denmark", cause: "breathing",
  people: [{ name: "Vivi Ebert", status: "historic" }, { name: "Bjørn Ibsen", status: "recent" }],
  notPeople: "Blegdam Hospital, Smithsonian Magazine, John West, Royal Society",
  one: "Vivi Ebert, 12, was kept alive in 1952 by people who squeezed air into her lungs by hand.",
  happened: `
    Polio had paralyzed all four of her limbs, and she could not breathe or swallow as she should.
    [[person-ibsen|Bjørn Ibsen]], an anesthesiologist, had a [[kit-cuff|cuffed tube]] put into her windpipe through a cut in the neck.
    Air was then squeezed into her lungs from a bag.
    She fought it until Ibsen gave her [[drug-thiopental|thiopental]].
    Her chart says that she needed continuous mechanical ventilation until January 1953.
  `,
  why: `
    The Blegdam Hospital had one iron lung and six machines worn over the chest.
    Six to 12 patients a day came in who could not breathe well enough.
    About 80% of the patients with her form of polio died, even in an iron lung.
    At first the only routine measurement was the carbon dioxide in the blood.
    Doctors took the high values for a puzzling excess of alkali.
    Ibsen held that the patients were failing to breathe carbon dioxide out.
  `,
  changed: `
    She lived, and the method was used on the others.
    About 1,500 students squeezed the bags for 165,000 hours in all.
    By March 1953 only 11% of the patients with her form of polio died.
    Ibsen described the method in the Proceedings of the Royal Society of Medicine in 1954.

    Ebert left the hospital in 1959.
    She painted with a stick held in her mouth, and she married her driver.
    She died at 31.
  `,
  disagree: `
    A 2024 history of Ibsen says that deaths fell from 87% to about 40% almost overnight.
    Smithsonian Magazine has them falling from 87% to barely 50% in the first week.
    A 2005 history of the epidemic by West gives 200 medical students.
  `,
  sources: ["ibs", "ibsen24", "westPolio", "ibsen54"]
},
{
  id: "melbourne", name: "The student in Melbourne", year: 1960, where: "Melbourne, Australia",
  cause: "inherited",
  people: [
    { name: "Jim Villiers", status: "historic" },
    { name: "Michael Denborough", status: "recent" },
    { name: "Richard Lovell", status: "recent" },
    { name: "Gaisford Harrison", status: "historic" }
  ],
  notPeople: "Royal Melbourne, The Lancet, Cape Town",
  one: "A student whose relatives had died under anesthesia led doctors to malignant hyperthermia.",
  happened: `
    He was 21, an engineering student in Melbourne.
    He had broken his right shin and needed surgery.
    He was terrified of the anesthetic, because ten of his relatives had died during or after one.
    Theirs had been [[drug-ether|ether]].
    Jim Villiers, his anesthetist, chose [[drug-halothane|halothane]], which was new.
    Ten minutes after the operation began his pulse rose.
    His blood pressure fell, he ran short of oxygen and he grew hot.
    Villiers packed him in ice, and he recovered.
  `,
  why: `
    The reaction is now called [[slang|malignant hyperthermia]].
    It is inherited, and one altered copy of the gene is enough to raise the risk.
    In most cases the fault lies in a channel that releases calcium inside muscle cells.
    Certain anesthetics make the calcium rise out of control, and the muscle burns energy and makes heat.
    Vapors such as halothane and sevoflurane can set it off, and [[drug-nitrous|nitrous oxide]] does not.
  `,
  changed: `
    Michael Denborough and Richard Lovell studied the family and reported the case in The Lancet in 1960.
    Denborough, Lovell and three colleagues published the family’s deaths in a paper in 1962.
    Denborough later found raised levels of a muscle enzyme in many of the relatives.

    [[person-harrison|Gaisford Harrison]] found the same reaction in pigs in Cape Town and showed that [[drug-dantrolene|dantrolene]] treats it.
    A 2015 review put the death rate at below 5% in 2006, down from 80% three decades before.
  `,
  disagree: `
    The American patient group dates the report to 1961.
    Life in the Fast Lane dates the report to The Lancet of 1960.
  `,
  sources: ["lDen", "mhausDen", "mlMH", "mhReview", "denb62", "uctHarrison"]
},
{
  id: "sudbury", name: "The gas lines in Sudbury", year: 1973, where: "Sudbury, Canada", cause: "mixup",
  people: [],
  notPeople: "Suburban General, Sudbury General, General Hospital, In December",
  one: "Mixed-up pipes at a new emergency wing in Sudbury killed at least nine patients in 1973.",
  happened: `
    Sudbury General Hospital opened new emergency rooms in May 1973.
    The gas lines in the new wing had been installed improperly.
    CBC News describes a deadly blend of [[drug-nitrous|nitrous oxide]] and oxygen reaching a patient through a mask.
    Later, 23 deaths there looked suspicious, and a jury of five sat for at least eight weeks.
    An inquest tied at least nine of them to the gas.
  `,
  why: `
    The plans for the gas system were wrong.
    Some people blamed doctors and nurses for not testing the gas first.
    A member of the Ontario legislature said in March 1974 that, by the evidence at the inquest, a national code from 1963 would probably have prevented it.
    He asked why the province had not adopted that code.
    Some blamed the hospital, but most of the focus was on the contractor and the architect.
    In the end no specific fault was assigned.
  `,
  changed: `
    In May 1974 the health minister told the legislature that he would accept what the coroner’s jury and its experts had recommended, as far as it could be done.
    In 1977 the same fault was found at Suburban General Hospital in Norristown, Pennsylvania.
    About 300 patients there had apparently been given nitrous oxide by mistake, and as many as five may have died of it.

    In December 1987 two patients died in the same way at a national hospital in Kyushu, Japan.
    A third patient objected to the mask, and the doctor sniffed the gas and found the mistake.
    Japan adopted a national standard for hospital gas pipes in 1990.
    [[case-murphey|Charlene Murphey]] died after a mix-up of drugs.

    See also [[culture-green-for-danger|the film Green for Danger]].
  `,
  disagree: "Time magazine reported in 1977 that 14 people had died in Sudbury.",
  sources: ["cbcSudbury", "olaMar74", "olaMay74", "timeNorristown", "apsfJapan", "nprVandy"]
},
{
  id: "albright", name: "The bupivacaine editorial", year: 1979, where: "Stanford, United States",
  cause: "toxicity",
  people: [{ name: "George Albright", status: "recent" }, { name: "Sol Shnider", status: "historic" }],
  notPeople: "San Francisco, United States",
  one: "A 1979 editorial warned that bupivacaine could stop the heart.",
  happened: `
    [[drug-bupivacaine|Bupivacaine]] went on sale in 1965 and soon became a favorite for regional anesthesia.
    In the 1970s reports appeared of patients whose circulation collapsed after they were given it.
    In 1979 George Albright, an assistant professor at Stanford, sent the journal Anesthesiology a paper on five such cases.
    Reviewers called them anecdotes and advised against publication.
    The editor ran the paper as an editorial.
    Albright called it “Cardiac arrest following regional anesthesia with etidocaine or bupivacaine”.
  `,
  why: `
    Albright thought that it took less bupivacaine or etidocaine, a related drug, to harm the heart than it took of similar drugs.
    Many anesthesiologists blamed lack of oxygen or poor resuscitation.
    In January 1984 Sol Shnider’s group in San Francisco reported dangerous heart rhythms in sheep after bupivacaine and none after [[drug-lidocaine|lidocaine]].
  `,
  changed: `
    In August 1983 the FDA wrote to all doctors in the United States to advise against the 0.75% solution for epidurals in childbirth.
    At a meeting that October Albright presented 49 cardiac arrests, with 21 deaths.
    Britain and Canada also stopped using that strength in childbirth.

    The search for a safer drug led to [[drug-ropivacaine|ropivacaine]].
    A treatment came later, when a fat emulsion proved to protect animals and was first used in a patient in 2006.
  `,
  sources: ["csaBupi", "albright79", "killoran"]
},
{
  id: "moscow", name: "The Moscow theater", year: 2002, where: "Moscow, Russia", cause: "coordination",
  field: "intensive-care",
  people: [],
  notPeople: "Dubrovka Theater, City Hospital, European Court, Human Rights, Pearl Harbor, Tham Luang",
  one: "One Moscow hospital received 213 hostages in half an hour.",
  happened: `
    On October 23, 2002, Chechen separatists took more than 900 people hostage at the Dubrovka Theater in Moscow.
    Russian forces stormed the building on October 26.
    More than 730 hostages went free.
    Investigators attributed 125 deaths to the assault.
  `,
  why: `
    The evacuation plan called for city buses but made no provision for medical care aboard them.
    Witnesses described one paramedic alone with 22 critically ill passengers.
    Some buses carried no medical staff at all.
    Several doctors told investigators they had no way to tell what care a patient had already received.

    Neither the bus drivers nor the ambulance crews knew which hospital to head for.
    Four or five buses followed the ambulances to City Hospital No. 13.
    The hospital 20 meters from the theater took far fewer patients than planned.
  `,
  changed: `
    On December 20, 2011, the European Court of Human Rights found two violations of the right to life.
    One concerned the planning and conduct of the rescue.
    The other concerned the investigation, which the judges found neither thorough nor independent.
    The judges found no violation in the decision to use force and gas.

    See also the emergency response at [[case-pearl-harbor|Pearl Harbor]] and the rescue at [[case-tham-luang|Tham Luang]].
  `,
  disagree: `
    The official experts found no direct link between the gas and the 125 deaths.
    The court found that the gas was a primary cause of many deaths.
  `,
  sources: ["echrFull", "echrNote"]
},
{
  id: "bromiley", name: "Elaine Bromiley", year: 2005, where: "England", cause: "airway",
  people: [
    { name: "Elaine Bromiley", status: "recent" },
    { name: "Martin Bromiley", status: "living" },
    { name: "Michael Harmer", status: "living" },
    { name: "Glenda Logsdail", status: "recent" }
  ],
  notPeople: "Clinical Human, Human Factors, Factors Group",
  one: "Elaine Bromiley died in 2005 after her airway could not be secured for a routine operation.",
  happened: `
    Elaine Bromiley was 37 and a mother.
    On March 29, 2005, she was put to sleep for a planned operation on her nose and sinuses.
    The anesthetist tried two sizes of [[kit-lma|laryngeal mask]], and neither would go in.
    Attempts to pass a breathing tube failed too.
    Her oxygen level stayed at 40% or below for about 20 minutes.
    By the family’s timeline, a nurse told the doctors that the set for cutting into the windpipe was ready.
    She died on April 11.
  `,
  why: `
    Michael Harmer, a professor of anesthesia in Cardiff, reviewed the case.
    He found that the doctors had lost track of time.
    Cutting into the windpipe, he wrote, would have been very easy with the people in that room.
    He could not say for certain that it would have saved her.
    His review was not allowed to assign blame.
  `,
  changed: `
    Her husband, Martin Bromiley, had asked for the review.
    Harmer advised that anyone in the room should feel free to make suggestions, and that somebody should keep track of the time.

    Martin Bromiley, an airline pilot, wrote that the issues were obvious to him because of his training and the culture he worked in.
    In 2007 he started the Clinical Human Factors Group.
    In 2020 [[case-logsdail|Glenda Logsdail]] died after a breathing tube went into the wrong place.
  `,
  sources: ["harmerFull", "chfg", "pfdLogsdail"]
},
{
  id: "las-vegas", name: "The Las Vegas vials", year: 2007, where: "Las Vegas, United States",
  cause: "contamination",
  people: [{ name: "Dipak Desai", status: "recent" }],
  notPeople: "Las Vegas, Nevada Supreme, Supreme Court, Southern Nevada, Endoscopy Center",
  one: "Reused syringes and shared vials spread hepatitis C at endoscopy clinics in Las Vegas.",
  happened: `
    On January 2, 2008, Nevada’s health division contacted the CDC about two people with acute hepatitis C.
    In all, six people were diagnosed in the second half of 2007.
    All six had been to one endoscopy clinic, and five of them on the same day in September.
  `,
  why: `
    Patients there were sedated with [[drug-propofol|propofol]] from vials meant for one person each.
    Staff used the same syringe again on a patient, which might have carried the virus into the vial.
    What was left in the vial went to the next patient.
  `,
  changed: `
    More than 60,000 people were notified for screening.
    The CDC counts nine infections as part of the outbreak, and another 106 that may have been.
    Dipak Desai was the founding member and managing partner of the clinic.
    The court record says that the CDC traced the outbreak to nurse anesthetists going back into vials after injecting a patient and then using those vials for another.
    A jury convicted Desai, and in 2013 he was sentenced to 18 years to life in prison.

    He died in prison in April 2017.
    That July the Nevada Supreme Court threw out the conviction for second-degree murder, for lack of evidence, and upheld the others.

    See also [[case-woolley-roe|Woolley and Roe]].
  `,
  disagree: `
    The CDC’s first report in 2008 gives about 40,000 patients who were told.
    Its later table gives more than 60,000.
  `,
  sources: ["cdcTable", "mmwrVegas", "desaiCourt", "beckDesai", "roeCourt"]
},
{
  id: "jackson", name: "Michael Jackson", year: 2009, where: "Los Angeles, United States",
  cause: "monitoring",
  people: [
    { name: "Michael Jackson", status: "recent" },
    { name: "Conrad Murray", status: "living" },
    { name: "Steven Shafer", status: "living" }
  ],
  notPeople: "Los Angeles, Las Vegas",
  one: "Michael Jackson died in 2009 after his doctor gave him propofol at home.",
  happened: `
    Conrad Murray, a cardiologist, was Jackson’s doctor.
    For two months he gave Jackson [[drug-propofol|propofol]] at home nearly every night.
    Jackson died on June 25, 2009.
    The coroner found that propofol had killed him, with sedatives of the benzodiazepine kind contributing.
    The coroner ruled the death a homicide.
  `,
  why: `
    Propofol often stops a patient’s breathing for a while, so patients must be watched without a break.
    Paramedics saw no [[kit-capnograph|capnograph]] and no heart monitor at the bedside.
    His [[kit-oximeter|pulse oximeter]] had no alarm and was not made for continuous use.
    He said that he had been out of the room for about two minutes.
    The anesthesiologist Steven Shafer told the court that Murray had made 17 egregious violations of the standard of care.
  `,
  changed: `
    A jury convicted Murray of involuntary manslaughter on November 7, 2011.
    The judge gave him four years, the longest term the law allowed.
    He was released in October 2013.
    In January 2014 a California appeal court upheld the verdict and the sentence.

    The published review of the autopsy says that the standard of care for propofol was not met.

    See also [[case-las-vegas|the Las Vegas vials]], another case with propofol.
  `,
  sources: ["murrayCourt", "levyMJ", "labPro", "murrayFacts", "mmwrVegas"]
},
{
  id: "murphey", name: "Charlene Murphey", year: 2017, where: "Nashville, United States", cause: "mixup",
  people: [{ name: "Charlene Murphey", status: "recent" }],
  notPeople: "Vanderbilt University, Medical Center, The Anesthesia, Patient Safety, Anesthesia Patient, Safety Foundation",
  one: "Charlene Murphey died in 2017 after she was given vecuronium instead of midazolam.",
  happened: `
    She was 75, a patient at Vanderbilt University Medical Center in Nashville.
    On December 26, 2017, she was due for a scan and asked for something for her nerves, because she was claustrophobic.
    A doctor ordered Versed, a brand of [[drug-midazolam|midazolam]].
    A nurse typed the letters VE into a drug cabinet that was set to look for generic names.
    The nurse used the override and took out [[drug-vecuronium|vecuronium]], which paralyzes.
    Murphey died in the early hours of December 27.
  `,
  why: `
    The nurse told investigators that the name on the vial had not been checked again.
    The cap of the vial carried a warning that it held a paralyzing agent.
    Other nurses testified that they could use overrides to get around delays while the hospital was changing its systems.
    Federal inspectors found that the hospital’s policy gave no guidance on how to watch patients during and after medication.
  `,
  changed: `
    The hospital did not report the error to regulators at first, though it had to.
    In March 2022 a jury found the nurse guilty of criminally negligent homicide and gross neglect of an impaired adult.
    The sentence was three years of probation, after which the conviction could be erased.
    The nurse also lost the license to practice.

    The Anesthesia Patient Safety Foundation called prosecution for medical error unjust and counterproductive.
    The hospital took vecuronium off the list of drugs that could be had by override.
    From November 2018 staff had to type PARA to find a paralyzing drug.

    See also [[case-sudbury|the gas lines in Sudbury]].
  `,
  sources: ["nprVandy", "wplnVandy", "cmsVandy", "apsfCrime"]
},
{
  id: "tham-luang", name: "The cave at Tham Luang", year: 2018, where: "Chiang Rai, Thailand", cause: "field",
  people: [{ name: "Richard Harris", status: "living" }],
  notPeople: "Tham Luang, Pask Award, New England, England Journal, The New",
  one: "Twelve boys and their coach were carried out of a flooded cave under anesthesia in 2018.",
  happened: `
    The boys, from a soccer team, went into the cave on June 23, 2018, and flood water trapped them.
    British divers found them nine days later.
    The way out was about 2.6 kilometers, and 1.1 of them were under water.
    The divers called Richard Harris, an anesthetist from Adelaide who dives in caves.
    Asked to sedate the boys, he first refused, because he thought it would kill them.
  `,
  why: `
    A boy who panicked under water could have drowned himself and the diver with him.
    Harris gave each boy a tablet to calm him, then [[drug-ketamine|ketamine]] and a drug to dry the saliva.
    The boys breathed a mixture rich in oxygen through a full face mask, with their hands tied behind them.
    The trip took about three hours on the first day.
    The ketamine did not last that long, so each boy got three or four more injections on the way.
  `,
  changed: `
    All thirteen lived.
    Two Thai rescuers did not: one died on July 6 while resupplying oxygen tanks, and one died the next year of an infection caught in the rescue.

    Harris and his colleagues published an account of the anesthesia.
    The Association of Anaesthetists gave Harris its Pask Award in 2018.

    See also [[case-moscow|the Moscow theater]], where many people had to be treated at once.
  `,
  sources: ["deepAna", "aaHarris", "kunan", "echrFull"]
},
{
  id: "logsdail", name: "Glenda Logsdail", year: 2020, where: "Milton Keynes, England", cause: "airway",
  people: [{ name: "Glenda Logsdail", status: "recent" }, { name: "Elaine Bromiley", status: "recent" }],
  notPeople: "Milton Keynes",
  one: "Glenda Logsdail died in 2020 after a breathing tube was placed in her gullet.",
  happened: `
    Glenda Logsdail was 61, a retired radiographer.
    She came to hospital on August 18, 2020, with appendicitis and needed an operation.
    A theater practitioner was invited to try the breathing tube, in what the coroner called an impromptu training session.
    The tube then went into her gullet instead of her windpipe.
    Her heart stopped at three in the afternoon.
    Her brain had been without oxygen for too long, and she died on August 23.
  `,
  why: `
    A [[kit-capnograph|capnograph]] shows carbon dioxide in the breath, and a tube in the gullet usually gives no trace.
    The coroner found no evidence that anyone had looked for the trace.
    Nobody was in charge of the emergency.
    The hierarchy kept others from speaking up.
  `,
  changed: `
    In 2021 the coroner called the death wholly avoidable and said that neglect had played a major part.
    The hospital took full responsibility.
    The coroner pointed to a teaching video with the message that no trace means the wrong place.

    In 2022 an international group published guidance on how to prevent the mistake.
    Her family hoped that something good would come of her death.
    The death of [[case-bromiley|Elaine Bromiley]] in 2005 had raised the same problem of speaking up.
  `,
  disagree: "A report from the inquest gives her age as 61. ITV gives 60.",
  sources: ["pfdLogsdail", "paLogsdail", "pumaGuide", "itvLogsdail", "harmerFull"]
},
{
  id: "halothane-study", name: "The National Halothane Study", year: 1966, where: "United States",
  cause: "toxicity",
  people: [],
  notPeople: "National Research Council, World Health Organization, United States",
  one: "An American study of about 856,000 operations asked whether halothane could destroy the liver.",
  happened: `
    [[drug-halothane|Halothane]] came into use in the United States in 1958.
    Soon a few reports described patients who died of liver necrosis, the death of liver tissue, after operations with it.
    Doctors began to diagnose “halothane hepatitis”, although no study had confirmed that the drug was the cause.
    The National Research Council put the question to the head of anesthesia at Stanford.
    He asked a new research fellow to design and run a study.
    It began in July 1963.
    Thirty-four medical centers reported all their deaths after surgery from 1959 to 1962.
    They also gave details of a random sample of about 38,000 operations.
  `,
  why: `
    The main problem was to learn whether different anesthetics went with different death rates once other differences between patients were allowed for.
    The authors of the report said that computers had only just made such heavy arithmetic possible.
  `,
  changed: `
    A summary came out in September 1966.
    A 1969 review said the survey tended to show that liver damage was no more common after halothane than after other anesthetics.
    The review added that when acute necrosis did occur with no other apparent cause, halothane was more likely to have been the anesthetic.
    A paper in 1968 used the study to compare death rates between hospitals.
    In 2023 a WHO committee recommended adding [[drug-sevoflurane|sevoflurane]] to the list of essential medicines and marking halothane for removal in 2025.
  `,
  disagree: "In 1968 a group that collected 150 cases of fulminant hepatitis found that halothane may matter more as a cause than had been suspected, by the account in the 1969 review.",
  sources: ["keiding14", "halo66", "natHalo", "read69", "halo68", "who23"]
},
{
  id: "jeffrey-lawson", name: "Jeffrey Lawson", year: 1985, where: "Washington, D.C., United States",
  cause: "untreated",
  people: [
    { name: "Jeffrey Lawson", status: "historic" },
    { name: "Jill Lawson", status: "living" },
    { name: "Kanwaljeet Anand", status: "living" }
  ],
  notPeople: "The Washington Post, Washington Post, American Academy",
  one: "Jeffrey Lawson, a premature baby, had heart surgery in 1985 with a drug to keep him still and no anesthetic.",
  happened: `
    Jill Lawson went into labor in February 1985, 26 weeks into her pregnancy.
    Her son had an operation to tie off the ductus arteriosus, a vessel near the heart.
    He was given only [[drug-pancuronium|pancuronium]], which relaxes the muscles.
    He died a month later.
    His mother read his records and found that he had been given no anesthesia, though a doctor had assured her he would be.
    The public reacted with anger after The Washington Post printed her account, and other parents came forward.
  `,
  why: `
    One belief was that drugs could not be used safely in babies.
    Some also believed that newborns felt no pain because their nerves were not mature, though not everyone agreed.
    A review in 1985 of more than 40 reports on premature newborns found that 76% had been given only a muscle relaxant, with or without [[drug-nitrous|nitrous oxide]].
  `,
  changed: `
    In 1987 [[person-anand|Kanwaljeet Anand]] and colleagues published a trial of [[drug-fentanyl|fentanyl]] in premature babies having the same operation.
    Those without it had a stronger stress response and more trouble with circulation afterward.
    In September 1987 the American Academy of Pediatrics published a paper on anesthesia for newborns.
    A journal for operating room nurses printed a piece by Jill Lawson in 1988 under the title “Unanesthetized infants question raised again”.
    A 2021 article says that her campaign helped start the study of pain in children.

    See also [[hard-newborns-without-pain-relief|newborns without pain relief]].
  `,
  disagree: "One account says that he died a month after the operation, and another says five weeks.",
  sources: ["birnie21", "iflLawson", "avma01", "friesen", "anand87", "anandThesis", "aap87", "lawson88"]
},
{
  id: "dental-deaths", name: "Deaths in British dental chairs", year: 1998, where: "Edinburgh, Scotland",
  cause: "monitoring",
  people: [{ name: "Darren Denholm", status: "historic" }],
  notPeople: "General Dental Council, National Health Service, House of Lords",
  one: "Darren Denholm, a healthy boy of 10, died in Edinburgh in 1998 after going to have a tooth out.",
  happened: `
    He had [[tech-general|general anesthesia]] at a dental clinic on October 9.
    A judge held an inquiry and put the death down to a disturbed heart rhythm and a reaction to the anesthetic drugs.
    He listed steps that might have saved the boy.
    One was to use [[drug-sevoflurane|sevoflurane]] in place of [[drug-halothane|halothane]], or to use halothane with more care.
    Another was to attach the heart monitor as soon as he was asleep, before the dentist began.
  `,
  why: `
    Dental treatment under general anesthesia became easy to get after the National Health Service began in 1948.
    The judge noted two million general anesthetics in 1967, and about 300,000 for dental work in 1998.
    The judge found that the risks of the anesthetic had not been explained and that other choices had not been discussed.
    A table given to the House of Lords listed six dental anesthesia deaths from 1996 to 1998, all in dental practices.
  `,
  changed: `
    On November 10, 1998, the General Dental Council restricted general anesthesia in dental surgeries.
    In 2000 the judge asked for thought to be given to ending it there and keeping it to hospitals with intensive care.
    A 2020 paper says that such deaths fell to none after the work moved to hospitals.
  `,
  disagree: "The 2020 paper dates the move to January 1, 2001, but in September 2000 a minister had said that it would wait until 2002.",
  sources: ["denholmFai", "robertsDent", "hlDent98", "hlDent00"]
},
{
  id: "rapacuronium", name: "The withdrawal of rapacuronium", year: 2001, where: "United States",
  cause: "toxicity",
  people: [],
  notPeople: "United States, Food and Drug Administration",
  one: "Rapacuronium won approval in the United States in August 1999, and its maker withdrew it in March 2001.",
  happened: `
    [[drug-rapacuronium|Rapacuronium]] was a muscle relaxant proposed as a replacement for [[drug-sux|succinylcholine]] when a breathing tube had to go in fast.
    In a trial of the two drugs, the tube was in within 60 seconds in all the patients given rapacuronium.
    Trouble came from [[term-bronchospasm|bronchospasm]], a sudden tightening of the airways.
    In May 2001 a journal printed reports of it in infants and children.
    By then all batches had been withdrawn.
    A later paper says that bronchospasm was frequent and had caused deaths.
  `,
  why: `
    Laboratory work published in 2003 offered a possible mechanism.
    The drug blocks a receptor on the nerves to the airway, so they may release more acetylcholine, which makes the airway muscle tighten.
    Doctors in Philadelphia looked back at 287 young patients given the drug and found that 12 had bronchospasm as anesthesia began.
    The risk was higher in [[tech-rapid-sequence|rapid sequence induction]] and in patients with a history of reactive airways.
  `,
  changed: `
    The FDA announced in March 2012 that it was withdrawing the approval.
    Federal rules now list every product that contains rapacuronium among those withdrawn or removed for reasons of safety or effectiveness.
  `,
  disagree: "The trial, published in 1999, had found about as many adverse effects with one drug as with the other.",
  sources: [
    "bartkowski", "frRapa", "rapaTrachea", "flemingRap", "meakin01", "kron01", "rapaMech", "rajchert02",
    "cfrWithdrawn"
  ]
},
{
  id: "propofol-infusion", name: "Propofol infusion syndrome", year: 1992, where: "Britain",
  cause: "toxicity",
  people: [],
  notPeople: "The Lancet",
  one: "In 1992 doctors in Britain described five children who died in intensive care after [[term-sedation|sedation]] with propofol.",
  happened: `
    The youngest was 4 weeks old and the oldest 6 years, and all five had infections of the airways.
    They were in three intensive care units.
    All were kept sedated with [[drug-propofol|propofol]].
    Acid built up in the blood, the heart slowed and then it failed, and treatment did not help.
    The authors could not name the exact cause, but wrote that propofol may have contributed.
  `,
  why: `
    In 1998 a paper drew on 18 children who had suffered serious unwanted effects during propofol infusions, and set out what they had in common.
    It was titled “Propofol infusion syndrome in children”, and it did not claim to have proved the cause.
    The syndrome is rare and has no widely accepted definition.
  `,
  changed: `
    Use of the infusions in children’s intensive care fell after the reports.
    The syndrome was reported in adults as well, and drew wide notice after a paper in The Lancet on seven cases in one intensive care unit for brain patients.
    The American label says that propofol is not indicated for sedation in children’s intensive care, because its safety there has not been established.
    A review found 153 cases published between 1986 and 2015, and 78 of the patients had died.
  `,
  disagree: `
    The label reports a trial of 327 children in intensive care in which 25 died, 12 of them on one strength of propofol and 9 on another.
    It adds that the differences in death rate between the groups were not statistically significant, so they could have been chance.
  `,
  sources: ["parke92", "bray98", "krajcova15", "labDipr17"]
},
{
  id: "zion", name: "Libby Zion", year: 1984, where: "New York, United States", cause: "coordination",
  people: [{ name: "Libby Zion", status: "historic" }, { name: "Sidney Zion", status: "recent" }],
  notPeople: "New York Hospital, New York",
  one: "Libby Zion, a college student of 18, died in a New York hospital in March 1984, hours after she was admitted.",
  happened: `
    She had been ill at home for days with a high fever and an earache.
    She told the staff that she took Nardil, a drug for depression.
    She was given Demerol, a brand of [[drug-meperidine|meperidine]], which should not be combined with Nardil.
    Her temperature rose to 107.8 degrees Fahrenheit, and she died.
    Her father, Sidney Zion, sued the hospital on behalf of her estate.
  `,
  why: `
    A grand jury met in 1986 and found too little evidence to charge anyone with a crime.
    It blamed a system that let doctors in training treat very sick people without supervision.
    It also said that their long hours worked against good care.
  `,
  changed: `
    A state committee reported in October 1987, and its work led to new hospital rules.
    From July 1, 1989, doctors in training with patients in New York hospitals could be scheduled for no more than 80 hours a week on average, and no more than 24 hours in a row.
    In 2002 the national body that accredits training programs decided to make similar limits binding across the country.
  `,
  disagree: `
    A New York appeals court dated the death to March 5, 1985, a year later than the other accounts.
    The jury in the family’s lawsuit found her half to blame for not telling the doctors about [[drug-cocaine|cocaine]] and other drugs, and the judge set aside the part that tied her death to cocaine.
  `,
  sources: ["bell03", "zionPenn", "labMep", "zionApp", "nycrr405"]
},
{
  id: "awareness-campaign", name: "Carol Weihrer and the awareness campaign", year: 1998,
  where: "United States", cause: "monitoring",
  people: [{ name: "Carol Weihrer", status: "recent" }],
  notPeople: "Joint Commission, Supreme Court, Anesthesia Awareness Campaign, United States, Associated Press",
  one: "Carol Weihrer was awake and unable to move while surgeons removed her eye in January 1998.",
  happened: `
    She had chosen the operation because the pain in the eye was so bad.
    A muscle relaxant kept her still, and the anesthetic was too weak.
    The Associated Press said that the operation lasted five hours.
    She reached a settlement out of court, and she lived with post-traumatic stress disorder.
    Weihrer founded the Anesthesia Awareness Campaign and told her story as a witness in a Tennessee court case.
    In 2004 she said that she had spoken by phone with well over 2,000 victims.
  `,
  why: `
    Reports of [[term-awareness|awareness]] are far more common when a drug has been used to block the muscles.
    A study at seven American medical centers, published in 2004, found 25 cases among 19,575 patients.
    The authors reckoned on about 26,000 cases a year in the United States.
  `,
  changed: `
    In 2004 the Joint Commission, which accredits American hospitals, sent out an alert on awareness.
    It asked hospitals to teach their staff about awareness and to help patients who had been through it.
    The alert was retired in June 2016.
    A trial in 2011 of more than 6,000 patients at high risk did not show that a [[kit-brain-monitor|brain monitor]] was better than measuring the gas the patient breathed out.

    See also [[culture-awake|the film Awake]].
  `,
  disagree: `
    A survey by British and Irish anesthesiologists, published in 2014, counted the cases that patients had reported and put the rate near 1 in 19,600.
    Some anesthesiologists worried in 2004 that her campaign was causing undue fear.
  `,
  sources: [
    "abdur05", "apAware04", "cbsAware04", "nap5Pandit", "sebel04", "jcAware04", "ictAware", "bagRecall"
  ]
},
{
  id: "copenhagen-ward", name: "The students of Blegdam Hospital", year: 1952, where: "Copenhagen, Denmark",
  cause: "breathing",
  people: [],
  notPeople: "Blegdam Hospital",
  one: "When polio stopped hundreds of people in Copenhagen from breathing in 1952, medical students squeezed bags of gas for them by hand.",
  happened: `
    At the height of the epidemic, 50 people a day came into Blegdam Hospital.
    More than 2,700 patients were admitted from July to December, and in 316 the breathing or the throat was paralyzed.
    Surgeons cut an opening in the windpipe and put in a tube with a [[kit-cuff|cuff]], and somebody then had to press the bag day and night.
    The students had a few hours of teaching and went to the wards.
    A British matron who visited in June 1953 found one beside every bed on a ward, on shifts of eight hours.
    The patients were fond of their students and did not want to swap them for machines.
    The students read to them, played games and learned to read their lips.
    None of them caught polio while on duty there.
  `,
  why: "The hospital had one modern iron lung, a tank that breathes for the patient, and a few older devices.",
  changed: `
    The matron was told that the death rate in the worst forms had been 100% in July and August, 50% in September and 25% in October.
    It then went back up to 33%.
    Machines later took over from the students.
    In December 1953 what is called the first intensive care unit opened at another hospital in the city, the work of [[person-ibsen|the anesthesiologist who had proposed the bags]].
  `,
  disagree: "One history counts 200 students, and another counts 250 a day and about 1,500 in all.",
  sources: ["westPolio", "rcnPolio53", "ibsen24", "ibs", "berthelsen03"]
},
{
  id: "beecher-paper", name: "Beecher’s paper on ethics", year: 1966, where: "Boston, United States",
  cause: "consent",
  people: [{ name: "Henry Beecher", status: "historic" }],
  notPeople: "New England Journal, National Institutes, Food and Drug Administration, American Medical Association",
  one: "In June 1966 the anesthesiologist Henry Beecher published 22 examples of research that he thought unethical.",
  happened: `
    In 1954 [[person-beecher|Beecher]] and Todd reported six times the death rate with [[drug-curare|tubocurarine]] as with no muscle relaxant.
    He spoke about research ethics to science reporters in March 1965.
    The Journal of the American Medical Association turned his paper down as too long and controversial.
    At the New England Journal of Medicine, six of seven reviewers opposed it, and the editor printed it anyway.
    In one study, researchers held back penicillin from more than 500 men with strep throat, and about 5% of them developed rheumatic fever.
    In another, they gave hepatitis to disabled children on purpose.
    In a third, live cancer cells were injected into 22 people.
    Beecher named no researchers.
  `,
  why: `
    He wrote that such work was not rare.
    It had been printed in leading medical journals, and many of the studies had federal money.
  `,
  changed: `
    The National Institutes of Health made new rules for the research it paid for, with proof of consent and review by outside panels.
    On August 30, 1966, the FDA published a policy on consent for tests of new drugs in people.
    Beecher himself put more trust in a responsible investigator than in rules.
  `,
  disagree: `
    Beecher left his own experiments out, and he had given LSD to student volunteers.
    A history of the paper points out that he had not mentioned consent in his article on those tests.
  `,
  sources: ["beecher66", "facsBeecher", "miller", "statBeecher", "fdaConsent66"]
},
{
  id: "execution-drugs", name: "The shortage of execution drugs", year: 2011,
  where: "United States and Europe", cause: "supply",
  people: [],
  notPeople: "Food and Drug Administration, United States, European Union",
  one: "In 2011 the only American maker of an anesthetic used in [[hard-executions|executions]] said that it would stop making it, and Europe limited its export.",
  happened: `
    [[drug-thiopental|Thiopental]], an anesthetic, was commonly used in American executions.
    In January 2011 Hospira, the only American maker, said that it would stop making the drug.
    The company had planned to produce it in Italy, and officials there demanded that none of it be used in executions.
    Several states had begun to order from a wholesaler in Britain.
    The FDA held the first two shipments, because the drug did not appear to be approved.
    It let them go once state officials explained what they were for.
  `,
  why: `
    European exporters objected to being tied to executions through products that they had developed for medicine.
    In July 2011 Lundbeck, the maker of another sedative, said that it would refuse orders from prisons in states that carry out executions.
  `,
  changed: `
    In November 2010 Britain decided to require a license to export [[drug-thiopental|thiopental]] to the United States.
    The European Union followed in December 2011 with a control on a group of drugs that includes thiopental.
    It chose not to ban such exports outright, because the drugs are also used for anesthesia and sedation.
    In July 2012 Britain announced the same step for [[drug-propofol|propofol]], after Missouri decided to use it in executions.
    In July 2013 an American appeals court ruled that the FDA had broken its duties by letting unapproved thiopental in.
  `,
  disagree: "The court wrote that the last American maker had stopped in 2009, more than a year before Hospira’s announcement.",
  sources: ["dpi", "ukPropExp", "cookFda", "eu1352", "dpicLund"]
},
{
  id: "epidural-iv", name: "An epidural drug in a vein", year: 2004, where: "Swindon, England",
  cause: "mixup",
  people: [],
  notPeople: "Great Western Hospital, National Patient Safety Agency, Bristol Crown Court",
  one: "A nurse of 30 died in 2004 after giving birth in Swindon, because a drug meant for an epidural was run into a vein.",
  happened: `
    Her son was born at the Great Western Hospital on May 11, and he survived.
    She should have been given salt water through a drip.
    What she got was [[drug-bupivacaine|bupivacaine]], a strong anesthetic for [[tech-epidural|epidurals]] that should have gone into the area of the spinal cord.
    The poisoning caused a heart attack, a news report said, and she died the same day.
    She was not the only one, because three such deaths were reported between 2000 and 2004.
  `,
  why: `
    The two kinds of fluid were kept on the same racks, in packs that looked almost the same.
    A jury at the inquest in 2008 found that she had been unlawfully killed, and that poor storage of drugs on the maternity unit had led to the death.
    The safety agency for the health service also warned that the same sets of tubing might be in use for epidurals and for veins.
  `,
  changed: `
    In March 2007 the National Patient Safety Agency advised hospitals in England and Wales to label bags for epidurals in large type.
    It also advised them to keep those bags in a separate cupboard or refrigerator.
    The agency had counted six cases of the same mix-up between January 2005 and May 2006.
    In May 2010 a court in Bristol fined the hospital trust £75,000 for putting patients at risk, with £25,000 in costs.
  `,
  disagree: "One report says that she died three hours after the birth, and another says within an hour of the mistake.",
  sources: ["niSwindon", "chopsy10", "npsa21"]
},
{
  id: "frostick", name: "Margaret Frostick", year: 1995, where: "Indiana, United States", cause: "fire",
  people: [{ name: "Margaret Frostick", status: "historic" }],
  notPeople: "Porter Memorial Hospital, Lahey Clinic, Food and Drug Administration",
  one: "Margaret Frostick, 78, was burned in an operating room in Indiana in 1995 when her oxygen mask caught fire.",
  happened: `
    She was to have an artery in her neck cleared at Porter Memorial Hospital.
    She breathed extra [[drug-oxygen|oxygen]] through a mask, which came in one size and did not seal to her face.
    Drapes separated the mask from the electric tool that the surgeon used.
    They also hid her face from everyone except the anesthesiologist.
    The tool made a popping sound, and after a check of its settings the operation went on.
    There was a second pop, and she began to squirm under the towels.
    Her face and chest were burned.
  `,
  why: `
    A medical panel found in August 1996 that her doctors had met the standard of care.
    In December 1999 an appeals court ordered a new trial.
    It said that anyone can understand that a fire may follow when a tool that sparks is used near oxygen.
    She had died in July 1998, and her daughter carried the case on.
  `,
  changed: `
    A study of American malpractice claims, published in 2013, found 103 for operating room fires.
    Electric cautery had started 90% of those fires.
    Most of the cautery fires came during [[term-monitored-anesthesia-care|monitored anesthesia care]].
    In 2012 the FDA advised teams to give no more oxygen than the patient needs.
    Oxygen also fed the fatal [[case-explosion|explosion]] at the Lahey Clinic in 1938.
  `,
  sources: ["goldIshak", "mehta13", "fdaFires", "woodbridge"]
},
{
  id: "lipid-rescue", name: "The first lipid rescue", year: 2006, where: "New York, United States",
  cause: "toxicity",
  people: [{ name: "Guy Weinberg", status: "living" }],
  notPeople: "Mount Sinai School, American Heart Association",
  one: "In 2006 doctors in New York reported that a fat solution had helped to restart the heart of a man thought to be poisoned by a local anesthetic.",
  happened: `
    The man was middle-aged, and an injection to numb the nerves of a limb had combined [[drug-mepivacaine|mepivacaine]] and [[drug-bupivacaine|bupivacaine]].
    His heart stopped soon after it.
    Standard resuscitation failed for about 20 minutes.
    Then the team gave him [[drug-lipid-emulsion|lipid emulsion]], and soon his vital signs were normal.
    He recovered fully.
  `,
  why: `
    The idea came from rats.
    In 1998 [[doc-weinberg-lipid|Guy Weinberg]] and colleagues in Chicago reported on something noticed by chance, that rats given fat by vein could stand more bupivacaine before their hearts stopped.
    They suggested that it might one day treat this poisoning in people.
    In a later study of dogs, circulation came back in all those given lipid and in none given salt water.
    One explanation is that the fat binds the drug and draws it out of the tissue it is harming.
  `,
  changed: `
    In August 2006 doctors in Dresden reported another rescue, of a woman of 84 who had been given [[drug-ropivacaine|ropivacaine]] by mistake.
    Two websites began to collect such cases.
    The American Heart Association added lipid to its advice on resuscitation after a local anesthetic overdose.
  `,
  disagree: "The New York report called the cause “presumed”, and Weinberg later warned that failed attempts are less likely to be reported.",
  sources: ["rosenb06", "lipid", "weinb98", "litz06"]
},
{
  id: "bristol", name: "The Bristol heart inquiry", year: 1995, where: "Bristol, England",
  cause: "coordination",
  people: [
    { name: "Stephen Bolsin", status: "living" },
    { name: "John Roylance", status: "living" },
    { name: "Al Aynsley-Green", status: "living" }
  ],
  notPeople: "Bristol Royal Infirmary, House of Commons, National Patient Safety Agency",
  one: "More babies died after heart surgery in Bristol than at similar hospitals, and an anesthesiologist gathered the figures.",
  happened: `
    People raised concerns about children’s heart surgery in the city as early as 1986 or 1987.
    Stephen Bolsin, an anesthesiologist at the Bristol Royal Infirmary, first wrote to John Roylance, who ran the health district, in 1990.
    In July 1992 he and a colleague began to tabulate the results of 233 children.
    He showed his figures to more and more colleagues, and was told to check them and to talk to those whose work worried him.
    The surgery was formally stopped only in 1995, and some operations were done even after that.
  `,
  why: `
    A public inquiry studied the years from 1984 to 1995.
    It found that from 1991 to 1995, 30 to 35 more children under 1 died after [[tech-hypothermia|open-heart surgery]] than might be expected at a typical unit in England.
    About a third of the children who had such surgery got less than adequate care.
    The heart doctors worked in one hospital and the surgeons in another.
    Each outside body thought that another was watching the quality of care, and none was.
  `,
  changed: `
    The report came out in July 2001 with nearly 200 recommendations.
    The health secretary told the House of Commons that it had been left to Bolsin, a whistleblower, to start the events that ended the surgery.
    He named Al Aynsley-Green, who had studied [[person-anand|the stress of surgery in newborns]], to a new post over health services for children.
  `,
  sources: ["hcBristol", "brisReport", "anand87"]
},
{
  id: "ewing", name: "Gordon Ewing", year: 2006, where: "Glasgow, Scotland", cause: "airway",
  people: [{ name: "Gordon Ewing", status: "recent" }],
  notPeople: "Victoria Infirmary, Royal College",
  one: "Gordon Ewing, 44, died in Glasgow in 2006 while he was being put to sleep for an operation on a broken finger.",
  happened: `
    He said before the operation that he wanted to be asleep for it.
    The first attempt to place a [[term-intubation|breathing tube]] failed, because the anesthesiologist could not see the voice box.
    A [[kit-lma|laryngeal mask]] then got air into him for a while.
    The staff changed to another kind of laryngeal mask, made to guide a breathing tube, and it failed as they took it out.
    That left him without a secure airway.
    A long hollow guide called an airway exchange catheter, which nobody had fixed in place, slid down and pierced his right lung.
    Oxygen was then sent through it at a high flow, and the gas went into his tissues.
  `,
  why: `
    A judge heard ten days of evidence in November 2009.
    She found that stopping the anesthetic and letting him wake up might have saved him.
    Three experienced anesthesiologists were there, and none of them considered it.
    Nobody was properly trained to use the catheter.
    It was rarely used, yet it lay ready on a general emergency trolley.
  `,
  changed: `
    The judge thought that the parts had probably failed because they had been used many times.
    By 2010 disposable tubes were in routine use.
    The judge asked for her findings to go to the Royal College of Anaesthetists.

    See also [[tech-awake-intubation|awake intubation]].
  `,
  sources: ["ewingFai"]
}
];

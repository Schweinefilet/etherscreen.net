// Case files. One patient, one day or one place that changed how the job is done.
// Three short parts each: what happened, why, and what changed. No blame that a court, a coroner or a review did not give.
const CASES = [
{
  id: "greener", name: "Hannah Greener", year: 1848, where: "Winlaton, England", cause: "toxicity",
  people: [{ name: "Hannah Greener", status: "historic" }, { name: "Thomas Meggison", status: "historic" }, { name: "John Snow", status: "historic" }, { name: "John Fife", status: "historic" }, { name: "James Young Simpson", status: "historic" }],
  one: "Hannah Greener, 15, died under chloroform on January 28, 1848.",
  happened: "She lived near Newcastle and needed a toenail removed. Thomas Meggison poured about a teaspoon of [[drug-chloroform|chloroform]] on a tablecloth and held it to her nose. After half a minute her arms went stiff. He gave her brandy, and she had difficulty swallowing it. By his account she was dead within two minutes of the first breath. Hers is the first known death under chloroform, and it came less than three months after [[person-simpson|James Young Simpson]] had introduced the drug.",
  why: "The inquest found that congestion of the lungs had most probably caused the death. The surgeon Sir John Fife thought that something unusual in her constitution was to blame. [[person-snow|John Snow]] disagreed and said that the drug had acted on the nervous system. He thought that a cloth let the drug act too fast, and that another method would avoid it. A local history says that her heart most likely lost its rhythm.",
  changed: "Snow collected the deaths that followed and wrote about them. In 1858 he advised that the vapor should make up 4% or 5% of the air.",
  sources: ["wawersik", "snowList", "snowPaper", "winlaton", "snowLetter", "snowBristol"]
},
{
  id: "explosion", name: "The exploding anesthetic", year: 1938, where: "Boston, United States", cause: "fire",
  people: [{ name: "Maude Branton", status: "historic" }, { name: "Philip Woodbridge", status: "historic" }, { name: "Ralph Tovell", status: "historic" }, { name: "Warren Horton", status: "historic" }],
  notPeople: "Lahey Clinic, Los Angeles, Hartford Hospital, Massachusetts Institute, Second World, War British",
  one: "Anesthetic gases exploded in operating rooms and killed patients in 1931 and 1938.",
  happened: "[[drug-ether|Ether]] and [[drug-cyclopropane|cyclopropane]] burn, and mixed with oxygen they explode. In 1931 Time magazine reported the death of Maude Branton, 43, a clergyman’s wife. The ether, oxygen and nitrous oxide she was breathing had exploded in a Los Angeles hospital. A coroner’s jury found that nobody was to blame. In 1938 a mixture of cyclopropane and oxygen exploded at the Lahey Clinic in Boston and killed a patient. The staff had taken all the precautions known at the time. Soon after, Hartford Hospital in Connecticut had an explosion like it.",
  why: "Sparks of static electricity set the gases off. The precautions of the day did not stop the sparks.",
  changed: "Philip Woodbridge at Lahey and Ralph Tovell at Hartford looked for a way to stop the sparks. They worked with Warren Horton, who ran biological engineering at the Massachusetts Institute of Technology. The result was the Horton intercoupler, a device that kept the patient, the table, the gas machine and the anesthesiologist at the same electrical charge. In 1939 Woodbridge also wrote to a maker of equipment about another danger, giving the wrong gas, and asked for pins and holes that match for each gas.\n\nIn the Second World War British anesthetists favored [[drug-trichloroethylene|trichloroethylene]], because it did not catch fire. What ended the explosions was a change of drug. [[drug-halothane|Halothane]], which does not burn, reached patients in 1956.",
  sources: ["timeBranton", "woodbridge", "fireMac", "asa", "bokochCyclo", "labHal", "natHalo"]
},
{
  id: "pearl-harbor", name: "Thiopental at Pearl Harbor", year: 1941, where: "Hawaii, United States", cause: "toxicity",
  people: [{ name: "Halford", status: "historic" }, { name: "Frank Bennetts", status: "recent" }],
  notPeople: "Tripler Army, Pearl Harbor, Mayo Clinic, Army Hospital",
  one: "The records do not support the story that thiopental killed hundreds at Pearl Harbor.",
  happened: "Japan attacked Pearl Harbor on December 7, 1941. A story spread afterward that [[drug-thiopental|thiopental]] had killed hundreds of the wounded in surgery. Nurses gave nearly all the anesthetics. Tripler Army Hospital had three nurse anesthetists. In January 1943 the surgeon F. J. Halford, who had been assigned to Tripler in the emergency, published a paper against thiopental in war surgery. He called anesthesia by vein “an ideal method of euthanasia”.",
  why: "The danger was real, because the drug can kill a patient who has lost a lot of blood. The number of deaths was not checked at the time, because casualty figures were kept secret until the war ended. Tripler received 344 people who were wounded and alive, and 13 of them died, of any cause.",
  changed: "Halford went back to [[drug-ether|ether]], dripped onto an open mask, as the best choice in war. An editorial printed with his paper explained how to use thiopental safely, and it did much to bring the drug back.\n\nIn 1995 Frank Bennetts, a British anesthetist, went through wartime papers that had since been released. He put the extra deaths at four or five.",
  disagree: "Bennetts thought that the story had been grossly exaggerated. A later article in the Journal of Military and Veterans’ Health holds that the death rate was well above normal. It also says that the true number will never be known.",
  sources: ["bennetts", "crowhurst"]
},
{
  id: "woolley-roe", name: "Woolley and Roe", year: 1947, where: "Chesterfield, England", cause: "contamination",
  people: [{ name: "Albert Woolley", status: "historic" }, { name: "Cecil Roe", status: "historic" }, { name: "Malcolm Graham", status: "historic" }, { name: "Robert Macintosh", status: "historic" }],
  notPeople: "Court of Appeal, North Derbyshire, Derbyshire Royal, Royal Hospital, Las Vegas",
  one: "Two men were left paralyzed by spinal anesthetics given at one hospital on the same day.",
  happened: "On October 13, 1947, Albert Woolley and Cecil Roe had minor operations at a hospital in Chesterfield. Malcolm Graham gave each of them a spinal anesthetic. The drug was cinchocaine, sold as Nupercaine. It came in glass ampoules. Both men were left paralyzed from the waist down. They sued the hospital and Graham.",
  why: "The ampoules had been kept in phenol, a disinfectant, to sterilize the glass. Graham looked at each one for cracks before he used it. The court accepted that phenol had leaked in through cracks too fine to see. [[person-macintosh|Robert Macintosh]] warned of that danger in a book, but it came out in 1951.",
  changed: "The case reached the Court of Appeal in April 1954. The judges ruled that Graham had not been negligent. In 1947, they said, a competent anesthetist would not have known of the risk. Woolley and Roe lost.\n\nThe ruling set out that doctors are judged by what was known at the time. See also [[case-las-vegas|the Las Vegas vials]], a later case of contaminated drugs.",
  sources: ["roeCourt", "asa", "mmwrVegas"]
},
{
  id: "ebert", name: "Vivi Ebert", year: 1952, where: "Copenhagen, Denmark", cause: "breathing",
  people: [{ name: "Vivi Ebert", status: "historic" }, { name: "Bjørn Ibsen", status: "recent" }],
  notPeople: "Blegdam Hospital, Smithsonian Magazine, John West",
  one: "Vivi Ebert, 12, was kept alive in 1952 by people who squeezed air into her lungs by hand.",
  happened: "Polio had paralyzed all four of her limbs, and she could not breathe or swallow as she should. [[person-ibsen|Bjørn Ibsen]], an anesthesiologist, had a [[kit-cuff|cuffed tube]] put into her windpipe through a cut in the neck. Air was then squeezed into her lungs from a bag. She fought it until Ibsen gave her [[drug-thiopental|thiopental]]. She needed the machine or the bag until January 1953.",
  why: "The Blegdam Hospital had one iron lung and six machines worn over the chest. Six to 12 patients a day came in who could not breathe well enough. About 80% of the patients with her form of polio died, even in an iron lung. At first the hospital could measure only the carbon dioxide in the blood. Doctors took the high values for a puzzling excess of alkali. Ibsen held that the patients were failing to breathe carbon dioxide out.",
  changed: "She lived, and the method was used on the others. About 1,500 students squeezed the bags for 165,000 hours in all. By March 1953 only 11% of the patients with her form of polio died. Ibsen described the method to British doctors in a paper in 1954.\n\nEbert left the hospital in 1959. She painted with a stick held in her mouth, and she married her driver. She died at 31.",
  disagree: "A 2024 history of Ibsen says that deaths fell from 87% to about 40% almost overnight. Smithsonian Magazine has them falling from 87% to barely 50% in the first week. The physiologist John West counts 200 medical students, not 1,500.",
  sources: ["ibs", "ibsen24", "westPolio", "ibsen54"]
},
{
  id: "melbourne", name: "The student in Melbourne", year: 1960, where: "Melbourne, Australia", cause: "inherited",
  people: [{ name: "James Villiers", status: "historic" }, { name: "Michael Denborough", status: "recent" }, { name: "Richard Lovell", status: "recent" }, { name: "Gaisford Harrison", status: "historic" }],
  notPeople: "Royal Melbourne, The Lancet, Cape Town",
  one: "A student whose relatives had died under anesthesia led doctors to malignant hyperthermia.",
  happened: "He was 21, an engineering student in Melbourne. He had broken his right shin and needed surgery. He was terrified of the anesthetic, because ten of his relatives had died during or after one. Theirs had been [[drug-ether|ether]]. James Villiers, his anesthetist, chose [[drug-halothane|halothane]], which was new. Ten minutes after the start his pulse rose. His blood pressure fell, he ran short of oxygen and he grew hot. Villiers packed him in ice, and he recovered.",
  why: "The reaction is now called [[slang|malignant hyperthermia]]. It is inherited, and a child of someone who carries it has an even chance of getting it. In most cases the fault lies in a channel that releases calcium inside muscle cells. Certain anesthetics make the calcium rise out of control, and the muscle burns energy and heats the body. Every inhaled anesthetic except [[drug-nitrous|nitrous oxide]] can set it off.",
  changed: "Michael Denborough and Richard Lovell studied the family and reported the case in The Lancet in 1960. Denborough, Lovell and three colleagues published the family’s deaths in a paper in 1962. Denborough later found raised levels of a muscle enzyme in many of the relatives.\n\n[[person-harrison|Gaisford Harrison]] found the same reaction in pigs in Cape Town and showed that [[drug-dantrolene|dantrolene]] treats it. A 2015 review put the death rate at below 5% in 2006, down from 80% three decades before.",
  disagree: "The American patient group dates the case to 1961. Life in the Fast Lane dates the report to The Lancet of 1960.",
  sources: ["lDen", "mhausDen", "mhReview", "denb62", "uctHarrison"]
},
{
  id: "sudbury", name: "The outlet marked oxygen", year: 1973, where: "Sudbury, Canada", cause: "mixup",
  people: [],
  notPeople: "Suburban General, Sudbury General, General Hospital, In December",
  one: "Mixed-up pipes at a new emergency wing in Sudbury killed at least nine patients in 1973.",
  happened: "Sudbury General Hospital opened new emergency rooms in May 1973. The gas lines behind the wall had been swapped, so the oxygen outlet gave [[drug-nitrous|nitrous oxide]]. Patients who were short of oxygen were given a gas with none in it. Later, 23 deaths there looked suspicious, and a jury of five sat for at least eight weeks. An inquest tied at least nine of them to the gas.",
  why: "The plans for the gas system were wrong. Nobody tested the gas before patients came in. A member of the Ontario legislature said in March 1974 that, by the evidence at the inquest, a national code from 1963 would probably have prevented it. The province had not adopted that code. Some blamed the hospital, but most of the focus was on the contractor and the architect. In the end no specific fault was assigned.",
  changed: "In May 1974 the health minister told the legislature that he would accept what the coroner’s jury and its experts had recommended, as far as it could be done. In 1977 the same fault was found at Suburban General Hospital in Norristown, Pennsylvania. About 300 patients there had been given nitrous oxide by mistake, and as many as five may have died of it.\n\nIn December 1987 two patients died in the same way at a national hospital in Kyushu, Japan. A third patient objected to the mask, and the doctor sniffed the gas and found the mistake. Japan adopted a national standard for hospital gas pipes in 1990. [[case-murphey|Charlene Murphey]] died after a mix-up of drugs.",
  sources: ["cbcSudbury", "olaMar74", "olaMay74", "timeNorristown", "apsfJapan", "nprVandy"]
},
{
  id: "albright", name: "The bupivacaine editorial", year: 1979, where: "Stanford, United States", cause: "toxicity",
  people: [{ name: "George Albright", status: "recent" }, { name: "Sol Shnider", status: "historic" }],
  notPeople: "San Francisco",
  one: "A 1979 editorial warned that bupivacaine could stop the heart.",
  happened: "[[drug-bupivacaine|Bupivacaine]] went on sale in 1965 and soon became a favorite for regional anesthesia. In the 1970s reports appeared of patients whose hearts stopped soon after an injection. In 1979 George Albright, an assistant professor at Stanford, sent the journal Anesthesiology a paper on five such cases. Reviewers called them anecdotes and advised against publication. The editor ran the paper as an editorial. Albright called it “Cardiac arrest following regional anesthesia with etidocaine or bupivacaine”.",
  why: "Albright thought that bupivacaine and a related drug, etidocaine, harmed the heart at doses close to those in normal use. Many anesthesiologists blamed lack of oxygen or poor resuscitation. In January 1984 Sol Shnider’s group in San Francisco reported dangerous heart rhythms in sheep after bupivacaine and none after [[drug-lidocaine|lidocaine]].",
  changed: "In August 1983 the FDA wrote to American doctors to advise against the strongest solution, 0.75%, for epidurals in childbirth. At a meeting that October Albright presented 49 cardiac arrests, with 21 deaths. Britain and Canada also stopped using that strength in childbirth.\n\nThe search for a safer drug led to [[drug-ropivacaine|ropivacaine]]. A treatment came later, when a fat emulsion proved to protect the heart.",
  sources: ["csaBupi", "albright79", "killoran"]
},
{
  id: "moscow", name: "The Moscow theater", year: 2002, where: "Moscow, Russia", cause: "coordination", field: "intensive-care",
  people: [],
  notPeople: "Dubrovka Theater, City Hospital, European Court, Human Rights, Pearl Harbor, Tham Luang",
  one: "One Moscow hospital received 213 hostages in half an hour.",
  happened: "On October 23, 2002, Chechen separatists took more than 900 people hostage at the Dubrovka Theater in Moscow. Russian forces stormed the building on October 26. More than 730 hostages went free. Investigators attributed 125 deaths to the assault.",
  why: "The evacuation plan called for city buses but made no provision for medical care aboard them. Witnesses described one paramedic alone with 22 critically ill passengers. Some buses carried no medical staff at all. Several doctors told investigators they had no way to tell what care a patient had already received.\n\nNeither the bus drivers nor the ambulance crews knew which hospital to head for. Four or five buses followed the ambulances to City Hospital No. 13. The hospital 20 meters from the theater took far fewer patients than planned.",
  changed: "On December 20, 2011, the European Court of Human Rights found two violations of the right to life. One concerned the planning and conduct of the rescue. The other concerned the investigation, which the judges found neither thorough nor independent. The judges found no violation in the decision to use force and gas.\n\nSee also the emergency response at [[case-pearl-harbor|Pearl Harbor]] and the rescue at [[case-tham-luang|Tham Luang]].",
  disagree: "The official experts found no direct link between the gas and the 125 deaths. The court found that the gas was a primary cause of many deaths.",
  sources: ["echrFull", "echrNote"]
},
{
  id: "bromiley", name: "Elaine Bromiley", year: 2005, where: "England", cause: "airway",
  people: [{ name: "Elaine Bromiley", status: "recent" }, { name: "Martin Bromiley", status: "living" }, { name: "Michael Harmer", status: "living" }, { name: "Glenda Logsdail", status: "recent" }],
  notPeople: "Clinical Human, Human Factors, Factors Group",
  one: "Elaine Bromiley died in 2005 after her airway could not be secured for a routine operation.",
  happened: "Elaine Bromiley was 37 and a mother. On March 29, 2005, she was put to sleep for a planned operation on her nose and sinuses. The anesthetist tried two sizes of [[kit-lma|laryngeal mask]], and neither would go in. Attempts to pass a breathing tube failed too. Her oxygen level stayed at 40% or below for about 20 minutes. By the family’s timeline, a nurse told the doctors that the set for cutting into the windpipe was ready. She died on April 11.",
  why: "Michael Harmer, a professor of anesthesia in Cardiff, reviewed the case. He found that the doctors had lost track of time. Cutting into the windpipe, he wrote, would have been very easy with the people in that room. He could not say for certain that it would have saved her. His review was not allowed to assign blame.",
  changed: "Her husband, Martin Bromiley, had asked for the review. Harmer advised that anyone in the room should feel free to make suggestions, and that somebody should keep track of the time.\n\nMartin Bromiley is an airline pilot, and he saw the same problems that pilots are trained to avoid. In 2007 he started the Clinical Human Factors Group. In 2020 [[case-logsdail|Glenda Logsdail]] died after a breathing tube went into the wrong place.",
  sources: ["harmerFull", "chfg", "pfdLogsdail"]
},
{
  id: "las-vegas", name: "The Las Vegas vials", year: 2007, where: "Las Vegas, United States", cause: "contamination",
  people: [{ name: "Dipak Desai", status: "recent" }],
  notPeople: "Las Vegas, Nevada Supreme, Supreme Court, Southern Nevada, Endoscopy Center",
  one: "Reused syringes and shared vials spread hepatitis C at endoscopy clinics in Las Vegas.",
  happened: "On January 2, 2008, Nevada’s health division told the CDC about a cluster of hepatitis C. Six people had fallen ill in the second half of 2007. All six had been to one endoscopy clinic, and five of them on the same day in September.",
  why: "Patients there were sedated with [[drug-propofol|propofol]] from vials meant for one person each. Staff used the same syringe again on a patient, which could carry blood into the vial. What was left in the vial went to the next patient.",
  changed: "More than 60,000 former patients were told to get tested. The CDC counts nine infections as part of the outbreak, and another 106 that may have been. Dipak Desai was the founding member and managing partner of the clinic. The court record says that the nurses put used syringes back into vials and used the vials again. A jury convicted him, and in 2013 he was sentenced to 18 years to life in prison.\n\nHe died in prison in April 2017. That July the court threw out the conviction for second-degree murder, for lack of evidence, and upheld the others. See also [[case-woolley-roe|Woolley and Roe]].",
  disagree: "The CDC’s first report in 2008 gives about 40,000 patients who were told. Its later table gives more than 60,000.",
  sources: ["cdcTable", "mmwrVegas", "desaiCourt", "beckDesai", "roeCourt"]
},
{
  id: "jackson", name: "Michael Jackson", year: 2009, where: "Los Angeles, United States", cause: "monitoring",
  people: [{ name: "Michael Jackson", status: "recent" }, { name: "Conrad Murray", status: "living" }, { name: "Steven Shafer", status: "living" }],
  notPeople: "Los Angeles, Las Vegas",
  one: "Michael Jackson died in 2009 after his doctor gave him propofol at home.",
  happened: "Conrad Murray, a cardiologist, was Jackson’s doctor. For two months he gave Jackson [[drug-propofol|propofol]] at home nearly every night. Jackson died on June 25, 2009. The coroner found that propofol had killed him, with sedatives of the benzodiazepine kind contributing. The coroner ruled the death a homicide.",
  why: "Propofol often stops a patient’s breathing for a while, so patients must be watched without a break. Murray had no [[kit-capnograph|capnograph]] and no heart monitor in the house. His [[kit-oximeter|pulse oximeter]] had no alarm and was not made for continuous use. He said that he had been out of the room for about two minutes. The anesthesiologist Steven Shafer told the court that Murray had made 17 serious violations of the standard of care.",
  changed: "A jury convicted Murray of involuntary manslaughter on November 7, 2011. The judge gave him four years, the longest term the law allowed. He was released in October 2013. In January 2014 a California appeal court upheld the verdict and the sentence.\n\nThe published review of the autopsy says that the standard of care for propofol was not met. See also [[case-las-vegas|the Las Vegas vials]], another case with propofol.",
  sources: ["murrayCourt", "levyMJ", "labPro", "murrayFacts", "mmwrVegas"]
},
{
  id: "murphey", name: "Charlene Murphey", year: 2017, where: "Nashville, United States", cause: "mixup",
  people: [{ name: "Charlene Murphey", status: "recent" }],
  notPeople: "Vanderbilt University, Medical Center, The Anesthesia, Patient Safety, Anesthesia Patient, Safety Foundation",
  one: "Charlene Murphey died in 2017 after she was given vecuronium instead of midazolam.",
  happened: "She was 75, a patient at Vanderbilt University Medical Center in Nashville. On December 26, 2017, she was due for a scan and asked for something for her nerves, because she was claustrophobic. Her doctor ordered Versed, a brand of [[drug-midazolam|midazolam]]. A nurse typed the letters VE into a drug cabinet that was set to look for generic names. The nurse used the override and took out [[drug-vecuronium|vecuronium]], which paralyzes. Murphey died in the early hours of December 27.",
  why: "The nurse told investigators that the name on the vial had not been checked again. The cap of the vial carried a warning that it held a paralyzing agent. Other nurses testified that they could use overrides to get around delays while the hospital was changing its systems. Federal inspectors found no hospital rule on how to watch a patient after such a drug.",
  changed: "The hospital did not report the error to regulators at first, though it had to. In March 2022 a jury found the nurse guilty of criminally negligent homicide and gross neglect of an impaired adult. The sentence was three years of probation, after which the conviction could be erased. The nurse also lost the license to practice.\n\nThe Anesthesia Patient Safety Foundation called prosecution for medical error unjust and counterproductive. The hospital took vecuronium off the list of drugs that could be had by override. Staff now have to type PARA to find a paralyzing drug. See also [[case-sudbury|the outlet marked oxygen]], where a gas was mixed up.",
  sources: ["nprVandy", "cmsVandy", "wplnVandy", "apsfCrime"]
},
{
  id: "tham-luang", name: "The cave at Tham Luang", year: 2018, where: "Chiang Rai, Thailand", cause: "field",
  people: [{ name: "Richard Harris", status: "living" }],
  notPeople: "Tham Luang, Pask Award, New England, England Journal, The New",
  one: "Twelve boys and their coach were carried out of a flooded cave under anesthesia in 2018.",
  happened: "The boys, from a soccer team, went into the cave on June 23, 2018, and flood water trapped them. British divers found them nine days later. The way out was about 2.6 kilometers, and 1.1 of them were under water. The divers called Richard Harris, an anesthetist from Adelaide who dives in caves. Asked to sedate the boys, he first refused, because he thought it would kill them.",
  why: "A boy who panicked under water could have drowned himself and the diver with him. Harris gave each boy a tablet to calm him, then [[drug-ketamine|ketamine]] and a drug to dry the saliva. The boys breathed a mixture rich in oxygen through a full face mask, with their hands tied behind them. The trip took about three hours on the first day. The ketamine did not last that long, so each boy got three or four more injections on the way.",
  changed: "All thirteen lived. Two Thai rescuers did not: one died in the cave on July 6, and one died the next year of an infection.\n\nThe team published how it was done, for others who may face the same choice. The Association of Anaesthetists gave Harris its Pask Award in 2018. See also [[case-moscow|the Moscow theater]], where many people had to be treated at once.",
  sources: ["deepAna", "aaHarris", "kunan", "echrFull"]
},
{
  id: "logsdail", name: "Glenda Logsdail", year: 2020, where: "Milton Keynes, England", cause: "airway",
  people: [{ name: "Glenda Logsdail", status: "recent" }, { name: "Elaine Bromiley", status: "recent" }],
  notPeople: "Milton Keynes",
  one: "Glenda Logsdail died in 2020 after a breathing tube was placed in her gullet.",
  happened: "Glenda Logsdail was 61, a retired radiographer. She came to hospital on August 18, 2020, with appendicitis and needed an operation. A theater practitioner was invited to try the breathing tube, in what the coroner called an impromptu training session. The tube then went into her gullet instead of her windpipe. Her heart stopped at three in the afternoon. Her brain had been without oxygen for too long, and she died on August 23.",
  why: "A [[kit-capnograph|capnograph]] shows carbon dioxide in the breath, and a tube in the gullet gives no trace. The coroner found no evidence that anyone had looked for the trace. Nobody was in charge of the emergency. The hierarchy kept others from speaking up.",
  changed: "In 2021 the coroner called the death wholly avoidable and said that neglect had played a major part. The hospital took full responsibility. The coroner pointed to a teaching video with the message that no trace means the wrong place.\n\nIn 2022 an international group published guidance on how to prevent the mistake. Her family hoped that something good would come of her death. The death of [[case-bromiley|Elaine Bromiley]] in 2005 had raised the same problem of speaking up.",
  disagree: "A report from the inquest gives her age as 61. ITV gives 60.",
  sources: ["pfdLogsdail", "paLogsdail", "pumaGuide", "itvLogsdail", "harmerFull"]
}
];

// Case files. One patient, one day or one place that changed how the job is done.
// Three short parts each: what happened, why, and what changed. No blame that a court, a coroner or a review did not give.
const CASES = [
{
  id: "greener", name: "Hannah Greener", year: 1848, where: "Winlaton, England",
  one: "Hannah Greener, 15, was the first person reported to have died under chloroform.",
  happened: "She was healthy, and she had already had one toenail out under [[drug-ether|ether]] in Newcastle. The other one was done at home in Winlaton on January 28, 1848. Thomas Meggison put [[drug-chloroform|chloroform]] on a cloth and held it to her nose. She flinched at the cut, and changed color. They gave her water and brandy, and she had trouble swallowing. She was dead within about three minutes of her first breath of it.",
  why: "The cause is not known. The inquest jury said congestion of the lungs, caused by the chloroform. [[person-simpson|Simpson]], who had introduced the drug, blamed the water and brandy. [[person-snow|Snow]] said the drug had stopped her breathing, and blamed the cloth, because on a cloth it works too fast to control. A modern review rates a fatal heart rhythm and choking as equally good explanations, and leans toward the heart. It adds that the attempts to revive her may have been what killed her.",
  changed: "She was the first person reported to have died under chloroform, less than three months after its debut. The argument over what it did to her ran for decades. In 1911 animal experiments pointed at the heart.",
  sources: ["knight", "snowLetter", "winlaton", "wlmLevy"]
},
{
  id: "explosion", name: "The exploding anesthetic", year: 1938, where: "Boston, United States",
  one: "Anesthetic gases exploded in operating rooms and killed patients in 1931 and 1938.",
  happened: "[[drug-ether|Ether]] and [[drug-cyclopropane|cyclopropane]] burn, and in oxygen they explode. In January 1931 a mixture of ether, oxygen and nitrous oxide went off in the lungs of Maude Branton, 43, in a Los Angeles hospital, and killed her. A coroner’s jury found nobody to blame. In 1938 cyclopropane and oxygen blew up at the Lahey Clinic, and that was fatal too. The staff had followed the accepted precautions. The accounts we found do not name the patient.",
  why: "Static electricity. The precautions of the day let it build up. Hartford Hospital had an explosion of its own soon after.",
  changed: "Philip Woodbridge at the Lahey and Ralph Tovell at Hartford took the problem to J. Warren Horton, an engineer at MIT. His answer in 1939 was a box of wires that tied the patient, the table, the machine and the anesthesiologist together, so that no spark had anywhere to jump. The work fed into the national fire safety rules for operating rooms. The lasting fix was to stop using gases that burn. In the 1970s American standards banned them from hospitals.",
  sources: ["timeBranton", "woodbridge", "wlmHorton", "wlmFloor"]
},
{
  id: "pearl-harbor", name: "Thiopental at Pearl Harbor", year: 1941, where: "Hawaii",
  one: "A story that thiopental killed hundreds at Pearl Harbor is not supported by the surviving records.",
  happened: "After the attack on December 7, 1941, about 1,000 people are said to have needed emergency surgery within two days. [[drug-thiopental|Thiopental]] was seven years old. There were few physician anesthetists on the scene, possibly none, and nurses gave most of the anesthetics. The story went round afterward that the drug had killed hundreds. In 1943 F. J. Halford, a civilian surgeon who had been assigned to Tripler Army Hospital, called anesthesia by vein “an ideal method of euthanasia” in war surgery.",
  why: "The danger was real. A patient in shock is easy to overdose, and few people yet knew how the drug behaved. The number is the problem. Few records were kept. Those that survive for Tripler show 344 wounded who arrived alive, and 13 of them died, of every cause.",
  changed: "In 1995 Frank Bennetts, an English anesthetist, went through wartime papers that had since been released. He accepted that overdoses had probably killed several people, and put the extra deaths at four or five, not hundreds. The staff in Hawaii went back to dripping [[drug-ether|ether]]. Bennetts credits an editorial printed in the same issue as Halford’s paper, on how to use the drug safely in shock, with bringing it back. The story is still told.",
  sources: ["bennetts", "crowhurst"],
  disagree: "Bennetts called the death rate grossly exaggerated. John Crowhurst thinks it was well above the usual wartime rate, and says the true number will never be known."
},
{
  id: "woolley-roe", name: "Woolley and Roe", year: 1947, where: "Chesterfield, England",
  one: "Two men were left paralyzed by spinal anesthetics given at one hospital on the same day.",
  happened: "On October 13, 1947, at the Chesterfield and North Derbyshire Royal Hospital, Malcolm Graham gave spinal anesthetics to Albert Woolley and Cecil Roe for minor operations. The drug was cinchocaine, from glass ampoules. Both men were left permanently paralyzed from the waist down.",
  why: "The ampoules had been soaked in phenol to sterilize the outsides. [[person-macintosh|Robert Macintosh]] told the court that it had seeped in through cracks too fine to see. The trial judge accepted that. In April 1954 the Court of Appeal agreed with him that Graham was not negligent, because competent anesthetists in 1947 did not know of the risk. The two men got nothing. Graham never believed the phenol story. In 1990 Chris Hutter offered another, which the Royal College of Anaesthetists calls more plausible: acid descaler, left in the pan that boiled the needles and syringes.",
  changed: "Spinal instruments went into the autoclave instead of the pan. The publicity did the rest. Spinals went into a steep decline in Britain that lasted about 25 years.",
  sources: ["roeCourt", "rcoaGraham"],
  disagree: "The courts found that phenol did it. Hutter’s descaler theory came 36 years after the ruling."
},
{
  id: "ebert", name: "Vivi Ebert", year: 1952, where: "Copenhagen, Denmark",
  one: "Vivi Ebert, 12, was kept alive in 1952 by people who squeezed air into her lungs by hand.",
  happened: "She was 12, and polio had paralyzed her. She was drowning in her own secretions. On August 27, 1952, [[person-ibsen|Bjørn Ibsen]] had a tube put in through a cut in her neck and squeezed air into her lungs by hand. It worked. She needed somebody or something to breathe for her without a break until January.",
  why: "She was in the worst group, the patients whose polio had reached the throat as well as the chest. Of the first 31 like that, 27 died, a death rate of 87%. Ibsen was an anesthesiologist, and used to keeping an airway clear and squeezing a bag. He had read a report from 1950 on pushing air in instead of pulling the chest out, and argued for trying it here.",
  changed: "About 1,500 people, medical and dental students among them, took turns squeezing bags for the others. The death rate fell to about one in four by the end of 1952. Vivi never walked again. She went home in 1959, slept on a ventilator, painted with a stick held in her mouth and married her former driver. She died in 1971, at 31.",
  sources: ["ibs", "cph", "copRecord", "icu60"],
  disagree: "Smithsonian Magazine has the death rate falling to 11% by March 1953. Two medical histories stop at about 25%. A third says about 40%."
},
{
  id: "melbourne", name: "The student in Melbourne", year: 1960, where: "Melbourne, Australia", cause: "inherited",
  people: [{ name: "James Villiers", status: "historic" }, { name: "Michael Denborough", status: "recent" }, { name: "Richard Lovell", status: "recent" }, { name: "Gaisford Harrison", status: "historic" }],
  notPeople: "Royal Melbourne, The Lancet, Cape Town",
  one: "A student whose relatives had died under anesthesia led doctors to malignant hyperthermia.",
  happened: "He was 21, an engineering student in Melbourne. He had broken his right shin and needed surgery. He was terrified of the anesthetic, because ten of his relatives had died during or after one. Theirs had been [[drug-ether|ether]]. James Villiers, his anesthetist, chose [[drug-halothane|halothane]], which was new. Ten minutes after the start his pulse rose. His blood pressure fell, he ran short of oxygen and he grew hot. Villiers packed him in ice, and he recovered.",
  why: "The reaction is now called [[slang|malignant hyperthermia]]. It is inherited, and a child of someone who carries it has an even chance of getting it. In most cases the fault lies in a channel that releases calcium inside muscle cells. Certain anesthetics make the calcium rise out of control, and the muscle burns energy and heats the body. Every inhaled anesthetic except [[drug-nitrous|nitrous oxide]] can set it off.",
  changed: "Michael Denborough and Richard Lovell studied the family and reported the case in The Lancet in 1960. Denborough later found raised levels of a muscle enzyme in many of the relatives.\n\n[[person-harrison|Gaisford Harrison]] found the same reaction in pigs in Cape Town and showed that [[drug-dantrolene|dantrolene]] treats it. A 2015 review put the death rate at below 5% in 2006, down from 80% three decades before.",
  disagree: "The American patient group dates the case to 1961. Life in the Fast Lane dates the report to The Lancet of 1960.",
  sources: ["lDen", "mhausDen", "mhReview", "uctHarrison"]
},
{
  id: "sudbury", name: "The outlet marked oxygen", year: 1973, where: "Sudbury, Canada",
  one: "A hospital outlet marked oxygen delivered nitrous oxide for five months.",
  happened: "Sudbury General opened a new emergency wing in May 1973. Over the next five months 23 people died there in ways that later looked suspicious. The wall outlets had been mixed up, and the one for oxygen gave [[drug-nitrous|nitrous oxide]]. The inquest was called after a six-year-old girl came in with a broken arm in September and died. The jury tied at least nine of the deaths to the gas. The hospital’s lawyers had argued that most of the 23 had nothing to do with it.",
  why: "The drawings for the pipes were wrong, and the builders followed them. Nobody tested what came out of the wall before the doors opened. The blame was spread across the hospital, the staff, the contractor and the architect, and nobody was singled out.",
  changed: "In 1977 the same thing turned up at Suburban General Hospital in Norristown, Pennsylvania. The hospital said that about 300 patients had apparently been given the wrong gas, and that as many as five may have died of it. We found no final count. In December 1987 it killed two patients in one operating room in Kyushu, Japan. The third refused the mask. The doctor sniffed it, and knew. Japan wrote a national standard for hospital gas pipes, adopted in 1990.",
  sources: ["cbcSudbury", "starSudbury", "timeNorristown", "apsfJapan"]
},
{
  id: "albright", name: "The bupivacaine editorial", year: 1979, where: "Stanford, United States", cause: "toxicity",
  people: [{ name: "George Albright", status: "recent" }, { name: "Philip Larson", status: "living" }, { name: "Sol Shnider", status: "historic" }],
  notPeople: "San Francisco",
  one: "A 1979 editorial warned that bupivacaine could stop the heart.",
  happened: "[[drug-bupivacaine|Bupivacaine]] went on sale in 1965 and soon became a favorite for regional anesthesia. In the 1970s reports appeared of patients whose hearts stopped soon after an injection. In 1979 George Albright, an assistant professor at Stanford, sent the journal Anesthesiology a paper on five such cases. Reviewers called them anecdotes and advised against publication. The editor, Philip Larson, ran the paper that October as an editorial.",
  why: "Albright thought that bupivacaine and a related drug, etidocaine, harmed the heart at doses close to those in normal use. He suspected that the drug had been injected into a vein by accident. Seizure and collapse came almost together, and resuscitation was difficult and long. Many anesthesiologists blamed lack of oxygen or poor resuscitation. In January 1984 Sol Shnider’s group in San Francisco reported dangerous heart rhythms in sheep after bupivacaine and none after [[drug-lidocaine|lidocaine]].",
  changed: "In August 1983 the FDA wrote to American doctors to advise against the strongest solution, 0.75%, for epidurals in childbirth. At a meeting that October Albright presented 49 cardiac arrests, with 21 deaths. Britain and Canada also stopped using that strength in childbirth.\n\nThe search for a safer drug led to [[drug-ropivacaine|ropivacaine]]. A treatment came later, when a fat emulsion proved to protect the heart.",
  disagree: "The California society counts five cases in Albright’s paper. Shannon and Douglas count six.",
  sources: ["shannon", "csaBupi", "killoran"]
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
  id: "bromiley", name: "Elaine Bromiley", year: 2005, where: "England",
  one: "Elaine Bromiley died in 2005 after her airway could not be secured for a routine operation.",
  happened: "She was 37, and in for a routine sinus operation on March 29, 2005. Once she was asleep, the [[kit-lma|laryngeal mask]] would not go in, and it was almost impossible to get air into her. Two consultant anesthetists and a consultant surgeon tried again and again to pass a breathing tube. Her oxygen level sat at 40% or lower for about 20 minutes. By the timeline her husband later put together, a nurse told them that the tracheostomy set was ready, and was ignored. A nurse also arranged an intensive care bed, and canceled it after seeing how the consultants took the news. Elaine Bromiley died on April 11.",
  why: "Michael Harmer’s review found that they had fixed on the tube and lost track of time. The guidelines called for another way in, and with the people in that room, he wrote, a surgical airway would have been very easy. The coroner agreed that one should have been done. Harmer also said that it was not certain she would have lived. His review was not allowed to assign blame.",
  changed: "Her husband Martin, an airline pilot, asked for an independent review, and the family released it with the names taken out. Harmer’s advice was that anyone in the room should feel able to speak up, and that one person should call out the time. Martin Bromiley founded the Clinical Human Factors Group in 2007, and the case is now a standard lesson.",
  sources: ["harmerFull", "harmer", "chfg"],
  disagree: "The review and the inquest give her death as April 11, 2005. The history page of her husband’s own charity gives March 29, the day of the operation."
},
{
  id: "las-vegas", name: "The Las Vegas vials", year: 2007, where: "Las Vegas, United States",
  one: "Reused syringes and shared vials spread hepatitis C at endoscopy clinics in Las Vegas.",
  happened: "In January 2008 health officials noticed a cluster of new hepatitis C cases. All six they confirmed that spring had been through the same endoscopy clinic. Five of the six had been there on the same day in September 2007.",
  why: "Staff used one syringe more than once on the same patient, going back into the vial for more [[drug-propofol|propofol]]. Then they used what was left in the vial for the next patient. The vials were meant for one person each.",
  changed: "More than 60,000 former patients were told to get tested. Nine infections were traced to two clinics, and 106 more were possible. In 2013 a jury convicted the owner, Dipak Desai, on 27 counts, one of them second-degree murder, and he was sentenced to life. He died in April 2017. That July the Nevada Supreme Court threw out the murder conviction, because the evidence did not tie him closely enough to the patient’s death, and let the other 26 stand. One nurse anesthetist was acquitted of murder and convicted on 16 lesser counts, which held up on appeal. Another pleaded guilty and testified.",
  sources: ["desaiCourt", "lakemanCourt", "mmwrVegas", "cdcTable", "snhdTime", "snhdTool", "rjVegas"],
  disagree: "The health district’s own pages give the number of patients warned as more than 53,000 in one place and close to 60,000 in another. The CDC says more than 60,000. A newspaper said 64,000."
},
{
  id: "jackson", name: "Michael Jackson", year: 2009, where: "Los Angeles, United States",
  one: "Michael Jackson died in 2009 after his doctor gave him propofol at home.",
  happened: "He died on June 25, 2009. His doctor, Conrad Murray, had been giving him [[drug-propofol|propofol]] at home, night after night. The coroner ruled the death a homicide by acute propofol intoxication, with sedatives of the benzodiazepine kind contributing.",
  why: "Murray was a cardiologist. Selma Calmes, the anesthesiologist who advised the coroner, wrote: “The standard of care for administering propofol was not met.” At the trial Steven Shafer listed 17 serious departures from it. There was no [[kit-capnograph|capnograph]] and no suction, and the [[kit-oximeter|pulse oximeter]] was a kind with no alarm, not meant for continuous use. Murray told the police that he had left the room for about two minutes.",
  changed: "A jury convicted Murray of involuntary manslaughter on November 7, 2011. He got four years, the maximum, and was out in October 2013. A California appeal court upheld the conviction and the sentence in January 2014. Texas revoked his license. Patients began asking whether they were getting “the Michael Jackson drug”. One anesthesiologist said that more than half of his patients now asked about propofol.",
  sources: ["murrayCourt", "levyMJ", "calmes", "murrayFacts", "milk"]
},
{
  id: "murphey", name: "Charlene Murphey", year: 2017, where: "Nashville, United States", cause: "mixup",
  people: [{ name: "Charlene Murphey", status: "recent" }],
  notPeople: "Tennessee, Vanderbilt",
  one: "Charlene Murphey died in 2017 after she was given vecuronium instead of midazolam.",
  happened: "She was 75, a patient at Vanderbilt University Medical Center in Nashville. On December 26, 2017, she was due for a scan and asked for something for her nerves, because she was claustrophobic. Her doctor ordered Versed, a brand of [[drug-midazolam|midazolam]]. A nurse typed the letters VE into a drug cabinet that was set to look for generic names. The nurse used the override and took out [[drug-vecuronium|vecuronium]], which paralyzes. Murphey died in the early hours of December 27.",
  why: "The nurse told investigators that the name on the vial had not been checked again. The cap of the vial carried a warning that it held a paralyzing agent. Other nurses testified that they could use overrides to get around delays while the hospital was changing its systems. Federal inspectors found no hospital rule on how to watch a patient after such a drug.",
  changed: "The hospital did not report the error to regulators at first, though it had to. In March 2022 a jury found the nurse guilty of criminally negligent homicide and gross neglect of an impaired adult. The sentence was three years of probation, after which the conviction could be erased. The nurse also lost the license to practice.\n\nThe Anesthesia Patient Safety Foundation called prosecution for medical error unjust and counterproductive. The hospital took vecuronium off the list of drugs that could be had by override. Staff now have to type PARA to find a paralyzing drug. See also [[case-sudbury|the outlet marked oxygen]], where a gas was mixed up.",
  sources: ["nprVandy", "cmsVandy", "wplnVandy", "apsfCrime"]
},
{
  id: "tham-luang", name: "The cave at Tham Luang", year: 2018, where: "Chiang Rai, Thailand",
  one: "Twelve boys and their coach were carried out of a flooded cave under anesthesia in 2018.",
  happened: "Twelve boys from a soccer team and their coach were found alive on July 2, 2018, about 2.5 kilometers inside a flooded cave. Richard Harris is an anesthetist from Adelaide who dives in caves. Asked to sedate the boys and have them carried out under water, he first said no. He thought it would kill them, and put the chances near zero. He came to think that leaving them would kill them too, because the monsoon was closing the cave. He did it, over three days.",
  why: "The danger was panic, which could drown the boy and the diver with him. Harris used [[drug-ketamine|ketamine]], with a tablet for nerves beforehand and a drug to dry up the saliva. Each boy wore a full face mask fed with a gas that was mostly oxygen, and had his hands and ankles tied so that he could not pull it off. The trip took about three hours on the first day and half that by the last. The drug did not last that long. So Harris taught the divers to give the next injections themselves, and each boy needed several.",
  changed: "All thirteen lived. One came out with a body temperature below 30 °C and was rewarmed. Two rescuers did not live. Saman Gunan, a former Thai navy diver, died on July 6 while resupplying air tanks. Bayroot Pakbara, a navy SEAL, died in December 2019 of an infection he had caught there. The medical team wrote the rescue up in The New England Journal of Medicine, and noted that ketamine also helps to keep a cold patient from getting colder. The Association of Anaesthetists in London gave Harris its Pask Award, for bravery.",
  sources: ["deepAna", "aaHarris", "globalHarris", "kunan", "cnbcThai"]
},
{
  id: "logsdail", name: "Glenda Logsdail", year: 2020, where: "Milton Keynes, England",
  one: "Glenda Logsdail died in 2020 after a breathing tube was placed in her gullet.",
  happened: "She was 61, a retired radiographer, and she had appendicitis. On August 18, 2020, she was put to sleep for the operation. The anesthetist invited a theater practitioner to try the breathing tube, in what the coroner called an impromptu training session, and that failed. The anesthetist then put it into her gullet instead of her windpipe. A colleague asked whether it was in the right place, and did not press the point. Her heart stopped at three o’clock. Eleven minutes later a second consultant put a tube in the right place. Her brain had gone too long without oxygen, and she died on August 23.",
  why: "The anesthetist thought it was an allergic reaction, and treated that. The [[kit-capnograph|capnograph]] trace was on the screen. The inquest heard that the reading fell to almost nothing within minutes, and that a junior doctor had mistaken another trace for it. The coroner found no evidence that anyone had checked it as she got worse. The coroner also found that nobody was clearly in charge, and that the hierarchy kept people from speaking up.",
  changed: "In July 2021 the coroner called the death wholly avoidable, and found that neglect had played a major part. The hospital apologized and took full responsibility. The British college and the Difficult Airway Society had already made a video about exactly this, and the anesthetist had not heard of it. They asked everyone who handles airways to watch it. In 2022 an international panel published new guidance on the mistake, and her family welcomed it.",
  sources: ["pfdLogsdail", "paLogsdail", "monLogsdail", "rcoaLogsdail", "pumaGuide", "itvLogsdail"],
  disagree: "ITV gives her age as 60. Reports from the inquest say 61. The coroner’s own report does not give it."
}
];

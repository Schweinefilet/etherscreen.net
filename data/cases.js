// Case files. One patient, one day or one place that changed how the job is done.
// Three short parts each: what happened, why, and what changed. No blame that a court, a coroner or a review did not give.
const CASES = [
{
  id: 'greener', name: 'Hannah Greener', year: 1848, where: 'Winlaton, England',
  one: 'Fifteen years old, and in for a toenail.',
  happened: 'She was healthy, and she had already had one toenail out under [[drug-ether|ether]] in Newcastle. The other one was done at home in Winlaton on January 28, 1848. Thomas Meggison put [[drug-chloroform|chloroform]] on a cloth and held it to her nose. She flinched at the cut, and changed color. They gave her water and brandy, and she had trouble swallowing. She was dead about three minutes after her first breath of it.',
  why: 'Nobody knows, and everybody was sure. The inquest jury said congestion of the lungs, caused by the chloroform. [[person-simpson|Simpson]], who had introduced the drug, blamed the water and brandy. [[person-snow|Snow]] blamed the cloth, because on a cloth the drug works too fast to control. A modern review rates a fatal heart rhythm and choking as equally good explanations, and leans toward the heart.',
  changed: 'She was the first person reported to have died under chloroform, less than three months after its debut. The argument over what it did to her ran for decades. In 1911 animal experiments pointed at the heart.',
  sources: ['knight', 'snowLetter', 'winlaton', 'wlmLevy']
},
{
  id: 'explosion', name: 'The exploding anesthetic', year: 1938, where: 'Boston, United States',
  one: 'The gas burned, and one spark was enough.',
  happened: '[[drug-ether|Ether]] and [[drug-cyclopropane|cyclopropane]] burn, and in oxygen they explode. In January 1931 a mixture of ether, oxygen and nitrous oxide went off in the lungs of Maude Branton, 43, in a Los Angeles hospital, and killed her. A coroner’s jury found nobody to blame. In 1938 cyclopropane and oxygen blew up at the Lahey Clinic, and that was fatal too. The staff had followed the accepted precautions.',
  why: 'Static electricity. The precautions of the day let it build up. Hartford Hospital had an explosion of its own soon after.',
  changed: 'Philip Woodbridge at the Lahey and Ralph Tovell at Hartford took the problem to J. Warren Horton, an engineer at MIT. His answer in 1939 was a box of wires that tied the patient, the table, the machine and the anesthesiologist together, so that no spark had anywhere to jump. The work fed into the national fire safety rules for operating rooms. The lasting fix was to stop using gases that burn.',
  sources: ['timeBranton', 'woodbridge', 'wlmHorton', 'wlmFloor']
},
{
  id: 'pearl-harbor', name: 'Thiopental at Pearl Harbor', year: 1941, where: 'Hawaii',
  one: 'The best known story in anesthesia, and probably not true as told.',
  happened: 'After the attack on December 7, 1941, about 1,000 people are said to have needed emergency surgery within two days. [[drug-thiopental|Thiopental]] was seven years old, and there may not have been one trained anesthesiologist on the scene. The story went round afterward that it had killed hundreds. In 1943 a surgeon who had been there, M. J. Halford, called anesthesia by vein “an ideal method of euthanasia” in war surgery.',
  why: 'The danger was real. Patients in shock collapsed or stopped breathing, oxygen was short, and few people yet knew how the drug behaved. The number is the problem. Few records were kept, and many deaths were put down to wounds.',
  changed: 'Americans went back to dripping [[drug-ether|ether]], and thiopental stayed out of favor there for more than ten years. In 1995 Frank Bennetts, an English anesthetist, went through military papers released under the Freedom of Information Act. He found nothing to support hundreds of deaths. The story is still told.',
  sources: ['crowhurst', 'samhs'],
  disagree: 'Bennetts called the death rate greatly exaggerated. John Crowhurst thinks it was well above the usual wartime rate, and says the true number will never be known.'
},
{
  id: 'woolley-roe', name: 'Woolley and Roe', year: 1947, where: 'Chesterfield, England',
  one: 'Two men, two spinals, one day.',
  happened: 'On October 13, 1947, Malcolm Graham gave spinal anesthetics to Albert Woolley and Cecil Roe, with cinchocaine from glass ampoules. Both men were paralyzed from the waist down for the rest of their lives.',
  why: 'The ampoules had been soaked in phenol to keep the outsides clean. [[person-macintosh|Robert Macintosh]] told the court that it had seeped in through cracks too fine to see. The judges accepted that, and ruled in 1954 that nobody could be blamed in 1947 for a risk nobody knew about. The two men got nothing. Many anesthetists never believed the phenol story, and Graham was one of them. In 1990 Chris Hutter offered a better one: acid descaler, left in the pan that boiled the needles and syringes.',
  changed: 'Spinal instruments went into the autoclave instead of the pan. The publicity did the rest. Spinals fell out of use in Britain for about 25 years.',
  sources: ['rcoaGraham', 'roeWiki']
},
{
  id: 'ebert', name: 'Vivi Ebert', year: 1952, where: 'Copenhagen, Denmark',
  one: 'The girl intensive care began with.',
  happened: 'She was 12, and polio had paralyzed her. She was drowning in her own secretions. On August 27, 1952, [[person-ibsen|Bjørn Ibsen]] had a tube put in her windpipe and squeezed air into her lungs by hand. It worked. She needed somebody or something to breathe for her without a break until January.',
  why: 'Before her, about 80% of patients whose polio had reached the throat died, in iron lungs. Ibsen was an anesthesiologist, and used to keeping an airway clear and squeezing a bag. He had read a report from 1950 on pushing air in instead of pulling the chest out, and argued for trying it here.',
  changed: 'About 1,500 students took turns squeezing bags for the others. Deaths among the sickest fell to 11% by March. Vivi never walked again. She went home in 1959, slept on a ventilator, painted with a brush in her mouth and married her driver. She died in 1971, at 31.',
  sources: ['ibs', 'cph']
},
{
  id: 'melbourne', name: 'The student in Melbourne', year: 1960, where: 'Melbourne, Australia',
  one: 'He was not worried about the leg.',
  happened: 'He was 21, an engineering student with a badly broken shin. What scared him was the anesthetic, because ten of his relatives had died under one. Theirs had been [[drug-ether|ether]]. So James Villiers at the Royal Melbourne gave him [[drug-halothane|halothane]], which was new. About ten minutes in, his pulse raced, his blood pressure fell and he grew hot. Villiers stopped the gas and packed him in ice. He lived.',
  why: 'It ran in the family. Some people inherit muscle that runs hot under an anesthetic gas and does not stop. It is now called [[slang|malignant hyperthermia]].',
  changed: 'Michael Denborough and a colleague called Lovell wrote it up in The Lancet in 1960, and the ten deaths had an explanation. [[person-harrison|Gaisford Harrison’s]] pigs led to a treatment, [[drug-dantrolene|dantrolene]].',
  sources: ['lDen', 'mhausDen', 'mhausDan', 'uctHarrison'],
  disagree: 'The American patient group’s tribute to Denborough dates the case to 1961. The Lancet report came out in 1960.'
},
{
  id: 'sudbury', name: 'The outlet marked oxygen', year: 1973, where: 'Sudbury, Canada',
  one: 'It was nitrous oxide.',
  happened: 'Sudbury General opened a new emergency wing in May 1973. Over the next five months 23 people died there in ways that later looked suspicious. The wall outlets had been mixed up, and the one for oxygen gave [[drug-nitrous|nitrous oxide]]. The inquest was called after Catherine Dominic, who was six, came in with a broken arm in September and died. The jury tied at least nine of the deaths to the gas.',
  why: 'The drawings for the pipes were wrong, and the builders followed them. Nobody tested what came out of the wall before the doors opened. The jury did not pin it on anyone.',
  changed: 'Not enough. In 1977 the same thing turned up at a hospital in Norristown, Pennsylvania, where about 300 patients had apparently been given the wrong gas and as many as five may have died of it. In December 1987 it killed two patients in one operating room in Kyushu, Japan. The third refused the mask. The doctor sniffed it, and knew. Japan wrote a national standard for hospital gas pipes, adopted in 1990.',
  sources: ['cbcSudbury', 'starSudbury', 'timeNorristown', 'apsfJapan']
},
{
  id: 'albright', name: 'The bupivacaine editorial', year: 1979, where: 'United States',
  one: 'Six cases were enough.',
  happened: '[[drug-bupivacaine|Bupivacaine]] had been in use since 1963. In October 1979 George Albright wrote an editorial in Anesthesiology about six patients who had collapsed after it or its cousin etidocaine, most likely because it went into a vein by accident. The seizure and the cardiac arrest came almost together. Bringing the patients back was slow, and it usually went badly.',
  why: 'Other local anesthetics did not do that. Animal work in the 1980s showed that bupivacaine grips the heart’s wiring at levels not far above the ones that cause a seizure.',
  changed: 'In 1983 the FDA warned against using the strongest solution in childbirth. [[drug-ropivacaine|Ropivacaine]], which is easier on the heart, arrived in 1996. The antidote took until 1998, and came from a man trying to make the poisoning worse. That is in the [[drug-bupivacaine|bupivacaine]] entry.',
  sources: ['shannon', 'finucane', 'obSafety', 'lipid']
},
{
  id: 'moscow', name: 'The Moscow theater', year: 2002, where: 'Moscow, Russia',
  one: 'An anesthetic with nobody watching the airway.',
  happened: 'In October 2002 Chechen gunmen took more than 800 people hostage in a theater. After 57 hours, on October 26, Russian special forces pumped an aerosol into the hall and stormed it. The gunmen went down. So did everyone else. More than 120 hostages died.',
  why: 'The officials would not say what they had used, so the doctors treating the survivors had to guess. It took hours to find out that [[drug-naloxone|naloxone]] helped. Ten years later British scientists tested the clothes of two survivors and the urine of a third. It found carfentanil and [[drug-remifentanil|remifentanil]], both cousins of [[drug-fentanyl|fentanyl]]. Opioids stop people breathing.',
  changed: 'Russia has admitted to something related to fentanyl and never said exactly what. The British team blamed the deaths on the aerosol and the poor medical care together. With those two drugs, somebody to breathe for the victims, or naloxone in time, would probably have saved many of them.',
  sources: ['riches', 'histMoscow', 'wikiMoscow'],
  disagree: 'The British paper counts 125 deaths. Wikipedia gives 132 hostages.'
},
{
  id: 'bromiley', name: 'Elaine Bromiley', year: 2005, where: 'England',
  one: 'Everything they needed was in the room.',
  happened: 'She was 37, and in for a routine sinus operation on March 29, 2005. Once she was asleep, the [[kit-lma|laryngeal mask]] would not go in, and it was almost impossible to get air into her. Two consultant anesthetists and a consultant surgeon tried again and again to pass a breathing tube. Her oxygen level sat at 40% or lower for about 20 minutes. A nurse told them that the tracheostomy set was ready. Another arranged an intensive care bed, and canceled it after seeing how the consultants took it. Elaine Bromiley died on April 11.',
  why: 'Michael Harmer’s review found that they had fixed on the tube and lost track of time. The guidelines called for another way in. With the people in that room, a surgical airway would have been easy.',
  changed: 'Her husband Martin, an airline pilot, asked for an independent review, and the family let everyone read it. Harmer’s advice was that anyone in the room should feel able to speak up, and that one person should call out the time. Martin Bromiley founded the Clinical Human Factors Group in 2007, and the case is now a standard lesson.',
  sources: ['harmer', 'lBromiley'],
  disagree: 'Life in the Fast Lane dates her death to 2007. The review is dated July 2005, and the family’s copy gives April 11, 2005.'
},
{
  id: 'las-vegas', name: 'The Las Vegas vials', year: 2007, where: 'Las Vegas, United States',
  one: 'Single use means single use.',
  happened: 'In January 2008 health officials noticed a cluster of new hepatitis C cases. Every patient had been through the same endoscopy clinic. Five of the first six had been there on the same day in September 2007.',
  why: 'Staff used one syringe more than once on the same patient, going back into the vial for more [[drug-propofol|propofol]]. Then they used what was left in the vial for the next patient. The vials were meant for one person each.',
  changed: 'About 63,000 former patients were told to get tested. Nine infections were traced to the clinics, and up to 105 more were suspected. In 2013 the owner, Dipak Desai, was convicted on 27 counts, one of them second-degree murder, and got life with a chance of parole after 18 years. A nurse anesthetist got 8 to 21 years on lesser charges.',
  sources: ['mmwrVegas', 'snhd', 'cbsVegas', 'apVegas']
},
{
  id: 'jackson', name: 'Michael Jackson', year: 2009, where: 'Los Angeles, United States',
  one: 'An operating room drug in a bedroom.',
  happened: 'He died on June 25, 2009. His doctor had been giving him [[drug-propofol|propofol]] at home. The coroner ruled it a homicide by acute propofol intoxication, with sedatives on top.',
  why: 'Conrad Murray was a cardiologist. Selma Calmes, the anesthesiologist who advised the coroner, wrote: “The standard of care for administering propofol was not met.” At the trial Steven Shafer listed 17 departures from it. There was no [[kit-capnograph|capnograph]], no suction and no [[kit-oximeter|pulse oximeter]] with an alarm. Propofol is safe with somebody watching who can take over the breathing. That is most of the job.',
  changed: 'Murray was convicted of involuntary manslaughter on November 7, 2011, and got four years, the maximum. Patients began asking whether they were getting “the Michael Jackson drug”. One anesthesiologist said that more than half of his now brought it up.',
  sources: ['calmes', 'wikiMurray', 'wikiJackson', 'milk']
},
{
  id: 'murphey', name: 'Charlene Murphey', year: 2017, where: 'Nashville, United States',
  one: 'Two drugs that start with the same two letters.',
  happened: 'She was 75, a patient at Vanderbilt, and was prescribed Versed to relax her. RaDonda Vaught, a nurse, typed VE into the drug cabinet. It listed drugs by generic name, so Versed was under [[drug-midazolam|midazolam]], and nothing came up. She used the override and typed VE again. It offered [[drug-vecuronium|vecuronium]], which paralyzes and does not sedate. Charlene Murphey died on December 27, 2017.',
  why: 'Vaught admitted the mistake as soon as it was found. Prosecutors pointed at the warnings she had missed, starting with the fact that one drug is a liquid and the other a powder. She testified that overrides were routine there that year, because the cabinets kept lagging. The hospital has never said whether that is so.',
  changed: 'Vanderbilt did not report the error to regulators, as the law required, and the death was certified as natural. An anonymous tip brought it out. In March 2022 a jury convicted Vaught of negligent homicide and gross neglect. She got three years of probation. Nursing groups warned that prosecuting mistakes teaches people to hide them.',
  sources: ['kffTrial', 'kffSentence', 'nprVaught']
},
{
  id: 'tham-luang', name: 'The cave at Tham Luang', year: 2018, where: 'Chiang Rai, Thailand',
  one: 'Thirteen anesthetics, under water.',
  happened: 'Twelve boys from a soccer team and their coach were found alive on July 2, 2018, about 2.5 kilometers inside a flooded cave. Richard Harris is an anesthetist from Adelaide who dives in caves. Asked to sedate the boys and have them carried out under water, he first said no. He thought it would kill them, and put the chances near zero. The other choice was to leave them there for months. He did it.',
  why: 'The danger was panic, which could drown the boy and the diver with him. Harris used [[drug-ketamine|ketamine]], because people keep breathing on it, with a drug to dry up the saliva. Each boy wore a full face mask fed with oxygen, and had his hands and ankles tied. The trip took about three hours and the drug lasted an hour at most. So Harris taught the divers to give the next injections themselves.',
  changed: 'All thirteen lived. The medical team wrote it up in The New England Journal of Medicine, and noted that ketamine also helps to keep a cold patient from getting colder. The Association of Anaesthetists in London gave Harris its Pask Award, for bravery.',
  sources: ['aaHarris', 'globalHarris', 'thaigerHarris', 'cnbcThai']
},
{
  id: 'logsdail', name: 'Glenda Logsdail', year: 2020, where: 'Milton Keynes, England',
  one: 'No trace, wrong place.',
  happened: 'She was 61, a retired radiographer, and she had appendicitis. On August 18, 2020, she was put to sleep for the operation. A colleague was invited to try the breathing tube, in what the coroner called an impromptu training session, and could not place it. Then it went into her gullet instead of her windpipe. Nobody realized. Her heart stopped at three o’clock. Eleven minutes later a second consultant put the tube in the right place. It was too late for her brain, and she died on August 23.',
  why: 'The anesthetist thought it was an allergic reaction, and treated that. The [[kit-capnograph|capnograph]] would have shown a flat line. The coroner found no sign that anyone had checked it as she got worse. The coroner also found that nobody was clearly in charge, and that the hierarchy kept people from speaking up.',
  changed: 'The coroner called the death wholly avoidable and found neglect. The British college and the Difficult Airway Society had already made a video about exactly this, and the anesthetist had not heard of it. They asked everyone who handles airways to watch it. In 2022 British and Australian experts published new guidance on the mistake, and her family welcomed it.',
  sources: ['pfdLogsdail', 'jepLogsdail', 'rcoaLogsdail', 'itvLogsdail'],
  disagree: 'ITV gives her age as 60. The report from the inquest says 61.'
}
];

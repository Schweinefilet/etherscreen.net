// Terms and slang. Shown in alphabetical order, whatever order they are in here.
const TERMS = [
{
  id: "ether-screen", name: "Ether screen",
  text: `
    The [[kit-screen|drape]] that stands between the anesthesiologist at the head of the table and the operation.
    It once kept ether fumes away from the surgeons.
  `,
  sources: ["behind"]
},
{
  id: "second-gas-effect", name: "Second gas effect",
  text: `
    When [[drug-nitrous|nitrous oxide]] is given with another gas, the other gas builds up in the lungs faster.
    The blood takes up so much nitrous oxide that what stays behind is more concentrated.
  `,
  sources: ["taheri", "secgas"]
},
{
  id: "mac", name: "MAC",
  text: `
    Minimum alveolar concentration, the amount of gas that keeps half of patients still when the surgeon cuts.
    A low MAC means a strong drug.
    [[person-eger|Edmond Eger]] and two colleagues proposed it as a standard in 1965.
  `,
  sources: ["lEger", "geMac", "wikidocMac", "mac65", "macStat", "ucsfEger"]
},
{
  id: "milk-of-amnesia", name: "Milk of amnesia",
  text: "A nickname for [[drug-propofol|propofol]], which is a white liquid.",
  sources: ["milk", "labPro"]
},
{
  id: "the-blood-brain-barrier", name: "The blood-brain barrier",
  text: "A joking name for the [[kit-screen|ether screen]] between the anesthesiologist and the surgeon.",
  sources: ["sdn", "behind"]
},
{
  id: "gas-passer", name: "Gas passer",
  text: "A slang name for an anesthesiologist.",
  sources: ["gasp"]
},
{
  id: "hours-of-boredom-moments-of-terror", name: "Hours of boredom, moments of terror",
  text: `
    A tongue-in-cheek description of the job, shared with flying.
    It was said of war by 1909 and of flying by 1962.
  `,
  sources: ["toff", "quote"]
},
{
  id: "bucking", name: "Bucking",
  text: "A long, forceful cough against the breathing tube.",
  sources: ["buck"]
},
{
  id: "the-redhead-rule", name: "The redhead rule",
  text: `
    The belief that redheads need more anesthetic.
    A study of 20 women, published in 2004, found that they do.
    A study with 319 redheads, published in 2015, found no difference.
  `,
  sources: ["liem", "gradwohl"]
},
{
  id: "emergence", name: "Emergence",
  text: "The last phase of an anesthetic, when the patient wakes up.",
  sources: ["toff", "tNguyen26"]
},
{
  id: "malignant-hyperthermia", name: "Malignant hyperthermia",
  text: `
    An inherited reaction to anesthetic gases other than [[drug-nitrous|nitrous oxide]] and to [[drug-sux|succinylcholine]], in which the muscles burn energy out of control and the body overheats.
    [[drug-dantrolene|Dantrolene]] treats it.
    Michael Denborough described it in 1960, after [[case-melbourne|a student]] told doctors that ten of his relatives had died under anesthesia.
  `,
  sources: ["mhReview", "labSux", "dan", "lDen"]
},
{
  id: "ether-frolic", name: "Ether frolic",
  text: `
    A party where people inhaled [[drug-ether|ether]] for fun.
    [[person-long|Crawford Long]] noticed that he fell and hit himself at them without feeling pain.
  `,
  sources: ["siLong"]
},
{
  id: "letheon", name: "Letheon",
  text: `
    The trade name [[person-morton|William Morton]] gave to his preparation of [[drug-ether|ether]].
    It is first known from an advertisement of December 9, 1846, after his patent was issued.
  `,
  sources: ["haridasLetheon", "siMorton"]
},
{
  id: "aqualumni", name: "Aqualumni",
  text: "The name that [[person-waters|Ralph Waters]]’s residents in Wisconsin gave themselves in 1937.",
  sources: ["nlmAqua"]
},
{
  id: "green-whistle", name: "Green whistle",
  text: "The [[drug-methoxyflurane|methoxyflurane]] inhaler that Australian ambulance crews give for pain.",
  sources: ["csiro", "porter"]
},
{
  id: "preoxygenation", name: "Preoxygenation",
  text: `
    Breathing pure [[drug-oxygen|oxygen]] from a mask before the anesthetic starts.
    It is meant to lower the chance of breathing trouble while the patient goes under.
  `,
  sources: ["tPehlivan26"]
},
{
  id: "induction", name: "Induction",
  text: `
    The start of a general anesthetic, with a drug into a vein or a gas through a mask, until the patient is asleep.
    A study of children’s records says that it is reported as the most distressing moment around surgery for a child.
  `,
  sources: ["medGa", "toff", "tXin26"]
},
{
  id: "intubation", name: "Intubation",
  text: `
    Placing a tube in the windpipe through the mouth or the nose.
    The tube can be connected to a ventilator, a machine that breathes for the patient.
    [[person-magill|Ivan Magill]] and [[person-macintosh|Robert Macintosh]] each designed a [[kit-blade|laryngoscope]] for it.
  `,
  sources: ["medTube", "mclachlan", "lMacBlade"]
},
{
  id: "extubation", name: "Extubation",
  text: "Taking the breathing tube out of the windpipe. Patients can still run into trouble at that moment.",
  sources: ["tKrupic26"]
},
{
  id: "laryngospasm", name: "Laryngospasm",
  text: `
    The muscles of the voice box clamp shut on their own and block the airway.
    It is a known danger when the breathing tube comes out and the patient wakes.
    It can be mistaken for [[term-bronchospasm|bronchospasm]], which is lower down.
  `,
  sources: ["tOnuki26", "tAwawdeh26", "tEstis25"]
},
{
  id: "bronchospasm", name: "Bronchospasm",
  text: `
    A tightening of the airways in the lungs, often with wheezing.
    Under anesthesia it pushes up the pressure in the airways, less air gets in, and the carbon dioxide trace of the [[kit-capnograph|capnograph]] rises slowly.
  `,
  sources: ["bronchoStat", "tSato26"]
},
{
  id: "aspiration", name: "Aspiration",
  text: `
    Stomach contents get into the windpipe and the lungs.
    The danger of it is why patients [[term-fasting|fast]] before surgery.
    One study that looked back at patient records counted it once in about 8,300 cases.
  `,
  sources: ["tLucas25", "tGuler26", "tZhou25"]
},
{
  id: "fasting", name: "Fasting",
  text: `
    No food before an anesthetic, so that the stomach is empty and [[term-aspiration|aspiration]] is less likely.
    The rules for clear drinks have grown shorter around the world.
  `,
  sources: ["tGuler26", "tDeMeyer26"]
},
{
  id: "npo", name: "NPO",
  text: `
    Short for the Latin nil per os, nothing by mouth.
    It is the order to [[term-fasting|fast]] before a procedure, and many anesthesiologists still let it begin at midnight.
  `,
  sources: ["tCorovic26", "uvaNpo", "tDeMeyer26"]
},
{
  id: "difficult-airway", name: "Difficult airway",
  text: `
    A patient whom an experienced doctor finds hard to ventilate with a mask or hard to [[term-intubation|intubate]].
    Guidelines in India tell doctors to give such a patient a card about it, for the next anesthesiologist.
  `,
  sources: ["tMyatra25", "tGarg25"]
},
{
  id: "capnography", name: "Capnography",
  text: `
    Measuring the carbon dioxide in every breath.
    It is the accepted proof that a breathing tube is in the windpipe, and the [[kit-capnograph|capnograph]] draws it as a curve.
  `,
  sources: ["tHyde26", "tKarthika26", "tBentz26"]
},
{
  id: "end-tidal-carbon-dioxide", name: "End-tidal carbon dioxide",
  text: `
    The carbon dioxide at the very end of a breath out.
    It stands in for the level deep in the lungs, and it can be read without a blood sample.
  `,
  sources: ["tTsui26"]
},
{
  id: "dead-space", name: "Dead space",
  text: `
    The part of each breath that takes no part in the exchange of gas, such as the air that only fills the airways.
    Christian Bohr described it in 1891.
  `,
  sources: ["tPortela26", "tCipulli26"]
},
{
  id: "shunt", name: "Shunt",
  text: `
    In the lung, blood flow through air sacs that receive no fresh air.
    This can happen during [[tech-one-lung|one-lung ventilation]].
  `,
  sources: ["tMontisci26"]
},
{
  id: "peep", name: "PEEP",
  text: `
    Positive end-expiratory pressure, a little pressure left in the lungs when a breath ends.
    It keeps small air sacs from closing.
  `,
  sources: ["tTaffache26", "cfr868", "tLee26b"]
},
{
  id: "minute-ventilation", name: "Minute ventilation",
  text: `
    The air a patient breathes in a minute, which is the size of each breath times the number of breaths.
    The size of one breath is called the tidal volume.
  `,
  sources: ["tYurttas26", "dvmMinute", "tidalStat"]
},
{
  id: "blood-gas-partition-coefficient", name: "Blood gas partition coefficient",
  text: `
    A number that says how readily an anesthetic gas dissolves in blood.
    Gases with a low number work fast and wear off fast.
    [[drug-desflurane|Desflurane]] is at 0.42 and [[drug-nitrous|nitrous oxide]] at 0.47.
  `,
  sources: ["tKumar25"]
},
{
  id: "vaporizer", name: "Vaporizer",
  text: `
    A device that turns a liquid anesthetic such as [[drug-isoflurane|isoflurane]] into vapor and adds it to the gas a patient breathes.
    In 1952 Lucien Morris made one of copper in place of glass, because copper held its heat better.
  `,
  sources: ["cfr868", "labIso", "machHist"]
},
{
  id: "soda-lime", name: "Soda lime",
  text: `
    Granules that take the carbon dioxide out of the gas a patient breathes, so that it can be breathed again.
    Franz Kuhn designed a machine with it in Germany in 1906.
  `,
  sources: ["machHist", "cfr868", "circlePar"]
},
{
  id: "circle-system", name: "Circle system",
  text: `
    A loop of tubing that lets a patient breathe the same gas again once the carbon dioxide has been removed.
    Brian Sword designed an anesthetic machine with the first closed circle in 1930.
  `,
  sources: ["circlePar", "machHist"]
},
{
  id: "low-flow", name: "Low flow",
  text: `
    Running so little fresh gas that at least half of what the patient breathes out comes back through the [[term-circle-system|loop]], with the carbon dioxide removed.
    Francis Foldes described it in 1952, and hospitals have tried it to spend less and do less harm to the environment.
  `,
  sources: ["tUpadya18", "tCarter19", "foldesAuto"]
},
{
  id: "scavenging", name: "Scavenging",
  text: `
    Catching waste anesthetic gas where it leaves the breathing circuit and sending it outside, so that the staff breathe less of it.
    Early studies without scavenging measured more than 2,000 parts per million of [[drug-nitrous|nitrous oxide]] in the air, while some later studies found less than one.
  `,
  sources: ["oshaWag", "tOstvar26"]
},
{
  id: "premedication", name: "Premedication",
  text: `
    A drug given before the anesthetic, often to calm a child.
    [[drug-midazolam|Midazolam]] is one that is used, and a spray in the nose spares a child the needle.
  `,
  sources: ["tMandaknalli26", "tGarioud26", "tGhaly26"]
},
{
  id: "sedation", name: "Sedation",
  text: `
    Drugs that make a patient calm and drowsy without full unconsciousness.
    The line between moderate and deep sedation is thin, and with [[drug-propofol|propofol]] a patient can slip across it.
  `,
  sources: ["medAnes", "tBarnawi26"]
},
{
  id: "monitored-anesthesia-care", name: "Monitored anesthesia care",
  text: `
    Care by trained anesthesia staff during a procedure, often with sedation while the patient breathes without help.
    In the United States it is the most common way to be sedated for a look into the gut.
    The initials MAC also stand for [[term-mac|minimum alveolar concentration]], a measure of the strength of inhaled anesthetics.
  `,
  sources: ["tRaphael26", "asaMacCare", "macStat"]
},
{
  id: "train-of-four", name: "Train of four",
  text: `
    Four quick electrical pulses to a nerve, used to see how paralyzed a patient is.
    With a drug such as [[drug-rocuronium|rocuronium]] on board, the fourth twitch is weaker than the first.
  `,
  sources: ["tMotamed23"]
},
{
  id: "residual-block", name: "Residual block",
  text: `
    Muscle weakness that is still there after surgery because the muscle relaxant has not worn off.
    One paper puts it at as many as half of children.
    [[drug-neostigmine|Neostigmine]] reverses non-depolarizing relaxants, and [[drug-sugammadex|sugammadex]] reverses [[drug-rocuronium|rocuronium]] and [[drug-vecuronium|vecuronium]].
  `,
  sources: ["tBlum24", "tFaulk24", "labSug", "labNeo"]
},
{
  id: "opioid-free-anesthesia", name: "Opioid-free anesthesia",
  text: `
    An anesthetic built from other drugs so that no opioid is needed.
    In a trial in heart surgery it went with fewer complications.
  `,
  sources: ["tKanchan26", "tGuinot26"]
},
{
  id: "enhanced-recovery", name: "Enhanced recovery",
  text: `
    A plan for the whole stay, meant to lessen the strain of surgery and get patients home sooner.
    Henrik Kehlet and colleagues began it, and bowel surgery took it up first.
  `,
  sources: ["tMohammed26"]
},
{
  id: "postoperative-nausea-and-vomiting", name: "Postoperative nausea and vomiting",
  text: `
    Feeling sick or being sick after an anesthetic, which happens to about 30% of patients.
    [[drug-ondansetron|Ondansetron]] and [[drug-droperidol|droperidol]] are given against it.
    Staff shorten it to PONV.
  `,
  sources: ["tYu26", "labOnd", "labDrop"]
},
{
  id: "shivering", name: "Shivering",
  text: "Shaking after an operation, often because the body has cooled down. Cold is not the only cause.",
  sources: ["tRuenhunsa26", "tJiao26"]
},
{
  id: "delirium", name: "Delirium",
  text: `
    Sudden confusion that passes, with trouble thinking and sleeping.
    It is common in intensive care after surgery and more likely in old age.
  `,
  sources: ["tShiraishi26", "tUnver26"]
},
{
  id: "emergence-delirium", name: "Emergence delirium",
  text: `
    A child wakes from an anesthetic agitated and beyond comfort, and does not know where they are.
    It passes.
  `,
  sources: ["tGarioud26"]
},
{
  id: "delayed-emergence", name: "Delayed emergence",
  text: `
    A patient does not wake as expected after the anesthetic has been stopped.
    Leftover drugs are the usual suspect, and body chemistry and the surgery itself are the others.
  `,
  sources: ["tNguyen26"]
},
{
  id: "pacu", name: "PACU",
  text: `
    The postanesthesia care unit, where patients wake up after surgery while staff watch their vital signs.
    It is also called the recovery room.
  `,
  sources: ["tZhang26"]
},
{
  id: "asa-class", name: "ASA class",
  text: `
    A grade from the American Society of Anesthesiologists for how sick a patient is before surgery.
    Two doctors do not always give the same patient the same grade.
  `,
  sources: ["tSoerensen26"]
},
{
  id: "crna", name: "CRNA",
  text: `
    Certified registered nurse anesthetist, a nurse who is certified to give anesthetics in the United States.
    What they may do without a doctor depends on the state.
    [[person-magaw|Alice Magaw]], a nurse, gave the anesthetics for the Mayo brothers from 1893 to 1900.
  `,
  sources: ["tTracy26", "tGhosh26", "mayoMagaw"]
},
{
  id: "dura", name: "Dura",
  text: `
    The tough outer covering of the brain and spinal cord.
    A spinal needle goes through it, and an epidural needle is meant to stop short of it.
  `,
  sources: ["tMartinovic25", "tWiczenbach25", "chinnPages"]
},
{
  id: "epidural-space", name: "Epidural space",
  text: `
    The gap just outside the [[term-dura|dura]] in the spine, filled with fat and veins.
    The usual sign that a needle has reached it is that the syringe loses its resistance, but that sign can be false.
  `,
  sources: ["tLoBianco26", "tKapetanakis26"]
},
{
  id: "spinal-headache", name: "Spinal headache",
  text: `
    A headache after a needle has gone through the [[term-dura|dura]], because spinal fluid keeps leaking from the hole.
    Sitting makes it worse and lying flat eases it.
    After trying a spinal on himself in 1898, [[person-bier|August Bier]] had to stay in bed for nine days.
  `,
  sources: ["tRajangam26", "tTilahun26", "bier99"]
},
{
  id: "blood-patch", name: "Blood patch",
  text: "A treatment for [[term-spinal-headache|spinal headache]] in which the patient’s own blood is injected into the epidural space.",
  sources: ["tAbuamer26"]
},
{
  id: "high-spinal", name: "High spinal",
  text: `
    A spinal anesthetic that climbs further up the back than intended.
    It can take away the breath and drop the blood pressure.
    One estimate for childbirth is one in 4,336.
  `,
  sources: ["tHadri25", "tSserunkuuma26", "tMartinOrr25"]
},
{
  id: "baricity", name: "Baricity",
  text: `
    The density of a spinal anesthetic relative to that of the fluid around the spinal cord, both at body temperature.
    A heavy solution of [[drug-bupivacaine|bupivacaine]] sinks, so a sitting patient goes numb lower down.
  `,
  sources: ["tWagner26", "tKarami26"]
},
{
  id: "local-anesthetic-toxicity", name: "Local anesthetic toxicity",
  text: `
    Poisoning by a local anesthetic such as [[drug-bupivacaine|bupivacaine]], when too much is given or it goes into a blood vessel.
    Its signs range from mild nerve symptoms to a stopped heart.
    It is treated with [[drug-lipid-emulsion|lipid emulsion]].
  `,
  sources: ["tKaraoglu26", "tZhang26b", "lipid"]
},
{
  id: "lipid-rescue", name: "Lipid rescue",
  text: `
    Giving [[drug-lipid-emulsion|lipid emulsion]], a liquid fat, into a vein to treat [[term-local-anesthetic-toxicity|local anesthetic toxicity]].
    A first use in a patient was reported in 2006.
  `,
  sources: ["asra17", "lipid", "rosenb06"]
},
{
  id: "test-dose", name: "Test dose",
  text: `
    A small first injection down an epidural tube, to find out whether it is in a vein or in the spinal fluid.
    It often contains [[drug-epinephrine|epinephrine]], because a racing heart gives away a vein.
    One study credits the idea to Moore in 1981.
  `,
  sources: ["tGier26", "tJoseph20", "tLi22"]
},
{
  id: "pressor", name: "Pressor",
  text: `
    Short for vasopressor, a drug that raises the blood pressure.
    [[drug-phenylephrine|Phenylephrine]], [[drug-ephedrine|ephedrine]] and [[drug-norepinephrine|norepinephrine]] are the usual ones after a spinal in childbirth.
  `,
  sources: ["tBabul26", "labPhenyl"]
},
{
  id: "tachyphylaxis", name: "Tachyphylaxis",
  text: "A drug works less well each time it is given. [[drug-ephedrine|Ephedrine]] is known for it.",
  sources: ["tRoslin26", "labEphed"]
},
{
  id: "awareness", name: "Awareness",
  text: `
    Waking up during general anesthesia and remembering it.
    One recent review puts it at one or two in a thousand in most surgery, and higher in heart surgery and cesarean sections.
  `,
  sources: ["tChen25", "tBektas22", "tGuo26"]
},
{
  id: "isolated-forearm", name: "Isolated forearm",
  text: `
    A test for [[term-awareness|awareness]] that asks whether a patient who should be asleep can still follow a command.
    Patients who do may remember nothing of it later.
    It is not in routine use anywhere.
  `,
  sources: ["tBergerEstilita26"]
},
{
  id: "stage-2", name: "Stage 2",
  text: `
    The restless stage on the way into or out of an anesthetic, with moving eyes, uneven breathing and sometimes vomiting.
    Arthur Guedel wrote down the signs in patients under [[drug-ether|ether]].
  `,
  sources: ["tSibert20"]
},
{
  id: "cricoid-pressure", name: "Cricoid pressure",
  text: `
    Pressing on the cricoid cartilage, a ring in the neck, while a breathing tube goes in, to keep stomach contents from coming up.
    Brian Sellick proposed it in 1961, and whether it works is still disputed.
  `,
  sources: ["tMittal23", "tTessarolo22"]
},
{
  id: "mallampati", name: "Mallampati",
  text: `
    A look into the open mouth to guess whether a breathing tube will be hard to place.
    It finds fewer than four in ten of the hard ones.
  `,
  sources: ["tLiu24", "tPaterno26"]
},
{
  id: "diffusion-hypoxia", name: "Diffusion hypoxia",
  text: "A short dip in [[drug-oxygen|oxygen]] when [[drug-nitrous|nitrous oxide]] is switched off, because the gas pours out of the blood into the lungs and thins what is there.",
  sources: ["tVlasica26"]
},
{
  id: "mac-awake", name: "MAC-awake",
  text: `
    The amount of gas at which half of patients answer when spoken to.
    It is a cousin of [[term-mac|MAC]], which is about moving when cut.
  `,
  sources: ["tAjayan22", "lEger"]
},
{
  id: "context-sensitive-half-time", name: "Context-sensitive half-time",
  text: `
    The time a drug’s level in the blood takes to halve once a drip is stopped, which depends on how long the drip has run.
    Hughes and colleagues coined the term in 1992.
    For [[drug-remifentanil|remifentanil]] it is about three minutes.
  `,
  sources: ["tRadke14", "hughes92", "tKim14"]
},
{
  id: "dissociation", name: "Dissociation",
  text: "The trance that [[drug-ketamine|ketamine]] brings, in which a patient is cut off from the surroundings and from pain.",
  sources: ["tKinney26"]
},
{
  id: "time-out", name: "Time-out",
  text: "A pause before the first cut, in which the whole team confirms who the patient is, what the operation is and where.",
  sources: ["tDebas26"]
},
{
  id: "code", name: "Code",
  text: "Short for Code Blue, the hospital’s alarm for a patient whose heart or breathing has stopped.",
  sources: ["tShivnani26"]
},
{
  id: "swan", name: "Swan",
  text: `
    A catheter with a balloon at its tip that floats through the heart into the artery of the lung and measures the pressure there.
    Jeremy Swan and William Ganz introduced it in 1970.
  `,
  sources: ["tBootsma22", "lSwan"]
},
{
  id: "a-line", name: "A-line",
  text: "A thin tube in an artery that shows the blood pressure all the time.",
  sources: ["tLee26"]
},
{
  id: "locum", name: "Locum",
  text: `
    Short for locum tenens, a doctor who fills in for a while.
    Hospitals in the United States hire them to cover the shortage of anesthesiologists.
  `,
  sources: ["tFerreira24", "tCross24"]
},
{
  id: "twilight", name: "Twilight",
  text: "Once twilight sleep, a mixture of [[drug-morphine|morphine]] and [[drug-scopolamine|scopolamine]] that let women forget childbirth.",
  sources: ["twilight"]
},
{
  id: "cardiac-arrest", name: "Cardiac arrest",
  text: `
    The heart suddenly stops beating, and blood stops flowing to the brain and the other organs.
    In the United Kingdom it happens around about one anesthetic in 3,000.
  `,
  sources: ["medArrest", "tKerdnet26"]
},
{
  id: "maintenance", name: "Maintenance",
  text: "The middle of an anesthetic, between [[term-induction|induction]] and [[term-emergence|waking]], when a gas or a drip keeps the patient asleep.",
  sources: ["labPro", "labDes", "toff"]
},
{
  id: "reversal", name: "Reversal",
  text: `
    Giving one drug to undo another. [[drug-sugammadex|Sugammadex]] undoes [[drug-rocuronium|rocuronium]].
    [[drug-naloxone|Naloxone]] does it for [[drug-morphine|opioids]], and [[drug-flumazenil|flumazenil]] for drugs like [[drug-midazolam|midazolam]].
  `,
  sources: ["labSug", "labNal", "labFlum"]
}
];

// Techniques. Change entries with tools/entry.mjs, which keeps the evidence in step.
const TECHNIQUES = [
{
  id: "general", name: "General anesthesia", year: 1804,
  who: "Hanaoka Seishu, Crawford Long and William Morton",
  one: "General anesthesia keeps a patient unconscious, still and free of pain through an operation.",
  body: `
    It usually takes several drugs.
    Some go into a vein, and a gas may be breathed through a mask.
    Once the patient is unconscious, a [[term-intubation|tube in the windpipe]] can help them breathe and protect the lungs.
    Blood pressure, pulse and breathing are watched the whole time.

    [[person-morton|William Morton]] showed it in public with [[drug-ether|ether]] in Boston on [[culture-world-anaesthesia-day|October 16, 1846]].
    In 1909 Ludwig Burkhardt of Würzburg gave [[drug-chloroform|chloroform]] by vein and later used ether the same way.
    [[drug-thiopental|Thiopental]] was first used in 1934, and in 1942 doctors in Montreal used [[drug-curare|curare]] to relax the muscles.
    Combining several drugs to bring unconsciousness, block memory, dull pain and relax the muscles is called [[tech-balanced|balanced anesthesia]].

    A [[tech-spinal|spinal]] or an [[tech-epidural|epidural]] needs no breathing tube.
    Older patients with a broken hip live about as long after it as after a [[tech-spinal|spinal]] or an epidural, according to a review in 2026.

    See also [[job-patient-side|an anesthetic from the patient’s side]], [[myth-it-is-sleep|the myth that it is sleep]] and [[myth-they-give-you-gas|the myth that it is all gas]].
  `,
  sources: ["medGa", "changEther", "asa", "casGriffith", "opioidHist", "medSpinal", "hipRa"]
},
{
  id: "balanced", name: "Balanced anesthesia", year: 1926, who: "John Lundy",
  one: "Balanced anesthesia combines different drugs to give sleep, pain relief and loose muscles, instead of asking one drug to do it all.",
  body: `
    Balanced anesthesia uses less of each drug than if that drug were given alone.
    The surgeon George Crile of Cleveland had used a mix of drugs before, in a method he called anoci-association.
    His nurse anesthetist, [[person-hodgins|Agatha Hodgins]], wrote it up in 1914 as a mix of an opioid beforehand, [[drug-nitrous|nitrous oxide]] with oxygen, and a local anesthetic.
    [[person-lundy|John Lundy]] of the Mayo Clinic gave it the name balanced anesthesia, and he published on it in 1926.
    He suggested [[drug-morphine|morphine]] into a vein to make the start of a gas anesthetic smoother.

    After [[drug-curare|curare]] arrived, [[person-gray|Cecil Gray]] and others in Liverpool in the late 1940s advocated a new version, known as the Liverpool technique.
    They paired light anesthesia with deeply relaxed muscles and with extra breaths that washed out carbon dioxide.
    After it was introduced, an editorial in The Lancet raised the risk of [[term-awareness|awareness]], which means being [[case-awareness-campaign|awake during]] surgery.
    A review in 2023 says that the idea renewed interest in opioids as part of an anesthetic.

    See also [[idea-triad|the three parts of anesthesia]].
  `,
  disagree: "The Australian Society of Anaesthetists calls the 1914 book the first publication on balanced anesthesia, and other historians credit Lundy with the term.",
  sources: ["opioidHist", "brownMulti", "asa", "casGriffith"]
},
{
  id: "tiva", name: "Total intravenous anesthesia", year: 1980, who: "Many groups",
  one: "Total intravenous anesthesia keeps a patient asleep with drugs given into a vein and no gas.",
  body: `
    Doctors call it TIVA.
    General anesthesia by vein is much older than that name.
    Ludwig Burkhardt gave ether and [[drug-chloroform|chloroform]] into the veins of patients in Würzburg in 1909, and the method faded in the 1930s.
    The modern form took shape in the 1980s.
    At the company ICI, [[person-glen|Iain Glen]]’s team wanted an injected drug as powerful as thiopental that would allow patients to recover quickly.
    Britain approved [[drug-propofol|propofol]] in 1986 and the United States approved [[drug-remifentanil|remifentanil]], an opioid whose pain relief fades within minutes, in 1996.
    Three authors used the term target controlled infusion in 1992, and in 1997 the name was proposed for all computer assisted infusion devices.

    In kidney transplants a review in 2026 found it as safe and effective as a gas.
    It suits patients at risk of [[term-malignant-hyperthermia|malignant hyperthermia]], which the gases can set off.
    Trials had not settled by 2026 whether it or a gas leads to more survivors after surgery.

    See also [[person-ore|Pierre-Cyprien Oré]] and [[myth-they-give-you-gas|the myth that it is all gas]].
  `,
  sources: ["tivaMh", "tivaMort", "asa", "las", "dcUlt", "tivaKidney"]
},
{
  id: "spinal", name: "Spinal anesthesia", year: 1898, who: "August Bier",
  one: "Spinal anesthesia numbs part of the body with an injection into the fluid around the spinal cord, usually a single one.",
  body: `
    [[person-bier|August Bier]] gave the first in Kiel on August 16, 1898, with [[drug-cocaine|cocaine]].
    Eight days later he and his assistant August Hildebrandt tried it on each other, and [[term-spinal-headache|headaches]] followed.
    Dudley Tait and Guido Caglieri gave a spinal anesthetic in San Francisco on October 26, 1899.
    In 1901 the Romanian surgeon Nicolae Racoviceanu-Pitești reported using [[drug-morphine|morphine]] in a spinal injection.
    [[drug-procaine|Procaine]] later overtook cocaine, and [[drug-bupivacaine|bupivacaine]] is one of the drugs used today.
    In 1926 Herbert Merton Greene of Oregon designed a needle with a rounded tip that parted the fibers of the [[term-dura|dura]] without cutting them in tests on cadavers.

    Two British patients, [[case-woolley-roe|Woolley and Roe]], were left paralyzed after spinals in 1947.
    The most common complication is a fall in blood pressure, in about 15 to 30% of patients.

    See also [[tech-cse|spinal and epidural together]] and [[doc-bier-spinal|Bier’s paper of 1899]].
  `,
  disagree: "Leonard Corning of New York injected cocaine into a back in 1885, and he may have reached only the space outside the dura.",
  sources: ["medSpinal", "lBier", "oehmeBier", "bier99", "asa", "redmanCoc", "cseCase", "roeCourt", "tKono26"]
},
{
  id: "epidural", name: "Epidural anesthesia", year: 1921, who: "Fidel Pagés",
  one: "An epidural numbs part of the body with medicine given just outside the sac of fluid around the spinal cord, often through a thin tube.",
  body: `
    In 1921 the Spanish surgeon [[person-pages|Fidel Pagés]] first described epidural anesthesia in people at the level of the chest and lower back.
    He told the depth of the needle by touch and by the sound it made as it passed each layer.
    The Spanish journals that printed his work had a limited circulation, and he died in 1923.
    [[person-dogliotti|Achille Dogliotti]] of Italy described the method again in the 1930s, and found the space by the moment when resistance to the syringe gives way.
    [[person-gutierrez|Alberto Gutiérrez]] of Argentina made sure that Pagés got the credit.

    One injection wears off, so doctors looked for a way to give more.
    [[person-martinez-curbelo|Manuel Martínez Curbelo]] of Havana threaded a fine catheter meant for the urinary tract through the needle in 1947.
    In 1988 David Gambling and colleagues in Canada introduced epidural anesthesia that patients could control.
    Many women have one in [[field-childbirth|childbirth]].
    If the needle goes too far and pierces the sac of fluid, it often causes a [[term-spinal-headache|spinal headache]].

    See also [[tech-cse|spinal and epidural together]], [[doc-pages-metameric|the paper by Pagés]] and [[myth-epidural-back-pain|the myth about back pain]].
  `,
  sources: ["medSpinal", "chinnPages", "asa", "tRajangam26", "pdphRev"]
},
{
  id: "cse", name: "Combined spinal and epidural", year: 1937, who: "Angelo Soresi",
  one: "A combined spinal and epidural joins the quick start of one to the staying power of the other.",
  body: `
    Angelo Soresi, an Italian-born surgeon in New York, reported the pairing in 1937.
    He called it episubdural anesthesia and used a single needle for both.
    He injected outside the [[term-dura|dura]] first and then pushed on through it to inject again.
    He did more than 200 cases.
    His drug was Novocain, the brand name of [[drug-procaine|procaine]].

    The idea came back in 1979, when Ioan Curelaru, working in Romania, used two needles at two levels of the spine.
    In 1981 Brownridge reported using the combination for cesarean sections.
    In 1982 Coates in Bath, England, and Mumtaz and colleagues in Ludvika, Sweden, independently used a device in which one needle passed through the other.
    Their patients were having leg operations.
    Kazuo Hanaoka of Tokyo brought out an epidural needle in 1986 with a second hole at the back for the spinal needle.

    See also [[tech-spinal|spinal]] and [[tech-epidural|epidural]].
  `,
  sources: ["cseCase", "medSpinal", "cse23", "asa"]
},
{
  id: "caudal", name: "Caudal anesthesia", year: 1901, who: "Jean Sicard and Fernand Cathelin",
  one: "A caudal is an epidural given through an opening in the bone at the bottom of the spine.",
  body: `
    Jean Sicard and Fernand Cathelin gave the first ones in Paris in 1901, each without the other.
    That was 20 years before [[person-pages|Fidel Pagés]] put the needle in higher up.
    In 1909 Walter Stoeckel used it in Germany against the pain of labor.
    A single injection wore off, so doctors looked for a way to keep the drug coming.

    In 1942 [[person-hingson|Robert Hingson]] and colleagues at the US Marine Hospital on Staten Island developed a continuous caudal block.
    They first used a rigid needle for a varicose vein operation, then a flexible one that stayed in place during labor in a series of 65 patients.
    Results varied from one patient to the next.
    Continuous [[tech-epidural|epidurals]] later came into use in surgery and [[field-childbirth|childbirth]].
    The caudal is still common in [[field-children|children]], for operations below the navel.
    A single dose wears off soon, so doctors add a drug such as [[drug-dexmedetomidine|dexmedetomidine]] to stretch it.
  `,
  sources: ["caudalKids", "asa", "chinnPages"]
},
{
  id: "nerve-blocks", name: "Nerve blocks", year: 1884, who: "William Halsted and Richard Hall",
  one: "A nerve block numbs one part of the body with a local anesthetic placed around the nerve that serves it.",
  body: `
    By 1885 William Halsted and Richard Hall had described using [[drug-cocaine|cocaine]] to block nerves of the arm, leg, teeth and tongue.
    In 1885 Halsted blocked the main nerves of the arm above the collarbone, with the nerves laid open to view.
    Halsted became [[job-addiction|addicted]] to the drug, and in 1885 he had to give up work and go into a hospital.
    The brain surgeon Harvey Cushing named the method regional anesthesia in 1901.

    In 1911 Diedrich Kulenkampff of Germany reached the same nerves of the arm through the skin, and he tried it on himself.
    Georg Hirschel did it through the armpit the same year.
    Finding the nerve took landmarks and a tingling that the patient felt, and later a small electric pulse that makes the muscle move.
    In 1994 doctors used [[tech-ultrasound|ultrasound]] to watch the drug go in around the nerve.
    After a broken hip, blocks lower the pain and the need for opioids, and there is little evidence that they save lives.
    If the drug enters a blood vessel by mistake it can cause [[term-local-anesthetic-toxicity|poisoning]], in the worst cases with seizures and collapse of the circulation.
  `,
  sources: ["usBlock", "asa", "halstedRev", "supraInfra", "nerveInj", "hipRa", "tKaraoglu26"]
},
{
  id: "bier-block", name: "The Bier block", year: 1908, who: "August Bier",
  one: "A Bier block fills the emptied veins of an arm or leg with local anesthetic behind a tight cuff.",
  body: `
    [[person-bier|August Bier]] had already given the first [[tech-spinal|spinal]] ten years before.
    On April 22, 1908 he showed the new method to the congress of German surgeons in Berlin.
    He amputated part of a leg and removed an elbow joint with it.
    A rubber bandage wound around the limb first squeezed the blood out.
    The bandage was the invention of Friedrich von Esmarch, whose assistant Bier had been.
    Tight bands above and below the wound then held the drug where it was needed.
    Bier cut down to a vein and injected [[drug-procaine|procaine]], which had come into use in 1905.
    The surgeon also got a wound without blood.
    He called it direct vein anesthesia.
    It still carries his name.
    The label of [[drug-lidocaine|lidocaine]] lists this use today, and says that proper use of the double cuff is essential.
  `,
  sources: ["lBier", "reigstadLocal", "asa", "labLid"]
},
{
  id: "ultrasound", name: "Ultrasound guidance", year: 1978, who: "P. La Grange and colleagues",
  one: "Ultrasound shows the nerve, the needle and the spreading drug on a screen during a nerve block.",
  body: `
    La Grange and colleagues were the first to describe the use of sound for a [[tech-nerve-blocks|nerve block]], in 1978.
    They used a Doppler device, which works with sound, while they numbed the nerves of the arm above the collarbone.
    Technicare applied in 1981 for a US patent on a needle with grooves to reflect more ultrasound and received it in 1983.
    In 1994 doctors watched the picture as the drug went in around the nerve.
    They compared a route above the collarbone with one through the armpit, and both numbed the arm in 95% of patients.
    Before that they had relied on landmarks on the skin and on an electric pulse that makes the muscle move.

    Portable machines have let doctors in Ghana do more blocks with confidence.
    Emergency doctors now use the method, and their American college counts it as a core skill.
    Keeping the needle tip in view is the main guard against harming the nerve or [[term-local-anesthetic-toxicity|injecting into a blood vessel]].
  `,
  disagree: "The Australian Society of Anaesthetists puts the first arm block through the armpit with ultrasound in 1992, by Fried and Fritz.",
  sources: ["usBlock", "needlePatent", "supraInfra", "nerveInj", "ghanaRa", "usSafety", "asa"]
},
{
  id: "rapid-sequence", name: "Rapid sequence induction", year: 1970, who: "W. J. Stept and Peter Safar",
  one: "A rapid sequence induction is a quick way to get a tube into the windpipe before anything from the stomach reaches the lungs.",
  body: `
    The danger is that food or acid comes up and is [[term-aspiration|breathed into the lungs]].
    Curtis Mendelson, an American doctor, described 66 such cases among 44,016 births between 1932 and 1945.
    In 1961 [[doc-sellick-cricoid|Brian Sellick]] proposed [[term-cricoid-pressure|pressing on the neck]] to close the gullet, after tests on bodies whose stomachs he had filled with water.
    He said himself that the idea was not new.
    W. J. Stept and Peter Safar put the steps in order in 1970.
    The patient breathes pure [[drug-oxygen|oxygen]] and is given [[drug-thiopental|thiopental]], the neck is pressed, and [[drug-sux|succinylcholine]] follows.
    Nobody squeezes air in with the mask while the drugs take hold.

    Almost every one of those steps has since been questioned or changed.
    [[drug-rocuronium|Rocuronium]] can take the place of succinylcholine.
    A review in 2022 found too little research to say that pressing on the neck makes aspiration less likely.

    See also [[myth-chewing-gum|gum and food before surgery]].
  `,
  sources: ["steptSafar", "rsiAvery", "asa", "labRoc", "tTessarolo22"]
},
{
  id: "awake-intubation", name: "Awake intubation", year: 1965, who: "Peter Murphy",
  one: "A tube goes into the windpipe while the patient is awake and breathing.",
  body: `
    It is meant for people whose [[term-difficult-airway|airway looks hard to manage]], so that the tube is in before they are put to sleep.
    The usual tool is a flexible scope, and some doctors use a [[kit-video-laryngoscope|laryngoscope with a camera]].
    In 1965 Peter Murphy, a trainee at a London hospital for nervous diseases, used a flexible fiberoptic scope to place a breathing tube.
    He had read in The Lancet about a flexible scope made for the bile ducts.
    He contacted the American maker, who sent him one and asked only to hear how it went.
    The first flexible fiberoptic scope built specifically for looking at the larynx came out in 1972.
    Andranik Ovassapian developed flexible fiberoptic intubation in the 1970s and wrote the first textbook on flexible fiberoptic laryngoscopy in 1990.

    British guidelines from 2020 say it has a high rate of success and is not used often enough.
    A local anesthetic such as [[drug-lidocaine|lidocaine]] numbs the throat, and some patients also have light [[term-sedation|sedation]].

    See also [[case-ewing|Gordon Ewing]], [[idea-mallampati|the Mallampati score]] and [[tech-awake-craniotomy|awake brain surgery]].
  `,
  sources: ["atiGuide", "asa"]
},
{
  id: "one-lung", name: "One-lung ventilation", year: 1931, who: "Ralph Waters",
  one: "One-lung ventilation lets one lung collapse so that a surgeon can work beside it while the other does the breathing.",
  body: `
    [[person-waters|Ralph Waters]] of Wisconsin saw in 1931 that it could be done, by accident.
    A breathing tube that was too long had slipped into the main airway to the right lung.
    The physiologist Henry Head had made a tube with two channels in London in 1889, to study the lungs of dogs.
    In 1939 a surgeon in Hawaii used a tube with two channels during an operation.
    In Sweden Eric Carlens designed one in 1949 to test each lung apart.
    He and the surgeon Viking Björk made it popular for one-lung anesthesia from 1950.

    Blood keeps flowing through the lung that is at rest and does [[term-shunt|not pick up oxygen]] there.
    The vessels in that lung slowly narrow and send some of the blood to the other side, which takes 20 to 40 minutes.
    The tubes can slip or injure the airway, so placing them takes skill.

    See also [[place-brompton-hospital|the Brompton Hospital]].
  `,
  sources: ["tMontisci26", "asa"]
},
{
  id: "hypothermia", name: "Hypothermia and bypass", year: 1953, who: "John Lewis and John Gibbon",
  one: "Cooling the patient, and a pump that did the work of [[field-heart|the heart]] and lungs, let surgeons operate inside the heart.",
  body: `
    A cold brain uses less oxygen.
    In 1950 Wilfred Bigelow’s group in Toronto proposed cooling the whole patient for heart surgery.
    John Lewis and colleagues did it, and in 1953 they reported closing a hole in the heart of a girl of five.
    The patients were [[tech-general|put to sleep]] and wrapped in blankets full of chilled antifreeze for about three hours.
    A grading from Edinburgh in 1956 gave surgeons at most 13 minutes at the middle level of cold.

    John Gibbon of Philadelphia is said to have had the idea of a heart and lung machine in 1931, when he sat up with a dying woman.
    His first patient on it, a child of one, died on the table.
    In 1953 the operation succeeded in his second patient, a woman of 18.
    In 1954 Walton Lillehei’s team in Minnesota used adult volunteers to take over the work of the heart and lungs during repairs of congenital heart defects.
    Cold and the pump are still used together in surgery on the arch of the aorta, the main artery of the body, when the circulation has to be stopped.
    A spinal anesthetic can also cool patients, and that can make them [[term-shivering|shiver]].
  `,
  sources: ["archHistory", "asa", "coldBrain", "tRuenhunsa26"]
},
{
  id: "awake-craniotomy", name: "Awake craniotomy", year: 1886, who: "Victor Horsley",
  one: "In an awake craniotomy the patient talks or moves during brain surgery, so that the surgeon can find what must not be cut.",
  body: `
    Victor Horsley brought in the idea in 1886 that a seizure starts at one spot in the brain, and he cut such spots out.
    He is credited as the first to touch the brain with an electric current during an operation.
    Wilder Penfield published the largest and most influential series of studies on mapping the brain during operations.
    Surgeons still work largely by his methods.
    In those years [[tech-general|general anesthesia]] also affected the electric recordings that were used to find the source of the seizures.

    Numbing the nerves of the scalp beforehand lowers the pain during the operation.
    Many patients sleep while the skull is opened, wake for the middle part and sleep again for the end.
    Others have [[term-sedation|sedation]] from start to finish.
    [[drug-dexmedetomidine|Dexmedetomidine]] is one drug that is used, because patients rouse from it easily.
    High blood pressure is the most common disturbance of the circulation during the operation.
    The method has spread from epilepsy to brain tumors.
  `,
  sources: ["awakeBrain", "awakeEpi", "brainMap", "weerink17"]
},
{
  id: "hypnosis", name: "Mesmerism and hypnosis", year: 1845, who: "James Esdaile",
  one: "In Bengal in 1845 the surgeon James Esdaile operated on patients who had been put into a trance.",
  body: `
    Esdaile was a doctor in the service of the East India Company at Hooghly.
    He used mesmerism, which rested on the idea that a vital fluid can pass from one person into another.
    His report of January 22, 1846 covers eight months.
    It lists the removal of an arm, a breast and a tumor of the upper jaw, all said to be painless.
    His brother counted 76 operations.
    On October 16 of the same year [[drug-ether|ether]] was shown in Boston.

    Mesmerism is seen as an early form of hypnosis, which is now used in surgery as a help beside other treatment.
    A clinic in Brussels reviewed its use around breast cancer surgery in 2016.
    The clearest effect was on distress and on pain afterward.
    The authors asked for large trials.
    China had a method of its own without drugs, [[tech-acupuncture|acupuncture anesthesia]].
  `,
  sources: ["esdaile46", "changEther", "hypnoBreast", "hypnoRev", "acuTrends"]
},
{
  id: "acupuncture", name: "Acupuncture anesthesia", year: 1958, who: "A hospital in Shanghai",
  one: "Surgeons in [[country-china|China]] in the 1960s and 1970s operated on patients who had acupuncture with an anesthetic or in place of one.",
  body: `
    The first report came from the Shanghai First People’s Hospital.
    On August 30, 1958 its throat doctors took out a patient’s tonsils with one needle in each hand and no drug.
    The method flourished in the years that followed.
    When President Nixon visited China in 1972, members of his party watched operations, among them removal of the thyroid, done with acupuncture.
    Interest and research then grew around the world.

    It was slowly given up, in part because it could not give complete anesthesia.
    The muscles stayed tense, and patients reacted when tissue was pulled.
    The needles were later used beside [[tech-general|anesthetic drugs]], to get by with less of the drugs.
    Between 1992 and 2022 China published the most papers on it, and the United States was the most connected to other countries’ work.
    A century before, [[tech-hypnosis|mesmerism]] in [[country-india|India]] had promised surgery without drugs in the same way.
  `,
  sources: ["acuMed", "acuTrends", "esdaile46"]
}
];

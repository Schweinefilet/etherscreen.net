// Kit. Selective on purpose: only things that changed the job. Not a catalog of machines.
const KIT = [
{
  id: "screen", name: "The ether screen", year: 1907, yearIs: "earliest description found", who: "Nobody is on record as the inventor",
  one: "The ether screen is the drape, held up on a frame, that separates the anesthesiologist at the patient’s head from the operation.",
  body: "An Indianapolis medical journal reported in 1907 that a number of hospitals now used one. It approved, because too many doctors giving [[drug-ether|ether]] or [[drug-chloroform|chloroform]] watched the surgery and chatted to the bystanders. Charles Mayo described a wire frame around the head of the table for goiter operations, with a sterile cover notched to fit under the chin. It kept the patient’s breath off the wound.\n\nA British yearbook of 1908 showed a brass stand that held a chloroform bottle and served as an anesthetist’s screen. An American maker of operating tables was selling an “ether screen” as a fitting by 1914. [[person-herb|Isabella Herb]] of Chicago published hers in 1917. It was a steel plate that slid under the pillow and carried four adjustable bars.\n\nA letter from Lucknow in 2021 still called it the ether screen. Observers from Yale covertly watched 25 operations and heard the two teams talk to each other less when it was up.",
  sources: ["keenMayo", "bourdPub", "monitor07", "annual08", "modhosp14", "herb17", "velcro21"]
},
{
  id: "cuff", name: "The cuffed tube", year: 1928, yearIs: "published", who: "Arthur Guedel, Ralph Waters",
  one: "The cuffed tube has a balloon that seals the windpipe so that nothing leaks past it.",
  body: "[[person-guedel|Arthur Guedel]] and [[person-waters|Ralph Waters]] described it in 1928. To test the seal, a dog was put to sleep, given the tube and held under water for an hour. No air leaked. A seal like that lets the anesthetist breathe for the patient and use the same gas again.\n\nIn Copenhagen in 1952 a cuffed tube was placed through the neck of [[case-ebert|Vivi Ebert]], who had polio. The [[kit-lma|laryngeal mask]] of the 1980s gave anesthetists a choice that does not enter the windpipe.",
  sources: ["lWaters", "lGuedel", "ibsen24", "ibs", "brainOral"]
},
{
  id: "blade", name: "The Macintosh blade", year: 1943, yearIs: "introduced", who: "Robert Macintosh",
  one: "The Macintosh blade is a curved laryngoscope blade introduced in 1943.",
  body: "[[person-macintosh|Robert Macintosh]] found the idea during a morning of tonsil operations. He opened a patient’s mouth with a gag and saw the vocal cords in full view. Before the morning was over, his technician Richard Salt had soldered a blade from the gag to a laryngoscope handle.\n\nA straight blade passes beyond the epiglottis and lifts it. The tip of the Macintosh blade stops short, in the angle between the tongue and the epiglottis. Macintosh said that the curve was not the important part. He received no royalties from it. [[person-magill|Ivan Magill]] had published a laryngoscope of his own in 1926.",
  sources: ["lMacBlade", "lMac", "mclachlan"]
},
{
  id: "capnograph", name: "The capnograph", year: 1978, yearIs: "standard in the Netherlands", who: "No single inventor found",
  one: "The capnograph shows the carbon dioxide in each breath, which confirms that a breathing tube is in the windpipe.",
  body: "Its use in patients goes back to the Second World War. The Netherlands was among the first countries to use it for monitoring, and made it a standard in 1978. The American standard of 1986 encouraged it but did not require it. The [[kit-oximeter|pulse oximeter]] became a requirement there in 1989.\n\nA tube in the gullet usually gives no trace, but in many deaths a weak or odd trace confused the staff. A cardiac arrest does not explain a flat trace, so the tube has to be checked first. In 2020 [[case-logsdail|Glenda Logsdail]] died after a tube went into her gullet, and the coroner found no sign that anyone had looked for the trace.",
  sources: ["pumaGuide", "apsfCap", "graven", "capCom", "aoyagi", "pfdLogsdail"]
},
{
  id: "oximeter", name: "The pulse oximeter", year: 1974, yearIs: "principle published", who: "Takuo Aoyagi",
  one: "The pulse oximeter reads the [[drug-oxygen|oxygen]] in arterial blood by shining light through tissue.",
  body: "[[person-aoyagi|Takuo Aoyagi]] was trying to measure how much blood the heart pumps, with a dye and a light on the ear. The pulse spoiled his readings, and that led him to the principle in 1974. The American company Nellcor began to sell its N-100 in 1983. Its tone changed as the oxygen fell.\n\nIn 1989 the American Society of Anesthesiologists made it a requirement for every anesthetic. One estimate cited in 2014 had about 77,700 operating rooms worldwide without one. The [[access|access map]] shows how unevenly anesthesia staff are spread.",
  sources: ["aoyagi", "lifebox"]
},
{
  id: "lma", name: "The laryngeal mask", year: 1981, yearIs: "first prototype", who: "Archie Brain",
  one: "The laryngeal mask is an inflatable mask that sits over the voice box.",
  body: "[[person-brain|Archie Brain]] made the first one at home in London in 1981. He had noticed that the space around the voice box was about the size and shape of a dentist’s nose mask. He made the early versions himself. A first study, of women having laparoscopy, came out in 1983.\n\nIt went on sale in Britain in 1988. The Association of Anaesthetists says it has been used more than 350 million times. It could not be placed in [[case-bromiley|Elaine Bromiley]] in 2005.",
  disagree: "Brain says he first tried it in Folkestone. Life in the Fast Lane places the first use at the William Harvey Hospital in Ashford.",
  sources: ["lBrain", "brainOral", "harmerFull"]
},
{
  id: "epidural-catheter", name: "The epidural catheter", year: 1947, yearIs: "first continuous lumbar epidural", who: "Manuel Martínez Curbelo",
  one: "A thin tube left in the [[tech-epidural|epidural space]], just outside the sac around the spinal cord, lets anesthesia go on for days.",
  body: "[[person-martinez-curbelo|Manuel Martínez Curbelo]] of Havana visited the Mayo Clinic in November 1946. There he saw Edward Tuohy keep a thin tube, made for the ureter, in the fluid around the spinal cord. On January 13, 1947, he put such a tube in the epidural space of a woman of 40 who had a giant ovarian cyst. He used a [[kit-tuohy-needle|Tuohy needle]], whose curved tip steers the tube. His article came out in 1949.\n\nMakers later changed the materials, the tip and the number of holes. A trial of about 900 high-risk patients, published in 2002, found less pain and less lung failure with an epidural, but no fewer deaths. British hospitals counted every serious injury from spinals and epidurals for a year. At worst, 4.2 patients in 100,000 were hurt for good.",
  sources: ["asa", "cathDesign", "martiniTuohy", "vilaCurbelo", "curbelo49", "masterTrial", "nap3"]
},
{
  id: "tuohy-needle", name: "The Tuohy needle", year: 1945, yearIs: "described by Tuohy", who: "Ralph Huber, Edward Tuohy",
  one: "Ralph Huber, a dentist in Seattle, designed the needle that carries Edward Tuohy’s name.",
  body: "Huber wanted a needle that hurts less and does not clog with a plug of tissue. He bent the tip, so that the opening faces sideways. He applied for a patent in 1946.\n\n[[person-tuohy|Edward Tuohy]] of the Mayo Clinic had another problem. For long operations under [[tech-spinal|spinal anesthesia]] he fed a thin tube through a needle, and with a straight tip he could not steer it. In 1945 he described the use of a needle with Huber’s point, which sends the tube up or down the spine. His article did not say where the tip came from. How he found it is not known, but both men had ties to the US Army during the war.\n\nThe needle made the [[kit-epidural-catheter|epidural catheter]] possible, and with it long pain relief in labor.",
  sources: ["huberBio", "asa", "martiniTuohy"]
},
{
  id: "checklist", name: "The surgical safety checklist", year: 2008, yearIs: "launched by the WHO", who: "Atul Gawande and colleagues",
  one: "On June 25, 2008, the World Health Organization launched a list of checks for every operation.",
  body: "The surgeon Atul Gawande led the work and pointed to pilots, who had used checklists since a bomber crashed on a test flight. The list has 19 items and asks the team to talk to each other. One of them is a [[kit-oximeter|pulse oximeter]], which shows how much oxygen the blood carries.\n\nEight hospitals from Seattle to Tanzania tried it on nearly 4,000 patients. Deaths fell from 1.5 to 0.8 percent, and complications from 11 to 7 percent. The study compared patients before and after, without drawing lots. Thousands of hospitals took the list up.\n\nOntario then told all its hospitals to use it, and deaths did not clearly fall. Two of its authors wrote in 2018 that teams can tick the boxes without talking. The [[kit-record|anesthesia record]] is a much older paper tool for safety.",
  sources: ["checkHarvard", "haynes09", "checkTen", "urbach14", "sundar"]
},
{
  id: "self-inflating-bag", name: "The self-inflating bag", year: 1954, yearIs: "first prototype", who: "Henning Ruben, Holger Hesse",
  one: "Bicycle spokes held open the first breathing bag that fills itself with air.",
  body: "In 1954 a strike by truck drivers left Danish hospitals short of oxygen. The usual bags needed a flow of gas to fill. [[person-ruben|Henning Ruben]], an anesthetist in Copenhagen, wanted one that would work with plain air. He joined it to a valve of his own, so that the patient breathes out into the room. The engineer Holger Hesse proposed foam rubber in place of the spokes. His company sold it as the Ambu bag. [[person-laerdal|Asmund Laerdal]] of Norway soon made a similar one.\n\nUsed even slightly wrong, the bag can push too hard and burst a lung, as American doctors reported in 1996. A trial published in 2019 tested it on 401 very sick patients in the moments before a [[tech-rapid-sequence|breathing tube]]. Severe lack of oxygen struck 10.9 percent with the bag and 22.8 percent without.",
  disagree: "The company says that the bag reached the market in 1956, and two histories say 1957.",
  sources: ["zorabRuben", "ambuUs", "ambuHist", "bagIdea", "bagTrauma", "bagTrial", "asa"]
},
{
  id: "bougie", name: "The bougie", year: 1949, yearIs: "described by Macintosh", who: "Robert Macintosh, Paul Hex Venn",
  one: "[[person-macintosh|Robert Macintosh]] borrowed the bougie from urologists, who used the thin rod to widen a narrow urethra.",
  body: "He passed the rod between the vocal cords and slid the breathing tube over it. A rod is thinner than a tube, so it helps when little can be seen with the [[kit-blade|laryngoscope]].\n\nIn the 1970s Venn made a longer one of flexible plastic with a bent tip, for the company Eschmann. The name stayed, although three doctors wrote in 2004 that the new rod was not gum, elastic, or a bougie. When the tip rubs over the rings of the windpipe, the hand can feel clicks.\n\nAn emergency department in Minneapolis tested it against a stylet, a stiff wire inside the tube. In 380 patients who looked difficult, the first try worked in 96 percent with the bougie and 82 percent with the stylet. A larger trial in many hospitals, published in 2021, found no advantage. The rod can also injure the windpipe. A Cochrane review finds that for adults a [[kit-video-laryngoscope|video laryngoscope]] is probably safer than the plain kind.",
  disagree: "An Australian timeline credits Robert Minnitt and John Gillies with the bougie in 1948.",
  sources: ["bougieRev", "bougieName", "bougie18", "bougie21", "bougieInjury", "videoCochrane", "asa"]
},
{
  id: "record", name: "The anesthesia record", year: 1894, yearIs: "first charts", who: "Ernest Codman, Harvey Cushing",
  one: "Two medical students in Boston, Ernest Codman and Harvey Cushing, kept the first anesthesia records.",
  body: "In 1894 they bet a dinner on who gave [[drug-ether|ether]] better. To judge fairly, they looked at how well each patient did on the ward afterward. They wrote down the pulse all through each operation, which made them watch the patient closely. In 1902 Cushing added systolic blood pressure to the chart after visiting [[kit-cuff|Riva-Rocci’s clinic]] in Padua. Both became well-known surgeons, and Codman is remembered for his drive to make care safer.\n\nAn anesthesia safety journal wrote in 2001 that modern records still follow their design. Writing by hand has a weakness. Canadian researchers staged emergencies on a simulator in 1999, and fewer than 37 percent of the charts were complete. Experience made no difference. Hundreds of thousands of records are now made each day.",
  sources: ["sundar", "apsfRecord", "asa", "recordTest"]
},
{
  id: "wire-mask", name: "The wire mask", year: 1862, yearIs: "Skinner’s mask", who: "Thomas Skinner, Curt Schimmelbusch",
  one: "Thomas Skinner of Liverpool stretched cloth over a wire frame in 1862 and dripped [[drug-chloroform|chloroform]] on it.",
  body: "Skinner, a doctor for women, wanted to keep the liquid off the skin, which it can burn. His mask had a folding handle so it would fit under a top hat. The German army surgeon Johannes Esmarch brought out a simpler one in 1879.\n\nCurt Schimmelbusch worked in Berlin on ways to sterilize. In 1890 he described a mask that was easy to keep clean. A gutter around its edge caught drops before they reached the face. He used it mostly for [[drug-ether|ether]]. Schimmelbusch died in 1895, aged about 35.\n\nIn German-speaking countries doctors used such masks until the 1950s. The liquid turned to vapor on the cloth, and the patient breathed it in.",
  sources: ["skinnerMask", "asa", "schimLife", "schimMask"]
},
{
  id: "nerve-stimulator", name: "The nerve stimulator", year: 1958, yearIs: "first described", who: "T. H. Christie, Harry Churchill-Davidson",
  one: "A small electric shock to a nerve shows how well the muscle still answers after a relaxant.",
  body: "T. H. Christie and Harry Churchill-Davidson built one at St. Thomas’s Hospital in London in 1958. It could help investigate a long pause in breathing after a muscle relaxant. Stimulating the nerve can reveal a [[term-residual-block|residual block]] as the patient wakes up. In 1970 three doctors in Liverpool introduced four shocks in a row, called the [[term-train-of-four|train of four]]. The weaker the fourth twitch is next to the first, the more relaxant is left.\n\nDanish doctors reported in 1979 that patients reached the recovery room still partly paralyzed. A French study published in 2003 found it in 45 percent after a single dose. Lifting the head, a common test, missed most of them. In a study of 22,803 patients, relaxants went with more lung trouble after surgery, and use of a monitor did not go with less.",
  sources: ["stimRev", "stim58", "asa", "tof70", "residual79", "residual03", "popularLung"]
},
{
  id: "video-laryngoscope", name: "The video laryngoscope", year: 2001, yearIs: "on sale", who: "John Allen Pacey",
  one: "With a camera on the underside of its blade, the video laryngoscope shows the vocal cords on a screen.",
  body: "The older [[kit-blade|laryngoscope]] works only when the eye has a straight line to the cords. The surgeon John Pacey watched two experienced anesthetists struggle to place a breathing tube. He knew small cameras from surgery and built one into a sharply bent blade. His GlideScope went on sale in 2001. In an early study of 728 patients, about half of the failures came despite a clear view, possibly because steering a tube by a screen was new to the doctors.\n\nA Cochrane review of 222 studies found in 2022 that these devices probably lead to fewer failed tries. A trial in very sick adults, published in 2023, was stopped early because video was working better. In the final count the first try worked in 85.1 percent with video and 70.8 percent without. Very rarely, the doctors put in a [[kit-bougie|bougie]] to guide the tube.",
  sources: ["glide05", "asa", "videoCochrane", "videoDevice"]
},
{
  id: "brain-monitor", name: "The brain monitor", year: 1996, yearIs: "released for clinical use", who: "Aspect Medical Systems",
  one: "BIS, short for bispectral index, turns the brain’s electrical waves into a number from 0 to 100.",
  body: "The number is meant to tell how deeply a patient sleeps in [[tech-general|general anesthesia]], with 100 for wide awake. Aspect Medical Systems of Massachusetts released the monitor in October 1996. Its advertising played on the fear of waking during surgery.\n\nA trial published in 2004 seemed to bear that out. Two patients in the BIS group were awake during surgery, and 11 in the other. Two North American trials then set it against a simple alarm on the amount of anesthetic gas in the breath. BIS did no better in either.\n\nIn a study published in 2015, ten volunteers were paralyzed while fully awake. The number fell as low as 44, a value for deep sleep, because the monitor also picks up signals from muscles. [[drug-sugammadex|Sugammadex]] ended the paralysis from [[drug-rocuronium|rocuronium]]. Two trials published in 2019 took older patients having major surgery. Guidance by brain waves did not reduce confusion in one, and light anesthesia did not reduce deaths in the other.",
  sources: ["bisMayo", "bagRecall", "bAware", "gradwohl", "bUnaware", "bisAwake", "engages", "balanced"]
}
];

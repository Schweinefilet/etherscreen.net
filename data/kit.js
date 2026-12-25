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
  sources: ["lWaters", "lGuedel", "cph", "ibs", "brainOral"]
},
{
  id: "blade", name: "The Macintosh blade", year: 1943, yearIs: "introduced", who: "Robert Macintosh",
  one: "The Macintosh blade is a curved laryngoscope blade introduced in 1943.",
  body: "[[person-macintosh|Robert Macintosh]] found the idea during a morning of tonsil operations. He opened a patient’s mouth with a gag and saw the vocal cords in full view. Before the morning was over, his technician Richard Salt had soldered a blade from the gag to a laryngoscope handle.\n\nA straight blade passes beyond the epiglottis and lifts it. The tip of the Macintosh blade stops short, in the angle between the tongue and the epiglottis. Macintosh said that the curve was not the important part. He took no royalties. [[person-magill|Ivan Magill]] had designed a laryngoscope of his own in 1926.",
  sources: ["lMacBlade", "rcsMac", "mclachlan"]
},
{
  id: "capnograph", name: "The capnograph", year: 1978, yearIs: "standard in the Netherlands", who: "No single inventor found",
  one: "The capnograph shows the carbon dioxide in each breath, which confirms that a breathing tube is in the windpipe.",
  body: "Its use in patients goes back to the Second World War. The Netherlands was among the first countries to use it for monitoring, and made it a standard in 1978. The American standard of 1986 encouraged it but did not require it. The [[kit-oximeter|pulse oximeter]] became a requirement there in 1989.\n\nA tube in the gullet gives no trace. A cardiac arrest does not explain a flat trace, so the tube has to be checked first. In 2020 [[case-logsdail|Glenda Logsdail]] died after a tube went into her gullet, and the coroner found no sign that anyone had looked for the trace.",
  sources: ["pumaGuide", "apsfCap", "graven", "capCom", "aoyagi", "pfdLogsdail"]
},
{
  id: "oximeter", name: "The pulse oximeter", year: 1974, yearIs: "principle published", who: "Takuo Aoyagi",
  one: "The pulse oximeter reads the oxygen in arterial blood by shining light through tissue.",
  body: "[[person-aoyagi|Takuo Aoyagi]] was trying to measure how much blood the heart pumps, with a dye and a light on the ear. The pulse spoiled his readings, and that led him to the principle in 1974. The American company Nellcor began to sell its N-100 in 1983. Its tone changed as the oxygen fell.\n\nIn 1989 the American Society of Anesthesiologists made it a requirement for every anesthetic. One estimate cited in 2014 had about 77,700 operating rooms worldwide without one. The [[access|access map]] shows how unevenly anesthesia staff are spread.",
  sources: ["aoyagi", "lifebox"]
},
{
  id: "lma", name: "The laryngeal mask", year: 1981, yearIs: "first prototype", who: "Archie Brain",
  one: "The laryngeal mask is an inflatable mask that sits over the voice box.",
  body: "[[person-brain|Archie Brain]] made the first one at home in London in 1981. He had noticed that the space around the voice box was about the size and shape of a dentist’s nose mask. He made the early versions himself. A first study, of women having laparoscopy, came out in 1983.\n\nFactories began to make it in a range of sizes in 1987, and it went on sale in Britain in 1988. The Association of Anaesthetists says it has been used more than 350 million times. It could not be placed in [[case-bromiley|Elaine Bromiley]] in 2005.",
  disagree: "Brain says he first tried it in Folkestone. Life in the Fast Lane places the first use at the William Harvey Hospital in Ashford.",
  sources: ["brainOral", "lBrain", "brainNews", "harmerFull"]
}
];

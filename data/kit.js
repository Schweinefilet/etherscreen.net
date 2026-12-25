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
  body: "[[person-guedel|Guedel]] and [[person-waters|Waters]] put an inflatable cuff on a breathing tube. To show that it worked, Guedel anesthetized his own dog, intubated him, and sank him in a tank of water in front of an audience. In one of these experiments the dog was under for an hour. He was fished out, woken up and extubated. His name was Airway.",
  sources: ["lGuedel", "wlmGuedel"]
},
{
  id: "blade", name: "The Macintosh blade", year: 1943, yearIs: "introduced", who: "Robert Macintosh",
  one: "The Macintosh blade is a curved laryngoscope blade introduced in 1943.",
  body: "[[person-macintosh|Macintosh]] was setting up a tonsillectomy with a gag that was a size too big when the vocal cords came into plain view. He had not been trying for that. He and his technician, Richard Salt, copied the shape into a curved blade that sits in front of the epiglottis and lifts it from above.",
  sources: ["wlmMac", "rcoaMac", "rcsMac"]
},
{
  id: "capnograph", name: "The capnograph", year: 1943, yearIs: "principle patented", who: "Karl Luft, James Elam and others",
  one: "The capnograph shows the carbon dioxide in each breath, which confirms that a breathing tube is in the windpipe.",
  body: "Luft worked out in Germany how to measure carbon dioxide with infrared light. Elam and others brought it to anesthesia in the 1950s. Bob Smalhout in the Netherlands did much of the work of learning to read the waveforms. The British college’s campaign puts the lesson in four words: no trace, wrong place.",
  sources: ["wlmCapno", "rcoaCap"]
},
{
  id: "oximeter", name: "The pulse oximeter", year: 1974, yearIs: "principle published", who: "Takuo Aoyagi",
  one: "The pulse oximeter reads the oxygen in arterial blood by shining light through tissue.",
  body: "[[person-aoyagi|Takuo Aoyagi]] found the principle in Japan. In 1983 Nellcor put it in a box that beeped, and made the pitch follow the oxygen, so nobody had to look. One estimate had about 77,700 operating rooms worldwide doing without.",
  sources: ["aoyagi", "wlmOxi", "lifebox"]
},
{
  id: "lma", name: "The laryngeal mask", year: 1981, yearIs: "first patient", who: "Archie Brain",
  one: "The laryngeal mask is an inflatable mask that sits over the voice box.",
  body: "[[person-brain|Archie Brain]] made a small inflatable mask that sits over the voice box. The first paper came in 1983, and hundreds of prototypes went into it. It went on sale in Britain in 1988 and reached the United States in 1992.",
  sources: ["wlmLma", "lBrain"]
}
];

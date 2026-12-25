// Kit. Selective on purpose: only things that changed the job. Not a catalog of machines.
const KIT = [
{
  id: 'screen', name: 'The ether screen', year: 1917, yearIs: 'Herb’s design published', who: 'Isabella Herb and others',
  one: 'The drape this site is named after.',
  body: 'It is the sheet hung across the patient at the neck, on a metal bar. It dates from the days of [[drug-ether|ether]] dripped on a mask. It kept the fumes and the anesthetist’s hands off the surgeon’s field, and the surgeon’s mess off the face. [[person-herb|Isabella Herb]] published an improved one in 1917. Nobody has dripped ether in a rich country for decades. The screen stayed, and so did the name. In 2021 a team quietly watched 25 operations and found that people on the two sides talked to each other less when it was up. Most of the lost conversation was the surgeons’. Hence the [[slang|blood-brain barrier]].',
  sources: ['strickland', 'behind', 'bourdillon', 'sdn'],
  disagree: 'Screens are older than 1917, because Herb compared hers with the ones already in use. We have not found a source that says whose was first.'
},
{
  id: 'cuff', name: 'The cuffed tube', year: 1928, yearIs: 'published', who: 'Arthur Guedel, Ralph Waters',
  one: 'Proved on a dog, under water.',
  body: '[[person-guedel|Guedel]] and [[person-waters|Waters]] put an inflatable cuff on a breathing tube, so that nothing leaked out and nothing ran in. To sell it, Guedel anesthetized his own dog, intubated him, and sank him in a tank of water in front of an audience. In one of these experiments the dog was under for an hour. He was fished out, woken up and extubated. His name was Airway.',
  sources: ['lGuedel', 'wlmGuedel']
},
{
  id: 'blade', name: 'The Macintosh blade', year: 1943, yearIs: 'introduced', who: 'Robert Macintosh',
  one: 'Lift the tongue. Leave the epiglottis alone.',
  body: '[[person-macintosh|Macintosh]] was setting up a tonsillectomy with a gag that was a size too big when the vocal cords came into plain view. He had not been trying for that. He and his technician, Richard Salt, copied the shape into a curved blade that sits in front of the epiglottis and lifts it from above. Most laryngoscopes in most drawers are still some version of it.',
  sources: ['wlmMac', 'rcoaMac', 'rcsMac']
},
{
  id: 'capnograph', name: 'The capnograph', year: 1943, yearIs: 'principle patented', who: 'Karl Luft, James Elam and others',
  one: 'The square wave that means the tube is in the right hole.',
  body: 'Luft worked out in Germany how to measure carbon dioxide with infrared light. Elam and others brought it to anesthesia in the 1950s. The machines were the size of furniture. Bob Smalhout in the Netherlands did much of the work of learning to read the waveforms. The British college’s campaign puts the lesson in four words: no trace, wrong place.',
  sources: ['wlmCapno', 'rcoaCap']
},
{
  id: 'oximeter', name: 'The pulse oximeter', year: 1974, yearIs: 'principle published', who: 'Takuo Aoyagi',
  one: 'You can hear it from across the room.',
  body: '[[person-aoyagi|Takuo Aoyagi]] found the principle in Japan. In 1983 Nellcor put it in a box that beeped, and made the pitch follow the oxygen, so nobody had to look. It quickly became a favorite in places that could pay. One estimate had about 77,700 operating rooms worldwide doing without.',
  sources: ['aoyagi', 'wlmOxi', 'lifebox']
},
{
  id: 'lma', name: 'The laryngeal mask', year: 1981, yearIs: 'first patient', who: 'Archie Brain',
  one: 'Halfway between a mask and a tube.',
  body: '[[person-brain|Archie Brain]] made a small inflatable mask that sits over the voice box. The first paper came in 1983, and hundreds of prototypes went into it. It went on sale in Britain in 1988 and reached the United States in 1992.',
  sources: ['wlmLma', 'lBrain']
}
];

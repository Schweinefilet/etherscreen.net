// Sources that are the same document at a second address: a PubMed record and its full text, two views of one label, a file and its catalog page.
// Shape: second key: the key it repeats. Both keys stay in data/sources.js, because quotes in evidence/ were read at each address, but the document counts once and has one line on the Sources page.
// Two editions of a label, or two parts of an FDA file, are two sources and do not belong here.
const SAME = {
  // The same paper, by its PubMed or PMC number, its DOI, or its title and authors
  cyUpadya18: 'tUpadya18',
  weerFull: 'weerink17',
  ibsen24: 'angelesIbsen',
  dexHist: 'medetClassic',
  apfel04full: 'apfel04',
  murphyAln: 'murphyMtd',
  baconLundy: 'baconLabat',
  berthelsenDk: 'berthelsenIcu',
  law: 'lawWorkforce24',
  snowPaper: 'snowFatal49',
  // The same archive item and its record
  kollerRecord: 'kollerLancet',
  bierZen: 'bier99',
  letheonRecord: 'letheonCircular',
  // The same article at the old and the new address of the station
  walserMid: 'kjzz',
  // The same label: two views of one DailyMed record
  labFlum: 'dmFlum',
  dmDzp: 'dmDzH',
  rx2: 'labTxa',
  rx3: 'pitUS',
  rx8: 'mgBax',
  // The same label with the same revision date on two sites
  labBya: 'labRmz',
  labLip: 'dmLip',
  dmAtr: 'labAtr',
  dmUltiva: 'labRem',
  bupHos: 'labBup'
};

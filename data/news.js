// News on the home page, newest first. Each item needs a link to the page that says it.
const NEWS = [
{
  id: "ftc-moves-to-break-up", title: "FTC moves to break up US Anesthesia Partners’ hold on Texas",
  url: "https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-order-puts-private-equity-roll-sleep-requiring-us-anesthesia-partners-unwind-acquisition-spree",
  from: "FTC", date: "Dec 21, 2026",
  text: `
    An order ends the company’s exclusive contracts at five hospitals in Dallas and five in Houston.
    It settles charges that the company broke antitrust law.
  `,
  sources: ["beckerFtc", "statFtc"]
},
{
  id: "childrens-hospitals-cut-anesthetic-emissions",
  title: "Children’s hospitals cut anesthetic emissions by an average of 63%",
  url: "https://newsroom.uw.edu/news-releases/greener-anesthesia-without-compromising-patient-care",
  from: "UW Medicine", date: "Dec 7, 2026",
  text: `
    A group of 13 members took part, and the cuts ran from 43% to 91%.
    They lowered the flow of gas and used less [[drug-nitrous|nitrous oxide]].
  `,
  sources: ["uwGreen"]
},
{
  id: "headphones-in-surgery-linked-to", title: "Headphones in surgery linked to less nausea",
  url: "https://www.newswise.com/articles/wearing-headphones-during-surgery-may-reduce-nausea-and-vomiting-afterward/?sc=c107",
  from: "Newswise", date: "Oct 17, 2026",
  text: `
    In a trial of 192 patients, 35.4% felt sick or vomited with headphones and 52.1% did without.
    It was presented at the yearly meeting of the American society.
  `,
  sources: ["nwPhones"]
},
{
  id: "fda-approves-a-rival-to", title: "FDA approves a rival to propofol",
  url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/220482Orig1s000lbl.pdf", from: "FDA",
  date: "May 29, 2026",
  text: "In three trials 17% to 19% of patients had pain where [[drug-cipepofol|cipepofol]] went in, against 45% to 77% with [[drug-propofol|propofol]].",
  sources: ["labCyp", "fdaNovel26"]
},
{
  id: "eu-restricts-desflurane", title: "EU restricts desflurane",
  url: "https://theworld.org/stories/2026/03/25/eu-bans-an-anesthetic-with-a-large-impact-on-the-climate",
  from: "The World", date: "Mar 25, 2026",
  text: "Since January 1 hospitals in the European Union may use [[drug-desflurane|desflurane]] only when it is medically necessary.",
  sources: ["des"]
}
];

// Entries nobody has written yet. Shown on the home page.
const WANTED = [
  ['Flumazenil', 'drug'], ['Mivacurium', 'drug'], ['Fluroxene', 'drug'], ['Henry Hill Hickman', 'person'],
  ['Joseph Clover', 'person'], ['Mary Walker', 'person'], ['The epidural catheter', 'kit'], ['The surgical checklist', 'kit']
];

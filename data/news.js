// News on the home page, newest first. Each item needs a link to the page that says it.
const NEWS = [
  { id: "ftc-moves-to-break-up", title: "FTC moves to break up US Anesthesia Partners’ hold on Texas", url: "https://www.beckershospitalreview.com/legal-regulatory-issues/ftc-moves-to-unwind-anesthesia-giants-acquisition-spree-9-things-to-know/", from: "Becker’s", date: "Dec 22, 2026", text: "A proposed order would end the company’s exclusive contracts at 10 hospitals in the Dallas and Houston areas. The company neither admits nor denies the allegations.", sources: ["beckerFtc"] },
  { id: "childrens-hospitals-cut-anesthetic-emissions", title: "Children’s hospitals cut anesthetic emissions by an average of 63%", url: "https://newsroom.uw.edu/news-releases/greener-anesthesia-without-compromising-patient-care", from: "UW Medicine", date: "Dec 7, 2026", text: "A group of 13 members took part, and the cuts ran from 43% to 91%. They lowered the flow of gas and used less [[drug-nitrous|nitrous oxide]].", sources: ["uwGreen"] },
  { id: "headphones-in-surgery-linked-to", title: "Headphones in surgery linked to less nausea", url: "https://www.newswise.com/articles/wearing-headphones-during-surgery-may-reduce-nausea-and-vomiting-afterward/?sc=c107", from: "Newswise", date: "Oct 17, 2026", text: "In a trial of 192 patients, 35.4% felt sick or vomited with headphones and 52.1% did without. It was presented at the yearly meeting of the American society.", sources: ["nwPhones"] },
  { id: "fda-approves-a-rival-to", title: "FDA approves a rival to propofol", url: "https://xtalks.com/fda-approves-cypsedo-cipepofol-a-new-iv-anesthetic-for-surgery-4890/", from: "Xtalks", date: "Jun 23, 2026", text: "In its trial 18.0% of patients had pain where [[drug-cipepofol|cipepofol]] went in, against 77.1% with [[drug-propofol|propofol]].", sources: ["xtalks"] },
  { id: "eu-restricts-desflurane", title: "EU restricts desflurane", url: "https://theworld.org/stories/2026/03/25/eu-bans-an-anesthetic-with-a-large-impact-on-the-climate", from: "The World", date: "Mar 25, 2026", text: "Since January 1 hospitals in the European Union may use [[drug-desflurane|desflurane]] only when it is medically necessary.", sources: ["des"] }
];

// Entries nobody has written yet. Shown on the home page.
const WANTED = [
  ['Flumazenil', 'drug'], ['Mivacurium', 'drug'], ['Fluroxene', 'drug'], ['Henry Hill Hickman', 'person'],
  ['Joseph Clover', 'person'], ['Mary Walker', 'person'], ['The epidural catheter', 'kit'], ['The surgical checklist', 'kit']
];

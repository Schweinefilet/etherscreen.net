// News on the home page, newest first. Each item needs a link to the page that says it.
const NEWS = [
  { id: "ftc-moves-to-break-up", title: "FTC moves to break up US Anesthesia Partners’ hold on Texas", url: "https://www.beckershospitalreview.com/legal-regulatory-issues/ftc-moves-to-unwind-anesthesia-giants-acquisition-spree-9-things-to-know/", from: "Becker’s", date: "Dec 22, 2026", text: "A proposed order would end the company’s exclusive contracts at 10 hospitals in Dallas and Houston. The company does not admit wrongdoing." },
  { id: "childrens-hospitals-cut-anesthetic-emissions", title: "Children’s hospitals cut anesthetic emissions by an average of 63%", url: "https://newsroom.uw.edu/news-releases/greener-anesthesia-without-compromising-patient-care", from: "UW Medicine", date: "Dec 7, 2026", text: "Thirteen hospitals took part. Cuts ran from 43% to 91%. Lower gas flows and less [[drug-nitrous|nitrous oxide]] did most of it." },
  { id: "headphones-in-surgery-linked-to", title: "Headphones in surgery linked to less nausea", url: "https://www.newswise.com/articles/wearing-headphones-during-surgery-may-reduce-nausea-and-vomiting-afterward/?sc=c107", from: "Newswise", date: "Oct 17, 2026", text: "A trial of 192 patients, presented at the American society’s meeting. 35.4% felt sick with headphones and 52.1% without." },
  { id: "fda-approves-a-rival-to", title: "FDA approves a rival to propofol", url: "https://xtalks.com/fda-approves-cypsedo-cipepofol-a-new-iv-anesthetic-for-surgery-4890/", from: "Xtalks", date: "Jun 23, 2026", text: "It caused less pain at the injection site in its main trial. See the [[drug-cipepofol|cipepofol]] entry." },
  { id: "eu-restricts-desflurane", title: "EU restricts desflurane", url: "https://theworld.org/stories/2026/03/25/eu-bans-an-anesthetic-with-a-large-impact-on-the-climate", from: "The World", date: "Mar 25, 2026", text: "In force since January. See the [[drug-desflurane|desflurane]] entry." }
];

// Entries nobody has written yet. Shown on the home page.
const WANTED = [
  ['Flumazenil', 'drug'], ['Mivacurium', 'drug'], ['Fluroxene', 'drug'], ['Henry Hill Hickman', 'person'],
  ['Joseph Clover', 'person'], ['Mary Walker', 'person'], ['The epidural catheter', 'kit'], ['The surgical checklist', 'kit']
];

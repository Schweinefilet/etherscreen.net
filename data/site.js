// The pages about the site itself. {entries} and {sources} are filled in by the build.
const SITE_PAGES = [
{ id: 'about', title: 'About', desc: 'What this site is and how it is put together.',
  html: `<p>etherscreen.net is a reference site about anesthesiology: the drugs, the people, the techniques, the cases that changed the work, and who still goes without it. It is named after <a href="/kit/screen/">the drape at the head of the operating table</a>.</p>
<p>It has {entries} entries and {sources} sources. It is selective. A subject gets an entry when it changed how patients are cared for, or explains something that did.</p>
<p>The entries were researched and written with an AI system, Claude, made by Anthropic. Each factual sentence is tied to a quotation from a source, and a program matched the quotation against the text of that source. No anesthesiologist has reviewed the site yet.</p>
<p>The diagrams, maps, charts and waveforms are drawn in code. The pictures are old or openly licensed, and each names its maker, date and license. None of them was made by AI.</p>
<p>The site sets no cookies, runs no analytics and loads nothing from other servers.</p>
<p>See <a href="/method/">how entries are made</a>, <a href="/corrections/">corrections</a> and the <a href="/disclaimer/">disclaimer</a>.</p>` },
{ id: 'method', title: 'How entries are made', desc: 'How a sentence gets on the site, how sources are graded and what is left out.',
  html: `<h2>Sentences and sources</h2>
<p>The small numbers in the text lead to the source of the sentences before them. The arrow or letter in the source list leads back.</p>
<p>Behind each number is a ledger with one row for each sentence. A row holds the sentence, the source, the exact words in the source that back it, and the date it was read. A sentence whose source could not be opened is not used.</p>
<h2>Grades</h2>
<p>A is a primary paper, a court, a coroner, a regulator or an archive. B is a scholarly history, a review, a museum or a professional society. C is journalism. D is an encyclopedia, a blog or a forum. An entry needs at least one A or B. The <a href="/sources/">list of sources</a> is sorted this way.</p>
<h2>Disagreements</h2>
<p>When good sources contradict each other the entry says so in a box of its own. When a fact could not be found, the spec sheet says “Not found”.</p>
<h2>What is left out</h2>
<p>There are no doses. Pages that touch on misuse, suicide or executions give history, policy and outcomes and no methods. Living people, and people who died in the last 25 years, appear only for what is on the public record.</p>
<h2>Checks</h2>
<p>Random samples of the ledger are checked against the sources by a reviewer who did not write the entries. What was wrong is fixed, and then the same kind of mistake is looked for elsewhere.</p>` },
{ id: 'corrections', title: 'Corrections', desc: 'What to do about a mistake, and what has been corrected.',
  html: `<p>If something here is wrong, the most useful correction names the page, the sentence and a source that says otherwise. A contact address will be added here when the site opens to the public.</p>
<p>A correction that holds up changes the entry and its ledger, and is listed on this page with the date. If two good sources differ, the entry will show both.</p>
<h2>Corrected so far</h2>
<p><b>December 2026.</b> Every entry from the first version was checked again sentence by sentence. The map figures for Japan and Tanzania now come from national records, because the survey figures did not match them. The dates for the <a href="/kit/screen/">ether screen</a> were moved back by ten years when older descriptions turned up.</p>` },
{ id: 'changes', title: 'What changed', desc: 'What was added to the site and when.', html: `<p>The larger additions, newest first. They are also in <a href="/feed.xml">the feed</a>.</p>` },
{ id: 'disclaimer', title: 'Disclaimer', desc: 'This site is history and reference. It is not medical advice.',
  html: `<p>This site is history and reference. It is not medical advice, and nothing on it should be used to decide how a patient is treated, including you.</p>
<p>It gives no doses. The pages describe what was done and why, and they leave out how to do it.</p>
<p>If you are about to have an operation and have a question about your anesthetic, ask the anesthesia team at your hospital. They will want to hear it before the day.</p>
<p>If you or someone you know is thinking about suicide or struggling with drugs, help exists. In the United States, call or text 988. In other countries, <a href="https://findahelpline.com/">Find A Helpline</a> lists numbers by country.</p>` },
{ id: 'data', title: 'Open data', desc: 'The databases behind the site as JSON and CSV files.',
  html: `<p>The tables behind the site are here to download. They are rebuilt with the site.</p>
<ul class="links"><li>Drugs: <a href="/data/drugs.json">JSON</a>, <a href="/data/drugs.csv">CSV</a></li><li>People: <a href="/data/people.json">JSON</a>, <a href="/data/people.csv">CSV</a></li><li>Case files: <a href="/data/cases.json">JSON</a>, <a href="/data/cases.csv">CSV</a></li><li>Timeline: <a href="/data/events.json">JSON</a>, <a href="/data/events.csv">CSV</a></li><li>Terms: <a href="/data/terms.json">JSON</a>, <a href="/data/terms.csv">CSV</a></li><li>Who gives anesthesia, by country: <a href="/data/workforce.json">JSON</a>, <a href="/data/workforce.csv">CSV</a></li><li>Sources: <a href="/data/sources.json">JSON</a>, <a href="/data/sources.csv">CSV</a></li></ul>
<p>In the files, <code>sources</code> holds the keys of the source list. In the country file, <code>rate</code> is doctors who give anesthesia per 100,000 people in the 2024 survey, <code>others</code> is nurses and others, and <code>rate2016</code> is the earlier survey.</p>
<p>The license for the words and the data has not been set yet.</p>` }
];
const CHANGES = [
  { on: '2026-12-25', text: 'Every entry got its own address, numbered sources and a spec sheet where it is a drug.' }
];

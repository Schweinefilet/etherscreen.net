// The pages about the site itself. {entries} and {sources} are filled in by the build.
// archived: true keeps a page here and takes it off the site and out of the menus. For Open data the JSON and CSV files go too. Remove the word to bring it back.
const SITE_PAGES = [
{ id: 'about', title: 'About', desc: 'What this site is and how it is put together.',
  html: `<p>etherscreen.net is a reference site about anesthesiology: the drugs, the people, the techniques and the cases that changed the work. It is named after <a href="/kit/screen/">the drape at the head of the operating table</a>.</p>
<p>It has {entries} entries and {sources} sources. It is selective. A subject gets an entry when it changed how patients are cared for, or explains something that did.</p>
<p>Made by Keith Duong, student at UMass Amherst. No anesthesiologist has reviewed the site yet.</p>
<p>{dosed} of the {drugs} drug pages give a standard dose so far.</p>
<p>The site sets no cookies, runs no analytics and loads nothing from other servers.</p>
<p>To report a mistake, write to <a href="mailto:corrections@etherscreen.net">corrections@etherscreen.net</a>.</p>
<p>See <a href="/method/">how entries are made</a>, <a href="/corrections/">corrections</a> and the <a href="/disclaimer/">disclaimer</a>.</p>` },
{ id: 'method', title: 'How entries are made', desc: 'How a sentence gets on the site, how sources are graded and what is left out.',
  html: `<h2>Sentences and sources</h2>
<p>The small numbers in the text lead to the source of the sentences before them. The arrow or letter in the source list leads back.</p>
<p>Behind each number is a ledger with one row for each sentence. A row holds the sentence, the source, the exact words in the source that back it, and the date it was read.</p>
<h2>Grades</h2>
<p>A is a primary paper, a court, a coroner, a regulator or an archive. B is a scholarly history, a review, a museum or a professional society. C is journalism. D is an encyclopedia, a blog or a forum. An entry needs at least one A or B. The <a href="/sources/">list of sources</a> is sorted this way.</p>
<h2>Disagreements</h2>
<p>When good sources contradict each other the entry says so in a box of its own. “Not found” on a drug page means that we looked and came up empty. A row that is missing has not been looked up, or does not apply to that drug. The <a href="/compare/">compare page</a> marks it “Not listed”.</p>
<h2>What is left out</h2>
<p>Doses are the standard ones in drug labels and published papers, and each has its source. Pages that touch on misuse, suicide or executions give history, policy and outcomes, and no methods or amounts. Living people, and people who died in the last 25 years, appear only for what is on the public record.</p>
<h2 id="checks">Checks</h2>
<p>A second reader has checked random samples of the text and the spec sheets against the sources. On December 25 and 26, 2026 there were 19 samples with 920 claims in all. In 78 of them the site said something the source did not, or more than the source did. Each of those was corrected, and similar claims were looked for. The last sample had one miss in 80. One more sample was filled in wrongly and is not counted.</p>
<p>No anesthesiologist or other clinician has checked the site.</p>` },
{ id: 'corrections', title: 'Corrections', desc: 'What to do about a mistake, and what has been corrected.',
  html: `<p>If something here is wrong, the most useful correction names the page, the sentence and a source that says otherwise. Send it to <a href="mailto:corrections@etherscreen.net">corrections@etherscreen.net</a>.</p>
<p>A correction that holds up changes the entry and its ledger, and is listed on this page with the date. If two good sources differ, the entry will show both.</p>
<h2>Corrected so far</h2>
<p><b>December 26, 2026.</b> The entry on <a href="/documents/beecher-ethics/">Beecher’s paper on ethics</a> named the wrong illness, and now says strep throat and rheumatic fever. Seventeen drugs were dated by an approval, a launch or a first synthesis, although a source gives the first patients or volunteers. They now have that year. <a href="/drugs/carfentanil/">Carfentanil</a> and <a href="/drugs/etidocaine/">etidocaine</a> were listed as not confirmed, and are now listed as gone.</p>
<p><b>Earlier in December 2026.</b> The map figures for Japan and Tanzania now come from national records, because the survey figures did not match them. The dates for the <a href="/kit/screen/">ether screen</a> were moved back by ten years when older descriptions turned up.</p>` },
{ id: 'changes', title: 'What changed', desc: 'What was added to the site and when.', html: `<p>The larger additions, newest first. They are also in <a href="/feed.xml">the feed</a>.</p>` },
{ id: 'disclaimer', title: 'Disclaimer', desc: 'This site is history and reference. It is not medical advice.',
  html: `<p>This site is history and reference. It is not medical advice, and nothing on it should be used to decide how a patient is treated, including you.</p>
<p>The doses on the drug pages are standard published ones, for reference. Labels change and patients differ. Anyone who gives these drugs should use the current label and local guidelines.</p>
<p>If you are about to have an operation and have a question about your anesthetic, ask the anesthesia team at your hospital. They will want to hear it before the day.</p>
<p>If you or someone you know is thinking about suicide or struggling with drugs, help exists. In the United States, call or text 988. In other countries, <a href="https://findahelpline.com/">Find A Helpline</a> lists numbers by country.</p>` },
{ id: 'data', archived: true, title: 'Open data', desc: 'The databases behind the site as JSON and CSV files.',
  html: `<p>The tables behind the site are here to download. They are rebuilt with the site.</p>
{downloads}
<p>In the files, <code>sources</code> holds the keys of the source list. In the country file, <code>rate</code> is doctors who give anesthesia per 100,000 people in the 2024 survey, <code>others</code> is nurses and others, and <code>rate2016</code> is the earlier survey.</p>
<p>© 2026 Keith Duong. All rights reserved, except for the pictures. Each picture has its own license, given with it.</p>` }
];
const CHANGES = [
  { on: '2026-12-26', text: 'Every page of a kind now has the same layout. The lists share one table, with the name first and the first sentence of the entry last. Every country has the same facts box and ranking. Drug figures use one spelling and one form for each unit, and the drug years follow one rule. Long lists open in full. Fifteen of the 16 kit pages have a picture. Search knows abbreviations such as LMA and MH. Lists are shorter on a phone, long pages show their parts in a box, and a filtered or sorted list has its own address. The footer has a switch for light and dark.' },
  { on: '2026-12-25', text: 'Drugs, people, kit and case files got individual pages. The first numbered notes appeared on the ether screen page. Every drug and case file was rewritten from its sources. Standard doses, how each drug works and most of the empty spec sheet rows were added. New sections cover techniques, ideas, fields, the job, countries, places, documents, myths, culture and hard history. Drugs with a single molecule behind them show its formula and structure. The family trees were drawn.' }
];

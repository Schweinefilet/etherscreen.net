// Tries the daily news check without the web, without GitHub and without Claude: node tools/news.mjs test
// Good items have to pass and every bad one has to be refused for the reason named beside it. Then it runs the whole way through in a copy, against a stand-in for GitHub.
import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, chmodSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, load } from './lib.mjs';
import { wrong, agreed, onTopic, onTrial, parseFeed, article, WAITS, numbers } from './news.mjs';

const ago = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
// From the FDA’s own page, which is in the public domain.
const ALERT = {
  id: 'p1',
  from: 'FDA',
  grade: 'A',
  date: ago(2),
  title: 'Early Alert: Intersurgical Removes 22mm Smoothbore Breathing Systems',
  url: 'https://www.fda.gov/medical-devices/medical-device-recalls-and-early-alerts/early-alert-intersurgical-removes-22mm-smoothbore-breathing-systems',
  text: `Early Alert: Intersurgical Removes 22mm Smoothbore Breathing Systems
CDRH is issuing this Early Alert to notify the public of a potentially high-risk device issue.
Affected Product
The FDA is aware that Intersurgical, Ltd. has issued an Urgent Medical Device Recall letter to affected customers recommending certain Smoothbore Breathing Systems be removed from where they are used or sold.
Reason for Alert
Intersurgical stated it is removing certain lots of its 22mm Smoothbore Breathing Systems due to a manufacturing issue.
Following reports from markets outside the U.S. of soft connectors disconnecting from the tube, an investigation found that some products were manufactured with too little solvent to ensure a secure connection.
If a connector disconnects from the Smoothbore tube during use, this could result in a loss of ventilation or compromised ventilation, which may cause the patient to desaturate until ventilation is manually re-initiated.
As of December 10, 2026, Intersurgical has not reported any serious injuries or deaths associated with this issue.
Device Use
These devices are used to deliver and remove respiratory gases to and from a patient via a breathing system comprised of tubing and connectors.`
};
// Made up for this test. There is no such trial.
const TRIAL = {
  id: 'p2',
  from: 'British Journal of Anaesthesia',
  grade: 'A',
  date: ago(3),
  title: 'Remimazolam versus propofol for hip surgery in older adults: a randomised trial',
  url: 'https://pubmed.ncbi.nlm.nih.gov/99999999/',
  text: `Remimazolam versus propofol for hip surgery in older adults: a randomised trial.
METHODS: We randomly assigned 1,204 adults aged 65 years or older to remimazolam or propofol for hip surgery at 14 hospitals in Denmark.
RESULTS: Low blood pressure occurred in 31.2% of patients given remimazolam and in 48.9% of patients given propofol.
Delirium did not differ between the groups. Remimazolam may shorten the stay in hospital.
Two patients died in the propofol group. The induction dose was 0.2 mg/kg.
CONCLUSIONS: Remimazolam caused less low blood pressure than propofol.`
};
const pages = [ALERT, TRIAL];
const good = {
  alert: {
    page: 'p1',
    title: 'Intersurgical removes certain breathing systems',
    waits: false,
    sentences: [
      {
        text: 'Intersurgical is removing certain lots of its 22mm Smoothbore Breathing Systems.',
        quotes: [
          'Intersurgical stated it is removing certain lots of its 22mm Smoothbore Breathing Systems due to a manufacturing issue.'
        ]
      },
      {
        text: 'Some were made with too little solvent to ensure a secure connection.',
        quotes: ['some products were manufactured with too little solvent to ensure a secure connection']
      }
    ]
  },
  trial: {
    page: 'p2',
    title: 'Remimazolam caused less low blood pressure than propofol in a trial',
    waits: false,
    sentences: [
      {
        text: 'In a trial of 1,204 adults having hip surgery, 31.2% had low blood pressure with remimazolam and 48.9% with propofol.',
        quotes: [
          'We randomly assigned 1,204 adults aged 65 years or older to remimazolam or propofol for hip surgery',
          'Low blood pressure occurred in 31.2% of patients given remimazolam and in 48.9% of patients given propofol.'
        ]
      }
    ]
  }
};
const bend = (k, f) => {
  const x = structuredClone(good[k]);
  f(x, x.sentences);
  return x;
};
const BAD = [
  [
    'a number that is not in the quote',
    /48\.8% is not in its quotes/,
    bend('trial', (x, s) => {
      s[0].text = s[0].text.replace('48.9%', '48.8%');
    })
  ],
  [
    'a number of patients turned into a percentage',
    /65% is not/,
    bend('trial', (x, s) => {
      s[0].text = s[0].text.replace('31.2%', '65%');
    })
  ],
  [
    'a number written as a word',
    /14 is not/,
    bend('trial', (x, s) => {
      s[0].text = 'Fourteen hospitals took part in a trial of remimazolam and propofol for hip surgery in adults.';
    })
  ],
  [
    'a quote that is not on the page',
    /not on the page/,
    bend('alert', (x, s) => {
      s[1].quotes = ['some products were manufactured with no solvent at all in the factory'];
    })
  ],
  [
    'a quote with words left out',
    /leaves words out/,
    bend('alert', (x, s) => {
      s[1].quotes = ['some products were manufactured with ... a secure connection'];
    })
  ],
  [
    'a quote of two words',
    /has 2 words/,
    bend('alert', (x, s) => {
      s[1].quotes = ['secure connection'];
    })
  ],
  [
    'a quote of more than 25 words',
    /has 3\d words/,
    bend('alert', (x, s) => {
      s[1].quotes = [
        'If a connector disconnects from the Smoothbore tube during use, this could result in a loss of ventilation or compromised ventilation, which may cause the patient to desaturate until ventilation is manually re-initiated.'
      ];
    })
  ],
  [
    'a "not" that was dropped',
    /leaves that out/,
    bend('trial', (x, s) => {
      s.push({
        text: 'Delirium differed between the groups.',
        quotes: ['Delirium did not differ between the groups.']
      });
    })
  ],
  [
    'a "not" that was added',
    /the text says not/,
    bend('trial', (x, s) => {
      s[0].text = 'Low blood pressure was not less common with remimazolam, at 31.2% against 48.9% with propofol.';
    })
  ],
  [
    'a "may" that was dropped',
    /quote is careful/,
    bend('trial', (x, s) => {
      s.push({
        text: 'Remimazolam shortens the stay in hospital.',
        quotes: ['Remimazolam may shorten the stay in hospital.']
      });
    })
  ],
  [
    'a drug the quote does not name',
    /ketamine is not/,
    bend('trial', (x, s) => {
      s[0].text = s[0].text.replace('with propofol', 'with ketamine');
    })
  ],
  [
    'a company that is not on the page',
    /Medtronic is not on the page/,
    bend('alert', (x, s) => {
      s[0].text = 'Medtronic is removing certain lots of its 22mm Smoothbore Breathing Systems.';
    })
  ],
  [
    'a country that is not on the page',
    /Sweden is not/,
    bend('trial', (x, s) => {
      s[0].text = s[0].text.replace('In a trial', 'In a trial in Sweden');
    })
  ],
  [
    'advice',
    /reads as advice/,
    bend('alert', (x, s) => {
      s[1].text = 'Hospitals should check for too little solvent to ensure a secure connection.';
    })
  ],
  [
    'a dose',
    /looks like a dose/,
    bend('trial', (x, s) => {
      s.push({ text: 'The induction dose was 0.2 mg/kg.', quotes: ['The induction dose was 0.2 mg/kg.'] });
    })
  ],
  [
    'a made up number in the title',
    /title: 50% is not/,
    bend('trial', x => {
      x.title = 'Remimazolam cuts low blood pressure by 50%';
    })
  ],
  [
    'a made up name in the title',
    /title: Philips is not/,
    bend('alert', x => {
      x.title = 'Philips removes certain breathing systems';
    })
  ],
  [
    'a dash',
    /dash/,
    bend('alert', (x, s) => {
      s[1].text = 'Some were made with too little solvent – a weak connection.';
    })
  ],
  [
    'code in the title',
    /does not belong/,
    bend('alert', x => {
      x.title = 'Intersurgical removes <script>alert(1)</script> systems';
    })
  ],
  [
    'a link in the text',
    /does not belong/,
    bend('alert', (x, s) => {
      s[1].text = 'Some were made with too little solvent, see www.example.com for a secure connection.';
    })
  ],
  ['a page that was never found', /not one of those/, { ...good.alert, page: 'p9' }],
  [
    'no quotes',
    /one to four quotes/,
    bend('alert', (x, s) => {
      s[1].quotes = [];
    })
  ],
  [
    'four sentences',
    /one to three sentences/,
    bend('alert', (x, s) => {
      s.push(s[1], s[1]);
    })
  ],
  [
    'two sentences passed off as one',
    /do not split/,
    bend('alert', (x, s) => {
      s[1].text = 'Some were made with too little solvent. The connection was weak.';
    })
  ],
  ['an old page', /not recent/, good.alert, { ...ALERT, date: ago(30) }],
  ['a page the site already uses', /already has it/, good.alert, null]
];

const FEED = `<rss><channel><item><title>Early Alert: Intersurgical Removes 22mm Smoothbore Breathing Systems</title><link>http://www.fda.gov/a/breathing</link><description>Certain lots &lt;br&gt;</description><pubDate>Mon, 21 Dec 2026 00:00:00 EST</pubDate></item><item><title><![CDATA[Smart Sock & more]]></title><link>http://www.fda.gov/a/sock?x=1</link><description>x</description><pubDate>Mon, 21 Dec 2026 23:30:00 EST</pubDate></item></channel></rss>`;

export async function test({ write }) {
  const d = load();
  let n = 0,
    off = 0;
  const say = (ok, what) => {
    n++;
    if (!ok) off++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  };
  for (const [k, x] of Object.entries(good)) {
    const b = wrong(
      x,
      pages.find(p => p.id === x.page),
      d
    );
    say(!b.length, `a good item passes: ${x.title}${b.length ? '\n     ' + b.join('\n     ') : ''}`);
  }
  for (const [what, why, item, page] of BAD) {
    const p = page ?? pages.find(p => p.id === item.page),
      dd =
        page === null ? { ...d, NEWS: [...d.NEWS, { title: 'x', url: ALERT.url.replace('https', 'http') + '/' }] } : d,
      b = wrong(item, p, dd);
    say(
      b.some(x => why.test(x)),
      `refused: ${what}${b.some(x => why.test(x)) ? '' : `\n     said: ${b.join(' / ') || 'nothing'}`}`
    );
  }
  const line = (l, ok = true) => ({ line: l, ok, why: '' }),
    t = good.trial;
  say(agreed(t, { lines: [line('title'), line('sentence 1')] }), 'the second reader passes every line');
  say(!agreed(t, { lines: [line('title')] }), 'refused: a line the second reader left out');
  say(!agreed(t, { lines: [line('title'), line('sentence 1', false)] }), 'refused: a line the second reader failed');
  say(!agreed(t, undefined), 'refused: no second reader at all');
  for (const s of ['Two patients died in the trial', 'A judge ruled against the company', 'Dr Smith was charged'])
    say(WAITS.test(s), `always waits for the owner: ${s}`);
  const f = parseFeed(FEED);
  say(
    f.length === 2 &&
      f[0].date === '2026-12-21' &&
      f[1].date === '2026-12-21' &&
      f[1].url === 'https://www.fda.gov/a/sock' &&
      f[1].title === 'Smart Sock & more',
    'reads a feed'
  );
  say(
    onTopic(f[0].title, d) &&
      !onTopic(f[1].title, d) &&
      onTopic('Recall of Diprivan vials', d) &&
      !onTopic('New oxygen sensor for cars', d),
    'tells the subject from the rest'
  );
  say([...numbers('43 to 91% of 1,200, five')].join() === '43%,91%,1200,5', 'reads numbers');
  say(
    article(`menu\n${ALERT.title}\nmenu\n${ALERT.text}`, ALERT.title).startsWith(ALERT.title + '\nCDRH'),
    'skips the menus above an article'
  );
  const at = k => new Date(Date.now() - k * 864e5).toISOString();
  say(
    onTrial([]) &&
      onTrial([{ yes: true, at: at(13) }]) &&
      onTrial([{ yes: false, at: at(40) }]) &&
      !onTrial([{ yes: true, at: at(15) }]),
    'the trial lasts two weeks, and needs one yes to end'
  );

  // The whole way through in a copy, with a folder as the remote and a stand-in for gh.
  const box = mkdtempSync(join(tmpdir(), 'news-test-')),
    run = (cwd, c, ...a) => execFileSync(c, a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  try {
    const remote = join(box, 'remote.git'),
      bin = join(box, 'bin'),
      state = join(box, 'github.json');
    mkdirSync(bin);
    writeFileSync(
      join(bin, 'gh'),
      `#!${process.execPath}\nconst fs=require('fs'),[,,,,m,p]=process.argv,f=${JSON.stringify(state)},s=JSON.parse(fs.readFileSync(f));const path=p.replace(/^repos\\/me\\/site\\//,'').split('?')[0];
if(m==='GET'){console.log(JSON.stringify(/page=1$/.test(p)?(path==='pulls'?s.pulls:path==='issues'?s.issues.filter(i=>i.labels.some(l=>p.includes('labels='+l+'&'))):[]):[]));process.exit(0)}
const b=JSON.parse(fs.readFileSync(0,'utf8'));if(path==='pulls'){if(s.refuse){console.error('GitHub Actions is not permitted to create or approve pull requests (HTTP 403)');process.exit(1)}s.pulls.push({number:s.pulls.length+1,state:'open',merged_at:null,created_at:new Date().toISOString(),head:{ref:b.head},title:b.title,body:b.body})}else if(path==='issues')s.issues.push({state:'open',created_at:new Date().toISOString(),...b});fs.writeFileSync(f,JSON.stringify(s));console.log(JSON.stringify({number:s.pulls.length,html_url:'https://github.com/me/site/pull/1'}))\n`
    );
    chmodSync(join(bin, 'gh'), 0o755);
    const start = name => {
      const at = join(box, name);
      run(box, 'git', 'clone', '-q', '--no-hardlinks', ROOT, at);
      run(at, 'git', 'config', 'user.name', 'test');
      run(at, 'git', 'config', 'user.email', 'test@example.com');
      // What is not committed yet is tried too.
      for (const l of execFileSync('git', ['status', '--porcelain', '-uall', '--no-renames'], {
        cwd: ROOT,
        encoding: 'utf8'
      })
        .split('\n')
        .filter(Boolean)) {
        const f = l.slice(3);
        if (existsSync(join(ROOT, f))) {
          mkdirSync(join(at, f, '..'), { recursive: true });
          writeFileSync(join(at, f), readFileSync(join(ROOT, f)));
        } else rmSync(join(at, f), { force: true });
      }
      run(at, 'git', 'add', '-A');
      if (run(at, 'git', 'status', '--porcelain')) run(at, 'git', 'commit', '-q', '-m', 'as it is');
      run(at, 'git', 'checkout', '-q', '-B', 'live');
      rmSync(remote, { recursive: true, force: true });
      run(box, 'git', 'init', '-q', '--bare', remote);
      run(at, 'git', 'remote', 'set-url', 'origin', remote);
      run(at, 'git', 'push', '-q', 'origin', 'live', 'live:main');
      return at;
    };
    const go = (at, ...a) => {
      const r = spawnSync(process.execPath, ['tools/news.mjs', ...a], {
        cwd: at,
        encoding: 'utf8',
        env: {
          ...process.env,
          PATH: `${bin}:${process.env.PATH}`,
          GITHUB_REPOSITORY: 'me/site',
          GITHUB_REPOSITORY_OWNER: 'me',
          GITHUB_REPOSITORY_OWNER_ID: '7'
        }
      });
      return { code: r.status, out: r.stdout + r.stderr };
    };
    const files = (at, item, more = {}) => {
      const w = join(box, 'work');
      mkdirSync(w, { recursive: true });
      writeFileSync(join(w, 'found.json'), JSON.stringify({ pages, notes: [], stale: [], ...more }));
      const verdict = {
        waits: false,
        lines: ['title', ...item.sentences.map((_, i) => `sentence ${i + 1}`)].map(l => line(l))
      };
      writeFileSync(join(w, 'draft.json'), JSON.stringify({ item, verdict }));
      return w;
    };
    const show = () => JSON.parse(readFileSync(state, 'utf8')),
      set = s => writeFileSync(state, JSON.stringify({ pulls: [], issues: [], ...s })),
      heads = () =>
        run(remote, 'git', 'for-each-ref', '--format=%(refname:short) %(objectname)')
          .split('\n')
          .map(l => l.split(' ')),
      head = b => heads().find(h => h[0] === b)?.[1];
    const past = {
      number: 1,
      state: 'closed',
      merged_at: at(16),
      created_at: at(20),
      head: { ref: 'news/old' },
      body: ''
    };

    let c = start('one'),
      was = head('live');
    set({});
    let r = go(c, 'publish', files(c, good.trial));
    const branch = heads().find(h => h[0].startsWith('news/'))?.[0];
    say(
      r.code === 0 && branch && show().pulls.length === 1 && head('live') === was,
      `on trial it opens a pull request and leaves the site alone${r.code ? `\n${r.out}` : ''}`
    );
    const whose = b => run(remote, 'git', 'log', '-1', '--format=%an <%ae> %cn <%ce>%n%B', b),
      mine = t =>
        t.startsWith('me <7+me@users.noreply.github.com> me <7+me@users.noreply.github.com>\n') &&
        !/claude|anthropic|\[bot\]|co-authored-by|generated with/i.test(t);
    say(
      mine(whose(branch)) && !/claude|anthropic/i.test(show().pulls[0].title + show().pulls[0].body),
      'the commit and the pull request carry only the owner’s name'
    );
    say(
      /Merge/.test(show().pulls[0]?.body) && show().pulls[0]?.body.includes(`News-source: ${TRIAL.url}`),
      'the pull request shows the quotes and the source'
    );
    c = start('two');
    set({ pulls: [{ ...past, merged_at: null, body: `News-source: ${TRIAL.url}` }] });
    r = go(c, 'publish', files(c, good.trial));
    say(r.code === 1 && /proposed before/.test(r.out), 'an item that was turned down is not proposed again');
    c = start('three');
    set({ refuse: true });
    r = go(c, 'publish', files(c, good.trial));
    say(
      r.code === 0 && show().issues[0]?.labels[0] === 'news' && /compare\/live\.\.\.news\//.test(show().issues[0].body),
      'with pull requests switched off it opens an issue with a link instead'
    );
    c = start('four');
    was = head('live');
    set({ pulls: [past] });
    r = go(c, 'publish', files(c, good.trial));
    const id = run(remote, 'git', 'ls-tree', '--name-only', 'live', 'data/news/').match(/data\/news\/(.+)\.json/)?.[1];
    say(
      r.code === 0 && head('live') !== was && id && !show().pulls[1],
      `after the trial it publishes by itself${r.code ? `\n${r.out}` : ''}`
    );
    say(run(remote, 'git', 'merge-base', '--is-ancestor', 'live', 'main') === '', 'and brings it into main');
    say(mine(whose('live')) && mine(whose('main')), 'a commit it publishes by itself carries only the owner’s name');
    const home = existsSync(join(c, 'dist/index.html')) ? readFileSync(join(c, 'dist/index.html'), 'utf8') : '';
    say(
      home.includes(good.trial.title) && home.includes('/drugs/remimazolam/'),
      'the item is on the home page, with a link to the drug'
    );
    run(c, 'git', 'checkout', '-q', '-B', 'live', 'origin/live');
    r = go(c, 'undo', id);
    say(
      r.code === 0 &&
        !run(remote, 'git', 'ls-tree', '--name-only', 'live', 'data/news/').includes(id) &&
        run(remote, 'git', 'log', '-1', '--format=%B', 'live').includes('News-source: '),
      `undo takes it off again${r.code ? `\n${r.out}` : ''}`
    );
    c = start('five');
    was = head('live');
    set({ pulls: [past] });
    r = go(c, 'publish', files(c, { ...good.alert, waits: true }));
    say(
      r.code === 0 && head('live') === was && show().pulls.length === 2,
      'after the trial a sensitive item still waits'
    );
    c = start('six');
    set({ pulls: [past] });
    r = go(c, 'publish', files(c, BAD[0][2]));
    say(
      r.code === 1 && /does not pass/.test(r.out) && head('live') === run(c, 'git', 'rev-parse', 'origin/live'),
      'a bad item that got this far stops here'
    );
    c = start('seven');
    set({});
    run(c, 'git', 'checkout', '-q', '-B', 'x', 'live');
    writeFileSync(join(c, 'README.md'), 'one');
    run(c, 'git', 'commit', '-qam', 'a');
    run(c, 'git', 'push', '-q', 'origin', 'x:live');
    run(c, 'git', 'reset', '-q', '--hard', 'HEAD~1');
    writeFileSync(join(c, 'README.md'), 'two');
    run(c, 'git', 'commit', '-qam', 'b');
    run(c, 'git', 'push', '-q', 'origin', 'x:main');
    r = go(c, 'sync');
    say(
      show().issues.some(i => /could not be brought into main/.test(i.title)),
      'when live and main clash it asks for help'
    );

    // The writing, with answers made up in place of Claude’s.
    const w = files(c, good.trial),
      asked = [];
    const quiet = console.log;
    console.log = () => {};
    let one, two, three, four;
    const pass = { waits: false, lines: [line('title'), line('sentence 1')] };
    try {
      one = write(
        w,
        (s, p) => (asked.push(p), asked.length === 1 ? BAD[0][2] : asked.length === 2 ? good.trial : pass)
      );
      two = write(w, (s, p) =>
        /You check/.test(s) ? { waits: false, lines: [line('title'), line('sentence 1', false)] } : good.trial
      );
      three = write(w, () => ({ skip: true, why: 'nothing' }));
      four = write(w, s => (/You check/.test(s) ? { ...pass, waits: true } : good.trial));
    } finally {
      console.log = quiet;
    }
    say(
      one.item && asked.length === 3 && /48\.8% is not/.test(asked[1]),
      'a refused draft gets one more try, with the reasons'
    );
    say(!two.item, 'an item the second reader fails twice is dropped');
    say(!three.item, 'a day with no news gives no item');
    say(four.item?.waits === true, 'the second reader can make an item wait');
  } finally {
    rmSync(box, { recursive: true, force: true });
  }
  console.log(`\n${n - off} of ${n} as they should be`);
  if (off) process.exit(1);
}

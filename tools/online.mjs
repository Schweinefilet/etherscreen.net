// For a machine that can open websites. Checks every waiting quote and every source, then puts the result on GitHub.
//   git pull && node tools/online.mjs
// It changes only evidence/ and it only pushes the branch goal.
import { execFileSync, spawnSync } from 'node:child_process';
import { ROOT } from './lib.mjs';
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();
if (git('branch', '--show-current') !== 'goal') { console.log('This works on the branch goal. Run: git switch goal'); process.exit(1); }
console.log('Checking the quotes.'); spawnSync('node', ['tools/entry.mjs', 'verify'], { cwd: ROOT, stdio: 'inherit' });
console.log('Checking the sources.'); spawnSync('node', ['tools/links.mjs'], { cwd: ROOT, stdio: 'inherit' });
if (!git('status', '--porcelain', '--', 'evidence')) { console.log('Nothing changed.'); process.exit(0); }
git('add', 'evidence'); git('commit', '-m', 'Check quotes and sources against their pages', '--', 'evidence');
git('pull', '--rebase', '--autostash'); git('push', 'origin', 'goal');
console.log('Done. The result is on GitHub.');

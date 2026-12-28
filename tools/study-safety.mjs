import { cites, style } from './lib.mjs';

// A source check is editorial metadata. It cannot establish clinician review.
export function safetyProblems(notes, doses, sources) {
  const problems = [];
  for (const row of [...notes, ...doses]) {
    const refs = cites(row);
    if (row.type !== 'claim' || !refs.length) problems.push('missing source for ' + row.part);
    for (const ref of refs) {
      const grades = row.part === 'dose' ? ['A'] : ['A', 'B'];
      if (!grades.includes(sources[ref.source]?.[2]) || !ref.quote?.trim() || ref.unmatched)
        problems.push('unverified source for ' + row.part);
      if (!/^\d{4}-\d\d-\d\d$/.test(ref.checked ?? '') ||
          new Date(ref.checked).toJSON()?.slice(0, 10) !== ref.checked)
        problems.push('missing or invalid source check date for ' + row.part);
    }
  }
  for (const [i, row] of doses.entries()) {
    const starts = i === 0 || !!row.para;
    if (starts !== !!row.heading?.trim() || starts !== !!row.note?.trim())
      problems.push('check dose heading and qualification at row ' + (i + 1));
    if (starts) problems.push(...style([row.heading, row.note].join(' ')));
  }
  return problems;
}

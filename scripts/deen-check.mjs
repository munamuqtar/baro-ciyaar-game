// Run with: npm run deen:check
//
// Checks the Diinteyda content (data/deen/) against the rules:
// approved/published items must be complete (texts, sources, reviewer, audio
// permission…), Arabic audio must be recorded by a person, drawings must be on
// the allowed list, published lessons may only contain published parts.
// Drafts may be incomplete — that is expected.
import { join } from 'node:path';

import { loadTs, root } from './lib/load-ts.mjs';

export function runCheck({ quiet = false } = {}) {
  const deen = loadTs(join(root, 'data', 'deen', 'index.ts'));
  const problems = deen.checkContent();

  const all = [
    ...deen.LESSONS.map((l) => l.review.status),
    ...deen.RECITATIONS.map((r) => r.review.status),
  ];
  const counts = Object.fromEntries(deen.STATUS_ORDER.map((s) => [s, all.filter((x) => x === s).length]));

  if (!quiet) {
    console.log(
      `🕌 Diinteyda: ${deen.LESSONS.length} lessons, ${deen.RECITATIONS.length} recitation slots — ` +
        deen.STATUS_ORDER.map((s) => `${s}: ${counts[s]}`).join(', '),
    );
    if (problems.length) {
      console.error(`❌ ${problems.length} problem(s):`);
      for (const p of problems) console.error(`   • ${p.where}: ${p.message}`);
    } else {
      console.log('✅ No problems (drafts may still be empty — that is fine).');
    }
  }
  return problems;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(runCheck().length ? 1 : 0);
}

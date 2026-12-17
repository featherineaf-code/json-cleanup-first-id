// Writes the entry text: a Node.js 22 program that keeps the first record
// per id, sorts survivors by ascending numeric id, and preserves all fields.
//
// The judged program is deliberately plain: one pass into a Map keyed by id
// (Map.has is what makes "first record wins" exact, even when a later
// duplicate carries different data), then a numeric sort -- a.id - b.id is
// safe here because ids are safe integers, so the difference cannot lose
// the sign to rounding, and negatives order numerically, not as strings.
// Reading stdin to end before JSON.parse keeps chunk boundaries irrelevant,
// and the only stdout write is the resulting JSON array.
import { mkdirSync, writeFileSync } from 'node:fs';

const program = `// Keep the first record for each id, sorted by ascending numeric id.
// One Map pass to dedupe (O(n)), then one numeric sort (O(n log n)).
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  const records = JSON.parse(input);
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  const survivors = [...firstById.values()];
  survivors.sort((a, b) => a.id - b.id);
  process.stdout.write(JSON.stringify(survivors));
});
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);

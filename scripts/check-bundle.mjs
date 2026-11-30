import { readdirSync, statSync } from 'node:fs';
import { resolve, extname } from 'node:path';

const directory = resolve(process.argv[2] ?? 'playground-dist');
const walk = path => readdirSync(path, { withFileTypes: true }).flatMap(entry => {
  const child = resolve(path, entry.name);
  return entry.isDirectory() ? walk(child) : [child];
});
const totals = {};
for (const path of walk(directory)) {
  const type = extname(path);
  totals[type] = (totals[type] ?? 0) + statSync(path).size;
}
const total = Object.values(totals).reduce((sum, size) => sum + size, 0);
console.log(JSON.stringify({ directory, totalBytes: total, byExtension: totals }, null, 2));
if (total > 10_000_000 || (totals['.js'] ?? 0) > 3_000_000) {
  console.error('Website exceeds the 10 MB total / 3 MB JavaScript budget.');
  process.exitCode = 1;
}

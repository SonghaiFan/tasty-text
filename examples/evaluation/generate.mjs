/** Maintains synthetic study materials. Run from any cwd; no participant data involved. */
import { writeFile } from 'node:fs/promises';
const here = new URL('./', import.meta.url);
const documents = [
  { id: 'library', title: 'Library repair desk', topic: 'repair sessions', noun: 'sessions', labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], values: [12, 15, 13, 18, 23], domain: [0, 24], completed: 72, total: 100, percent: 72, opening: 'The repair desk is a small trial, with an approved plan for another week.', phrase: 'ended above the opening day', definition: 'A completed item is one returned to its owner after repair.', source: 'Invented library operations for this evaluation; not observed results.' },
  { id: 'garden', title: 'Community garden trial', topic: 'watering visits', noun: 'visits', labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], values: [9, 7, null, 6, 4], domain: [0, 12], completed: 18, total: 30, percent: 60, opening: 'The garden team is running a small trial, with an approved plan for another week.', phrase: 'ended below the opening day', definition: 'A completed item is one garden bed checked and watered.', source: 'Invented garden operations for this evaluation; not observed results.' },
  { id: 'workshop', title: 'Community workshop trial', topic: 'tool loans', noun: 'loans', labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], values: [20, 25, 24, 22, 20], domain: [0, 30], completed: 42, total: 60, percent: 70, opening: 'The workshop is running a small trial, with an approved plan for another week.', phrase: 'ended at the opening-day level', definition: 'A completed item is one tool returned and checked.', source: 'Invented workshop operations for this evaluation; not observed results.' },
];
const manifest = [];
for (const d of documents) {
  const evidence = { sources: { demo: { kind: 'synthetic', description: d.source } }, data: { activity: { kind: 'series', label: d.topic[0].toUpperCase()+d.topic.slice(1), unit: d.noun, order: 'ordinal', labels: d.labels, values: d.values, domain: d.domain, source: 'demo' }, completion: { kind: 'scalar', label: 'Completion rate', value: d.percent / 100, format: 'percent', precision: 0, source: 'demo' } } };
  await writeFile(new URL(`${d.id}.data.json`, here), JSON.stringify(evidence, null, 2)+'\n');
  for (const condition of ['plain','typography','data']) {
    const opening = condition === 'typography' ? d.opening.replace('small trial', '<Text mark="highlight">small trial</Text>').replace('approved', '<Symbol kind="glyph" name="check">approved</Symbol>') : d.opening;
    const phrase = condition === 'data' ? `<Sparkline data="activity">${d.phrase}</Sparkline>` : d.phrase;
    const percent = condition === 'data' ? '<Value data="completion" />' : `${d.percent}%`;
    const mdx = `# ${d.title}\n\n${opening}\n\nAcross the five recorded positions, ${d.topic} ${phrase}. This describes the endpoints, not a claim that every day moved in the same direction.\n\nThe team completed ${d.completed} of ${d.total} planned items (${percent}). ${d.definition}\n\n## Evidence available to every reader\n\n${d.labels.map((label,i)=>`${label}: ${d.values[i] === null ? 'missing' : `${d.values[i]} ${d.noun}`}`).join('; ')}.\n\nThe positions are ordinal and equally spaced. The y-domain is ${d.domain[0]} to ${d.domain[1]} ${d.noun}. Missing means unrecorded, not zero.\n\nSource: demo, synthetic. ${d.source} The word “approved” repeats a supplied status; neither the word nor a checkmark verifies the source.\n`;
    const name = `${d.id}.${condition}.mdx`;
    await writeFile(new URL(name, here), mdx);
    manifest.push({ id: d.id, condition, source: name, evidence: `${d.id}.data.json` });
  }
}
await writeFile(new URL('manifest.json',here),JSON.stringify(manifest,null,2)+'\n');

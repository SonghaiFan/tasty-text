import { readFile, writeFile } from 'node:fs/promises';

// Keep the existing hand-drawn master intact; only add a light favicon tile.
const directory = new URL('../src/shared/assets/', import.meta.url);
const source = await readFile(new URL('tasty-icon.svg', directory), 'utf8');
const markup = source.slice(source.indexOf('<svg')).trim();
if (!markup.startsWith('<svg') || !markup.includes('viewBox="0 0 1001 901"')) {
  throw new Error('Master canvas changed; review favicon sizing before regenerating.');
}
const end = markup.indexOf('>');
const opening = markup.slice(0, end + 1)
  .replace(/\s(?:width|height)="[^"]*"/g, '')
  .replace(/>$/, ' x="18" y="29" width="220" height="198">');
const result = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Tasty Text">'
  + '<rect width="256" height="256" rx="48" fill="#ffffff"/>'
  + opening + markup.slice(end + 1) + '</svg>\n';
await writeFile(new URL('tasty-favicon.svg', directory), result);
console.log('Regenerated Tasty Text favicon from the unchanged hand-drawn master.');

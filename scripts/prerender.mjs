// Writes the rendered page into dist/index.html, so that search engines and
// link previews get the full text without running JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';

const file = 'dist/index.html';
const html = await readFile(file, 'utf8');
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error('dist/index.html has no empty #root');
await writeFile(file, html.replace(slot, () => `<div id="root">${render()}</div>`));
await rm('.ssr', { recursive: true });

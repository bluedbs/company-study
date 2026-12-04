import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';

const out = 'dist';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp('../analysis', path.join(out, 'analysis'), { recursive: true });
const reports = [];
for (const file of await readdir('../analysis', { recursive: true })) {
  if (!file.endsWith('.md')) continue;
  const source = await readFile('../analysis/' + file, 'utf8');
  const heading = source.match(/^#\s+(.+)$/m)?.[1] || path.basename(file, '.md');
  const date = heading.match(/\s*\((\d{4}\.\d{2}\.\d{2})\)\s*$/);
  reports.push({ file: 'analysis/' + file.split(path.sep).join('/'), name: date ? heading.slice(0, date.index) : heading, date: date?.[1] || '' });
}
reports.sort((a,b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name,'ko'));
await writeFile(path.join(out, 'reports.json'), JSON.stringify(reports));
for (const file of ['index.html','style.css']) await cp(file, path.join(out,file));
await build({ entryPoints: ['reader.js'], outdir: out, bundle: true, splitting: true,
  format: 'esm', minify: true, chunkNames: 'assets/[name]-[hash]' });

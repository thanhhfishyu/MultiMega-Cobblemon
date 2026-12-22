// Checks the Showdown scripts that MultiMega ships, the way Mega Showdown loads them:
// it joins each file into a single line, so a `//` comment would comment out the rest of the file.
// Run with: node tools/check-showdown-scripts.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DATA = join(ROOT, 'src/main/resources/data');

function scripts(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...scripts(p));
    else if (name.endsWith('.js') && p.includes('/showdown/scripts/')) out.push(p);
  }
  return out;
}

const files = scripts(DATA);
let failed = 0;
const fail = (file, msg) => { failed++; console.error(`FAIL ${relative(ROOT, file)}: ${msg}`); };

if (files.length === 0) fail(DATA, 'no Showdown scripts found');

for (const file of files) {
  const before = failed;
  const oneLine = readFileSync(file, 'utf8').replace(/\r?\n/g, ' ');
  let obj;
  try {
    obj = new Function(`return (${oneLine});`)();
  } catch (e) {
    fail(file, `does not load as one line (${e.message}). Use only /* ... */ comments.`);
    continue;
  }
  if (!obj || typeof obj !== 'object') { fail(file, 'is not an object'); continue; }
  if ('multiMegaLimit' in obj) {
    const n = obj.multiMegaLimit;
    if (!Number.isInteger(n) || n < 1 || n > 6) fail(file, `multiMegaLimit must be a whole number from 1 to 6, got ${n}`);
  }
  if (failed === before) console.log(`ok   ${relative(ROOT, file)} (${Object.keys(obj).join(', ')})`);
}

if (failed) process.exit(1);

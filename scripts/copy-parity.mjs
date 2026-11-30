// Checks every language file against en.ts: same array lengths, same ids and placeholders, no em dash.
// The type `SiteCopy` already proves the keys; this covers what types cannot.
// Run: node --experimental-strip-types scripts/copy-parity.mjs
import { readdirSync } from 'node:fs';

const dir = new URL('../src/content/', import.meta.url);
const { en } = await import(new URL('en.ts', dir).href);
const codes = readdirSync(dir).filter((f) => /^[a-z]{2}\.ts$/.test(f) && f !== 'en.ts').map((f) => f.slice(0, 2));
const problems = [];

const walk = (a, b, path, code) => {
  if (typeof a === 'string') {
    if (typeof b !== 'string') return problems.push(`${code} ${path}: not a string`);
    if (b.includes(String.fromCharCode(0x2014))) problems.push(`${code} ${path}: em dash`);
    for (const ph of a.match(/\{\w+\}/g) ?? []) if (!b.includes(ph)) problems.push(`${code} ${path}: lost ${ph}`);
    if (path.endsWith('.id') && a !== b) problems.push(`${code} ${path}: id changed`);
    return;
  }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return problems.push(`${code} ${path}: length ${b?.length} vs ${a.length}`);
    a.forEach((v, i) => walk(v, b[i], `${path}[${i}]`, code));
    return;
  }
  for (const k of Object.keys(a)) walk(a[k], b?.[k], `${path}.${k}`, code);
};

for (const code of codes) {
  const mod = await import(new URL(`${code}.ts`, dir).href);
  walk(en, mod[code], code, code);
}
console.log(problems.length ? problems.join('\n') : `copy-parity: ${codes.length} languages match en`);
process.exit(problems.length ? 1 : 0);

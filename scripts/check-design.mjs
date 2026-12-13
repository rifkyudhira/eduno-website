/* Static integration checks; visual review remains required by design.md. */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const assert = (condition, message) => { if (!condition) failures.push(message); };
const read = name => readFileSync(resolve(root, name), 'utf8');
for (const name of ['design.md', 'AGENTS.md', 'tokens.css', 'styles.css', 'components/ui.js', 'components/motion.js']) {
  assert(existsSync(resolve(root, name)), `Missing shared resource: ${name}`);
}
assert(read('AGENTS.md').includes('Read `design.md` first'), 'AGENTS.md must require reading the design system.');
const tokens = read('tokens.css');
for (const token of ['--paper', '--ink', '--purple', '--violet', '--teal', '--orange', '--leading', '--tracking', '--content-width', '--ease-in', '--ease-out', '--ease-in-out']) {
  assert(tokens.includes(`${token}:`), `Missing foundation token: ${token}`);
}
assert(/--leading:\s*1\.3\b/.test(tokens), 'Shared line height must be 130%.');
assert(/--tracking:\s*\.02em\b/.test(tokens), 'Shared tracking must be 2%.');
for (const face of ['Regular', 'Mittel', 'Fett']) {
  const file = resolve(root, `assets/fonts/ApfelGrotezk-${face}.otf`);
  assert(existsSync(file) && statSync(file).size > 0, `Missing local ${face} font.`);
}
function findPages(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('.') || ['assets', 'node_modules', 'work', 'outputs'].includes(entry.name)) return [];
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? findPages(path) : entry.name.endsWith('.html') ? [path] : [];
  });
}
const pages = findPages(root);
for (const page of pages) {
  const name = relative(root, page);
  const html = readFileSync(page, 'utf8');
  assert(/<html\b[^>]*\blang=/.test(html), `${name}: specify document language.`);
  assert(/name=["']viewport["']/.test(html), `${name}: missing viewport meta.`);
  assert((html.match(/<h1\b/g) || []).length === 1, `${name}: use exactly one H1.`);
  assert((html.match(/<main\b/g) || []).length === 1, `${name}: use one main landmark.`);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  assert(new Set(ids).size === ids.length, `${name}: duplicate IDs.`);
  const links = [...html.matchAll(/<(?:link|script)\b[^>]*(?:href|src)=["']([^"']+)["'][^>]*>/g)].map(match => match[1].split('?')[0]);
  for (const suffix of ['tokens.css', 'styles.css', 'components/ui.js', 'components/motion.js']) {
    assert(links.some(link => link.endsWith(suffix)), `${name}: load shared ${suffix}.`);
  }
  assert(links.findIndex(link => link.endsWith('tokens.css')) < links.findIndex(link => link.endsWith('styles.css')), `${name}: tokens must load before component styles.`);
  assert(links.findIndex(link => link.endsWith('components/ui.js')) < links.findIndex(link => link.endsWith('components/motion.js')), `${name}: load UI before motion.`);
  for (const match of html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (/^(?:https?:|mailto:|tel:|data:)/.test(href)) continue;
    if (href.startsWith('#')) {
      assert(ids.includes(href.slice(1)), `${name}: unresolved anchor ${href}.`);
      continue;
    }
    const file = resolve(dirname(page), decodeURIComponent(href.split(/[?#]/)[0]));
    assert(existsSync(file) && statSync(file).size > 0, `${name}: missing local resource ${href}.`);
  }
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\balt=/.test(match[0]), `${name}: an image is missing alt.`);
  }
}
if (failures.length) {
  failures.forEach(message => console.error(`FAIL: ${message}`));
  process.exitCode = 1;
} else {
  console.log(`Design contract passed for ${pages.length} pages: shared foundations, page structure, local resources, and agent workflow. Browser verification is still required.`);
}

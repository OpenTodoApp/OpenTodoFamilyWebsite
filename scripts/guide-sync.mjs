// Copies the app's guides (docs/*.md in OpenTodo Family) into src/content/guide, from which /docs/ is built. Never edit them here.
// Source: the app's main branch, or a checkout: npm run guide:sync [-- ../OpenTodoFamily]
import fs from 'node:fs';
import path from 'node:path';
const local = process.argv[2];
const REPO = 'https://github.com/OpenTodoApp/OpenTodoFamily/blob/main';
/** In the order of docs/README.md. apps.md joins them when the apps are in the stores. */
const PAGES = { Start: ['install', 'platforms', 'coolify'], 'Live with it': ['using', 'in-opentodo', 'mealie'], 'Keep it running': ['server', 'troubleshooting'] };
const names = Object.values(PAGES).flat();
const get = async (name) => {
  if (local) return fs.readFileSync(path.join(local, 'docs', name), 'utf8');
  const url = `https://raw.githubusercontent.com/OpenTodoApp/OpenTodoFamily/main/docs/${name}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.text();
};
/** Another guide by its address here; every other file of the repository on GitHub. */
const link = (all, to) => {
  if (/^(https?:|#|mailto:)/.test(to)) return all;
  const [file, hash] = to.split('#');
  const at = hash ? `#${hash}` : '';
  const guide = /^([a-z-]+)\.md$/.exec(file)?.[1];
  if (guide && names.includes(guide)) return `](/docs/${guide}/${at})`;
  return `](${REPO}/${path.posix.normalize(`docs/${file}`)}${at})`;
};
const texts = await Promise.all(names.map((n) => get(`${n}.md`)));
const out = new URL('../src/content/guide/', import.meta.url);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
let order = 0;
for (const [group, pages] of Object.entries(PAGES)) for (const p of pages) {
  const [title, ...body] = texts[order++].split('\n');
  if (!title.startsWith('# ')) throw new Error(`${p}.md: the first line is not a title`);
  const text = body.join('\n').trim().replace(/\]\(([^)\s]+)\)/g, link)
    // Wide tables scroll on their own, also with the keyboard.
    .replace(/(?:^\|.*\|$\n?)+/gm, (t) => `<div class="table-scroll" tabindex="0" role="region" aria-label="Table">\n\n${t.trimEnd()}\n\n</div>\n`);
  fs.writeFileSync(new URL(`${p}.md`, out), `---\ntitle: ${JSON.stringify(title.slice(2))}\ngroup: ${JSON.stringify(group)}\norder: ${order}\n---\n\n${text}\n`);
}
console.log(`guide: ${order} pages`);

// Every address the site links to, in one place. Facts about the app come from its repository
// (README.md, docs/, CHANGELOG.md); re-read them when the app changes.
const REPO = 'https://github.com/OpenTodoApp/OpenTodoFamily';
export const SITE = {
  name: 'OpenTodo Family',
  url: 'https://family.open-todo.app',
  demo: 'https://demo-family.open-todo.app',
  repo: REPO,
  siteRepo: 'https://github.com/OpenTodoApp/OpenTodoFamilyWebsite',
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  security: `${REPO}/blob/main/SECURITY.md`,
  /** Why we made it, on OpenTodo's blog. */
  why: 'https://open-todo.app/blog/opentodofamily/',
  coffee: 'https://buymeacoffee.com/pixari',
  sponsor: 'https://github.com/sponsors/pixari',
  // Plain links, as on OpenTodo's website: nothing is loaded from these services.
  merch: 'https://opentodo.myspreadshop.de',
  discord: 'https://discord.gg/mmSsuCRduD',
  x: 'https://x.com/opentodoapp',
  openTodoSupport: 'https://open-todo.app/support/',
  /**
   * Self-hosted Umami (no cookies), as OpenTodo's website: this website only; the app never loads analytics.
   * Without an id nothing is loaded or counted, and the footer and the privacy page say so.
   */
  analytics: { src: 'https://analytics.pixari.dev/script.js', websiteId: '73db3e5b-1a97-4420-a304-909524646fe5' },
};

/** Who is responsible for the site, for /impressum/ (the legal notice), as the maintainer gave it. The project's websites carry the same one. */
export const IMPRESSUM = {
  name: 'OpenTodo — Raffaele Pizzari',
  address: ['c/o Online-Impressum 14658', 'Europaring 90', '53757 Sankt Augustin'],
  email: 'info@open-todo.app',
};

/** The OpenTodo version the app needs (docs/install.md). */
export const MIN_OPENTODO = '1.18';

/** The OpenTodo ecosystem: the project's apps, in the bar above the header on every page. */
export const ECOSYSTEM = [
  { id: 'opentodo', name: 'OpenTodo', href: 'https://open-todo.app' },
  { id: 'family', name: 'Family', href: '/' },
  { id: 'read', name: 'Read', href: 'https://read.open-todo.app' },
  { id: 'wall', name: 'Wall', href: 'https://wall.open-todo.app' },
] as const;
export type AppId = (typeof ECOSYSTEM)[number]['id'];
/** How the apps fit together: one page for all of them, on OpenTodo's website, in English. */
export const ECOSYSTEM_PAGE = 'https://open-todo.app/ecosystem/';

/** The ecosystem's one blog, on OpenTodo's website, in English. */
export const BLOG = 'https://open-todo.app/blog/';

/** The header's destinations; their names are in src/i18n/ under the same ids. */
export const NAV = [
  { id: 'features', href: '/features/' },
  { id: 'run', href: '/run/' },
  { id: 'docs', href: '/docs/' },
  { id: 'blog', href: BLOG },
  { id: 'support', href: '/support/' },
] as const;

/** The maintainer (as OpenTodo's website, src/content/authors.json). */
export const MAINTAINER = { name: 'Raffaele Pizzari', url: 'https://pixari.dev' };

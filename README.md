<h1 align="center">
  <img src="public/favicon.svg" width="72" alt="">
  <br>OpenTodo Family website
</h1>

<p align="center">The website of <a href="https://github.com/OpenTodoApp/OpenTodoFamily">OpenTodo Family</a>, the home app of the <a href="https://open-todo.app">OpenTodo</a> ecosystem.<br>
Live at <a href="https://family.open-todo.app">family.open-todo.app</a>; the demo runs at <a href="https://demo-family.open-todo.app">demo-family.open-todo.app</a>.</p>

It is built with [Astro](https://astro.build) to static files and served by nginx, like
[OpenTodo Read's website](https://github.com/OpenTodoApp/OpenTodoReadWebsite), whose look, layout and rules it follows.
What the site must do is in `openspec/specs/family-website/spec.md`.

## Run locally

Needs Node 22.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # dist/
npm run serve      # serves dist/ like nginx, with its Content-Security-Policy, on http://127.0.0.1:4321
```

## Checks

| Command | What it fails on |
| --- | --- |
| `npm run check` | TypeScript and Astro errors. |
| `npm run check:dist` | After a build: a page without a title, description, canonical link, social image or exactly one `<h1>`; an image without `alt`; a broken internal link or anchor; a script from another origin than the site and its self-hosted Umami; an emoji used as an icon. |
| `npm run test:browser` | After a build: serious or critical axe violations in light and dark at 360 and 1280 px, horizontal scroll, a console error (anything the CSP refuses), a menu that does not open without JavaScript. |

GitHub Actions runs them, OpenSpec validation, `npm audit` and a build and vulnerability scan of the image on every pull request and on main.

## Where things are

- `src/lib/site.ts`: every address, and the apps of the ecosystem.
- `src/i18n/`: the words of the site in English and Italian, the same shape; the pages that use them are in `src/views/`,
  shown by `src/pages/` and `src/pages/it/`. Change both languages together.
- `src/lib/features.ts`: what is on `/features/`, each with the guide that explains it.
- `src/content/guide/`: the app's guides (`docs/` in its repository), shown at `/docs/`. Never edit them here: refresh them
  with `npm run guide:sync`.
- `src/styles/tokens.css`: OpenTodo's design tokens. `site.css`: the styles shared with Read's website, then Family's own.
- `src/assets/shots/`: the real app, `<name>-light.png` and `<name>-dark.png` (2x). `Shot.astro` shows the one that
  matches the visitor's colour scheme. `npm run app-shots` takes them again from the app's demo,
  `SHOT_LANG=it npm run app-shots` those of the Italian pages (`<name>-it-…`).
- `scripts/shots.mjs`: screenshots of this site for a pull request (`shots/`, 390 and 1280 px, light and dark).
  `scripts/og.mjs`: draws `public/og.png`, the link preview.

## Deploy with Coolify

1. **+ New → Public Repository** with `https://github.com/OpenTodoApp/OpenTodoFamilyWebsite`, branch `main`.
2. Build pack **Dockerfile**, base directory `/`, port `80`. No variables.
3. Domain `https://family.open-todo.app`.
4. Turn on **Auto Deploy**, so every merge to `main` goes live.

To count visits, make a website in Umami and put its id in `SITE.analytics.websiteId` (`src/lib/site.ts`). Without one
nothing is loaded, and the footer and the privacy page say that nothing is counted.

## Licence

The site's code is [MIT](LICENSE). The Inter font is under the [OFL](public/fonts/OFL-Inter.txt). The icons are
[Lucide](src/lib/LICENSE-lucide.txt) (ISC). OpenTodo Family itself is AGPL-3.0.

## Why

The app speaks English, Italian and German, and open-todo.app has a home in seven languages; this site is in English only.

## What Changes

- The five pages with the site's own words are also in Italian, under `/it/`, with screens of the app in Italian.
- The words move from the pages to `src/i18n/`, the same shape per language, checked by `npm run check`.
- The footer names the other language.

Out of scope: the guides, which are the app's (`docs/`) and in English; German, which would be one more file of words and its screens.

## Impact

- No dependency, no script. About 3 MB of pictures in the repository; a page loads only its own language's.

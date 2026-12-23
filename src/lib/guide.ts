import { getCollection } from 'astro:content';

/** The guides, in the order of the app's docs/README.md. */
export const guides = async () => (await getCollection('guide')).sort((a, b) => a.data.order - b.data.order);

/** What each guide is about, as docs/README.md says it. */
export const ABOUT: Record<string, string> = {
  install: 'Both servers with Docker, from one file.',
  platforms: 'Unraid, Home Assistant, CasaOS, Umbrel, Synology and more.',
  coolify: 'Beside an OpenTodo, on your own Coolify.',
  using: 'Chores, the cleaning plan, lists, meals, dates, people, and a tablet for the kitchen.',
  'in-opentodo': 'Where everything is kept, and what you can change there.',
  mealie: 'Recipes, the meal plan and the shopping list from a Mealie, if you use one.',
  server: 'Settings, https, backup and updates.',
  troubleshooting: 'What the messages mean, and what to do.',
};

// What OpenTodo Family does, for /features/; the words are in src/i18n/ under the same ids. Every line comes from the app's guides (docs/using.md, docs/mealie.md,
// docs/server.md); `shot` is a real screen (scripts/app-shots.mjs), `guide` where it is explained.
import type { IconName } from './icons';
export interface Feature { id: string; guide: string; icon?: IconName; shot?: string; wide?: boolean; end?: boolean }
export interface Group { id: 'day' | 'home' | 'together'; features: Feature[] }

const using = (anchor: string) => `/docs/using/#${anchor}`;

export const GROUPS: Group[] = [
  {
    id: 'day',
    features: [
      { id: 'today', shot: 'phone-today', guide: using('today') },
      { id: 'coming', shot: 'phone-days', guide: using('today') },
      { id: 'dates', shot: 'phone-home', guide: using('dates') },
      { id: 'calendars', icon: 'calendar-days', guide: using('the-calendar') },
      { id: 'grabs', icon: 'hand', guide: using('today') },
      { id: 'notifications', icon: 'bell', guide: using('on-your-phone') },
    ],
  },
  {
    id: 'home',
    features: [
      { id: 'shopping', shot: 'phone-shopping', guide: using('lists') },
      { id: 'meals', shot: 'phone-meals', guide: using('meals') },
      { id: 'cleaning', shot: 'phone-cleaning', guide: using('the-cleaning-plan') },
      { id: 'recipes', icon: 'book-open', guide: using('meals') },
      { id: 'lists', icon: 'list-checks', guide: using('lists') },
      { id: 'mealie', icon: 'link-2', guide: '/docs/mealie/' },
    ],
  },
  {
    id: 'together',
    features: [
      { id: 'tablet', shot: 'tablet-today', wide: true, guide: using('a-screen-for-the-whole-home') },
      { id: 'turns', shot: 'phone-turns', end: true, guide: using('turns-and-being-away') },
      { id: 'children', icon: 'users', guide: using('people') },
      { id: 'helpers', icon: 'key-round', guide: using('someone-who-helps-now-and-then') },
      { id: 'areas', icon: 'house', guide: using('rooms-and-areas') },
      { id: 'stars', icon: 'star', guide: using('today') },
      { id: 'look', icon: 'sun', guide: using('your-homes-own-look') },
      { id: 'offline', icon: 'cloud', guide: using('without-a-network') },
    ],
  },
];

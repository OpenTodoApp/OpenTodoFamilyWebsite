// What OpenTodo Family does, for /features/. Every line comes from the app's guides (docs/using.md, docs/mealie.md,
// docs/server.md); `shot` is a real screen (scripts/app-shots.mjs), `guide` where it is explained.
import type { IconName } from './icons';
export interface Feature { id: string; title: string; text: string; guide: string; icon?: IconName; shot?: string; alt?: string; wide?: boolean; end?: boolean }
export interface Group { id: string; title: string; features: Feature[] }

const using = (anchor: string) => `/docs/using/#${anchor}`;

export const GROUPS: Group[] = [
  {
    id: 'day', title: 'The day',
    features: [
      { id: 'today', title: 'Yours first', text: 'What you look after comes first. “I can’t today” makes it anyone’s, for that day only.', shot: 'phone-today', alt: 'Today on a phone: two chores that are yours, then two up for grabs', guide: using('today') },
      { id: 'coming', title: 'Coming up', text: 'Seven days of appointments, meals, dates and chores, with whose they are.', shot: 'phone-days', alt: 'Coming up: swimming, meals and chores for tomorrow, Thursday and Friday', guide: using('today') },
      { id: 'dates', title: 'Dates', text: 'A week before a birthday your phone reminds you of the present, and the list of ideas is hidden from whoever it is for.', shot: 'phone-home', alt: 'Home: who lives here, and the next birthdays and trips with the days left', guide: using('dates') },
      { id: 'calendars', title: 'Calendars, and who drives', text: 'Add school or work calendars by their address. Tap an appointment to say who drops off and who picks up. Read only.', icon: 'calendar-days', guide: using('calendars') },
      { id: 'grabs', title: 'Up for grabs', text: 'A chore nobody has can be taken with one tap. From midday it is offered to one person, who can say “Not today”.', icon: 'hand', guide: using('today') },
      { id: 'notifications', title: 'Few notifications', text: 'Someone asks you, someone answers, and once a day if you have chores. Off until you turn them on.', icon: 'bell', guide: using('on-your-phone') },
    ],
  },
  {
    id: 'home', title: 'Shopping, meals, cleaning',
    features: [
      { id: 'shopping', title: 'Shopping by aisle', text: 'Write “milk, 6 eggs and bread” and each thing goes to its aisle. Move one once and the app remembers.', shot: 'phone-shopping', alt: 'The shopping list sorted by aisle: fruit and veg, bakery, dairy and eggs', guide: using('lists') },
      { id: 'meals', title: 'The week’s meals', text: 'Choose a dish, say who cooks, and have a good week again. The app proposes what you have not eaten for longest.', shot: 'phone-meals', alt: 'Meals of this week with who is cooking', guide: using('meals') },
      { id: 'cleaning', title: 'A cleaning plan', text: 'Choose your rooms. The app proposes what to clean and how often, and remembers when the shower was last done.', shot: 'phone-cleaning', alt: 'Cleaning: the rooms with who looks after them, and what is due today', guide: using('the-cleaning-plan') },
      { id: 'recipes', title: 'Recipes', text: 'One tap puts the ingredients on the shopping list, without what is there already.', icon: 'book-open', guide: using('meals') },
      { id: 'lists', title: 'Lists for some', text: 'A suitcase for everyone, or a present only you see. Whoever may not see a list finds no trace of it.', icon: 'list-checks', guide: using('lists') },
      { id: 'mealie', title: 'Mealie, if you use it', text: 'Import its recipes, follow its meal plan, send ingredients to its list. Each is off until you choose it.', icon: 'link-2', guide: '/docs/mealie/' },
    ],
  },
  {
    id: 'together', title: 'Together',
    features: [
      { id: 'tablet', title: 'A screen for the whole home', text: 'Any tablet can be the home’s: a column for each person, a picture for each chore, a touch to tick it.', shot: 'tablet-today', alt: 'Today on the kitchen tablet: a column for each person with their chores', wide: true, guide: using('a-screen-for-the-whole-home') },
      { id: 'turns', title: 'Turns, and being away', text: 'The next person is always known. Go away for a week, and your turns come back when you do.', shot: 'phone-turns', alt: 'A chore in turns between Kai, Bo and Ari', end: true, guide: using('turns-and-being-away') },
      { id: 'children', title: 'Children, without an account', text: 'A name and a drawing are enough. They go through their chores on the tablet, one at a time.', icon: 'users', guide: using('people') },
      { id: 'helpers', title: 'A link for who helps', text: 'A grandparent or a babysitter opens a link and sees today’s chores and the lists for everyone. It ends by itself.', icon: 'key-round', guide: using('someone-who-helps-now-and-then') },
      { id: 'areas', title: 'Hand over a whole room', text: 'Not only the doing: remembering it, too. Whoever is asked can say “Not now”.', icon: 'house', guide: using('rooms-and-areas') },
      { id: 'stars', title: 'Stars, if you want them', text: 'Each chore is worth 1 to 10, for whoever does it. Never a ranking, and off until someone turns them on.', icon: 'star', guide: using('today') },
      { id: 'look', title: 'Your home’s own look', text: 'Ten colours, a picture of yours, light or dark. In English, Italian and German.', icon: 'sun', guide: using('your-homes-own-look') },
      { id: 'offline', title: 'Works in the shop', text: 'Installed over https, it opens without a network. What you tick is sent when it returns.', icon: 'cloud', guide: using('without-a-network') },
    ],
  },
];

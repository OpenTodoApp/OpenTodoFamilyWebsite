# family-website Specification

## Purpose
The public website of OpenTodo Family at family.open-todo.app: what Family does, how to run it, its guides, and that it is an app of the OpenTodo ecosystem.

## Requirements

### Requirement: Family is visibly part of the OpenTodo ecosystem
Every page SHALL open with the ecosystem bar, above the header: the marks and names of OpenTodo, Family and Read, Family marked as the current one, the others linking to their own websites (to their Italian home from an Italian page), and a link to the page of OpenTodo's website that says how the three fit together (`https://open-todo.app/ecosystem/`). The site SHALL use OpenTodo's design tokens, its Inter font and its icon set.

#### Scenario: A visitor on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript
- **THEN** the ecosystem bar shows the three apps with their marks in one line, Family marked as current, and the others link to their sites

### Requirement: A light home
The home page SHALL say what Family is in one title and one sentence, show the kitchen tablet and a phone, then a few real screens with one short text each, how Family relates to OpenTodo, and the way in: the demo and Run it. Detail SHALL live on the other pages.

#### Scenario: A first visit
- **WHEN** a visitor opens the home page at 360 px wide without JavaScript
- **THEN** they see what Family is, real screens in their colour scheme and how to try it, without horizontal scroll

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Run it (`/run/`), Guides (`/docs/`), Support (`/support/`), Privacy (`/privacy/`) and a 404 page. The header SHALL link Features, Run it, Guides, the ecosystem's one blog on OpenTodo's website (`https://open-todo.app/blog/`), Support and Try the demo (`https://demo-family.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to the pages are shown

#### Scenario: The blog
- **WHEN** a visitor chooses Blog in the header or the footer, from an English or an Italian page
- **THEN** they land on `https://open-todo.app/blog/`, and from an Italian page the link says the blog is in English (`hreflang="en"`)

### Requirement: Features
The Features page SHALL list what the app's latest release does, grouped, each with a sentence and a link to the guide that explains it, and real screens of the app in light and dark.

#### Scenario: From a feature to its guide
- **WHEN** a visitor chooses a feature's title
- **THEN** they land on the part of the guide that explains it

### Requirement: Run it
The Run it page SHALL give the shortest way to a working home with Docker, the command for who already has OpenTodo with the version it needs, and a link for every platform of the app's platform guide.

#### Scenario: A home server
- **WHEN** a visitor with Unraid opens the page at 360 px wide
- **THEN** they find Unraid among the platforms, and it opens its section of the guide

### Requirement: Guides
The site SHALL show the app's guides (`docs/` in its repository, copied by `npm run guide:sync`) at `/docs/<guide>/`, in the app's order, with links between them kept on the site and links to other files leading to the repository. A guide with more than five sections SHALL open with its contents.

#### Scenario: A link between two guides
- **WHEN** a visitor follows a link from one guide to a section of another
- **THEN** they stay on the site and land on that section

### Requirement: Private
The site SHALL set no cookies and load no third-party script except the self-hosted Umami, and only once it has an id of its own. The footer and the privacy page SHALL say whether visits are counted.

#### Scenario: No analytics id yet
- **WHEN** `SITE.analytics.websiteId` is empty
- **THEN** no page loads the analytics script, and the footer says "No cookies, no tracking."

### Requirement: Support asks once
The Support page SHALL show each way to give money (Buy me a coffee, GitHub Sponsors) as one button, in the hero, and SHALL list the ways to help without a donation below it.

#### Scenario: Someone opens Support
- **WHEN** a visitor reads the Support page from top to bottom
- **THEN** the coffee button and the sponsor button each appear once

### Requirement: The same events on the three websites
With the analytics on, the site SHALL count, besides page views, only these events, named as on open-todo.app: `cta-demo` (which app), `app-switch` (to which app's website), `cta-github` (the path), `cta-coffee`, and `install-copy` when text in a command block is copied. No event SHALL hold what a visitor types or copies. The privacy page SHALL say what is counted.

#### Scenario: From one app to another
- **WHEN** a visitor follows a link to the website of another app of the ecosystem
- **THEN** `app-switch` is counted with that app, and the link opens as it would without the analytics

### Requirement: In Italian too
The home page, Features, Run it, Support, Privacy and the Impressum SHALL also be in Italian under `/it/`, with the app's own Italian words and screens of the app in Italian. The guides are the app's and stay in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/run/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/run/`, in Italian, and "English" leads back

#### Scenario: A guide
- **WHEN** a visitor on `/docs/install/` chooses "Italiano"
- **THEN** they land on `/it/`

### Requirement: Impressum
The site SHALL have an Impressum (legal notice) at `/impressum/` with the name, postal address and email address of who is responsible for it, as the maintainer gave them, from one place in the site constants. Every page SHALL link it as "Impressum" in the last line of the footer, visible at phone width without opening a menu. The email address SHALL be text and a link. The privacy policy SHALL name the same person, address and email, from the same constants, as responsible for the data of the site and the public demo, and link the Impressum. The page SHALL read at 360 px wide and without JavaScript. It SHALL be in English and Italian.

#### Scenario: Looking for who runs the site
- **WHEN** a visitor at 360 px, without JavaScript, chooses "Impressum" in the footer of any page
- **THEN** they read the name, the postal address and info@open-todo.app

#### Scenario: Who is responsible for the data
- **WHEN** a visitor at 360 px, without JavaScript, opens the privacy policy
- **THEN** it says who is responsible, with the postal address and info@open-todo.app, and links the Impressum

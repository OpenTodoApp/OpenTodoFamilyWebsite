## ADDED Requirements

### Requirement: In Italian too
The home page, Features, Run it, Support and Privacy SHALL also be in Italian under `/it/`, with the app's own Italian words and screens of the app in Italian. The guides are the app's and stay in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/run/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/run/`, in Italian, and "English" leads back

#### Scenario: A guide
- **WHEN** a visitor on `/docs/install/` chooses "Italiano"
- **THEN** they land on `/it/`

## MODIFIED Requirements

### Requirement: Family is visibly part of the OpenTodo ecosystem
Every page SHALL open with the ecosystem bar, above the header: the marks and names of OpenTodo, Family and Read, Family marked as the current one, the others linking to their own websites (to their Italian home from an Italian page), and a link to the page of OpenTodo's website that says how the three fit together (`https://open-todo.app/ecosystem/`). The site SHALL use OpenTodo's design tokens, its Inter font and its icon set.

#### Scenario: A visitor on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript
- **THEN** the ecosystem bar shows the three apps with their marks in one line, Family marked as current, and the others link to their sites

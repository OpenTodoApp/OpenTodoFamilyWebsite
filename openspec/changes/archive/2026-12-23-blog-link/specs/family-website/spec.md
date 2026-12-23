## MODIFIED Requirements

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Run it (`/run/`), Guides (`/docs/`), Support (`/support/`), Privacy (`/privacy/`) and a 404 page. The header SHALL link Features, Run it, Guides, the ecosystem's one blog on OpenTodo's website (`https://open-todo.app/blog/`), Support and Try the demo (`https://demo-family.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to the pages are shown

#### Scenario: The blog
- **WHEN** a visitor chooses Blog in the header or the footer, from an English or an Italian page
- **THEN** they land on `https://open-todo.app/blog/`, and from an Italian page the link says the blog is in English (`hreflang="en"`)

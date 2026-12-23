## ADDED Requirements

### Requirement: In Italian too
The home page, Features, Run it, Support and Privacy SHALL also be in Italian under `/it/`, with the app's own Italian words and screens of the app in Italian. The guides are the app's and stay in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/run/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/run/`, in Italian, and "English" leads back

#### Scenario: A guide
- **WHEN** a visitor on `/docs/install/` chooses "Italiano"
- **THEN** they land on `/it/`

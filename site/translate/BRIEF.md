# Translation brief: the TomTom website

You translate the website of "TomTom", a Home Assistant integration with a
dashboard card: traffic reports, a commute's travel time, speed cameras from
further sources, quotas of a free API key.

Your language code is given to you as `<code>`. All paths start at the
repository's root.

## What to read

1. `site/src/i18n/en.json` - the landing page (the source); `de.json` beside
   it is a finished translation and shows how short each text is meant to be.
2. `site/src/content/docs/en/*.md` - the 20 documentation pages (the source).
3. The integration's own words in your language. This is what the user sees
   in Home Assistant, and the website must name things the same way:
   - `tools/i18n/out/<code>.backend.json` with `tools/i18n/src/en.backend.json`
     as the English side: dialogs, setting names, entity names, repairs.
   - `tools/i18n/out/<code>.card.json` with `tools/i18n/src/en.card.json` as
     the English side: the card and its editor.
   - `tools/i18n/out/<code>.labels.json`: the kinds of report.
   Same keys on both sides. Read the two English files once, then look up.
4. `site/translate/ha-words-docs.json`, key `<code>`: Home Assistant's own
   words, read from its frontend. Use exactly these.
5. If it exists, `site/src/i18n/<code>.json` of the repository market_ticker_ultra
   or of netatmo_weather:
   the same site frame for another integration. Reuse its wording for `nav`,
   `suggest`, `foot.more`, `foot.more_text`, `foot.thanks`, `docs.*` and every
   playground string whose English is the same.

## What to write

- `site/src/i18n/<code>.json`: same keys, nesting and order as `en.json`.
- `site/src/content/docs/<code>/<page>.md`: one per English page, same names (20).

Write the pages one after the other, so that finished work is kept if you are
interrupted. Files that already exist for your language are finished: check
them, do not write them again. Touch no other file; no git, no builds, no
servers (other translators work in the same folder). Put helper scripts into
your own new folder under the system's temp directory, named after your code.

## Rules

1. Translate everything a reader reads: texts, headings, table cells, image
   alt texts, the front matter's `title` and `description` (keep the keys and
   the double quotes; inside them use no straight double quotes).
2. Never change: file names, page paths in links, image paths, URLs, inline
   `code`, YAML and shell blocks (in YAML translate only `alias` texts), entity
   ids, attribute and field names, `{name}`-style variables, the placeholders
   `{hub}`, `{settings}`, `{devices_services}`, `{add_integration}`,
   `{add_card}`, and `foot.coffee` ("Buy me a ☕/🍺" in every language).
3. Names that stay: TomTom, blitzer.de, Lufop, Home Assistant, Marketplace
   (HACS), Google Maps, Incident Details, Routing, Search API, Companion App,
   TomTom International B.V., place names. Also the demo town's addresses
   "Ferry Hill", "Station", "Millbrook", and the German bulletin quoted on the
   data sources page (say in your language that it is German).
4. Every bold word of the user interface is the integration's own word, looked
   up in the files of point 3 above and written exactly so. Home Assistant's
   words come from `ha-words-docs.json`. The blueprint's fields are English in
   Home Assistant: give them in your language with the English name in
   brackets. What you cannot find, translate naturally and name it in your report.
5. Tone: address the reader as the integration's texts do in your language.
   Plain sentences, no marketing, nothing added, nothing left out.
6. Anchors: a link such as `(../quota/#what-a-poll-costs)` points to a heading.
   The path stays; the part after `#` is the slug of YOUR translated heading:
   lower case, spaces to hyphens, punctuation removed, letters of any script
   (with their combining marks), digits, hyphens and underscores kept. The
   package `site/node_modules/github-slugger` computes it: use it.
   `#playground` and `#marketplace-hacs` stay as they are.
7. The same Markdown: heading levels, tables with the same rows and columns,
   lists, bold, code, images.
8. The landing page's short pieces stay short: the six `hero.reasons` start
   with a figure of a few characters. `suggest.text` says, in your language,
   "This page is also available in <your language>."
9. Arabic and Hebrew: the site sets the direction itself. Menu paths are
   written with ←, as the integration's texts do. Put no direction marks into
   links or code.

## Check before you report

Run `node site/translate/check.cjs <code>`
and fix what it names until it says ok. It compares keys, placeholders, code,
link targets, images, headings, rows, lists and every anchor with English.

## Report

At most ten lines: what the check says, the interface words you could not
find, and anything in the English that looks wrong.

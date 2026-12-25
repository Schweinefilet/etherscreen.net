# etherscreen.net

A history and reference site about anesthesiology. Drugs, people, a short list of kit, case files, a timeline, terms and slang, access, and death rates. Every entry lists its sources.

It is a plain static site. There is no build step and nothing to install. Open `index.html` in a browser, or put the folder on any static host. It is not deployed anywhere yet.

## Where things are

- `index.html` is the shell: banner, menu, footer.
- `data/` holds everything a reader reads. This is the part you edit.
  - `drugs.js`, `people.js`, `kit.js`, `cases.js`, `events.js`, `terms.js`, `news.js`
  - `figures.js` holds the numbers in the charts
  - `workforce.js` holds the numbers behind the world map, one line per country
  - `world.js` holds the country outlines. It is made by `tools/make-map.mjs` and nobody edits it by hand
  - `sources.js` holds every link, each under a short key
- `js/site.js` draws the pages, except for the text of the Access and Death rates pages, which is written there.
- `js/map.js` runs the map on the Access page. `#access-ken` opens it on Kenya, and any other country works the same way.
- `css/site.css` is the look. Colors are at the top.
- `img/drape.webp` is the cloth at the top of the page. `tools/make-drape.py` makes it.
- `check.mjs` checks the data. Run `node check.mjs` before you commit.

## Add an entry

1. Add any new source to `data/sources.js`.
2. Copy an existing entry in the right file and change it. The comment at the top of each file explains the fields.
3. Link to other entries inside the text like this: `[[drug-ether|ether]]`, `[[person-snow|John Snow]]`, `[[kit-screen|the screen]]`, `[[case-ebert|Vivi Ebert]]`, `[[slang|MAC]]`.
4. Run `node check.mjs`.

## House rules

- History and reference only. No doses, no medical advice.
- No claim without a source. If two sources disagree, say so in `disagree`.
- Selective, not exhaustive. It is not a catalog of gas machines.
- Dry voice, short sentences, no dashes as punctuation.

## History

The first import in the git log is the original draft, a single file under its working name. Everything after that is the rename and rewrite.

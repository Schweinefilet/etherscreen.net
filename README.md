# etherscreen.net

A history and reference site about anesthesiology. It covers drugs, people, equipment, case files, techniques, terms and slang, a timeline, access to anesthesia around the world, and death rates.

Read it at [etherscreen.net](https://etherscreen.net).

Every sentence in an entry has a source that was opened and quoted.

## Not medical advice

This site is for history and reference. Some drug pages give standard published doses, each with its source. No clinician has reviewed them. Do not use the site to treat anyone or to decide a dose.

## Run it

You need Node 22 or newer.

```
node build.mjs            builds the site into dist/
node build.mjs --serve    builds it, then serves it at http://localhost:8080
node check.mjs            looks for mistakes in the data
```

## License

**Code:** MIT. See [LICENSE](LICENSE). You may use, modify and redistribute it, including commercially, if you keep the copyright notice.

**Open data:** The 18 open data tables and the entry texts inside them are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) (CC BY 4.0): `drugs`, `people`, `kit`, `cases`, `techniques`, `ideas`, `fields`, `job`, `places`, `documents`, `myths`, `culture`, `hard`, `countries`, `terms`, `events`, `news`, `sources`. The entry texts are under this license wherever they appear, in `data/` and on the pages of the site too. The tables are at [etherscreen.net/data](https://etherscreen.net/data/), the license text is in [LICENSE-DATA](LICENSE-DATA), [CITATION.cff](CITATION.cff) says how to cite them and [docs/DATA-DICTIONARY.md](docs/DATA-DICTIONARY.md) what each column means.

The tables `numbers` and `workforce` are not licensed, because their contents belong to others: numbers to the publishers of the drug labels and papers it quotes, and workforce to the World Federation of Societies of Anaesthesiologists and the authors of its survey.

**Content:** Copyright (c) 2026 Keith Duong. All rights reserved, except for the open data tables and the entry texts inside them. The MIT License does not cover the site's written text, original images and diagrams, or the Etherscreen name and logo, even where they sit inside code or data files. What is not open data, such as the longer studies on the drug pages, may not be republished without written permission.

**Third-party material:** Quotes in `evidence/` belong to their sources. Fonts, pictures and other third-party material keep their own licenses. Picture credits are in `data/pictures.js`.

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

**Open data:** The tables on [etherscreen.net/data](https://etherscreen.net/data/) that are marked CC BY 4.0 are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). [LICENSE-DATA](LICENSE-DATA) names them. The tables `numbers` and `workforce` are not among them, because their contents belong to others. [CITATION.cff](CITATION.cff) says how to cite the data and [docs/DATA-DICTIONARY.md](docs/DATA-DICTIONARY.md) what each column means.

**Content:** Copyright (c) 2026 Keith Duong. All rights reserved, except for the open data above. The MIT License does not cover the site's written text, original images and diagrams, or the Etherscreen name and logo, even where they sit inside code or data files. What the open tables hold may be reused from those tables under CC BY 4.0. The rest of `data/`, the drug page studies included, and the pages of the site may not be republished without written permission.

**Third-party material:** Quotes in `evidence/` belong to their sources. Fonts, pictures and other third-party material keep their own licenses. Picture credits are in `data/pictures.js`.

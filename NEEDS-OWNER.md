# What only the owner can do

Filled in as the work goes. Nothing here blocks anything.

- A license for the words and the data. The open data page says it is not set.
- The check of quotes and links, if the agent’s own shell cannot open websites. In the Mac’s terminal: `cd ~/etherscreen.net && git switch main && git pull && node tools/online.mjs`. It pushes the results to `main` by itself. 109 quotes and 16 links wait for it.
- A key for the daily news check. In the Mac’s terminal run `claude setup-token` and copy what it prints. On GitHub open this repository, Settings, Secrets and variables, Actions, New repository secret. The name is `CLAUDE_CODE_OAUTH_TOKEN` and the value is what was copied. It lasts a year and uses the owner’s Claude plan. Without it the check looks for news every day and writes nothing.
- Leave one switch off for the same check: Settings, Actions, General, “Allow GitHub Actions to create and approve pull requests”. With it off, each item comes as an issue with a link, and the owner opens and merges the pull request. With it on, GitHub names its own bot as the one who opened it.

## Drug numbers, December 26, 2026

Keep the 54 drugs on `numbers` until an anesthesiologist has read them. Do not merge or publish them on `main` or `live`. The corrected file resolves all 14 findings from the first import.

The file has 980 quotes. During preparation, a script matched 24 word for word against text fetched to the machine. Readers checked 94 against PubMed abstracts. The shell could not reach the drug labels behind the remaining 862. Those quotes were unverified in that review.

Of the 980 quotes, 21 cross cells in printed tables. An exact match depends on how the PDF reader extracts each table. At least one occurs for each of rocuronium, dantrolene, mivacurium, cisatracurium, remimazolam, cipepofol, ondansetron and sevoflurane.

The second source for etomidate pKa matches the paper except for a subscript lost in plain text.

<!-- numbers:start -->
## Check these spec sheets before release

- nitrous mac. Spec sheet 104%. Imported 1.04 atmospheres absolute, that is about 104 percent atmospheres absolute.
<!-- numbers:end -->

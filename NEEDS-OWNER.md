# What only the owner can do

Filled in as the work goes. Nothing here blocks anything.

- A license for the words and the data. The open data page says it is not set.
- The check of quotes and links, if the agent’s own shell cannot open websites. In the Mac’s terminal: `cd ~/etherscreen.net && git switch main && git pull && node tools/online.mjs`. It pushes the results to `main` by itself. 109 quotes and 16 links wait for it.
- A key for the daily news check. In the Mac’s terminal run `claude setup-token` and copy what it prints. On GitHub open this repository, Settings, Secrets and variables, Actions, New repository secret. The name is `CLAUDE_CODE_OAUTH_TOKEN` and the value is what was copied. It lasts a year and uses the owner’s Claude plan. Without it the check looks for news every day and writes nothing.
- Leave one switch off for the same check: Settings, Actions, General, “Allow GitHub Actions to create and approve pull requests”. With it off, each item comes as an issue with a link, and the owner opens and merges the pull request. With it on, GitHub names its own bot as the one who opened it.

## Drug numbers, December 26, 2026

Keep the numbers branch out of main and live until an anesthesiologist has read it. The first file has these open questions. Check the source excerpts in evidence/_numbers.json.

- Three quotes exceed the ledger limit of 25 words. Propofol lungs has 28, succinylcholine clearance 27 and sevoflurane onset 26.
- The ketamine kidney quote crosses a label page break. The rocuronium volume table puts the unit after the values in the extracted text. Neither passage matches as supplied.
- Six sugammadex quotes fail the exact check at punctuation. Check half-life, volume, protein binding, metabolism, elimination and target. The half-life quote covers normal function only. The figure also lists three times for renal impairment.
- Two ketamine notes and the fentanyl duration unit include an amount outside studied. Put the study conditions in studied in the next file. The original quotes for ketamine onset and fentanyl duration also contain study amounts. The downloads preserve the quotes and unit.
- The bupivacaine full text refused the reader. Its two primary quotes for clearance and volume and its second half-life quote need checking. Clearance and volume give both enantiomers but sort on R(+) only. The liver row reads like advice. Review it before publication.
- Check the propofol protein binding comparison. The quote gives a free fraction in blood. The table uses the complement as percent bound. Check the succinylcholine onset row and midazolam onset row too. Their quotes cover only one of the two times in each value.
- The etomidate half-life and pKa sources differ. The succinylcholine half-life sources also differ. The pages show those differences. The file gives only a PubMed number for Hoshi. Record 8122251 matches the quoted passage.
- Sevoflurane MAC and blood gas agree with the existing spec sheet. Its half-life row is for fluoride and stays out of the ranking.

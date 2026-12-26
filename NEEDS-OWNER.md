# What only the owner can do

Filled in as the work goes. Nothing here blocks anything.

- A contact address for corrections. The corrections page says there is none yet.
- A license for the words and the data. The open data page says it is not set.
- The check of quotes and links, if the agent’s own shell cannot open websites. In the Mac’s terminal: `cd ~/etherscreen.net && git switch goal && git pull && node tools/online.mjs`. It pushes the results to `goal` by itself. 109 quotes and 16 links wait for it.
- A key for the daily news check. In the Mac’s terminal run `claude setup-token` and copy what it prints. On GitHub open this repository, Settings, Secrets and variables, Actions, New repository secret. The name is `CLAUDE_CODE_OAUTH_TOKEN` and the value is what was copied. It lasts a year and uses the owner’s Claude plan. Without it the check looks for news every day and writes nothing.
- Leave one switch off for the same check: Settings, Actions, General, “Allow GitHub Actions to create and approve pull requests”. With it off, each item comes as an issue with a link, and the owner opens and merges the pull request. With it on, GitHub names its own bot as the one who opened it.

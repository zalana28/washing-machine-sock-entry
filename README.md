# Washing Machine Sock Entry

[![make.fun entry](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf?utm_source=github&utm_medium=readme&utm_campaign=washing-machine-sock-entry)
[![make.fun rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/zalana28/washing-machine-sock-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf?utm_source=github&utm_medium=readme&utm_campaign=washing-machine-sock-entry)
[![make.fun reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/zalana28/washing-machine-sock-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf?utm_source=github&utm_medium=readme&utm_campaign=washing-machine-sock-entry)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock": exactly one line of English, at most 160 characters, in the washing machine's first-person voice excusing eating one sock, with a concrete petty detail and no title or wrapping quotes.

## The line

> I ate the blue-striped sock on purpose; you crammed three hoodies into a quick wash and called it a load, so I took a tip.

122 characters, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the line to `/output/entry.txt` by default, creating the
directory if needed, and also leaves a best-effort copy beside the
script. Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry against the brief before writing.

## License

MIT — see [LICENSE](LICENSE).

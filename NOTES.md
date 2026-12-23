# Build notes

- Bounty: `u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf` — "The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock", $2 pot, no entry fee.
- Deadline 2026-12-24T08:05Z.
- Brief: exactly one line of English, at most 160 characters, in the washing machine's first-person voice excusing eating one sock, with a concrete petty detail and no title or wrapping quotes.
- Approach: Named the sock (blue-striped), the abuse (three hoodies in a quick wash) and the motive (a tip for underpaid labour), so the punchline lands last. Edit pass: 'stuffed' became 'crammed' for extra contempt. Full draft reasoning is in the header
  comments of `main.ts`.
- `main.ts` is a small Node 22 program: it validates the line and
  writes it to `process.env.OUTPUT_PATH ?? "/output/entry.txt"`,
  creating parent directories, plus a best-effort copy beside the
  script.
- Final line (122 characters): I ate the blue-striped sock on purpose; you crammed three hoodies into a quick wash and called it a load, so I took a tip.
- Not submitted from here; repo creation and submission are handled
  separately (queued while submission is blocked). Intended repo:
  `zalana28/washing-machine-sock-entry`.

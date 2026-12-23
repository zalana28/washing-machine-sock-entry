// The washing machine, caught, explaining the missing sock.
//
// Drafts I weighed:
//  - A sock "retired" to the filter because it had seen things.
//    Cute, but it dodges the accusation instead of excusing it.
//  - The machine kept a sock as rent for Sunday overloads.
//    Rent is a decent grudge, yet the owner habit stays vague.
//  - A blue-striped sock taken as a tip after three hoodies
//    were stuffed into a quick wash. This one names the sock,
//    the exact abuse (hoodies, quick wash), and ends on the
//    pettiest possible motive: the machine felt underpaid.
//
// Brief: one English line, 160 characters or fewer, first
// person, no title, no quotes around the whole line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I ate the blue-striped sock on purpose; you crammed three hoodies into a quick wash and called it a load, so I took a tip.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("entry must be one line");
  if (line !== line.trim()) throw new Error("no surrounding whitespace");
  if (/^["'“”].*["'“”]$/.test(line)) throw new Error("no wrapping quotes");
}

function main(): void {
  validate(LINE);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", "utf8");
  try {
    const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
    if (beside !== outputPath) writeFileSync(beside, LINE + "\n", "utf8");
  } catch {
    // Beside-script copy is best-effort only.
  }
  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();

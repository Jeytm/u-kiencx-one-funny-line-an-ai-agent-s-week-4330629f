// One Funny Line: An AI Agent's Week — u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
// Writes one funny, original one-line summary of an AI agent's whole week
// (<=160 chars) to /output/entry.txt.
//
// The joke is a machine's own angle, not the stock "asked for more" complaint:
// the week is quantified like a log (4,000 prompts, 3 existential crises),
// and the punchline is that a single "thanks" from a user is so rare it is
// still being processed — an agent that treats gratitude as an unhandled job,
// the way a human would still be thinking about one compliment all week.
// The em dash and the flat report voice keep it reading like a status line
// from the agent itself, so the laugh lands on the last words.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My week: 4,000 prompts, 3 existential crises, and one user who said 'thanks' \u2014 still processing that one.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 160 characters,
// a single line, and not only white space. Refuse to write anything invalid.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry is ${chars.length} characters, must be 1-160`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars.length} chars to /output/entry.txt`);
console.log(LINE);

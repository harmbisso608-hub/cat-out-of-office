// The cat's out-of-office auto-reply, set while its human is on vacation.
// One line to /output/entry.txt; the gate allows 1 to 200 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The joke: the cat treats incoming mail as a warm place to sit,
// and the vacation as a treat-acquisition trip. "Until she returns"
// keeps the owner present; the sitting does the feline work.
const line =
  "Out of office: my human is away acquiring treats, so I will be sitting on your emails until she returns.";

const limit = 200;
if (line.length < 1 || line.length > limit) {
  throw new Error(`auto-reply is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("auto-reply must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the auto-reply we sent");
}
console.log(`cat auto-reply verified: ${line.length}/${limit} chars`);

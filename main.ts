// Solana, in one line: speed so extreme it laps itself.
// The punchline stacks confirm, fail, confirm again, then meme —
// the chain's whole reputation in a single breath.
import * as fs from "node:fs";

const line = `Solana is so fast that before you finish reading this sentence, your transaction has confirmed, failed, confirmed again, and already been turned into a meme.`;

function saveEntry(text: string): void {
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

saveEntry(line);
console.log(line);

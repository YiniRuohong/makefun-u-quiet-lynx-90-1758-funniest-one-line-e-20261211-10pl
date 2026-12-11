// Funniest One-Line Excuse for Being Late - make.fun bounty entry.
// Plain TypeScript, no build step. Run with: node main.ts
const fs = require('node:fs');
const path = require('node:path');

// The single-line entry. ASCII punctuation only.
const entry: string = "Sorry I'm late - I watched a squirrel bury a nut, forget where, and start over. I couldn't walk away. It was like watching myself get ready.";

const length: number = [...entry].length;

// Bounty rules: one line, at most 200 characters. We enforce 1-199 here.
if (length < 1 || length > 199) {
  console.error(`Entry must be 1-199 characters, got ${length}.`);
  process.exit(1);
}

const outputPath: string = process.env.MAKEFUN_OUTPUT || '/output/entry.txt';
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, entry, 'utf8');

console.log(`Wrote entry to ${outputPath}`);
console.log(`Length: ${length} characters`);
console.log(entry);

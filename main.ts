import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My alarm went off in my dream, so I snoozed it there and woke up very proud of myself.";

const length = [...excuse].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}
if (excuse.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log("entry:", excuse);
console.log(`entry length: ${length} characters (limit 140)`);

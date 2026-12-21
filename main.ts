// Funniest Excuse for Sleeping Through Your Alarm — make.fun entry (Node 22, stdlib only).
// Writes the one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'My alarm went off in my dream, so I snoozed it there and woke up very proud of myself.';

// Guard the competition's 140-character gate so an edit can never ship overlong.
if ([...line].length > 140) throw new Error(`line is ${[...line].length} chars, over the 140 cap`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(line);

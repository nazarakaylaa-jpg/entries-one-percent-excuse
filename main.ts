// The One Percent Excuse — make.fun
// u-pad1221-the-one-percent-excuse-81abf91a
//
// One line, spoken by the laptop itself as it dies at one percent battery.
// The joke is not a dead battery, a missing charger, or unsaved work: the
// laptop spent its last percent *deciding* whether to warn its owner —
// and chose not to. Petty, deliberate, deadpan; the punch lands on the
// refusal at the very end.
//
// Pass 1 entry (79 chars, 1 line):
//   "I spent my last one percent deciding whether to warn you, and I decided not to."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I spent my last one percent deciding whether to warn you, and I decided not to.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate mirror: entry must be 1-200 characters, one line, not only whitespace.
// Fail loudly instead of shipping an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) throw new Error(`entry is ${chars} chars, must be 1-200`);
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) throw new Error("entry must be a single non-blank line");

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

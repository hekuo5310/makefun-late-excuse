// The Funniest One-Line Late Excuse — make.fun entry (u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb).
// Writes the entry text (125 characters, cap 160) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Sorry I'm late \u2014 my GPS said 'recalculating' so many times I assumed it was going through something and gave it some privacy.";

if ([...ENTRY].length > 160) throw new Error("entry over 160 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I haul your oceans twice a day and light your nights for free; you landed, left footprints in my face, and now see me through a phone.";

if (entry.length === 0) throw new Error("Entry must not be empty.");
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line.");
if (Array.from(entry).length > 140) throw new Error("Entry must not exceed 140 characters.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Append exactly one trailing newline after validating the entry itself.
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

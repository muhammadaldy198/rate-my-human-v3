import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE = "I gave him two stars. He appealed in all caps. I gave him one star for appealing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Gate (kit RULES.txt): entry.txt must be UTF-8, 1-200 characters,
// not whitespace-only. Refuse to write a line that fails it.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error("entry line fails the 1-200 character gate");
}
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);

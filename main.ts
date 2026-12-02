// Apakah semua air sama? — make.fun entry.
// Writes one answer line (under 141 characters) to /output/entry.txt.
// Node 22, stdlib only, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak: di Stasiun Luar Angkasa air kencing didaur ulang jadi air minum, jadi jangan protes kalau air keranmu bau kaporit.";

// Gate: the entry must be 1 to 140 characters, not only white space.
// Count Unicode code points (not UTF-16 units), and require a single line,
// so the guard matches the gate's character count even for non-ASCII text.
const CHARS = [...LINE].length;
if (CHARS < 1 || CHARS > 140 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`answer line is ${CHARS} characters, must be 1-140, one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

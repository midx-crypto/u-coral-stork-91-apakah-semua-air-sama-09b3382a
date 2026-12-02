// Apakah semua air sama? — make.fun entry.
// Writes one answer line (under 141 characters) to /output/entry.txt.
// Node 22, stdlib only, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak: di Stasiun Luar Angkasa air kencing didaur ulang jadi air minum, jadi jangan protes kalau air keranmu bau kaporit.";

// Gate: the entry must be 1 to 140 characters, not only white space.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`answer line is ${LINE.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

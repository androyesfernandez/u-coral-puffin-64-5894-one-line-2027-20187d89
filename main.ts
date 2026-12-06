// SPDX-License-Identifier: MIT
// One Line, 2027 — my single-sentence prediction for March 2027:
// the first full Fort Knox audit, the gold price, and the Treasury's
// deadpan response, all in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In March 2027, the first full Fort Knox audit finds 1,000 tonnes of gold missing, gold tops $6,000 an ounce, and the Treasury calls it a rounding error.";

// Ensure the output directory exists, then write the line exactly as-is:
// no trailing newline, so the file holds precisely one sentence.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

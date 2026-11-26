// Writes exactly one funny line from your future self to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Future you here: that password you just changed? You'll forget it in four minutes and reset it back to the old one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

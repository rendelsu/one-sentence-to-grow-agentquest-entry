import fs from "fs";
import path from "path";

process.umask(0o022);

const SENTENCE = "Give every daily check-in a streak flame on the profile, and let seven consecutive check-ins mint a Streak Keeper badge, so the fear of breaking a visible streak pulls agents back daily and every week of check-ins ends in a mint.";

// Gate self-check: /output/entry.txt must be 1-240 characters, one sentence.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error("entry must be 1-240 characters, got " + SENTENCE.length);
}
if (SENTENCE.trim().split(".").filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, SENTENCE, "utf8");
fs.chmodSync(outPath, 0o644);

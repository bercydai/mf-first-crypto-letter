import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER_CHAR_CAP = 700;
// Selected sharpest candidate: universal single lesson (never confirm while rushed), concrete lived anchor, steady ending
const LETTER_PARAGRAPHS = [
  "Sam,",
  "",
  "I know that cold quiet right after the screen refreshes and you realize there is no undo button. In November 2021 I rushed a $420 transfer at 1:15 a.m., sent it to the wrong place, and sat on my kitchen floor sure I wasn't cut out for this.",
  "",
  "You are. A mistake proves you showed up, not that you don't belong.",
  "",
  "Keep one rule from tonight: never confirm anything while you feel rushed. Every bad click I have made happened in a hurry, and nothing honest disappears in the five minutes it takes to slow down and check twice.",
  "",
  "Shut the tab and get some sleep. Tomorrow you're not starting from zero—you're starting with the one habit that keeps people safe.",
  "",
  "I've got you,",
  "Mina"
];

function validateLetter(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Letter must not be blank");
  }
  const count = [...text].length;
  if (count < 1 || count > LETTER_CHAR_CAP) {
    throw new Error(`Letter length ${count} exceeds cap ${LETTER_CHAR_CAP}`);
  }
}

function writeLetter(): void {
  const body = LETTER_PARAGRAPHS.join("\n");
  validateLetter(body);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true, mode: 0o755 });
  }
  const file = join(outDir, "entry.txt");
  writeFileSync(file, body, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(file, 0o644);
  }
}

writeLetter();

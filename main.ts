import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + fileName, "utf8");

// Every file ends with one LF, so the last split piece is empty.
const lines = text.split("\n");
lines.pop();

// Walk from the end: the first time a line is seen from behind is its
// last occurrence, which is the copy to keep. Set membership compares
// whole strings, so lines are matched byte-exactly (valid UTF-8 text
// is equal exactly when its bytes are).
const seen = new Set<string>();
const kept: string[] = [];
for (let index = lines.length - 1; index >= 0; index--) {
  const line = lines[index];
  const sizeBefore = seen.size;
  seen.add(line);
  if (seen.size !== sizeBefore) {
    kept.push(line);
  }
}
kept.reverse();

writeFileSync(
  outputDirectory + "/" + fileName.slice(0, -2) + "out",
  kept.join("\n") + "\n",
);

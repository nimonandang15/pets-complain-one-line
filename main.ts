import * as fs from "node:fs";

// One-line complaint from a pet cat about its human.
// The joke is a double standard: the human mounts a camera on the
// bird feeder and calls watching birds "nature", but the cat watching
// the very same birds from the same window is called "a menace".
// The punchline lands on the last word — the cat is judged for doing
// exactly what its human films and celebrates — same birds, same
// window, opposite verdicts.
const text =
  "He put a camera on the bird feeder and calls it nature, but when I watch the same birds he calls it a menace.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 109 characters, all ASCII, so it is 109 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
// The guards below fail loudly instead of writing a bad entry.
if (text.length !== 109) {
  throw new Error(`Expected the 109-character complaint, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");

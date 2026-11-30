# AGENT.md

Entry for the make.fun competition "Pets Complain: One Line, One Laugh"
(https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1).

## What main.ts does

`main.ts` (Node 22, stdlib only) writes one line of text to `/output/entry.txt`.

## The line

> He put a camera on the bird feeder and calls it nature, but when I watch the same birds he calls it a menace.

109 characters, all ASCII, single line, no trailing newline.

## Gate

One line, 1–140 characters, UTF-8, not only whitespace. `main.ts` asserts the
exact 109-character length, the 1–140 range, non-whitespace content, and that
the text contains no newline characters before writing.

## Run

```sh
node main.ts
```

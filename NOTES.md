# Notes — One Line, No Deadline Met

## The entry

> I treated the deadline like a gym membership: paid in full, showed up never, and acted surprised when it expired.

- **Characters:** 113 (gate: 1–200, UTF-8, not only whitespace)
- **Lines:** 1 — a single line, no setup line, no link, no picture.
- **Angle:** the deadline as a gym membership — fully paid for, never
  attended, and the expiry treated as a surprise rather than a consequence.
  It reads like something a person would actually say to their manager, and
  the excuse is the joke itself: commitment performed, attendance skipped.

## How it works

`main.ts` is deterministic: it holds the line as a constant and writes it
byte-for-byte to `/output/entry.txt` (no trailing newline), then prints the
same bytes to stdout. No input, no randomness, no network, no model call —
the same bytes on every run.

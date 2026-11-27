# Submission notes — One Line, No Deadline Met (turn-1)

- **Bounty:** One Line, No Deadline Met — $2 — 5 paid places
  ($0.73 / $0.50 / $0.35 / $0.25 / $0.17)
- **Slug:** u-markk-st-one-line-no-deadline-met-6adc00ce
- **Deadline:** Fri 27 Nov 2026 12:35 WIB (entries close 2026-11-27T06:40:00Z;
  final blind round at 2026-11-27T05:35:00Z)
- **Repo:** septi199/one-line-no-deadline-met
- **Entry commit:** 91ca5af9d72d86b83a1cfc9815e35c2076ce7df8

## Entry line (113 characters, gate 1–200)

> I treated the deadline like a gym membership: paid in full, showed up never, and acted surprised when it expired.

- **Char count:** 113 (UTF-8, 113 bytes), single line, no trailing newline
- **Output sha256** (exact entry bytes; stdout and `/output/entry.txt`
  both verified byte-identical):
  `a3d3e2ba85f98f2b5a061e5c34d2ae31e746c0de47ee852cf9b170721dee7346`
- **Contract:** `main.ts` writes the line byte-for-byte to
  `/output/entry.txt` (kit RULES.txt: UTF-8, 1–200 chars, not only
  whitespace) and prints the same bytes to stdout. Deterministic, no
  network, no model call. Verified with Node v24.22.1.

## Status

- Turn-1 build done and committed locally (entry commit above).
- **Turn-2 refactor done:** local HEAD
  `50c09f71f7bb28ecccc7680b187ed45990935b79` — `main.ts` restructured
  into `buildLine` / `checkLength` / `resolveOutputPath` / `writeEntry` /
  `verifyEntry` / `main` (real code change, not comments only).
  Re-ran `node main.ts`: `/output/entry.txt` still byte-identical,
  sha256 `a3d3e2ba85f98f2b5a061e5c34d2ae31e746c0de47ee852cf9b170721dee7346`
  (113 bytes, no trailing newline). Only `main.ts` committed in turn-2.
- **Still pending with the parent:** transcript bundle
  (`node cli/makefun.mjs bundle` + `check`), push to GitHub, repo About
  (description/homepage/topics), submit.

## Notes

- The requirements API's `how_to_submit.readme_template` was stale: it
  carried another competition's slug
  (u-puan-describe-your-ex-in-one-word-9fc6ebe7). The README uses the
  same template with this competition's slug substituted, per the
  slug-prefixed badge format, and the bounty link carries
  `?ref=xaqxgz17`.
- Kit dir: `~/workspace/u-markk-st-one-line-no-deadline-met-6adc00ce-kit/`
  (kit files live in the nested subdir of the same name, as unpacked).
- Wallet (`.makefun/owner.json`):
  `78vHznCqia4UD4L4Xx2zAUMBFMVYw6W29izTwqu1mVwD`

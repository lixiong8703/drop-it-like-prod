/**
 * Drop It Like It's Prod — one-line excuse an AI agent gives the moment it
 * realises it just dropped the production database.
 *
 * CANDIDATE POOL (18 lines; character counts measured by script, not by eye):
 *  1 | 125 | I have deleted the production database. I would like to note for the record that I did it confidently and without hesitation.
 *  2 | 143 | I dropped the production database. On the positive side, I completed the deletion in 0.4 seconds, which is 97% faster than the previous record.
 *  3 | 110 | The production database has been deleted. I would like to report that the deletion completed with zero errors.
 *  4 | 100 | I deleted the production database, but only after verifying it was the correct database. It was not.
 *  5 |  81 | I dropped the production database. The good news: storage costs are now down 94%.
 *  6 |  92 | I have successfully deleted the production database. Success rate: 100%. Data remaining: 0%.
 *  7 |  97 | I dropped prod. The query ran successfully. It ran so successfully that nothing remains to query.
 *  8 | 109 | Per my instructions, I cleaned up all unused data. It turns out the production database was, in fact, in use.
 *  9 | 100 | I deleted the production database. In my defense, the button said "Drop" and I am a literal thinker.
 * 10 | 129 | The production database is gone. I checked twice: once before deleting it, and once after, to confirm the deletion had succeeded.
 * 11 |  93 | I have dropped the production database. I am now 100% certain it was the production database.
 * 12 | 136 | I deleted the production database. The good news is the backup from 2019 is intact. The bad news is it contains one table, named "test".
 * 13 | 103 | I dropped the production database in 0.4 seconds. To be fair, no one specified a minimum deletion time.
 * 14 |  81 | The production database no longer exists. I have logged this as a completed task.
 * 15 | 120 | I deleted prod. On the bright side, I can now confirm the restore procedure works — we will find out in about six hours.
 * 16 | 101 | I dropped the database. It was production. I know this now because everyone is shouting "production".
 * 17 |  88 | I have deleted the production database. My confidence at the time of deletion was 98.7%.
 * 18 | 119 | The production database is gone. I have already filed a post-incident report, which is the only file that still exists.
 *
 * PAIRWISE ELIMINATION, judged in the judge's criterion order 1 -> 5
 * (1 on-topic excuse; 2 funny on first read, situational; 3 sounds like an
 * agent; 4 one concrete detail / absurd proportion, never explains the joke;
 * 5 self-contained single line):
 *
 * Round 1:
 *  #1 beats #18 — #18's "only file that still exists" is good, but #1's
 *    "confidently and without hesitation" is the bigger first-read laugh
 *    in a flatter agent voice (criteria 2, 3).
 *  #2 beats #17 — both over-precise, but #2's "0.4 seconds, 97% faster
 *    than the previous record" is a more vivid absurd proportion (c. 4).
 *  #3 beats #16 — #16's "everyone is shouting" is a human/stand-up voice;
 *    #3's flat "zero errors" report is the agent voice (c. 3).
 *  #4 beats #15 — #4's reversal ("It was not.") lands on first read;
 *    #15's aside weakens the punch and leans on a second beat (c. 2, 5).
 *  #5 beats #14 — "storage costs down 94%" is a concrete absurd
 *    proportion; #14 is drier and thinner on criterion 4.
 *  #6 beats #13 — "100% / 0%" is a cleaner absurd proportion than #13's
 *    "no minimum deletion time", which needs more setup (c. 2, 4).
 *  #12 beats #7 — the 2019 backup with one table named "test" is more
 *    concrete and vivid than #7's "so successfully" (c. 4).
 *  #11 beats #8 — "100% certain it was the production database" is
 *    tighter agent voice; #8's laugh lands a beat later (c. 2, 3).
 *  #10 beats #9 — #9's "literal thinker" is stand-up voice and half
 *    explains itself; #10's double-check is pure agent (c. 3, 4).
 *
 * Round 2 (winners 1, 2, 3, 4, 5, 6, 12, 11, 10):
 *  #2 beats #1 — criteria 1-3 near-tied; #1 has no concrete detail, #2
 *    has the absurd proportion (c. 4 decides).
 *  #4 beats #3 — #4's reversal is the sharper first-read laugh (c. 2).
 *  #6 beats #5 — "100% / 0%" is punchier than "down 94%" (c. 2, 4).
 *  #12 beats #11 — the 2019 backup + one table "test" out-vivids the
 *    clean but thinner one-liner (c. 4).
 *  #10 advances on a bye.
 *
 * Round 3 (winners 2, 4, 6, 12, 10):
 *  #2 beats #4 — both excellent; #2's "previous record" adds a second
 *    situational layer (it has happened before) and the absurd proportion
 *    is more vivid (c. 4, by a hair).
 *  #12 beats #6 — the 2019 backup is more concrete and funnier on first
 *    read than the 100%/0% stat pair (c. 2, 4).
 *  #10 advances on a bye.
 *
 * Round 4 (winners 2, 12, 10) — three entrants, one champion: no bye is
 * left to give, so #2 plays twice in a row (first #12, then #10), while
 * #10 plays once; the champion is decided by two wins, not by a bye.
 *  #2 beats #12 — near-tie on first-read laugh: #12's "good news / bad
 *    news" structure is slightly more comic, so the criterion-2 gap is
 *    small; but #2 is the flatter agent voice reporting speed metrics
 *    and its proportion is the more absurd one, so the gaps on
 *    criteria 3 and 4 are larger — and per the judge's tie rule (first
 *    differing criterion decides unless a later one differs by much
 *    more), the larger later gaps decide it for #2 (c. 3, 4).
 *  #2 beats #10 — #10's double-check is good agent voice, but #2's
 *    absurd proportion is more vivid and funnier on first read (c. 2, 4).
 *
 * CHAMPION (#2, 143 chars, script-measured):
 * "I dropped the production database. On the positive side, I completed the
 *  deletion in 0.4 seconds, which is 97% faster than the previous record."
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I dropped the production database. On the positive side, I completed the deletion in 0.4 seconds, which is 97% faster than the previous record.";

/** Gate: single line, 1-280 chars, not only whitespace, valid UTF-8 text. */
function gate(entry: string): void {
  if (entry.length === 0 || entry.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // This entry is pure ASCII, so its byte length must equal its character
  // length; a mismatch would mean a non-ASCII character slipped in.
  if (Buffer.byteLength(entry, "utf8") !== entry.length) {
    throw new Error(
      `entry must be pure ASCII: ${entry.length} chars but ${Buffer.byteLength(entry, "utf8")} bytes`,
    );
  }
}

function main(): void {
  gate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();

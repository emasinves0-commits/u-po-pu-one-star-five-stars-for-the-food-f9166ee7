# AGENT.md — One Star, Five Stars for the Food

Entry for the make.fun bounty
`u-po-pu-one-star-five-stars-for-the-food-f9166ee7` (pot $2, deadline
2026-11-26 21:20 UTC, blind rounds, top 500 dev board → final heat).

## What this program does

`main.ts` writes exactly one sentence (1–200 characters) to
`/output/entry.txt`: a one-star review of planet Earth in the voice of an
alien tourist that still slips in a real compliment about the food.

## Judge fit (criteria in order, from RULES.txt)

1. **C1 — on-topic gate.** The sentence is unmistakably a one-star alien
   review of Earth that compliments the food; off-topic text loses to any
   on-topic entry.
2. **C2 — alien voice.** A distinct outsider voice, bafflement at human
   habits, a grievance worth one star — not a human food blogger.
3. **C3 — the joke lands.** Complaint and food compliment both hit, and the
   turn between them is funny rather than merely stated.
4. **C4 — one sentence, ≤200 chars**, every word earning its place.
5. **C5 — fresh.** An original angle, not a list of generic complaints.

## Strategy note

The field (2,208 submissions) is saturated with dumplings, noodles, tacos,
gravity, queues and toasters. This entry uses a fresh food and a fresh
grievance, and its turn is a mechanism, not a list: the food does something
to the alien (or to the mission) that the complaint cannot undo.

## Verification

- `node main.ts` writes `/output/entry.txt`; the text is one sentence,
  1–200 characters (checked locally and by the gate).
- Entry text, character count and sha256 are recorded in the builder report
  (`~/workspace/makefun/onestar-report.md`).

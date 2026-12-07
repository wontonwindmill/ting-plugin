---
description: Plan a Ting world before writing it - from a premise and a word list - its words day by day, its arc, each day's guest and project with a problem worth solving, its cast, places and papers, and what Ting can't do yet; then have it read. Writes plan.md, no scenes. Use for "plan my world", "plan a world about a night market with these words", or before /ting:write on anything new.
argument-hint: [premise, words, how long]
---

# Plan a Ting world

A plan is cheap to change and written scenes aren't, so the problems this catches (nothing at stake, the same
beat twice, a word taught and never used, a mechanic Ting doesn't have) are caught here. **Write no scenes and
don't touch `pack.json`.** The output is `plan.md` in the world's folder, agreed with the person.

Work in the world's folder (it has `pack.json`, `kit/` and `.ting/`). If there's no world yet, the person makes one in
Ting Studio (its start page), then `/ting:open` opens it here.

**A world of its own** (`"kind": "world"` in `pack.json`, its setting's kit in `kit/setting/`): read
`kit/writing-worlds.md` first. There's no story before it: the player knows nothing past their level on Day 0, so the word plan
starts from scratch (a greeting only where the story needs one and the player doesn't know it yet), and every person, place and thread is yours. The plan also says: the town's name and why the
player has come (the notice, the letter, the host), the long goal, which buildings the story uses and what they're
called, and Day 0 (short: arrive, meet the host, learn why you're here, and about 3 words the arrival needs).

**How it opens** (`kit/writing-worlds.md`, "How it starts"): choose a kind of opening and say which in the plan:
in the middle of a problem (the cart shutting in the rain), a first day at work (straight to the window, a man in
the queue), a phone call the player listens in on, or with no train in it at all (open where the work is). Not
"There you are! 你好!" as the first line, and not an older host who needs a helper because the young left for the
city: give the host a reason of their own. **Day 0 holds a conversation on a bar** with something riding on it (a
first customer, a price, a guest to calm): a plan without one isn't done. **A short world** (four days or fewer, a
trial) keeps its opening to a line or two and starts Day 0 on the problem.

## 1. What it's for

From the person: the premise, the words they want taught (or the topic, and you propose words), and roughly
how long (days). If something the plan can't do without is missing, ask in one message; otherwise decide and
say what you assumed at the top of the plan.

## 2. Know what's there

Read before planning (the plan is only as good as this):
- **The setting:** `kit/setting/README.md` (its buildings, named spots and rooms, and what each can be),
  `kit/setting/setting.json` (the sets: where a conversation can happen and what can be handed over),
  `kit/setting/glyphs.md` (the pictures things can have).
- **The words:** `kit/setting/level-list.json` (what counts as a first-level word); every word the world uses is its
  own, in its `words`.
- **How a world reads:** the example worlds (`kit/examples/`): their days, their people, how words come in.
- **What Ting can do:** `kit/writing-packs.md` (shapes and steps, and what each is good for) and
  `kit/quests.schema.json` (every step kind and field).
- **What works:** `kit/taste.md`, all of it.

## 3. The word plan

For each day: its 3–5 new words, and for each word:
- **not already taught** by the world before the pack's day (word-pacing says), and not taught twice;
- **the player uses it the day it's taught** (says it, picks it, builds it, reads it), not just hears it;
- **back within two days**, in a different beat;
- whether it needs **a measure word or a pattern** taught with it.

Then the totals, and flag a day over budget.

## 4. The arc

The pack in one sentence: what's at stake, and what's different at the end. Then each day:
- **The guest** (if the world has an inn's desk) and **the project**, each with **a problem worth solving**, a
  choice or a consequence, and what the player must understand in the language to do well. The key is in
  the language, never only in the English.
- **The pieces** each beat uses, and why that one (a listen-in for something overheard, a read for something
  written, a conversation on a bar for winning someone over). Say each day's **main beat**, what it turns on (a
  workstation, a free talk, a listen with a note, a read, a sentence to build, a ride, a conversation on a bar), and
  never the same main beat three days running; across the world, use facts, a hand-over, a read and a listen with a
  note somewhere. Where days are written already, `/ting:check` lists each one's pieces and main beat ("Pieces, day
  by day", and `pieces` in `.ting/check.json`): plan the new days against them. In a world for HSK 2 (JLPT N4) and up, an
  ability (a sentence with a gap, `kit/writing-packs.md`) can be the beat where the player says something whole.
- **The people** (new or from the world, each with a want), **places**, **papers**, and a short **morning**
  (a small job, never a tap-through: a decision, something to catch, a job by hand; named for that job). Each
  **guest** has a problem no other guest that week has (a misheard booking, two wanting one room, a complaint, one
  who speaks only the language): never the last guest with a new name.
- **Keepsakes:** a notch that promises something ("A photo from the lake") puts a real thing in the bag (`earned`,
  `kit/writing-packs.md`). Plan what each one is and who gives it.
- **Setups and payoffs:** what each day plants and pays off. Leave the world's own threads as they are:
  the pack adds, it never changes what happens in the world.
- **The facts sheet:** a short **Facts** list the writing and the readers check every line against: prices
  (what each thing costs, and in what words: 块 aloud), rooms (who sleeps where, what's in them), times (what's
  open when, which train), who knows what and from when, what's handed over to the player and when (and on which
  grade, if only a good one earns it), who's on which map (a taxi trip's place, and who's there), and promises made.
  The arc reader holds the days to it, and so does the story pass the service runs once a build is done.
- **House rules:** no feuds in town; nobody quizzes the player (a question is real only when the asker doesn't know the answer; a game is fine when it's plainly one); each
  person keeps their own job.

## 5. What Ting can't do yet

For a beat that needs something the pieces don't have: the closest version made from what's there (the plan
uses that), and the wish, one line. Never plan around a mechanic that isn't there.

## 6. Write it, and have it read

1. Write `plan.md`: the assumptions; the one-sentence arc; the word plan (a table, then the totals); each
   day; the facts sheet; the cast, places and papers; the wishes.
2. Check it against the plan's own musts: Day 0 has a conversation on a bar; every day after Day 0 has a morning;
   no main beat three days running; the opening isn't "There you are!" or the young-left-for-the-city host; every
   notch that promises a thing has one.
3. Have it read: send the **ting:day-reader** agent the plan with the days before it from the kit, telling it
   this is a plan, not a script, so it judges the design (a problem, a choice, variety, the key in the
   language, the opening), not the lines.
4. Fold in what's clearly right. Put the judgement calls to the person as short choices.
5. Show them the plan in brief (the arc, the days, the words) and ask them to agree or change it. Once they
   agree, `/ting:write` builds from it.

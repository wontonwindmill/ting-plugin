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
starts from scratch (a greeting only where the story needs one and the player doesn't know it yet), and every person, place and thread is yours. The plan also says: the town's name, **the first
screen** (`premise`: who the player is, what's going on, what's up to them, in two to four sentences, as they'll read them
before Start), the long goal, which buildings the story uses and what they're
called, and Day 0 (short: arrive, meet the host, learn why you're here, and about 3 words the arrival needs).

**How it opens** (`kit/writing-worlds.md`, "How it starts"): choose a kind of opening and say which in the plan:
in the middle of a problem (the cart shutting in the rain), a first day at work (straight to the window, a man in
the queue), a phone ringing on the counter, or at the counter, where the work is. Not
"There you are! 你好!" as the first line, and not an older host who needs a helper because the young left for the
city: give the host a reason of their own. **Day 0 holds a scene acted out** with
two stars to lose, where a mistake shows later (`kit/writing-acted.md`): a plan without one isn't done. **A short world** (four days or fewer, a
trial) starts Day 0 on the problem.

## 1. What it's for

From the person: the premise, the words they want taught (or the topic, and you propose words), and roughly
how long (days). If something the plan can't do without is missing, ask in one message; otherwise decide and
say what you assumed at the top of the plan.

## 2. Know what's there

Read before planning (the plan is only as good as this):
- **The setting:** `kit/setting/README.md` (its buildings, named spots and rooms, and what each can be),
  `kit/setting/setting.json` (its rooms),
  `kit/setting/glyphs.md` (the pictures things can have).
- **The words:** `kit/setting/level-list.json` (what counts as a first-level word); every word the world uses is its
  own, in its `words`.
- **How a world reads:** `kit/acted-example.json`, and the longer `kit/examples/grandma.json`: their days, their people, how words come in,
  how a mistake on one day is there the next.
- **What Ting can do:** `kit/writing-packs.md` (quests, shapes, walks, free talks), `kit/travel.md` if the story goes somewhere, and
  `kit/quests.schema.json` (every step kind and field).
- **What an acted scene can do:** `kit/writing-acted.md`, and `kit/setting/acting.md` for the places and props there are.
- **What works:** `kit/taste.md`, all of it.

## 3. The word plan

For each day: its 3–5 new words, and for each word:
- **not already taught** by the world before the pack's day (word-pacing says), and not taught twice;
- **the player uses it the day it's taught** (gives it, chooses it, counts it out, says it), not just hears it;
- **back within two days**, in a different beat;
- whether it needs **a measure word or a pattern** taught with it.

Then the totals, and flag a day over budget.

## 4. The arc

The pack in one sentence: what's at stake, and what's different at the end.

**The premise, in four answers,** each one plain sentence, at the top of the plan: who the player is here; what they've been
asked to do; why it has to be them (ask "Why don't they just…?" until there's a reason you can see); what's lost if it goes
wrong. Then say which lines of the first scene show each (`kit/writing-worlds.md`, "How it starts"). A person who gave only a
topic ("a night clinic") hasn't given you a premise: propose one that would really happen, and say so. Ask "Why don't they
just…?" of each scene after it too.

Then each day:
- **The guest** (if the world has an inn's desk) and **the project**, each with **a problem worth solving**, a
  choice or a consequence, and what the player must understand in the language to do well. The key is in
  the language, never only in the English.
- **The acted scenes** (every scene): for each, what the player does, the two words it turns on, what goes wrong if they
  mishear each, where that shows, and how it's put right. "Pass the cook the 盐, not the 糖. 糖: at the station, Grandma
  Pei's bun tastes like cake. The player gives her theirs."
- **What's different about each.** Say what the player mostly does in it: carrying to the right place, counting out,
  choosing which, passing on what somebody said, saying what something's like, putting things in order, winning somebody
  round. Never the same twice running, nor the same main one three days running. Where days are written already,
  `/ting:check` lists each one's ("Pieces, day by day"): plan the new days against them.
- **Topics that are all talk** (a doctor, directions, an interview, how you met): say what the listener pictures, and what
  they go and do about what they heard (`kit/writing-acted.md`, "When it's all talk").
- **Somebody to win round,** once in a while: what happens at the bottom of the bar, how the player wins them back, and
  what's better at the top.
- **What the next day remembers.** Every morning has one thing in it that's there because of the day before.
- **The people** (new or from the world, each with a want), **places**, **papers**, and a short **morning**
  (a small job acted out, never a tap-through; named for that job). Each
  **guest** has a problem no other guest that week has (a misheard booking, two wanting one room, a complaint, one
  who speaks only the language): never the last guest with a new name.
- **Keepsakes:** three stars in a big scene can put a real thing in the bag (`earned`, `kit/writing-packs.md`). Plan what each one is and who gives it.
- **Setups and payoffs:** what each day plants and pays off. Leave the world's own threads as they are:
  the pack adds, it never changes what happens in the world.
- **The facts sheet:** a short **Facts** list the writing and the readers check every line against: prices
  (what each thing costs, and in what words: 块 aloud), rooms (who sleeps where, what's in them), times (what's
  open when, which train), who knows what and from when, what's handed over to the player and when (and on which
  grade, if only a good one earns it), who's on which map (a taxi trip's place, and who's there), and promises made.
  The arc reader holds the days to it, and so does the story pass the service runs once a build is done.
- **Secrets:** for each thing somebody hides, or mustn't know, three lines in the Facts: what would give it away, why they
  don't just take it back or say so, and who already knows (everybody, if there's been a notice, a phone call or a crowd).
  If you can't write them, it isn't a secret yet (`kit/taste.md`, "A secret has to hold").
- **House rules:** no feuds in town; nobody quizzes the player (a question is real only when the asker doesn't know the answer; a game is fine when it's plainly one); each
  person keeps their own job.

## 5. What Ting can't do yet

For a beat that needs something the pieces don't have: the closest version made from what's there (the plan
uses that), and the wish, one line. Never plan around a mechanic that isn't there.

## 6. Write it, and have it read

1. Write `plan.md`: the assumptions; the one-sentence arc; the word plan (a table, then the totals); each
   day; the facts sheet; the cast, places and papers; the wishes.
2. Check it against the plan's own musts: the four answers are there, and the first scene shows them; every day, Day 0 too, has an acted scene with two stars to lose, and each
   mistake says where it shows; every day after Day 0 has a morning that remembers the day before; no main doing three days
   running; the opening isn't "There you are!" or the young-left-for-the-city host.
3. Have it read: send the **ting:day-reader** agent the plan with the days before it from the kit, telling it
   this is a plan, not a script, so it judges the design (a premise that makes sense, a problem, a choice, variety, the key in the
   language, the opening), not the lines.
4. Fold in what's clearly right. Put the judgement calls to the person as short choices.
5. Show them the plan in brief (the arc, the days, the words) and ask them to agree or change it. Once they
   agree, `/ting:write` builds from it.

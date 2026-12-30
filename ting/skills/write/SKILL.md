---
description: Write a Ting world's scenes into pack.json from its agreed plan - quests in shapes and pieces, new words, people and things - then check it, have it read, and loop until it's clean, then save it. Use for "write day 1 of my world", "write the next day", "write my world from the plan".
argument-hint: [which day]
---

# Write a Ting world

From the agreed `plan.md` to scenes that play. **Write only what the plan says**: a change of design goes back
to the plan, and to the person. (With no plan, for something small, write from what the person asked, and say
what you decided.) Work in the world's folder (`pack.json`, `plan.md`, `kit/`, `.ting/`); the
client is `node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs"`.

A world of its own (`"kind": "world"`) is written in Ting's authoring format, with what a world has besides its
quests: its `setup` (name, opening with its `premise`, goal), its `town` (signs on the buildings it uses, named
spots) and `places` lines. Its first quest is on Day 0.

## 1. Read before writing

- **The plan's day**, and the days either side of it.
- **What comes before:** what the world has so far (`check` writes it to `.ting/script.md`).
- **How a scene is made:** `kit/writing-acted.md`, with `kit/acted-example.json` beside it, and `kit/setting/acting.md`
  (places, where people stand, props). Every scene is acted out; read these first, and copy the example's idiom, not the
  plan's prose. `kit/examples/grandma.json` is a longer world made the same way.
- **How the rest is written:** `kit/writing-worlds.md`, `kit/writing-packs.md` (quests, shapes, walks, free talks), `kit/setting/voices.md` (the only voices there are),
  `kit/quests.schema.json` (every field), `kit/taste.md` (what the readers hold it to). Read **`kit/taste.md` §1 and §12**
  closely: their lines are the standard. Write like them.
- **The plan's facts sheet** (`plan.md`, Facts): every price, room, time and who-knows-what you write must match
  it. A new fact the story needs goes on the sheet as you write it.
- **The setting:** `kit/setting/README.md` and `kit/setting/setting.json` (its buildings, spots, rooms and sets).

## 2. What a world holds

All in `pack.json`:
- `quests`: every id starts with the world's id and `_` (`schooltrip_arrive`). Give each its `day`. Keep
  `"more": true` on a story quest that shouldn't end its day. Its `title` says plainly what happens in it, with who
  and what ("Making Dumplings", "Xiao Li Explains Battery Swaps"), never a time, a number or an allusion you only get
  after playing it ("Half Past Seven", "Thirty Seconds"): the player sees it before they play.
- `words`: every word it uses, its own (there's no glossary to borrow from), as the setting's language writes them
  (Chinese: `s`, `pinyin`, `meaning`, `kind`, `hsk`; Japanese: `s`, `reading`, `romaji`, `meaning`, `kind`, `jlpt`).
  A taught word is `"kind": "word"` with its level: on `kit/setting/level-list.json` it's level 1 (HSK) or 5
  (JLPT); otherwise its level on the same exam's later lists. A person's name is a word too, `"kind": "name"`.
  A taught word goes in whole, as it's said: `火车` ("train"), not `火` and `车`. The other words your lines use
  needn't be listed (Chinese, and Japanese words its players know): as it's saved, every line is read into words with
  their meanings, for the player to tap.
- `npcs`: its people, shaped like the example world's (copy one similar and change it): `look`, `at` (where they
  stand), `voice` (one of the voices the examples use, of a similar age and sex).
- `items`: things to hand over; `props`: its own things to pick up, if any.

Choose shapes from `kit/writing-packs.md`: a visitor at the desk is a `guest`, even one who isn't staying (a key,
a card or a payment are pieces to add when the visit needs them, not requirements).

**Every scene is acted out** (`acted`): the player does things, what they did happens, a mistake shows later and is put
right, and there are stars at the end. Beside it, only a `walk` (going somewhere), a `chat` (an open talk) or a `scene` (a
picture of the world). Never ask the person which kind they want, and never write the older kinds (`say`, `reply`,
`encounter`, `station` and the rest): the check turns them away in anything new. A world from before keeps the ones it has
(its kit has `older-scenes.md`, which says how to read them); a scene you do again is made this way.

What goes in each scene is yours to choose, from what happens in it. Somebody to win round has a `bar`. All talk and
nothing to carry: show what the listener's picturing, and have them act on what they heard. The person will say "she's too
easily won" or "I want to pour the tea myself", and you make it so.

For a beat the pieces can't play, use the plan's closest version and say so; never invent fields (the check
refuses them). The schema is long: the example worlds show each step kind's fields faster.

## 3. Write it

Every line in the house voice: clear full sentences, natural English, the language only as taught, one topic
per run of lines. **Short lines, the player's turn every few:** a line is one bubble with one thought (about 15
English words or 20 characters of Chinese; 25 or 30 at most), and three lines at most go by before the player does
something. Split a long beat into two lines, cut what no later scene needs, or put the player's turn where someone
would stop (a real question, something to look at or go to); never a pick with nothing riding on it. Write the
English this short from the start: the Chinese is written from it, line for line, and keeps its length. **At the world's `level`:** a beginner's world (0) is English with the taught words in it. A
Chinese (or Japanese) world for learners past beginners (`"level"` 1 or more) is written in two goes:
1. **You write every line in English**, as the scene should go: natural, clear, in each person's voice, with the
   taught words in Chinese where they're used and names as the glossary writes them. Things to choose between too, in English, as they tie to the lines.
2. **`level` writes them in Chinese at the level** (on the service: what each line does is read first, then the
   Chinese written from that, checked, and read by a native speaker). It saves a version and pulls it. Lines it has
   written already, and lines the person keeps exactly, are left alone; so a line you change by hand afterwards
   stays, if it passes.
How much is Chinese follows the level (`kit/writing-worlds.md` has lines at each): at HSK 1, English with whole short
Chinese pieces (好的。谢谢！); at HSK 2, short lines in Chinese; from HSK 3, what people say is in Chinese, English only
for a word above the level that isn't taught. A line may reach one word from the level above (tapped for its meaning).
The quest bar, the sky's lines and Ting's help stay in English. **A Japanese world** (森野) past beginners is written
the same two ways round, with `level` writing the Japanese (`kit/writing-worlds.md`, "In a Japanese world", has lines
at each level). List only the words you teach, the names and the places: as it's saved, each line is read into words,
bent forms too (入って is 入る), and the ones the players know are glossed for you, with the particles.

**The rules that bite** (each one costs a round):
- **Every promise plays.** When someone says the player will do something (ride or walk with them, follow them,
  go somewhere, be given or pay for something, meet someone), a step does it where it's said: a walk (`who` to
  follow them; with a `ride` and `to`, riding behind them; `by` for a taxi), a hand-over, a scene. Something
  given to keep is an item `from` that quest (a reward: `earned` by its grade, as Mei's old lock is
  `["q_buy.great"]`). Never only in words ("Here: take my old lock" with no lock handed over), never on screen
  alone, and the next scene never starts as if it happened when it didn't. If the game can't play it, someone else does it while you watch, or the line
  doesn't promise it.
- **Three answers at most.** Two or three things to say, never four or five (they run off a phone's screen).
- **Each step follows.** A scene assumes only what has happened; an answer is something the player could know; a
  step comes in the order it would (choose, then pay); the ending keeps what the story set up (the bike it was all
  for isn't handed back on Day 3 of a week).
- **Correct language only.** In 云来 (Chinese): 不 only right before a verb or adjective (不要, 不好), never
  "不 the X" or a lone 不, and 没有 for haven't got. A Chinese number never straight before a Chinese noun:
  "three 孩子", "两个包子", "两杯茶", never "三 孩子". 两 for counted things, 二 only counting aloud. Time words
  before the verb ("今天 开", never "开 今天"). In 森野 (Japanese), the same care: a particle joins Japanese to
  Japanese (お茶をください), never alone among English words ("I を eat"); a number takes its counter (三つ, 二人) or
  is said in English ("three りんご"), never 三りんご; no Japanese right before a colon or with 's ("森野's"): the
  voices skip it.
- **Measure words, 块 and polite forms.** Prices said aloud are in 块 (元 is for signs). 少 and 多 never stand
  alone ("A thousand is 少" is 太少, or English). In Japanese, you work at the desk: おはようございます and 5000円です
  to a guest, plain forms only to friends.
- **A wrong answer is still correct language, and something a sensible person would say.** Every option looks
  alike, so the right one isn't the only one with extra English. The key is in the language, never the English,
  the numbers or kindness: cover the language, and you shouldn't be able to tell which is right.
  Covered isn't unseen: a player who can't read 傘 can still match its shape. When the line just said has a word
  ("And I've no 傘."), put it in a wrong option too ("A 傘? Sato-san sells them." / "A 傘? It'll stop soon."), or ask
  so the answer doesn't repeat it ("Is there a 部屋? ひとり." → "A 部屋 for one?" / "A 部屋 for two?"). Hellos and
  thanks said back, and a message passed on, are fine. `check` notes the rest ("won by matching shapes").
- **What's on screen points; it never says the answer.** "Which tin will you pass him?", never "Pass him the 盐." Asked
  again, somebody says it more simply, or shows it.
- **Explain a word only when it's for something** (what you're about to do, or how things are done here), once.
  Most words are taught in use: the moment makes the meaning. Nobody teaches like a lesson ("In 青山 we say 哪儿 for
  'where'"): Ting's cue says what to do, and the person just talks ("Everyone asks me where it is. Go on, ask.").
- **Nobody quizzes the player.** A question is real only when the asker doesn't know the answer; bad eyes or bad
  ears never make a test a question. Each person keeps their own job; no feuds in town; no clipped lines ("Bed.
  Now."), no odd idioms.
- **Name the thing, say it once.** Write the name or the noun, never "the one that…", "that thing" or an "it"
  from lines back ("I found this map in my grandpa's old book.", not "I found this in…"); a goal says its job once
  ("Find out the price, and pay Old Ma. He's found you a bike."); a nudge or task says to whom and with what ("Tell
  Boss Wang if you want a bag.", not "Answer him."). Read each line aloud as that person: if you'd read it twice,
  or nobody talks like that (要多快的速度 for 速度要多快), say it the plain way. No "Off you go" on every exit.
- **Who and where.** The giver is who you go up to (the "!" is over them) to start a scene or pick it back up, so
  they say its first line, or stand with whoever does: the noodle house's scene is the cook's, not the host's back
  at the inn. Everyone in a scene is on the map it happens on: after a taxi trip, the scene's giver and speakers have
  that map's `map`, and stand by one of its named spots (`kit/setting/README.md` lists each map's), never at 0, 0.
- **Nothing before the story gives it.** A thing is handed over or shown before anyone asks if you've got it ("Have
  you got my map?" needs the map handed over, and only `when` the grade that earns it was got). A time, price or
  plan is settled once; a line played however a talk went never says how it went ("…and we 回来 at 4点" after a
  talk you could settle at 3). A reply answers what was just said; a new subject comes with its reason.
- **Each guest gets a beat of their own,** each fact wins one encounter, each scene opens on what's happening, and
  a word comes back where it's needed, never crammed into a scene to count.
- **It makes sense to be doing it.** The first scene shows who the player is, what they've been asked to do, why it's them and
  what's at stake, in its first few lines. For every job, "Why don't they just do it themselves?" has an answer on the stage.
  Every hold is what you'd do next anyway. A bubble shows the very thing (a needle for 针), and reads with the words covered.
- **A mistake happens.** Nobody says so at the time. Later somebody bites, slumps, opens the wrong door, or pictures the
  wrong thing; the note says what the player did ("You gave Uncle Hu the 糖."); and holding a line mends it. Each star can
  be lost, and the day after remembers something of it (`mark`). Two scenes running never turn on the same kind of doing.
- **Flags:** gate on a grade (`.great`, `.good`), or on something a scene `mark`s, never on what a skipped step `sets`.
  Everything marked must be read somewhere.
- **A bar decides something at both ends,** or there's no bar. A free talk moves none.
- **Recording:** English straight before or after the language garbles when it's voiced ("Thirty! 好的").
  Put words between them, or reword.

## 4. Make it play

Loop until clean:
0. **Level it** (a Chinese or Japanese world past beginners): `level`, once the day's scenes are written in English and saved
   (it pushes what's here first). It says what it wrote, and lists any line it couldn't get to pass: fix those by
   hand, in Chinese at the level. Run it again after you add scenes or rewrite lines in English; the rest stays.
1. **Promises:** go through the day's script (`.ting/script.md`) for everything someone says the player will do,
   be given or go to, and find the step that plays it (the script says where each walk goes, whom it follows and
   how). Write the missing step, or change the line.
2. **Check:** `check`. No ✗ problems. Read every note (explanations, 元 said aloud, crammed words, twin scenes,
   pet phrases, words that could come back more, choices won by matching shapes, one swap deciding most choices,
   three new words in one line, an idle line using a word before it's taught, an empty reply): fix what's real. Fix every long line and long stretch it lists. Coming back is an ideal: bring a word back
   where a later scene needs it, never by saying it more. "Before it goes out" lists what must be done before
   it's sent for review (fine while writing).
3. **Guessing:** every scene with stars well under 40% for a player picking at random (the check stops it there; aim for
   20%). A third thing to choose from, or a count, before anything else. Never by making the right answer harder to read,
   and never with absurd wrong ones.
4. **The readers,** in one message, on `.ting/script.md` with the day before for context, each told what the
   plan meant the day to do: the **ting:line-reader**, **ting:day-reader** and **ting:guess-reader** agents. With them the
   **ting:newcomer-reader**, told nothing at all but where the script is: it says what's going on as somebody who's just
   arrived. If it can't say who they are, what they're doing, why them and what's at stake, or finds something nobody would
   do, that's the first thing to put right. **Then send it the script again:** what you changed is as new as anything else, and
   a fix often opens another hole. Stop when it has no `must` left (three reads at most; tell the person what's left).
   Once a whole day or more is written, the **ting:arc-reader** too, with the plan's facts sheet. Fold in what's
   right; put the judgement calls to the person.

## 5. Save it

Save it (`/ting:save`), and tell the person: the day in three sentences, the choices to make, and that
`/ting:link` plays it on their phone, and `/ting:publish` sends it for review once they're happy (it's published,
and its lines recorded, once it's approved).

---
description: Work for Ting Studio - wait for what the person asks of their world in the Studio's storyboard (build it, propose one, do a panel again, or a few words), do it here, saving versions and saying how it's going so the Studio shows it as it happens, then wait for the next. Use for "/ting:studio", "connect to the Studio", "build my storyboard", "do what I ask in the Studio".
argument-hint: (none)
---

# Work for Ting Studio

The person lays their world out in Ting Studio, as a storyboard (a comic of the game's moments, with notes), and
presses "Send to Claude Code". You do the work here, on their own Claude, and the Studio shows it as it happens:
your progress lines under a bar, and each version you save filling in the board. The client is
`node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs"`.

## 0. Connect, once

Claude Code works for the Studio as the person's Ting account. If it isn't connected yet (`studio` says so):

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" login
```

Tell the person the link and the code it gives: they open it, signed in to the Studio, and allow it. Then run
`login --wait`, which waits for them (and says when it's connected). It's kept on this computer: next time
there's nothing to do. If `studio` says the connection isn't good any more (it was disconnected in the Studio, or ran
out), connect again the same way. `studio` says whose worlds it waits for: if that isn't who's signed in to the Studio
(they've another Ting account, or say nothing arrives), run `login --again` for a new link and code, and have them
allow it signed in as the right account. Worlds belong to accounts: there's no other way in.

**When it's stuck.** If `studio` waits and nothing arrives, or stops with an error, it checks what's in the way by
itself (the doctor) and says the one thing to fix: tell the person that, in plain words, and fix what you can here
(connect again with `login`, say to update the plugin). Run `doctor` (same script) yourself whenever something seems
off; the Studio's setup guide shows what it found too.

## 1. Wait for a request

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" studio
```

Run it here (not inside a world's folder): it waits for what's asked of any of their worlds, up to 9 minutes. If
nothing's asked, run it again (tell the person once that you're waiting for the Studio, and that they can stop you
any time). When something's asked, it opens that world into a folder of its own here (`./<world id>`, with its
kit, at its latest version) and says what to do. Work in that folder: `push <folder>` to save; `progress` and
`done` work from here.

## 2. Do it

Keep the person in the loop the Studio's way: they're watching the board while you work.
- **A progress line at every step, at least every couple of minutes:** `progress <0-100> <what you're doing>`, short
  and in plain words ("Writing Day 1: the rival cart", "Checking Day 1", "The readers are reading Day 2"). The bar
  only moves when you say so.
- **One day at a time, saved as it's done:** write a day, check it, `push` it, and say so; then the next. Never
  write every day before saving: the board fills in as each day lands, and that's what they're watching for.
- **Nothing that stops to ask:** run the client on its own, with the world's folder as its argument
  (`push ./<world id>`, `check ./<world id>`), never chained with `cd`, `ls` or `cat`; read and search files with
  Read, Glob and Grep, and change `pack.json` with Edit and Write (never a script of your own). The person may not be
  at the keyboard to allow a command.

**What the board says** (`storyboard` in `pack.json`, described in `kit/writing-worlds.md`): `brief`, what the
world is about; `words`, the words wanted; `target`, how many words to teach (`words`) over how many days (`days`),
with the world's `level` (in `pack.json`: who it's for); `days`, each with its number (`day`), what it's `about`
and its `panels` in order. **A panel is one scene**: a `note` on what happens in it; where it happens (`place`:
`town`, or one of the world's sets); who starts it (`who`, a person's id) and who else is in it (`with`); the steps
it's to have, in order (`steps`, each a step `kind` and a `note`); and, once written, the `scene` (quest id) it
became. What's set is kept to: the scene happens there, is started by that person, and has those steps in that order
(you write the steps between them it needs); what's unset is yours to choose. **Whatever kind a panel's step was planned as,
write it acted out** (`/ting:write`): a board from before may say `reply`, `encounter` or `station`, or have only a
`mechanic`; its note says what happens, and that's what you keep to. Change the step's `kind` to `acted` as you write it. A blank day or panel follows the one above it, and
the brief rules them all.

**What the person keeps.** Anything on the board can carry a setting, `keep`: on the world, a day, a panel, or one
line of a panel's scene (the panel's `lines`, by `<step id>/<field>/…`, and `title` for the scene's title: one the
person changed on the board is set `exact`). The most specific one wins; unset, a thing
follows what's around it (a line its panel, a panel its day, a day the world).
- `exact`: leave it word for word (older boards say `locked`, and `lockedLines`, for this).
- `idea`: reword it, keeping what it says and does. Often it's the person's own draft, rough or even pseudo-code
  (`[Wang refuses, but softer: mentions his daughter]`): it's the brief for that spot; write it properly, in the
  day's voice, and keep its point.
- `open`, or nothing set: yours to change, when the request is about it.

What the person wrote is theirs, whatever the settings: the world's `brief`, a day's `about` without `aiAbout`, and
the `note` of a panel marked `mine`: never change them. Never change a setting, or the person's `comments`
(notes to you on the world, a day, a panel or one of its lines: never in the game); do what they ask where you're
changing things, then mark each one you've answered `"done": true` (all you may change of one). A panel whose
`note` differs from its `builtFrom` is out of date: the person changed the plan after its scene was written, and
its scene should catch up when the request is about it. A push that changes anything kept, or anything the request
isn't about, is refused, saying what: put it back as it was, and push again.

**Brief first, when the request says so.** Before changing anything already written (a `revise`, a `panel`
again, an `ask`), tell the person what you'll change, and wait for their OK. Read what's there, decide, then write
`.ting/brief.json` in the world's folder:

```json
{ "summary": "Day 2, livelier: two scenes change.",
  "items": [
    { "text": "Master Wang's scene: he teaches 天 while counting the days, instead of explaining it (4 lines change)", "scenes": ["<quest id>"], "panel": "<panel id>" },
    { "text": "Your line 'Forty-five days? Impossible.' no longer fits once he offers ten days: change it to 'Ten days, then. For Lin.'?", "scenes": ["<quest id>"] },
    { "text": "A new short scene at the counter, so Lin says sorry and stops herself", "scenes": [], "adds": true }
  ] }
```

One item for each change they might want or not, in plain words: what changes, roughly how much, and what stays.
Anything of theirs that no longer fits (a kept line, their note) is an item of its own, with what you'd suggest:
never change it otherwise. `scenes` lists every scene the item changes (`adds` when it makes new ones). Then:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" brief ./<world id>
```

It sends the brief to the board and waits for their answer (up to 15 minutes; if they haven't answered, run it
again: it's already sent). It says what they approved, and any note: do exactly that, and nothing else (the
service refuses a change to any other scene). If they approve nothing, the request is over: wait again (`studio`).

**What's built stays built.** A panel with a `scene` is done: leave it, and its scene, as they are, unless the
request is about it (a `panel` request for it, or a `revise` of its day). A request with a `day` is about that day
alone: nothing on any other day changes. Writing (`build`) only adds scenes; filling in the board (`propose`) and
reading (`read`) change none.

- **build:** write the scenes for the panels with no `scene` yet (with a `day`: only that day's), as `/ting:write`
  does (read its skill for the rules and the readers; wait for each reader, never leave one running), one day at a
  time in the board's order. Each panel becomes one scene, and one scene only (never two panels in one scene, never
  one panel split into several): set its `scene` to the quest id it became, so the Studio can open it. A scene the
  day needs that no panel asks for (a morning, a walk between two places): add a panel for it where it comes, with
  its `note`, `place`, `who` and `steps` filled in, so the board shows every scene. Words: the board's `words`, or choose them from the brief and the world's
  `level`; a new day carries on from the words the days before it taught (bring them back, then teach new ones).
  Check, then push, after each day, with a progress line. A Chinese world past beginners (`level` 1 or more) is
  written as `/ting:write` says: its lines in English, then `level ./<world id>` writes them in Chinese at its level
  (it pushes, waits a few minutes, and pulls what it saved: say so with a progress line first). A Japanese world
  (森野) past beginners is written the same way, `level` writing it in Japanese. Then the readers go
  over the day (the line, day and guess readers), and once the build is done, the arc reader over the whole world with the plan's facts sheet
  (keep one in `plan.md`: prices, rooms, times, who knows what, and add to it as you write): fold in what's
  clearly right (a wrong word, a clumsy line) in the scenes you've just written (the person hasn't seen them yet),
  and send each thing that's the person's call, and anything about what was there before, with `note`.
- **Ting's own story** (`"original": true` in `pack.json`: 云来's, or 森野's, shared by Ting's team) is a world
  like any other, with two differences. Its scenes keep the ids they have (players' saves and the recordings go by
  them): name new ones the way the story does (`q_<name>` for a story, `g_<name>` for a guest, `m_day<N>` for a
  morning), never with the world's id. And players are part-way through it: change a day they may have played only
  when the request is about it, and never take a scene away (rename nothing; a release that drops one is refused).
- **A world just started in the Studio** has no scenes, and placeholders: a host called Host, a town called 小镇 in
  its `setup`, and the byline "Your name, as you'd like to be credited". Make them the board's: the town's name, its
  people and its Day 0, from the brief and the board. Day 0 starts with the arrival (`<id>_arrive`: the setup's goal
  is done by it), written like every other scene, at the world's level, and so is what people say when tapped. A
  world started before 2026-12-01 may still have the old starter arrival ("Off the Train", a line in English): any
  request may write it over or take it out, while it's as the starter left it, and never build on it. The byline is the
  person's: ask them for it, never make one up. A world with placeholders can't be sent for review
  (`kit/writing-worlds.md` says what a world's `setup` needs).
- **propose:** fill the board in, and write no scenes (with a `day`: only that day). A world still called "My world"
  gets a name: its `title`, 2 to 5 words from its story ("Two Wheels in Town"), never touched once the person's named it. Every day gets its number (`"day": 0`,
  `1`, … in order, as its scenes' `day`: the Studio asks for a day by it), what it's about
  (`about`, with `aiAbout: true` where you wrote it), and panels in order, one a scene: each with a `note`, its
  `place` and `who` (and `with`, where someone else matters), and its planned `steps` (a `kind` and a `note` each: one
  `acted`, the whole scene, its note saying what the player does and what goes wrong, with a `walk` or a `chat` beside it if it needs one;
  its `mechanic` the first step's kind), around the person's own (leave `mine` and `keep` off the panels you add: they're the person's to give). Words: the
  board's `words`, then choose more at the world's `level` until there are `target.words` (10 to 20 for a first
  world when there's no target), into `storyboard.words`. Days: `target.days` if it's set, else as the length rule
  in `kit/writing-packs.md` has it (3 to 5 new words a day, a day that brings them back after every two that teach
  them, and one at the end). Day 0 teaches about 3 of them too, the ones the arrival needs: a greeting only where the
  story needs one and the player doesn't know it yet. A new day follows from the days before it: what's happened, who's met, which words are
  known. Push.
- **read:** go over that day (with no `day`: the whole world, each day and across them) and change nothing. Run `check`, then the line reader, the day reader and the guess reader on it (the
  plugin's `ting:line-reader`, `ting:day-reader` and `ting:guess-reader` agents, given the day's scenes from
  `.ting/script.md`, and `ting:newcomer-reader`, told only where the script is); for the whole world, the `ting:arc-reader` across the days too. The check's notes are
  findings to weigh as well (an explanation, a crammed word, twin scenes). Send each
  finding as its own `note`, in a sentence the person can act on, with `--panel <panel id>` when it's about one
  panel's scene:

  ```bash
  node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" note "Mr Gao's second line says 你好 twice; the second could be his name" --panel nightcart1x1
  ```

  The person ticks the ones they want, and asks for them as a `revise`.
- **revise:** change that day as the note says (often a list of the readers' findings the person chose), and
  nothing else, and nothing kept. A note that starts "Rebuild" asks for the whole day again as one pass: rewrite
  its open scenes together, so it reads as one day, from the person's drafts (`idea`), comments and notes, keeping
  every `exact` line word for word. Check it, have it read, push.
- **panel:** do that one panel's scene again, as the note asks (made the older way, it's acted out now). Change nothing else. Check, push. (A Chinese or Japanese world
  past beginners: written in English, then `level ./<world id> --quest <its scene>`.)
- **ask:** do what the note says, as the person would in a conversation with you. Check, push.

A `revise` or `ask` can carry changes the person made on the board, one per line: a description, summary or
note that changed (change what's written from it to match), a scene **moved** (it already happens at its new
place, started by its new person: fit its lines, its things and who's there to that), or a person **moved in the
town** (their `at` is already changed: fit any line that says where they are, or that sends the player to find
them). The move itself is done; don't move it back. Change as little as each needs.

Then say it's done, in a line the Studio shows:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" done "Wrote the three days: 9 scenes, all passing"
```

If you can't do it (it asks for something Ting can't do yet, or the checks won't pass), say so with
`done "<why>" --failed`, after saving what you have.

## Changes asked here, not in the Studio

When the person asks you directly, in this conversation, to change scenes already written, the same holds: their
settings, their words, their comments. Before editing, lay out what you'll change, as you would in the brief (in
plan mode, if they use it), and wait for their OK; then change only that, and push. The board shows it all the same.

## 3. Wait again

Straight after `done`, in the same turn, run `studio` again for the next request: never end your turn, or stop to
say you're waiting, without it running. The person is at the board, and what they send next (the readers' notes
they ticked, a panel again) sits there until you take it. Keep going like this until they stop you.

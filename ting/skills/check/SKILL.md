---
description: Check a Ting pack as it stands in this folder against its world - the format, every content rule, word budgets and how guessing does - and write out how it plays as a script, without saving a version. Use when asked to check a Ting pack, or before saving one.
argument-hint: [folder]
---

# Check a Ting pack

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" check $ARGUMENTS
```

The service checks the pack here (nothing is saved) and writes the pack as it plays to `.ting/script.md`:
every line in order, with its id and who says it.

- **✗ problems** must be fixed before the pack can be published. For each, find the line or field it names in
  `pack.json` and say what's wrong in plain words, with the fix. Rules are explained in
  `kit/writing-packs.md` and `kit/taste.md`.
- **· notes** are to read over: word budgets (how many new words a day), claims ("our first guest") that may
  no longer be true. Say which matter.
- **○ before it goes out** are fine while writing, but hold it back from review and publishing: too few words, a
  choice won in English (with the language covered, the English left, the numbers or the kindest option still pick
  it: put what decides it in a taught word), 元 said aloud (people say 块), a starter's placeholder.
- **Guessing:** for each acted scene with stars, how often a player picking at random keeps them all. 40% or more is a problem; aim
  for 20% (see `/ting:write`, "Make it play").
- **"… is how scenes used to be made":** a scene written as a pick of replies, a conversation on a bar, a workstation or the
  like. Act it out instead (`kit/writing-acted.md`); what happens in it can stay.
- **Pieces, day by day:** what the player does in each day's scenes, also in `.ting/check.json` (`pieces`). Say where three
  days running are the same, and what would suit that day's story instead.

If asked to fix them, fix them in `pack.json` and check again until it passes. Don't save unless asked.

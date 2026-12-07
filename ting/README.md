# Ting for Claude Code

Make worlds for Ting, where players learn a language by living in a town: your own story from Day 0, with your
own town, people and words, over one of Ting's settings (a mountain town or a city in China, a village in Japan).
Claude plans and writes it with you; Ting's service checks every version, keeps them all, and records the lines in
the town's voices when you publish.

You need a computer with Claude Code, Node 18 or later, and a Ting account. There's no git and nothing else to
install: your worlds live on the Ting service, and belong to your account.

## Start

- Make a world in Ting Studio (https://studio.tinglanguage.com): say what it's about, and Claude plans it.
- `/ting:studio`, in a folder for your worlds, does what you ask on the board. The first time, it gives you a link to
  allow it, signed in to the Studio: then Claude Code opens your worlds as you.
- `/ting:open` lists your worlds by name and opens one here, to work on it in Claude Code.
- `/ting:doctor` says what's in the way, if Claude Code isn't picking things up.

## Write

- `/ting:plan` plans it first: the words day by day, the story, each day's problem worth solving. Quicker to
  change than written scenes.
- `/ting:write` writes the scenes from the plan, checks them, has them read for lines and for structure, and
  loops until they're clean.
- `/ting:check` checks what's in the folder without saving.
- `/ting:save` saves a version (every one is kept and checked). If someone saved from elsewhere, it merges.
- `/ting:studio` works for Ting Studio: lay your world out there as a storyboard, press "Send to Claude Code", and
  Claude builds it here, on your own Claude, while the Studio shows it as it happens. It waits for the next ask.
- `/ting:play` opens your latest saved version in Ting Studio, in a browser, with the game playing it beside.
- `/ting:link` gives a code for the Ting app, so you can play your drafts on your phone.
- `/ting:publish` sends it for review. Ting publishes it to the catalogue once it's approved, and its lines are
  recorded then.

## The folder

- `pack.json`: your world. Yours to change.
- `plan.md`: the plan, once there is one.
- `kit/`: the setting, to read: its map, buildings, rooms and props, the example worlds, and how Ting's scenes are
  written (`kit/README.md`). Refreshed when you open the world.
- `.ting/`: where the client keeps the world's id, the version you're on, and the last check and script. (The
  connection to your account is kept in your home folder, `~/.ting/`, never in a world's folder.)

The service is `https://studio.tinglanguage.com`; set `TING_SERVER` to use another (Ting's own development runs one at
`http://localhost:8090`).

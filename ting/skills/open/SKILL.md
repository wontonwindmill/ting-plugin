---
description: Open one of the person's Ting worlds into this folder, with its kit, ready to work on - by its id, or pick from a list of their worlds. Use when someone names one of their Ting worlds, or asks to open, list or carry on with their Ting world.
argument-hint: [world id] [folder]
---

# Open a Ting world

A Ting world is someone's story for Ting, where players learn a language by living in a town. It lives on the Ting
pack service and belongs to their Ting account: Claude Code opens it connected to that account. There's no git: the
folder is kept in step with the service by the pack client.

1. Run:

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" open $ARGUMENTS
   ```

   - If it says Claude Code isn't connected to their Ting account: run `login` (same script), tell them the link and
     code it gives (they open it signed in to Ting Studio, and allow it), then `login --wait`, and open again.
   - With no id, it lists their worlds by name: ask which one (by its name), then `open <id>`. If they have none, they
     start one in Ting Studio (its start page), and you open it here after.
   - If they give an old world code (`ting-XXXX-…`): those don't open worlds any more; list their worlds instead.
   - It opens into `./<id>` unless a folder is named. If the folder already holds this world, it's brought up to date
     (and refused if there are changes here that aren't saved: then run `status` and say what to do).

2. Then run `status` in the world's folder (same script, `status <folder>`), and read its `pack.json` and
   `kit/README.md`.

3. Tell the person, briefly: the world's title and setting, what it's about, its version and whether it's sent for
   review or published, whether its latest version passes its checks (and the problems, in plain words, if not), and
   what they can do next:
   - `/ting:plan` to plan it (or more of it) before writing,
   - `/ting:write` to write its scenes,
   - `/ting:check` to check what's here without saving,
   - `/ting:save` to save a version,
   - `/ting:play` to see it on its board in Ting Studio,
   - `/ting:publish` to send it for review, so it can be published for players.

If anything gets in the way (it can't reach the service, the connection's gone), run `doctor` (same script): it
says the one thing to fix.

---
description: Check what's in the way of Claude Code working for Ting Studio - Node, the plugin's version, the Ting service, the connection to the person's Ting account, a cloud session, requests waiting - and say the one thing to fix. Use for "/ting:doctor", "the Studio isn't connecting", "nothing's happening", "Claude Code is stuck", or when a Ting command fails for no clear reason.
argument-hint: (none)
---

# What's in the way

1. Run:

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/scripts/ting-pack.cjs" doctor
   ```

   It checks, in order: Node (18 or later), whether the Ting service answers, whether this plugin is the newest,
   whether Claude Code is connected to the person's Ting account (and still good), whether this is a Claude Code
   session in the cloud, and how many of the Studio's requests are waiting for Claude Code. Connected, it tells the
   Studio what it found, so the Studio's setup guide shows it too.

2. Tell the person the one thing to fix it names, in plain words, and do what you can of it here:
   - Not connected, or the connection's gone: run `login` (same script), give them the link and code, then
     `login --wait`.
   - Requests waiting: run `/ting:studio` here (not inside a world's folder), and leave it running.
   - The plugin's behind: tell them to update it (in Claude Code: `/plugin`, the ting marketplace, Update) and restart
     Claude Code.
   - Node too old, or the service out of reach: theirs to fix; say exactly what, from its line.

   If it says nothing's in the way, say so, and what to try next: in the Studio, ask again from the board, with
   `/ting:studio` running here.

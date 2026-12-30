#!/usr/bin/env node
// The pack client: a pack's folder kept in step with the Ting pack service, with no git. It needs nothing but
// Node (18 or later), so it ships on its own in the Claude Code plugin to people who don't have our code. A pack's
// folder holds the pack (pack.json), the world's kit (kit/: what to read to write for it) and, in .ting/, the
// service, the pack's id, the version last in step, and the last check and script. Worlds belong to your Ting
// account: Claude Code connects to it once (login), and opens your worlds by their id.
//
//   ting-pack worlds                         the settings a world can be made over
//   ting-pack kit <world> [folder] [--map <m>]   the setting's kit into a folder, to plan before there's a world
//                                            (--map: on another of the setting's maps, `city`)
//   ting-pack new <id> --world <w> [--map <m>] [--title <t>] [--by <name>] [--invite <code>] [folder]   a world of
//                                            your own over that setting, from its own Day 0 (--map city: on the
//                                            Chinese setting's city), tied to your account
//   (Ting's own, with TING_ADMIN_KEY: `kit --story` and `new --after <quest>`, scenes laid into a town's own story.)
//   ting-pack open [id] [folder]             one of your worlds into a folder (./<id> unless named), by its id;
//                                            with no id, lists your worlds
//   ting-pack check [folder]                 check what's here and script it (.ting/script.md), saving nothing
//   ting-pack push [folder]                  save a new version, checked; refused if there's a newer one to pull
//   ting-pack level [folder] [--quest <id>]  the world's lines written at its level by Ting (who it's for: Chinese or Japanese,
//                                            as a native speaker would say it), on the service: pushes what's here
//                                            first, waits for it (a few minutes), then pulls the version it saves.
//                                            Lines already written at the level, and lines you keep exactly, stay
//   ting-pack pull [folder] [--force]        take the latest version (--force: even over changes here, kept aside)
//   ting-pack status [folder]                changed here? newer there? and its last check
//   ting-pack submit [folder]                send the latest saved version for review; Ting publishes it once approved
//   ting-pack publish [folder] [--original]  (Ting's key, TING_ADMIN_KEY) publish the version sent for review
//   ting-pack link [folder]                  a short code to type into the app, to play your drafts on your phone
//   ting-pack play [folder]                  the latest saved version in Ting Studio, playing beside it in a browser
//   ting-pack upload [folder] [--invite c]   put a pack that's only here on the service, as your account's
//   ting-pack login [--wait] [--again]       connect Claude Code to your Ting account: a code to allow in the Studio;
//                                            --wait waits for you to allow it. Then your worlds open by their id.
//                                            --again: connect a different account instead of the one connected here
//   ting-pack logout                         disconnect it here
//   ting-pack doctor                         what's in the way, if anything: Node, the plugin's version, the service,
//                                            the connection to your account, a cloud session, requests waiting.
//                                            Says the one thing to fix (and tells the Studio, connected)
//   ting-pack studio [folder] [--wait <s>]   wait for what the Studio asks (up to 9 minutes; run again to keep waiting):
//                                            in a world's folder, of that world; anywhere else, connected, of any of
//                                            yours (each opened into a folder of its own). Then say what to do
//   ting-pack progress <pct> <what's happening>   how the request is going, shown in the Studio as it happens
//   ting-pack note <what was found> [--panel <id>]   a reader's finding, for the person to decide on in the Studio
//   ting-pack brief [folder] [--file <f>]    what you'll change (a JSON file: {summary, items: [{text, scenes, adds?}]},
//                                            the world's .ting/brief.json by default), for the person's OK in the Studio; waits
//                                            for it (up to 15 minutes; run brief again to keep waiting), then says what's approved
//   ting-pack done <what was done> [--failed]     the request is done (or couldn't be)
//   add --json for one JSON object; the service is TING_SERVER (https://studio.tinglanguage.com) unless the folder says
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const crypto = require('node:crypto')

const DEFAULT_SERVER = process.env.TING_SERVER ?? 'https://studio.tinglanguage.com'
const syncFile = folder => path.join(folder, '.ting', 'sync.json')
const packFile = folder => path.join(folder, 'pack.json')
const hash = text => crypto.createHash('sha256').update(text).digest('hex')
/** The pack as it's written to a folder: what the hash in sync.json is of. */
const asText = pack => JSON.stringify(pack, null, 2) + '\n'

/**
 * Claude Code connected to a Ting account (`login`): a token for the account, by service, kept in the person's own
 * folder (~/.ting/account.json, or TING_HOME's), never in a world's folder.
 */
const accountFile = () => path.join(process.env.TING_HOME ?? path.join(os.homedir(), '.ting'), 'account.json')
const readAccount = () => { try { return JSON.parse(fs.readFileSync(accountFile(), 'utf8')) } catch { return {} } }
function writeAccount(data) {
  fs.mkdirSync(path.dirname(accountFile()), { recursive: true })
  fs.writeFileSync(accountFile(), JSON.stringify(data, null, 2) + '\n', { mode: 0o600 })
}
const tokenFor = server => readAccount()[server.replace(/\/$/, '')]?.token
/** Whose account Claude Code is connected to here, as the Studio showed them when it was allowed (older ones: unknown). */
const whoFor = server => readAccount()[server.replace(/\/$/, '')]?.as
/** Said where it waits: whose worlds, and the way to another account, if that's not who's signed in to the Studio. */
const SWITCH = 'Signed in to the Studio with a different account? login --again connects that one instead.'
/**
 * What opens a world from here: the account Claude Code is connected to (or, for Ting's own tools, Ting's key,
 * TING_ADMIN_KEY, sent with every call). Worlds have no codes of their own any more.
 */
function authOf(sync) {
  const auth = tokenFor(sync.server)
  if (!auth && !process.env.TING_ADMIN_KEY) throw new Problem(NOT_CONNECTED)
  return auth
}
const NOT_CONNECTED = 'Claude Code isn\'t connected to your Ting account here yet: run login, allow it in the Studio, then try again'

/** The plugin's own version (its .claude-plugin/plugin.json), if it can be read. */
const pluginVersion = () => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '../.claude-plugin/plugin.json'), 'utf8')).version } catch { return null } }
/** Whether version `a` (1.2.3) is older than `b`. */
const older = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0); return false }
/** Claude Code running in the cloud (claude.ai/code), not on the person's own computer. */
const inCloud = () => process.env.CLAUDE_CODE_REMOTE === 'true'

/**
 * What's in the way of working for the Studio, if anything, checked in order: Node, the service, the plugin's version,
 * the connection to the account, where Claude Code runs, and what's waiting. Each a line; `fix`: the first thing to
 * fix (null: nothing). Connected, what it found is sent to the service, for the Studio's setup guide to show.
 */
async function diagnose(server = DEFAULT_SERVER) {
  server = server.replace(/\/$/, '')
  const lines = [], fixes = []
  const line = (ok, text, fix) => { lines.push(`${ok ? '✓' : '✗'} ${text}`); if (!ok && fix) fixes.push(fix) }
  const node = process.versions.node
  line(Number(node.split('.')[0]) >= 18, `Node ${node}${Number(node.split('.')[0]) >= 18 ? '' : ': too old, it needs 18 or later'}`, 'Install Node 18 or later (nodejs.org), then restart Claude Code')
  let latest
  try { latest = (await call(server, 'GET', '/api/plugin')).version ?? null; line(true, `The Ting service (${server}) answers`) }
  // (It answered, if only to say no: an older service, with no plugin version to say.)
  catch (e) { if (e.status) { latest = null; line(true, `The Ting service (${server}) answers`) } else line(false, `Can't reach the Ting service (${server})`, inCloud() ? `This Claude Code runs in the cloud and can't reach ${server}: allow that host in the environment's network settings, or run Claude Code on your own computer` : `Check this computer's internet connection (and any VPN or firewall), then try again`) }
  const mine = pluginVersion()
  if (mine && latest) line(!older(mine, latest), older(mine, latest) ? `The Ting plugin is ${mine}; ${latest} is out` : `The Ting plugin is up to date (${mine})`, 'Update the Ting plugin (in Claude Code: /plugin, then the ting marketplace, then Update), and restart Claude Code')
  const token = tokenFor(server)
  let worlds = null
  if (!token) line(false, 'Claude Code isn\'t connected to your Ting account here', 'Connect it: run login, open the link it gives (signed in to the Studio) and allow it')
  else if (latest !== undefined) {
    try { worlds = await call(server, 'GET', '/api/drafts', { code: token }); line(true, `Connected to ${whoFor(server) ?? 'your Ting account'} (${worlds.length} world${worlds.length === 1 ? '' : 's'})`) }
    catch (e) { line(false, `The connection to your Ting account isn't good any more`, 'Connect again: run login (it was disconnected in the Studio, or ran out)') }
  }
  if (inCloud()) lines.push(`· Claude Code is running in the cloud: it takes the Studio's requests only while this session is open`)
  if (worlds?.length) {
    let waiting = 0
    for (const w of worlds.slice(0, 20)) {
      try { waiting += (await call(server, 'GET', `/api/packs/${w.id}/requests`, { code: token })).requests.filter(r => r.status === 'waiting' && r.on !== 'ting').length } catch { /* that one's unreadable: skip it */ }
    }
    lines.push(waiting ? `· ${waiting} request${waiting === 1 ? '' : 's'} from the Studio waiting for Claude Code` : '· Nothing from the Studio waiting for Claude Code')
    if (waiting && !fixes.length) fixes.push('Run /ting:studio here, not inside a world\'s folder, and leave it running: it takes them one by one')
  }
  const fix = fixes[0] ?? null
  if (token && worlds) await call(server, 'POST', '/api/connected/doctor', { code: token, body: { ok: !fix, fix, lines } }).catch(() => {})
  return { ok: !fix, fix, lines }
}
/** The doctor's findings, said: each line, then the one thing to do. */
const diagnosis = d => [...d.lines, d.fix ? `The one thing to fix: ${d.fix}` : 'Nothing in the way.'].join('\n')

/** An error a person can act on, from the service or from here. */
class Problem extends Error {
  constructor(message, extra = {}) { super(message); Object.assign(this, extra) }
}

async function call(server, method, route, { code, body, headers = {} } = {}) {
  let res
  try {
    res = await fetch(new URL(route, server), {
      method,
      headers: { ...tingHeaders(), ...(code ? { Authorization: `Bearer ${code}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Problem(`Couldn't reach the Ting pack service at ${server}. Check your connection, and try again.`)
  }
  const data = await res.json().catch(() => ({}))
  // (A connection that's gone: disconnected in the Studio, or no longer good. Say so, and how to connect again.)
  if (res.status === 401 && String(code ?? '').startsWith('ting-cc-')) throw new Problem('This computer’s connection to your Ting account isn’t good any more (it was disconnected in the Studio, or has run out): run login to connect again, then studio', { status: 401, reconnect: true })
  if (!res.ok) throw new Problem(data.error ?? `The service said ${res.status}`, { status: res.status, ...data })
  return data
}

function readSync(folder) {
  if (!fs.existsSync(syncFile(folder))) throw new Problem(`${folder} isn't a pack on the service yet: open one into it, or start one with new`)
  return JSON.parse(fs.readFileSync(syncFile(folder), 'utf8'))
}
function writeSync(folder, sync) {
  fs.mkdirSync(path.dirname(syncFile(folder)), { recursive: true })
  fs.writeFileSync(syncFile(folder), JSON.stringify(sync, null, 2) + '\n')
}
function readPack(folder) {
  if (!fs.existsSync(packFile(folder))) throw new Problem(`There's no pack.json in ${folder}`)
  const text = fs.readFileSync(packFile(folder), 'utf8')
  try { return { text, pack: JSON.parse(text) } } catch (e) { throw new Problem(`${packFile(folder)} isn't valid JSON: ${e.message}`) }
}
/** Writes the service's version into the folder and notes it as the one in step. */
function take(folder, sync, pack, version) {
  const text = asText(pack)
  fs.mkdirSync(folder, { recursive: true })
  fs.writeFileSync(packFile(folder), text)
  writeSync(folder, { ...sync, version, hash: hash(text) })
}
const changedHere = (folder, sync) => !fs.existsSync(packFile(folder)) || hash(fs.readFileSync(packFile(folder), 'utf8')) !== sync.hash
/** Where a new pack goes when no folder is named: here, if here is empty (or holds only the kit), or else a folder named for it. */
const folderFor = (folder, id) => folder ?? (fs.readdirSync('.').some(f => !f.startsWith('.') && f !== 'kit') ? id : '.')
/** Ting's key, for Ting's own work (packs laid into its towns' own stories): TING_ADMIN_KEY. */
const tingHeaders = () => (process.env.TING_ADMIN_KEY ? { 'X-Ting-Admin': process.env.TING_ADMIN_KEY } : {})
/**
 * The setting's kit, for a world of your own (`own`), written into the folder's kit/ (replacing what was there: it's
 * the service's, not yours). Not `own`: the kit for writing into a town's own story, which is Ting's only.
 */
async function writeKit(server, world, folder, own = false, map, older = false) {
  const { files } = await call(server, 'GET', `/api/worlds/${encodeURIComponent(world)}/kit${own ? `?for=world${map ? `&map=${encodeURIComponent(map)}` : ''}${older ? '&older=1' : ''}` : ''}`, { headers: own ? {} : tingHeaders() })
  const dir = path.join(folder, 'kit')
  fs.rmSync(dir, { recursive: true, force: true })
  for (const [name, text] of Object.entries(files)) {
    const file = path.resolve(dir, name)
    if (!file.startsWith(path.resolve(dir) + path.sep)) continue
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, text)
  }
  return Object.keys(files).length
}
/** Whether a world has scenes from before scenes were acted out: its kit says how those are written too. */
const hasOlder = pack => (pack.quests ?? []).some(q => (q.steps ?? []).some(st => !['acted', 'chat', 'walk', 'scene'].includes(st.kind)))
/** The request being worked on, from the Studio (`studio` keeps it). */
const requestFile = folder => path.join(folder, '.ting', 'request.json')
/** Waiting for any of an account's worlds: which world's folder the request being worked on is in. */
const currentFile = folder => path.join(folder, '.ting', 'current.json')
const workingIn = folder => (!fs.existsSync(requestFile(folder)) && fs.existsSync(currentFile(folder)) ? path.join(folder, JSON.parse(fs.readFileSync(currentFile(folder), 'utf8')).folder) : folder)

/** A world opened by its id, with the account Claude Code is connected to, into a folder (its id's, here, unless named). */
async function openWith(server, id, folder, { kit = true } = {}) {
  const token = authOf({ server })
  folder = folder ?? id
  const sync = { server, id }
  if (fs.existsSync(syncFile(folder))) {
    const was = readSync(folder)
    if (was.id !== id) throw new Problem(`${folder} holds ${was.id}, not ${id}`)
    if (changedHere(folder, was)) throw new Problem(`${folder} has changes that aren't on the service: push them, or pull --force`)
    Object.assign(sync, was)
  }
  const info = await call(server, 'GET', `/api/packs/${id}`, { code: token })
  if (!info.mine) throw new Problem(`${id} isn't one of your worlds`)
  const pack = await call(server, 'GET', `/packs/${id}/pack.json?v=${info.latest}`, { code: token })
  take(folder, sync, pack, info.latest)
  const files = kit && !fs.existsSync(path.join(folder, 'kit')) ? await writeKit(server, pack.world, folder, pack.kind === 'world', pack.map, hasOlder(pack)) : 0
  return { ok: true, id, folder, version: info.latest, title: pack.title, world: pack.world, kit: files,
    say: `Opened ${pack.title} (${id}, version ${info.latest}) into ${folder}${files ? `, with its kit` : ''}` }
}

/** Waits for what's asked of any of the account's worlds, and opens that world here (in a folder of its own). */
async function studioForAccount(folder, { wait = 540 } = {}) {
  const server = DEFAULT_SERVER.replace(/\/$/, ''), token = tokenFor(server)
  if (!token) throw new Problem(`This isn't a world's folder, and Claude Code isn't connected to your Ting account yet: run login first (or open a world by its key, and run studio in its folder)`)
  const until = Date.now() + wait * 1000
  let request = null
  while (!request && Date.now() < until) {
    const left = Math.max(1, Math.ceil((until - Date.now()) / 1000))
    ;({ request } = await call(server, 'GET', `/api/requests/next?wait=${Math.min(50, left)}`, { code: token }))
  }
  const who = whoFor(server)
  if (!request) {
    // (Waited all this while for nothing: the doctor looks for what's in the way.)
    const d = await diagnose(server).catch(() => null)
    return { ok: true, waiting: true, as: who, ...(d ? { doctor: d } : {}), say: [`Nothing asked in the Studio yet, for ${who ? `${who}'s worlds` : 'the Ting account connected here'}. Run studio again to keep waiting. (${SWITCH})`,
      ...(d && !d.ok ? [`Checked what might be in the way:`, diagnosis(d)] : [])].join('\n') }
  }
  const where = path.join(folder, request.pack)
  const opened = await openWith(server, request.pack, where)
  fs.writeFileSync(requestFile(where), JSON.stringify(request, null, 2) + '\n')
  fs.mkdirSync(path.join(folder, '.ting'), { recursive: true })
  fs.writeFileSync(currentFile(folder), JSON.stringify({ folder: request.pack }) + '\n')
  return { ok: true, request, folder: where, version: opened.version, say: [`The Studio asks, for ${opened.title} (request ${request.id}, version ${opened.version}, in ${where}): ${ASKS[request.kind](request)}${FIRST(request)}`,
    `Work in ${where}. Say how it's going: progress <0-100> <what you're doing>. Save versions as you go (push ${where}). When it's done: done <one line on what you did>.`].join('\n') }
}
function readRequest(folder) {
  if (!fs.existsSync(requestFile(folder))) throw new Problem('There\'s no request being worked on here: run studio to wait for one')
  return JSON.parse(fs.readFileSync(requestFile(folder), 'utf8'))
}
/** What each kind of request asks, in a line. */
const ASKS = {
  build: r => (r.day != null
    ? `write Day ${r.day}: a scene for each of its panels with no scene yet, one panel one scene, kept to each panel's place, who and planned steps (every other day stays as it is), check it, have the readers go over it, fold in what's clearly right in what you just wrote, and send what's left with note.`
    : 'write the storyboard: a scene for each panel with no scene yet, one panel one scene, kept to its place, who and planned steps; and set each panel\'s scene.'),
  propose: r => (r.day != null
    ? `fill in Day ${r.day}: what that day is about and its panels, around the person's own, writing no scenes${r.note ? ` (and: "${r.note}")` : ''}.`
    : `fill in the storyboard: its days and panels (one a scene: where, who, and its planned steps) from its description, its level and its target${r.note ? ` (and: "${r.note}")` : ''}, writing no scenes; and if the world is still called "My world", name it (its \`title\`: 2 to 5 words, from its story).`),
  panel: r => `do panel ${r.panel} again: "${r.note}".`,
  ask: r => `"${r.note}"`,
  read: r => (r.day != null
    ? `read Day ${r.day}: check it, and have the readers go over it (its lines, and the day as a whole). Change nothing: send each finding with note (--panel <id> when it's about one panel), for the person to decide on.`
    : 'read the whole world: check it, have the day reader go over each day, and read across the days yourself for what doesn\'t hold together (a thread dropped, a person out of character, words that never come back). Change nothing: send each finding with note (--panel <id> when it\'s about one panel).'),
  revise: r => `${/^rebuild/i.test(r.note ?? '') ? `rebuild Day ${r.day} as one pass` : `change Day ${r.day}`}: "${r.note}". Only that day, keeping what the person keeps; check it, have it read, and save.`,
}
/** What every request that changes what's built adds: brief the person first, when the world says so. */
const FIRST = r => (r.askFirst ? '\nBrief the person first: before changing anything already built, write what you\'ll change to .ting/brief.json and run brief (see the studio skill). Change only what they approve.' : '')

/** A check, in short, for people. */
const said = check => (check.ok ? 'Ready to play.' : `Not ready: ${check.problems.length} problem${check.problems.length === 1 ? '' : 's'}`)
const listed = check => [said(check), ...check.problems.map(p => `  ✗ ${p}`), ...(check.holds ?? []).map(h => `  ○ before it goes out: ${h}`), ...(check.notes ?? []).map(n => `  · ${n}`),
  ...(check.guessing ?? []).map(g => `  ${g.ok ? '·' : '✗'} ${g.quest}: ${g.reached === false ? "can't be reached" : `guessing at random does well ${g.topPercent}% of the time (under 20%)`}`),
  ...(check.pieces?.length ? ['What the player does, day by day and scene by scene:', ...check.pieces.flatMap(d => [`  Day ${d.day}: ${d.main ?? 'nothing yet'}${d.pieces.length ? ` (${d.pieces.join(', ')})` : ''}`, ...(d.scenes ?? []).map(s => `    ${s.scene}: ${s.done.join(', ') || 'nothing to do in it'}`)])] : [])].join('\n')

const commands = {
  async worlds({ server = DEFAULT_SERVER } = {}) {
    const worlds = await call(server, 'GET', '/api/worlds')
    return { ok: true, worlds, say: worlds.map(w => [`${w.id}: ${w.name}, ${w.language}`, ...(w.maps ?? []).map(m => `  --map ${m.id}: ${m.setting}`)].join('\n')).join('\n') }
  },

  async kit(world, folder = '.', { server = DEFAULT_SERVER, own = true, map } = {}) {
    let older = false
    if (!world) {
      const sync = readSync(folder)
      const { pack } = readPack(folder)
      world = pack.world
      own = pack.kind === 'world'
      map = pack.map
      older = hasOlder(pack)
      server = sync.server
    }
    const n = await writeKit(server, world, folder, own, map, older)
    return { ok: true, world, files: n, say: `Wrote the kit for ${world} into ${path.join(folder, 'kit')} (${n} files; start with kit/README.md)` }
  },

  async new(id, { world, after, by, invite, own, map, title, folder, server = DEFAULT_SERVER } = {}) {
    // A world of your own, always (`--own`, the default); a pack laid into a town's own story (`--after`) is Ting's only.
    own = own ?? !after
    if (!id || !world) throw new Problem('Usage: new <id> --world <world> [--map city] [--title <title>] [--invite <code>] [--by <name, as credited>] [folder]')
    if (!own && !process.env.TING_ADMIN_KEY) throw new Problem("Ting's towns' own stories are Ting's to add to: make a world of your own over one of its settings instead (leave out --after).")
    folder = folderFor(folder, id)
    if (fs.existsSync(packFile(folder))) throw new Problem(`${folder} already has a pack.json: start the new pack in another folder`)
    // (Connected to a Ting account: the world is that account's.)
    // (A world of your own is your account's: Claude Code connected to it. Ting's own story, Ting's key.)
    const token = own ? authOf({ server }) : tokenFor(server)
    if (own && !token) throw new Problem(NOT_CONNECTED)
    const made = await call(server, 'POST', '/api/packs/new', { code: token, body: own ? { id, world, kind: 'world', map, title, by, invite } : { id, world, after, by, invite } })
    const pack = await call(server, 'GET', `/packs/${made.id}/pack.json?v=${made.version}`, { code: token })
    take(folder, { server, id: made.id }, pack, made.version)
    const files = await writeKit(server, world, folder, own, map)
    return { ok: true, id: made.id, folder, version: made.version, kit: files,
      say: `Started ${made.id} in ${folder}, with the kit for ${world} in ${path.join(folder, 'kit')}. It's your account's: open it anywhere you're signed in.` }
  },

  async upload(folder, { server = DEFAULT_SERVER, invite } = {}) {
    if (fs.existsSync(syncFile(folder))) throw new Problem(`${folder} is already on the service: push to save a new version`)
    const { pack, text } = readPack(folder)
    const made = await call(server, 'POST', '/api/packs', { code: authOf({ server }), body: { pack, invite } })
    writeSync(folder, { server, id: made.id, version: made.version, hash: hash(text) })
    return { ok: true, id: made.id, version: made.version, check: made.check,
      say: `Uploaded ${made.id} as version ${made.version}. ${said(made.check)}` }
  },

  async open(id, folder, { server = DEFAULT_SERVER, kit = true } = {}) {
    // (A world's old code: worlds open by their id now, with the account they're tied to.)
    if (/^ting-[A-Z0-9]{4}-/.test(id ?? '')) throw new Problem("World codes don't open worlds any more: open it by its id, connected to the Ting account it's tied to (login). With no id, open lists your worlds.")
    if (id) return openWith(server, id, folder, { kit })
    // (No id: the worlds of the account connected here, to pick from.)
    const worlds = (await call(server, 'GET', '/api/drafts', { code: authOf({ server }) })).filter(w => w.kind === 'world' || !w.team)
    if (!worlds.length) return { ok: true, worlds: [], say: `There are no worlds on your account${whoFor(server) ? ` (${whoFor(server)})` : ''} yet: make one in the Studio (${server}/board), then open it here.` }
    return { ok: true, worlds: worlds.map(w => ({ id: w.id, title: w.title ?? w.id })),
      say: `Your worlds:\n${worlds.map(w => `  ${w.title ?? w.id} (${w.id})`).join('\n')}\nOpen one with: open <id>` }
  },

  /** What's here, checked and scripted by the service, without saving a version. */
  async check(folder) {
    const sync = readSync(folder)
    const { pack } = readPack(folder)
    const tried = await call(sync.server, 'POST', `/api/packs/${sync.id}/check`, { code: authOf(sync), body: { pack } })
    fs.mkdirSync(path.join(folder, '.ting'), { recursive: true })
    fs.writeFileSync(path.join(folder, '.ting', 'script.md'), tried.script)
    fs.writeFileSync(path.join(folder, '.ting', 'check.json'), JSON.stringify(tried.check, null, 2) + '\n')
    return { ok: tried.check.ok, check: tried.check, script: path.join(folder, '.ting', 'script.md'),
      say: `${listed(tried.check)}\nThe pack as it plays: ${path.join(folder, '.ting', 'script.md')}` }
  },

  async status(folder) {
    const sync = readSync(folder)
    const info = await call(sync.server, 'GET', `/api/packs/${sync.id}`, { code: authOf(sync) })
    const check = await call(sync.server, 'GET', `/api/packs/${sync.id}/check?v=${info.latest}`, { code: authOf(sync) })
    const here = changedHere(folder, sync), there = info.latest > sync.version
    return { ok: true, id: sync.id, version: sync.version, latest: info.latest, submitted: info.submitted ?? null, published: info.published, changedHere: here, newerThere: there, check, recording: info.recording ?? null,
      say: [`${sync.id}: version ${sync.version} here, ${info.latest} on the service${info.submitted ? `, ${info.submitted} sent for review` : ''}${info.published ? `, ${info.published} published` : ''}.`,
        here ? 'Changed here since then: push to save it.' : 'Nothing changed here.',
        there ? 'There is a newer version on the service: pull it.' : '',
        info.recording ? `Recording version ${info.recording.version}: ${info.recording.state}${info.recording.summary ? ` (${info.recording.summary})` : ''}` : '',
        `Latest version's check: ${said(check)}`, ...check.problems.map(p => `  ✗ ${p}`)].filter(Boolean).join('\n') }
  },

  async pull(folder, { force = false } = {}) {
    const sync = readSync(folder)
    const info = await call(sync.server, 'GET', `/api/packs/${sync.id}`, { code: authOf(sync) })
    let kept
    if (changedHere(folder, sync)) {
      if (!force) throw new Problem(`${folder} has changes that aren't on the service: push them first, or pull --force (which keeps yours as pack.mine.json)`)
      kept = path.join(folder, 'pack.mine.json')
      fs.copyFileSync(packFile(folder), kept)
    }
    if (info.latest === sync.version && !kept) return { ok: true, version: sync.version, say: `Already in step (version ${sync.version})` }
    const pack = await call(sync.server, 'GET', `/packs/${sync.id}/pack.json?v=${info.latest}`, { code: authOf(sync) })
    take(folder, sync, pack, info.latest)
    return { ok: true, version: info.latest, kept, say: `Pulled version ${info.latest}${kept ? `; your changes are in ${kept}` : ''}` }
  },

  async push(folder) {
    const sync = readSync(folder)
    const { pack, text } = readPack(folder)
    if (!changedHere(folder, sync)) return { ok: true, version: sync.version, unchanged: true, say: `Nothing to push: version ${sync.version} is what's here` }
    // (Why, for the world's history: what the Studio asked, when it's that.)
    const request = fs.existsSync(requestFile(folder)) ? JSON.parse(fs.readFileSync(requestFile(folder), 'utf8')) : null
    const why = request ? `${{ build: 'Writing', propose: 'Filling in the board', panel: 'A panel again', ask: 'Your ask', read: 'Reading', revise: 'Changing' }[request.kind] ?? request.kind}${request.day != null ? ` ${request.day === 0 ? 'Arrival' : `Day ${request.day}`}` : ''}` : 'Claude Code'
    const saved = await call(sync.server, 'PUT', `/api/packs/${sync.id}`, { code: authOf(sync), body: { pack, base: sync.version, why } })
    writeSync(folder, { ...sync, version: saved.version, hash: hash(text) })
    return { ok: saved.check.ok, version: saved.version, check: saved.check, say: `Saved version ${saved.version}. ${listed(saved.check)}` }
  },

  /**
   * The world's lines written at its level, on the service (services/packs/level.cjs): what's here pushed first,
   * then waited for, and the version it saves pulled. `quest`: only that scene.
   */
  async level(folder, { quest, wait = 900, progress = () => {} } = {}) {
    if (changedHere(folder, readSync(folder))) await commands.push(folder)
    const sync = readSync(folder)
    const { job } = await call(sync.server, 'POST', `/api/packs/${sync.id}/level`, { code: authOf(sync), body: quest ? { quests: [quest] } : {} })
    let state, seen = 0
    for (const end = Date.now() + wait * 1000; Date.now() < end;) {
      await new Promise(r => setTimeout(r, 3000))
      state = await call(sync.server, 'GET', `/api/packs/${sync.id}/level/${job}`, { code: authOf(sync) })
      for (const l of state.log.slice(seen)) progress(l.text)
      seen = state.log.length
      if (state.status !== 'running') break
    }
    if (state?.status === 'running') return { ok: false, job, say: `Still going on the service (pass ${job}): run level again later, or pull once it's saved` }
    if (state?.status === 'failed') throw new Problem(`The level pass stopped: ${state.error}`)
    const r = state.report
    if (!state.version) return { ok: true, report: r, say: state.log.at(-1)?.text ?? 'Nothing to do' }
    await commands.pull(folder)
    const left = r.left.map(l => `  ✗ ${l.scene} ${l.line}: "${Array.isArray(l.says) ? l.says.join(' ') : l.says}"\n${l.problems.map(p => `      ${p}`).join('\n')}`)
    return { ok: !r.left.length, version: state.version, report: r,
      say: [`Saved version ${state.version} and pulled it: ${r.written} line${r.written === 1 ? '' : 's'} written in ${r.scenes} scene${r.scenes === 1 ? '' : 's'} for its level, ${r.fixed} fixed after the check, ${r.reread} changed by the native reader ($${r.usd}).`,
        ...(left.length ? ['Still to look at (fix these by hand, or say them another way, and push):', ...left] : ['Every line passes.'])].join('\n') }
  },

  /** Sends the latest saved version for review: Ting publishes it once it's approved (and records its lines). */
  async submit(folder) {
    const sync = readSync(folder)
    if (changedHere(folder, sync)) throw new Problem("There are changes here that aren't saved yet: push them first")
    const done = await call(sync.server, 'POST', `/api/packs/${sync.id}/submit`, { code: authOf(sync) })
    return { ok: true, ...done, say: `Version ${done.submitted} is sent for review. Once it's approved it's published, and its lines are recorded. You can keep writing meanwhile: what's sent stays as it is.` }
  },

  /**
   * Publishes the version sent for review (or `version`): Ting's key only (TING_ADMIN_KEY). `original`: as one of
   * Ting's own chapters, which every app pulls in.
   */
  async publish(folder, { original = false, version } = {}) {
    const sync = readSync(folder)
    const admin = process.env.TING_ADMIN_KEY
    if (!admin) throw new Problem("Publishing is Ting's: submit it for review instead")
    const done = await call(sync.server, 'POST', `/api/packs/${sync.id}/publish`, { body: { original, version }, headers: { 'X-Ting-Admin': admin } })
    return { ok: true, ...done, say: `Published version ${done.published}. Recording its lines: ${done.recording?.state ?? 'not started'} (status shows when it's done)` }
  },

  /** A short code to type into the app (Stories by others, signed in): then this pack's drafts show on that phone. */
  async link(folder) {
    const sync = readSync(folder)
    const { link, minutes } = await call(sync.server, 'POST', `/api/packs/${sync.id}/link`, { code: authOf(sync) })
    return { ok: true, link, minutes,
      say: `${link}\nOn your phone, in Ting: Quests, then Stories by others, then "Link a pack". Type ${link} (it lasts ${minutes} minutes). Then every version you save shows there, to play before you publish.` }
  },

  /** The pack's latest saved version in Ting Studio: its quests laid into its town's story, playing in a phone beside them. */
  async play(folder) {
    const sync = readSync(folder)
    const site = sync.server.replace(/\/$/, '')
    // (Drafts are their makers': it opens for the account it's tied to, signed in to the Studio.)
    const url = `${site}/studio/${sync.id}`
    return { ok: true, url, game: `${site}/play/${sync.id}`,
      say: `${url}\nYour latest saved version on its board in Ting Studio; Phone plays it beside the board (Chrome, Edge or Safari 26). Changes here show once they're saved; reload to see them.` }
  },

  /**
   * Waits for what the Studio asks of this world (`wait` seconds at most), then takes its latest version and says
   * what to do. The request is kept in .ting/request.json until it's done.
   */
  async studio(folder, { wait = 540 } = {}) {
    // Not in a world's folder: wait for any of the account's worlds, each opened into a folder here as it's asked about.
    if (!fs.existsSync(syncFile(folder))) return studioForAccount(folder, { wait })
    const sync = readSync(folder)
    if (changedHere(folder, sync)) throw new Problem("There are changes here that aren't saved yet: push them (or pull --force), then wait again")
    const until = Date.now() + wait * 1000
    let request = null
    while (!request && Date.now() < until) {
      const left = Math.max(1, Math.ceil((until - Date.now()) / 1000))
      ;({ request } = await call(sync.server, 'GET', `/api/packs/${sync.id}/requests/next?wait=${Math.min(50, left)}`, { code: authOf(sync) }))
    }
    if (!request) {
      const d = await diagnose(sync.server).catch(() => null)
      return { ok: true, waiting: true, ...(d ? { doctor: d } : {}), say: ['Nothing asked in the Studio yet. Run studio again to keep waiting.', ...(d && !d.ok ? ['Checked what might be in the way:', diagnosis(d)] : [])].join('\n') }
    }
    const info = await call(sync.server, 'GET', `/api/packs/${sync.id}`, { code: authOf(sync) })
    if (info.latest !== sync.version) take(folder, sync, await call(sync.server, 'GET', `/packs/${sync.id}/pack.json?v=${info.latest}`, { code: authOf(sync) }), info.latest)
    fs.writeFileSync(requestFile(folder), JSON.stringify(request, null, 2) + '\n')
    return { ok: true, request, version: info.latest, say: [`The Studio asks (request ${request.id}, on version ${info.latest}): ${ASKS[request.kind](request)}${FIRST(request)}`,
      'Say how it\'s going as you work: progress <0-100> <what you\'re doing>. Save versions as you go (push). When it\'s done: done <one line on what you did>.'].join('\n') }
  },

  /** How the request is going (`pct`, 0 to 100, and a line on what's happening): the Studio shows it. */
  async progress(pct, text, folder = '.') {
    folder = workingIn(folder)
    const sync = readSync(folder), request = readRequest(folder)
    await call(sync.server, 'POST', `/api/requests/${request.id}/progress`, { code: authOf(sync), body: { pct: Number(pct), text } })
    return { ok: true, say: `${pct}%: ${text}` }
  },

  /** Something the readers found, for the person to decide on in the Studio: about a panel (`panel`), or the day. */
  async note(text, folder = '.', { panel } = {}) {
    folder = workingIn(folder)
    const sync = readSync(folder), request = readRequest(folder)
    if (!text) throw new Problem('Usage: note <what was found> [--panel <panel id>]')
    await call(sync.server, 'POST', `/api/requests/${request.id}/notes`, { code: authOf(sync), body: { text, panel } })
    return { ok: true, say: `Noted for the Studio${panel ? ` (panel ${panel})` : ''}: ${text}` }
  },

  /**
   * What Claude will change (`file`: {summary, items: [{text, scenes: [quest ids], adds?, panel?, day?}]}), for the
   * person to agree to, item by item, in the Studio; then waits for their answer, and says what's approved (and only
   * that may change). Run again while they haven't answered (with no file once it's sent): it waits again.
   */
  async brief(file, folder = '.') {
    folder = workingIn(folder)
    const sync = readSync(folder), request = readRequest(folder)
    let r = (await call(sync.server, 'GET', `/api/requests/${request.id}`, { code: authOf(sync) })).request
    if (r.status === 'working' && !r.approved) {
      const at = file ? path.resolve(file) : path.join(folder, '.ting', 'brief.json')
      if (!fs.existsSync(at)) throw new Problem(`Write the brief first: ${path.relative('.', at) || at}, as {"summary": "…", "items": [{"text": "what will change, and what stays", "scenes": ["<quest id>"], "adds": false}]}`)
      let body
      try { body = JSON.parse(fs.readFileSync(at, 'utf8')) } catch (e) { throw new Problem(`The brief isn't JSON: ${e.message}`) }
      r = (await call(sync.server, 'POST', `/api/requests/${request.id}/brief`, { code: authOf(sync), body })).request
    }
    const until = Date.now() + 15 * 60e3
    while (r.status === 'briefed' && Date.now() < until) r = (await call(sync.server, 'GET', `/api/requests/${request.id}?wait=50`, { code: authOf(sync) })).request
    if (r.status === 'briefed') return { ok: true, waiting: true, say: "They haven't answered yet. Run brief again to keep waiting (it's sent: no need to send it again)." }
    if (r.status === 'cancelled') {
      fs.rmSync(requestFile(folder), { force: true })
      return { ok: true, declined: true, say: 'They said not this time: the request is over, and nothing changes. Run studio again for the next one.' }
    }
    const yes = (r.brief?.items ?? []).filter(i => r.approved?.includes(i.id)), no = (r.brief?.items ?? []).filter(i => !r.approved?.includes(i.id))
    return { ok: true, approved: yes, say: [`Approved: do exactly these, and nothing else (the service refuses changes to any other scene):`, ...yes.map(i => `  ✓ ${i.text}${i.scenes.length ? ` [${i.scenes.join(', ')}]` : ''}${i.adds ? ' (adds scenes)' : ''}`),
      ...(no.length ? ['Not approved: leave these as they are:', ...no.map(i => `  ✗ ${i.text}`)] : []), ...(r.answer ? [`Their note: "${r.answer}"`] : [])].join('\n') }
  },

  /** The request is done (or `failed`), with a line on what was done. */
  async done(summary, folder = '.', { failed = false } = {}) {
    const root = folder
    folder = workingIn(folder)
    const sync = readSync(folder), request = readRequest(folder)
    if (changedHere(folder, sync)) throw new Problem("There are changes here that aren't saved yet: push them first, so the Studio has them")
    await call(sync.server, 'POST', `/api/requests/${request.id}/done`, { code: authOf(sync), body: failed ? { ok: false, error: summary } : { ok: true, summary } })
    fs.rmSync(requestFile(folder))
    fs.rmSync(currentFile(root), { force: true })
    // (It couldn't be done: the doctor looks for anything in the way here, in case that's why.)
    const d = failed ? await diagnose(sync.server).catch(() => null) : null
    return { ok: true, say: [`Told the Studio: ${failed ? 'it stopped' : 'done'}${summary ? ` (${summary})` : ''}. Now run studio again, straight away, to take the next request: they may already have sent one.`,
      ...(d && !d.ok ? ['Checked what might be in the way here:', diagnosis(d)] : [])].join('\n') }
  },

  /**
   * Connects Claude Code to the person's Ting account: a code to enter in the Studio, signed in. With `wait`, waits
   * (up to 9 minutes) for them to allow it, then keeps the account's token on this computer.
   */
  async login({ server = DEFAULT_SERVER, wait = false, again = false } = {}) {
    server = server.replace(/\/$/, '')
    // (Another account instead: the one connected here goes, and a new code's asked for.)
    if (again && !wait) { const { [server]: _, ...rest } = readAccount(); writeAccount(rest) }
    const all = readAccount(), here = all[server] ?? {}
    if (here.token && !wait) return { ok: true, connected: true, as: here.as,
      say: `Claude Code is connected to ${here.as ? `${here.as}'s Ting account` : 'a Ting account'} on ${server}. ${SWITCH}` }
    if (!wait || !here.pending) {
      const started = await call(server, 'POST', '/api/connect', { body: { name: `Claude Code on ${os.hostname().split('.')[0]}` } })
      writeAccount({ ...all, [server]: { ...here, pending: { device: started.device, code: started.code, expires: Date.now() + started.minutes * 60e3 } } })
      if (!wait) return { ok: true, code: started.code, url: `${server}/connect?code=${started.code}`,
        say: `To connect Claude Code to your Ting account, open ${server}/connect?code=${started.code} (signed in), check the code is ${started.code}, and allow it. Then run: login --wait` }
    }
    const pending = readAccount()[server].pending
    const until = Math.min(pending.expires, Date.now() + 540e3)
    while (Date.now() < until) {
      const r = await call(server, 'GET', `/api/connect/poll?device=${pending.device}`)
      if (r.status === 'allowed') {
        const now = readAccount()
        writeAccount({ ...now, [server]: { token: r.token, account: r.account, name: r.name, ...(r.as ? { as: r.as } : {}) } })
        return { ok: true, connected: true, as: r.as, say: `Connected${r.as ? ` as ${r.as}` : ''}: Claude Code works on your Ting worlds now, and waits for what you ask in the Studio (studio).` }
      }
      await new Promise(done => setTimeout(done, 3000))
    }
    return { ok: false, say: `It wasn't allowed yet. Open ${server}/connect?code=${pending.code} and allow it, then run login --wait again (or login for a new code).` }
  },

  /** What's in the way of working for the Studio, if anything, and the one thing to fix. */
  async doctor({ server = DEFAULT_SERVER } = {}) {
    const d = await diagnose(server)
    return { ok: true, healthy: d.ok, fix: d.fix, lines: d.lines, say: diagnosis(d) }
  },

  /** Disconnects Claude Code here (to disconnect it everywhere, use the Studio: your work, Claude Code). */
  async logout({ server = DEFAULT_SERVER } = {}) {
    server = server.replace(/\/$/, '')
    const { [server]: gone, ...rest } = readAccount()
    writeAccount(rest)
    return { ok: true, say: gone ? `Disconnected here. (The Studio still lists it until you disconnect it there.)` : 'It wasn\'t connected here.' }
  },

}

module.exports = { commands, Problem }

if (require.main === module) {
  const args = process.argv.slice(2)
  const json = args.includes('--json'), force = args.includes('--force')
  const opt = name => { const i = args.indexOf(name); if (i < 0) return undefined; const v = args[i + 1]; args.splice(i, 2); return v }
  // (A world of your own, and a setting's kit, unless Ting asks for its own story's: `--after`, `--story`. `--own` is the default.)
  const wait = opt('--wait'), questOpt = opt('--quest'), folderOpt = opt('--folder'), panelOpt = opt('--panel'), fileOpt = opt('--file')
  const world = opt('--world'), after = opt('--after'), by = opt('--by'), invite = opt('--invite'), title = opt('--title'), map = opt('--map'), story = args.includes('--story')
  const [verb, ...rest] = args.filter(a => !a.startsWith('--'))
  const run = {
    worlds: () => commands.worlds(),
    kit: () => commands.kit(rest[0], rest[1] ?? '.', { own: !story, map }),
    new: () => commands.new(rest[0], { world, after, by, invite, map, title, folder: rest[1] }),
    upload: () => commands.upload(rest[0] ?? '.', { invite }),
    submit: () => commands.submit(rest[0] ?? '.'),
    open: () => commands.open(rest[0], rest[1]),
    check: () => commands.check(rest[0] ?? '.'),
    status: () => commands.status(rest[0] ?? '.'),
    pull: () => commands.pull(rest[0] ?? '.', { force }),
    push: () => commands.push(rest[0] ?? '.'),
    level: () => commands.level(rest[0] ?? '.', { quest: questOpt, progress: json ? () => {} : t => console.log(`… ${t}`) }),
    publish: () => commands.publish(rest[0] ?? '.', { original: args.includes('--original') }),
    link: () => commands.link(rest[0] ?? '.'),
    play: () => commands.play(rest[0] ?? '.'),
    // (Stopped by something: the doctor looks for what's in the way, and says it with the error.)
    studio: () => commands.studio(rest[0] ?? '.', { wait: wait ? Number(wait) : undefined })
      .catch(async e => { const d = await diagnose().catch(() => null); if (d && !d.ok) e.message += `\n${diagnosis(d)}`; throw e }),
    // (`--wait` on its own: `opt` above takes it as studio's `--wait <seconds>`, so it's read from the command line.)
    login: () => commands.login({ wait: process.argv.includes('--wait'), again: process.argv.includes('--again') }),
    logout: () => commands.logout(),
    doctor: () => commands.doctor(),
    progress: () => commands.progress(rest[0], rest.slice(1).join(' '), folderOpt ?? '.'),
    done: () => commands.done(rest.join(' '), folderOpt ?? '.', { failed: args.includes('--failed') }),
    note: () => commands.note(rest.join(' '), folderOpt ?? '.', { panel: panelOpt }),
    brief: () => commands.brief(fileOpt, rest[0] ?? folderOpt ?? '.'),
  }[verb]
  if (!run) {
    const lines = fs.readFileSync(__filename, 'utf8').split('\n').slice(1)
    console.log(lines.slice(0, lines.findIndex(l => !l.startsWith('//'))).map(l => l.slice(3)).join('\n'))
    process.exitCode = verb ? 1 : 0
  } else {
    run().then(
      r => { const { say, ...data } = r; console.log(json ? JSON.stringify(data, null, 2) : say); process.exitCode = r.ok ? 0 : 1 },
      e => { console.log(json ? JSON.stringify({ ok: false, error: e.message, problems: e.problems }) : `${e.message}${e.problems ? `\n${e.problems.map(p => `  ✗ ${p}`).join('\n')}` : ''}`); process.exitCode = 1 },
    )
  }
}

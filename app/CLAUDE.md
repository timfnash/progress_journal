# CLAUDE.md — Journal (2027)

This folder is the **new Journal**: Tim's daily app for tasks, thoughts, the Queue and progress, started 1 January 2027. The **original Progress Journal** (Notion-based) is `../index.html` and is described in `../CLAUDE.md`. Don't mix the two.

The operating manual for Tim and any agent is the Google Doc **README** in the Journal folder on Drive. Read it first; keep it in step with any change that affects how the app is used.

**IDs and addresses** (Sheet, Apps Script projects, deployments, folders, calendar) are kept out of this public repo, in the Google Doc **Journal IDs and addresses** in the Journal folder. Ask Tim for access if you need it; update it when a version or ID changes.

---

## Architecture

| Layer | Where | Notes |
|---|---|---|
| Record | Google Sheet "Journal" | Tabs: Tasks, Log, Queue, Settings. Google is the store of record. |
| Server | Apps Script project **Journal** | Web app (Google address) + library used by the API. Single `Code.gs`. |
| API | Apps Script project **Journal API** | `doPost` → `Journal.doPost`. Answers paired devices only, runs only functions listed in `API_FNS_`. Pinned to a Journal library version. |
| Screens | `journal-ui.html` in the Journal Drive folder | Served by the Journal web app's `doGet` (newest file of that name wins). |
| Home Screen app | `app/` on GitHub Pages | Same screens, calling the API. `sw.js` caches; `manifest.json` + icons. |
| Archive tool | `journal-archive.html` in the Journal folder | Laptop page at the Google address + `?view=archive`. |
| Calendar | "Journal" calendar in Zipf.me | A task given a time becomes an event there. |

Each 1 January a rollover copies the Sheet to "Journal [year]" and clears done/dropped tasks, the Log and the Queue (unfinished items stay in the archive).

## Sheet columns (short)

- **Tasks:** A Created · B Title · C Area · D Tags · E Status (proposed/open/done/dropped) · F Due · G Planned · H Order · I Repeat · J Notes · K Links · L Source · M Completed · N ID · O Star · P Start · Q Minutes · R Event ID
- **Log:** Date · Time · Minutes · Type · Area · Text · Tags · People · Links · Private · Status · Star · Edited · From
- **Queue:** Added · Title · Mode · Link · Recommended by · Area · Tags · Status · Source doc · Finished · Order · From
- **Settings:** areas in column A.

## How changes ship

**Screens** (`Index.html` source, built into two places):
1. Upload the file to the Journal folder as `journal-ui.html` (not converted to a Google type), then trash the previous copy. That makes the Google address live at once.
2. For the Home Screen app, build `app/index.html` from the same source with `__API_URL__` replaced by the API exec URL, keeping this repo's head block (theme-color, apple-touch-icon). Bump the cache name in `app/sw.js` (`journal-vN`) every release.

**Server** (`Code.gs`):
1. Edit in the Apps Script editor, save, and check the saved code matches the intended source.
2. Deploy → Manage deployments → Edit → New version → Deploy. Update the versions in the IDs note.
3. If the change adds or changes a function the app calls: add it to `API_FNS_`; in Journal API set the Journal library to the new version, save, and deploy a new API version too.

## Conventions

- Single-file screens: HTML, CSS and JS in one file. Vanilla CSS and JS, no frameworks, no build tools.
- Mobile first, iOS Safari; inputs at 16px to stop zoom; 44px touch targets where possible.
- Theme: cream `#F5F0E1`, deep green `#1F4A2E` for structure, plum `#632656` for highlights, dark brown `#2A1C12` text, font Jost. Area colours: Me green, Home burgundy, Ministry blue, Zipf purple, Khora charcoal. Don't change the theme unless asked.
- Lists share one pattern: area (and tag) filters, then Sort ▾ and Group ▾, then Select; Reorder sits on each list's heading.
- Writes go through `call()`; anything that writes must be in `WRITES` so it queues offline.

## Rules

- Agents add tasks and Log entries only as **proposed**; Tim decides.
- Never send messages or invites without asking. Link files, never copy them. Skip Private Log rows.
- The Nash.je Personal folder is off-limits.
- Don't commit to GitHub without Tim's explicit confirmation: summarise the changes, ask "Ready to commit?", use tags such as `[Write]`, `[Library]`, `[General]`.
- Never expose device keys or other secrets in code or commits.

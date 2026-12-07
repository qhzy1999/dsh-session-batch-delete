# Session batch delete

Adds **Delete session** and **Delete sessions…** to the DSH Web GUI, with confirm dialogs and a five-second restore window.

## What it does

- A red **Delete session** action in the row's `⋯` menu.
- A dialog that names the session and requires an explicit checkbox before submitting.
- The session leaves the list immediately; a five-second **Restore** notice appears in the corner.
- When the window closes, the host permanently removes that session's log directory.
- Deletion is refused while the session still has a running turn, subagent, background job, or reminder.
- A **Delete sessions…** entry below **Delete workspace** in the workspace context menu: it enters selection mode, shows checkboxes on idle session rows, and a bottom action bar with the selected count and a **Delete** button. Confirming deletes every selected session and offers one bulk restore.

## Usage

### Delete one session

1. Session row `⋯` → **Delete session**.
2. Tick "I confirm deleting this session" → **Delete**.
3. Click **Restore** within five seconds to undo; after that the cleanup is permanent.

### Batch delete sessions

1. Workspace header `⋯` (or right-click) → **Delete sessions…**.
2. Tick the checkboxes before the sessions to remove.
3. Click **Delete** in the bottom action bar, then confirm **Delete N sessions**.
4. Click **Restore** within five seconds to undo all of them. Running or pending sessions show no checkbox (they cannot be deleted).

## Storage

- Session log: `<DSH_HOME>/sessions/<workspace>/<sessionId>` (`DSH_HOME` defaults to `~/.dsh`)
- Temporary and recovery records: `<DSH_HOME>/session-delete-trash`

A cleanup may keep an archive tombstone holding only the session id, so a late task cannot reopen a deleted session. It contains no conversation content.

## Local routes

Loopback only, `POST` only:

| Route | Body |
|---|---|
| `/session-delete/delete` | `{ "sessionId": "session-…" }` |
| `/session-delete/restore` | `{ "sessionId": "session-…", "token": "…" }` |
| `/session-delete/status` | `{ "sessionId": "session-…", "token": "…" }` |

## Uninstall

Settings → Plugins → disable or remove, then fully quit and reopen DSH.

## Limits

- Only the selected session's own log directory is removed; project files, shared attachments, and subagent or fork logs are untouched.
- Not a privacy erasure tool. Back up conversations you care about.
- Single local process only; multiple DSH processes sharing one store are unsupported.

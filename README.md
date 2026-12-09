# 批量删除会话 · Session batch delete

给 DSH Web GUI 加上「删除会话」和「批量删除会话」：确认弹窗、5 秒恢复窗口、宿主端清理。
Adds **Delete session** and **Delete sessions…** to the DSH Web GUI, with confirm dialogs and a five-second restore window.

## 功能 · Features

- 会话行 `⋯` 菜单里的红色「删除会话」。
  A red **Delete session** action in the row's `⋯` menu.

- 弹窗显示会话名称，必须勾选确认才能提交。
  A dialog that names the session and requires an explicit checkbox before submitting.

- 提交后会话立刻从列表移除，右下角出现 5 秒倒计时的「恢复」按钮。
  The session leaves the list immediately; a five-second **Restore** notice appears in the corner.

- 超时后宿主永久清理该会话的日志目录。
  When the window closes, the host permanently removes that session's log directory.

- 会话还有运行中的回合、子代理、后台任务或定时提醒时拒绝删除，并提示先停止。
  Deletion is refused while the session still has a running turn, subagent, background job, or reminder.

- 工作区右键菜单「删除工作区」下方的「批量删除会话」：进入选择模式，空闲会话行前出现复选框，勾选后底部操作栏显示已选数量与「删除」，确认后逐个删除所选会话，并提供一次性批量恢复。
  A **Delete sessions…** entry below **Delete workspace** in the workspace context menu: it enters selection mode, shows checkboxes on idle session rows, and a bottom action bar with the selected count and a **Delete** button. Confirming deletes every selected session and offers one bulk restore.

## 用法 · Usage

### 删除单个会话 · Delete one session

1. 会话行 `⋯` → **删除会话**。
   Session row `⋯` → **Delete session**.
2. 勾选「我确认删除这条会话」→ **删除**。
   Tick "I confirm deleting this session" → **Delete**.
3. 5 秒内点右下角 **恢复** 可撤销；超时后清理完成，不可恢复。
   Click **Restore** within five seconds to undo; after that the cleanup is permanent.

### 批量删除会话 · Batch delete sessions

1. 工作区标题行 `⋯`（或右键）→ **批量删除会话**。
   Workspace header `⋯` (or right-click) → **Delete sessions…**.
2. 在会话行前的复选框勾选要删除的会话。
   Tick the checkboxes before the sessions to remove.
3. 点左下角操作栏的 **删除** → 勾选确认 → **删除 N 个会话**。
   Click **Delete** in the bottom action bar, then confirm **Delete N sessions**.
4. 5 秒内点右下角 **恢复** 可批量撤销；运行中或等待中的会话不显示复选框（它们本就无法删除）。
   Click **Restore** within five seconds to undo all of them. Running or pending sessions show no checkbox (they cannot be deleted).

### 会话清理中心 · Session cleanup center

1. 工作区标题行 `⋯`（或右键）→ **会话清理中心**。
   Workspace header `⋯` (or right-click) → **Session cleanup center**.
2. 面板显示会话总占用体积、按工作区的体积分布，以及按体积排序的会话列表。
   The panel shows the total session footprint, the per-workspace size breakdown, and a size-sorted session list.
3. 「智能选择」可一键选中：N 天前的会话 / 空会话 / 最大的 N 个；也可手动勾选。
   "Smart selection" picks in one click: sessions older than N days / empty sessions / the largest N; you can also tick them manually.
4. 点 **删除** 后用同一套确认弹窗与 5 秒恢复窗口完成清理。
   Click **Delete** to clean up through the same confirmation dialog and five-second restore window.

## 数据位置 · Storage

- 会话日志：`<DSH_HOME>/sessions/<workspace>/<sessionId>`（默认 `DSH_HOME` 为 `~/.dsh`）
  Session log: `<DSH_HOME>/sessions/<workspace>/<sessionId>` (`DSH_HOME` defaults to `~/.dsh`).

- 临时与恢复记录：`<DSH_HOME>/session-delete-trash`
  Temporary and recovery records: `<DSH_HOME>/session-delete-trash`

清理完成后可能保留一条只含会话 id 的归档墓碑记录，用于阻止迟到的任务重新唤起已删除会话；它不含对话正文。
A cleanup may keep an archive tombstone holding only the session id, so a late task cannot reopen a deleted session. It contains no conversation content.

## 本地接口 · Local routes

路由只接受本机回环请求，且只处理 `POST`：
Loopback only, `POST` only:

| 路由 · Route | 请求体 · Body |
|---|---|
| `/session-delete/delete` | `{ "sessionId": "session-…" }` |
| `/session-delete/restore` | `{ "sessionId": "session-…", "token": "…" }` |
| `/session-delete/status` | `{ "sessionId": "session-…", "token": "…" }` |

## 卸载 · Uninstall

设置 → 插件 → 停用或移除，然后完全退出并重新打开 DSH。
Settings → Plugins → disable or remove, then fully quit and reopen DSH.

## 边界 · Limits

- 只清理所选会话自己的日志目录；不会递归清理项目文件、共享附件、子代理或分叉日志。
  Only the selected session's own log directory is removed; project files, shared attachments, and subagent or fork logs are untouched.

- 不是隐私擦除工具，删除前请自行备份重要对话。
  Not a privacy erasure tool. Back up conversations you care about.

- 仅支持本机单进程使用；多个 DSH 进程共用同一存储不在支持范围内。
  Single local process only; multiple DSH processes sharing one store are unsupported.

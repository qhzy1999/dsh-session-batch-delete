# Session batch delete · 批量删除会话

[English](#english) | [中文](#中文)

## English

Adds **Delete session** and **Delete sessions…** to the DSH Web GUI, with confirm dialogs and a five-second restore window.

### What it does

- A red **Delete session** action in the row's `⋯` menu.
- A dialog that names the session and requires an explicit checkbox before submitting.
- The session leaves the list immediately; a five-second **Restore** notice appears in the corner.
- When the window closes, the host permanently removes that session's log directory.
- Deletion is refused while the session still has a running turn, subagent, background job, or reminder.
- A **Delete sessions…** entry below **Delete workspace** in the workspace context menu: it enters selection mode, shows checkboxes on idle session rows, and a bottom action bar with the selected count and a **Delete** button. Confirming deletes every selected session and offers one bulk restore.

### Usage

#### Delete one session

1. Session row `⋯` → **Delete session**.
2. Tick "I confirm deleting this session" → **Delete**.
3. Click **Restore** within five seconds to undo; after that the cleanup is permanent.

#### Batch delete sessions

1. Workspace header `⋯` (or right-click) → **Delete sessions…**.
2. Tick the checkboxes before the sessions to remove.
3. Click **Delete** in the bottom action bar, then confirm **Delete N sessions**.
4. Click **Restore** within five seconds to undo all of them. Running or pending sessions show no checkbox (they cannot be deleted).

### Storage

- Session log: `<DSH_HOME>/sessions/<workspace>/<sessionId>` (`DSH_HOME` defaults to `~/.dsh`)
- Temporary and recovery records: `<DSH_HOME>/session-delete-trash`

A cleanup may keep an archive tombstone holding only the session id, so a late task cannot reopen a deleted session. It contains no conversation content.

### Local routes

Loopback only, `POST` only:

| Route | Body |
|---|---|
| `/session-delete/delete` | `{ "sessionId": "session-…" }` |
| `/session-delete/restore` | `{ "sessionId": "session-…", "token": "…" }` |
| `/session-delete/status` | `{ "sessionId": "session-…", "token": "…" }` |

### Uninstall

Settings → Plugins → disable or remove, then fully quit and reopen DSH.

### Limits

- Only the selected session's own log directory is removed; project files, shared attachments, and subagent or fork logs are untouched.
- Not a privacy erasure tool. Back up conversations you care about.
- Single local process only; multiple DSH processes sharing one store are unsupported.

## 中文

给 DSH Web GUI 加上「删除会话」和「批量删除会话」：确认弹窗、5 秒恢复窗口、宿主端清理。

### 功能

- 会话行 `⋯` 菜单里的红色「删除会话」。
- 弹窗显示会话名称，必须勾选确认才能提交。
- 提交后会话立刻从列表移除，右下角出现 5 秒倒计时的「恢复」按钮。
- 倒计时结束由宿主永久清理该会话的日志目录。
- 会话还有运行中的回合、子代理、后台任务或定时提醒时拒绝删除，并提示先停止。
- 工作区右键菜单「删除工作区」下方的「批量删除会话」：进入选择模式，空闲会话行前出现复选框，勾选后底部操作栏显示已选数量与「删除」，确认后逐个删除所选会话，并提供一次性批量恢复。

### 用法

#### 删除单个会话

1. 会话行 `⋯` → **删除会话**。
2. 勾选「我确认删除这条会话」→ **删除**。
3. 5 秒内点右下角 **恢复** 可撤销；超时后清理完成，不可恢复。

#### 批量删除会话

1. 工作区标题行 `⋯`（或右键）→ **批量删除会话**。
2. 在会话行前的复选框勾选要删除的会话。
3. 点左下角操作栏的 **删除** → 勾选确认 → **删除 N 个会话**。
4. 5 秒内点右下角 **恢复** 可批量撤销；运行中或等待中的会话不显示复选框（它们本就无法删除）。

### 数据位置

- 会话日志：`<DSH_HOME>/sessions/<workspace>/<sessionId>`（默认 `DSH_HOME` 为 `~/.dsh`）
- 临时与恢复记录：`<DSH_HOME>/session-delete-trash`

清理完成后可能保留一条只含会话 id 的归档墓碑记录，用于阻止迟到的任务重新唤起已删除会话；它不含对话正文。

### 本地接口

路由只接受本机回环请求，且只处理 `POST`：

| 路由 | 请求体 |
|---|---|
| `/session-delete/delete` | `{ "sessionId": "session-…" }` |
| `/session-delete/restore` | `{ "sessionId": "session-…", "token": "…" }` |
| `/session-delete/status` | `{ "sessionId": "session-…", "token": "…" }` |

### 卸载

设置 → 插件 → 停用或移除，然后完全退出并重新打开 DSH。

### 边界

- 只清理所选会话自己的日志目录；不会递归清理项目文件、共享附件、子代理或分叉日志。
- 不是隐私擦除工具，删除前请自行备份重要对话。
- 仅支持本机单进程使用；多个 DSH 进程共用同一存储不在支持范围内。

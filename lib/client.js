window.__ModuleLoader__.load({
  id: "dsh-session-batch-delete",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    const React = require("react");
    const primitives = require("@deepseek-ai/dsh-client-ui-primitives");
    const h = React.createElement;

    /** Dictionary namespace owned by this plugin. */
    const NS = "session-delete";

    const zh = {
      "menu.delete": "删除会话",
      "dialog.title": "删除此会话？",
      "dialog.description":
        "会话将立即移出列表。5 秒内可恢复，超时后永久清理对话记录。",
      "dialog.scope": "不会删除项目文件或其他会话。",
      "dialog.unnamed": "未命名会话",
      "dialog.acknowledge": "我确认删除这条会话",
      "dialog.cancel": "取消",
      "dialog.confirm": "删除会话",
      "notice.deleted": "会话已删除",
      "notice.restored": "会话已恢复",
      "notice.restoring": "恢复中…",
      "notice.restore": "恢复 · {seconds}s",
      "notice.close": "关闭",
      "dialog.deleting": "正在删除…",
      "error.transport": "无法连接宿主进程，删除未执行。",
      "error.notFound":
        "找不到这个会话的日志（可能已经被清理）。刷新列表后应会消失。",
      "error.inUse":
        "该会话由旧版插件加载，暂时无法安全释放。请完全退出并重新打开 DSH 后再删除。",
      "error.running": "该会话仍有运行中的任务或定时提醒，请先停止相关任务。",
      "error.expired": "恢复时间已结束，会话已永久删除。",
      "error.internal": "删除失败：{message}",
      "batch.menu": "批量删除会话",
      "batch.checkbox": "选择会话",
      "batch.bar.selected": "已选 {count} 项",
      "batch.bar.delete": "删除",
      "batch.bar.cancel": "取消",
      "batch.dialog.title": "删除 {count} 个会话？",
      "batch.dialog.description":
        "这些会话将立即移出列表。5 秒内可恢复，超时后永久清理对话记录。",
      "batch.dialog.scope": "不会删除项目文件或其他会话。",
      "batch.dialog.acknowledge": "我确认删除这 {count} 个会话",
      "batch.dialog.confirm": "删除 {count} 个会话",
      "batch.notice.deleted": "已删除 {count} 个会话",
      "batch.notice.partial": "已删除 {deleted} 个，{failed} 个失败",
      "batch.notice.failed": "删除失败",
      "batch.notice.restored": "已恢复",
      "cleanup.menu": "会话清理中心",
      "cleanup.title": "会话清理中心",
      "cleanup.loading": "正在统计存储…",
      "cleanup.error": "统计失败：{message}",
      "cleanup.total": "共 {size} · {count} 个会话",
      "cleanup.byProject": "按工作区",
      "cleanup.smart": "智能选择",
      "cleanup.agePrompt": "删除 {days} 天前的会话",
      "cleanup.empty": "只选空会话",
      "cleanup.topN": "选最大的 {n} 个",
      "cleanup.clear": "清空选择",
      "cleanup.selected": "已选 {count} 项",
      "cleanup.delete": "删除",
      "cleanup.cancel": "关闭",
      "cleanup.emptyList": "没有可清理的会话",
      "cleanup.size": "大小",
    };

    const en = {
      "menu.delete": "Delete session",
      "dialog.title": "Delete this session?",
      "dialog.description":
        "The session is removed immediately. Restore it within 5 seconds before its conversation is permanently erased.",
      "dialog.scope": "Project files and other sessions will not be deleted.",
      "dialog.unnamed": "Untitled session",
      "dialog.acknowledge": "I confirm deleting this session",
      "dialog.cancel": "Cancel",
      "dialog.confirm": "Delete session",
      "notice.deleted": "Session deleted",
      "notice.restored": "Session restored",
      "notice.restoring": "Restoring…",
      "notice.restore": "Restore · {seconds}s",
      "notice.close": "Close",
      "dialog.deleting": "Deleting…",
      "error.transport":
        "Could not reach the host process; nothing was deleted.",
      "error.notFound":
        "No log found for this session (it may already be gone). It should disappear after a list refresh.",
      "error.inUse":
        "This session is still in use (open or retained). Open another session or reload the page, then try again.",
      "error.running":
        "This session has active work or scheduled reminders. Stop them before deleting.",
      "error.expired":
        "The restore window has ended. The session was permanently deleted.",
      "error.internal": "Delete failed: {message}",
      "batch.menu": "Delete sessions…",
      "batch.checkbox": "Select session",
      "batch.bar.selected": "{count} selected",
      "batch.bar.delete": "Delete",
      "batch.bar.cancel": "Cancel",
      "batch.dialog.title": "Delete {count} sessions?",
      "batch.dialog.description":
        "These sessions are removed immediately. Restore them within 5 seconds before their conversations are permanently erased.",
      "batch.dialog.scope": "Project files and other sessions will not be deleted.",
      "batch.dialog.acknowledge": "I confirm deleting these {count} sessions",
      "batch.dialog.confirm": "Delete {count} sessions",
      "batch.notice.deleted": "{count} sessions deleted",
      "batch.notice.partial": "{deleted} deleted, {failed} failed",
      "batch.notice.failed": "Nothing was deleted",
      "batch.notice.restored": "Restored",
      "cleanup.menu": "Session cleanup center",
      "cleanup.title": "Session cleanup center",
      "cleanup.loading": "Measuring storage…",
      "cleanup.error": "Measurement failed: {message}",
      "cleanup.total": "{size} · {count} sessions",
      "cleanup.byProject": "By workspace",
      "cleanup.smart": "Smart selection",
      "cleanup.agePrompt": "Delete sessions older than {days} days",
      "cleanup.empty": "Empty sessions only",
      "cleanup.topN": "Largest {n}",
      "cleanup.clear": "Clear",
      "cleanup.selected": "{count} selected",
      "cleanup.delete": "Delete",
      "cleanup.cancel": "Close",
      "cleanup.emptyList": "No sessions to clean up",
      "cleanup.size": "Size",
    };

    /** One pending deletion request shared by the menu row and the overlay dialog. */
    function createDeletionStore() {
      let state = { pending: null, notice: null };
      const listeners = new Set();
      const emit = () => {
        for (const listener of [...listeners]) listener();
      };
      return {
        getSnapshot: () => state,
        notice: (notice) => {
          state = { ...state, notice };
          emit();
        },
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        request: (sessionId, title) => {
          state = {
            ...state,
            pending: {
              sessionId,
              title: typeof title === "string" ? title : "",
            },
          };
          emit();
        },
        settle: () => {
          state = { ...state, pending: null };
          emit();
        },
      };
    }

    /**
     * Batch selection state: the selection-mode flag, the set of chosen
     * Session ids, the confirm request, the in-flight flag, and the settled
     * batch result (counts plus per-session restore tokens). Selection is
     * global across every visible Session row, not scoped to one Workspace.
     */
    function createBatchStore() {
      let state = {
        active: false,
        selected: new Set(),
        confirm: null,
        busy: false,
        result: null,
      };
      const listeners = new Set();
      const emit = () => {
        for (const listener of [...listeners]) listener();
      };
      return {
        getSnapshot: () => state,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        enter: () => {
          state = {
            active: true,
            selected: new Set(),
            confirm: null,
            busy: false,
            result: null,
          };
          emit();
        },
        exit: () => {
          state = {
            active: false,
            selected: new Set(),
            confirm: null,
            busy: false,
            result: null,
          };
          emit();
        },
        toggle: (sessionId) => {
          if (!state.active) return;
          const next = new Set(state.selected);
          if (next.has(sessionId)) next.delete(sessionId);
          else next.add(sessionId);
          state = { ...state, selected: next };
          emit();
        },
        setSelected: (ids) => {
          state = { ...state, selected: new Set(ids) };
          emit();
        },
        requestConfirm: () => {
          if (state.selected.size === 0) return;
          state = { ...state, confirm: { count: state.selected.size } };
          emit();
        },
        settleConfirm: () => {
          state = { ...state, confirm: null };
          emit();
        },
        setBusy: (busy) => {
          state = { ...state, busy };
          emit();
        },
        finish: (result) => {
          state = {
            active: false,
            selected: new Set(),
            confirm: null,
            busy: false,
            result,
          };
          emit();
        },
        clearResult: () => {
          state = { ...state, result: null };
          emit();
        },
      };
    }

    /**
     * Cleanup-center state: panel visibility, the measured storage snapshot,
     * and the panel's own selection (separate from the inline batch mode).
     */
    function createCleanupStore() {
      let state = {
        open: false,
        loading: false,
        error: null,
        data: null,
        selected: new Set(),
      };
      const listeners = new Set();
      const emit = () => {
        for (const listener of [...listeners]) listener();
      };
      return {
        getSnapshot: () => state,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        open: () => {
          state = { ...state, open: true, error: null };
          emit();
        },
        close: () => {
          state = {
            open: false,
            loading: false,
            error: null,
            data: null,
            selected: new Set(),
          };
          emit();
        },
        setLoading: (loading) => {
          state = { ...state, loading };
          emit();
        },
        setError: (error) => {
          state = { ...state, error, loading: false };
          emit();
        },
        setData: (data) => {
          state = { ...state, data, loading: false, error: null };
          emit();
        },
        toggle: (id) => {
          const next = new Set(state.selected);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          state = { ...state, selected: next };
          emit();
        },
        setSelected: (ids) => {
          state = { ...state, selected: new Set(ids) };
          emit();
        },
        clearSelected: () => {
          state = { ...state, selected: new Set() };
          emit();
        },
      };
    }

    /**
     * POST one JSON payload to this package's host route and decode the envelope.
     * The path is document-relative because the GUI is served with `<base href="./">`.
     */
    async function post(path, payload) {
      let response;
      try {
        response = await fetch(path, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {
        return {
          ok: false,
          error: { code: "transport", message: "host route unavailable" },
        };
      }
      try {
        const envelope = await response.json();
        if (
          typeof envelope === "object" &&
          envelope !== null &&
          envelope.ok === true
        ) {
          return { ok: true, value: envelope.value };
        }
        const error =
          typeof envelope === "object" && envelope !== null
            ? envelope.error
            : undefined;
        return {
          ok: false,
          error:
            typeof error === "object" && error !== null
              ? error
              : { code: "internal", message: `HTTP ${response.status}` },
        };
      } catch {
        return {
          ok: false,
          error: { code: "internal", message: `HTTP ${response.status}` },
        };
      }
    }

    /** Map one failure envelope onto localized copy. */
    function errorCopy(t, error) {
      const message = typeof error?.message === "string" ? error.message : "";
      switch (error?.code) {
        case "session/undo-expired":
          return t("error.expired");
        case "session/not-found":
          return t("error.notFound");
        case "session/in-use":
          return t("error.inUse");
        case "session/running":
          return t("error.running");
        case "transport":
          return t("error.transport");
        default:
          return t("error.internal", {
            message: message === "" ? "unknown error" : message,
          });
      }
    }

    /** Menu row: raise the confirmation request and close the row menu. */
    function DeleteSessionMenuItem(props) {
      const {
        sessionId,
        displayTitle,
        useMenuOpenState,
        requestDelete,
        usePendingDeletion,
        t,
      } = props;
      const locked = usePendingDeletion((state) => state.notice !== null);
      const [, setMenuOpen] = useMenuOpenState();
      return h(
        primitives.MenuItemButton,
        {
          danger: true,
          disabled: locked,
          separatorBefore: true,
          icon: h(primitives.IconTrashOutlineRegular, { size: 14 }),
          onSelect: () => {
            setMenuOpen(false);
            requestDelete(sessionId, displayTitle);
          },
        },
        t("menu.delete"),
      );
    }

    /** The `shell.overlay` entry: nothing while no deletion is pending. */
    function DeleteSessionDialog({
      usePendingDeletion,
      settleDeletion,
      performDelete,
      restoreDeletion,
      clearNotice,
      t,
    }) {
      const state = usePendingDeletion((state) => state);
      return h(
        React.Fragment,
        null,
        state.pending &&
          h(DeleteSessionConfirm, {
            key: state.pending.sessionId,
            request: state.pending,
            settleDeletion,
            performDelete,
            t,
          }),
        state.notice &&
          h(UndoDeletionNotice, {
            key: state.notice.token,
            request: state.notice,
            restoreDeletion,
            clearNotice,
            t,
          }),
      );
    }

    function UndoDeletionNotice({ request, restoreDeletion, clearNotice, t }) {
      const [animationDelay] = React.useState(
        () =>
          -Math.min(5000, Math.max(0, 5000 - (request.expiresAt - Date.now()))),
      );
      const [seconds, setSeconds] = React.useState(
        Math.max(0, Math.ceil((request.expiresAt - Date.now()) / 1000)),
      );
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState(null);
      const [restored, setRestored] = React.useState(false);
      React.useEffect(() => {
        const tick = () =>
          setSeconds(
            Math.max(0, Math.ceil((request.expiresAt - Date.now()) / 1000)),
          );
        const timer = setInterval(tick, 100);
        return () => clearInterval(timer);
      }, [request.expiresAt]);
      React.useEffect(() => {
        if ((!restored && seconds > 0) || busy || error) return;
        const timer = setTimeout(clearNotice, restored ? 1800 : 800);
        return () => clearTimeout(timer);
      }, [seconds, restored, busy, error]);
      const restore = async () => {
        if (busy || seconds <= 0) return;
        setBusy(true);
        const result = await restoreDeletion(request);
        setBusy(false);
        if (result.ok) setRestored(true);
        else setError(result.error);
      };
      return h(
        "div",
        {
          role: error ? "alert" : "status",
          className: "sd-notice",
          style: {
            position: "fixed",
            bottom: 20,
            right: 20,
            zIndex: 10000,
            width: 320,
            maxWidth: "calc(100vw - 40px)",
            boxSizing: "border-box",
            padding: "14px 16px",
            background: "var(--dsw-alias-bg-layer-2)",
            color: "var(--dsw-alias-label-primary)",
            borderRadius: "var(--dsw-radius-lg, 12px)",
            border: "none",
            fontFamily: "var(--dsw-font-family, inherit)",
            boxShadow: "0 4px 18px oklch(0.15 0.005 260 / 0.10)",
          },
        },
        h(
          "div",
          {
            style: {
              display: "flex",
              gap: 16,
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 13,
            },
          },
          h(
            "span",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10,
                lineHeight: 1.5,
                fontWeight: 500,
              },
            },
            h(primitives.IconTrashOutlineRegular, { size: 16 }),
            error
              ? errorCopy(t, error)
              : restored
                ? t("notice.restored")
                : t("notice.deleted"),
          ),
          !restored &&
            seconds > 0 &&
            !error &&
            h(
              "button",
              {
                type: "button",
                disabled: busy,
                onClick: restore,
                className: "sd-restore",
                style: { whiteSpace: "nowrap" },
              },
              busy ? t("notice.restoring") : t("notice.restore", { seconds }),
            ),
          error &&
            h(
              "button",
              { type: "button", onClick: clearNotice },
              t("notice.close"),
            ),
        ),
        !restored &&
          !error &&
          h(
            "div",
            {
              "aria-hidden": true,
              style: {
                height: 2,
                marginTop: 14,
                background: "var(--dsw-alias-border-l2)",
                borderRadius: 2,
                overflow: "hidden",
              },
            },
            h("div", {
              className: "sd-countdown",
              style: {
                height: "100%",
                width: "100%",
                background: "var(--dsw-alias-label-tertiary)",
                transformOrigin: "left",
                animationDelay: `${animationDelay}ms`,
              },
            }),
          ),
      );
    }

    /** One request's confirmation form; in-flight and error state die with it. */
    function DeleteSessionConfirm({
      request,
      settleDeletion,
      performDelete,
      t,
    }) {
      const [acknowledged, setAcknowledged] = React.useState(false);
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState(null);

      const close = () => {
        if (busy) return;
        settleDeletion();
      };

      const confirm = async () => {
        if (busy || !acknowledged) return;
        setBusy(true);
        setError(null);
        const result = await performDelete(request.sessionId);
        setBusy(false);
        if (result.ok) {
          settleDeletion();
          return;
        }
        setError(result.error);
      };

      const name = request.title.trim() || t("dialog.unnamed");
      const danger = "var(--session-delete-danger, oklch(0.56 0.19 27))";
      return h(
        primitives.Modal,
        {
          open: true,
          className: "session-delete-modal",
          title: t("dialog.title"),
          closeLabel: t("dialog.cancel"),
          onClose: close,
          footer: h(
            "div",
            {
              style: {
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                width: "100%",
              },
            },
            h(
              "button",
              {
                type: "button",
                className: "sd-action sd-cancel",
                disabled: busy,
                onClick: close,
              },
              t("dialog.cancel"),
            ),
            h(
              "button",
              {
                type: "button",
                className: "sd-action sd-danger",
                disabled: busy || !acknowledged,
                onClick: () => {
                  void confirm();
                },
              },
              busy ? t("dialog.deleting") : t("dialog.confirm"),
            ),
          ),
        },
        h(
          "div",
          {
            "aria-busy": busy,
            style: { display: "grid", gap: 18, maxWidth: 420 },
          },
          h(
            "div",
            {
              className: "sd-target",
              style: {
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                minWidth: 0,
              },
            },
            h(
              "span",
              { className: "sd-target-icon", "aria-hidden": true },
              h(primitives.IconTrashOutlineRegular, { size: 18 }),
            ),
            h(
              "strong",
              {
                style: {
                  fontSize: 15,
                  lineHeight: 1.5,
                  overflowWrap: "anywhere",
                  maxHeight: "6em",
                  overflowY: "auto",
                },
              },
              name,
            ),
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gap: 8,
                fontSize: 14,
                lineHeight: 1.65,
              },
            },
            h(
              "p",
              { style: { margin: 0, opacity: 0.7, fontSize: 13 } },
              t("dialog.scope"),
            ),
          ),
          h(
            "label",
            {
              className: "sd-acknowledge",
              style: {
                display: "flex",
                gap: 9,
                alignItems: "center",
                fontSize: 13,
                cursor: busy ? "default" : "pointer",
                paddingBlock: 12,
              },
            },
            h("input", {
              type: "checkbox",
              checked: acknowledged,
              disabled: busy,
              "data-modal-autofocus": true,
              style: { width: 16, height: 16, margin: 0, accentColor: danger },
              onChange: (event) => setAcknowledged(event.currentTarget.checked),
            }),
            t("dialog.acknowledge"),
          ),
          error !== null &&
            h(
              "p",
              {
                role: "alert",
                style: {
                  margin: 0,
                  color: danger,
                  fontSize: 13,
                  lineHeight: 1.6,
                  overflowWrap: "anywhere",
                },
              },
              errorCopy(t, error),
            ),
        ),
      );
    }

    /** Per-row leading checkbox; renders only while selection mode is active. */
    function BatchSelectCheckbox({
      sessionId,
      useBatchSelect,
      toggleBatchSelect,
      t,
    }) {
      const active = useBatchSelect((state) => state.active);
      const checked = useBatchSelect((state) => state.selected.has(sessionId));
      if (!active) return null;
      return h("input", {
        type: "checkbox",
        className: "sd-batch-checkbox",
        checked,
        "aria-label": t("batch.checkbox"),
        onClick: (event) => event.stopPropagation(),
        onChange: (event) => {
          event.stopPropagation();
          toggleBatchSelect(sessionId);
        },
      });
    }

    /** Fixed action bar at the bottom of the session list while selecting. */
    function BatchActionBar({
      useBatchSelect,
      exitBatch,
      requestBatchConfirm,
      t,
    }) {
      const state = useBatchSelect((state) => state);
      if (!state.active || state.confirm !== null || state.result !== null)
        return null;
      const count = state.selected.size;
      return h(
        "div",
        { className: "sd-batch-bar", role: "region", "aria-label": "batch" },
        h(
          "button",
          {
            type: "button",
            className: "sd-batch-cancel",
            disabled: state.busy,
            onClick: exitBatch,
          },
          t("batch.bar.cancel"),
        ),
        h(
          "span",
          { className: "sd-batch-count" },
          t("batch.bar.selected", { count }),
        ),
        h(
          "button",
          {
            type: "button",
            className: "sd-batch-delete",
            disabled: count === 0 || state.busy,
            onClick: requestBatchConfirm,
          },
          t("batch.bar.delete"),
        ),
      );
    }

    /** Batch confirmation dialog: the count and a single acknowledge gate. */
    function BatchConfirmDialog({
      useBatchSelect,
      settleBatchConfirm,
      performBatchDelete,
      t,
    }) {
      const confirm = useBatchSelect((state) => state.confirm);
      const busy = useBatchSelect((state) => state.busy);
      const [acknowledged, setAcknowledged] = React.useState(false);
      const [error, setError] = React.useState(null);
      const count = confirm === null ? 0 : confirm.count;
      const danger = "var(--session-delete-danger, oklch(0.56 0.19 27))";
      const close = () => {
        if (busy) return;
        settleBatchConfirm();
      };
      const run = async () => {
        if (busy || !acknowledged) return;
        setError(null);
        try {
          await performBatchDelete();
        } catch (reason) {
          setError({ code: "internal", message: String(reason) });
        }
      };
      return h(
        primitives.Modal,
        {
          open: true,
          className: "session-delete-modal",
          title: t("batch.dialog.title", { count }),
          closeLabel: t("dialog.cancel"),
          onClose: close,
          footer: h(
            "div",
            {
              style: {
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                width: "100%",
              },
            },
            h(
              "button",
              {
                type: "button",
                className: "sd-action sd-cancel",
                disabled: busy,
                onClick: close,
              },
              t("dialog.cancel"),
            ),
            h(
              "button",
              {
                type: "button",
                className: "sd-action sd-danger",
                disabled: busy || !acknowledged,
                onClick: () => {
                  void run();
                },
              },
              busy ? t("dialog.deleting") : t("batch.dialog.confirm", { count }),
            ),
          ),
        },
        h(
          "div",
          {
            "aria-busy": busy,
            style: { display: "grid", gap: 18, maxWidth: 420 },
          },
          h(
            "div",
            { className: "sd-target", style: { display: "flex", alignItems: "flex-start", gap: 12 } },
            h(
              "span",
              { className: "sd-target-icon", "aria-hidden": true },
              h(primitives.IconTrashOutlineRegular, { size: 18 }),
            ),
            h(
              "strong",
              {
                style: { fontSize: 15, lineHeight: 1.5, overflowWrap: "anywhere" },
              },
              t("batch.dialog.title", { count }),
            ),
          ),
          h(
            "div",
            { style: { display: "grid", gap: 8, fontSize: 14, lineHeight: 1.65 } },
            h(
              "p",
              { style: { margin: 0, opacity: 0.7, fontSize: 13 } },
              t("batch.dialog.description"),
            ),
            h(
              "p",
              { style: { margin: 0, opacity: 0.7, fontSize: 13 } },
              t("batch.dialog.scope"),
            ),
          ),
          h(
            "label",
            {
              className: "sd-acknowledge",
              style: {
                display: "flex",
                gap: 9,
                alignItems: "center",
                fontSize: 13,
                cursor: busy ? "default" : "pointer",
                paddingBlock: 12,
              },
            },
            h("input", {
              type: "checkbox",
              checked: acknowledged,
              disabled: busy,
              "data-modal-autofocus": true,
              style: { width: 16, height: 16, margin: 0, accentColor: danger },
              onChange: (event) => setAcknowledged(event.currentTarget.checked),
            }),
            t("batch.dialog.acknowledge", { count }),
          ),
          error !== null &&
            h(
              "p",
              {
                role: "alert",
                style: {
                  margin: 0,
                  color: danger,
                  fontSize: 13,
                  lineHeight: 1.6,
                  overflowWrap: "anywhere",
                },
              },
              errorCopy(t, error),
            ),
        ),
      );
    }

    /** Batch result notice: bulk restore within the shared 5-second window. */
    function BatchUndoNotice({ request, restoreBatch, clearBatchResult, t }) {
      const [seconds, setSeconds] = React.useState(
        () =>
          request.deleted > 0
            ? Math.max(0, Math.ceil((request.expiresAt - Date.now()) / 1000))
            : 0,
      );
      const [busy, setBusy] = React.useState(false);
      const [restored, setRestored] = React.useState(false);
      const [error, setError] = React.useState(null);
      const hasItems = request.deleted > 0;
      React.useEffect(() => {
        if (!hasItems) return undefined;
        const tick = () =>
          setSeconds(
            Math.max(0, Math.ceil((request.expiresAt - Date.now()) / 1000)),
          );
        const timer = setInterval(tick, 100);
        return () => clearInterval(timer);
      }, [request.expiresAt, hasItems]);
      React.useEffect(() => {
        if (!hasItems || (!restored && seconds > 0) || busy || error) return;
        const timer = setTimeout(clearBatchResult, restored ? 1800 : 800);
        return () => clearTimeout(timer);
      }, [seconds, restored, busy, error, hasItems]);
      const restore = async () => {
        if (busy || seconds <= 0) return;
        setBusy(true);
        const result = await restoreBatch(request);
        setBusy(false);
        if (result.ok) setRestored(true);
        else setError(result.error);
      };
      const text = !hasItems
        ? t("batch.notice.failed")
        : request.failed > 0
          ? t("batch.notice.partial", {
              deleted: request.deleted,
              failed: request.failed,
            })
          : t("batch.notice.deleted", { count: request.deleted });
      return h(
        "div",
        {
          role: error ? "alert" : "status",
          className: "sd-notice",
          style: {
            position: "fixed",
            bottom: 20,
            right: 20,
            zIndex: 10002,
            width: 340,
            maxWidth: "calc(100vw - 40px)",
            boxSizing: "border-box",
            padding: "14px 16px",
            background: "var(--dsw-alias-bg-layer-2)",
            color: "var(--dsw-alias-label-primary)",
            borderRadius: "var(--dsw-radius-lg, 12px)",
            border: "none",
            fontFamily: "var(--dsw-font-family, inherit)",
            boxShadow: "0 4px 18px oklch(0.15 0.005 260 / 0.10)",
          },
        },
        h(
          "div",
          {
            style: {
              display: "flex",
              gap: 16,
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 13,
            },
          },
          h(
            "span",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10,
                lineHeight: 1.5,
                fontWeight: 500,
              },
            },
            h(primitives.IconTrashOutlineRegular, { size: 16 }),
            error ? errorCopy(t, error) : restored ? t("batch.notice.restored") : text,
          ),
          hasItems &&
            !restored &&
            seconds > 0 &&
            !error &&
            h(
              "button",
              {
                type: "button",
                disabled: busy,
                onClick: restore,
                className: "sd-restore",
                style: { whiteSpace: "nowrap" },
              },
              busy ? t("notice.restoring") : t("notice.restore", { seconds }),
            ),
          (error || !hasItems) &&
            h(
              "button",
              { type: "button", onClick: clearBatchResult },
              t("notice.close"),
            ),
        ),
        hasItems &&
          !restored &&
          !error &&
          h(
            "div",
            {
              "aria-hidden": true,
              style: {
                height: 2,
                marginTop: 14,
                background: "var(--dsw-alias-border-l2)",
                borderRadius: 2,
                overflow: "hidden",
              },
            },
            h("div", {
              className: "sd-countdown",
              style: {
                height: "100%",
                width: "100%",
                background: "var(--dsw-alias-label-tertiary)",
                transformOrigin: "left",
              },
            }),
          ),
      );
    }

    /** All batch surfaces in one overlay entry: bar, confirm, and notice. */
    function BatchDeleteSurfaces({
      useBatchSelect,
      exitBatch,
      requestBatchConfirm,
      settleBatchConfirm,
      performBatchDelete,
      restoreBatch,
      clearBatchResult,
      t,
    }) {
      const state = useBatchSelect((state) => state);
      return h(
        React.Fragment,
        null,
        state.active &&
          h(BatchActionBar, {
            useBatchSelect,
            exitBatch,
            requestBatchConfirm,
            t,
          }),
        state.confirm !== null &&
          h(BatchConfirmDialog, {
            key: state.confirm.count,
            useBatchSelect,
            settleBatchConfirm,
            performBatchDelete,
            t,
          }),
        state.result !== null &&
          h(BatchUndoNotice, {
            key: state.result.expiresAt,
            request: state.result,
            restoreBatch,
            clearBatchResult,
            t,
          }),
      );
    }

    /** Human-readable byte size (1.2 GB / 800 MB / 12 KB). */
    function formatSize(bytes) {
      if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
      const units = ["B", "KB", "MB", "GB", "TB"];
      const i = Math.min(
        units.length - 1,
        Math.floor(Math.log(bytes) / Math.log(1024)),
      );
      const value = bytes / Math.pow(1024, i);
      return `${value >= 100 ? Math.round(value) : value.toFixed(1)} ${units[i]}`;
    }

    /**
     * The cleanup center: measured session storage, smart selection filters,
     * and a checkbox list. The delete hand-off reuses the batch confirm/undo
     * surfaces, so a cleanup deletion behaves exactly like a batch deletion.
     */
    function CleanupCenter(props) {
      const {
        useCleanup,
        closeCleanup,
        toggleCleanup,
        setCleanupSelected,
        clearCleanupSelected,
        prepareCleanupDelete,
        t,
      } = props;
      const state = useCleanup((state) => state);
      const [ageDays, setAgeDays] = React.useState(30);
      const [topN, setTopN] = React.useState(10);
      if (!state.open) return null;
      const danger = "var(--session-delete-danger, oklch(0.56 0.19 27))";
      const data = state.data;
      const sessions = data && Array.isArray(data.sessions) ? data.sessions : [];
      const now = Date.now();
      const selectByAge = () => {
        if (!data) return;
        const cutoff = now - ageDays * 86400000;
        setCleanupSelected(
          sessions.filter((s) => s.mtime < cutoff).map((s) => s.id),
        );
      };
      const selectEmpty = () => {
        if (!data) return;
        setCleanupSelected(sessions.filter((s) => s.size <= 0).map((s) => s.id));
      };
      const selectTop = () => {
        if (!data) return;
        setCleanupSelected(sessions.slice(0, topN).map((s) => s.id));
      };
      const rows = sessions.map((s) =>
        h(
          "label",
          {
            key: s.project + "/" + s.id,
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "6px 10px",
              fontSize: 12,
              cursor: "pointer",
              borderBottom: "1px solid var(--dsw-alias-border-l2)",
            },
          },
          h("input", {
            type: "checkbox",
            checked: state.selected.has(s.id),
            onChange: () => toggleCleanup(s.id),
            style: { width: 14, height: 14, margin: 0, accentColor: danger },
          }),
          h(
            "span",
            {
              style: {
                flex: 1,
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              },
            },
            `${s.id}  ·  ${s.project}`,
          ),
          h(
            "span",
            { style: { whiteSpace: "nowrap", opacity: 0.8 } },
            formatSize(s.size),
          ),
        ),
      );
      const projects =
        data && data.projects && data.projects.length > 0
          ? h(
              "div",
              { style: { display: "grid", gap: 4 } },
              h(
                "div",
                { style: { fontSize: 12, fontWeight: 600, opacity: 0.7 } },
                t("cleanup.byProject"),
              ),
              ...data.projects.slice(0, 8).map((p) =>
                h(
                  "div",
                  {
                    key: p.name,
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      fontSize: 12,
                    },
                  },
                  h(
                    "span",
                    {
                      style: {
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      },
                    },
                    p.name,
                  ),
                  h(
                    "span",
                    { style: { whiteSpace: "nowrap", opacity: 0.8 } },
                    `${formatSize(p.size)} (${p.count})`,
                  ),
                ),
              ),
            )
          : null;
      return h(
        primitives.Modal,
        {
          open: true,
          className: "session-delete-modal session-cleanup-modal",
          title: t("cleanup.title"),
          closeLabel: t("cleanup.cancel"),
          onClose: closeCleanup,
          footer: h(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
              },
            },
            h(
              "span",
              { style: { marginRight: "auto", fontSize: 13, fontWeight: 550 } },
              t("cleanup.selected", { count: state.selected.size }),
            ),
            h(
              "button",
              {
                type: "button",
                className: "sd-action sd-cancel",
                onClick: closeCleanup,
              },
              t("cleanup.cancel"),
            ),
            h(
              "button",
              {
                type: "button",
                className: "sd-action sd-danger",
                disabled: state.selected.size === 0,
                onClick: prepareCleanupDelete,
              },
              t("cleanup.delete"),
            ),
          ),
        },
        h(
          "div",
          { style: { display: "grid", gap: 14, minWidth: 0 } },
          h(
            "div",
            {
              style: {
                display: "flex",
                gap: 12,
                alignItems: "baseline",
                flexWrap: "wrap",
              },
            },
            h(
              "strong",
              { style: { fontSize: 18 } },
              data ? formatSize(data.total) : state.loading ? "…" : "—",
            ),
            h(
              "span",
              { style: { fontSize: 13, opacity: 0.7 } },
              data
                ? t("cleanup.total", {
                    size: formatSize(data.total),
                    count: data.count,
                  })
                : state.loading
                  ? t("cleanup.loading")
                  : "",
            ),
          ),
          projects,
          h(
            "div",
            { style: { display: "grid", gap: 8 } },
            h(
              "div",
              { style: { fontSize: 12, fontWeight: 600, opacity: 0.7 } },
              t("cleanup.smart"),
            ),
            h(
              "div",
              {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  alignItems: "center",
                },
              },
              h("input", {
                type: "number",
                min: 1,
                value: ageDays,
                onChange: (e) =>
                  setAgeDays(Number(e.currentTarget.value) || 1),
                style: { width: 64 },
              }),
              h(
                "button",
                { type: "button", className: "sd-smart", onClick: selectByAge },
                t("cleanup.agePrompt", { days: ageDays }),
              ),
              h(
                "button",
                { type: "button", className: "sd-smart", onClick: selectEmpty },
                t("cleanup.empty"),
              ),
              h("input", {
                type: "number",
                min: 1,
                value: topN,
                onChange: (e) => setTopN(Number(e.currentTarget.value) || 1),
                style: { width: 56 },
              }),
              h(
                "button",
                { type: "button", className: "sd-smart", onClick: selectTop },
                t("cleanup.topN", { n: topN }),
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "sd-smart",
                  onClick: clearCleanupSelected,
                },
                t("cleanup.clear"),
              ),
            ),
          ),
          h(
            "div",
            {
              style: {
                maxHeight: "42vh",
                overflowY: "auto",
                border: "1px solid var(--dsw-alias-border-l2)",
                borderRadius: 8,
              },
            },
            rows.length === 0
              ? h(
                  "div",
                  { style: { padding: 14, fontSize: 13, opacity: 0.7 } },
                  t("cleanup.emptyList"),
                )
              : rows,
          ),
          state.error
            ? h(
                "div",
                { role: "alert", style: { fontSize: 13, color: danger } },
                t("cleanup.error", {
                  message: state.error.message || "unknown error",
                }),
              )
            : null,
        ),
      );
    }

    /**
     * Client plugin body: one session-row menu entry plus its confirmation
     * overlay, and a batch selection mode (workspace menu entry + row
     * checkboxes + bottom action bar + confirm/undo overlay).
     * @param ctx - client root context.
     */
    function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register(NS, { zh, en }),
        "session-delete: dictionaries",
      );
      ctx.effect(() => {
        if (typeof document === "undefined") return () => {};
        const style = document.createElement("style");
        style.textContent = `
.sd-notice .sd-restore { background: transparent; color: var(--dsw-alias-label-primary); border: none; border-radius: var(--dsw-radius-sm, 6px); padding: 6px 10px; font: inherit; font-weight: 550; cursor: pointer; }
.sd-notice .sd-restore:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-active); }
.sd-notice button:focus-visible { outline: 2px solid var(--dsw-focus-ring-color); outline-offset: 3px; }
.sd-notice button:disabled { opacity: .5; cursor: wait; }
.sd-countdown { animation: sd-countdown-shrink 5000ms linear both; }
@keyframes sd-countdown-shrink { from { transform: scaleX(1); } to { transform: scaleX(0); } }
@media (prefers-reduced-motion: reduce) { .sd-countdown { animation: none; transform: scaleX(0); } }
.session-delete-modal { width: min(440px, calc(100vw - 32px)) !important; }
.session-delete-modal .sd-target { padding-block: 2px 6px; }
.session-delete-modal .sd-target-icon { flex: 0 0 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; color: oklch(0.56 0.19 27); background: oklch(0.56 0.19 27 / 0.09); }
.session-delete-modal .sd-target strong { padding-top: 5px; }
.session-delete-modal .sd-acknowledge { border-top: 1px solid oklch(0.55 0.008 260 / 0.18); }
.session-delete-modal .sd-action { min-width: 88px; min-height: 36px; padding: 8px 16px; border-radius: 8px; font: inherit; font-size: 13px; font-weight: 550; cursor: pointer; transition: background-color 150ms ease-out, opacity 150ms ease-out; }
.session-delete-modal .sd-cancel { background: transparent; color: inherit; border: 1px solid oklch(0.55 0.008 260 / 0.3); }
.session-delete-modal .sd-cancel:hover { background: oklch(0.55 0.008 260 / 0.09); }
.session-delete-modal .sd-danger { background: oklch(0.56 0.19 27); color: oklch(0.98 0.005 27); border: 1px solid transparent; }
.session-delete-modal .sd-danger:hover:not(:disabled) { background: oklch(0.50 0.18 27); }
.session-delete-modal .sd-action:disabled { opacity: 0.45; cursor: not-allowed; }
.session-delete-modal .sd-action:focus-visible, .session-delete-modal input:focus-visible { outline: 2px solid oklch(0.62 0.16 27); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .session-delete-modal .sd-action { transition: none; } }
.sd-batch-checkbox { width: 14px; height: 14px; margin: 0; flex: none; cursor: pointer; accent-color: var(--session-delete-danger, oklch(0.56 0.19 27)); }
.sd-batch-bar { position: fixed; bottom: 16px; left: 16px; z-index: 10001; display: flex; align-items: center; gap: 12px; padding: 10px 12px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px; box-shadow: 0 4px 18px oklch(0.15 0.005 260 / 0.12); font-family: var(--dsw-font-family, inherit); font-size: 13px; }
.sd-batch-bar .sd-batch-count { flex: 1; white-space: nowrap; font-weight: 550; }
.sd-batch-bar button { min-height: 32px; padding: 6px 14px; border-radius: 8px; font: inherit; font-size: 13px; font-weight: 550; cursor: pointer; }
.sd-batch-bar .sd-batch-cancel { background: transparent; color: inherit; border: 1px solid oklch(0.55 0.008 260 / 0.3); }
.sd-batch-bar .sd-batch-cancel:hover:not(:disabled) { background: oklch(0.55 0.008 260 / 0.09); }
.sd-batch-bar .sd-batch-delete { background: oklch(0.56 0.19 27); color: oklch(0.98 0.005 27); border: 1px solid transparent; }
.sd-batch-bar .sd-batch-delete:hover:not(:disabled) { background: oklch(0.50 0.18 27); }
.sd-batch-bar button:disabled { opacity: 0.45; cursor: not-allowed; }
.sd-batch-bar button:focus-visible { outline: 2px solid oklch(0.62 0.16 27); outline-offset: 3px; }
.session-cleanup-modal { width: min(680px, calc(100vw - 32px)) !important; }
.sd-smart { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); border: 1px solid oklch(0.55 0.008 260 / 0.25); border-radius: 6px; padding: 4px 10px; font: inherit; font-size: 12px; cursor: pointer; }
.sd-smart:hover { background: oklch(0.55 0.008 260 / 0.09); }
.session-cleanup-modal input[type="number"] { min-height: 26px; padding: 2px 6px; border: 1px solid oklch(0.55 0.008 260 / 0.3); border-radius: 6px; background: transparent; color: inherit; font: inherit; font-size: 12px; }
`;
        document.head.appendChild(style);
        return () => style.remove();
      }, "session-delete: dialog styles");

      const batchStore = createBatchStore();
      const cleanupStore = createCleanupStore();

      /** Measure session storage for the cleanup center. */
      const fetchStorage = async () => {
        cleanupStore.setLoading(true);
        const result = await post("session-delete/storage", {});
        if (result.ok) cleanupStore.setData(result.value);
        else cleanupStore.setError(result.error ?? { message: "unknown error" });
      };

      /** Hand the cleanup selection to the shared batch confirm/undo flow. */
      const prepareCleanupDelete = () => {
        const ids = [...cleanupStore.getSnapshot().selected];
        if (ids.length === 0) return;
        cleanupStore.close();
        batchStore.setSelected(ids);
        batchStore.requestConfirm();
      };

      // Workspace context menu: "批量删除会话" sits below the built-in
      // "删除工作区" (order 300). Reuses the workspace.delete trash icon.
      ctx.effect(
        () =>
          ctx.contextMenus.register({
            id: "session-delete.batch",
            target: "workspace",
            order: 400,
            resolve: () => [
              {
                id: "batch",
                label: ctx.locale.bind(NS)("batch.menu"),
                icon: { key: "workspace.delete" },
                danger: true,
                separatorBefore: false,
                run: () => {
                  batchStore.enter();
                },
              },
            ],
          }),
        "session-delete: batch menu action",
      );

      // Workspace context menu: storage-aware cleanup center.
      ctx.effect(
        () =>
          ctx.contextMenus.register({
            id: "session-delete.cleanup",
            target: "workspace",
            order: 410,
            resolve: () => [
              {
                id: "cleanup",
                label: ctx.locale.bind(NS)("cleanup.menu"),
                icon: { key: "workspace.delete" },
                danger: false,
                separatorBefore: false,
                run: () => {
                  cleanupStore.open();
                  void fetchStorage();
                },
              },
            ],
          }),
        "session-delete: cleanup menu action",
      );

      ctx.inject(["slots", "sessions", "uiWorkspace"], (scope) => {
        const store = createDeletionStore();

        const requestDelete = (sessionId, title) => {
          if (store.getSnapshot().notice) return;
          store.request(sessionId, title);
        };

        /** Delete one session with the single-delete transport recovery. */
        const deleteOne = async (sessionId) => {
          const operationId = crypto.randomUUID();
          let result = await post("session-delete/delete", {
            sessionId,
            operationId,
          });
          if (!result.ok && result.error?.code === "transport") {
            result = await post("session-delete/status", {
              sessionId,
              token: operationId,
            });
            if (result.ok && result.value.status !== "pending") {
              return {
                ok: false,
                error: {
                  code:
                    result.value.status === "gone"
                      ? "session/undo-expired"
                      : "transport",
                  message: "Deletion outcome could not be confirmed",
                },
              };
            }
          }
          return result;
        };

        const performDelete = async (sessionId) => {
          const result = await deleteOne(sessionId);
          if (result.ok) {
            if (scope.uiWorkspace.mainReference?.sessionId === sessionId)
              scope.uiWorkspace.clearMain();
            store.notice({ ...result.value, sessionId });
            store.settle();
            try {
              await scope.sessions.refresh();
            } catch {
              /* host is authoritative */
            }
          }
          return result;
        };

        const restoreDeletion = async (request) => {
          const result = await post("session-delete/restore", {
            token: request.token,
            sessionId: request.sessionId,
          });
          if (result.ok) {
            try {
              await scope.sessions.refresh();
            } catch {}
          }
          return result;
        };

        const performBatchDelete = async () => {
          const ids = [...batchStore.getSnapshot().selected];
          if (ids.length === 0) {
            batchStore.finish({ deleted: 0, failed: 0, items: [], expiresAt: 0 });
            return;
          }
          batchStore.setBusy(true);
          try {
            const items = [];
            let failed = 0;
            for (const sessionId of ids) {
              const result = await deleteOne(sessionId);
              if (result.ok) {
                items.push({
                  sessionId,
                  token: result.value.token,
                  expiresAt: result.value.expiresAt,
                });
              } else {
                failed += 1;
              }
            }
            const currentId = scope.uiWorkspace.mainReference?.sessionId;
            if (items.some((item) => item.sessionId === currentId))
              scope.uiWorkspace.clearMain();
            try {
              await scope.sessions.refresh();
            } catch {}
            const expiresAt = items.length
              ? Math.min(...items.map((item) => item.expiresAt))
              : 0;
            batchStore.finish({
              deleted: items.length,
              failed,
              items,
              expiresAt,
            });
          } catch (error) {
            batchStore.setBusy(false);
            throw error;
          }
        };

        const restoreBatch = async (request) => {
          let restored = 0;
          let failed = 0;
          for (const item of request.items) {
            const result = await post("session-delete/restore", {
              token: item.token,
              sessionId: item.sessionId,
            });
            if (result.ok) restored += 1;
            else failed += 1;
          }
          try {
            await scope.sessions.refresh();
          } catch {}
          if (failed > 0 && restored === 0) {
            return {
              ok: false,
              error: { code: "internal", message: "Restore failed" },
            };
          }
          return { ok: true, value: { restored } };
        };

        scope.slots.inject("sidebar.workspaces.session.menu.item", () => {
          try {
            return scope.slots.register(
              {
                name: "sidebar.workspaces.session.menu.item",
                id: "session-delete",
                order: 460,
                locale: NS,
                inject: () => ({
                  requestDelete,
                  hooks: { pendingDeletion: store },
                }),
              },
              DeleteSessionMenuItem,
            );
          } catch {
            return () => {};
          }
        });

        // Selection-mode checkbox in every Session row's leading cell. The
        // owner renders this seat only for idle rows, so running, pending, or
        // unread-completion rows keep their status dot instead — they cannot
        // be batch-deleted anyway.
        scope.slots.inject("sidebar.session.row.leading", () => {
          try {
            return scope.slots.register(
              {
                name: "sidebar.session.row.leading",
                id: "session-delete-batch-checkbox",
                order: 0,
                locale: NS,
                inject: () => ({
                  hooks: { batchSelect: batchStore },
                  toggleBatchSelect: batchStore.toggle,
                }),
              },
              BatchSelectCheckbox,
            );
          } catch {
            return () => {};
          }
        });

        scope.slots.inject("shell.overlay", () => {
          try {
            return scope.slots.register(
              {
                name: "shell.overlay",
                id: "session-delete-dialog",
                locale: NS,
                inject: () => ({
                  hooks: { pendingDeletion: store },
                  settleDeletion: store.settle,
                  clearNotice: () => store.notice(null),
                  restoreDeletion,
                  performDelete,
                }),
              },
              DeleteSessionDialog,
            );
          } catch {
            return () => {};
          }
        });

        scope.slots.inject("shell.overlay", () => {
          try {
            return scope.slots.register(
              {
                name: "shell.overlay",
                id: "session-delete-batch",
                locale: NS,
                inject: () => ({
                  hooks: { batchSelect: batchStore },
                  exitBatch: batchStore.exit,
                  requestBatchConfirm: batchStore.requestConfirm,
                  settleBatchConfirm: batchStore.settleConfirm,
                  performBatchDelete,
                  restoreBatch,
                  clearBatchResult: batchStore.clearResult,
                }),
              },
              BatchDeleteSurfaces,
            );
          } catch {
            return () => {};
          }
        });

        scope.slots.inject("shell.overlay", () => {
          try {
            return scope.slots.register(
              {
                name: "shell.overlay",
                id: "session-delete-cleanup",
                locale: NS,
                inject: () => ({
                  hooks: { cleanup: cleanupStore },
                  closeCleanup: cleanupStore.close,
                  toggleCleanup: cleanupStore.toggle,
                  setCleanupSelected: cleanupStore.setSelected,
                  clearCleanupSelected: cleanupStore.clearSelected,
                  prepareCleanupDelete,
                }),
              },
              CleanupCenter,
            );
          } catch {
            return () => {};
          }
        });
      });
    }

    exports.inject = ["locale", "slots", "sessions", "uiWorkspace", "contextMenus"];
    exports.apply = apply;
    return module.exports;
  },
});

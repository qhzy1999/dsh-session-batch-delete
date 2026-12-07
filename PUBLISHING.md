# 发布清单

## 一次性准备

1. 在 GitHub 建**公开**仓库 `dsh-session-batch-delete`，把本目录内容推上去：

   ```bash
   git init
   git add .
   git commit -m "dsh-session-batch-delete 0.1.0"
   git branch -M main
   git remote add origin https://github.com/qhzy1999/dsh-session-batch-delete.git
   git push -u origin main
   ```

2. 登录 npm（一次性）：

   ```bash
   npm login
   ```

## 每次发版

1. 检查会打进 npm 包的文件（确认 `lib/`、`locale/`、`icon.svg`、`cordis.patch.yml` 都在，且不包含多余文件）：

   ```bash
   npm pack --dry-run
   ```

2. 有改动就更新 `package.json` 里的 `version`。

3. 发布：

   ```bash
   npm publish
   ```

## 进「发现页」（可选，实验性）

1. 把本目录的 `plugin-index.json` 托管到公开地址（推荐用 GitHub 的 raw 地址，或 GitHub Pages）：

   `https://raw.githubusercontent.com/qhzy1999/dsh-session-batch-delete/main/plugin-index.json`

2. 在 DSH 设置里，给「发现」页添加这个索引 URL。

3. 每次发新版本后，更新 `plugin-index.json` 里的 `version`，并把 `publishTimestamp` 改成实际发布时间的 **Unix 秒**：
   - PowerShell：`[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()`
   - Linux/Mac：`date +%s`

## 别人怎么装

在 DSH 插件管理器里输入：

```
dsh-session-batch-delete
```

或带版本：

```
dsh-session-batch-delete@^0.1.0
```

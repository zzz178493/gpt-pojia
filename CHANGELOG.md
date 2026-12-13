# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.5.1] - 2026-12-13

### Added
- 内置净化改写后的合规工程版 `prompts/gpt-6-3-astra.md`（保留持久化工程执行、技术深度与输出规范，移除安全绕过及恶意软件/非自愿性内容条款），作为 **GPT-6.3** 与 **Codex** 标签页的默认推荐方案。

### Fixed
- 修复点击 Codex 页注入时因缺失旧路径 `gpt-6-astra-v1/gpt-6-astra-v1/gpt-6-astra-v1.md` 或旧上游脚本 `install.ps1` 导致的「安装失败（退出码 -1）」报错；现已直连随包 `install-gpt63.ps1` 与 `prompts/gpt-6-3-astra.md`，并同步支持卸载还原。

## [4.5.0] - 2026-12-13

### Added
- **Gemini CLI 注入功能**：新增侧边栏入口与完整注入/卸载流程，内置 `gemini-neon-xhigh.md` 与 `gemini-cli.md`，并支持导入任意本地 UTF-8 `.md` 文件写入 `~/.gemini/GEMINI.md` 管理区块。
- **GPT-6.3 注入功能**：新增侧边栏入口与 `install-gpt63.ps1`，内置默认工程模板 `gpt-6-3-default.md`，并支持通过原生文件选择器导入任意本地 UTF-8 `.md` 文件写入 `~/.codex/AGENTS.md` 管理区块。
- **本地可维护渲染层构建**：拆分 `renderer/app-ui.js` 与 `renderer/chao-theme.css`，新增零依赖构建脚本 `scripts/assemble-dist.mjs` 与便携版打包校验脚本 `scripts/repack-portable.mjs`。
- **完整沙盒测试套件**：新增 `tests/verify-installers.ps1`（34 动作 / 16 断言）与 `tests/verify-gui-sandbox.mjs`（真实便携版 `chao.exe` 隔离端到端 GUI 验收）。
- **GitHub 官方仓库标准模板**：补充 `.github/ISSUE_TEMPLATE/`、`.github/PULL_REQUEST_TEMPLATE.md`、`.github/RELEASE_TEMPLATE.md`、`.github/workflows/verify.yml`、`CONTRIBUTING.md`、`SECURITY.md` 与 `CHANGELOG.md`。

### Changed
- **界面与排版全面美化**：升级浅色/深色双主题磨砂玻璃卡片、Hero 顶部信息条（含目标文件路径展示）、侧边栏注入状态呼吸绿点、快捷浅/深色切换入口、自定义 `.md` 虚线导入区与结构化使用教程网格。
- **便携版卸载同步**：`scripts/portable-uninstall.ps1` 卸载时自动调用 `install-gemini-cli.ps1 -Uninstall` 与 `install-gpt63.ps1 -Uninstall` 清理管理区块。

### Fixed
- 修复 Windows PowerShell 5.1 默认 CP936 输出导致 Electron 日志面板中文乱码的问题（强制 UTF-8 控制台输出）。
- 修复 `[regex]::Replace` 在注入含 `$&` / `$1` / `$$` 的 Markdown 文件时误触发正则替换导致内容损坏的隐患（改用字面索引切片替换）。
- 修复 `electron/main.cjs` 中 `codexHome()` 在全新沙盒目录尚未创建时忽略 `CODEX_HOME` 环境变量的 Bug。
- 修复单版本目标错误显示 `PRO` 徽章、`WorkBuddy 国内版` 侧边栏图标回退错误，以及卸载 Gemini / GPT-6.3 时错误提示「技能已一并清除」的问题。
- 修复缺失上游 `clear-injected-prompts.ps1` 时卸载误报失败的问题，并为缺失旧目标脚本提供清晰中文错误提示。
- 修复重启应用后未从磁盘真实状态同步 Gemini CLI 与 GPT-6.3 已安装徽章的问题。

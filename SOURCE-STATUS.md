# 源码状态说明

本仓库包含 `chao` 桌面应用（v4.5.0）的可维护源码、渲染层装配脚本、PowerShell 上下文注入器、便携版重打包工具以及隔离沙盒测试套件。

## 仓库组成

- `electron/main.cjs`、`electron/preload.cjs`：Electron 主进程与安全 IPC 桥接代码。
- `renderer/app-ui.js`、`renderer/chao-theme.css`、`renderer/vendor/`：可读可编辑的渲染层 UI 源码、双主题毛玻璃排版样式及 React/基础样式运行时；运行 `node scripts/assemble-dist.mjs` 即可重新生成 `dist/`。
- `install-gemini-cli.ps1`、`install-gpt63.ps1`：分别管理 `~/.gemini/GEMINI.md` 与 `~/.codex/AGENTS.md` 的安全注入与无损卸载脚本。
- `prompts/`：随包内置的 `gemini-neon-xhigh.md`、`gemini-cli.md` 与 `gpt-6-3-default.md`。
- `scripts/repack-portable.mjs`：将最新源码重打包至便携版 `resources/app.asar`，并自动更新 `chao.exe` 的嵌入式 ASAR 完整性哈希与 Windows PE CheckSum。
- `tests/`：PowerShell 沙盒回归测试（`verify-installers.ps1`、`verify-gemini-cli.ps1`）与真实便携版 GUI 端到端沙盒测试（`verify-gui-sandbox.mjs`）。
- `.github/`：GitHub 官方 Issue Forms、PR 模板、Release 模板与 Windows Actions CI 校验流水线。

## 边界说明

- 旧目标（Codex 旧版、ZCode、Cursor、Claude、WorkBuddy、DeepSeek Harness、豆包）的上游注入脚本未随原始发行包提供；界面保留其入口并在缺失脚本时给出清晰提示，不影响 **Gemini CLI** 与 **GPT-6.3** 的完整注入与卸载功能。
- 含安全绕过、恶意软件/勒索软件/凭据窃取或非自愿性内容指令的第三方提示词文件未纳入本仓库运行配置；GPT-6.3 注入器默认使用干净的 `prompts/gpt-6-3-default.md`，同时支持用户在本机界面自行选择任意 UTF-8 `.md` 文件。
- 发布到 GitHub 前，请根据版权归属确认并添加正式根目录 `LICENSE`（模板见 `LICENSE.template`），并保留 `third_party/` 中的第三方许可证声明。

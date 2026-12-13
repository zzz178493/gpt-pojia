# Contributing to chao

感谢你对本项目的关注与贡献！请遵循以下开发与提交流程。

## 开发环境要求

- Windows 10 / 11（PowerShell 5.1+）
- Node.js 20+

## 目录约定

- `electron/`：Electron 主进程与 `preload.cjs` IPC 桥接
- `renderer/`：可编辑的 UI 逻辑（`app-ui.js`）与主题样式（`chao-theme.css`）
- `install-gemini-cli.ps1` / `install-gpt63.ps1`：全局上下文注入与无损还原脚本
- `tests/`：隔离沙盒回归测试与 GUI 端到端测试

## 提交前检查清单

1. 修改 `renderer/` 后运行 `npm run build:renderer` 重新生成 `dist/` 产物。
2. 运行语法检查：`npm run check`。
3. 运行隔离沙盒安装器测试：`npm run test:installers`。
4. 如涉及便携版资源或主进程改动，执行 `node scripts/repack-portable.mjs <便携版目录>` 与 `node tests/verify-gui-sandbox.mjs <便携版目录>` 验证真实 GUI 运行。
5. 提交 PR 时请完整填写 Pull Request 模板并附上测试结果。

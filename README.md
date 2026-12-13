<div align="center">

# GPT-6.3 & Gemini 全模型上下文注入管理工具（chao）

**面向 Windows 10/11 的 GPT-6.3、Gemini CLI、Codex、Claude Code、Cursor、DeepSeek 等全模型上下文一键配置、自定义 `.md` 注入与无损还原工具**

[![Windows](https://img.shields.io/badge/Platform-Windows%2010%2F11-0078D6?logo=windows&logoColor=white)](#快速开始)
[![Release](https://img.shields.io/github/v/release/zzz178493/gpt6.3-gemini-chao?label=Release&color=6d5dfc)](https://github.com/zzz178493/gpt6.3-gemini-chao/releases/latest)
[![Electron](https://img.shields.io/badge/Desktop-Electron-47848F?logo=electron&logoColor=white)](#项目结构)
[![CI](https://img.shields.io/github/actions/workflow/status/zzz178493/gpt6.3-gemini-chao/verify.yml?label=Windows%20CI)](https://github.com/zzz178493/gpt6.3-gemini-chao/actions)

</div>

---

## 它能做什么？

`chao` 专为本地使用 **Gemini CLI** 和 **GPT-6.3 / Codex** 的开发者设计，把原本繁琐、容易写坏配置文件的全局上下文（`GEMINI.md` / `AGENTS.md`）管理变成一键可视化操作：

- **Gemini CLI 一键注入**
  - 内置 **Gemini Neon XHigh** 与 **Gemini 通用上下文** 两套开箱即用方案。
  - 自动写入 `~/.gemini/GEMINI.md` 的独立管理区块（`<!-- chao-gemini-context:start -->`），绝不覆盖你原有的全局配置。
- **GPT-6.3 / Codex 一键注入**
  - 内置合规工程版 **GPT-6.3 Astra**（持久化工程执行、技术深度与输出规范）与 **通用默认模板**。
  - 自动写入 `~/.codex/AGENTS.md` 独立管理区块（`<!-- chao-gpt63-context:start -->`），**GPT-6.3** 与 **Codex** 标签页均开箱可用。
- **支持导入任意本地 `.md` 文件**
  - 界面内置「选择本地 .md」文件选择器，支持将你自己的任意 UTF-8 Markdown 提示词/规范文件安全注入到 Gemini CLI 或 GPT-6.3。
- **自动备份、防篡改校验与无损卸载**
  - 首次注入前自动备份原始文件并记录 SHA-256 哈希；重复注入或切换方案只更新管理区块，不产生重复内容。
  - 点击一键卸载时：若你未手工改过文件，则**逐字节还原原文件**；若你后来在区块外追加了自己的内容，则**仅移除管理区块、完整保留你的编辑**。
- **严格编码安全保护**
  - 完整保留原有 UTF-8 BOM；遇到 UTF-16 / UTF-32、非法 UTF-8、重复标记或被篡改的备份路径会自动拒绝写入，保证原文件零损坏。
  - 修复正则 `$` 元字符替换隐患，即使 Markdown 内含 `$&`、`$1`、`$$`、`$HOME` 等代码片段也能逐字无损注入。
- **现代化浅色 / 深色双主题界面**
  - 磨砂玻璃卡片排版、侧边栏实时注入绿点、顶部目标文件路径条、UTF-8 无乱码实时日志与底栏一键切换浅/深色外观。

---

## 界面预览

<table>
  <tr>
    <td align="center"><b>浅色模式 · Gemini CLI 注入</b></td>
    <td align="center"><b>深色模式 · GPT-6.3 注入</b></td>
  </tr>
  <tr>
    <td><img src="./docs/images/preview-gemini-light.png" alt="Gemini CLI 浅色界面预览" /></td>
    <td><img src="./docs/images/preview-gpt63-dark.png" alt="GPT-6.3 深色界面预览" /></td>
  </tr>
</table>

---

## 快速开始

### 方式一：下载便携版直接使用（推荐）

1. 前往 [Releases 最新版本](https://github.com/zzz178493/gpt6.3-gemini-chao/releases/latest) 下载 `CHAO_PORTABLE_v4.5.1_2026-12-13.zip`。
2. 解压到本地任意目录后双击运行 `chao.exe`。
3. 在左侧选择 **Gemini CLI** 或 **GPT-6.3**：
   - 直接选用内置方案，或点击 **「选择本地 .md」** 载入你自己的 `.md` 文件。
   - 点击 **「立即安装」**，等待绿色提示「注入成功」后重启对应 CLI / 桌面端即可生效。
4. 如需彻底卸载程序与全部管理区块，可直接点击界面卸载按钮，或双击便携版根目录下的 `卸载-便携版.bat`。

### 方式二：命令行独立运行注入脚本

```powershell
# Gemini CLI：注入内置 Gemini Neon XHigh
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gemini-cli.ps1 `
  -SourcePrompt .\prompts\gemini-neon-xhigh.md `
  -PromptLabel "Gemini Neon XHigh"

# Gemini CLI：卸载并无损还原
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gemini-cli.ps1 -Uninstall

# GPT-6.3：注入内置 GPT-6.3 Astra（合规工程版）或任意本地 UTF-8 .md 文件
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gpt63.ps1 `
  -SourcePrompt .\prompts\gpt-6-3-astra.md `
  -PromptLabel "GPT-6.3 Astra"

# GPT-6.3：卸载并无损还原
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gpt63.ps1 -Uninstall
```

---

## 项目结构

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug 反馈与功能建议表单
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── RELEASE_TEMPLATE.md     # GitHub Release 发布模板
│   └── workflows/verify.yml    # GitHub Actions Windows 自动化构建与沙盒测试
├── electron/
│   ├── main.cjs                # Electron 主进程（IPC、状态检测、UTF-8 校验、沙盒测试钩子）
│   └── preload.cjs             # contextBridge 安全桥接层
├── renderer/
│   ├── app-ui.js               # 可读可维护的渲染层 UI 源码
│   ├── chao-theme.css          # 浅色/深色毛玻璃主题与响应式排版样式
│   └── vendor/                 # React 运行时与基础设计 Token
├── dist/                       # 装配后的渲染层产物（由 scripts/assemble-dist.mjs 生成）
├── prompts/                    # 随包内置上下文模板
│   ├── gemini-neon-xhigh.md
│   ├── gemini-cli.md
│   ├── gpt-6-3-astra.md
│   └── gpt-6-3-default.md
├── scripts/
│   ├── assemble-dist.mjs       # 零依赖重建 dist/ 渲染层产物
│   ├── repack-portable.mjs     # 重打包 app.asar 并更新 chao.exe 完整性哈希与 PE CheckSum
│   ├── portable-uninstall.ps1  # 便携版零残留卸载脚本
│   └── 卸载-便携版.bat
├── tests/
│   ├── verify-installers.ps1   # Gemini CLI + GPT-6.3 隔离沙盒回归测试（34 动作 / 16 断言）
│   ├── verify-gemini-cli.ps1   # Gemini CLI 独立沙盒回归测试（17 动作 / 12 断言）
│   └── verify-gui-sandbox.mjs  # 便携版 chao.exe 隔离沙盒端到端 GUI 验收
├── install-gemini-cli.ps1      # Gemini CLI 全局上下文安装/卸载脚本
├── install-gpt63.ps1           # GPT-6.3 全局上下文安装/卸载脚本
├── docs/                       # 界面预览图与归档说明
├── third_party/                # 第三方开源许可证声明
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
└── package.json
```

---

## 本地构建与沙盒验证

```bash
# 1. 修改 renderer/ 后重建 dist/ 并进行语法检查
npm run build:renderer
npm run check

# 2. 运行隔离沙盒回归测试（仅操作临时目录，不修改真实用户配置）
npm run test:installers

# 3. 重打包便携版并运行真实 chao.exe 沙盒 GUI 端到端验收
node scripts/repack-portable.mjs <便携版目录>
node tests/verify-gui-sandbox.mjs <便携版目录>
```

---

## 安全与声明

- 所有配置读取、注入、备份与卸载均在本地完成，不上传任何用户文件或配置数据。
- 用户自行选择并导入的第三方 Markdown 文本由使用者自行审核与负责；本仓库默认不预装包含安全绕过、恶意软件或滥用指令的提示词。
- 漏洞汇报请查看 [SECURITY.md](./SECURITY.md)；第三方依赖许可证保留在 [third_party/](./third_party/) 与 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

---

**交流与反馈**：[提交 Issue](https://github.com/zzz178493/gpt6.3-gemini-chao/issues) · QQ 群 `1132887069`

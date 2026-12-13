# chao v4.5.1

## 软件界面预览

<table>
  <tr>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt6.3-gemini-chao/main/docs/images/preview-gemini-light.png" alt="Gemini CLI 浅色界面" /></td>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt6.3-gemini-chao/main/docs/images/preview-gpt63-dark.png" alt="GPT-6.3 深色界面" /></td>
  </tr>
  <tr>
    <td align="center"><sub>浅色主题 · Gemini CLI 注入</sub></td>
    <td align="center"><sub>深色主题 · GPT-6.3 Astra 注入</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt6.3-gemini-chao/main/docs/images/preview-tutorial-light.png" alt="内置使用教程" /></td>
    <td width="50%" align="center"><img src="https://raw.githubusercontent.com/zzz178493/gpt6.3-gemini-chao/main/docs/images/preview-profile-dark.png" alt="个人中心深色模式" /></td>
  </tr>
  <tr>
    <td align="center"><sub>内置使用教程</sub></td>
    <td align="center"><sub>个人中心与外观偏好</sub></td>
  </tr>
</table>

## 本次更新亮点

- **新增 Gemini CLI 注入功能**：支持随包内置 `Gemini Neon XHigh` 与 `Gemini 通用上下文`，同时支持导入任意本地 UTF-8 `.md` 文件安全写入 `~/.gemini/GEMINI.md` 独立管理区块。
- **新增 GPT-6.3 注入功能（含合规工程版 Astra）**：内置净化改写后的 `gpt-6-3-astra.md`（保留持久化工程执行与输出规范，移除安全绕过/恶意软件/非自愿性条款）与默认模板，并支持通过原生文件选择器导入任意本地 UTF-8 `.md` 文件写入 `~/.codex/AGENTS.md` 管理区块。
- **修复 Codex 页「找不到 V5 提示词文件」报错**：Codex 页默认直连随包 `install-gpt63.ps1` + `prompts/gpt-6-3-astra.md`，开箱即用、零缺失报错。
- **全面美化浅色 / 深色双主题排版**：新增磨砂玻璃 Hero 顶部栏（实时显示目标文件路径与注入徽章）、侧边栏状态绿点、快捷主题切换、虚线 `.md` 文件导入卡片与结构化使用教程。
- **修复多项底层 Bug**：
  - 修复 PowerShell 中文日志乱码（强制 UTF-8 输出）。
  - 修复含 `$&` / `$1` / `$$` 的 Markdown 注入时正则替换损坏文本的隐患。
  - 修复 `CODEX_HOME` 指向全新未创建目录时状态目录回退异常。
  - 修复单版本目标错误显示 `PRO` 徽章、缺失清理脚本导致卸载报错等问题。

## 沙盒验证摘要

- PowerShell 隔离安装器测试：`verify-installers.ps1` **34 动作 / 16 断言全部 PASS**；`verify-gemini-cli.ps1` **17 动作 / 12 断言全部 PASS**。
- 便携版真实 `chao.exe` 端到端 GUI 沙盒测试：`verify-gui-sandbox.mjs` **全部 PASS**（覆盖浅色/深色主题、Gemini CLI 与 GPT-6.3 点击注入、磁盘内容校验与一键卸载还原）。

## 校验和（SHA-256）

发布前请填入当前构建产物的实际 SHA-256（见 `PACKAGE-DELIVERY.txt`）：

| 文件 | SHA-256 |
| :--- | :--- |
| `CHAO_PORTABLE_v4.5.1_win64.zip` | `509f12044852412699b1e1e1d788ba60a55396e872e819173ed6620f3b9474e2` |

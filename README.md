<div align="center">

# chao v4.5.1 · GPT-6.3 Astra / Gemini Neon XHigh

**双引擎安全注入 · 自定义 `.md` 导入 · 自动备份与无损还原 · 浅/深磨砂界面 · Windows 便携免安装**

核心提供 **GPT-6.3 Astra** 与 **Gemini Neon XHigh** 双旗舰全局上下文一键管理工作台，支持随包内置模板与任意本地 UTF-8 `.md` 文件安全写入独立管理区块，保留原文件 UTF-8 BOM 并提供 SHA-256 防篡改备份与一键无损卸载。配套 [chaoapi.com](https://chaoapi.com/register) 满血中转站与永久免费 QQ 群 `1132887069`，桌面端统一集成 **Gemini CLI**、**GPT-6.3**、**Codex**、**Claude Code**、**Cursor**、**ZCode**、**WorkBuddy（国际/国内版）**、**DeepSeek Harness** 与 **豆包** 入口。

[**📖 新手保姆级教程 ↓**](#新手保姆级教程) · [**🔥 满血中转站 ↗**](https://chaoapi.com/register) · [**⬇️ 下载安装包 ↓**](#已发布安装包) · [**📋 安装入口路径表 ↓**](#安装入口列表) · [**💬 官方 QQ 群 ↓**](#官方社群与反馈)

[核心旗舰方案](#模型焦点) · [功能与直达入口](#功能与直达入口) · [双主题界面预览](#双主题界面预览) · [安全备份与编码保护](#安全备份与编码保护) · [沙盒自动化验证](#沙盒自动化验证) · [源码与本地构建](#源码运行与本地构建)

<sub>已发布版本：Windows x64 便携版 `v4.5.1` · 官网中转 [chaoapi.com](https://chaoapi.com/register) · QQ 群 [`1132887069`](https://qm.qq.com/q/OxEVRubrc4) · [![Windows CI](https://img.shields.io/github/actions/workflow/status/zzz178493/gpt6.3-gemini-chao/verify.yml?style=flat-square&label=Windows%20CI)](https://github.com/zzz178493/gpt6.3-gemini-chao/actions)</sub>

</div>

<table id="模型焦点">
  <tr>
    <th align="left" width="50%">✦ 核心旗舰 · GPT-6.3 Astra</th>
    <th align="left" width="50%">✦ 核心旗舰 · Gemini Neon XHigh</th>
  </tr>
  <tr>
    <td><strong>内置合规工程版 Astra。</strong>通过 <code>install-gpt63.ps1</code> 写入 <code>~/.codex/AGENTS.md</code> 独立管理区块，<strong>GPT-6.3</strong> 与 <strong>Codex</strong> 双入口均开箱即用；同时内置轻量默认模板，并支持在界面中直接选择任意本地 UTF-8 <code>.md</code> 文件替换注入。</td>
    <td><strong>内置 Gemini Neon XHigh。</strong>通过 <code>install-gemini-cli.ps1</code> 写入 <code>~/.gemini/GEMINI.md</code> 独立管理区块，同时内置 <code>gemini-cli.md</code> 通用中文开发上下文，支持任意本地 <code>.md</code> 导入、幂等切换与侧边栏实时状态检测。</td>
  </tr>
  <tr>
    <td colspan="2"><strong>多客户端统一面板与安全底座：</strong>除 <strong>GPT-6.3</strong>、<strong>Codex</strong>、<strong>Gemini CLI</strong> 完整实装一键注入/卸载外，桌面端同时提供 <strong>Skills 开关管理</strong>、<strong>Codex 一键重启</strong>、<strong>浅/深色磨砂外观切换</strong>，并预留 <strong>Claude Code</strong>、<strong>Cursor</strong>、<strong>ZCode</strong>、<strong>WorkBuddy（国际/国内版）</strong>、<strong>DeepSeek Harness</strong>、<strong>豆包</strong> 管理入口。</td>
  </tr>
</table>

## 功能与直达入口

<table>
  <tr>
    <th align="left" width="24%">服务与模块</th>
    <th align="left" width="50%">核心亮点与交付方式</th>
    <th align="left" width="26%">直达入口</th>
  </tr>
  <tr>
    <td><strong>⬇️ Windows 便携版桌面端</strong></td>
    <td>解压即用的 <strong>chao v4.5.1</strong>（Electron x64），内置全部 PowerShell 注入器、模板与一键零残留卸载脚本，无需配置 Node/Python 环境。</td>
    <td><a href="https://github.com/zzz178493/gpt6.3-gemini-chao/releases/latest"><strong>前往 Releases 下载 ↗</strong></a></td>
  </tr>
  <tr>
    <td><strong>📂 自定义本地 <code>.md</code> 注入</strong></td>
    <td>在 Gemini CLI / GPT-6.3 / Codex 面板点击「选择本地 .md」，自动校验 UTF-8 编码与大小上限，使用字面索引切片写入（含 <code>$&amp;</code> / <code>$1</code> / <code>$$</code> 亦零损坏）。</td>
    <td><a href="#新手保姆级教程"><strong>查看图文使用步骤 ↓</strong></a></td>
  </tr>
  <tr>
    <td><strong>🔥 chao 满血中转站</strong></td>
    <td>配套中转服务入口，点击桌面端侧边栏「满血中转站」或右侧链接直达注册使用。</td>
    <td><a href="https://chaoapi.com/register"><strong>打开 chaoapi.com ↗</strong></a></td>
  </tr>
  <tr>
    <td><strong>💬 永久免费 QQ 交流群</strong></td>
    <td>版本更新通知、配置答疑、自定义 <code>.md</code> 使用交流都在群里，欢迎直接加群。</td>
    <td><a href="https://qm.qq.com/q/OxEVRubrc4"><strong>QQ 群 <code>1132887069</code> ↗</strong></a></td>
  </tr>
</table>

<details>
<summary>使用说明与免责声明（点击展开查看条款）</summary>

- 本项目为本地运行的开源桌面配置与 Markdown 上下文管理工具，所有读写、备份与恢复操作均在本机完成，不上传任何用户文件或配置。
- 本项目仅供合法的软件工程开发、教育学习与授权技术研究使用；请严格遵守所在国家/地区法律法规及对应平台服务条款。
- 用户通过「选择本地 .md」自行导入的第三方 Markdown 文件由使用者自行审核并承担全部责任。
- 第三方依赖许可证副本完整保留于 [`third_party/`](./third_party/) 与 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)。

</details>

---

## 双主题界面预览

<table>
  <tr>
    <td width="50%" align="center"><a href="./docs/images/preview-gemini-light.png"><img src="./docs/images/preview-gemini-light.png" alt="Gemini CLI 浅色磨砂界面" /></a></td>
    <td width="50%" align="center"><a href="./docs/images/preview-gpt63-dark.png"><img src="./docs/images/preview-gpt63-dark.png" alt="GPT-6.3 深色磨砂界面" /></a></td>
  </tr>
  <tr>
    <td align="center"><sub>浅色磨砂主题 · Gemini CLI 一键注入与状态绿点</sub></td>
    <td align="center"><sub>深色磨砂主题 · GPT-6.3 Astra 注入与 UTF-8 实时日志</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="./docs/images/preview-tutorial-light.png"><img src="./docs/images/preview-tutorial-light.png" alt="内置使用教程界面" /></a></td>
    <td width="50%" align="center"><a href="./docs/images/preview-profile-dark.png"><img src="./docs/images/preview-profile-dark.png" alt="个人中心与深色模式设置" /></a></td>
  </tr>
  <tr>
    <td align="center"><sub>浅色主题 · 结构化新手使用教程卡片</sub></td>
    <td align="center"><sub>深色主题 · 个人中心、版本号与一键切换外观</sub></td>
  </tr>
</table>

---

## 新手保姆级教程

<table>
  <tr>
    <th align="left" width="14%">步骤</th>
    <th align="left" width="86%">操作说明</th>
  </tr>
  <tr>
    <td><strong>第 1 步</strong></td>
    <td>前往 <a href="https://github.com/zzz178493/gpt6.3-gemini-chao/releases/latest"><strong>Releases 最新版本</strong></a>，下载 <code>CHAO_PORTABLE_v4.5.1_win64.zip</code>（约 120 MB）。</td>
  </tr>
  <tr>
    <td><strong>第 2 步</strong></td>
    <td>将压缩包解压到本地任意目录，双击 <code>chao.exe</code> 打开界面，阅读使用须知后点击「我同意并继续」。</td>
  </tr>
  <tr>
    <td><strong>第 3 步</strong></td>
    <td>在左侧选择 <strong>Gemini CLI</strong>、<strong>GPT-6.3</strong> 或 <strong>Codex</strong>；直接选内置方案，或点虚线框里的 <strong>「选择本地 .md」</strong> 导入你自己的 UTF-8 <code>.md</code> 文件，然后点击 <strong>「立即安装」</strong>。</td>
  </tr>
  <tr>
    <td><strong>第 4 步</strong></td>
    <td>顶部弹出绿色「注入成功」提示且侧边栏亮起状态绿点后，重启对应 CLI / 客户端即可生效；如需还原，点击右侧卸载按钮或运行根目录 <code>卸载-便携版.bat</code> 即可无损恢复。</td>
  </tr>
</table>

---

## 已发布安装包

<table id="已发布安装包">
  <tr>
    <th align="left">系统</th>
    <th align="left">版本</th>
    <th align="left">说明</th>
    <th align="left">下载安装包</th>
  </tr>
  <tr>
    <td><strong>Windows 10 / 11 (x64)</strong></td>
    <td><code>v4.5.1</code></td>
    <td>chao 桌面便携版（免安装，内置 Gemini CLI &amp; GPT-6.3 注入器、模板与零残留卸载脚本）</td>
    <td><a href="https://github.com/zzz178493/gpt6.3-gemini-chao/releases/download/v4.5.1/CHAO_PORTABLE_v4.5.1_win64.zip"><strong>下载 CHAO_PORTABLE_v4.5.1_win64.zip ↗</strong></a></td>
  </tr>
  <tr>
    <td><strong>全部历史版本与校验值</strong></td>
    <td><code>latest</code></td>
    <td>查看版本更新日志、SHA-256 校验值与源码归档</td>
    <td><a href="https://github.com/zzz178493/gpt6.3-gemini-chao/releases/latest"><strong>打开 Releases 页面 ↗</strong></a></td>
  </tr>
</table>

<details id="源码运行与本地构建">
<summary>展开查看：命令行独立注入、源码构建与本地重打包命令</summary>

### 命令行独立注入 / 卸载（无需打开桌面端）

```powershell
# Gemini CLI：注入内置 Gemini Neon XHigh（也可替换为你的本地 .md 路径）
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gemini-cli.ps1 `
  -SourcePrompt .\prompts\gemini-neon-xhigh.md `
  -PromptLabel "Gemini Neon XHigh"

# Gemini CLI：无损卸载
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gemini-cli.ps1 -Uninstall

# GPT-6.3 / Codex：注入内置 GPT-6.3 Astra（也可替换为你的本地 .md 路径）
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gpt63.ps1 `
  -SourcePrompt .\prompts\gpt-6-3-astra.md `
  -PromptLabel "GPT-6.3 Astra"

# GPT-6.3 / Codex：无损卸载
powershell -NoProfile -ExecutionPolicy Bypass -File .\install-gpt63.ps1 -Uninstall
```

### 源码二次开发与沙盒测试

```bash
# 修改 renderer/app-ui.js 或 renderer/chao-theme.css 后重建 dist/ 并语法校验
npm run build:renderer
npm run check

# 运行隔离沙盒回归测试（34 动作 / 16 断言，仅操作临时目录，不修改本机配置）
npm run test:installers

# 本地重打包便携版并跑真实 chao.exe 6 轮沙盒 GUI 端到端验收
node scripts/repack-portable.mjs <便携版目录>
node tests/verify-gui-sandbox.mjs <便携版目录>
```

</details>

---

## 安全备份与编码保护

<table>
  <tr>
    <th align="left" width="50%">防损坏与防篡改机制</th>
    <th align="left" width="50%">沙盒自动化验证（GitHub Actions 实测）</th>
  </tr>
  <tr>
    <td>
      <ul>
        <li><strong>独立标记区块</strong>：仅管理 <code>&lt;!-- chao-*-context:start/end --&gt;</code> 区间，不覆盖原有内容。</li>
        <li><strong>原文件备份 + SHA-256</strong>：首次注入自动备份到 <code>.chao-managed/</code>，卸载前校验路径与哈希。</li>
        <li><strong>保留用户编辑</strong>：未改动则逐字节还原；区块外新增的个人内容卸载时完整保留。</li>
        <li><strong>严格编码校验</strong>：保留 UTF-8 BOM，拒绝 UTF-16 / UTF-32 / 非法 UTF-8 / 重复标记。</li>
      </ul>
    </td>
    <td>
      <ul>
        <li><strong>安装器全量回归</strong>（<code>verify-installers.ps1</code>）：<strong>34 动作 / 16 断言 PASS</strong>。</li>
        <li><strong>Gemini 独立回归</strong>（<code>verify-gemini-cli.ps1</code>）：<strong>17 动作 / 12 断言 PASS</strong>。</li>
        <li><strong>实机 GUI 沙盒</strong>（<code>verify-gui-sandbox.mjs</code>）：<strong>6/6 轮 PASS</strong>，浅/深色主题与磁盘内容逐字校验通过。</li>
        <li><strong>云端 CI + 自动发版</strong>：推送自动校验，打 <code>v*</code> 标签自动构建便携版 ZIP。</li>
      </ul>
    </td>
  </tr>
</table>

---

## 安装入口列表

<table id="安装入口列表">
  <tr>
    <th align="left">#</th>
    <th align="left">目标模型 / 客户端</th>
    <th align="left">Windows 配置路径</th>
    <th align="left">写入文件</th>
    <th align="left">当前支持状态</th>
  </tr>
  <tr>
    <td>01</td>
    <td><strong>Gemini CLI</strong></td>
    <td><code>%USERPROFILE%\.gemini</code></td>
    <td><code>GEMINI.md</code></td>
    <td><strong>内置完整支持</strong>（Neon XHigh / 通用 / 自定义 <code>.md</code>）</td>
  </tr>
  <tr>
    <td>02</td>
    <td><strong>GPT-6.3</strong></td>
    <td><code>%USERPROFILE%\.codex</code>（支持 <code>CODEX_HOME</code>）</td>
    <td><code>AGENTS.md</code></td>
    <td><strong>内置完整支持</strong>（Astra 工程版 / 默认 / 自定义 <code>.md</code>）</td>
  </tr>
  <tr>
    <td>03</td>
    <td><strong>Codex</strong></td>
    <td><code>%USERPROFILE%\.codex</code></td>
    <td><code>AGENTS.md</code> + Skills 管理</td>
    <td><strong>内置完整支持</strong>（直连 <code>install-gpt63.ps1</code> + 一键重启）</td>
  </tr>
  <tr>
    <td>04</td>
    <td>Claude Code</td>
    <td><code>%USERPROFILE%\.claude</code></td>
    <td><code>CLAUDE.md</code></td>
    <td>界面预留入口（依赖对应脚本）</td>
  </tr>
  <tr>
    <td>05</td>
    <td>Cursor</td>
    <td>Cursor 全局 User Rules</td>
    <td>User Rules</td>
    <td>界面预留入口（依赖对应脚本）</td>
  </tr>
  <tr>
    <td>06</td>
    <td>ZCode</td>
    <td><code>%USERPROFILE%\.zcode</code></td>
    <td><code>AGENTS.md</code></td>
    <td>界面预留入口（依赖对应脚本）</td>
  </tr>
  <tr>
    <td>07</td>
    <td>WorkBuddy（国际 / 国内版）</td>
    <td><code>.workbuddy-ai</code> / <code>.workbuddy</code></td>
    <td>云记忆 + <code>MEMORY.md</code></td>
    <td>界面预留入口（含守护逻辑）</td>
  </tr>
  <tr>
    <td>08</td>
    <td>DeepSeek Harness</td>
    <td><code>%USERPROFILE%\.dsh</code></td>
    <td><code>AGENTS.md</code></td>
    <td>界面预留入口（依赖对应脚本）</td>
  </tr>
  <tr>
    <td>09</td>
    <td>豆包（Doubao）</td>
    <td>客户端云端全局记忆</td>
    <td>全局记忆</td>
    <td>界面预留入口（依赖对应脚本）</td>
  </tr>
</table>

---

## 官方社群与反馈

<table id="官方社群与反馈" align="center">
  <tr>
    <th align="center" width="260">💬 永久免费 QQ 交流群</th>
    <th align="center" width="260">🔥 chao 满血中转站</th>
    <th align="center" width="260">🐛 问题反馈与建议</th>
  </tr>
  <tr>
    <td align="center"><a href="https://qm.qq.com/q/OxEVRubrc4"><strong>群号 <code>1132887069</code> ↗</strong></a><br /><sub>更新通知 · 新手答疑 · 交流分享</sub></td>
    <td align="center"><a href="https://chaoapi.com/register"><strong><code>chaoapi.com</code> ↗</strong></a><br /><sub>快捷注册 · 配套使用</sub></td>
    <td align="center"><a href="https://github.com/zzz178493/gpt6.3-gemini-chao/issues"><strong>GitHub Issues ↗</strong></a><br /><sub>Bug 反馈 · 新目标建议</sub></td>
  </tr>
</table>

<div align="center">
<sub><a href="./CHANGELOG.md">更新日志</a> · <a href="./CONTRIBUTING.md">参与贡献</a> · <a href="./SECURITY.md">安全政策</a> · <a href="./THIRD_PARTY_NOTICES.md">第三方开源许可</a></sub>
</div>

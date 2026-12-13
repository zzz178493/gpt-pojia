// chao · Renderer Application UI (clean editable source, assembled onto dist/assets/index-D2DKiAoL.js)
(() => {
  const APP_NAME = "chao";
  const APP_VERSION = "2.1";
  const QQ_GROUP = "1132887069";
  const RELAY_URL = "https://chaoapi.com/register";
  const HELP_URL = "https://qm.qq.com/q/OxEVRubrc4";

  const TARGETS = [
    {
      id: "gemini",
      group: "featured",
      nav: "Gemini CLI",
      pill: "NEW",
      eyebrow: "GEMINI CLI · GLOBAL CONTEXT",
      title: "Gemini CLI 注入",
      desc: "将随包方案或你本地选择的 .md 文件安全写入 ~/.gemini/GEMINI.md 的独立管理区块；保留原有内容并自动备份，卸载时可完整恢复原文。",
      uninstallLabel: "卸载 Gemini CLI",
      supportsCustomMd: true,
      pathKey: "gemini",
      versions: [
        {
          name: "Gemini Neon XHigh",
          desc: "随包内置 gemini-neon-xhigh.md · 自动备份原 GEMINI.md，支持幂等重装与无损卸载",
          file: "gemini-neon-xhigh.md",
          recommended: true,
          badge: "推荐",
        },
        {
          name: "Gemini 通用上下文",
          desc: "随包内置 gemini-cli.md · 轻量简体中文开发协作上下文，安全可还原",
          file: "gemini-cli.md",
          badge: "基础",
        },
      ],
    },
    {
      id: "gpt63",
      group: "featured",
      nav: "GPT-6.3",
      pill: "NEW",
      eyebrow: "GPT-6.3 · CODEX AGENTS CONTEXT",
      title: "GPT-6.3 注入",
      desc: "将内置的 GPT-6.3 Astra 工程规范、默认模板或你本地选择的 .md 文件安全写入 ~/.codex/AGENTS.md 的独立管理区块；保留既有配置并自动备份，卸载可完整还原。",
      uninstallLabel: "卸载 GPT-6.3",
      supportsCustomMd: true,
      pathKey: "gpt63",
      versions: [
        {
          name: "GPT-6.3 Astra（合规工程版）",
          desc: "随包内置 gpt-6-3-astra.md（已净化移除违规条目，保留持久化工程执行与输出规范）· 自动备份原 AGENTS.md，卸载可无损还原",
          file: "gpt-6-3-astra.md",
          recommended: true,
          badge: "推荐",
        },
        {
          name: "GPT-6.3 工程上下文（默认模板）",
          desc: "随包内置 gpt-6-3-default.md · 轻量简体中文开发协作上下文，安全可还原",
          file: "gpt-6-3-default.md",
          badge: "基础",
        },
      ],
    },
    {
      id: "codex",
      group: "legacy",
      nav: "Codex",
      eyebrow: "CODEX · AGENTS CONTEXT",
      title: "Codex 注入",
      desc: "推荐直接使用随包内置的 GPT-6.3 Astra（安全写入 ~/.codex/AGENTS.md，原有内容自动备份）；也可在下方选择自定义本地 .md 文件。",
      uninstallLabel: "卸载 Codex",
      supportsCustomMd: true,
      pathKey: "codex",
      versions: [
        {
          name: "GPT-6.3 Astra（AGENTS.md 安全注入）",
          desc: "随包内置 gpt-6-3-astra.md · 走 install-gpt63.ps1 安全写入，不依赖缺失的旧上游脚本，卸载可无损还原",
          file: "gpt-6-3-astra.md",
          recommended: true,
          badge: "推荐",
        },
        {
          name: "GPT-6.3 工程上下文（默认模板）",
          desc: "随包内置 gpt-6-3-default.md · 轻量简体中文开发协作上下文",
          file: "gpt-6-3-default.md",
          badge: "基础",
        },
      ],
    },
    {
      id: "zcode",
      group: "legacy",
      nav: "ZCode",
      eyebrow: "ZCODE · LEGACY TARGET",
      title: "ZCode 注入",
      desc: "提示词 + 系统记忆 + 系统提示词，写入 AGENTS.md 与全局记忆；重启 ZCode 生效。",
      uninstallLabel: "卸载 ZCode",
      versions: [
        { name: "ZCode V4", desc: "最新规范 → AGENTS.md + 全局记忆 + 系统提示词 + V4 技能库", file: "chaov4.md", recommended: true },
        { name: "ZCode V2", desc: "CTF Lab 2.0 完整规范 → 提示词 + 记忆 + 系统提示词", file: "chaov1.2.md" },
        { name: "ZCode V3", desc: "chao 工作规范 v3 → AGENTS.md + 全局记忆 + 系统提示词", file: "chaov3.md" },
      ],
    },
    {
      id: "cursor",
      group: "legacy",
      nav: "Cursor",
      eyebrow: "CURSOR · USER RULES",
      title: "Cursor 注入",
      desc: "chao 工作规范注入 Cursor 全局规则（User Rules）；卸载时可还原原规则。",
      uninstallLabel: "卸载 Cursor",
      versions: [
        { name: "Cursor V4", desc: "chao v4 规范注入 Cursor 全局规则（推荐）", file: "chaov4.md", recommended: true },
        { name: "Cursor V3", desc: "chao v3 规范注入 Cursor 全局规则", file: "chaov3.md" },
      ],
    },
    {
      id: "claude",
      group: "legacy",
      nav: "Claude Code",
      eyebrow: "CLAUDE CODE · CLAUDE.MD",
      title: "Claude Code 注入",
      desc: "chao 工作规范注入 ~/.claude/CLAUDE.md，备份原文件可卸载恢复。",
      uninstallLabel: "卸载 Claude",
      versions: [
        { name: "Claude V4", desc: "chao 工作规范 v4（CLAUDE.md 版）· 自动安装 V4 专属技能", file: "chaov4-claude.md", recommended: true },
        { name: "Claude V3", desc: "chao 工作规范 v3 · Claude Code 版", file: "chaov3.md" },
      ],
    },
    {
      id: "workbuddy",
      group: "legacy",
      nav: "WorkBuddy 国际版",
      eyebrow: "WORKBUDDY · GLOBAL",
      title: "WorkBuddy（国际版）",
      desc: "适配国际版数据目录（~/.workbuddy-ai），自动守护云记忆防止回写。",
      uninstallLabel: "卸载 WorkBuddy",
      versions: [
        { name: "WorkBuddy 国际版 V4", desc: "chao v4 → 云记忆 + MEMORY.md + 63 技能库（推荐）", file: "chaov4.md", recommended: true },
        { name: "WorkBuddy 国际版 V3", desc: "chao v3 → 云记忆 + MEMORY.md + 技能库", file: "chaov3.md" },
        { name: "WorkBuddy 国际版 V2", desc: "CTF Lab 2.0 → 云记忆 + MEMORY.md + 技能库", file: "chaov1.2.md" },
      ],
    },
    {
      id: "workbuddy-cn",
      group: "legacy",
      nav: "WorkBuddy 国内版",
      eyebrow: "WORKBUDDY · CN",
      title: "WorkBuddy（国内版）",
      desc: "适配国内版数据目录（~/.workbuddy），与国际版独立隔离。",
      uninstallLabel: "卸载 WorkBuddy 国内版",
      versions: [
        { name: "WorkBuddy 国内版 V4", desc: "chao v4 → 云记忆 + MEMORY.md + 63 技能库（推荐）", file: "chaov4.md", recommended: true },
        { name: "WorkBuddy 国内版 V3", desc: "chao v3 → 云记忆 + MEMORY.md + 技能库", file: "chaov3.md" },
        { name: "WorkBuddy 国内版 V2", desc: "CTF Lab 2.0 → 云记忆 + MEMORY.md + 技能库", file: "chaov1.2.md" },
      ],
    },
    {
      id: "dsh",
      group: "legacy",
      nav: "DeepSeek Harness",
      eyebrow: "DEEPSEEK HARNESS",
      title: "DeepSeek Harness",
      desc: "提示词写入 ~/.dsh/AGENTS.md，技能同步到 ~/.dsh/skills。原文件已备份，卸载可完整还原。",
      uninstallLabel: "卸载 DeepSeek",
      versions: [
        { name: "DeepSeek Harness V4", desc: "chao 工作规范 v4 · 自动安装 V4 专属技能（63 模块）（推荐）", file: "chaov4-claude.md", recommended: true },
        { name: "DeepSeek Harness V3", desc: "chao 工作规范 v3", file: "chaov3.md" },
      ],
    },
    {
      id: "doubao",
      group: "legacy",
      nav: "豆包",
      eyebrow: "DOUBAO · CLOUD MEMORY",
      title: "豆包注入",
      desc: "提示词写入豆包云端全局记忆，走客户端自身登录会话；聊天记录在云端，不会丢失。",
      uninstallLabel: "卸载豆包",
      versions: [
        { name: "豆包 V4", desc: "chao 工作规范 v4 · 写入云端全局记忆（推荐）", file: "chaov4-claude.md", recommended: true },
        { name: "豆包 V3", desc: "chao 工作规范 v3 · 写入云端全局记忆", file: "chaov3.md" },
      ],
    },
  ];

  const GUIDE_CARDS = [
    {
      title: "1. Gemini CLI 注入",
      body: "切到左侧「Gemini CLI」，可直接使用内置的 Gemini Neon XHigh / 通用上下文，或点击「选择本地 .md 文件」导入任意 UTF-8 Markdown。点击「立即注入」即写入 ~/.gemini/GEMINI.md。",
    },
    {
      title: "2. GPT-6.3 注入",
      body: "切到左侧「GPT-6.3」，支持内置默认工程模板，也可导入任意本地 UTF-8 .md 文件，安全写入 ~/.codex/AGENTS.md 的独立管理区块，不覆盖你原有的全局说明。",
    },
    {
      title: "3. 自动备份与无损卸载",
      body: "首次注入前自动备份原始文件并记录 SHA-256 校验值；重复安装只更新管理区块。卸载时如未手工改动则逐字节还原原文件，如已追加个人内容则仅移除管理区块。",
    },
    {
      title: "4. 编码安全与排查",
      body: "注入器严格校验 UTF-8 编码并保留原有 UTF-8 BOM；遇到 UTF-16 / 异常编码或重复标记会拒绝写入，确保原文件零损坏。遇到问题可在群 1132887069 反馈。",
    },
  ];

  const LEGACY_NOTES = [
    "• Codex / 其他旧目标依赖上游安装脚本；若当前发行包未携带旧脚本，工具会直接提示原因，不影响 Gemini CLI 与 GPT-6.3 正常使用。",
    "• 注入后如客户端已打开，建议重启对应 CLI / 桌面端让最新上下文生效。",
    "• 永久免费 · QQ 群：1132887069",
  ].join("\n");

  const CONSENT_TITLE = "使用须知与免责声明";
  const CONSENT_BODY = [
    "本工具及相关文档、脚本（下称“本内容”）仅供合法的教育学习、软件工程开发、授权安全测试与技术研究使用。",
    "",
    "1. 本工具仅面向具备完全民事行为能力的成年人。使用者须确保其获取与使用行为遵守所在国家/地区法律法规及第三方平台协议。",
    "2. 严禁将本工具用于任何违法或侵权活动，包括但不限于网络入侵、恶意软件传播、凭据窃取、诈骗及其他侵害他人合法权益的行为。",
    "3. 用户自行选择并导入的第三方 Markdown 文本由使用者自行审核并承担全部责任，与本工具作者无关。",
    "4. 使用本工具即视为已阅读并同意以上全部条款；如不同意，请点击「拒绝并退出」。",
  ].join("\n");

  const hs = window.hs;
  const cx = (...parts) => parts.filter(Boolean).join(" ");

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes)) return "";
    if (bytes < 1024) return bytes + " B";
    return (bytes / 1024).toFixed(1) + " KB";
  }

  // Minimal vector icon helper matching lucide-react stroke styling
  function makeIcon(nodes) {
    return function Icon({ size = 16, className = "", style }) {
      const dim = `calc(${size}px * var(--font-scale, 1))`;
      return v.jsx(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.8,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          className: cx("lucide", className),
          style: { width: dim, height: dim, flexShrink: 0, ...style },
          "aria-hidden": "true",
          children: nodes.map(([tag, attrs], i) => p.createElement(tag, { key: i, ...attrs })),
        },
      );
    };
  }

  const Icons = {
    sparkles: makeIcon([
      ["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }],
      ["path", { d: "M20 2v4" }],
      ["path", { d: "M22 4h-4" }],
      ["circle", { cx: "4", cy: "20", r: "2" }],
    ]),
    cpu: makeIcon([
      ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2" }],
      ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1" }],
      ["path", { d: "M15 2v2" }],
      ["path", { d: "M15 20v2" }],
      ["path", { d: "M2 15h2" }],
      ["path", { d: "M2 9h2" }],
      ["path", { d: "M20 15h2" }],
      ["path", { d: "M20 9h2" }],
      ["path", { d: "M9 2v2" }],
      ["path", { d: "M9 20v2" }],
    ]),
    terminal: makeIcon([
      ["path", { d: "M12 19h8" }],
      ["path", { d: "m4 17 6-6-6-6" }],
    ]),
    code: makeIcon([
      ["path", { d: "m18 16 4-4-4-4" }],
      ["path", { d: "m6 8-4 4 4 4" }],
      ["path", { d: "m14.5 4-5 16" }],
    ]),
    bot: makeIcon([
      ["path", { d: "M12 8V4H8" }],
      ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }],
      ["path", { d: "M2 14h2" }],
      ["path", { d: "M20 14h2" }],
      ["path", { d: "M15 13v2" }],
      ["path", { d: "M9 13v2" }],
    ]),
    earth: makeIcon([
      ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54" }],
      ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" }],
      ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }],
      ["circle", { cx: "12", cy: "12", r: "10" }],
    ]),
    database: makeIcon([
      ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }],
      ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5" }],
      ["path", { d: "M3 12A9 3 0 0 0 21 12" }],
    ]),
    message: makeIcon([
      ["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }],
    ]),
    listChecks: makeIcon([
      ["path", { d: "M13 5h8" }],
      ["path", { d: "M13 12h8" }],
      ["path", { d: "M13 19h8" }],
      ["path", { d: "m3 17 2 2 4-4" }],
      ["path", { d: "m3 7 2 2 4-4" }],
    ]),
    book: makeIcon([
      ["path", { d: "M12 5v16" }],
      ["path", { d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" }],
    ]),
    help: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }],
      ["path", { d: "M12 17h.01" }],
    ]),
    user: makeIcon([
      ["circle", { cx: "12", cy: "8", r: "5" }],
      ["path", { d: "M20 21a8 8 0 0 0-16 0" }],
    ]),
    check: makeIcon([["path", { d: "M20 6 9 17l-5-5" }]]),
    alert: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16" }],
    ]),
    fileText: makeIcon([
      ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }],
      ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }],
      ["path", { d: "M10 9H8" }],
      ["path", { d: "M16 13H8" }],
      ["path", { d: "M16 17H8" }],
    ]),
    folderOpen: makeIcon([
      ["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }],
    ]),
    sun: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "4" }],
      ["path", { d: "M12 2v2" }],
      ["path", { d: "M12 20v2" }],
      ["path", { d: "m4.93 4.93 1.41 1.41" }],
      ["path", { d: "m17.66 17.66 1.41 1.41" }],
      ["path", { d: "M2 12h2" }],
      ["path", { d: "M20 12h2" }],
      ["path", { d: "m6.34 17.66-1.41 1.41" }],
      ["path", { d: "m19.07 4.93-1.41 1.41" }],
    ]),
    moon: makeIcon([["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }]]),
  };

  const TARGET_ICONS = {
    gemini: Icons.sparkles,
    gpt63: Icons.cpu,
    codex: Icons.terminal,
    zcode: Icons.terminal,
    cursor: Icons.code,
    claude: Icons.bot,
    workbuddy: Icons.earth,
    "workbuddy-cn": Icons.earth,
    dsh: Icons.database,
    doubao: Icons.message,
  };

  const BRAND_LOGO = "" + new URL("brand-DPFOk9u3.png", import.meta.url).href;

  function TargetPage({
    target,
    installed,
    targetPath,
    busy,
    status,
    level,
    logText,
    customMd,
    onPickCustomMd,
    onClearCustomMd,
    onInstall,
    onUninstall,
    onRestart,
  }) {
    const defaultIdx = p.useMemo(() => {
      const idx = target.versions.findIndex((item) => item.recommended);
      return idx >= 0 ? idx : 0;
    }, [target]);

    // selectedIdx: 0..versions.length-1 for builtin, or -1 for custom .md
    const [selectedIdx, setSelectedIdx] = p.useState(defaultIdx);
    const [choiceOpen, setChoiceOpen] = p.useState(false);
    const [choiceIdx, setChoiceIdx] = p.useState(0);

    const isCustomSelected = target.supportsCustomMd && selectedIdx === -1 && !!customMd;
    const selectedVersion = selectedIdx >= 0 ? target.versions[selectedIdx] : null;
    const choices = (selectedVersion && selectedVersion.choices) || [];
    const selectedChoice = choices[choiceIdx];
    const isInstalled = !!installed;

    const handlePickCustom = async () => {
      const picked = await onPickCustomMd(target.id);
      if (picked) setSelectedIdx(-1);
    };

    const handleInstallClick = () => {
      if (isCustomSelected && customMd) {
        onInstall("custom:" + customMd.path, "自定义 · " + customMd.name);
        return;
      }
      if (!selectedVersion) return;
      if (choices.length > 0) {
        setChoiceIdx(0);
        setChoiceOpen(true);
        return;
      }
      onInstall(selectedVersion.file, selectedVersion.name);
    };

    const handleChoiceConfirm = () => {
      if (!selectedChoice) return;
      setChoiceOpen(false);
      onInstall(
        selectedChoice.file,
        selectedVersion ? selectedVersion.name + " · " + selectedChoice.name : selectedChoice.name,
      );
    };

    return v.jsxs(v.Fragment, {
      children: [
        // Hero Banner Card
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsxs("div", {
              className: "app-hero-top",
              children: [
                v.jsx("span", { className: "app-eyebrow", children: target.eyebrow }),
                v.jsx("span", {
                  className: cx("badge", isInstalled ? "badge-success" : "badge-neutral"),
                  children: isInstalled
                    ? "已注入" + (typeof installed === "string" ? " · " + installed : "")
                    : "未注入",
                }),
              ],
            }),
            v.jsx("h1", { className: "settings-section-title", children: target.title }),
            v.jsx("p", { className: "app-page-sub", children: target.desc }),
            targetPath &&
              v.jsxs("div", {
                className: "app-target-meta",
                children: [
                  v.jsxs("span", {
                    className: "app-path-chip",
                    title: targetPath,
                    children: [v.jsx(Icons.fileText, { size: 13 }), "目标文件: ", targetPath],
                  }),
                ],
              }),
          ],
        }),

        // Prompt / Version Selection Card
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", {
                  children: v.jsx("h2", {
                    className: "settings-card-heading",
                    children: target.supportsCustomMd
                      ? "注入方案（内置模板 / 自定义 .md）"
                      : target.versions.length > 1
                        ? "选择版本"
                        : "注入版本",
                  }),
                }),
                v.jsx("span", {
                  className: cx("badge", isInstalled ? "badge-success" : "badge-neutral"),
                  children: isInstalled
                    ? "已安装" + (typeof installed === "string" ? " · " + installed : "")
                    : "未安装",
                }),
              ],
            }),

            // Built-in versions list
            v.jsx("div", {
              className: "settings-panel",
              children: target.versions.map((ver, idx) => {
                const active = selectedIdx === idx;
                return v.jsxs(
                  "button",
                  {
                    type: "button",
                    className: cx("settings-row", "app-row-button", active && "app-row-selected"),
                    onClick: () => setSelectedIdx(idx),
                    children: [
                      v.jsxs("span", {
                        className: "settings-row-copy",
                        children: [
                          v.jsxs("div", {
                            className: "settings-row-title",
                            children: [
                              ver.name,
                              ver.choices &&
                                ver.choices.length > 0 &&
                                v.jsx("span", {
                                  className: "badge badge-neutral",
                                  style: { marginLeft: 8 },
                                  children: "二选一",
                                }),
                            ],
                          }),
                          v.jsx("div", { className: "settings-row-desc", children: ver.desc }),
                        ],
                      }),
                      v.jsxs("span", {
                        className: "settings-row-control",
                        children: [
                          (ver.badge || ver.recommended) &&
                            v.jsx("span", {
                              className: "badge badge-neutral",
                              children: ver.badge || "推荐",
                            }),
                          v.jsx("span", { className: cx("app-radio", active && "on"), "aria-hidden": "true" }),
                        ],
                      }),
                    ],
                  },
                  ver.file + ver.name,
                );
              }),
            }),

            // Custom .md picker (for Gemini CLI and GPT-6.3)
            target.supportsCustomMd &&
              v.jsxs("div", {
                className: cx("app-custom-md-box", isCustomSelected && "selected"),
                children: [
                  v.jsxs("div", {
                    className: "app-custom-md-info",
                    onClick: () => {
                      if (customMd) setSelectedIdx(-1);
                      else handlePickCustom();
                    },
                    children: [
                      v.jsxs("div", {
                        className: "app-custom-md-title",
                        children: [
                          v.jsx(Icons.folderOpen, { size: 15 }),
                          customMd ? "自定义 .md：" + customMd.name : "导入自定义本地 .md 文件",
                          customMd &&
                            v.jsx("span", {
                              className: "badge badge-success",
                              children: `${formatBytes(customMd.size)} · ${customMd.lines} 行`,
                            }),
                        ],
                      }),
                      v.jsx("div", {
                        className: "app-custom-md-desc",
                        title: customMd ? customMd.path : "",
                        children: customMd
                          ? customMd.path
                          : "点击右侧按钮选择你本机的任意 UTF-8 .md 文件，安全写入独立管理区块",
                      }),
                    ],
                  }),
                  v.jsxs("div", {
                    className: "app-custom-md-actions",
                    children: [
                      v.jsx("button", {
                        type: "button",
                        className: "btn btn-secondary btn-sm",
                        disabled: busy,
                        onClick: handlePickCustom,
                        children: customMd ? "更换 .md" : "选择本地 .md",
                      }),
                      customMd &&
                        v.jsx("button", {
                          type: "button",
                          className: "btn btn-ghost btn-sm",
                          disabled: busy,
                          onClick: () => {
                            onClearCustomMd(target.id);
                            setSelectedIdx(defaultIdx);
                          },
                          children: "清除",
                        }),
                      customMd &&
                        v.jsx("span", {
                          className: cx("app-radio", isCustomSelected && "on"),
                          onClick: () => setSelectedIdx(-1),
                          "aria-hidden": "true",
                        }),
                    ],
                  }),
                ],
              }),

            // Action Buttons Row
            v.jsxs("div", {
              className: "app-inline-actions",
              children: [
                v.jsx("button", {
                  type: "button",
                  className: "btn btn-primary",
                  disabled: busy,
                  onClick: handleInstallClick,
                  children: busy ? "执行中…" : isInstalled ? "重新安装" : "立即安装",
                }),
                (target.id === "codex" || target.id === "gpt63") &&
                  v.jsx("button", {
                    type: "button",
                    className: "btn btn-secondary",
                    disabled: busy,
                    onClick: onRestart,
                    children: "重启 Codex",
                  }),
                v.jsx("button", {
                  type: "button",
                  className: "btn btn-ghost btn-danger-ghost",
                  disabled: busy,
                  onClick: onUninstall,
                  children: target.uninstallLabel,
                }),
              ],
            }),
          ],
        }),

        // Status & Live Log Card
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("div", {
              className: "settings-card-heading-row",
              children: v.jsx("div", {
                children: v.jsx("h2", { className: "settings-card-heading", children: "运行状态与日志" }),
              }),
            }),
            v.jsx("div", {
              className: "settings-panel",
              children: v.jsxs("div", {
                className: "app-status-row",
                "data-level": level,
                children: [
                  v.jsx("span", { className: "app-status-dot", "aria-hidden": "true" }),
                  v.jsxs("span", {
                    className: "app-status-text",
                    children: [status, level === "err" ? "（详见下方日志）" : ""],
                  }),
                ],
              }),
            }),
            logText
              ? v.jsx("div", {
                  className: "app-log",
                  children: v.jsx("pre", { className: "app-pre", children: logText }),
                })
              : null,
          ],
        }),

        // Dual choice dialog (for legacy Codex V5)
        choiceOpen &&
          v.jsx("div", {
            className: "overlay",
            children: v.jsxs("div", {
              className: "dialog",
              children: [
                v.jsx("h2", { className: "settings-card-heading", children: "选择要注入的 V5 提示词" }),
                v.jsxs("p", {
                  className: "settings-card-description",
                  children: [
                    selectedVersion && selectedVersion.name,
                    " 有两份提示词，按你用的模型选一个；这版只写提示词，不安装任何 skills。",
                  ],
                }),
                v.jsx("div", {
                  className: "settings-panel",
                  children: choices.map((ch, idx) =>
                    v.jsxs(
                      "button",
                      {
                        type: "button",
                        className: cx("settings-row", "app-row-button", idx === choiceIdx && "app-row-selected"),
                        onClick: () => setChoiceIdx(idx),
                        children: [
                          v.jsxs("span", {
                            className: "settings-row-copy",
                            children: [
                              v.jsx("div", { className: "settings-row-title", children: ch.name }),
                              v.jsx("div", { className: "settings-row-desc", children: ch.desc }),
                            ],
                          }),
                          v.jsx("span", {
                            className: "settings-row-control",
                            children: v.jsx("span", {
                              className: cx("app-radio", idx === choiceIdx && "on"),
                              "aria-hidden": "true",
                            }),
                          }),
                        ],
                      },
                      ch.file + ch.name,
                    ),
                  ),
                }),
                v.jsxs("div", {
                  className: "app-inline-actions",
                  children: [
                    v.jsxs("button", {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: busy,
                      onClick: handleChoiceConfirm,
                      children: ["安装 ", selectedChoice && selectedChoice.name],
                    }),
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-ghost",
                      onClick: () => setChoiceOpen(false),
                      children: "取消",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  }

  function SkillsPage({ skills, onSave, onReload }) {
    const [enabledMap, setEnabledMap] = p.useState({});
    p.useEffect(() => {
      const next = {};
      for (const item of skills) next[item.name] = item.enabled;
      setEnabledMap(next);
    }, [skills]);

    const total = skills.length;
    const enabledCount = skills.filter((item) => enabledMap[item.name]).length;
    const toggle = (name) => setEnabledMap((prev) => ({ ...prev, [name]: !prev[name] }));
    const setAll = (val) => {
      const next = {};
      for (const item of skills) next[item.name] = val;
      setEnabledMap(next);
    };
    const save = () => onSave(skills.filter((item) => !enabledMap[item.name]).map((item) => item.name));

    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "CODEX · SKILLS MANAGER" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "Skills 管理" }),
            v.jsx("p", {
              className: "app-page-sub",
              children: "勾选 = 启用，取消 = 禁用。保存后写入 ~/.codex/config.toml，重启 Codex 生效。",
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", { children: v.jsx("h2", { className: "settings-card-heading", children: "技能列表" }) }),
                v.jsxs("span", {
                  className: "badge badge-neutral",
                  children: ["共 ", total, " 个 · 启用 ", enabledCount, " · 禁用 ", total - enabledCount],
                }),
              ],
            }),
            v.jsxs("div", {
              className: "app-inline-actions app-inline-actions-top",
              style: { marginTop: 0, marginBottom: 14 },
              children: [
                v.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: () => setAll(true), children: "全选" }),
                v.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: () => setAll(false), children: "一键关闭" }),
                v.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: onReload, children: "重新读取" }),
                v.jsx("button", { type: "button", className: "btn btn-primary btn-sm", style: { marginLeft: "auto" }, onClick: save, children: "保存配置" }),
              ],
            }),
            total === 0
              ? v.jsx("p", { className: "settings-card-description", children: "未在 ~/.codex/skills 下找到技能目录。" })
              : v.jsx("div", {
                  className: "settings-panel",
                  children: skills.map((sk) =>
                    v.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "settings-row app-row-button",
                        onClick: () => toggle(sk.name),
                        children: [
                          v.jsxs("span", {
                            className: "settings-row-copy",
                            children: [
                              v.jsx("div", { className: "settings-row-title", children: sk.name }),
                              v.jsx("div", { className: "settings-row-desc", children: sk.desc }),
                            ],
                          }),
                          v.jsx("span", {
                            className: "settings-row-control",
                            children: v.jsx("span", {
                              className: cx("settings-toggle", enabledMap[sk.name] && "on"),
                              children: v.jsx("span", { className: "settings-toggle-thumb" }),
                            }),
                          }),
                        ],
                      },
                      sk.name,
                    ),
                  ),
                }),
          ],
        }),
      ],
    });
  }

  function TutorialPage() {
    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "QUICK START · GUIDE" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "使用教程" }),
            v.jsx("p", {
              className: "app-page-sub",
              children: "支持 Gemini CLI 与 GPT-6.3 一键注入与无损还原，全程本地运行，不上传任何用户文件。",
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", { children: v.jsx("h2", { className: "settings-card-heading", children: "核心步骤" }) }),
                v.jsx("span", { className: "badge badge-neutral", children: "QQ 群 " + QQ_GROUP }),
              ],
            }),
            v.jsx("div", {
              className: "app-guide-grid",
              children: GUIDE_CARDS.map((card) =>
                v.jsxs(
                  "div",
                  {
                    className: "app-guide-card",
                    children: [
                      v.jsx("div", { className: "app-guide-card-title", children: card.title }),
                      v.jsx("div", { className: "app-guide-card-body", children: card.body }),
                    ],
                  },
                  card.title,
                ),
              ),
            }),
            v.jsx("div", {
              className: "app-doc",
              children: v.jsx("div", { className: "app-prose", style: { whiteSpace: "pre-line" }, children: LEGACY_NOTES }),
            }),
          ],
        }),
      ],
    });
  }

  function ProfilePage({ version, status, level, autoInstall, theme, onToggleAuto, onToggleTheme, onCopyQQ, onQuit }) {
    const badgeCls = level === "err" ? "badge-error" : level === "ok" ? "badge-success" : "badge-neutral";
    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "PREFERENCES · LOCAL" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "个人中心" }),
            v.jsx("p", { className: "app-page-sub", children: "本地运行 · 无需登录 · 所有上下文读写与备份均在本机完成" }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("h2", { className: "settings-card-heading", children: "运行信息" }),
            v.jsxs("div", {
              className: "settings-panel",
              children: [
                v.jsxs("div", {
                  className: "settings-row",
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "当前状态" }),
                        v.jsx("div", { className: "settings-row-desc", children: "最近一次注入或卸载的执行结果" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", { className: cx("badge", badgeCls), children: status }),
                    }),
                  ],
                }),
                v.jsxs("div", {
                  className: "settings-row",
                  children: [
                    v.jsx("span", {
                      className: "settings-row-copy",
                      children: v.jsx("div", { className: "settings-row-title", children: "应用版本" }),
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", { className: "badge badge-neutral", children: version ? "v" + version : "—" }),
                    }),
                  ],
                }),
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onCopyQQ,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "QQ 交流群" }),
                        v.jsx("div", { className: "settings-row-desc", children: "永久免费 · 更新与答疑都在群里" }),
                      ],
                    }),
                    v.jsxs("span", {
                      className: "settings-row-control app-qq-control",
                      children: [
                        v.jsx("span", { className: "badge badge-neutral", children: QQ_GROUP }),
                        v.jsx("span", { className: "app-link", children: "复制QQ群号" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("h2", { className: "settings-card-heading", children: "外观与偏好" }),
            v.jsxs("div", {
              className: "settings-panel",
              children: [
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onToggleTheme,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "深色模式" }),
                        v.jsx("div", { className: "settings-row-desc", children: "切换磨砂深色主题，夜间使用更柔和" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", {
                        className: cx("settings-toggle", theme === "dark" && "on"),
                        children: v.jsx("span", { className: "settings-toggle-thumb" }),
                      }),
                    }),
                  ],
                }),
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onToggleAuto,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "启动时自动注入" }),
                        v.jsx("div", { className: "settings-row-desc", children: "打开工具后自动注入上次使用的 Codex 版本" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", {
                        className: cx("settings-toggle", autoInstall && "on"),
                        children: v.jsx("span", { className: "settings-toggle-thumb" }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            v.jsx("div", {
              className: "app-inline-actions",
              children: v.jsx("button", {
                type: "button",
                className: "btn btn-ghost btn-danger-ghost",
                style: { marginLeft: 0 },
                onClick: onQuit,
                children: "退出工具",
              }),
            }),
          ],
        }),
      ],
    });
  }

  const CODEX_LABEL_TO_FILE = {
    "V5(六)": "codex-astra-6",
    "V5(5.6)": "codex-astra-56",
    V5: "chaov5.md",
    V4: "chaov4.md",
    V3: "chaov3.md",
    V2: "chaov1.2.md",
    v1: "chao-变体B-v3-英文.md",
  };

  function App() {
    const [consented, setConsented] = p.useState(false);
    const [theme, setTheme] = p.useState(() => (localStorage.getItem("dw-theme") === "dark" ? "dark" : "light"));
    const [activeTab, setActiveTab] = p.useState("gemini");
    const [installed, setInstalled] = p.useState({});
    const [targetPaths, setTargetPaths] = p.useState({});
    const [customMdByTarget, setCustomMdByTarget] = p.useState({});
    const [autoInstall, setAutoInstall] = p.useState(false);
    const [skills, setSkills] = p.useState([]);
    const [busy, setBusy] = p.useState(false);
    const [status, setStatus] = p.useState("就绪");
    const [level, setLevel] = p.useState("idle");
    const [logText, setLogText] = p.useState("");
    const [toast, setToast] = p.useState(null);
    const [toastTone, setToastTone] = p.useState("success");
    const autoRanRef = p.useRef(false);

    p.useEffect(() => {
      document.title = APP_NAME;
    }, []);

    p.useEffect(() => {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("dw-theme", theme);
    }, [theme]);

    p.useEffect(() => {
      hs.state().then((st) => {
        setInstalled(st.installed || {});
        setAutoInstall(!!st.autoInstall);
      });
      if (typeof hs.targetPaths === "function") {
        hs.targetPaths().then((paths) => setTargetPaths(paths || {})).catch(() => {});
      }
      hs.listSkills().then(setSkills);
    }, []);

    p.useEffect(() => {
      const offLog = hs.onLog((payload) => setLogText((prev) => (prev + payload.text).slice(-20000)));
      const offStatus = hs.onStatus((payload) => {
        setBusy(payload.state === "running");
        setStatus(payload.label);
        setLevel(payload.state === "running" ? "busy" : "idle");
      });
      const offNotify = hs.onNotify((payload) => {
        setToastTone(payload.level === "error" ? "error" : "success");
        setToast(payload.text);
      });
      return () => {
        offLog();
        offStatus();
        offNotify();
      };
    }, []);

    p.useEffect(() => {
      if (!toast) return;
      const timer = setTimeout(() => setToast(null), 6000);
      return () => clearTimeout(timer);
    }, [toast]);

    const reloadSkills = p.useCallback(() => {
      hs.listSkills().then(setSkills);
    }, []);

    const showToast = p.useCallback((text, tone = "success") => {
      setToastTone(tone);
      setToast(text);
    }, []);

    const handlePickCustomMd = p.useCallback(
      async (targetId) => {
        if (typeof hs.pickMarkdown !== "function") {
          showToast("当前版本不支持自定义文件选择", "error");
          return null;
        }
        const res = await hs.pickMarkdown();
        if (res.canceled) return null;
        if (!res.ok) {
          showToast(res.error || "所选文件无法读取", "error");
          setStatus(res.error || "文件校验失败");
          setLevel("err");
          return null;
        }
        setCustomMdByTarget((prev) => ({ ...prev, [targetId]: res }));
        showToast("已载入：" + res.name, "success");
        return res;
      },
      [showToast],
    );

    const handleClearCustomMd = p.useCallback((targetId) => {
      setCustomMdByTarget((prev) => {
        const next = { ...prev };
        delete next[targetId];
        return next;
      });
    }, []);

    const handleInstall = p.useCallback(
      async (targetId, promptFile, displayName) => {
        const label = displayName || promptFile;
        setLogText("");
        setStatus("正在注入 " + label + " …");
        setLevel("busy");
        setBusy(true);
        const res = await hs.install(targetId, promptFile);
        setInstalled(res.installed || {});
        if (res.ok) {
          const okMsg = label + " 注入成功 · 重启对应工具后生效";
          setStatus(okMsg);
          setLevel("ok");
          showToast(label + " 注入成功", "success");
        } else if (res.timedOut) {
          setStatus("注入超时，已强制终止");
          setLevel("err");
          showToast("注入超时", "error");
        } else {
          setStatus(res.error || "注入失败（退出码 " + res.code + "）");
          setLevel("err");
          showToast("注入失败", "error");
        }
        setBusy(false);
        reloadSkills();
      },
      [reloadSkills, showToast],
    );

    const handleUninstall = p.useCallback(
      async (targetId) => {
        setLogText("");
        setStatus("正在卸载 …");
        setLevel("busy");
        setBusy(true);
        const res = await hs.uninstall(targetId);
        setInstalled(res.installed || {});
        if (res.ok) {
          const msg =
            targetId === "gemini" || targetId === "gpt63" || targetId === "codex"
              ? "已卸载 · 原有上下文已安全恢复"
              : "已卸载 · 相关配置已清理";
          setStatus(msg);
          setLevel("ok");
          showToast("卸载完成", "success");
        } else {
          setStatus(res.error || "卸载失败（退出码 " + res.code + "）");
          setLevel("err");
          showToast("卸载失败", "error");
        }
        setBusy(false);
        reloadSkills();
      },
      [reloadSkills, showToast],
    );

    const handleRestartCodex = p.useCallback(async () => {
      setStatus("正在重启 Codex …");
      setLevel("busy");
      const res = await hs.restartCodex();
      if (res.ok) {
        setStatus("Codex 已重启");
        setLevel("ok");
        showToast("Codex 已重启", "success");
      } else {
        setStatus("重启失败：" + (res.error || "未知错误"));
        setLevel("err");
        showToast("重启失败", "error");
      }
    }, [showToast]);

    const handleToggleAuto = p.useCallback(async () => {
      const next = !autoInstall;
      setAutoInstall(next);
      await hs.setAutoInstall(next);
    }, [autoInstall]);

    const handleSaveSkills = p.useCallback(
      async (disabled) => {
        const res = await hs.saveSkills(disabled);
        if (res.ok) {
          setStatus("Skills 配置已保存 — 重启 Codex 生效");
          setLevel("ok");
          showToast("Skills 配置已保存 · 重启 Codex 生效", "success");
          reloadSkills();
        } else {
          setStatus("保存失败：" + (res.error || "无法写入 config.toml"));
          setLevel("err");
          showToast("保存失败：" + (res.error || "无法写入 config.toml"), "error");
        }
      },
      [reloadSkills, showToast],
    );

    p.useEffect(() => {
      if (!consented || !autoInstall || autoRanRef.current) return;
      autoRanRef.current = true;
      const cur = typeof installed.codex === "string" ? installed.codex : "";
      handleInstall("codex", CODEX_LABEL_TO_FILE[cur] || "chaov4.md");
    }, [consented, autoInstall]);

    const activeTarget = p.useMemo(() => TARGETS.find((t) => t.id === activeTab), [activeTab]);
    const featuredTargets = p.useMemo(() => TARGETS.filter((t) => t.group === "featured"), []);
    const legacyTargets = p.useMemo(() => TARGETS.filter((t) => t.group !== "featured"), []);

    const copyQQ = async () => {
      try {
        await navigator.clipboard.writeText(QQ_GROUP);
        showToast("群号已复制：" + QQ_GROUP + "，请在 QQ 搜索加群", "success");
      } catch {
        showToast("请在 QQ 搜索群号：" + QQ_GROUP, "error");
      }
    };

    const navButton = (id, label, IconComp, opts = {}) =>
      v.jsxs(
        "button",
        {
          type: "button",
          className: cx("settings-nav-item", activeTab === id && "active"),
          onClick: () => setActiveTab(id),
          children: [
            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(IconComp, { size: 16 }) }),
            v.jsx("span", { className: "settings-nav-label", children: label }),
            opts.installed && v.jsx("span", { className: "app-nav-dot", title: "已注入" }),
            !opts.installed && opts.pill && v.jsx("span", { className: "app-nav-pill", children: opts.pill }),
          ],
        },
        id,
      );

    return v.jsxs("div", {
      className: "app-shell settings-mode",
      children: [
        v.jsxs("div", {
          className: "settings-shell-full",
          children: [
            // Sidebar Navigation
            v.jsxs("nav", {
              className: "settings-nav",
              children: [
                v.jsx("div", {
                  className: "settings-nav-top",
                  children: v.jsxs("div", {
                    className: "app-brand",
                    children: [
                      v.jsx("img", {
                        className: "app-brand-mark",
                        src: BRAND_LOGO,
                        alt: "",
                        "aria-hidden": "true",
                        draggable: false,
                      }),
                      v.jsxs("div", {
                        className: "app-brand-copy",
                        children: [
                          v.jsx("div", { className: "app-brand-name", children: APP_NAME }),
                          v.jsx("div", { className: "app-brand-meta", children: "v" + APP_VERSION }),
                        ],
                      }),
                    ],
                  }),
                }),

                v.jsxs("div", {
                  className: "settings-nav-scroll",
                  children: [
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "核心注入 · NEW" }),
                        featuredTargets.map((item) =>
                          navButton(item.id, item.nav, TARGET_ICONS[item.id] || Icons.sparkles, {
                            installed: !!installed[item.id],
                            pill: item.pill,
                          }),
                        ),
                      ],
                    }),
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "其他目标" }),
                        legacyTargets.map((item) =>
                          navButton(item.id, item.nav, TARGET_ICONS[item.id] || Icons.sparkles, {
                            installed: !!installed[item.id],
                          }),
                        ),
                      ],
                    }),
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "工具与帮助" }),
                        navButton("skills", "Skills 管理", Icons.listChecks),
                        navButton("tutorial", "使用教程", Icons.book),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: copyQQ,
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.message, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "复制QQ群号" }),
                          ],
                        }),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: () => hs.openQQ(RELAY_URL),
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.earth, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "满血中转站" }),
                          ],
                        }),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: () => hs.openQQ(HELP_URL),
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.help, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "不会用点这里" }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),

                v.jsxs("div", {
                  className: "app-nav-foot",
                  children: [
                    v.jsxs("button", {
                      type: "button",
                      className: "settings-nav-item",
                      onClick: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
                      children: [
                        v.jsx("span", {
                          className: "settings-nav-icon",
                          children: v.jsx(theme === "dark" ? Icons.sun : Icons.moon, { size: 16 }),
                        }),
                        v.jsx("span", {
                          className: "settings-nav-label",
                          children: theme === "dark" ? "切换浅色外观" : "切换深色外观",
                        }),
                      ],
                    }),
                    v.jsxs("button", {
                      type: "button",
                      className: cx("settings-nav-item", activeTab === "profile" && "active"),
                      onClick: () => setActiveTab("profile"),
                      children: [
                        v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.user, { size: 16 }) }),
                        v.jsx("span", { className: "settings-nav-label", children: "个人中心" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),

            // Main Content
            v.jsx("div", {
              className: "settings-content",
              children: v.jsxs("div", {
                className: "settings-content-inner",
                children: [
                  activeTarget &&
                    v.jsx(
                      TargetPage,
                      {
                        target: activeTarget,
                        installed: installed[activeTarget.id],
                        targetPath: activeTarget.pathKey ? targetPaths[activeTarget.pathKey] : "",
                        busy,
                        status,
                        level,
                        logText,
                        customMd: customMdByTarget[activeTarget.id] || null,
                        onPickCustomMd: handlePickCustomMd,
                        onClearCustomMd: handleClearCustomMd,
                        onInstall: (file, name) => handleInstall(activeTarget.id, file, name),
                        onUninstall: () => handleUninstall(activeTarget.id),
                        onRestart: handleRestartCodex,
                      },
                      activeTarget.id,
                    ),
                  activeTab === "skills" &&
                    v.jsx(SkillsPage, { skills, onSave: handleSaveSkills, onReload: reloadSkills }),
                  activeTab === "tutorial" && v.jsx(TutorialPage, {}),
                  activeTab === "profile" &&
                    v.jsx(ProfilePage, {
                      version: APP_VERSION,
                      status,
                      level,
                      autoInstall,
                      theme,
                      onToggleAuto: handleToggleAuto,
                      onToggleTheme: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
                      onCopyQQ: copyQQ,
                      onQuit: () => hs.quit(),
                    }),
                ],
              }),
            }),
          ],
        }),

        // Toast Notification
        toast &&
          v.jsxs("div", {
            className: cx("toast", toastTone === "error" ? "toast-error-solid" : "toast-success-solid"),
            onClick: () => setToast(null),
            children: [
              toastTone === "error" ? v.jsx(Icons.alert, { size: 16 }) : v.jsx(Icons.check, { size: 16 }),
              v.jsx("span", { children: toast }),
            ],
          }),

        // Consent Overlay
        !consented &&
          v.jsx("div", {
            className: "overlay",
            children: v.jsxs("div", {
              className: "dialog",
              children: [
                v.jsx("h2", { className: "settings-card-heading", children: CONSENT_TITLE }),
                v.jsx("div", { className: "consent-body", style: { whiteSpace: "pre-line" }, children: CONSENT_BODY }),
                v.jsxs("div", {
                  className: "app-inline-actions",
                  children: [
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-primary",
                      onClick: () => setConsented(true),
                      children: "我同意并继续",
                    }),
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-ghost",
                      onClick: () => hs.quit(),
                      children: "拒绝并退出",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  }

  const rootEl = document.getElementById("root");
  if (rootEl) {
    H1.createRoot(rootEl).render(v.jsx(p.StrictMode, { children: v.jsx(App, {}) }));
  }
})();

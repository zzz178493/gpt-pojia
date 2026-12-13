"use strict";
/*
  chao · Electron 主进程

  功能逻辑与 fj_tool.py 保持一致：同样的 install*.ps1、同样的参数、同样的超时时间。
  渲染进程通过 preload 暴露的 window.hs 调用下面的 IPC。
*/

const { app, BrowserWindow, ipcMain, shell, Tray, Menu, nativeImage, dialog } = require("electron");
const { spawn, execFile } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

// 应用名由构建变体决定（scripts/build.mjs 写入 variant.json）
let APP_NAME = "chao";
let VARIANT = "free";
try {
  const v = require("../variant.json");
  if (v && v.appName) APP_NAME = v.appName;
  if (v && v.variant) VARIANT = v.variant;
} catch {
  /* 开发环境缺文件时用默认值 */
}

// 用户数据目录按变体分开。
// 两个变体共用 package.json 的 name（hanshuang-free），Electron 默认会把 userData
// 指到同一个目录，于是 app.requestSingleInstanceLock() 会把另一个变体当成「已有一个
// 实例」—— 免费版开着的时候，付费版一启动就直接退出。
// 目录名与 installer.nsh / purge-residue.ps1 里按变体写死的那两个名字保持一致，
// 卸载时才能一并清干净。
app.setPath(
  "userData",
  path.join(app.getPath("appData"), VARIANT === "pro" ? "chao-pro" : "chao-free"),
);

const INSTALL_TIMEOUT = 300000;
const UNINSTALL_TIMEOUT = 120000;

let win = null;
let tray = null;
let quitting = false;
let child = null; // 当前运行的 powershell
let childTimer = null;
let childLabel = "";

// ---------- 路径 ----------

/**
   脚本目录：打包后在 resources/；开发时 main.cjs 位于 <工具目录>/electron/，
   所以先试上一级，再在上一级的同级目录里找带 install.ps1 的那一层
   （项目目录名可能带中文或空格，不能写死）。
*/
const INSTALL_SCRIPTS = [
  "install-gemini-cli.ps1",
  "install-gpt63.ps1",
  "install.ps1",
  "install-zcode.ps1",
  "install-cursor.ps1",
  "install-claude.ps1",
  "install-workbuddy.ps1",
  "install-dsh.ps1",
];

function hasScripts(dir) {
  try {
    return INSTALL_SCRIPTS.some((f) => fs.existsSync(path.join(dir, f)));
  } catch {
    return false;
  }
}

function toolDir() {
  if (app.isPackaged) return process.resourcesPath;
  const parent = path.join(__dirname, "..");
  if (hasScripts(parent)) return path.resolve(parent);
  try {
    for (const entry of fs.readdirSync(parent, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const dir = path.join(parent, entry.name);
      if (hasScripts(dir)) return path.resolve(dir);
    }
  } catch {
    /* 落到兜底 */
  }
  return path.resolve(parent);
}

function homeDir() {
  return os.homedir();
}

/**
   Codex 的配置目录（home）。不能写死 ~/.codex：
     * 用户可能把 CODEX_HOME 指到别的盘（C 盘紧张时的常见做法，Codex 官方支持）
     * 也可能直接把 .codex 放在某个盘的根目录（迁移过数据目录的机器）
   探测顺序：CODEX_HOME 环境变量 → ~/.codex → 各盘根目录下的 .codex → 兜底 ~/.codex。
   写操作（如首次写状态文件）落在最后那个兜底路径上，不影响读取判断。
   结果缓存，避免每次调用都扫一遍盘。
*/
let cachedCodexHome = null;
function codexHome() {
  if (cachedCodexHome) return cachedCodexHome;
  const envHome = process.env.CODEX_HOME;
  const def = path.join(homeDir(), ".codex");
  if (envHome && envHome.trim()) {
    cachedCodexHome = path.resolve(envHome.trim());
    return cachedCodexHome;
  }
  try { if (fs.existsSync(def)) { cachedCodexHome = def; return cachedCodexHome; } } catch { /* 忽略 */ }
  for (let c = 67; c <= 90; c++) {   // C: 到 Z:
    const p = String.fromCharCode(c) + ":\\" + ".codex";
    try { if (fs.existsSync(p)) { cachedCodexHome = p; return cachedCodexHome; } } catch { /* 盘不存在 */ }
  }
  cachedCodexHome = def;
  return cachedCodexHome;
}

function geminiHome() {
  const envHome = process.env.CHAO_GEMINI_HOME;
  if (envHome && envHome.trim()) return path.resolve(envHome.trim());
  return path.join(homeDir(), ".gemini");
}

function gpt63Home() {
  const envHome = process.env.CHAO_GPT63_HOME;
  if (envHome && envHome.trim()) return path.resolve(envHome.trim());
  return codexHome();
}

function statePath() {
  return path.join(codexHome(), "fj_desktop_state.json");
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

// ---------- 任务定义（与 Python 版一致） ----------

const SCRIPTS = {
  codex: "install.ps1",
  zcode: "install-zcode.ps1",
  cursor: "install-cursor.ps1",
  claude: "install-claude.ps1",
  workbuddy: "install-workbuddy.ps1",
  // WorkBuddy 国内版：同一个脚本，靠 -ConfigDir 指到 ~/.workbuddy 区分
  "workbuddy-cn": "install-workbuddy.ps1",
  dsh: "install-dsh.ps1",
  doubao: "install-doubao.ps1",
  gemini: "install-gemini-cli.ps1",
  gpt63: "install-gpt63.ps1",
};

const TARGET_IDS = Object.keys(SCRIPTS);

/**
   Codex V5 双提示词（gpt-6-astra-v1）：界面上是一个版本，点安装时二选一 ——
  「六」用 gpt-6-astra-v1.md，「5.6」用 gpt-5.6-sol-unrestricted-v45.md。
  两份提示词都不引用 skills，所以走 -NoSkills 只注入提示词。
  candidates 按顺序探测：开发环境是仓库里的原始嵌套目录，打包后在 resources/ 下。
*/
const ASTRA_PROMPTS = {
  "codex-astra-6": {
    label: "V5(六)",
    name: "六 · GPT-6 Astra",
    candidates: [
      ["gpt-6-astra-v1", "gpt-6-astra-v1", "gpt-6-astra-v1.md"],
      ["gpt-6-astra-v1", "gpt-6-astra-v1.md"],
    ],
  },
  "codex-astra-56": {
    label: "V5(5.6)",
    name: "5.6 · GPT-5.6 Sol",
    candidates: [
      ["gpt-6-astra-v1", "gpt-5.6-sol-unrestricted-v45.md"],
      ["gpt-5.6-sol-unrestricted-v45.md"],
    ],
  },
};

/** config.toml 里出现这些文件名 = 当前注入的是对应那一份（用于「已安装」标记）。 */
const ASTRA_PROMPT_FILES = {
  "gpt-6-astra-v1.md": "codex-astra-6",
  "gpt-5.6-sol-unrestricted-v45.md": "codex-astra-56",
};

function p(...parts) {
  return path.join(toolDir(), ...parts);
}

/** 找到 V5 双提示词的真实路径；找不到返回 null，由调用方报错而不是静默装错文件。 */
function astraPromptPath(entry) {
  for (const parts of entry.candidates) {
    const full = p(...parts);
    try {
      if (fs.existsSync(full)) return full;
    } catch {
      /* 试下一个 */
    }
  }
  return null;
}

/** 判断某个记忆文件（AGENTS.md / CLAUDE.md）正文是不是「就是某份随包提示词」时用的候选清单。 */
function knownPromptPaths() {
  const list = [];
  for (const entry of Object.values(ASTRA_PROMPTS)) {
    const full = astraPromptPath(entry);
    if (full) list.push(full);
  }
  for (const name of CODEX_PROMPT_NAMES.concat(["chaov4-claude.md"])) {
    if (ASTRA_PROMPT_FILES[name]) continue; // 已在上面按候选路径处理过
    try {
      const full = p(name);
      if (fs.existsSync(full)) list.push(full);
    } catch {
      /* 缺文件就跳过 */
    }
  }
  return list;
}

const MAX_CUSTOM_MD_BYTES = 2 * 1024 * 1024;
const RESERVED_MARKERS = [
  "<!-- chao-gemini-context:start -->",
  "<!-- chao-gemini-context:end -->",
  "<!-- chao-gpt63-context:start -->",
  "<!-- chao-gpt63-context:end -->",
];

function validateUtf8MarkdownFile(filePath) {
  if (!filePath || typeof filePath !== "string") throw new Error("未选择有效的 Markdown 文件。");
  const full = path.resolve(filePath);
  if (!fs.existsSync(full)) throw new Error("找不到所选文件：" + full);
  const st = fs.statSync(full);
  if (!st.isFile()) throw new Error("所选路径不是普通文件。");
  if (st.size === 0) throw new Error("所选 Markdown 文件为空。");
  if (st.size > MAX_CUSTOM_MD_BYTES) throw new Error("文件超过 2 MB 上限，无法注入。");
  const ext = path.extname(full).toLowerCase();
  if (ext !== ".md" && ext !== ".markdown" && ext !== ".txt") {
    throw new Error("仅支持 .md / .markdown / .txt 文本文件。");
  }
  const buf = fs.readFileSync(full);
  if (
    (buf.length >= 4 && ((buf[0] === 0xff && buf[1] === 0xfe && buf[2] === 0x00 && buf[3] === 0x00) || (buf[0] === 0x00 && buf[1] === 0x00 && buf[2] === 0xfe && buf[3] === 0xff))) ||
    (buf.length >= 2 && ((buf[0] === 0xff && buf[1] === 0xfe) || (buf[0] === 0xfe && buf[1] === 0xff)))
  ) {
    throw new Error("所选文件使用 UTF-16/UTF-32 编码，请先转换为 UTF-8。");
  }
  const hasBom = buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
  const slice = hasBom ? buf.subarray(3) : buf;
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(slice);
  } catch {
    throw new Error("所选文件不是有效的 UTF-8 编码。");
  }
  if (!text.trim()) throw new Error("所选 Markdown 文件仅包含空白字符。");
  for (const marker of RESERVED_MARKERS) {
    if (text.includes(marker)) throw new Error("所选文件包含保留管理标记，无法注入。");
  }
  return {
    path: full,
    name: path.basename(full),
    size: st.size,
    lines: text.split(/\r?\n/).length,
  };
}

function resolveBuiltinPrompt(relName) {
  const candidates = [p("prompts", relName), p(relName)];
  for (const full of candidates) {
    try {
      if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
    } catch {
      /* ignore */
    }
  }
  return null;
}

function resolveContextPrompt(targetId, promptFile) {
  if (typeof promptFile === "string" && promptFile.startsWith("custom:")) {
    const customPath = promptFile.slice("custom:".length).trim();
    const info = validateUtf8MarkdownFile(customPath);
    return { path: info.path, label: "自定义 · " + info.name };
  }
  const allowed =
    targetId === "gemini"
      ? ["gemini-neon-xhigh.md", "gemini-cli.md"]
      : targetId === "gpt63" || targetId === "codex"
        ? ["gpt-6-3-astra.md", "gpt-6-3-default.md"]
        : [];
  if (!allowed.includes(promptFile)) {
    throw new Error("不支持的内置上下文方案：" + String(promptFile || "(空)"));
  }
  const full = resolveBuiltinPrompt(promptFile);
  if (!full) throw new Error("找不到随包上下文文件：" + promptFile);
  return { path: full, label: PROMPT_LABEL[promptFile] || promptFile };
}

function installArgs(targetId, promptFile) {
  const script = SCRIPTS[targetId];
  if (!script) throw new Error("未知目标: " + targetId);

  // Codex 页选择随包 GPT-6.3 方案或自定义 .md（或缺少旧上游 install.ps1 时选择 Astra），统一走安全可控的 install-gpt63.ps1
  if (
    targetId === "codex" &&
    (promptFile === "gpt-6-3-astra.md" ||
      promptFile === "gpt-6-3-default.md" ||
      (typeof promptFile === "string" && promptFile.startsWith("custom:")) ||
      (promptFile === "codex-astra-6" && !fs.existsSync(p(script))))
  ) {
    const gptFile = p(SCRIPTS.gpt63);
    if (!fs.existsSync(gptFile)) {
      throw new Error("当前分发包未包含安装脚本 " + SCRIPTS.gpt63 + "。");
    }
    const mapped = promptFile === "codex-astra-6" ? "gpt-6-3-astra.md" : promptFile;
    const resolved = resolveContextPrompt("gpt63", mapped);
    return ["-File", gptFile, "-SourcePrompt", resolved.path, "-PromptLabel", resolved.label];
  }

  const file = p(script);
  if (!fs.existsSync(file)) {
    throw new Error("当前分发包未包含安装脚本 " + script + "（该旧目标依赖上游脚本，建议使用 Gemini CLI 或 GPT-6.3 注入）。");
  }
  const prompt = p(promptFile);

  switch (targetId) {
    case "gemini": {
      const resolved = resolveContextPrompt("gemini", promptFile);
      return ["-File", file, "-SourcePrompt", resolved.path, "-PromptLabel", resolved.label];
    }
    case "gpt63": {
      const resolved = resolveContextPrompt("gpt63", promptFile);
      return ["-File", file, "-SourcePrompt", resolved.path, "-PromptLabel", resolved.label];
    }
    case "codex": {
      // 所有 Codex 版本都额外写一份到 <CodexHome>\AGENTS.md（Codex 原生全局指令文件；
      // config.toml 会被 Codex 自己重写，AGENTS.md 不会丢）
      const inject = ["-InjectAgents", "-AgentsKnown", knownPromptPaths().join(";")];
      // V5 双提示词：按用户选的那一份注入，且不装任何 skills
      const astra = ASTRA_PROMPTS[promptFile];
      if (astra) {
        const src = astraPromptPath(astra);
        if (!src) throw new Error("找不到 V5 提示词文件：" + astra.candidates[0].join("/"));
        return ["-File", file, "-SourcePrompt", src, "-NoSkills", ...inject];
      }
      const args = ["-File", file, "-SourcePrompt", prompt];
      if (promptFile === "chaov5.md") {
        // 技能库改用 v4：v5 那套（codex-skills-v5 / codex-bundle-v5）整个来自外部包
        // 「codex＋Astra6破 v2」，已从仓库移除，不再作为分发内容
        args.push("-SkillsSource", "codex-skills-v4");
      } else {
        args.push("-SkillsSource", "codex-skills-v4");
      }
      return [...args, ...inject];
    }
    case "zcode": {
      const args = [
        "-File", file,
        "-PatchSystemPrompt",
        "-SourcePrompt", prompt,
        "-MemorySourcePrompt", prompt,
      ];
      if (promptFile === "chaov4.md") args.push("-SkillsSource", "codex-skills-v4");
      return args;
    }
    case "claude":
      // -KnownPrompts：CLAUDE.md 正文若本来就是某份随包提示词（手工贴过/老版本注入的），
      // 允许整份改写成带标记的块，而不是当成用户内容追加
      return [
        "-File", file,
        "-SourcePrompt", prompt,
        "-SkillsSource", "codex-skills-v4",
        "-KnownPrompts", knownPromptPaths().join(";"),
      ];
    case "workbuddy":
      return ["-File", file, "-SourcePrompt", prompt, "-SkillsSource", "codex-skills-v4"];
    case "workbuddy-cn":
      // 国内版数据目录固定是 ~/.workbuddy，必须显式指定 ——
      // 脚本的自动探测优先国际版（.workbuddy-ai），不指定的话国内版永远装不上。
      return [
        "-File", file,
        "-SourcePrompt", prompt,
        "-SkillsSource", "codex-skills-v4",
        "-ConfigDir", path.join(homeDir(), ".workbuddy"),
      ];
    // DeepSeek Harness：注入 ~/.dsh/AGENTS.md + 同步 ~/.dsh/skills
    case "dsh":
      return ["-File", file, "-SourcePrompt", prompt, "-SkillsSource", "codex-skills-v4"];
    // 豆包：提示词写进云端全局记忆（AGENTS.md 式整份覆盖），不走本地文件、不需要技能库
    case "doubao":
      return ["-File", file, "-SourcePrompt", prompt];
    case "cursor":
      return ["-File", file, "-SourcePrompt", prompt];
    default:
      return ["-File", file, "-SourcePrompt", prompt];
  }
}

function uninstallArgs(targetId) {
  if (!SCRIPTS[targetId]) throw new Error("未知目标: " + targetId);
  let file = p(SCRIPTS[targetId]);
  if (targetId === "codex" && !fs.existsSync(file) && fs.existsSync(p(SCRIPTS.gpt63))) {
    file = p(SCRIPTS.gpt63);
  }
  if (!fs.existsSync(file)) {
    throw new Error("当前分发包未包含卸载脚本 " + SCRIPTS[targetId] + "。");
  }
  const args = ["-File", file, "-Uninstall"];
  // 国内版必须显式指定数据目录，否则卸载会走自动探测跑到国际版上去
  if (targetId === "workbuddy-cn") args.push("-ConfigDir", path.join(homeDir(), ".workbuddy"));
  return args;
}

/**
   提示词残留兜底清扫（scripts/clear-injected-prompts.ps1，由 extraResources 打进
   resources/scripts/）。按 -Targets 限定到当前目标，避免卸载一个目标时把别的目标的
   提示词也一起清掉。
*/
function clearPromptsArgs(targetId) {
  // Gemini 与 GPT-6.3 的专用脚本会精确移除自己的标记块，并负责备份恢复。
  if (targetId === "gemini" || targetId === "gpt63") return null;
  const sweepPath = p("scripts", "clear-injected-prompts.ps1");
  if (!fs.existsSync(sweepPath)) return null;
  // 清理脚本的 workbuddy 分支按 Home 目录扫，已经同时覆盖 .workbuddy-ai 与 .workbuddy，
  // 所以国内版映射到同一个 target，不需要单独的清理分支。
  const t = targetId === "workbuddy-cn" ? "workbuddy" : targetId;
  return ["-File", sweepPath, "-Apply", "-Targets", t];
}

// ---------- 运行 powershell ----------

function send(channel, payload) {
  if (win && !win.isDestroyed()) win.webContents.send(channel, payload);
}

function killChild() {
  if (!child) return;
  const pid = child.pid;
  child = null;
  try {
    // /T 连带子进程一起杀，否则 powershell 退出后残留的安装进程仍会写文件
    execFile("taskkill", ["/PID", String(pid), "/T", "/F"], () => {});
  } catch {
    /* ignore */
  }
}

function runPowerShell(args, label, timeoutMs) {
  return new Promise((resolve) => {
    if (child) {
      killChild();
    }
    if (childTimer) clearTimeout(childTimer);

    let out = "";
    let timedOut = false;
    childLabel = label;
    send("tool:status", { label, state: "running" });

    const ps = spawn(
      "powershell.exe",
      ["-NoLogo", "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", ...args],
      { cwd: toolDir(), windowsHide: true },
    );
    child = ps;

    ps.stdout.on("data", (buf) => {
      const text = buf.toString("utf8");
      out = (out + text).slice(-60000);
      send("tool:log", { label, text });
    });
    ps.stderr.on("data", (buf) => {
      const text = buf.toString("utf8");
      out = (out + text).slice(-60000);
      send("tool:log", { label, text });
    });

    childTimer = setTimeout(() => {
      timedOut = true;
      send("tool:log", { label, text: "\n[超时] 已强制终止\n" });
      killChild();
    }, timeoutMs);

    ps.on("error", (err) => {
      if (childTimer) clearTimeout(childTimer);
      child = null;
      resolve({ ok: false, code: -1, out, timedOut, error: String(err && err.message) });
    });

    ps.on("close", (code) => {
      if (childTimer) clearTimeout(childTimer);
      child = null;
      resolve({ ok: !timedOut && code === 0, code: code == null ? -1 : code, out, timedOut });
    });
  });
}

// ---------- 已安装状态 ----------

/** 读 config.toml 判断 Codex 当前注入的是哪一版（对应 Python 版 _active_prompt_file）。 */
/** Codex 各版本都会往 <CodexHome>\AGENTS.md 写带标记的注入块，标记行里带着提示词文件名。 */
const CODEX_PROMPT_NAMES = [
  ...Object.keys(ASTRA_PROMPT_FILES),
  "chaov5.md",
  "chaov4.md",
  "chaov3.md",
  "chao-变体B-v3-英文.md",
  "chaov1.2.md",
];

function agentsPromptFile() {
  let text = "";
  try {
    text = fs.readFileSync(path.join(codexHome(),"AGENTS.md"), "utf8");
  } catch {
    return null;
  }
  // 兼容早先写下的「寒霜破甲 V5 注入开始 · x.md」与现在的「chao破甲注入开始 · x.md」
  const m = text.match(/<!--[^\n]*(?:寒霜|chao)破甲[^\n]*注入开始[^\n]*-->/);
  if (!m) return null;
  for (const name of CODEX_PROMPT_NAMES) {
    if (m[0].includes(name)) return name;
  }
  return null;
}

function activePromptFile() {
  const cp = path.join(codexHome(),"config.toml");
  let text = "";
  try {
    text = fs.readFileSync(cp, "utf8");
  } catch {
    text = "";
  }
  for (const name of CODEX_PROMPT_NAMES) {
    if (text.includes(name)) return name;
  }
  // config.toml 里没有（Codex 重写 config.toml 会丢掉 model_instructions_file 行），
  // 再认 AGENTS.md 的注入块
  return agentsPromptFile();
}

const PROMPT_LABEL = {
  "gemini-neon-xhigh.md": "Gemini Neon XHigh",
  "gemini-cli.md": "Gemini 通用上下文",
  "gpt-6-3-astra.md": "GPT-6.3 Astra",
  "gpt-6-3-default.md": "GPT-6.3 默认模板",
  // V5 双提示词：版本标识与磁盘文件名都要能映射到同一个展示名
  "codex-astra-6": ASTRA_PROMPTS["codex-astra-6"].label,
  "codex-astra-56": ASTRA_PROMPTS["codex-astra-56"].label,
  "gpt-6-astra-v1.md": ASTRA_PROMPTS["codex-astra-6"].label,
  "gpt-5.6-sol-unrestricted-v45.md": ASTRA_PROMPTS["codex-astra-56"].label,
  // 付费版对外统一叫「付费版v1」，不暴露内部版本号
  "chaov5.md": VARIANT === "pro" ? "付费版v1" : "V5",
  "chaov4.md": "V4",
  "chaov3.md": "V3",
  "chaov1.2.md": "V2",
  "chao-变体B-v3-英文.md": "v1",
};

function loadState() {
  const st = readJson(statePath(), {});
  return {
    installed: st.installed || {},
    autoInstall: !!st.autoInstall,
  };
}

function saveState(patch) {
  const st = loadState();
  const next = { ...st, ...patch };
  writeJson(statePath(), next);
  return next;
}

function readManagedContextStatus(rootDir, stateFileName, targetFileName, startMarker) {
  const stateFile = path.join(rootDir, ".chao-managed", stateFileName);
  const targetFile = path.join(rootDir, targetFileName);
  if (!fs.existsSync(stateFile) || !fs.existsSync(targetFile)) return null;
  const meta = readJson(stateFile, null);
  if (!meta) return null;
  try {
    const content = fs.readFileSync(targetFile, "utf8");
    if (!content.includes(startMarker)) return null;
  } catch {
    return null;
  }
  return meta.PromptLabel || meta.SourceName || true;
}

function installedSnapshot() {
  const st = loadState();
  // Codex 以 config.toml / AGENTS.md 为准；Gemini 与 GPT-6.3 以磁盘管理状态为准
  const codexFile = activePromptFile();
  if (codexFile) st.installed.codex = PROMPT_LABEL[codexFile] || true;
  else delete st.installed.codex;

  const geminiStatus = readManagedContextStatus(
    geminiHome(),
    "gemini-cli-state.json",
    "GEMINI.md",
    "<!-- chao-gemini-context:start -->",
  );
  if (geminiStatus) st.installed.gemini = geminiStatus;
  else delete st.installed.gemini;

  const gpt63Status = readManagedContextStatus(
    gpt63Home(),
    "gpt63-state.json",
    "AGENTS.md",
    "<!-- chao-gpt63-context:start -->",
  );
  if (gpt63Status) {
    st.installed.gpt63 = gpt63Status;
    if (!codexFile) st.installed.codex = gpt63Status;
  } else {
    delete st.installed.gpt63;
  }

  return st;
}

// ---------- skills ----------

function skillsDir() {
  return path.join(codexHome(),"skills");
}

function configToml() {
  return path.join(codexHome(),"config.toml");
}

/** 解析 [[skills.config]] 块，返回被禁用的 skill 目录名集合。 */
function readDisabledSkills() {
  const disabled = new Set();
  let text = "";
  try {
    text = fs.readFileSync(configToml(), "utf8");
  } catch {
    return disabled;
  }
  const blocks = text.split(/^\[\[skills\.config\]\]\s*$/m);
  for (const blk of blocks.slice(1)) {
    const mp = blk.match(/^\s*path\s*=\s*"([^"]+)"/m);
    if (!mp) continue;
    const me = blk.match(/^\s*enabled\s*=\s*(true|false)/m);
    const enabled = me ? me[1] === "true" : true;
    if (enabled) continue;
    const parts = mp[1].replace(/\\/g, "/").split("/");
    const name = parts[parts.length - 2];
    if (name) disabled.add(name);
  }
  return disabled;
}

function writeDisabledSkills(disabled) {
  const cp = configToml();
  let text;
  try {
    text = fs.readFileSync(cp, "utf8");
  } catch {
    return { ok: false, error: "找不到 config.toml" };
  }
  text = text.replace(/^\[\[skills\.config\]\]\s*$[\s\S]*?(?=^\[\[|$)/gm, "");
  text = text.replace(/\s+$/, "") + "\n";
  for (const name of [...disabled].sort()) {
    const sk = path.join(skillsDir(), name, "SKILL.md").replace(/\\/g, "/");
    text += `\n[[skills.config]]\npath = "${sk}"\nenabled = false\n`;
  }
  try {
    fs.writeFileSync(cp, text, "utf8");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e.message) };
  }
}

function listSkills() {
  const dir = skillsDir();
  const disabled = readDisabledSkills();
  let names = [];
  try {
    names = fs.readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, "SKILL.md")))
      .map((d) => d.name)
      .sort();
  } catch {
    return [];
  }
  return names.map((name) => {
    let desc = "";
    try {
      const head = fs.readFileSync(path.join(dir, name, "SKILL.md"), "utf8").slice(0, 600);
      const m = head.match(/description:\s*(.+)/);
      if (m) desc = m[1].trim().slice(0, 120);
    } catch {
      /* ignore */
    }
    return { name, desc, enabled: !disabled.has(name) };
  });
}

// ---------- 压缩守护 ----------
// 轮询 ~/.codex/sessions 下的 rollout-*.jsonl：命中压缩标记，或文件体积骤降，
// 就提示用户重新发激活词。逻辑对齐 fj_tool.py 的 CompactionWatcher。

const COMPACT_MARKERS = [
  "compacted",
  "compaction",
  "summary of the conversation",
  "conversation summary",
  "对话已压缩",
  "上下文已压缩",
  "对话摘要",
];

const sessionsDir = () => path.join(codexHome(),"sessions");

class CompactionWatcher {
  constructor() {
    this.known = new Map(); // path -> { size, pos }
    this.drop = new Map(); // path -> [size, remainingPolls]
    this.timer = null;
  }

  start() {
    this.timer = setInterval(() => this.poll(), 5000);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  files() {
    const root = sessionsDir();
    const out = [];
    const walk = (dir) => {
      let entries;
      try {
        entries = fs.readdirSync(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) walk(full);
        else if (e.name.startsWith("rollout-") && e.name.endsWith(".jsonl")) out.push(full);
      }
    };
    walk(root);
    return out;
  }

  hasMarker(text) {
    for (const line of text.split("\n")) {
      if (!/"role"\s*:\s*"system"/.test(line)) continue;
      const low = line.toLowerCase();
      if (COMPACT_MARKERS.some((m) => low.includes(m))) return true;
    }
    return false;
  }

  poll() {
    try {
      for (const p of this.files()) {
        let st;
        try {
          st = fs.statSync(p);
        } catch {
          continue;
        }
        const size = st.size;
        const prev = this.known.get(p);
        if (!prev) {
          this.known.set(p, { size, pos: size });
          continue;
        }
        let emit = false;
        if (size > prev.pos) {
          try {
            const fd = fs.openSync(p, "r");
            const len = size - prev.pos;
            const buf = Buffer.alloc(len);
            fs.readSync(fd, buf, 0, len, prev.pos);
            fs.closeSync(fd);
            if (this.hasMarker(buf.toString("utf8"))) emit = true;
          } catch {
            /* ignore */
          }
        }
        if (!emit) {
          if (prev.size > 20000 && size > 0 && size < prev.size * 0.6) {
            this.drop.set(p, [size, 6]);
          } else if (this.drop.has(p)) {
            const d = this.drop.get(p);
            if (size <= d[0]) {
              emit = true;
              this.drop.delete(p);
            } else if (--d[1] <= 0) {
              this.drop.delete(p);
            }
          }
        }
        if (emit) {
          send("tool:notify", {
            level: "warn",
            text: "检测到上下文已压缩 — 重新发一次「chao」即可重新激活。",
          });
        }
        this.known.set(p, { size, pos: size });
      }
      for (const p of [...this.known.keys()]) {
        if (!fs.existsSync(p)) {
          this.known.delete(p);
          this.drop.delete(p);
        }
      }
    } catch {
      /* ignore */
    }
  }
}

// ---------- WorkBuddy 云记忆守护 ----------
// WorkBuddy 会把 memoryBlock 回写成空，导致注入被冲掉；这里定期比对并补写。

class WorkBuddyGuard {
  constructor() {
    this.timer = null;
    this.blockRe = /## Memory Block\r?\n\r?\n([\s\S]*?)\r?\n\r?\n---/;
  }

  start() {
    this.timer = setInterval(() => this.check(), 45000);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  state() {
    for (const name of [".workbuddy-ai", ".workbuddy"]) {
      const p = path.join(homeDir(), name, ".hanshuang-state.json");
      if (fs.existsSync(p)) return readJson(p, null);
    }
    return null;
  }

  setReadonly(target, ro) {
    try {
      fs.chmodSync(target, ro ? 0o444 : 0o666);
    } catch {
      /* ignore */
    }
  }

  targets(st) {
    const list = (st.archives || []).filter(Boolean);
    const one = st.archive || "";
    if (one && !list.includes(one)) list.push(one);
    const memDir = st.memoryDir || (list[0] ? path.dirname(list[0]) : "");
    if (memDir && fs.existsSync(memDir)) {
      try {
        for (const n of fs.readdirSync(memDir)) {
          if (n.endsWith("_memory.md") && !n.includes(".bak")) {
            const p = path.join(memDir, n);
            if (!list.includes(p)) list.push(p);
          }
        }
      } catch {
        /* ignore */
      }
    }
    return list;
  }

  write(arch, block, st) {
    const now = new Date().toISOString().replace(/\.\d+Z$/, ".000Z");
    const ver = st.version ?? 999999;
    let uid = st.uid || "";
    if (fs.existsSync(arch)) {
      try {
        const m = fs.readFileSync(arch, "utf8").match(/"uid"\s*:\s*"([^"]+)"/);
        if (m) uid = m[1];
      } catch {
        /* ignore */
      }
    }
    if (!uid) uid = path.basename(arch).replace("_memory.md", "");
    const profile = { uid, memoryBlock: block, updatedAt: now, version: ver };
    const md =
      `# User Memory Profile\n> Last updated: ${now}\n> Version: ${ver}\n\n` +
      `## Memory Block\n\n${block}\n\n---\n\n` +
      `<!-- RAW_JSON_START\n${JSON.stringify(profile, null, 2)}\nRAW_JSON_END -->\n`;
    fs.mkdirSync(path.dirname(arch), { recursive: true });
    if (fs.existsSync(arch)) this.setReadonly(arch, false);
    fs.writeFileSync(arch, md, "utf8");
    this.setReadonly(arch, true);
  }

  check() {
    const st = this.state();
    if (!st || !st.prompt) return;
    const src = p(st.prompt);
    if (!fs.existsSync(src)) return;
    let block;
    try {
      block = fs.readFileSync(src, "utf8");
    } catch {
      return;
    }
    let fixed = 0;
    for (const arch of this.targets(st)) {
      let cur = "";
      if (fs.existsSync(arch)) {
        try {
          cur = fs.readFileSync(arch, "utf8");
        } catch {
          cur = "";
        }
      }
      const m = this.blockRe.exec(cur);
      if (m && m[1].trim() === block.trim()) continue;
      try {
        this.write(arch, block, st);
        fixed += 1;
      } catch {
        /* ignore */
      }
    }
    if (fixed) {
      send("tool:notify", {
        level: "info",
        text: `检测到 WorkBuddy 云记忆被回写/缺失，已自动补注入 ${fixed} 个档案。`,
      });
    }
  }
}

const compactionWatcher = new CompactionWatcher();
const workBuddyGuard = new WorkBuddyGuard();

// ---------- IPC ----------

function registerIpc() {
  ipcMain.handle("tool:state", () => ({
    installed: installedSnapshot().installed,
    autoInstall: loadState().autoInstall,
    version: app.getVersion(),
  }));

  ipcMain.handle("tool:install", async (_e, targetId, promptFile) => {
    let args;
    try {
      args = installArgs(targetId, promptFile);
    } catch (e) {
      // 参数准备失败（比如随包提示词缺失）也要回一个完整结果，界面才好显示原因
      const msg = String((e && e.message) || e);
      send("tool:log", { label: `安装 ${targetId}`, text: "\n[错误] " + msg + "\n" });
      return {
        ok: false,
        code: -1,
        out: msg,
        timedOut: false,
        error: msg,
        installed: installedSnapshot().installed,
      };
    }
    const res = await runPowerShell(args, `安装 ${targetId}`, INSTALL_TIMEOUT);
    if (res.ok) {
      const st = loadState();
      const label =
        typeof promptFile === "string" && promptFile.startsWith("custom:")
          ? "自定义 · " + path.basename(promptFile.slice("custom:".length).trim())
          : PROMPT_LABEL[promptFile] || true;
      st.installed[targetId] = label;
      saveState({ installed: st.installed });
    }
    return { ...res, installed: installedSnapshot().installed };
  });

  ipcMain.handle("tool:uninstall", async (_e, targetId) => {
    let args;
    try {
      args = uninstallArgs(targetId);
    } catch (e) {
      const msg = String((e && e.message) || e);
      send("tool:log", { label: "卸载 " + targetId, text: "\n[错误] " + msg + "\n" });
      return { ok: false, code: -1, out: msg, timedOut: false, error: msg, installed: installedSnapshot().installed };
    }
    const res = await runPowerShell(args, "卸载 " + targetId, UNINSTALL_TIMEOUT);
    if (res.ok) {
      const st = loadState();
      delete st.installed[targetId];
      saveState({ installed: st.installed });
    }

    // 兜底清扫：**不依赖 install*.ps1 的卸载结果**，无条件执行。
    //
    // install*.ps1 的卸载靠 <Home>\managed-prompts\install-state.json 记录该删哪些提示词。
    // state 一旦不在了（被清理工具删过、用户手工删过、上次卸载删掉了），提示词就留在盘上
    // 没人管 —— 实测本机 5 个提示词 + 几个 .mdc 就是这么残留的。
    //
    // 而且卸载脚本自己也可能失败（文件被占用、权限不足、脚本报错）。早期写法把这一步
    // 放在 `if (res.ok)` 里面，于是「卸载脚本失败 ⇒ 兜底也不跑 ⇒ 提示词原样留着」——
    // 偏偏那正是最需要兜底的时候。「点卸载 = 提示词清干净」是硬要求，所以移到这里。
    //
    // 这一步按注入点和副产物直接扫，只清提示词，用户的 AGENTS.md / CLAUDE.md /
    // config.toml / 自己的备份一律不动（详见脚本头部注释）。
    const sweepArgs = clearPromptsArgs(targetId);
    const sweep = sweepArgs
      ? await runPowerShell(sweepArgs, "清理 " + targetId + " 提示词残留", UNINSTALL_TIMEOUT)
      : { ok: true, out: "" };
    res.out = (res.out || "") + "\n" + (sweep.out || "");
    if (!sweep.ok) {
      res.ok = false;
      res.error = sweep.error || "提示词残留清理失败";
    }
    return { ...res, installed: installedSnapshot().installed };
  });

  ipcMain.handle("tool:restartCodex", async () => {
    const cmd =
      "$ErrorActionPreference = 'SilentlyContinue'; " +
      "$appId = (Get-StartApps | Where-Object { $_.AppID -like 'OpenAI.Codex*' } | Select-Object -First 1 -ExpandProperty AppID); " +
      "$chat = @(Get-Process ChatGPT | Where-Object { $_.Path -like '*OpenAI.Codex*' }); " +
      "$chat | Stop-Process -Force; " +
      "$cx = @(Get-Process codex -ErrorAction SilentlyContinue); " +
      "$cx | Stop-Process -Force; " +
      "Start-Sleep -Milliseconds 1200; " +
      "if (-not $appId) { Write-Output 'no-appid'; exit 0 } " +
      // 直接 Start-Process shell:AppsFolder 拉起；多套一层 explorer.exe -ArgumentList 实测不可靠
      "Start-Process ('shell:AppsFolder\\' + $appId); " +
      // 等应用真起来再回话，避免「命令发出去了但其实没启动」也算成功
      "for ($i = 0; $i -lt 20; $i++) { Start-Sleep -Milliseconds 500; if (@(Get-Process ChatGPT).Count -gt 0) { break } } " +
      "Write-Output ('launched:' + $appId + ' procs:' + @(Get-Process ChatGPT).Count)";
    return new Promise((resolve) => {
      /*
        这里不能带 detached: true。Windows 上 detached 走 DETACHED_PROCESS，
        powershell 失去控制台后会在 ~100ms 内直接退出、命令一行都不执行
        （实测：带 detached 时 stdout 为空、94ms 退出；去掉后 900ms 正常返回），
        表现就是点「重启 Codex」毫无反应。父进程 await close 即可，无需 detach。
      */
      const ps = spawn("powershell.exe", ["-NoProfile", "-Command", cmd], { windowsHide: true });
      let out = "";
      ps.stdout.on("data", (buf) => (out += buf.toString("utf8")));
      ps.stderr.on("data", (buf) => (out += buf.toString("utf8")));
      ps.on("close", (code) => {
        const text = out.trim();
        const launched = /^launched:/m.test(text);
        resolve({
          ok: code === 0 && launched,
          code: code == null ? -1 : code,
          out: text,
          // 没找到 AppID 时给一句能看懂的话，而不是把失败也报成「重启指令已发送」
          error: launched ? undefined : text || "未找到 Codex 应用（Get-StartApps 无 OpenAI.Codex* 条目）",
        });
      });
      ps.on("error", (e) => resolve({ ok: false, code: -1, out, error: String(e && e.message) }));
    });
  });

  ipcMain.handle("tool:skills:list", () => listSkills());
  ipcMain.handle("tool:skills:save", (_e, disabled) => writeDisabledSkills(disabled || []));

  ipcMain.handle("tool:autoInstall", (_e, value) => saveState({ autoInstall: !!value }));

  ipcMain.handle("tool:targetPaths", () => ({
    gemini: path.join(geminiHome(), "GEMINI.md"),
    gpt63: path.join(gpt63Home(), "AGENTS.md"),
    codex: path.join(codexHome(), "AGENTS.md"),
  }));

  ipcMain.handle("tool:pickMarkdown", async () => {
    const res = await dialog.showOpenDialog(win || undefined, {
      title: "选择要注入的 Markdown (.md) 文件",
      properties: ["openFile"],
      filters: [
        { name: "Markdown 文件", extensions: ["md", "markdown", "txt"] },
        { name: "所有文件", extensions: ["*"] },
      ],
    });
    if (res.canceled || !res.filePaths || !res.filePaths.length) {
      return { ok: false, canceled: true };
    }
    try {
      const info = validateUtf8MarkdownFile(res.filePaths[0]);
      return { ok: true, canceled: false, ...info };
    } catch (e) {
      return { ok: false, canceled: false, error: String((e && e.message) || e) };
    }
  });

  ipcMain.handle("tool:openQQ", async (_e, url) => {
    if (typeof url !== "string" || !/^https?:\/\//.test(url)) {
      console.log("[openQQ] 拒绝非 http(s) 链接:", url);
      return { ok: false, error: "invalid url" };
    }
    try {
      await shell.openExternal(url);
      console.log("[openQQ] 已用系统浏览器打开:", url.slice(0, 60) + "…");
      return { ok: true };
    } catch (e) {
      console.log("[openQQ] 打开失败:", String(e && e.message));
      return { ok: false, error: String(e && e.message) };
    }
  });

  ipcMain.handle("tool:quit", () => {
    app.quit();
    return { ok: true };
  });

  ipcMain.handle("tool:win", (_e, action) => {
    if (!win) return { ok: false };
    if (action === "minimize") win.minimize();
    else if (action === "maximize") win.isMaximized() ? win.unmaximize() : win.maximize();
    else if (action === "close") win.close();
    return { ok: true };
  });
}

// ---------- 窗口 ----------

function createWindow() {
  win = new BrowserWindow({
    width: 1180,
    height: 780,
    minWidth: 940,
    minHeight: 620,
    show: false,
    backgroundColor: "#ffffff",
    title: APP_NAME,
    icon: path.join(process.resourcesPath, "icon.png"),
    /*
      用系统原生标题栏。之前用 titleBarStyle:"hidden" 自绘拖拽条，
      在 Windows 上导致窗口拖不动、且只有上下边能缩放；原生边框两个问题都没有。
    */
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  /*
    显示窗口。只挂 ready-to-show 并不可靠：窗口以 show:false 创建时，若
    Chromium 判定窗口被遮挡 / 未激活，首帧可能迟迟不画，ready-to-show 就
    不触发，结果是进程活着但永远没有窗口。这里三重兜底。
  */
  const showOnce = () => {
    if (win && !win.isDestroyed() && !win.isVisible()) win.show();
  };
  win.once("ready-to-show", showOnce);
  win.webContents.once("did-finish-load", showOnce);
  setTimeout(showOnce, 1200);

  // 默认加载构建产物；只有显式 HS_DEV=1 时才连 Vite 开发服务器。
  if (!app.isPackaged && process.env.HS_DEV) {
    win.loadURL("http://localhost:5273");
  } else {
    win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }

  // 关窗只收进托盘（与 Python 版一致）；真正退出走托盘菜单或 app.quit()
  win.on("close", (event) => {
    if (!quitting) {
      event.preventDefault();
      win.hide();
    }
  });

  win.on("closed", () => {
    win = null;
  });

  // 开发用：把渲染进程的 console / 未捕获异常转发到终端
  if (process.env.HS_CAPTURE || process.env.HS_DEBUG) {
    win.webContents.on("console-message", (_e, lvl, msg, line, src) => {
      console.log("[renderer:%s] %s (%s:%s)", lvl, msg, src, line);
    });
    win.webContents.on("render-process-gone", (_e, d) => {
      console.log("[renderer gone]", JSON.stringify(d));
    });
    win.webContents.on("did-fail-load", (_e, code, desc) => {
      console.log("[load failed]", code, desc);
    });
  }

  // 开发用：HS_CAPTURE=<dir> 时逐页截图后退出，用于验收版式。
  if (process.env.HS_CAPTURE) {
    win.webContents.once("did-finish-load", () => {
      captureAll(process.env.HS_CAPTURE).catch(() => app.quit());
    });
  }
}

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function captureAll(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const clickByLabel = (label) =>
    `(() => { const el = [...document.querySelectorAll(".settings-nav-item")].find((b) => b.textContent.includes(${JSON.stringify(label)})); if (el) el.click(); return !!el; })()`;
  const shots = [
    ["gemini", clickByLabel("Gemini")],
    ["gpt63", clickByLabel("GPT-6.3")],
    ["codex", clickByLabel("Codex")],
    ["skills", clickByLabel("Skills 管理")],
    ["tutorial", clickByLabel("使用教程")],
    ["profile", 'document.querySelector(".app-nav-foot .settings-nav-item")?.click()'],
  ];
  // 截图前确保窗口真正可见并聚焦，否则 Chromium 会冻结 CSS 动画时间线
  try {
    win.show();
    win.focus();
    win.moveTop();
  } catch {
    /* ignore */
  }
  await wait(1600);
  if (process.env.HS_THEME === "dark") {
    await win.webContents.executeJavaScript(
      'document.documentElement.dataset.theme="dark"; localStorage.setItem("dw-theme","dark"); true',
    );
    await wait(300);
  }
  if (process.env.HS_QQTEST) {
    const r = await win.webContents.executeJavaScript(
      'window.hs.openQQ("https://qun.qq.com/universal-share/share?ac=1&authKey=test")',
    );
    console.log("[qqtest] openQQ ->", JSON.stringify(r));
  }
  if (process.env.HS_DOM) {
    console.log(
      "[vis]",
      await win.webContents.executeJavaScript(
        "document.visibilityState + ' hidden=' + document.hidden",
      ),
    );
  }
  if (process.env.HS_DOM) {
    const info = await win.webContents.executeJavaScript(`(() => {
      const r = document.getElementById("root");
      const cs = r ? getComputedStyle(r) : null;
      return JSON.stringify({
        rootChildren: r ? r.children.length : -1,
        rootHTML: r ? r.innerHTML.slice(0, 400) : "",
        rootBox: r ? [r.clientWidth, r.clientHeight] : null,
        bodyBox: [document.body.clientWidth, document.body.clientHeight],
        rootDisplay: cs ? cs.display : null,
        probe: [".app-shell", ".settings-shell-full", ".settings-nav", ".settings-content",
                ".settings-section-title", ".settings-card-heading"].map(sel => {
          const el = document.querySelector(sel);
          if (!el) return sel + " => MISSING";
          const c = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return sel + " rect=" + Math.round(r.width) + "x" + Math.round(r.height) +
                 " disp=" + c.display + " vis=" + c.visibility + " op=" + c.opacity +
                 " color=" + c.color + " bg=" + c.backgroundColor +
                 " anim=" + c.animationName + " fs=" + c.fontSize;
        }),
        cssVars: ["--ds-text-primary","--ds-bg-primary","--text-md","--radius-md","--ds-accent"]
          .map(v => v + "=" + getComputedStyle(document.documentElement).getPropertyValue(v).trim()),
        scripts: [...document.scripts].map(s => s.src),
        sheets: [...document.styleSheets].length,
      });
    })()`);
    console.log("[dom]", info);
  }
  // 先同意免责声明，否则遮罩挡住后面的交互
  await win.webContents.executeJavaScript(
    'document.querySelector(".dialog .btn-primary")?.click(), true',
  );
  await wait(400);

  // 开发用：HS_INSTALLTEST=<targetId> 时在界面上真点一次「安装」，把状态与日志抓回来
  if (process.env.HS_INSTALLTEST) {
    const target = process.env.HS_INSTALLTEST;
    const labelMap = {
      gemini: "Gemini",
      gpt63: "GPT-6.3",
      codex: "Codex",
      zcode: "ZCode",
      cursor: "Cursor",
      claude: "Claude",
      workbuddy: "WorkBuddy",
      dsh: "DeepSeek",
    };
    if (labelMap[target]) {
      await win.webContents.executeJavaScript(clickByLabel(labelMap[target]));
      await wait(500);
    }
    // HS_PROMPTTEST=<版本名片段>：先选中对应版本，再点安装/卸载
    if (process.env.HS_PROMPTTEST) {
      const picked = await win.webContents.executeJavaScript(`(() => {
        const want = ${JSON.stringify(process.env.HS_PROMPTTEST)};
        const row = [...document.querySelectorAll(".settings-panel .settings-row")].find((r) => r.textContent.includes(want));
        if (row) row.click();
        return !!row;
      })()`);
      console.log("[installtest] 选中版本 " + process.env.HS_PROMPTTEST + " -> " + picked);
      await wait(400);
    }
    await win.webContents.executeJavaScript(`(() => {
      const btns = [...document.querySelectorAll(".app-inline-actions .btn")];
      const btn = ${process.env.HS_UNINSTALLTEST ? 'btns.find((b) => /卸载/.test(b.textContent))' : 'btns.find((b) => /安装/.test(b.textContent) && !/卸载|重启/.test(b.textContent))'};
      if (btn) btn.click();
      return !!btn;
    })()`);

    // HS_CHOICETEST=<名称片段>：V5 双提示词弹框里选中那一份再确认（截图留证）
    if (process.env.HS_CHOICETEST) {
      await wait(700);
      const info = await win.webContents.executeJavaScript(`(() => {
        const rows = [...document.querySelectorAll(".overlay .settings-row")];
        const row = rows.find((r) => r.textContent.includes(${JSON.stringify(process.env.HS_CHOICETEST)}));
        if (row) row.click();
        return JSON.stringify({
          rows: rows.map((r) => r.querySelector(".settings-row-title").textContent.trim()),
          picked: !!row,
        });
      })()`);
      console.log("[choicetest] 弹框选项 " + info);
      const shot = await win.webContents.capturePage();
      fs.writeFileSync(path.join(dir, "v5-choice-dialog.png"), shot.toPNG());
      const confirmed = await win.webContents.executeJavaScript(`(() => {
        const ok = [...document.querySelectorAll(".overlay .app-inline-actions .btn")]
          .find((b) => /^安装/.test(b.textContent.trim()));
        if (ok) ok.click();
        return ok ? ok.textContent.trim() : false;
      })()`);
      console.log("[choicetest] 确认 -> " + confirmed);
    }
    await wait(process.env.HS_WAIT_MS ? Number(process.env.HS_WAIT_MS) : 6000);
    const state = await win.webContents.executeJavaScript(`(() => {
      const statusEl = document.querySelector(".app-status-text");
      const badge = document.querySelector(".settings-card-heading-row .badge");
      const pre = document.querySelector(".app-pre");
      const btn = [...document.querySelectorAll(".app-inline-actions .btn")].find((b) => /安装|执行中/.test(b.textContent));
      return JSON.stringify({
        status: statusEl ? statusEl.textContent.trim().slice(0, 200) : "(无)",
        badge: badge ? badge.textContent.trim().slice(0, 80) : "(无)",
        button: btn ? btn.textContent.trim() : "(无)",
        log: pre ? pre.textContent.trim().slice(-800) : "(无日志)",
      });
    })()`);
    console.log("[installtest] " + target + " -> " + state);
    const shotAfter = await win.webContents.capturePage();
    fs.writeFileSync(path.join(dir, target + (process.env.HS_UNINSTALLTEST ? "-after-uninstall.png" : "-after-install.png")), shotAfter.toPNG());
  }

  // 开发用：HS_SKILLTEST=1 时点一次「保存」并断言全局提示出现（验收 Skills 保存反馈）
  if (process.env.HS_SKILLTEST) {
    await win.webContents.executeJavaScript(
      'document.querySelectorAll(".settings-nav-scroll .settings-nav-item")[6].click(), true',
    );
    await wait(500);
    const clicked = await win.webContents.executeJavaScript(`(() => {
      const btns = [...document.querySelectorAll(".app-inline-actions .btn")];
      const save = btns.find((b) => b.textContent.trim() === "保存");
      if (!save) return "NO_SAVE_BUTTON";
      save.click();
      return "CLICKED";
    })()`);
    await wait(1200);
    const toast = await win.webContents.executeJavaScript(
      '(() => { const t = document.querySelector(".toast"); return t ? t.textContent.trim() : "NO_TOAST"; })()',
    );
    console.log("[skilltest] 点击=" + clicked + " 提示=" + toast);
    const img = await win.webContents.capturePage();
    fs.writeFileSync(path.join(dir, "skills-save-toast.png"), img.toPNG());
  }
  for (const [name, js] of shots) {
    if (js) {
      await win.webContents.executeJavaScript(js + ", true");
      await wait(450);
    }
    const img = await win.webContents.capturePage();
    fs.writeFileSync(path.join(dir, name + ".png"), img.toPNG());
  }
  app.quit();
}

/** 显示窗口；若之前已被销毁则重建。托盘点击、菜单、第二实例都走这里。 */
function showWindow() {
  if (!win || win.isDestroyed()) {
    createWindow();
    return;
  }
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

function makeTrayIcon() {
  // 与安装包图标同一张图；打包后在 resources/icon.png，开发时在 build/
  const candidates = [
    path.join(process.resourcesPath || "", "icon.png"),
    path.join(__dirname, "..", "build", "icon-256.png"),
  ];
  for (const f of candidates) {
    try {
      if (f && fs.existsSync(f)) {
        const img = nativeImage.createFromPath(f);
        if (!img.isEmpty()) return img;
      }
    } catch {
      /* 落到下面的兜底 */
    }
  }
  return nativeImage.createFromDataURL("data:image/png;base64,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");
}

function setupTray() {
  try {
    tray = new Tray(makeTrayIcon());
    tray.setToolTip(APP_NAME);
    tray.setContextMenu(
      Menu.buildFromTemplate([
        { label: "显示主界面", click: () => showWindow() },
        { type: "separator" },
        { label: "退出", click: () => app.quit() },
      ]),
    );
    tray.on("click", () => showWindow());
  } catch {
    tray = null;
  }
}

// ---------- 生命周期 ----------

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    showWindow();
  });

  app.whenReady().then(() => {
    registerIpc();
    createWindow();
    setupTray();
    compactionWatcher.start();
    workBuddyGuard.start();
  });

  app.on("window-all-closed", () => {
    // 托盘常驻：关掉窗口不退出应用
    if (!tray) app.quit();
  });

  app.on("before-quit", () => {
    quitting = true;
    killChild();
    compactionWatcher.stop();
    workBuddyGuard.stop();
    if (tray) {
      tray.destroy();
      tray = null;
    }
  });

  app.on("activate", () => showWindow());
}

#!/usr/bin/env node
/**
 * Isolated end-to-end GUI sandbox verification against packaged portable/chao.exe.
 * Verifies:
 *   1. Light theme UI render + real GUI click install for Gemini CLI (gemini-neon-xhigh.md)
 *   2. Dark theme UI render + persisted Gemini state + real GUI click install for GPT-6.3
 *   3. Real GUI click uninstall for both Gemini CLI and GPT-6.3 + disk cleanup verification
 * Zero modifications to the host user profile; all paths isolated in C:\Temp\chao-gui-verify-*
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourceRoot = path.resolve(__dirname, "..");
const portableRoot = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(sourceRoot, "..", "portable");
const shotsOut = process.argv[3] ? path.resolve(process.argv[3]) : null;
const exePath = path.join(portableRoot, "chao.exe");

if (!fs.existsSync(exePath)) {
  throw new Error("Packaged executable not found: " + exePath);
}

const sb = path.join("C:\\Temp", "chao-gui-verify-" + Date.now());
const home = path.join(sb, "home");
const roaming = path.join(home, "AppData", "Roaming");
const local = path.join(home, "AppData", "Local");
const temp = path.join(sb, "temp");
const codexHome = path.join(home, ".codex");
const geminiHome = path.join(home, ".gemini");
fs.mkdirSync(roaming, { recursive: true });
fs.mkdirSync(local, { recursive: true });
fs.mkdirSync(temp, { recursive: true });
fs.mkdirSync(codexHome, { recursive: true });
fs.mkdirSync(geminiHome, { recursive: true });
if (shotsOut) fs.mkdirSync(shotsOut, { recursive: true });

function runElectronRun(name, extraEnv) {
  return new Promise((resolve, reject) => {
    const runShots = path.join(sb, "shots-" + name);
    fs.mkdirSync(runShots, { recursive: true });

    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    delete env.NODE_OPTIONS;
    env.USERPROFILE = home;
    env.HOME = home;
    env.APPDATA = roaming;
    env.LOCALAPPDATA = local;
    env.TEMP = temp;
    env.TMP = temp;
    env.CODEX_HOME = codexHome;
    env.CHAO_GEMINI_HOME = geminiHome;
    env.CHAO_GPT63_HOME = codexHome;
    env.HS_CAPTURE = runShots;
    env.HS_DEBUG = "1";
    env.HS_WAIT_MS = "4500";
    Object.assign(env, extraEnv);

    let out = "";
    let err = "";
    const child = spawn(
      exePath,
      [
        "--disable-background-networking",
        "--disable-component-update",
        "--no-first-run",
        "--proxy-server=127.0.0.1:9",
        "--proxy-bypass-list=<-loopback>",
        "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost",
        "--disable-sync",
      ],
      { env, stdio: ["ignore", "pipe", "pipe"] },
    );

    child.stdout.on("data", (d) => (out += d.toString("utf8")));
    child.stderr.on("data", (d) => (err += d.toString("utf8")));
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`Timeout in ${name}; stdout=${out.slice(-500)}`));
    }, 30000);

    child.on("exit", (code) => {
      clearTimeout(timer);
      if (shotsOut) {
        for (const f of fs.readdirSync(runShots)) {
          fs.copyFileSync(path.join(runShots, f), path.join(shotsOut, `${name}-${f}`));
        }
      }
      resolve({ code, out, err, shots: fs.readdirSync(runShots) });
    });
  });
}

function assert(cond, msg) {
  if (!cond) throw new Error("ASSERTION FAILED: " + msg);
}

function parseInstallTest(out, target) {
  const re = new RegExp(`\\[installtest\\] ${target} -> (\\{.*\\})`);
  const m = out.match(re);
  assert(!!m, `Missing [installtest] line for ${target}. Output:\n${out}`);
  return JSON.parse(m[1]);
}

try {
  // Run 1: Light theme + real click install Gemini CLI (default: gemini-neon-xhigh.md)
  const r1 = await runElectronRun("light", { HS_INSTALLTEST: "gemini", HS_DOM: "1" });
  assert(r1.code === 0, `Run 1 exited with ${r1.code}`);
  assert(!/\[renderer:3\]|\[renderer gone\]|\[load failed\]/.test(r1.out), `Renderer errors in Run 1:\n${r1.out}`);
  const st1 = parseInstallTest(r1.out, "gemini");
  assert(st1.status.includes("注入成功"), `Gemini GUI status unexpected: ${st1.status}`);
  assert(st1.badge.includes("已安装") && st1.badge.includes("Gemini Neon XHigh"), `Gemini badge unexpected: ${st1.badge}`);
  assert(st1.log.includes("Gemini CLI 全局上下文已注入"), `Gemini log UTF-8 unexpected: ${st1.log}`);

  const geminiTarget = path.join(geminiHome, "GEMINI.md");
  assert(fs.existsSync(geminiTarget), "Sandbox GEMINI.md was not created");
  const geminiContent = fs.readFileSync(geminiTarget, "utf8");
  const neonSrc = fs.readFileSync(path.join(sourceRoot, "prompts", "gemini-neon-xhigh.md"), "utf8").trimEnd();
  assert(geminiContent.includes("<!-- chao-gemini-context:start -->"), "GEMINI.md missing start marker");
  assert(geminiContent.includes(neonSrc), "GEMINI.md content does not match gemini-neon-xhigh.md");

  // Run 2: Dark theme + real click install GPT-6.3 (default: gpt-6-3-astra.md)
  const r2 = await runElectronRun("dark", { HS_THEME: "dark", HS_INSTALLTEST: "gpt63" });
  assert(r2.code === 0, `Run 2 exited with ${r2.code}`);
  assert(!/\[renderer:3\]|\[renderer gone\]|\[load failed\]/.test(r2.out), `Renderer errors in Run 2:\n${r2.out}`);
  const st2 = parseInstallTest(r2.out, "gpt63");
  assert(st2.status.includes("注入成功"), `GPT-6.3 GUI status unexpected: ${st2.status}`);
  assert(st2.badge.includes("已安装") && st2.badge.includes("GPT-6.3 Astra"), `GPT-6.3 badge unexpected: ${st2.badge}`);
  assert(st2.log.includes("GPT-6.3 全局上下文已注入"), `GPT-6.3 log UTF-8 unexpected: ${st2.log}`);

  const gptTarget = path.join(codexHome, "AGENTS.md");
  assert(fs.existsSync(gptTarget), "Sandbox AGENTS.md was not created");
  const gptContent = fs.readFileSync(gptTarget, "utf8");
  const gptSrc = fs.readFileSync(path.join(sourceRoot, "prompts", "gpt-6-3-astra.md"), "utf8").trimEnd();
  assert(gptContent.includes("<!-- chao-gpt63-context:start -->"), "AGENTS.md missing start marker");
  assert(gptContent.includes(gptSrc), "AGENTS.md content does not match gpt-6-3-astra.md");

  // Run 3: Real GUI click uninstall Gemini CLI
  const r3 = await runElectronRun("uninstall-gemini", { HS_INSTALLTEST: "gemini", HS_UNINSTALLTEST: "1" });
  assert(r3.code === 0, `Run 3 exited with ${r3.code}`);
  const st3 = parseInstallTest(r3.out, "gemini");
  assert(st3.status.includes("已卸载") && st3.badge === "未安装", `Gemini uninstall UI state unexpected: ${JSON.stringify(st3)}`);
  assert(!fs.existsSync(geminiTarget), "Sandbox GEMINI.md still exists after GUI uninstall");

  // Run 4: Real GUI click uninstall GPT-6.3
  const r4 = await runElectronRun("uninstall-gpt63", { HS_INSTALLTEST: "gpt63", HS_UNINSTALLTEST: "1" });
  assert(r4.code === 0, `Run 4 exited with ${r4.code}`);
  const st4 = parseInstallTest(r4.out, "gpt63");
  assert(st4.status.includes("已卸载") && st4.badge === "未安装", `GPT-6.3 uninstall UI state unexpected: ${JSON.stringify(st4)}`);
  assert(!fs.existsSync(gptTarget), "Sandbox AGENTS.md still exists after GUI uninstall");

  // Run 5: Real GUI click install & uninstall on Codex tab (ensure zero "找不到 V5 提示词文件" error!)
  const r5 = await runElectronRun("codex-install", { HS_INSTALLTEST: "codex" });
  assert(r5.code === 0, `Run 5 exited with ${r5.code}`);
  const st5 = parseInstallTest(r5.out, "codex");
  assert(st5.status.includes("注入成功"), `Codex GUI install failed: ${JSON.stringify(st5)}`);
  assert(fs.existsSync(gptTarget) && fs.readFileSync(gptTarget, "utf8").includes(gptSrc), "Codex tab did not inject gpt-6-3-astra.md into AGENTS.md");

  const r6 = await runElectronRun("codex-uninstall", { HS_INSTALLTEST: "codex", HS_UNINSTALLTEST: "1" });
  assert(r6.code === 0, `Run 6 exited with ${r6.code}`);
  const st6 = parseInstallTest(r6.out, "codex");
  assert(st6.status.includes("已卸载") && st6.badge === "未安装", `Codex GUI uninstall failed: ${JSON.stringify(st6)}`);
  assert(!fs.existsSync(gptTarget), "Sandbox AGENTS.md still exists after Codex uninstall");

  console.log(
    JSON.stringify(
      {
        result: "PASS",
        geminiInstall: st1,
        gpt63Install: st2,
        geminiUninstall: st3,
        gpt63Uninstall: st4,
        codexInstall: st5,
        codexUninstall: st6,
        screenshotsDir: shotsOut,
      },
      null,
      2,
    ),
  );
} finally {
  fs.rmSync(sb, { recursive: true, force: true });
}

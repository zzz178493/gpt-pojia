# Validation summary

This report records checks on the packaged Windows release, not a reproducible source build.

## Runtime checks

- Native Electron process: launched in isolated temporary HOME/APPDATA/LOCALAPPDATA/CODEX_HOME; main window and preload state API loaded; clean app.quit() exit status 0.
- UI: window/application name chao; avatar loaded at 256×256; profile displays and copies group ID 1132887069.
- Help: in both themes, clicking 不会用点这里 invokes https://qm.qq.com/q/OxEVRubrc4. This exact URL was decoded locally from the user-provided group QR image. shell.openExternal was intercepted before clicking; no browser or QQ was opened.
- Background: the user-provided JPEG loads at 1264×853 in both light and dark themes. The packaged asset is byte-for-byte identical to the input; screenshots were inspected for background visibility and readable text/buttons.
- Relay action: intercepted URL https://chaoapi.com/register; external networking was blocked and the URL was not opened.
- Renderer/page and console errors: 0; external requests observed: 0.
- Rollback: restored copy produced baseline title, group ID, image and relay values; full source/rollback tree comparison matched.

## Integrity

- Modified executable SHA-256: 1ffcaf136a845650c083bff24c53b149897069ec58d6ac0aaafc44f311acfaaa.
- Modified ASAR SHA-256: e4040026ffc349c24a6ba89ca6147d7a154eb22fac3b7fe0bdc4afe969b0f739.
- Modified ASAR header SHA-256: 1bfeffa05ba88ad842547af16fe1793599a397b8119eb5a4b8d766f9803c4160.
- Background JPEG SHA-256: cbb81932752da7da0eadb336251125e093aaceec0b89127f1bc970e8f26183a4.
- PE checksum and embedded ASAR integrity: PASS.
- All ASAR member integrity hashes and JavaScript syntax checks: PASS.

## Not tested / unavailable

- Install/injection actions were not run. The original portable distribution omits the PowerShell install scripts referenced by the app.
- The extracted renderer is compiled JS/CSS. The original renderer source and build pipeline are not included; this repository is not yet a reproducible source build.
- Link destinations were captured locally; the tests do not verify live QQ membership, invitation expiry or relay availability. Chromium used proxy/DNS blocking arguments; page HTTP(S) requests were also intercepted during the help/background test. These observations do not constitute OS-wide network monitoring.

## Gemini CLI source integration (2026-12-13)

- The source snapshot adds an installer that manages a marked block in ~/.gemini/GEMINI.md. It preserves the existing UTF-8 BOM, validates UTF-8 strictly, and uses .NET SHA-256 without relying on Get-FileHash module autoloading.
- Windows PowerShell parser checks passed with 0 errors for install-gemini-cli.ps1 and tests/verify-gemini-cli.ps1. node --check passed for electron/main.cjs and the compiled renderer bundle; git diff --check exited 0.
- The isolated regression script completed 17 installer actions: 11 expected-success actions exited 0 and 6 expected-rejection actions exited 1. All 12 assertions passed.
- Verified: install/uninstall for new and existing files; idempotent reinstall; byte-exact restoration of a UTF-8 BOM fixture; preservation of user edits outside the managed block; safe rejection of UTF-16 and malformed UTF-8 without changing target bytes; safe rejection of tampered backup path, backup hash, and target path without changing target bytes; duplicate-marker refusal without changing target bytes.
- The raw command/stdout/stderr/exit-code record is saved in the task workspace under gemini-package-validation-6/evidence.txt. Re-run with powershell -ExecutionPolicy Bypass -File tests/verify-gemini-cli.ps1.
- Static inspection confirms the renderer card, icon map, main-process target route, and prompt whitelist. The GUI was not launched, the EXE was not rebuilt, and Gemini CLI itself was not started to verify runtime context consumption.
- This is a packaged source snapshot, not a reproducible source build: original renderer sources, build configuration, lockfile, and most upstream injection scripts are missing.
- The GPT-6.3 user file is stored byte-for-byte in docs/archived-prompts/ and is not wired into runtime prompt selection or installed configuration.
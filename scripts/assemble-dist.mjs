#!/usr/bin/env node
/**
 * Reproducibly assembles dist/assets/index-D2DKiAoL.js and dist/assets/index-CK37opAe.css
 * from renderer/vendor/* + renderer/app-ui.js + renderer/chao-theme.css.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const vendorJs = fs.readFileSync(path.join(root, "renderer", "vendor", "react-runtime.js"), "utf8");
const appUiJs = fs.readFileSync(path.join(root, "renderer", "app-ui.js"), "utf8");
const outJs = path.join(root, "dist", "assets", "index-D2DKiAoL.js");

const vendorCss = fs.readFileSync(path.join(root, "renderer", "vendor", "base-design.css"), "utf8");
const themeCss = fs.readFileSync(path.join(root, "renderer", "chao-theme.css"), "utf8");
const outCss = path.join(root, "dist", "assets", "index-CK37opAe.css");

fs.writeFileSync(outJs, vendorJs + "\n" + appUiJs, "utf8");
fs.writeFileSync(outCss, vendorCss + "\n" + themeCss, "utf8");

execFileSync(process.execPath, ["--check", outJs], { stdio: "inherit" });
console.log("Assembled dist assets cleanly:");
console.log(" -", path.relative(root, outJs), fs.statSync(outJs).size, "bytes");
console.log(" -", path.relative(root, outCss), fs.statSync(outCss).size, "bytes");

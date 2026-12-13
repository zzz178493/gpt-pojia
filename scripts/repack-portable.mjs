#!/usr/bin/env node
/**
 * Updates portable/resources/app.asar from source/, recalculates per-file SHA-256
 * ASAR integrity blocks, updates chao.exe's embedded ELECTRONASAR header hash and
 * Windows PE Optional Header CheckSum, and syncs runtime PowerShell scripts & prompts.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourceRoot = path.resolve(__dirname, "..");
const portableRoot = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(sourceRoot, "..", "portable");

const asarPath = path.join(portableRoot, "resources", "app.asar");
const exePath = path.join(portableRoot, "chao.exe");
const BLOCK_SIZE = 4 * 1024 * 1024;

function sha256Hex(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function fileIntegrity(buf) {
  const blocks = [];
  if (buf.length === 0) {
    blocks.push(sha256Hex(buf));
  } else {
    for (let off = 0; off < buf.length; off += BLOCK_SIZE) {
      blocks.push(sha256Hex(buf.subarray(off, Math.min(off + BLOCK_SIZE, buf.length))));
    }
  }
  return {
    algorithm: "SHA256",
    hash: sha256Hex(buf),
    blockSize: BLOCK_SIZE,
    blocks,
  };
}

function readAsar(filePath) {
  const buf = fs.readFileSync(filePath);
  const headerPickleSize = buf.readUInt32LE(4);
  const headerLen = buf.readUInt32LE(12);
  const headerBuf = buf.subarray(16, 16 + headerLen);
  const header = JSON.parse(headerBuf.toString("utf8"));
  const dataOffset = 8 + headerPickleSize;
  return { buf, header, headerBuf, dataOffset };
}

function overlayAsar(existingAsarPath, replacements) {
  const { buf, header, dataOffset } = readAsar(existingAsarPath);
  const replaceMap = new Map(Object.entries(replacements));
  const chunks = [];
  let cursor = 0;

  function rebuildNode(node, relPrefix = "") {
    if (node.files) {
      const outFiles = {};
      for (const [name, child] of Object.entries(node.files)) {
        const rel = relPrefix ? `${relPrefix}/${name}` : name;
        outFiles[name] = rebuildNode(child, rel);
      }
      return { files: outFiles };
    }
    if (node.unpacked) {
      return { ...node };
    }
    let data;
    if (replaceMap.has(relPrefix)) {
      data = replaceMap.get(relPrefix);
      replaceMap.delete(relPrefix);
    } else {
      const off = Number(node.offset);
      data = buf.subarray(dataOffset + off, dataOffset + off + node.size);
    }
    const entry = {
      size: data.length,
      offset: String(cursor),
      integrity: fileIntegrity(data),
    };
    if (node.executable) entry.executable = true;
    chunks.push(data);
    cursor += data.length;
    return entry;
  }

  const newHeader = rebuildNode(header);
  if (replaceMap.size > 0) {
    throw new Error("Unmatched replacement paths: " + [...replaceMap.keys()].join(", "));
  }

  const headerStr = JSON.stringify(newHeader);
  const headerBytes = Buffer.from(headerStr, "utf8");
  const headerLen = headerBytes.length;
  const paddedLen = (headerLen + 3) & ~3;
  const padBytes = Buffer.alloc(paddedLen - headerLen);

  const prefix = Buffer.alloc(16);
  prefix.writeUInt32LE(4, 0);
  prefix.writeUInt32LE(paddedLen + 8, 4);
  prefix.writeUInt32LE(paddedLen + 4, 8);
  prefix.writeUInt32LE(headerLen, 12);

  const outBuf = Buffer.concat([prefix, headerBytes, padBytes, ...chunks]);
  const newHeaderHash = sha256Hex(headerBytes);
  return { outBuf, newHeaderHash, oldHeaderHash: sha256Hex(buf.subarray(16, 16 + buf.readUInt32LE(12))) };
}

function computePeChecksum(exeBuf, checksumOff) {
  let sum = 0n;
  const len = exeBuf.length;
  for (let i = 0; i < len; i += 2) {
    if (i === checksumOff || i === checksumOff + 2) continue;
    const word = i + 1 < len ? exeBuf.readUInt16LE(i) : exeBuf[i];
    sum += BigInt(word);
    sum = (sum & 0xffffn) + (sum >> 16n);
  }
  sum = (sum & 0xffffn) + (sum >> 16n);
  return Number((sum + BigInt(len)) & 0xffffffffn);
}

function updateExeIntegrity(targetExePath, oldHeaderHash, newHeaderHash) {
  const exeBuf = Buffer.from(fs.readFileSync(targetExePath));
  const needle = Buffer.from(`"value":"${oldHeaderHash}"`, "ascii");
  const replacement = Buffer.from(`"value":"${newHeaderHash}"`, "ascii");
  if (needle.length !== replacement.length) throw new Error("Hash length mismatch");

  const idx = exeBuf.indexOf(needle);
  if (idx < 0) {
    // Fallback: search by prefix in ELECTRONASAR block
    const marker = Buffer.from('{"file":"resources\\\\app.asar","alg":"SHA256","value":"', "ascii");
    const mIdx = exeBuf.indexOf(marker);
    if (mIdx < 0) throw new Error("ELECTRONASAR integrity block not found in chao.exe");
    const hashPos = mIdx + marker.length;
    Buffer.from(newHeaderHash, "ascii").copy(exeBuf, hashPos);
  } else {
    replacement.copy(exeBuf, idx);
  }

  const peOff = exeBuf.readUInt32LE(0x3c);
  const checksumOff = peOff + 24 + 64;
  const newChecksum = computePeChecksum(exeBuf, checksumOff);
  exeBuf.writeUInt32LE(newChecksum, checksumOff);
  fs.writeFileSync(targetExePath, exeBuf);
  return { checksumOff, newChecksum };
}

// 1. Repack app.asar
const filesToOverlay = [
  "electron/main.cjs",
  "electron/preload.cjs",
  "package.json",
  "variant.json",
  "dist/index.html",
  "dist/assets/index-D2DKiAoL.js",
  "dist/assets/index-CK37opAe.css",
];
const replacements = {};
for (const rel of filesToOverlay) {
  replacements[rel] = fs.readFileSync(path.join(sourceRoot, rel));
}

const { outBuf, newHeaderHash, oldHeaderHash } = overlayAsar(asarPath, replacements);
fs.writeFileSync(asarPath, outBuf);

// 2. Update chao.exe embedded ASAR header hash & PE checksum
const { newChecksum } = updateExeIntegrity(exePath, oldHeaderHash, newHeaderHash);

// 3. Sync runtime PowerShell installers & prompt files into portable/resources
const resDir = path.join(portableRoot, "resources");
const resPromptsDir = path.join(resDir, "prompts");
fs.mkdirSync(resPromptsDir, { recursive: true });

const copyPairs = [
  ["install-gemini-cli.ps1", path.join(resDir, "install-gemini-cli.ps1")],
  ["install-gpt63.ps1", path.join(resDir, "install-gpt63.ps1")],
  ["gemini-cli.md", path.join(resDir, "gemini-cli.md")],
  ["prompts/gemini-neon-xhigh.md", path.join(resPromptsDir, "gemini-neon-xhigh.md")],
  ["prompts/gemini-cli.md", path.join(resPromptsDir, "gemini-cli.md")],
  ["prompts/gpt-6-3-astra.md", path.join(resPromptsDir, "gpt-6-3-astra.md")],
  ["prompts/gpt-6-3-default.md", path.join(resPromptsDir, "gpt-6-3-default.md")],
  ["scripts/portable-uninstall.ps1", path.join(portableRoot, "portable-uninstall.ps1")],
];

for (const [srcRel, dstAbs] of copyPairs) {
  fs.copyFileSync(path.join(sourceRoot, srcRel), dstAbs);
}

// 4. Verify integrity back from disk
const verifyAsar = readAsar(asarPath);
const verifiedHeaderHash = sha256Hex(verifyAsar.headerBuf);
const verifyExe = fs.readFileSync(exePath);
const exeContainsHash = verifyExe.includes(Buffer.from(verifiedHeaderHash, "ascii"));
const peOff = verifyExe.readUInt32LE(0x3c);
const checksumOff = peOff + 24 + 64;
const storedCs = verifyExe.readUInt32LE(checksumOff);
const calcCs = computePeChecksum(verifyExe, checksumOff);

if (verifiedHeaderHash !== newHeaderHash || !exeContainsHash || storedCs !== calcCs) {
  throw new Error("Post-repack integrity verification FAILED");
}

console.log("Repack PASS:");
console.log("  app.asar SHA-256:       ", sha256Hex(fs.readFileSync(asarPath)));
console.log("  app.asar header SHA-256:", verifiedHeaderHash);
console.log("  chao.exe SHA-256:       ", sha256Hex(verifyExe));
console.log("  PE CheckSum:            ", "0x" + storedCs.toString(16), "(PASS)");
console.log("  Synced runtime files:   ", copyPairs.length);

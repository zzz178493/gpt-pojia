param(
  [string]$SourcePrompt,
  [string]$PromptLabel,
  [switch]$Uninstall
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
try {
  [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
  $OutputEncoding = [Console]::OutputEncoding
} catch {}

$utf8 = New-Object System.Text.UTF8Encoding($false, $true)
$nl = [Environment]::NewLine
$start = '<!-- chao-gpt63-context:start -->'
$end = '<!-- chao-gpt63-context:end -->'
$pattern = '(?ms)^' + [regex]::Escape($start) + '\r?\n.*?^' + [regex]::Escape($end) + '(?:\r?\n)?'

if ($env:CHAO_GPT63_HOME) { $root = [IO.Path]::GetFullPath($env:CHAO_GPT63_HOME) }
elseif ($env:CODEX_HOME) { $root = [IO.Path]::GetFullPath($env:CODEX_HOME) }
elseif ($env:USERPROFILE) { $root = Join-Path ([IO.Path]::GetFullPath($env:USERPROFILE)) '.codex' }
else { $root = Join-Path $HOME '.codex' }

$target = Join-Path $root 'AGENTS.md'
$stateDir = Join-Path $root '.chao-managed'
$statePath = Join-Path $stateDir 'gpt63-state.json'

function Hash-File([string]$Path) {
  $algorithm = [Security.Cryptography.SHA256]::Create()
  try { ([BitConverter]::ToString($algorithm.ComputeHash([IO.File]::ReadAllBytes($Path)))).Replace('-', '').ToLowerInvariant() }
  finally { $algorithm.Dispose() }
}

function Read-Utf8Text([string]$Path) {
  $bytes = [IO.File]::ReadAllBytes($Path)
  if ($bytes.Length -ge 4 -and (($bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE -and $bytes[2] -eq 0x00 -and $bytes[3] -eq 0x00) -or ($bytes[0] -eq 0x00 -and $bytes[1] -eq 0x00 -and $bytes[2] -eq 0xFE -and $bytes[3] -eq 0xFF))) {
    throw 'AGENTS.md 使用 UTF-32 编码；为避免改坏文件，未修改。'
  }
  if ($bytes.Length -ge 2 -and (($bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE) -or ($bytes[0] -eq 0xFE -and $bytes[1] -eq 0xFF))) {
    throw 'AGENTS.md 使用 UTF-16 编码；为避免改坏文件，未修改。'
  }
  $hasBom = $bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF
  $offset = if ($hasBom) { 3 } else { 0 }
  try { $text = $utf8.GetString($bytes, $offset, $bytes.Length - $offset) }
  catch { throw '文件不是有效 UTF-8；为避免改坏文件，未修改。' }
  return [pscustomobject]@{ Text = $text; HasBom = [bool]$hasBom }
}

function Write-Text([string]$Path, [string]$Text, [bool]$HasBom = $false) {
  [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($Path)) | Out-Null
  $body = $utf8.GetBytes($Text)
  if ($HasBom) {
    $bytes = New-Object byte[] ($body.Length + 3)
    $bytes[0] = 0xEF; $bytes[1] = 0xBB; $bytes[2] = 0xBF
    [Array]::Copy($body, 0, $bytes, 3, $body.Length)
    [IO.File]::WriteAllBytes($Path, $bytes)
  } else {
    [IO.File]::WriteAllBytes($Path, $body)
  }
}

function Replace-MatchLiteral([string]$InputText, [System.Text.RegularExpressions.Match]$Match, [string]$Replacement) {
  return $InputText.Substring(0, $Match.Index) + $Replacement + $InputText.Substring($Match.Index + $Match.Length)
}

if ($Uninstall) {
  if (-not (Test-Path -LiteralPath $statePath -PathType Leaf)) {
    Write-Output 'GPT-6.3 上下文未安装。'
    exit 0
  }
  $state = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json
  if ([IO.Path]::GetFullPath([string]$state.TargetPath) -ne [IO.Path]::GetFullPath($target)) {
    throw '安装状态目标路径与当前 GPT-6.3 配置目录不一致；未修改 AGENTS.md。'
  }
  if (Test-Path -LiteralPath $target -PathType Leaf) {
    if ((Hash-File $target) -eq $state.InstalledHash) {
      if ($state.OriginalExists) {
        $backupPath = [IO.Path]::GetFullPath([string]$state.BackupPath)
        $stateRoot = [IO.Path]::GetFullPath($stateDir).TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
        if (-not $backupPath.StartsWith($stateRoot, [StringComparison]::OrdinalIgnoreCase)) {
          throw '原始备份路径不在 GPT-6.3 管理目录内；未修改 AGENTS.md。'
        }
        if (-not (Test-Path -LiteralPath $backupPath -PathType Leaf)) { throw "找不到原始备份：$backupPath" }
        if ((Hash-File $backupPath) -ne $state.OriginalHash) { throw '原始备份哈希不匹配；未修改 AGENTS.md。' }
        [IO.File]::WriteAllBytes($target, [IO.File]::ReadAllBytes($backupPath))
      } else {
        Remove-Item -LiteralPath $target -Force
      }
    } else {
      $targetDocument = Read-Utf8Text $target
      $text = $targetDocument.Text
      $found = [regex]::Matches($text, $pattern)
      if ($found.Count -ne 1) { throw '找不到唯一管理区块；为避免误删用户内容，未修改 AGENTS.md。' }
      $cleaned = Replace-MatchLiteral $text $found[0] ''
      Write-Text $target $cleaned -HasBom $targetDocument.HasBom
    }
  }
  Remove-Item -LiteralPath $statePath -Force
  Write-Output '已移除 chao GPT-6.3 管理区块；原始内容及备份已保留。'
  exit 0
}

if (-not $SourcePrompt -or -not (Test-Path -LiteralPath $SourcePrompt -PathType Leaf)) {
  throw "找不到上下文文件：$SourcePrompt"
}
$promptDocument = Read-Utf8Text $SourcePrompt
$prompt = $promptDocument.Text.TrimEnd([char]13, [char]10)
if ([string]::IsNullOrWhiteSpace($prompt)) { throw '上下文文件为空。' }
if ($prompt.Contains($start) -or $prompt.Contains($end)) { throw '上下文文件包含保留标记。' }

$sourceName = [IO.Path]::GetFileName($SourcePrompt)
$effectiveLabel = if (-not [string]::IsNullOrWhiteSpace($PromptLabel)) { $PromptLabel.Trim() } else { $sourceName }
$block = $start + $nl + $prompt + $nl + $end

[IO.Directory]::CreateDirectory($root) | Out-Null
[IO.Directory]::CreateDirectory($stateDir) | Out-Null
$hasState = Test-Path -LiteralPath $statePath -PathType Leaf

if ($hasState) {
  $state = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json
  if ([IO.Path]::GetFullPath([string]$state.TargetPath) -ne [IO.Path]::GetFullPath($target)) {
    throw '安装状态目标路径与当前 GPT-6.3 配置目录不一致；未修改 AGENTS.md。'
  }
  if (-not (Test-Path -LiteralPath $target -PathType Leaf)) { throw '安装状态存在但 AGENTS.md 缺失。' }
  $targetDocument = Read-Utf8Text $target
  $oldText = $targetDocument.Text
  $targetHasBom = $targetDocument.HasBom
  $found = [regex]::Matches($oldText, $pattern)
  if ($found.Count -ne 1) { throw '找不到唯一管理区块；未修改 AGENTS.md。' }
  $newText = Replace-MatchLiteral $oldText $found[0] ($block + $nl)
  $state = [pscustomobject]@{
    OriginalExists = [bool]$state.OriginalExists
    BackupPath     = $state.BackupPath
    OriginalHash   = $state.OriginalHash
    InstalledHash  = $null
    TargetPath     = $target
    PromptLabel    = $effectiveLabel
    SourceName     = $sourceName
    UpdatedAt      = (Get-Date).ToString('o')
  }
} else {
  $exists = Test-Path -LiteralPath $target -PathType Leaf
  if ($exists) {
    $targetDocument = Read-Utf8Text $target
    $oldText = $targetDocument.Text
    $targetHasBom = $targetDocument.HasBom
  } else {
    $oldText = ''
    $targetHasBom = $false
  }
  if ($oldText.Contains($start) -or $oldText.Contains($end)) { throw '发现未登记的保留标记；未修改 AGENTS.md。' }
  $backup = $null
  $originalHash = $null
  if ($exists) {
    $backup = Join-Path $stateDir ('AGENTS.md.' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '.bak')
    [IO.File]::WriteAllBytes($backup, [IO.File]::ReadAllBytes($target))
    $originalHash = Hash-File $backup
  }
  if ([string]::IsNullOrEmpty($oldText)) { $separator = '' }
  elseif ($oldText -match '(?:\r\n|\n|\r)$') { $separator = $nl }
  else { $separator = $nl + $nl }
  $newText = $oldText + $separator + $block + $nl
  $state = [pscustomobject]@{
    OriginalExists = [bool]$exists
    BackupPath     = $backup
    OriginalHash   = $originalHash
    InstalledHash  = $null
    TargetPath     = $target
    PromptLabel    = $effectiveLabel
    SourceName     = $sourceName
    UpdatedAt      = (Get-Date).ToString('o')
  }
}

$previousBytes = if (Test-Path -LiteralPath $target -PathType Leaf) { [IO.File]::ReadAllBytes($target) } else { $null }
$stateTemp = $statePath + '.tmp'
try {
  Write-Text $target $newText -HasBom $targetHasBom
  $state.InstalledHash = Hash-File $target
  $stateJson = $state | ConvertTo-Json -Depth 5
  Write-Text $stateTemp $stateJson
  Move-Item -LiteralPath $stateTemp -Destination $statePath -Force
} catch {
  if (Test-Path -LiteralPath $stateTemp -PathType Leaf) { Remove-Item -LiteralPath $stateTemp -Force }
  if ($null -ne $previousBytes) { [IO.File]::WriteAllBytes($target, $previousBytes) }
  elseif (Test-Path -LiteralPath $target -PathType Leaf) { Remove-Item -LiteralPath $target -Force }
  throw
}

Write-Output "GPT-6.3 全局上下文已注入：$target"
Write-Output "当前方案：$effectiveLabel ($sourceName)"
if ($state.BackupPath) { Write-Output "原始备份：$($state.BackupPath)" }

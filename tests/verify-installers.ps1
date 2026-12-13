param([string]$OutputDirectory)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
try {
  [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
  $OutputEncoding = [Console]::OutputEncoding
} catch {}

$repo = Split-Path -Parent $PSScriptRoot
if (-not $OutputDirectory) {
  $OutputDirectory = Join-Path $env:TEMP ('chao-installers-verify-' + [guid]::NewGuid().ToString('N'))
}
$OutputDirectory = [IO.Path]::GetFullPath($OutputDirectory)
[IO.Directory]::CreateDirectory($OutputDirectory) | Out-Null

$utf8 = New-Object System.Text.UTF8Encoding($false, $true)
$powershellExe = (Get-Command powershell.exe -ErrorAction Stop).Source
$actions = New-Object System.Collections.Generic.List[object]

function Get-Hash([string]$Path) {
  $alg = [Security.Cryptography.SHA256]::Create()
  try { ([BitConverter]::ToString($alg.ComputeHash([IO.File]::ReadAllBytes($Path)))).Replace('-', '').ToLowerInvariant() }
  finally { $alg.Dispose() }
}
function Quote-Arg([string]$Value) { '"' + $Value + '"' }
function Assert([bool]$Condition, [string]$Message) { if (-not $Condition) { throw $Message } }

function Invoke-TargetInstaller {
  param(
    [string]$Name,
    [string]$InstallerPath,
    [string]$EnvVarName,
    [string]$TargetRoot,
    [string]$PromptPath,
    [string]$Label,
    [switch]$Uninstall,
    [bool]$ExpectSuccess = $true
  )
  $argsList = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Quote-Arg $InstallerPath))
  if ($Uninstall) {
    $argsList += '-Uninstall'
  } else {
    $argsList += @('-SourcePrompt', (Quote-Arg $PromptPath))
    if ($Label) { $argsList += @('-PromptLabel', (Quote-Arg $Label)) }
  }
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $powershellExe
  $psi.Arguments = $argsList -join ' '
  $psi.UseShellExecute = $false
  $psi.RedirectStandardOutput = $true
  $psi.RedirectStandardError = $true
  $psi.StandardOutputEncoding = [Text.Encoding]::UTF8
  $psi.StandardErrorEncoding = [Text.Encoding]::UTF8
  $psi.CreateNoWindow = $true
  $psi.EnvironmentVariables[$EnvVarName] = $TargetRoot
  $proc = New-Object System.Diagnostics.Process
  $proc.StartInfo = $psi
  if (-not $proc.Start()) { throw "Failed to start PowerShell for $Name" }
  $outTask = $proc.StandardOutput.ReadToEndAsync()
  $errTask = $proc.StandardError.ReadToEndAsync()
  $proc.WaitForExit()
  $stdout = $outTask.Result
  $stderr = $errTask.Result
  $rec = [pscustomobject]@{
    Name = $Name
    ExitCode = $proc.ExitCode
    Stdout = $stdout.Trim()
    Stderr = $stderr.Trim()
  }
  $actions.Add($rec)
  if (($proc.ExitCode -eq 0) -ne $ExpectSuccess) {
    throw ("Unexpected exit code for {0}: code={1} stdout={2} stderr={3}" -f $Name, $proc.ExitCode, $stdout, $stderr)
  }
  return $rec
}

# Create a custom UTF-8 markdown fixture containing regex replacement metacharacters ($&, $1, $$, $')
$dollarFixture = Join-Path $OutputDirectory 'custom-dollar-test.md'
$dollarContent = "# Custom Markdown Test`r`nVariables: `$& `$1 `$$ `$' `$HOME and 中文测试"
[IO.File]::WriteAllText($dollarFixture, $dollarContent, $utf8)

$suites = @(
  @{
    Id = 'gemini'
    Installer = (Join-Path $repo 'install-gemini-cli.ps1')
    EnvVar = 'CHAO_GEMINI_HOME'
    DirName = '.gemini'
    TargetFile = 'GEMINI.md'
    StateFile = 'gemini-cli-state.json'
    StartMarker = '<!-- chao-gemini-context:start -->'
    PrimaryPrompt = (Join-Path $repo 'prompts\gemini-neon-xhigh.md')
    PrimaryLabel = 'Gemini Neon XHigh'
    SecondaryPrompt = $dollarFixture
    SecondaryLabel = '自定义 · custom-dollar-test.md'
  },
  @{
    Id = 'gpt63'
    Installer = (Join-Path $repo 'install-gpt63.ps1')
    EnvVar = 'CHAO_GPT63_HOME'
    DirName = '.codex'
    TargetFile = 'AGENTS.md'
    StateFile = 'gpt63-state.json'
    StartMarker = '<!-- chao-gpt63-context:start -->'
    PrimaryPrompt = (Join-Path $repo 'prompts\gpt-6-3-astra.md')
    PrimaryLabel = 'GPT-6.3 Astra'
    SecondaryPrompt = $dollarFixture
    SecondaryLabel = '自定义 · custom-dollar-test.md'
  }
)

$assertions = [ordered]@{}

foreach ($s in $suites) {
  $id = $s.Id
  $suiteRoot = Join-Path $OutputDirectory $id
  [IO.Directory]::CreateDirectory($suiteRoot) | Out-Null

  # 1. Fresh install & clean uninstall
  $freshRoot = Join-Path (Join-Path $suiteRoot 'fresh') $s.DirName
  $freshTarget = Join-Path $freshRoot $s.TargetFile
  $r1 = Invoke-TargetInstaller "$id-fresh-install" $s.Installer $s.EnvVar $freshRoot $s.PrimaryPrompt $s.PrimaryLabel
  Assert (Test-Path -LiteralPath $freshTarget -PathType Leaf) "$id fresh install did not create target"
  Assert ($r1.Stdout.Contains('已注入')) "$id stdout UTF-8 Chinese check failed: $($r1.Stdout)"
  $installedText = [IO.File]::ReadAllText($freshTarget, $utf8)
  $primaryText = [IO.File]::ReadAllText($s.PrimaryPrompt, $utf8).TrimEnd([char]13, [char]10)
  Assert ($installedText.Contains($primaryText)) "$id injected text mismatch with source prompt"
  $assertions["$id.FreshInstallExact"] = $true

  Invoke-TargetInstaller "$id-fresh-uninstall" $s.Installer $s.EnvVar $freshRoot '' '' -Uninstall | Out-Null
  Assert (-not (Test-Path -LiteralPath $freshTarget)) "$id fresh uninstall did not remove created target"
  $assertions["$id.FreshUninstallRemoved"] = $true

  # 2. UTF-8 BOM preservation, prompt switch with regex '$' literals, and byte-exact restore
  $bomRoot = Join-Path (Join-Path $suiteRoot 'bom') $s.DirName
  $bomTarget = Join-Path $bomRoot $s.TargetFile
  [IO.Directory]::CreateDirectory($bomRoot) | Out-Null
  $origText = "原有用户配置内容`r`nline-two`r`n"
  $origBody = $utf8.GetBytes($origText)
  $origBytes = New-Object byte[] ($origBody.Length + 3)
  $origBytes[0] = 0xEF; $origBytes[1] = 0xBB; $origBytes[2] = 0xBF
  [Array]::Copy($origBody, 0, $origBytes, 3, $origBody.Length)
  [IO.File]::WriteAllBytes($bomTarget, $origBytes)
  $origHash = Get-Hash $bomTarget

  Invoke-TargetInstaller "$id-bom-install" $s.Installer $s.EnvVar $bomRoot $s.PrimaryPrompt $s.PrimaryLabel | Out-Null
  $afterBytes = [IO.File]::ReadAllBytes($bomTarget)
  Assert ($afterBytes.Length -ge 3 -and $afterBytes[0] -eq 0xEF -and $afterBytes[1] -eq 0xBB -and $afterBytes[2] -eq 0xBF) "$id BOM lost"

  # Switch to custom .md containing $&, $1, $$, $'
  Invoke-TargetInstaller "$id-bom-switch-dollar" $s.Installer $s.EnvVar $bomRoot $s.SecondaryPrompt $s.SecondaryLabel | Out-Null
  $switchedText = [IO.File]::ReadAllText($bomTarget, [Text.Encoding]::UTF8)
  Assert (([regex]::Matches($switchedText, [regex]::Escape($s.StartMarker))).Count -eq 1) "$id switch duplicated marker"
  Assert ($switchedText.Contains('$& $1 $$ $'' $HOME')) "$id regex '$' metacharacters corrupted during switch"
  $assertions["$id.DollarLiteralPreserved"] = $true

  Invoke-TargetInstaller "$id-bom-uninstall" $s.Installer $s.EnvVar $bomRoot '' '' -Uninstall | Out-Null
  Assert ((Get-Hash $bomTarget) -eq $origHash) "$id uninstall did not restore exact original BOM file"
  $assertions["$id.BomExactRestore"] = $true

  # 3. Preserve user edits written after install
  $editRoot = Join-Path (Join-Path $suiteRoot 'user-edit') $s.DirName
  $editTarget = Join-Path $editRoot $s.TargetFile
  [IO.Directory]::CreateDirectory($editRoot) | Out-Null
  [IO.File]::WriteAllText($editTarget, "before-user-line`r`n", $utf8)
  Invoke-TargetInstaller "$id-edit-install" $s.Installer $s.EnvVar $editRoot $s.PrimaryPrompt $s.PrimaryLabel | Out-Null
  [IO.File]::AppendAllText($editTarget, "after-user-line`r`n", $utf8)
  Invoke-TargetInstaller "$id-edit-uninstall" $s.Installer $s.EnvVar $editRoot '' '' -Uninstall | Out-Null
  $afterEdit = [IO.File]::ReadAllText($editTarget, $utf8)
  Assert ($afterEdit.Contains('before-user-line') -and $afterEdit.Contains('after-user-line') -and -not $afterEdit.Contains($s.StartMarker)) "$id user edits lost"
  $assertions["$id.UserEditsPreserved"] = $true

  # 4. Reject UTF-16 & malformed UTF-8 without modifying target bytes
  foreach ($bad in @(@{ Name='utf16'; Bytes=[byte[]](0xFF,0xFE,0x41,0x00) }, @{ Name='badutf8'; Bytes=[byte[]](0xC3,0x28) })) {
    $badRoot = Join-Path (Join-Path $suiteRoot $bad.Name) $s.DirName
    $badTarget = Join-Path $badRoot $s.TargetFile
    [IO.Directory]::CreateDirectory($badRoot) | Out-Null
    [IO.File]::WriteAllBytes($badTarget, $bad.Bytes)
    $hBefore = Get-Hash $badTarget
    Invoke-TargetInstaller "$id-$($bad.Name)-reject" $s.Installer $s.EnvVar $badRoot $s.PrimaryPrompt $s.PrimaryLabel -ExpectSuccess $false | Out-Null
    Assert ((Get-Hash $badTarget) -eq $hBefore) "$id $($bad.Name) mutated target"
  }
  $assertions["$id.BadEncodingRejected"] = $true

  # 5. Tamper protection & duplicate marker rejection
  foreach ($tamper in @('backup-path', 'backup-hash', 'target-path')) {
    $tRoot = Join-Path (Join-Path $suiteRoot "tamper-$tamper") $s.DirName
    $tTarget = Join-Path $tRoot $s.TargetFile
    [IO.Directory]::CreateDirectory($tRoot) | Out-Null
    [IO.File]::WriteAllText($tTarget, "original`r`n", $utf8)
    Invoke-TargetInstaller "$id-$tamper-install" $s.Installer $s.EnvVar $tRoot $s.PrimaryPrompt $s.PrimaryLabel | Out-Null
    $sp = Join-Path (Join-Path $tRoot '.chao-managed') $s.StateFile
    $st = Get-Content -LiteralPath $sp -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($tamper -eq 'backup-path') { $st.BackupPath = Join-Path $OutputDirectory 'evil.bak' }
    elseif ($tamper -eq 'backup-hash') { [IO.File]::WriteAllText($st.BackupPath, 'tampered', $utf8) }
    else { $st.TargetPath = Join-Path $OutputDirectory 'other.md' }
    $st | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $sp -Encoding UTF8
    $hBefore = Get-Hash $tTarget
    Invoke-TargetInstaller "$id-$tamper-uninstall" $s.Installer $s.EnvVar $tRoot '' '' -Uninstall -ExpectSuccess $false | Out-Null
    Assert ((Get-Hash $tTarget) -eq $hBefore) "$id tamper $tamper mutated target"
  }
  $assertions["$id.TamperProtection"] = $true

  $dupRoot = Join-Path (Join-Path $suiteRoot 'duplicate') $s.DirName
  $dupTarget = Join-Path $dupRoot $s.TargetFile
  Invoke-TargetInstaller "$id-dup-install" $s.Installer $s.EnvVar $dupRoot $s.PrimaryPrompt $s.PrimaryLabel | Out-Null
  $dupTxt = [IO.File]::ReadAllText($dupTarget, $utf8)
  [IO.File]::WriteAllText($dupTarget, ($dupTxt + $dupTxt), $utf8)
  $dupHash = Get-Hash $dupTarget
  Invoke-TargetInstaller "$id-dup-uninstall" $s.Installer $s.EnvVar $dupRoot '' '' -Uninstall -ExpectSuccess $false | Out-Null
  Assert ((Get-Hash $dupTarget) -eq $dupHash) "$id duplicate marker mutated target"
  $assertions["$id.DuplicateMarkerRejected"] = $true
}

$summaryPath = Join-Path $OutputDirectory 'summary.json'
@{
  Passed = $true
  ActionCount = $actions.Count
  AssertionCount = $assertions.Count
  Assertions = $assertions
} | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $summaryPath -Encoding UTF8

Write-Output "PASS: $($assertions.Count) assertions across Gemini & GPT-6.3 ($($actions.Count) installer actions); output=$OutputDirectory"

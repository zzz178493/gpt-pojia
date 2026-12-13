param([string]$OutputDirectory)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$installer = Join-Path $repo 'install-gemini-cli.ps1'
$prompt = Join-Path $repo 'gemini-cli.md'
if (-not $OutputDirectory) { $OutputDirectory = Join-Path $env:TEMP ('chao-gemini-verify-' + [guid]::NewGuid().ToString('N')) }
$OutputDirectory = [IO.Path]::GetFullPath($OutputDirectory)
[IO.Directory]::CreateDirectory($OutputDirectory) | Out-Null
$utf8 = New-Object System.Text.UTF8Encoding($false, $true)
$powershellExe = (Get-Command powershell.exe -ErrorAction Stop).Source
$actions = New-Object System.Collections.Generic.List[object]

function Get-Hash([string]$Path) { (Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash.ToLowerInvariant() }
function Quote-Arg([string]$Value) { '"' + $Value + '"' }
function Invoke-Installer([string]$Name, [string]$HomePath, [switch]$Uninstall, [bool]$ExpectSuccess = $true) {
  $argumentParts = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Quote-Arg $installer))
  if ($Uninstall) { $argumentParts += '-Uninstall' } else { $argumentParts += @('-SourcePrompt', (Quote-Arg $prompt)) }
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $powershellExe
  $psi.Arguments = $argumentParts -join ' '
  $psi.UseShellExecute = $false
  $psi.RedirectStandardOutput = $true
  $psi.RedirectStandardError = $true
  $psi.StandardOutputEncoding = [Text.Encoding]::UTF8
  $psi.StandardErrorEncoding = [Text.Encoding]::UTF8
  $psi.CreateNoWindow = $true
  $psi.EnvironmentVariables['CHAO_GEMINI_HOME'] = Join-Path $HomePath '.gemini'
  $process = New-Object System.Diagnostics.Process
  $process.StartInfo = $psi
  if (-not $process.Start()) { throw "Could not start PowerShell for $Name" }
  $stdoutTask = $process.StandardOutput.ReadToEndAsync()
  $stderrTask = $process.StandardError.ReadToEndAsync()
  $process.WaitForExit()
  $stdout = $stdoutTask.Result
  $stderr = $stderrTask.Result
  $record = [pscustomobject]@{ Name = $Name; Command = ('powershell.exe ' + $psi.Arguments); Home = (Join-Path $HomePath '.gemini'); InputPrompt = $prompt; Stdout = $stdout; Stderr = $stderr; ExitCode = $process.ExitCode }
  $actions.Add($record)
  if (($process.ExitCode -eq 0) -ne $ExpectSuccess) { throw ('Unexpected exit code for {0}: {1} {2} {3}' -f $Name, $process.ExitCode, $stderr, $stdout) }
  return $record
}
function New-Home([string]$Name) {
  $homePath = Join-Path $OutputDirectory $Name
  [IO.Directory]::CreateDirectory($homePath) | Out-Null
  return $homePath
}
function Assert([bool]$Condition, [string]$Message) { if (-not $Condition) { throw $Message } }

$assertions = [ordered]@{}
$newHome = New-Home 'new-file'
Invoke-Installer 'new-install' $newHome | Out-Null
$newTarget = Join-Path (Join-Path $newHome '.gemini') 'GEMINI.md'
Assert (Test-Path -LiteralPath $newTarget -PathType Leaf) 'New install did not create GEMINI.md.'
Invoke-Installer 'new-uninstall' $newHome -Uninstall | Out-Null
$assertions.NewFileRemoved = -not (Test-Path -LiteralPath $newTarget)
Assert $assertions.NewFileRemoved 'Uninstall did not remove the newly created file.'

$bomHome = New-Home 'utf8-bom'
$bomTarget = Join-Path (Join-Path $bomHome '.gemini') 'GEMINI.md'
[IO.Directory]::CreateDirectory((Split-Path -Parent $bomTarget)) | Out-Null
$fixtureText = '原有中文内容' + [Environment]::NewLine + 'second line' + [Environment]::NewLine
$fixtureBody = $utf8.GetBytes($fixtureText)
$fixtureBytes = New-Object byte[] ($fixtureBody.Length + 3)
$fixtureBytes[0] = 0xEF; $fixtureBytes[1] = 0xBB; $fixtureBytes[2] = 0xBF
[Array]::Copy($fixtureBody, 0, $fixtureBytes, 3, $fixtureBody.Length)
[IO.File]::WriteAllBytes($bomTarget, $fixtureBytes)
$originalHash = Get-Hash $bomTarget
Invoke-Installer 'bom-install' $bomHome | Out-Null
$installedBytes = [IO.File]::ReadAllBytes($bomTarget)
$assertions.Utf8BomPreserved = $installedBytes.Length -ge 3 -and $installedBytes[0] -eq 0xEF -and $installedBytes[1] -eq 0xBB -and $installedBytes[2] -eq 0xBF
Assert $assertions.Utf8BomPreserved 'Install did not preserve UTF-8 BOM.'
Invoke-Installer 'bom-reinstall' $bomHome | Out-Null
$reinstallText = [IO.File]::ReadAllText($bomTarget, [Text.Encoding]::UTF8)
$assertions.ReinstallIdempotent = ([regex]::Matches($reinstallText, [regex]::Escape('<!-- chao-gemini-context:start -->'))).Count -eq 1
Assert $assertions.ReinstallIdempotent 'Reinstall duplicated the managed block.'
Invoke-Installer 'bom-uninstall' $bomHome -Uninstall | Out-Null
$assertions.BomExactRestore = (Get-Hash $bomTarget) -eq $originalHash
Assert $assertions.BomExactRestore 'Uninstall did not restore the exact original UTF-8 BOM file.'

$editHome = New-Home 'user-edit'
$editTarget = Join-Path (Join-Path $editHome '.gemini') 'GEMINI.md'
[IO.Directory]::CreateDirectory((Split-Path -Parent $editTarget)) | Out-Null
[IO.File]::WriteAllText($editTarget, ('keep this line' + [Environment]::NewLine), $utf8)
Invoke-Installer 'edit-install' $editHome | Out-Null
[IO.File]::AppendAllText($editTarget, ('user-added line' + [Environment]::NewLine), $utf8)
Invoke-Installer 'edit-uninstall' $editHome -Uninstall | Out-Null
$editedAfter = [IO.File]::ReadAllText($editTarget, $utf8)
$assertions.UserEditPreserved = $editedAfter.Contains('keep this line') -and $editedAfter.Contains('user-added line') -and -not $editedAfter.Contains('chao-gemini-context:start')
Assert $assertions.UserEditPreserved 'Uninstall did not preserve user text outside the managed block.'

foreach ($encodingCase in @(@{ Name = 'utf16-rejected'; Bytes = [byte[]](0xFF,0xFE,0x41,0x00) }, @{ Name = 'invalid-utf8-rejected'; Bytes = [byte[]](0xC3,0x28) })) {
  $caseHome = New-Home $encodingCase.Name
  $caseTarget = Join-Path (Join-Path $caseHome '.gemini') 'GEMINI.md'
  [IO.Directory]::CreateDirectory((Split-Path -Parent $caseTarget)) | Out-Null
  [IO.File]::WriteAllBytes($caseTarget, $encodingCase.Bytes)
  $before = Get-Hash $caseTarget
  Invoke-Installer $encodingCase.Name $caseHome -ExpectSuccess $false | Out-Null
  $assertions[$encodingCase.Name] = (Get-Hash $caseTarget) -eq $before
  Assert $assertions[$encodingCase.Name] "$($encodingCase.Name): target bytes changed after rejected install."
}

foreach ($tamperCase in @('backup-path-rejected', 'backup-hash-rejected', 'target-path-rejected')) {
  $caseHome = New-Home $tamperCase
  $geminiRoot = Join-Path $caseHome '.gemini'
  $caseTarget = Join-Path $geminiRoot 'GEMINI.md'
  [IO.Directory]::CreateDirectory($geminiRoot) | Out-Null
  [IO.File]::WriteAllText($caseTarget, ('original data' + [Environment]::NewLine), $utf8)
  Invoke-Installer ($tamperCase + '-install') $caseHome | Out-Null
  $statePath = Join-Path (Join-Path $geminiRoot '.chao-managed') 'gemini-cli-state.json'
  $state = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json
  if ($tamperCase -eq 'backup-path-rejected') { $state.BackupPath = Join-Path $OutputDirectory 'outside-backup.txt' }
  elseif ($tamperCase -eq 'backup-hash-rejected') { [IO.File]::WriteAllText($state.BackupPath, 'tampered backup', $utf8) }
  else { $state.TargetPath = Join-Path $OutputDirectory 'other-target.md' }
  $state | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $statePath -Encoding UTF8
  $before = Get-Hash $caseTarget
  Invoke-Installer ($tamperCase + '-uninstall') $caseHome -Uninstall -ExpectSuccess $false | Out-Null
  $assertions[$tamperCase] = (Get-Hash $caseTarget) -eq $before
  Assert $assertions[$tamperCase] "$($tamperCase): target bytes changed after failed uninstall."
}

$duplicateHome = New-Home 'duplicate-marker-rejected'
$duplicateTarget = Join-Path (Join-Path $duplicateHome '.gemini') 'GEMINI.md'
Invoke-Installer 'duplicate-install' $duplicateHome | Out-Null
$duplicateText = [IO.File]::ReadAllText($duplicateTarget, $utf8)
[IO.File]::WriteAllText($duplicateTarget, ($duplicateText + $duplicateText), $utf8)
$duplicateHash = Get-Hash $duplicateTarget
Invoke-Installer 'duplicate-uninstall' $duplicateHome -Uninstall -ExpectSuccess $false | Out-Null
$assertions.DuplicateMarkerRejected = (Get-Hash $duplicateTarget) -eq $duplicateHash
Assert $assertions.DuplicateMarkerRejected 'Duplicate marker uninstall changed the target.'

$assertions.AllAssertionsPassed = $true
$jsonPath = Join-Path $OutputDirectory 'actions.json'
$actions | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $jsonPath -Encoding UTF8
$ledger = New-Object System.Collections.Generic.List[string]
$ledger.Add('Gemini CLI installer verification')
$ledger.Add("Installer: $installer")
$ledger.Add("Prompt input: $prompt")
$ledger.Add("Isolated output directory: $OutputDirectory")
$ledger.Add("Assertions: $($assertions | ConvertTo-Json -Compress)")
foreach ($action in $actions) {
  $ledger.Add('---')
  $ledger.Add("Action: $($action.Name)")
  $ledger.Add("Command: $($action.Command)")
  $ledger.Add("CHAO_GEMINI_HOME: $($action.Home)")
  $ledger.Add("Exit code: $($action.ExitCode)")
  $ledger.Add("Stdout: $($action.Stdout.Replace([Environment]::NewLine, '\n'))")
  $ledger.Add("Stderr: $($action.Stderr.Replace([Environment]::NewLine, '\n'))")
}
$ledgerPath = Join-Path $OutputDirectory 'evidence.txt'
[IO.File]::WriteAllLines($ledgerPath, $ledger, $utf8)
Write-Output "PASS: $($assertions.Count) assertions; $($actions.Count) installer actions; evidence=$ledgerPath; actions=$jsonPath"

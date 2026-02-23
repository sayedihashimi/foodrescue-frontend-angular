<# 
Upgrade-Angular.ps1
Upgrades Angular major-by-major using ng update.

Usage examples:
  pwsh .\Upgrade-Angular.ps1
  pwsh .\Upgrade-Angular.ps1 -TargetMajor 21 -IncludeMaterial
  pwsh .\Upgrade-Angular.ps1 -SkipGitCleanCheck -SkipTests
#>

[CmdletBinding()]
param(
  [int]$TargetMajor = 21,
  [switch]$IncludeMaterial,
  [switch]$SkipTests,
  [switch]$SkipGitCleanCheck
)

$ErrorActionPreference = "Stop"

function Require-Command([string]$name) {
  if (-not (Get-Command $name -ErrorAction SilentlyContinue)) {
    throw "Required command not found: $name"
  }
}

function Exec([string]$cmd) {
  Write-Host "`n$cmd" -ForegroundColor Cyan
  $p = Start-Process -FilePath "pwsh" -ArgumentList @("-NoProfile", "-Command", $cmd) -Wait -PassThru
  if ($p.ExitCode -ne 0) { throw "Command failed with exit code $($p.ExitCode): $cmd" }
}

function Read-PackageJson() {
  $path = Join-Path (Get-Location) "package.json"
  if (-not (Test-Path $path)) { throw "package.json not found in $(Get-Location)" }
  return (Get-Content $path -Raw | ConvertFrom-Json)
}

function Get-AngularMajorFromPackageJson() {
  $pkg = Read-PackageJson

  $ver =
    $pkg.dependencies.'@angular/core' ??
    $pkg.devDependencies.'@angular/core'

  if (-not $ver) { throw "@angular/core not found in dependencies/devDependencies." }

  # Extract first number like 16 from "^16.0.3", "~16.0.3", "16.0.3"
  if ($ver -match "(\d+)\.") { return [int]$Matches[1] }

  throw "Could not parse @angular/core version: '$ver'"
}

function Ensure-GitClean() {
  if ($SkipGitCleanCheck) { return }
  Require-Command git
  $status = (git status --porcelain)
  if ($status) {
    throw "Git working tree is not clean. Commit/stash changes first (or pass -SkipGitCleanCheck)."
  }
}

function Remove-NodeArtifacts() {
  if (Test-Path "node_modules") { Remove-Item "node_modules" -Recurse -Force }
  if (Test-Path "package-lock.json") {
    Copy-Item "package-lock.json" "package-lock.json.bak" -Force
  }
}

function Install-Deps() {
  Require-Command npm
  Exec "npm install"
}

function Run-Checks() {
  if ($SkipTests) {
    Exec "npx ng build"
    return
  }

  Exec "npx ng build"
  Exec "npx ng test --watch=false"
}

# --- Main ---
Require-Command pwsh
Require-Command npx
Require-Command npm

Ensure-GitClean

$startMajor = Get-AngularMajorFromPackageJson
Write-Host "Detected @angular/core major: $startMajor" -ForegroundColor Green
Write-Host "Target Angular major: $TargetMajor" -ForegroundColor Green

if ($startMajor -ge $TargetMajor) {
  Write-Host "Nothing to do. Current major ($startMajor) >= target ($TargetMajor)." -ForegroundColor Yellow
  exit 0
}

# Ensure dependencies are installed so npx resolves ng from @angular/cli
Install-Deps

# First, let ng show available updates (helpful for logging)
Exec "npx ng update"

for ($m = $startMajor + 1; $m -le $TargetMajor; $m++) {
  Write-Host "`n=== Upgrading to Angular $m ===" -ForegroundColor Magenta

  # Clean install artifacts each major jump (reduces weird resolution issues)
  Remove-NodeArtifacts
  Install-Deps

  # Update CLI + core to next major
  Exec "npx ng update @angular/cli@^$m @angular/core@^$m"

  if ($IncludeMaterial) {
    # Update Material to match (safe if not installed; ng update will error if missing)
    try {
      Exec "npx ng update @angular/material@^$m"
    } catch {
      Write-Host "Material update skipped/failed (maybe not installed): $($_.Exception.Message)" -ForegroundColor Yellow
    }
  }

  # Reinstall to ensure lockfile + node_modules align after migrations
  Install-Deps
  Run-Checks

  # Confirm where we landed
  $nowMajor = Get-AngularMajorFromPackageJson
  Write-Host "Now at @angular/core major: $nowMajor" -ForegroundColor Green
  if ($nowMajor -ne $m) {
    throw "Expected to be on Angular major $m but detected $nowMajor. Stop and inspect."
  }
}

Write-Host "`n✅ Upgrade complete. You should now be on Angular $TargetMajor (latest major at time of writing)." -ForegroundColor Green
Write-Host "Tip: Review Angular/Node/TS compatibility if you hit engine errors: https://angular.dev/reference/versions" -ForegroundColor DarkGray

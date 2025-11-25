# One-shot command to rebuild and reinstall the extension
# Usage: .\reinstall.ps1

$ErrorActionPreference = "Stop"

$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $SCRIPT_DIR

Write-Host "🔨 Compiling extension..." -ForegroundColor Cyan
npm run compile

Write-Host "📦 Packaging extension..." -ForegroundColor Cyan
vsce package --allow-missing-repository

$VSIX_FILE = "podifi-0.0.1.vsix"

if (-not (Test-Path $VSIX_FILE)) {
    Write-Host "❌ Error: VSIX file not created!" -ForegroundColor Red
    exit 1
}

Write-Host "🗑️  Uninstalling old version..." -ForegroundColor Cyan
# Try to uninstall any existing version
try {
    cursor --uninstall-extension podifi.podifi 2>$null
} catch {
    try {
        cursor --uninstall-extension undefined_publisher.podifi 2>$null
    } catch {
        Write-Host "No existing version found, continuing..." -ForegroundColor Yellow
    }
}

Write-Host "📥 Installing new version..." -ForegroundColor Cyan
cursor --install-extension "$SCRIPT_DIR\$VSIX_FILE" --force

Write-Host "✅ Done! Extension reinstalled." -ForegroundColor Green
Write-Host "💡 Reload Cursor window (Ctrl+R) to activate the update." -ForegroundColor Yellow


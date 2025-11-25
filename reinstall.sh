#!/bin/bash

# One-shot command to rebuild and reinstall the extension
# Usage: ./reinstall.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "🔨 Compiling extension..."
npm run compile

echo "📦 Packaging extension..."
vsce package --allow-missing-repository

VSIX_FILE="podifi-0.0.1.vsix"

if [ ! -f "$VSIX_FILE" ]; then
    echo "❌ Error: VSIX file not created!"
    exit 1
fi

echo "🗑️  Uninstalling old version..."
# Try to uninstall any existing version
cursor --uninstall-extension podifi.podifi 2>/dev/null || \
cursor --uninstall-extension undefined_publisher.podifi 2>/dev/null || \
echo "No existing version found, continuing..."

echo "📥 Installing new version..."
cursor --install-extension "$SCRIPT_DIR/$VSIX_FILE" --force

echo "✅ Done! Extension reinstalled."
echo "💡 Reload Cursor window (Cmd+R / Ctrl+R) to activate the update."


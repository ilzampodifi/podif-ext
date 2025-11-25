# Podifi

Podifi is a Cursor extension that helps you generate powerful prompts for AI-powered development. It streamlines your workflow by providing intelligent prompt generation capabilities directly within your editor.

## Features

- **Smart Prompt Generation**: Automatically generate contextual prompts based on your code
- **AI-Powered Assistance**: Leverage Podifi.ai to enhance your development workflow
- **Interactive Panel**: Easy-to-use interface integrated seamlessly into Cursor

## Requirements

- Cursor IDE
- Node.js (for development)
- `@vscode/vsce` for packaging (install with `npm install -g @vscode/vsce`)

## Development

To build and install the extension locally:

### Quick Reinstall (Recommended)

**macOS/Linux:**

```bash
./reinstall.sh
```

**Windows:**

```powershell
.\reinstall.ps1
```

### Manual Build

```bash
npm install
npm run compile
vsce package
cursor --install-extension podifi-0.0.1.vsix
```

## Commands

This extension contributes the following commands:

- `podifi.openPanel`: Open the Podifi prompt generator panel
- `podifi.helloWorld`: Test command to verify extension is working

## Usage

1. Open the Command Palette (`Cmd+Shift+P` on macOS or `Ctrl+Shift+P` on Windows/Linux)
2. Type "Podifi: Open Panel" to launch the prompt generator
3. Use the interface to create and manage your AI prompts

## Known Issues

This is an early development version. Please report any issues you encounter.

## Release Notes

### 0.0.1

Initial development release of Podifi

- Basic extension structure
- Webview panel integration
- Command palette support

---

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

- [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

- Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
- Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
- Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

- [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
- [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**

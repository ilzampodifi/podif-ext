# Podifi Extension Architecture

## 📁 Project Structure

The extension follows a **feature-based architecture** for scalability and maintainability.

```
src/
├── extension.ts                     # Entry point - registers all features
├── core/                            # Shared core utilities
│   ├── BasePanel.ts                # Base class for webview panels
│   └── CommandRegistry.ts          # Command registration utility
│
├── features/                        # Feature modules (grouped by functionality)
│   ├── show-credits/
│   │   ├── command.ts              # Command registration
│   │   ├── panel.ts                # Webview panel logic
│   │   ├── webview/                # React UI
│   │   │   ├── App.tsx
│   │   │   └── index.tsx
│   │   └── index.ts                # Feature exports
│   │
│   ├── show-settings/
│   │   ├── command.ts
│   │   ├── panel.ts
│   │   ├── webview/
│   │   │   ├── App.tsx
│   │   │   └── index.tsx
│   │   └── index.ts
│   │
│   └── index.ts                    # Export all features
│
└── shared/                         # (Future) Shared utilities
    ├── services/                   # Shared services (API, State, etc.)
    ├── types/                      # TypeScript types
    └── utils/                      # Helper functions
```

## 🎯 Architecture Principles

### 1. Feature-Based Organization

Each feature is **self-contained** in its own folder with:

- Command registration (`command.ts`)
- Panel/UI orchestration (`panel.ts`)
- React UI components (`webview/`)
- Feature exports (`index.ts`)

### 2. Separation of Concerns

- **Commands** → Trigger actions
- **Panels** → Manage webview lifecycle & messaging
- **Webview** → Pure UI (React components)
- **Services** → (Future) Business logic & API calls

### 3. Single Responsibility

Each file has a clear, single purpose:

- `command.ts` - Register VS Code commands
- `panel.ts` - Handle webview lifecycle and messages
- `webview/App.tsx` - UI rendering and user interaction

## 🔄 Communication Flow

```
User Action (Command Palette)
    ↓
Command (command.ts)
    ↓
Panel.render() (panel.ts)
    ↓
Webview Created & HTML Loaded
    ↓
React App Renders (webview/App.tsx)
    ↓
User Interaction
    ↓
postMessage to Extension
    ↓
Panel.handleMessage()
    ↓
(Optional) Service Call
    ↓
Response sent back to Webview
    ↓
React Updates UI
```

## 📝 Adding a New Feature

### Step 1: Create Feature Folder

```
src/features/new-feature/
├── command.ts
├── panel.ts
├── webview/
│   ├── App.tsx
│   └── index.tsx
└── index.ts
```

### Step 2: Implement Command (`command.ts`)

```typescript
import * as vscode from "vscode";
import { NewFeaturePanel } from "./panel";

export function registerCommands(context: vscode.ExtensionContext): void {
  const command = vscode.commands.registerCommand("podifi.newFeature", () => {
    NewFeaturePanel.render(context.extensionUri);
  });
  context.subscriptions.push(command);
}
```

### Step 3: Implement Panel (`panel.ts`)

```typescript
import * as vscode from "vscode";
import { BasePanel } from "../../core/BasePanel";

export class NewFeaturePanel extends BasePanel {
  public static currentPanel: NewFeaturePanel | undefined;
  private static readonly viewType = "podifiNewFeature";

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    super(panel, extensionUri);
  }

  public static render(extensionUri: vscode.Uri): void {
    if (NewFeaturePanel.currentPanel) {
      NewFeaturePanel.currentPanel.panel.reveal(vscode.ViewColumn.One);
    } else {
      const panel = vscode.window.createWebviewPanel(
        NewFeaturePanel.viewType,
        "Feature Title",
        vscode.ViewColumn.One,
        {
          enableScripts: true,
          retainContextWhenHidden: true,
          localResourceRoots: [vscode.Uri.joinPath(extensionUri, "dist")],
        }
      );
      NewFeaturePanel.currentPanel = new NewFeaturePanel(panel, extensionUri);
    }
  }

  protected handleMessage(message: any): void {
    switch (message.command) {
      case "yourCommand":
        // Handle message
        break;
    }
  }

  protected getWebviewScriptName(): string {
    return "new-feature.js"; // Must match esbuild output
  }

  public dispose(): void {
    NewFeaturePanel.currentPanel = undefined;
    super.dispose();
  }
}
```

### Step 4: Create React UI (`webview/App.tsx`)

```typescript
import React from "react";
import "@vscode-elements/elements";

declare function acquireVsCodeApi(): any;
const vscode = acquireVsCodeApi();

const NewFeatureApp: React.FC = () => {
  const handleAction = () => {
    vscode.postMessage({
      command: "yourCommand",
      data: "some data",
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Feature</h1>
      {/* Your UI here */}
    </div>
  );
};

export default NewFeatureApp;
```

### Step 5: Create Entry Point (`webview/index.tsx`)

```typescript
import React from "react";
import { createRoot } from "react-dom/client";
import NewFeatureApp from "./App";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <NewFeatureApp />
    </React.StrictMode>
  );
}
```

### Step 6: Export Feature (`index.ts`)

```typescript
export { registerCommands } from "./command";
export { NewFeaturePanel } from "./panel";
```

### Step 7: Register in `features/index.ts`

```typescript
export * as newFeature from "./new-feature";
```

### Step 8: Update `extension.ts`

```typescript
import * as features from "./features";

export function activate(context: vscode.ExtensionContext) {
  // ... existing features
  features.newFeature.registerCommands(context);
}
```

### Step 9: Update `package.json`

```json
{
  "contributes": {
    "commands": [
      {
        "command": "podifi.newFeature",
        "title": "Podifi: New Feature"
      }
    ]
  }
}
```

### Step 10: Update `esbuild.js`

```javascript
const newFeatureWebviewCtx = await esbuild.context({
  entryPoints: ["src/features/new-feature/webview/index.tsx"],
  bundle: true,
  format: "esm",
  minify: production,
  sourcemap: !production,
  sourcesContent: false,
  platform: "browser",
  outfile: "dist/new-feature.js",
  logLevel: "silent",
  plugins: [esbuildProblemMatcherPlugin],
});

// Add to watch/build arrays
```

## ✅ Benefits

1. **Scalability** - Add features without touching existing code
2. **Maintainability** - Everything for a feature is in one place
3. **Team-friendly** - Multiple developers can work independently
4. **Testable** - Each feature can be tested in isolation
5. **Clean** - Clear boundaries and responsibilities
6. **Easy to remove** - Delete folder to remove feature

## 🚀 Current Features

- **show-credits** - Display credits and attribution
- **show-settings** - Manage extension settings

## 📦 Build System

The project uses **esbuild** for fast compilation:

- `npm run compile` - Build once
- `npm run watch` - Watch for changes
- Each feature's webview gets its own bundle (`credits.js`, `settings.js`)

## 🔧 Development

```bash
# Install dependencies
npm install

# Watch mode (recommended during development)
npm run watch

# Compile once
npm run compile

# Package extension
npm run package
```

Press `F5` in VS Code to launch the extension in debug mode.

# Quick Start Guide - Podifi Extension Architecture

## 🎯 Architecture at a Glance

```
┌─────────────────────────────────────────────────────────────┐
│                     VS Code Extension                        │
│                                                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              extension.ts (Entry Point)               │  │
│  │  • Activates extension                                │  │
│  │  • Registers all features                             │  │
│  └───────────────────────────────────────────────────────┘  │
│                            │                                 │
│                            ▼                                 │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                  features/index.ts                     │  │
│  │  • Exports all feature modules                        │  │
│  └───────────────────────────────────────────────────────┘  │
│                            │                                 │
│           ┌────────────────┴────────────────┐               │
│           ▼                                 ▼               │
│  ┌─────────────────┐               ┌─────────────────┐     │
│  │ show-credits/   │               │ show-settings/  │     │
│  ├─────────────────┤               ├─────────────────┤     │
│  │ • command.ts    │               │ • command.ts    │     │
│  │ • panel.ts      │               │ • panel.ts      │     │
│  │ • webview/      │               │ • webview/      │     │
│  │   - App.tsx     │               │   - App.tsx     │     │
│  └─────────────────┘               └─────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Request Flow

```
1. User Action (Command Palette)
   "Podifi: Show Settings"
        ↓
2. Command Registration (command.ts)
   podifi.showSettings → SettingsPanel.render()
        ↓
3. Panel Creation (panel.ts)
   Creates webview with settings.js
        ↓
4. React Renders (webview/App.tsx)
   UI displayed to user
        ↓
5. User Interaction
   User clicks "Save Settings"
        ↓
6. Message to Extension
   vscode.postMessage({ command: 'saveSetting', ... })
        ↓
7. Message Handler (panel.ts)
   handleMessage() processes the request
        ↓
8. (Optional) Service Call
   Service performs business logic
        ↓
9. Response to Webview
   panel.sendMessage({ type: 'settingSaved', ... })
        ↓
10. React Updates
    UI reflects the change
```

## 📁 Feature Structure

Every feature follows this pattern:

```
features/feature-name/
├── command.ts              # Register VS Code commands
├── panel.ts                # Webview panel implementation
├── service.ts              # (Optional) Business logic
├── webview/
│   ├── App.tsx            # React UI component
│   ├── index.tsx          # React entry point
│   └── vscode-elements.d.ts  # Type declarations
└── index.ts               # Export feature components
```

## 🛠️ File Responsibilities

### `command.ts`
**What it does:** Registers commands in VS Code  
**Calls:** Panel.render()  
**Example:**
```typescript
export function registerCommands(context: vscode.ExtensionContext) {
  const cmd = vscode.commands.registerCommand("podifi.myFeature", () => {
    MyFeaturePanel.render(context.extensionUri);
  });
  context.subscriptions.push(cmd);
}
```

### `panel.ts`
**What it does:** Manages webview lifecycle and messaging  
**Extends:** BasePanel  
**Example:**
```typescript
export class MyFeaturePanel extends BasePanel {
  public static render(extensionUri: vscode.Uri) {
    // Create or reveal panel
  }
  
  protected handleMessage(message: any) {
    // Handle messages from React
  }
  
  protected getWebviewScriptName() {
    return "my-feature.js"; // Built by esbuild
  }
}
```

### `webview/App.tsx`
**What it does:** React UI component  
**Communicates:** Via vscode.postMessage()  
**Example:**
```typescript
const vscode = acquireVsCodeApi();

const MyFeatureApp = () => {
  const handleClick = () => {
    vscode.postMessage({ command: 'doSomething', data: {...} });
  };
  
  return <div>My UI</div>;
};
```

## 🎮 Commands Available

| Command ID | Title | Feature Folder |
|------------|-------|----------------|
| `podifi.showCredits` | Podifi: Show Credits | `features/show-credits/` |
| `podifi.showSettings` | Podifi: Show Settings | `features/show-settings/` |

## 🚀 Development Workflow

### 1. Start Development
```bash
npm run watch
```
This watches for changes and rebuilds automatically.

### 2. Launch Extension
Press `F5` in VS Code to open Extension Development Host

### 3. Test Commands
- Open Command Palette: `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Win/Linux)
- Type: `Podifi: Show Credits` or `Podifi: Show Settings`

### 4. Make Changes
Edit any file in `src/features/` and the extension will reload automatically.

### 5. Debug
- Extension logs: Check Debug Console
- Webview logs: Right-click webview → "Open Webview Developer Tools"

## 📦 Build Commands

```bash
# Watch mode (development)
npm run watch

# Single build
npm run compile

# Type check only
npm run check-types

# Build for production
npm run package
```

## 🎨 UI Components

Using `@vscode-elements` for native VS Code styling:

```tsx
import { VscodeButton, VscodeCheckbox } from "@vscode-elements/react-elements";
import "@vscode-elements/elements";

// React components
<VscodeButton onClick={handler}>Click Me</VscodeButton>
<VscodeCheckbox checked={state}>Option</VscodeCheckbox>

// Web components (for non-React exported ones)
<vscode-textfield value={text} onInput={handler} />
<vscode-dropdown value={selected}>
  <vscode-option value="1">Option 1</vscode-option>
</vscode-dropdown>
```

## 🔗 Message Passing

### From Webview to Extension
```typescript
// In App.tsx
vscode.postMessage({
  command: 'saveSetting',
  key: 'apiKey',
  value: 'abc123'
});
```

### From Extension to Webview
```typescript
// In panel.ts
this.sendMessage({
  type: 'settingSaved',
  key: 'apiKey',
  success: true
});
```

### Receive in Webview
```typescript
// In App.tsx
useEffect(() => {
  const handler = (event) => {
    const message = event.data;
    if (message.type === 'settingSaved') {
      console.log('Saved!');
    }
  };
  window.addEventListener('message', handler);
  return () => window.removeEventListener('message', handler);
}, []);
```

## 🎯 Key Points to Remember

1. **One feature = One folder** - Everything related to a feature stays together
2. **BasePanel does the heavy lifting** - Extend it, don't rewrite it
3. **Commands are simple** - Just call Panel.render()
4. **Panels manage webviews** - Handle lifecycle and messaging
5. **React is UI only** - No business logic in components
6. **Services handle logic** - (To be added) API calls, state, etc.

## 🔍 Where to Find Things

| I want to... | Look in... |
|--------------|-----------|
| Add a new command | Create new folder in `features/` |
| Change a UI | `features/[feature]/webview/App.tsx` |
| Handle a message | `features/[feature]/panel.ts` → `handleMessage()` |
| Add business logic | Create `features/[feature]/service.ts` |
| Share code across features | Put in `shared/` (to be created) |
| Change build config | `esbuild.js` |
| Add VS Code command | `package.json` → `contributes.commands` |

## 💡 Tips

- **Keep features independent** - Avoid dependencies between features
- **Use BasePanel** - Don't duplicate webview boilerplate
- **Follow the pattern** - Look at existing features as templates
- **Test in isolation** - Each feature should work standalone
- **Document as you go** - Add comments for complex logic

## 📚 Documentation

- **ARCHITECTURE.md** - Detailed architecture guide
- **MIGRATION_SUMMARY.md** - What changed and why
- **QUICK_START.md** - This file (you are here!)

## 🎉 You're Ready!

The architecture is set up and working. Two example features show you exactly how it works. Just follow the pattern to add your own features!

Happy coding! 🚀


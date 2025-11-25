import * as vscode from "vscode";
import { BasePanel } from "../../core/BasePanel";

/**
 * Settings Panel
 * Displays and manages extension settings
 */
export class SettingsPanel extends BasePanel {
  public static currentPanel: SettingsPanel | undefined;
  private static readonly viewType = "podifiSettings";

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    super(panel, extensionUri);
  }

  /**
   * Render the settings panel
   */
  public static render(extensionUri: vscode.Uri): void {
    if (SettingsPanel.currentPanel) {
      // If panel already exists, reveal it
      SettingsPanel.currentPanel.panel.reveal(vscode.ViewColumn.One);
    } else {
      // Create a new panel
      const panel = vscode.window.createWebviewPanel(
        SettingsPanel.viewType,
        "Podifi Settings",
        vscode.ViewColumn.One,
        {
          enableScripts: true,
          retainContextWhenHidden: true,
          localResourceRoots: [vscode.Uri.joinPath(extensionUri, "dist")],
        }
      );

      SettingsPanel.currentPanel = new SettingsPanel(panel, extensionUri);
    }
  }

  /**
   * Handle messages from the webview
   */
  protected handleMessage(message: any): void {
    switch (message.command) {
      case "saveSetting":
        this.handleSaveSetting(message.key, message.value);
        break;
      case "info":
        vscode.window.showInformationMessage(message.text);
        break;
      case "error":
        vscode.window.showErrorMessage(message.text);
        break;
      default:
        console.log("Unknown command:", message.command);
    }
  }

  /**
   * Handle saving a setting
   */
  private handleSaveSetting(key: string, value: any): void {
    // In a real implementation, this would use a service
    // For now, just show a confirmation
    vscode.window.showInformationMessage(
      `Setting saved: ${key} = ${JSON.stringify(value)}`
    );

    // Send confirmation back to webview
    this.sendMessage({
      type: "settingSaved",
      key,
      value,
    });
  }

  /**
   * Get the webview script name for this panel
   */
  protected getWebviewScriptName(): string {
    return "settings.js";
  }

  /**
   * Dispose and clean up
   */
  public dispose(): void {
    SettingsPanel.currentPanel = undefined;
    super.dispose();
  }
}

import * as vscode from "vscode";
import { BasePanel } from "../../core/BasePanel";

/**
 * Credits Panel
 * Displays credits and attribution information
 */
export class CreditsPanel extends BasePanel {
  public static currentPanel: CreditsPanel | undefined;
  private static readonly viewType = "podifiCredits";

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    super(panel, extensionUri);
  }

  /**
   * Render the credits panel
   */
  public static render(extensionUri: vscode.Uri): void {
    if (CreditsPanel.currentPanel) {
      // If panel already exists, reveal it
      CreditsPanel.currentPanel.panel.reveal(vscode.ViewColumn.One);
    } else {
      // Create a new panel
      const panel = vscode.window.createWebviewPanel(
        CreditsPanel.viewType,
        "Podifi Credits",
        vscode.ViewColumn.One,
        {
          enableScripts: true,
          retainContextWhenHidden: true,
          localResourceRoots: [vscode.Uri.joinPath(extensionUri, "dist")],
        }
      );

      CreditsPanel.currentPanel = new CreditsPanel(panel, extensionUri);
    }
  }

  /**
   * Handle messages from the webview
   */
  protected handleMessage(message: any): void {
    switch (message.command) {
      case "info":
        vscode.window.showInformationMessage(message.text);
        break;
      case "openUrl":
        if (message.url) {
          vscode.env.openExternal(vscode.Uri.parse(message.url));
        }
        break;
      default:
        console.log("Unknown command:", message.command);
    }
  }

  /**
   * Get the webview script name for this panel
   */
  protected getWebviewScriptName(): string {
    return "credits.js";
  }

  /**
   * Dispose and clean up
   */
  public dispose(): void {
    CreditsPanel.currentPanel = undefined;
    super.dispose();
  }
}

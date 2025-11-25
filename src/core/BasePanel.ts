import * as vscode from "vscode";

/**
 * Base Panel
 * Abstract base class for all webview panels
 */
export abstract class BasePanel {
  protected panel: vscode.WebviewPanel;
  protected disposables: vscode.Disposable[] = [];
  protected extensionUri: vscode.Uri;

  constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    this.panel = panel;
    this.extensionUri = extensionUri;

    // Set the webview's HTML content
    this.panel.webview.html = this.getWebviewContent(
      this.panel.webview,
      extensionUri
    );

    // Listen for when the panel is disposed
    this.panel.onDidDispose(() => this.dispose(), null, this.disposables);

    // Handle messages from the webview
    this.panel.webview.onDidReceiveMessage(
      (message) => this.handleMessage(message),
      null,
      this.disposables
    );
  }

  /**
   * Abstract method to handle messages from webview
   * Each feature panel implements its own message handling
   */
  protected abstract handleMessage(message: any): void;

  /**
   * Abstract method to get the webview script name
   */
  protected abstract getWebviewScriptName(): string;

  /**
   * Dispose the panel and clean up resources
   */
  public dispose(): void {
    while (this.disposables.length) {
      const disposable = this.disposables.pop();
      if (disposable) {
        disposable.dispose();
      }
    }
  }

  /**
   * Send message to the webview
   */
  protected sendMessage(message: any): void {
    this.panel.webview.postMessage(message);
  }

  /**
   * Get the HTML content for the webview
   */
  protected getWebviewContent(
    webview: vscode.Webview,
    extensionUri: vscode.Uri
  ): string {
    const scriptUri = webview.asWebviewUri(
      vscode.Uri.joinPath(extensionUri, "dist", this.getWebviewScriptName())
    );

    const nonce = this.getNonce();

    return `<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
				<title>Podifi</title>
				<style>
					body {
						padding: 0;
						margin: 0;
						background-color: var(--vscode-editor-background);
						color: var(--vscode-editor-foreground);
					}
				</style>
			</head>
			<body>
				<div id="root"></div>
				<script type="module" nonce="${nonce}" src="${scriptUri}"></script>
			</body>
			</html>`;
  }

  /**
   * Generate a nonce for CSP
   */
  protected getNonce(): string {
    let text = "";
    const possible =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (let i = 0; i < 32; i++) {
      text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
  }
}

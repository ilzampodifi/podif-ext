import * as vscode from "vscode";
import { CreditsPanel } from "./panel";

/**
 * Register commands for show-credits feature
 */
export function registerCommands(context: vscode.ExtensionContext): void {
  const showCreditsCommand = vscode.commands.registerCommand(
    "podifi.showCredits",
    () => {
      CreditsPanel.render(context.extensionUri);
    }
  );

  context.subscriptions.push(showCreditsCommand);
}

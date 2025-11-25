import * as vscode from "vscode";
import { SettingsPanel } from "./panel";

/**
 * Register commands for show-settings feature
 */
export function registerCommands(context: vscode.ExtensionContext): void {
  const showSettingsCommand = vscode.commands.registerCommand(
    "podifi.showSettings",
    () => {
      SettingsPanel.render(context.extensionUri);
    }
  );

  context.subscriptions.push(showSettingsCommand);
}

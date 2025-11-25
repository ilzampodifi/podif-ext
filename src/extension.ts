import * as vscode from "vscode";
import * as features from "./features";

/**
 * Extension Activation
 * This is the entry point of the extension
 */
export function activate(context: vscode.ExtensionContext) {
  console.log("Podifi extension is now active! 🎙️");

  // Register all feature commands
  features.showCredits.registerCommands(context);
  features.showSettings.registerCommands(context);

  console.log("All features registered successfully!");
}

/**
 * Extension Deactivation
 * Cleanup when extension is deactivated
 */
export function deactivate() {
  console.log("Podifi extension deactivated");
}

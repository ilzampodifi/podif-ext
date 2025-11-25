import * as vscode from "vscode";

/**
 * Command Registry
 * Simple utility to register commands
 */
export class CommandRegistry {
  private context: vscode.ExtensionContext;

  constructor(context: vscode.ExtensionContext) {
    this.context = context;
  }

  /**
   * Register a command and add it to subscriptions
   */
  register(commandId: string, handler: (...args: any[]) => any): void {
    const disposable = vscode.commands.registerCommand(commandId, handler);
    this.context.subscriptions.push(disposable);
  }
}

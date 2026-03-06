import * as vscode from "vscode";
import { registerShowSemanticContextCommand } from "./commands/showSemanticContextCommand";

export function activate(context: vscode.ExtensionContext): void {
  const showSemanticContext = registerShowSemanticContextCommand();
  context.subscriptions.push(showSemanticContext);
}

export function deactivate(): void {
  // No-op for prototype.
  void vscode.commands.executeCommand;
}

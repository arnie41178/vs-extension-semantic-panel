import * as vscode from "vscode";
import { buildCompactSummary, getDummySemanticContext } from "../data/dummyContextProvider";
import { resolveSymbolFromEditor } from "../helpers/symbolExtractor";
import {
  createOrShowContextPanel,
  updateContextPanel,
} from "../webview/contextPanel";

export function registerShowSemanticContextCommand(): vscode.Disposable {
  let panel: vscode.WebviewPanel | undefined;

  const refreshPanel = async (): Promise<void> => {
    const editor = vscode.window.activeTextEditor;
    const resolved = resolveSymbolFromEditor(editor);
    const semantic = getDummySemanticContext(resolved);

    const title = resolved.name
      ? `Semantic Context for ${resolved.name}`
      : "Semantic Context";

    const payload = {
      title,
      symbolDetected: Boolean(resolved.name),
      context: semantic,
    };

    if (!panel) {
      panel = createOrShowContextPanel(
        payload,
        () => {
          void refreshPanel();
        },
        async () => {
          await vscode.env.clipboard.writeText(buildCompactSummary(semantic));
          void vscode.window.setStatusBarMessage(
            "Alucify: Semantic summary copied to clipboard",
            1500,
          );
        },
      );

      panel.onDidDispose(() => {
        panel = undefined;
      });

      return;
    }

    panel.reveal(vscode.ViewColumn.Beside, true);
    updateContextPanel(panel, payload);
  };

  return vscode.commands.registerCommand(
    "alucify.showSemanticContext",
    async () => {
      await refreshPanel();
    },
  );
}

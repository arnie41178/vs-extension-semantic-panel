"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerShowSemanticContextCommand = registerShowSemanticContextCommand;
const vscode = __importStar(require("vscode"));
const dummyContextProvider_1 = require("../data/dummyContextProvider");
const symbolExtractor_1 = require("../helpers/symbolExtractor");
const contextPanel_1 = require("../webview/contextPanel");
function registerShowSemanticContextCommand() {
    let panel;
    const refreshPanel = async () => {
        const editor = vscode.window.activeTextEditor;
        const resolved = (0, symbolExtractor_1.resolveSymbolFromEditor)(editor);
        const semantic = (0, dummyContextProvider_1.getDummySemanticContext)(resolved);
        const title = resolved.name
            ? `Semantic Context for ${resolved.name}`
            : "Semantic Context";
        const payload = {
            title,
            symbolDetected: Boolean(resolved.name),
            context: semantic,
        };
        if (!panel) {
            panel = (0, contextPanel_1.createOrShowContextPanel)(payload, () => {
                void refreshPanel();
            }, async () => {
                await vscode.env.clipboard.writeText((0, dummyContextProvider_1.buildCompactSummary)(semantic));
                void vscode.window.setStatusBarMessage("Alucify: Semantic summary copied to clipboard", 1500);
            });
            panel.onDidDispose(() => {
                panel = undefined;
            });
            return;
        }
        panel.reveal(vscode.ViewColumn.Beside, true);
        (0, contextPanel_1.updateContextPanel)(panel, payload);
    };
    return vscode.commands.registerCommand("alucify.showSemanticContext", async () => {
        await refreshPanel();
    });
}
//# sourceMappingURL=showSemanticContextCommand.js.map
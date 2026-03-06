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
exports.createOrShowContextPanel = createOrShowContextPanel;
exports.updateContextPanel = updateContextPanel;
const vscode = __importStar(require("vscode"));
function escapeHtml(input) {
    return input
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
function renderList(items) {
    return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}
function getWebviewHtml(payload) {
    const nonce = String(Date.now());
    const context = payload.context;
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}';" />
  <title>Alucify Semantic Context</title>
  <style>
    :root {
      --bg: #0f172a;
      --card: #111827;
      --border: #1f2937;
      --text: #e5e7eb;
      --muted: #9ca3af;
      --brand: #22d3ee;
      --brand2: #60a5fa;
      --shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif;
      color: var(--text);
      background:
        radial-gradient(1200px 700px at 20% -10%, rgba(34, 211, 238, 0.14), transparent 40%),
        radial-gradient(1000px 500px at 100% 0%, rgba(96, 165, 250, 0.16), transparent 35%),
        var(--bg);
      min-height: 100vh;
      padding: 18px;
    }
    .shell {
      max-width: 980px;
      margin: 0 auto;
      display: grid;
      gap: 14px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      padding: 16px;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: rgba(17, 24, 39, 0.86);
      box-shadow: var(--shadow);
    }
    .headline { margin: 0 0 4px 0; font-size: 1.2rem; }
    .subtext { margin: 0; color: var(--muted); font-size: 0.9rem; }
    .badges { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    .pill {
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid transparent;
      font-size: 0.78rem;
      letter-spacing: 0.02em;
      background: rgba(148, 163, 184, 0.12);
    }
    .pill.type { border-color: rgba(34, 211, 238, 0.5); color: #a5f3fc; }
    .pill.risk { border-color: rgba(248, 113, 113, 0.5); color: #fecaca; }
    .pill.confidence { border-color: rgba(52, 211, 153, 0.5); color: #bbf7d0; }

    .controls { display: flex; gap: 8px; }
    button {
      appearance: none;
      border: 1px solid rgba(148, 163, 184, 0.35);
      background: rgba(15, 23, 42, 0.75);
      color: var(--text);
      border-radius: 10px;
      padding: 8px 10px;
      cursor: pointer;
      transition: all .15s ease;
      font-size: 0.84rem;
    }
    button:hover { border-color: var(--brand); transform: translateY(-1px); }

    .grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
    .card {
      border: 1px solid var(--border);
      border-radius: 12px;
      background: rgba(17, 24, 39, 0.86);
      padding: 14px;
      box-shadow: var(--shadow);
    }
    .card h3 { margin: 0 0 10px 0; font-size: 0.95rem; color: #d1d5db; letter-spacing: .02em; }
    .card p { margin: 0; line-height: 1.5; color: #e5e7eb; }
    .span-12 { grid-column: span 12; }
    .span-6 { grid-column: span 6; }
    @media (max-width: 820px) {
      .span-6 { grid-column: span 12; }
      .header { flex-direction: column; }
      .controls { width: 100%; }
      button { flex: 1; }
    }
    ul { margin: 0; padding-left: 1rem; }
    li { margin: 0 0 6px 0; line-height: 1.45; }

    .notice {
      margin-top: 10px;
      color: #fde68a;
      border: 1px solid rgba(245, 158, 11, .4);
      background: rgba(245, 158, 11, .1);
      border-radius: 8px;
      padding: 8px 10px;
      font-size: .82rem;
    }
    .empty {
      border: 1px dashed rgba(148, 163, 184, 0.4);
      border-radius: 10px;
      padding: 12px;
      color: var(--muted);
      font-size: 0.9rem;
    }
    .toast {
      position: fixed;
      right: 18px;
      bottom: 18px;
      background: rgba(15, 23, 42, 0.96);
      border: 1px solid rgba(52, 211, 153, 0.45);
      color: #d1fae5;
      border-radius: 10px;
      padding: 8px 10px;
      font-size: .82rem;
      opacity: 0;
      transform: translateY(10px);
      pointer-events: none;
      transition: all .2s ease;
    }
    .toast.show { opacity: 1; transform: translateY(0); }
  </style>
</head>
<body>
  <div class="shell">
    <section class="header">
      <div>
        <h1 class="headline">${escapeHtml(payload.title)}</h1>
        <p class="subtext">Dummy AppGraph semantic context prototype (no backend calls)</p>
        <div class="badges">
          <span class="pill type">${escapeHtml(context.symbolType)}</span>
          <span class="pill risk">${escapeHtml(context.riskLevel)} Risk</span>
          <span class="pill confidence">Confidence ${context.confidence.toFixed(2)}</span>
        </div>
        ${payload.symbolDetected ? "" : '<div class="notice">No symbol was detected under the cursor. Showing fallback context.</div>'}
      </div>
      <div class="controls">
        <button id="refreshBtn" title="Reload the same dummy content">Refresh</button>
        <button id="copyBtn" title="Copy compact summary">Copy Summary</button>
      </div>
    </section>

    <section class="grid">
      <article class="card span-12">
        <h3>Overview</h3>
        <p><strong>Symbol:</strong> ${escapeHtml(context.symbolName)}</p>
        <p><strong>Architectural Role:</strong> ${escapeHtml(context.architecturalRole)}</p>
        <p><strong>Impact Summary:</strong> ${escapeHtml(context.impactSummary)}</p>
      </article>

      <article class="card span-12">
        <h3>Business Meaning</h3>
        <p>${escapeHtml(context.businessMeaning)}</p>
      </article>

      <article class="card span-6">
        <h3>Traceability</h3>
        ${context.linkedRequirements.length > 0 ? renderList(context.linkedRequirements) : '<div class="empty">No linked requirements found.</div>'}
      </article>

      <article class="card span-6">
        <h3>Dependencies</h3>
        <p style="margin-bottom:8px;"><strong>Upstream Callers</strong></p>
        ${context.upstreamCallers.length > 0 ? renderList(context.upstreamCallers) : '<div class="empty">No upstream callers.</div>'}
        <p style="margin:10px 0 8px;"><strong>Downstream Dependencies</strong></p>
        ${context.downstreamDependencies.length > 0 ? renderList(context.downstreamDependencies) : '<div class="empty">No dependencies.</div>'}
      </article>

      <article class="card span-6">
        <h3>Related Schema / Domain Entities</h3>
        ${context.relatedEntities.length > 0 ? renderList(context.relatedEntities) : '<div class="empty">No entities mapped.</div>'}
      </article>

      <article class="card span-6">
        <h3>Tests</h3>
        ${context.relatedTests.length > 0 ? renderList(context.relatedTests) : '<div class="empty">No tests linked.</div>'}
      </article>

      <article class="card span-12">
        <h3>Risks / Congruence</h3>
        ${context.congruenceWarnings.length > 0 ? renderList(context.congruenceWarnings) : '<div class="empty">No congruence warnings.</div>'}
      </article>
    </section>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite">Summary copied</div>

  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    const refreshBtn = document.getElementById("refreshBtn");
    const copyBtn = document.getElementById("copyBtn");
    const toast = document.getElementById("toast");

    refreshBtn?.addEventListener("click", () => {
      vscode.postMessage({ type: "refresh" });
    });

    copyBtn?.addEventListener("click", () => {
      vscode.postMessage({ type: "copySummary" });
    });

    window.addEventListener("message", (event) => {
      const msg = event.data;
      if (msg?.type === "copied") {
        toast.textContent = "Summary copied";
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 1300);
      }
    });
  </script>
</body>
</html>`;
}
function createOrShowContextPanel(payload, onRefresh, onCopySummary) {
    const panel = vscode.window.createWebviewPanel("alucify.semanticContext", "Alucify Semantic Context", vscode.ViewColumn.Beside, {
        enableScripts: true,
        retainContextWhenHidden: true,
    });
    panel.webview.html = getWebviewHtml(payload);
    panel.webview.onDidReceiveMessage(async (message) => {
        if (!message || typeof message.type !== "string")
            return;
        if (message.type === "refresh") {
            onRefresh();
            return;
        }
        if (message.type === "copySummary") {
            await onCopySummary();
            panel.webview.postMessage({ type: "copied" });
        }
    });
    return panel;
}
function updateContextPanel(panel, payload) {
    panel.webview.html = getWebviewHtml(payload);
}
//# sourceMappingURL=contextPanel.js.map
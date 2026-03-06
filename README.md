# Alucify AppGraph Context (Prototype)

Minimal VS Code prototype for concept-testing semantic context UX with dummy data only.

## What it does

- Adds `Alucify: Show Semantic Context` in:
  - Editor right-click menu
  - Command Palette
- Detects selected symbol/word under cursor when possible.
- Opens a side panel with polished, realistic dummy semantic context.
- Supports:
  - `Refresh` (reload dummy content)
  - `Copy Summary` (copy compact summary to clipboard)

## Constraints

- No backend calls
- No authentication/API keys
- No network dependency
- Same dummy body for all symbols

## Run locally

1. Open this folder in VS Code:
   - `alucify-appgraph-context-prototype`
2. Install deps:
   - `npm install`
3. Build:
   - `npm run compile`
4. Press `F5` to launch Extension Development Host.
5. In a code file, right-click on any symbol and run:
   - `Alucify: Show Semantic Context`

## Swap dummy data for real AppGraph later

Replace these modules only:

- `src/data/dummyContextProvider.ts`
  - Replace with a real provider backed by GraphQL/AppGraph APIs.
- `src/types/context.ts`
  - Extend/align with API response contracts.
- `src/commands/showSemanticContextCommand.ts`
  - Keep command/UI flow; just call real provider.

The webview and symbol extraction can remain unchanged.

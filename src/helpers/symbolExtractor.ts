import * as vscode from "vscode";
import { ResolvedSymbol, SymbolType } from "../types/context";

const CLASS_REGEX = /^[A-Z][A-Za-z0-9_]*$/;
const FUNCTION_HINT_REGEX = /(\w+)\s*\(/;

function inferSymbolType(name: string, lineText: string): SymbolType {
  if (/\b(class|interface)\s+/.test(lineText) || CLASS_REGEX.test(name)) {
    return "Class";
  }

  if (lineText.includes(`function ${name}`) || FUNCTION_HINT_REGEX.test(lineText)) {
    return "Function";
  }

  if (/\b(const|let|var)\s+/.test(lineText)) {
    return "Variable";
  }

  return "Symbol";
}

export function resolveSymbolFromEditor(
  editor: vscode.TextEditor | undefined,
): ResolvedSymbol {
  if (!editor) {
    return { source: "fallback" };
  }

  const doc = editor.document;
  const selection = editor.selection;

  const selectedText = doc.getText(selection).trim();
  if (selectedText.length > 0) {
    const lineText = doc.lineAt(selection.active.line).text;
    return {
      name: selectedText,
      type: inferSymbolType(selectedText, lineText),
      source: "selection",
    };
  }

  const cursor = selection.active;
  const wordRange = doc.getWordRangeAtPosition(cursor);
  if (!wordRange) {
    return { source: "fallback" };
  }

  const word = doc.getText(wordRange).trim();
  if (!word) {
    return { source: "fallback" };
  }

  const lineText = doc.lineAt(cursor.line).text;
  return {
    name: word,
    type: inferSymbolType(word, lineText),
    source: "cursor",
  };
}

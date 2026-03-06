export type SymbolType = "Function" | "Variable" | "Class" | "Symbol";

export interface SemanticContextData {
  symbolName: string;
  symbolType: SymbolType;
  businessMeaning: string;
  architecturalRole: string;
  linkedRequirements: string[];
  upstreamCallers: string[];
  downstreamDependencies: string[];
  relatedEntities: string[];
  relatedTests: string[];
  congruenceWarnings: string[];
  impactSummary: string;
  riskLevel: "Low" | "Medium" | "High";
  confidence: number;
}

export interface ResolvedSymbol {
  name?: string;
  type?: SymbolType;
  source: "selection" | "cursor" | "fallback";
}

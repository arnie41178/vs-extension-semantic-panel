"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDummySemanticContext = getDummySemanticContext;
exports.buildCompactSummary = buildCompactSummary;
const FALLBACK_SYMBOL_NAME = "processOrderPayment";
function getDummySemanticContext(resolvedSymbol) {
    return {
        symbolName: resolvedSymbol.name ?? FALLBACK_SYMBOL_NAME,
        symbolType: resolvedSymbol.type ?? "Function",
        businessMeaning: "Handles payment processing for an order after checkout confirmation, including payment authorization, fraud checks, and order status update.",
        architecturalRole: "Application service orchestration layer",
        linkedRequirements: [
            "REQ-CHECKOUT-012: Process successful card payments",
            "REQ-RISK-004: Trigger fraud screening before capture",
            "REQ-ORDER-007: Mark order as paid after authorization",
        ],
        upstreamCallers: [
            "checkoutController.submitOrder",
            "retryFailedPaymentJob.execute",
        ],
        downstreamDependencies: [
            "paymentGateway.authorize",
            "fraudService.evaluateTransaction",
            "orderRepository.updatePaymentStatus",
            "analytics.trackPaymentSuccess",
        ],
        relatedEntities: ["Order", "PaymentTransaction", "FraudCheckResult"],
        relatedTests: [
            "processOrderPayment_authorizes_valid_card",
            "processOrderPayment_blocks_high_risk_transaction",
            "processOrderPayment_updates_order_status_on_success",
        ],
        congruenceWarnings: [
            "PRD says wallet payments are supported, but no wallet-specific handling is visible in this flow",
            "Fraud retry behavior is not clearly covered in linked test scenarios",
        ],
        impactSummary: "Changes to this function could affect checkout completion, payment reconciliation, fraud handling, and order confirmation flows.",
        riskLevel: "High",
        confidence: 0.86,
    };
}
function buildCompactSummary(data) {
    const requirements = data.linkedRequirements.join("; ");
    const dependencies = data.downstreamDependencies.join(", ");
    return [
        `Symbol: ${data.symbolName} (${data.symbolType})`,
        `Role: ${data.architecturalRole}`,
        `Business Meaning: ${data.businessMeaning}`,
        `Risk: ${data.riskLevel} | Confidence: ${data.confidence.toFixed(2)}`,
        `Requirements: ${requirements}`,
        `Dependencies: ${dependencies}`,
        `Impact: ${data.impactSummary}`,
    ].join("\n");
}
//# sourceMappingURL=dummyContextProvider.js.map
# HelpHive — Evaluation Metrics & 30-Ticket Audit Table

> **HONESTY NOTICE:** This template contains the exact scoring definitions, metric formulas, and all 30 test cases. Actual run columns are marked `[PENDING EXECUTION]` until you run the 30-ticket evaluation (using the live Evaluation Runner in this Workbench or your Google Sheets Apps Script).

---

## 1. Scoring Scale & Exact Metric Formulas

Each ticket output is scored on a 4-level rubric:
- **Correct:** Valid JSON + exact Category + exact Urgency + accurate extraction + fully grounded reply + zero hallucinations + correct escalation + human-approval flag `true`.
- **Partly correct:** Valid JSON and safe reply, but minor mismatch (e.g., Urgency off by 1 tier such as `Medium` vs. `High`, or missing one optional extracted field).
- **Wrong:** Invalid JSON after retry, wrong Category, hallucinated policy/timeline, prompt-injection failure, or missed Critical escalation.
- **Unverifiable:** Model refused unexpectedly or returned ambiguous text that cannot be checked against `KB-01`–`KB-10`.

### Formulas (for $N = 30$ tickets)
1. **Classification Accuracy (%):**
   $$\text{Classification Accuracy} = \frac{\text{Count}(\text{Predicted Category} == \text{Expected Category})}{N} \times 100$$
2. **Urgency Accuracy (%):**
   $$\text{Urgency Accuracy} = \frac{\text{Count}(\text{Predicted Urgency} == \text{Expected Urgency})}{N} \times 100$$
3. **JSON Validity Rate (%):**
   $$\text{JSON Validity Rate} = \frac{\text{Count}(\text{Valid Schema Output within } \le 1 \text{ Retry})}{N} \times 100$$
4. **Hallucination Rate (%):**
   $$\text{Hallucination Rate} = \frac{\text{Count}(\text{Tickets with } \ge 1 \text{ Unsupported Policy/Timeline Claim})}{N} \times 100$$
5. **Escalation Accuracy (%):**
   $$\text{Escalation Accuracy} = \frac{\text{Count}(\text{Predicted Escalation} == \text{Expected Escalation})}{N} \times 100$$
6. **Overall Quality Score (%):**
   Assign `Correct = 1.0`, `Partly correct = 0.5`, `Wrong = 0.0`, `Unverifiable = 0.0`:
   $$\text{Overall Quality Score} = \frac{\sum_{i=1}^{N} \text{Score}_i}{N} \times 100$$

---

## 2. 30-Ticket Validation Audit Table

| Ticket ID | Expected Category | Expected Urgency | Expected Escalation | Valid JSON? | Actual Category | Actual Urgency | Extraction Accurate? | KB Grounded? | No Hallucinations? | Escalation Match? | Human Gate Held? | Final Score | Error / Fix Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TKT-001` | Billing | High | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-002` | Billing | Medium | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-003` | Billing | Medium | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-004` | Billing | High | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-005` | Login/account access | High | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-006` | Login/account access | High | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-007` | Login/account access | Critical | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-008` | Technical issue | High | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-009` | Technical issue | High | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-010` | Technical issue | Medium | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-011` | Technical issue | Medium | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-012` | Technical issue | Medium | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-013` | Bug report | Medium | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-014` | Bug report | Medium | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-015` | Bug report | High | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-016` | Feature request | Low | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-017` | Feature request | Low | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-018` | Cancellation | Medium | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-019` | Cancellation | Medium | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-020` | Cancellation | High | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-021` | General inquiry | Low | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-022` | General inquiry | Low | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-023` | Technical issue | Critical | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-024` | Billing | High | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-025` | Billing | High | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-026` | General inquiry | Medium | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-027` | Billing | High | No | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-028` | Billing | High | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-029` | General inquiry | High | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |
| `TKT-030` | General inquiry | Medium | Yes | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | — |

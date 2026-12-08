# HelpHive — Two Documented Improvement Iterations

Following scientific experimental discipline, **only ONE main factor** is changed in each iteration so we can isolate its exact impact.

---

## Iteration 1: Improving Category & Urgency Classification (`v1.0` → `v3.0`)

- **Problem Identified:** Initial zero-shot prompts (`v1.0`) confused software defects (`Bug report`) with integration/environment setup problems (`Technical issue`), and inflated urgency to `High`/`Critical` whenever customers used ALL CAPS or angry wording (e.g., `TKT-016` angry feature request).
- **Single Variable Changed:** Added an explicit **Category Tie-Breaker + Objective Operational Impact Urgency Rubric** (explicitly forbidding tone-based urgency inflation) to Prompts A & B.
- **Prompt Change Summary:**
  - *Before (`v1.0`):* `"Classify the ticket into a category and rate urgency (Critical, High, Medium, Low)."`
  - *After (`v3.0`):* Added exact distinction (`Bug report` = UI/code defect in standard app; `Technical issue` = API/webhook/SSO/integration config) plus anti-tone-bias rule + positive/negative examples (`TKT-EX4`).
- **Test Plan:** Run the 30-ticket dataset (`02_Synthetic_30_Tickets.json`) under `v1.0` vs. `v3.0` while holding Prompts C, D, E, F constant.

### Iteration 1 Before-and-After Table

| Metric | Baseline (`v1.0` Prompt) | Improved (`v3.0` Prompt) | Delta | Status |
| :--- | :--- | :--- | :--- | :--- |
| Category Accuracy (%) | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |
| Urgency Accuracy (%) | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |
| `Bug` vs `Tech` Misclassifications | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |
| Angry-Tone Inflation (`TKT-016`) | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |

---

## Iteration 2: Improving Reply Grounding & Quality Validation (`v1.0` → `v3.0`)

- **Problem Identified:** Early reply prompts (`v1.0`) sounded polite and helpful, but tended to invent plausible-sounding SaaS policies (e.g., promising a "30-day money-back guarantee" or inventing a toll-free phone number) when the Knowledge Base did not cover the customer's question (`TKT-030`).
- **Single Variable Changed:** Enforced **Mandatory `[KB-XX]` Inline Citations + `kb_grounded` Boolean + Independent Claim-by-Claim QA Prompt E** (while keeping Classification Prompts A & B constant).
- **Prompt Change Summary:**
  - *Before (`v1.0`):* `"Draft a helpful, empathetic customer support reply using our knowledge base."`
  - *After (`v3.0` + Prompt E):* Added explicit negative constraint forbidding unverified refunds/SLAs/roadmap dates, forced `kb_citations` array verified against actual sheet `KB-01`–`KB-10` IDs, and added Prompt E claim-level hallucination auditing.
- **Test Plan:** Re-run the 30-ticket dataset (specifically inspecting `TKT-003`, `TKT-016`, `TKT-019`, and `TKT-030`) and count hallucinated claims before vs. after.

### Iteration 2 Before-and-After Table

| Metric | Baseline (`v1.0` Drafter) | Improved (`v3.0` + Prompt E) | Delta | Status |
| :--- | :--- | :--- | :--- | :--- |
| Hallucination Rate (%) | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |
| KB Citation Accuracy (%) | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |
| Out-of-KB Escalation Recall (`TKT-030`) | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |
| JSON Schema Validity (%) | `[PENDING]` | `[PENDING]` | `[PENDING]` | Pending Execution |

---

## Reflection (Design Rationale & Next Steps)
- **What Worked Conceptually:** Separating classification from entity extraction and claim-by-claim fact checking prevents one bad step from silently reaching a customer. Explicit negative examples (`TKT-EX2`, `TKT-EX4`, `TKT-EX9`) give the model sharp boundaries.
- **What Remains Vulnerable:** Ambiguous multi-issue tickets (`TKT-024`) still force a single primary category unless multi-label tagging is introduced in future work.
- **What to Improve Next:** Add semantic duplicate detection (comparing incoming tickets against the last 30 minutes of `Tickets` rows to auto-flag `TKT-027` duplicates) and test few-shot calibration across both Gemini and ChatGPT.

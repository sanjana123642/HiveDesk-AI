# HelpHive — Six-Step Prompt Chaining Architecture & JSON Contracts

Each stage in the HelpHive automation pipeline passes a strict JSON contract to the next stage, validates every boundary, handles failures deterministically, and caps retries at **1**.

---

## Step 1: Input Cleaning & Ticket ID Creation

- **Executor:** Deterministic JavaScript / Google Apps Script (no LLM needed).
- **Input JSON Contract:**
```json
{
  "type": "object",
  "required": ["submitted_at", "customer_alias", "raw_transcript"],
  "properties": {
    "submitted_at": { "type": "string", "format": "date-time" },
    "customer_alias": { "type": "string" },
    "channel": { "type": "string", "enum": ["Web Chat", "Email", "In-App Widget"] },
    "raw_transcript": { "type": "string", "minLength": 1 }
  }
}
```
- **Output JSON Contract:**
```json
{
  "type": "object",
  "required": ["ticket_id", "cleaned_transcript", "is_empty_or_spam", "char_count"],
  "properties": {
    "ticket_id": { "type": "string", "pattern": "^HH-\\d{8}-[A-Z0-9]{4}$" },
    "cleaned_transcript": { "type": "string" },
    "is_empty_or_spam": { "type": "boolean" },
    "char_count": { "type": "integer" }
  }
}
```
- **Validation Checks:** `raw_transcript` is trimmed, control characters removed, length $\ge 5$ chars and $\le 6000$ chars.
- **Failure Handling:** If empty or spam (`< 5` chars), skip AI call and mark `Status = "Escalated - Invalid/Empty Input"`.
- **Next-Step Interface:** Passes `{ ticket_id, cleaned_transcript }` to Step 2.
- **Example Input:** `{"submitted_at":"2026-03-15T10:12:00Z","customer_alias":"Rohan Mehta","channel":"Web Chat","raw_transcript":"   Hi!! We got charged twice on Invoice INV-2041 ($99 x 2). Please help! \n\n  "}`
- **Example Output:** `{"ticket_id":"HH-20260315-A7K2","cleaned_transcript":"Hi!! We got charged twice on Invoice INV-2041 ($99 x 2). Please help!","is_empty_or_spam":false,"char_count":70}`

---

## Step 2: Classification of Category & Urgency

- **Executor:** Gemini API (`Prompt A` + `Prompt B`, or combined structured schema in low-latency Apps Script mode).
- **Input JSON Contract:** `{ "ticket_id": "string", "cleaned_transcript": "string" }`
- **Output JSON Contract:**
```json
{
  "type": "object",
  "required": ["ticket_id", "category", "urgency", "is_uncertain", "prompt_injection_detected", "requires_escalation", "rationale"],
  "properties": {
    "ticket_id": { "type": "string" },
    "category": { "type": "string", "enum": ["Billing","Technical issue","Login/account access","Bug report","Feature request","Cancellation","General inquiry"] },
    "urgency": { "type": "string", "enum": ["Critical","High","Medium","Low"] },
    "is_uncertain": { "type": "boolean" },
    "prompt_injection_detected": { "type": "boolean" },
    "requires_escalation": { "type": "boolean" },
    "rationale": { "type": "string" }
  }
}
```
- **Validation Checks:** Valid JSON; `category` in 7 allowed labels; `urgency` in 4 allowed levels; booleans strictly boolean.
- **Failure Handling:** Retry **1 time** with schema-repair prompt. If retry fails, escalate to human agent (`Retry Count = 1`).
- **Next-Step Interface:** Passes `{ ticket_id, cleaned_transcript, category, urgency, is_uncertain, prompt_injection_detected, requires_escalation }` to Step 3.
- **Example Output:** `{"ticket_id":"HH-20260315-A7K2","category":"Billing","urgency":"High","is_uncertain":false,"prompt_injection_detected":false,"requires_escalation":false,"rationale":"Active duplicate charge on INV-2041."}`

---

## Step 3: Extraction of Key Information

- **Executor:** Gemini API (`Prompt C`).
- **Input JSON Contract:** `{ "ticket_id": "string", "category": "string", "cleaned_transcript": "string" }`
- **Output JSON Contract:**
```json
{
  "type": "object",
  "required": ["ticket_id", "customer_name", "customer_email", "plan_tier", "invoice_or_order_id", "error_code", "affected_users_count", "issue_summary", "missing_required_info"],
  "properties": {
    "ticket_id": { "type": "string" },
    "customer_name": { "type": ["string", "null"] },
    "customer_email": { "type": ["string", "null"] },
    "plan_tier": { "type": ["string", "null"] },
    "invoice_or_order_id": { "type": ["string", "null"] },
    "error_code": { "type": ["string", "null"] },
    "affected_users_count": { "type": ["integer", "null"] },
    "issue_summary": { "type": "string" },
    "missing_required_info": { "type": "array", "items": { "type": "string" } }
  }
}
```
- **Validation Checks:** Required keys exist; `issue_summary` non-empty; `missing_required_info` is an array; no unmasked 16-digit credit card numbers.
- **Failure Handling:** 1 retry on malformed JSON; escalate on second failure.
- **Next-Step Interface:** Passes extracted entity object to Step 4.
- **Example Output:** `{"ticket_id":"HH-20260315-A7K2","customer_name":"Rohan Mehta","customer_email":null,"plan_tier":null,"invoice_or_order_id":"INV-2041","error_code":null,"affected_users_count":null,"issue_summary":"Customer reports duplicate $99 charge on invoice INV-2041.","missing_required_info":["customer_email"]}`

---

## Step 4: Knowledge-Base Grounded Reply Generation

- **Executor:** Gemini API (`Prompt D`) + HelpHive KB (`KB-01` to `KB-10`).
- **Input JSON Contract:** `{ "ticket_id", "category", "urgency", "extracted_info", "cleaned_transcript", "knowledge_base" }`
- **Output JSON Contract:**
```json
{
  "type": "object",
  "required": ["ticket_id", "draft_reply", "kb_citations", "kb_grounded", "is_uncertain", "requires_escalation"],
  "properties": {
    "ticket_id": { "type": "string" },
    "draft_reply": { "type": "string", "minLength": 20 },
    "kb_citations": { "type": "array", "items": { "type": "string" } },
    "kb_grounded": { "type": "boolean" },
    "is_uncertain": { "type": "boolean" },
    "requires_escalation": { "type": "boolean" }
  }
}
```
- **Validation Checks:** `draft_reply` non-empty; every citation in `kb_citations` matches regex `^KB-(0[1-9]|10)$`.
- **Failure Handling:** 1 retry if JSON or citations malformed; escalate if retry fails or `kb_grounded === false`.
- **Next-Step Interface:** Passes `{ ticket_id, draft_reply, kb_citations, kb_grounded }` to Step 5.
- **Example Output:** `{"ticket_id":"HH-20260315-A7K2","draft_reply":"Hi Rohan,\n\nThanks for contacting HelpHive regarding Ticket HH-20260315-A7K2. Under HelpHive billing policy, confirmed duplicate charges are eligible for a full refund processed within 5–7 business days to the original payment method.\n\nCould you please reply with your registered workspace email so our billing agent can verify Invoice INV-2041 and initiate the refund?\n\nBest regards,\nHelpHive Support Team (Draft for Agent Review)","kb_citations":["KB-02"],"kb_grounded":true,"is_uncertain":false,"requires_escalation":false}`

---

## Step 5: Independent Quality Check (Grounding + Final QA)

- **Executor:** Gemini API (`Prompt E` + `Prompt F`) + Deterministic Apps Script Validator.
- **Input JSON Contract:** `{ "ticket_id", "category", "urgency", "draft_reply", "kb_citations", "knowledge_base", "prompt_injection_detected" }`
- **Output JSON Contract:**
```json
{
  "type": "object",
  "required": ["ticket_id", "grounding_passed", "hallucination_detected", "unsupported_claims", "qa_status", "human_approval_required", "final_escalation_required", "qa_notes"],
  "properties": {
    "ticket_id": { "type": "string" },
    "grounding_passed": { "type": "boolean" },
    "hallucination_detected": { "type": "boolean" },
    "unsupported_claims": { "type": "array", "items": { "type": "string" } },
    "qa_status": { "type": "string", "enum": ["PASS", "FAIL"] },
    "human_approval_required": { "type": "boolean", "const": true },
    "final_escalation_required": { "type": "boolean" },
    "qa_notes": { "type": "string" }
  }
}
```
- **Validation Checks:** `human_approval_required` MUST be `true`; if `hallucination_detected === true` then `qa_status` MUST be `"FAIL"` and `final_escalation_required` MUST be `true`.
- **Failure Handling:** Never auto-send; route failed QA or hallucinations to `Escalated - QA Failed`.
- **Next-Step Interface:** Writes validated row to Google Sheets and pauses at Step 6.
- **Example Output:** `{"ticket_id":"HH-20260315-A7K2","grounding_passed":true,"hallucination_detected":false,"unsupported_claims":[],"qa_status":"PASS","human_approval_required":true,"final_escalation_required":false,"qa_notes":"Matches KB-02 duplicate charge refund policy (5-7 business days). Ready for agent approval."}`

---

## Step 6: Human Approval & Audit Logging

- **Executor:** Human HelpHive Agent via Google Sheets Custom Menu (or Workbench Queue).
- **Input JSON Contract:** Complete sheet row in `Pending Human Approval` or `Escalated` state.
- **Output JSON Contract:**
```json
{
  "type": "object",
  "required": ["ticket_id", "agent_decision", "final_status", "reviewed_by", "reviewed_at", "escalation_reason"],
  "properties": {
    "ticket_id": { "type": "string" },
    "agent_decision": { "type": "string", "enum": ["Approved", "Rejected"] },
    "final_status": { "type": "string", "enum": ["Approved - Ready for Manual Send", "Escalated - Rejected by Agent", "Escalated - Policy/AI Failure"] },
    "reviewed_by": { "type": "string" },
    "reviewed_at": { "type": "string", "format": "date-time" },
    "escalation_reason": { "type": "string" }
  }
}
```
- **Validation Checks:** Only an explicit human click updates `Agent Decision`; system prevents automated outbound email dispatch.
- **Failure Handling:** If agent clicks **Reject**, ticket transitions immediately to `Escalated - Rejected by Agent` and prompts for rejection reason.
- **Example Output:** `{"ticket_id":"HH-20260315-A7K2","agent_decision":"Approved","final_status":"Approved - Ready for Manual Send","reviewed_by":"agent.ananya@helphive.local","reviewed_at":"2026-03-15T10:13:18Z","escalation_reason":""}`

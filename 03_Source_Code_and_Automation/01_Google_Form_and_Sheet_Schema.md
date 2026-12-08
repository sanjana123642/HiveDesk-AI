# HelpHive — Google Form & Google Sheets Schema

## 1. Google Form Setup (`HelpHive_Ticket_Intake_Form`)

Create a new Google Form and add these **exact 4 fields** (do **not** enable "Collect email addresses" automatically if testing with fictional data, so only minimal fictional data enters the sheet):

| Order | Form Question Title | Question Type | Required | Validation / Options | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | `Customer Name or Alias` | Short answer | Yes | Max length 80 chars | Fictional customer identifier (e.g., `Aarav Sharma`). |
| **2** | `Support Channel` | Multiple choice | Yes | Options: `Web Chat`, `Email`, `In-App Widget` | Captures intake channel metadata. |
| **3** | `Customer Chat Transcript` | Paragraph | Yes | Min length 10 chars | Full fictional support message/transcript. |
| **4** | `Test Reference ID (Optional)` | Short answer | No | Leave blank for live, or enter `TKT-001` for audit | Optional tag when testing the 30 synthetic tickets. |

Link the Form to a new Google Sheet named **`HelpHive_Triage_DB`** (Form → **Responses** → **Link to Sheets**). Rename the linked tab from `Form Responses 1` to **`Tickets`**.

---

## 2. Google Sheet Structure (`HelpHive_Triage_DB`)

Create **three tabs** inside `HelpHive_Triage_DB`:
1. **`Tickets`** — Primary ticket queue and automation table (linked to the Form).
2. **`Knowledge_Base`** — Two columns (`Section ID`, `Policy & Troubleshooting Text`) storing `KB-01` to `KB-10`.
3. **`Audit_Log`** — Append-only compliance log of every AI run, retry, approval, rejection, and escalation.

### Exact Columns in `Tickets` Tab (Columns A to R)

| Col | Exact Header Name | Populated By | Example Value |
| :--- | :--- | :--- | :--- |
| **A** | `Timestamp` | Google Form | `2026-03-15 10:12:04` |
| **B** | `Customer Name or Alias` | Google Form | `Aarav Sharma` |
| **C** | `Support Channel` | Google Form | `Web Chat` |
| **D** | `Original Fictional Transcript` | Google Form | `"Hi, our Visa card was charged twice..."` |
| **E** | `Test Reference ID (Optional)` | Google Form | `TKT-001` |
| **F** | `Ticket ID` | Apps Script (Step 1) | `HH-20260315-K9M2` |
| **G** | `Category` | Gemini API (Step 2) | `Billing` |
| **H** | `Urgency` | Gemini API (Step 2) | `High` |
| **I** | `Extracted Information` | Gemini API (Step 3) | `{"customer_email":"aarav@finpulse.in","invoice_or_order_id":"INV-8821"}` |
| **J** | `AI-Generated Draft` | Gemini API (Step 4) | `"Hi Aarav, Under HelpHive policy (KB-02)..."` |
| **K** | `KB Evidence Used` | Gemini API (Step 4/5) | `KB-02` |
| **L** | `Validation Result` | Apps Script + QA (Step 5) | `PASS (JSON Valid, Grounded)` |
| **M** | `Retry Count` | Apps Script (Step 3) | `0` (or `1` max) |
| **N** | `Agent Decision` | Human Agent Only (Step 6) | `Pending` → `Approved` or `Rejected` |
| **O** | `Final Status` | Apps Script / Agent | `Pending Human Approval` → `Approved - Ready for Manual Send` |
| **P** | `Processing Time (ms)` | Apps Script | `1840` |
| **Q** | `Error or Escalation Reason` | Apps Script / Agent | `""` or `"Failed JSON validation after 1 retry"` |
| **R** | `Reviewed By / Timestamp` | Human Agent Action | `sanjana@helphive.local @ 2026-03-15 10:13:20` |

### Exact Columns in `Knowledge_Base` Tab
| Col A: `KB_ID` | Col B: `Title` | Col C: `Policy_Text` |
| :--- | :--- | :--- |
| `KB-01` | Plans & Pricing | *(Paste KB-01 from Folder 04)* |
| `KB-02` | Billing & Refund Policy | *(Paste KB-02 from Folder 04)* |
| ... | ... | ... |

### Exact Columns in `Audit_Log` Tab
`Log Timestamp` | `Ticket ID` | `Event Type` | `Actor (System/Agent)` | `Category` | `Urgency` | `Validation Result` | `Retry Count` | `Processing Time (ms)` | `Notes`

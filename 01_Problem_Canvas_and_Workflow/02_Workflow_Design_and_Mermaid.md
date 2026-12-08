# HelpHive — Four-Stage Workflow Design & Mermaid Flowchart

## 1. Overview of the Four Stages

| Stage | Name | Actor | Responsibility |
| :--- | :--- | :--- | :--- |
| **Stage 1** | New Ticket Trigger | Customer / Apps Script | Captures ticket via Google Form, creates unique `HH-YYYYMMDD-XXXX` ID, cleans text, initializes row in Google Sheets with `Retry Count = 0`. |
| **Stage 2** | AI Classification, Extraction & Draft Reply | Gemini API | Runs prompt chain: Category & Urgency classification, Key Info extraction, KB-grounded reply drafting, and self-critique QA check. |
| **Stage 3** | Validation & Quality Checks | Apps Script Validator | Checks valid JSON syntax, allowed category/urgency enums, presence of KB citation IDs, `is_uncertain` flag, prompt-injection safety, and `requires_escalation` flag. Allows **max 1 retry**. |
| **Stage 4** | Human Approval, Action & Logging | HelpHive Support Agent | **Mandatory Human Checkpoint.** Agent reviews draft and KB evidence, chooses **Approve & Log** or **Reject & Escalate**, and records final audit status. **Never auto-sends.** |

---

## 2. Mermaid Flowchart

```mermaid
flowchart TD
    Start([Start: New Customer Chat Ticket Submitted via Google Form]) --> Clean[Stage 1: Clean Input Text & Generate Ticket ID HH-YYYYMMDD-XXXX]
    Clean --> LogInit[Write Raw & Cleaned Transcript to Google Sheet - Status: Pending AI]
    LogInit --> ReadKB[Load HelpHive Knowledge Base Policies KB-01 to KB-10]
    ReadKB --> AIChain[Stage 2: Run Gemini Prompt Chain - Classify, Extract, Draft Reply & QA]

    AIChain --> ValCheck{Stage 3: Is Output Valid JSON, Allowed Enums & Grounded in KB?}

    ValCheck -- No --> RetryCheck{Retry Count < 1?}
    RetryCheck -- Yes --> IncRetry[Increment Retry Count to 1 & Append Strict Schema Correction Hint]
    IncRetry --> AIChain
    RetryCheck -- No: Retry Exhausted --> EscAuto[Set Status: Escalated - Failed Validation After 1 Retry]
    EscAuto --> HumanEsc[[Human Checkpoint: Specialist Agent Handles Ticket Manually]]
    HumanEsc --> AuditLog[Stage 4: Log Agent Decision, Processing Time & Reason in Audit Sheet]
    AuditLog --> EndNode([End: Ticket Logged - No Auto-Send])

    ValCheck -- Yes --> RiskCheck{Requires Escalation, Uncertain, Critical, or Prompt Injection?}
    RiskCheck -- Yes --> EscPolicy[Set Status: Escalated - Policy / Risk / Uncertainty Triggered]
    EscPolicy --> HumanEsc

    RiskCheck -- No --> DraftReady[Set Status: Pending Human Approval - Save Draft & KB Evidence]
    DraftReady --> HumanReview[[Human Checkpoint: Agent Reviews Transcript, Category, Urgency & Draft]]
    HumanReview --> AgentDecision{Agent Approves Draft Reply?}

    AgentDecision -- Approved --> MarkApproved[Set Agent Decision: Approved & Status: Ready for Agent Send]
    MarkApproved --> AuditLog

    AgentDecision -- Rejected --> MarkRejected[Set Agent Decision: Rejected & Log Rejection Reason]
    MarkRejected --> HumanEsc
```

---

## 3. Explanation of Every Stage & Every Decision Diamond

1. **Start (`Start`) → Clean & Initialize (`Clean`, `LogInit`):**
   - Triggered automatically when a ticket row is submitted through Google Forms.
   - Generates a deterministic unique Ticket ID (`HH-YYYYMMDD-XXXX`), removes extra whitespace/control characters, and logs the initial ticket before any AI call so no ticket is ever lost.
2. **Load KB & Run AI Chain (`ReadKB`, `AIChain`):**
   - Loads HelpHive's verified Knowledge Base (`KB-01` through `KB-10`) and passes only the scrubbed transcript + Ticket ID + KB text to Gemini.
   - Produces Category, Urgency, Extracted Fields, Grounded Draft Reply, KB Citations, Uncertainty Flag, and QA Result.
3. **Decision Diamond 1 — Validation Gate (`ValCheck`):**
   - Checks five hard rules: (a) parseable JSON object, (b) `category` is one of the 7 exact allowed labels, (c) `urgency` is one of the 4 allowed levels, (d) `draft_reply` is non-empty and cites KB IDs when stating policies, and (e) all required keys exist.
   - **If Invalid:** Moves to **Decision Diamond 2 (`RetryCheck`)**.
4. **Decision Diamond 2 — Bounded Retry Gate (`RetryCheck`):**
   - If `retry_count < 1`, increments `retry_count` to `1` and retries **once** with an explicit JSON repair instruction.
   - If `retry_count >= 1` (the single retry already failed), **never loops again**—immediately escalates (`EscAuto`) to a human agent.
5. **Decision Diamond 3 — Policy / Safety Escalation Gate (`RiskCheck`):**
   - Even when JSON is valid, checks whether `requires_escalation === true`, `is_uncertain === true`, `urgency === "Critical"`, `prompt_injection_detected === true`, or `kb_grounded === false`.
   - If any of these are true, the ticket bypasses standard approval and routes straight to `HumanEsc` with an explicit escalation reason.
6. **Human Checkpoint (`HumanReview`) & Decision Diamond 4 (`AgentDecision`):**
   - Every normal draft waits in `Pending Human Approval`.
   - **Approved:** Agent verifies the draft is accurate and polite, marks it `Approved`, and sends the reply manually from the support desk.
   - **Rejected:** Agent marks `Rejected`, logs what was wrong (e.g., missed nuance or wrong urgency), and takes over manually.
7. **End (`AuditLog` → `EndNode`):**
   - Every path ends by recording `Agent Decision`, `Final Status`, `Processing Time`, and `Error/Escalation Reason` in the Google Sheet audit log.

# HelpHive — Four-Slide Academic Presentation Deck (Case Study No. 88)

---

## Slide 1: Problem Statement, Company Scenario, Problem Canvas & Objectives

### Visual Layout Suggestion
- **Top Header Bar:** `Case Study No. 88 | HelpHive: Ticket Triage & Draft Reply Automation`
- **Left Column (40%):** Company Snapshot card (`HelpHive · Hyderabad, India · B2B SaaS · 1,500 Tickets/Day`) + Core Business Question callout (`"How much agent time is saved per ticket?"`).
- **Right Column (60%):** Compact 2×3 Problem Canvas grid (`Persona`, `Input/Output`, `Pain Points`, `KPIs`, `Risks`, `Non-Negotiable Rule: Zero Auto-Send`).

### On-Slide Content
- **Scenario:** HelpHive (Hyderabad) handles **1,500 support chats/day** across 7 categories. Manual reading, tagging, entity copying, and policy lookup create high L1/L2 handling time and inconsistent urgency routing.
- **Input → Output:** Unstructured fictional chat transcript + Knowledge Base (`KB-01`–`KB-10`) → Ticket ID, Category, Urgency, Extracted JSON, KB-Grounded Draft, Validation Gate, Human Approval Log.
- **Primary Objectives:**
  1. Reduce agent handling time per ticket while maintaining **0% hallucinated policies**.
  2. Enforce **100% Human-in-the-Loop (HITL)** approval before any reply is sent.
  3. Escalate Critical, uncertain, out-of-KB, and prompt-injection tickets automatically.

### Speaker Notes (Slide 1)
> "Good morning. My project is Case Study 88: HelpHive Ticket Triage and Draft Reply Automation. HelpHive is a B2B SaaS support team in Hyderabad managing 1,500 customer tickets every day. Currently, agents manually read messy chat transcripts, pick categories and urgency levels, copy invoice or email IDs, and type replies from our Knowledge Base. Our goal is to measure exactly how much time AI saves per ticket when it handles first-pass triage and draft generation—while strictly keeping a human agent in the loop so no reply is ever sent automatically."

---

## Slide 2: Workflow Diagram, Prompt Chain & Prompt Engineering

### Visual Layout Suggestion
- **Top Half (55%):** Clean 4-stage horizontal workflow diagram (`1. Trigger & Clean` → `2. AI Chain` → `3. JSON/KB Validation + Max 1 Retry` → `4. Human Checkpoint: Approve or Reject`).
- **Bottom Half (45%):** Two side-by-side panels: Left = *6 Prompt Building Blocks* (`Role, Context, Task, Constraints, Positive/Negative Examples, JSON Format`); Right = *6 Modular Prompts (A–F) & Version Evolution (v1 → v3)*.

### On-Slide Content
- **4-Stage Workflow & Bounded Retry:**
  - `Stage 1`: Form intake creates `HH-YYYYMMDD-XXXX` & cleans text.
  - `Stage 2`: 6-Step Prompt Chain runs Category (`A`), Urgency (`B`), Extraction (`C`), KB-Grounded Draft (`D`), Hallucination Check (`E`), and Final QA (`F`).
  - `Stage 3`: Strict JSON & KB-ID validation; **1 retry maximum** on failure, then automatic escalation.
  - `Stage 4`: Mandatory Human Approval Queue (`Pending` → `Approved` / `Rejected`).
- **Prompt Engineering Highlights:** All 6 prompts (`A–F`) enforce strict enums, `<CUSTOMER_MESSAGE>` injection barriers, `is_uncertain` flags, and versioned improvements (`v1` → `v3`).

### Speaker Notes (Slide 2)
> "Rather than asking one loose prompt to do everything, we designed a four-stage workflow and a six-step prompt chain. Stage 1 cleans the text and creates a Ticket ID. Stage 2 runs modular prompts A through F built using all six prompt engineering blocks—including positive and negative examples. Stage 3 validates the JSON schema and checks that every cited KB rule actually exists. If validation fails, the script retries exactly once; if it fails again, it escalates to a human agent. Finally, Stage 4 requires explicit human approval before any reply leaves HelpHive."

---

## Slide 3: Working Automation, ChatGPT vs. Gemini Comparison & Experimental Evidence

### Visual Layout Suggestion
- **Left Column (50%):** Architecture stack diagram (`Google Form` → `Google Sheet: Tickets / KB / Audit_Log` → `Apps Script Code.gs + PropertiesService` → `Gemini API`).
- **Right Column (50%):** Crisp comparison table (ChatGPT vs. Google Gemini on Context Window, Free Tier, Privacy, and Workspace Integration) + Experimental Rigor box (`30-Ticket Dataset`, `10-Run Consistency`, `10 vs 10 Stopwatch`).

### On-Slide Content
- **Working Low-Code Stack:** Google Form (4 fields) + Google Sheet (18 columns `A–R`, 3 tabs) + Apps Script (`PropertiesService` key security, `onFormSubmit` trigger, custom Approve/Reject menu).
- **Verified Tool Comparison (2026 Specs):**
  - *Context Window:* OpenAI GPT-6 API (~1.05M) vs. Gemini Flash/Pro (1M).
  - *Student Cost:* OpenAI API requires pre-funded credits vs. **Google AI Studio Free Tier** (Flash models).
  - *Privacy:* Gemini Paid/Vertex AI & OpenAI API do not train on data; Gemini Free Tier may train—so real PII requires Paid/Vertex AI.
  - *Winner for HelpHive Prototype:* **Google Gemini** (native Workspace integration + JSON Schema mode).
- **Validation Suite Ready:** 30 fictional edge-case tickets (`TKT-001`–`TKT-030`, including prompt injections `TKT-028/029`) + 10-run reliability matrix (`[PENDING EXECUTION]` for live run).

### Speaker Notes (Slide 3)
> "Here is our working implementation built on Google Forms, Google Sheets, and Google Apps Script, with the API key stored securely in PropertiesService. Comparing ChatGPT and Google Gemini using verified specifications, both offer ~1 million token context windows, but Google AI Studio provides a free Flash tier for student prototyping and integrates cleanly with Apps Script and JSON schemas. To test reliability honestly, we prepared a 30-ticket synthetic dataset including billing, outages, missing details, and prompt-injection attacks, along with a 10-run consistency test."

---

## Slide 4: Results, Time Saved, Responsible AI, Recommendation & Conclusion

### Visual Layout Suggestion
- **Top Left:** 10-vs-10 Time Experiment Formula & Illustrative Scaling Box (`1,500 tickets/day` extrapolation + honest `[PENDING]` vs `[ILLUSTRATIVE]` badge).
- **Top Right:** Two Single-Factor Iterations (`Iteration 1: Tie-breakers & anti-tone bias` | `Iteration 2: KB-ID citations & Prompt E QA`).
- **Bottom Banner:** Responsible AI Safeguards (HITL, PII minimization, Injection defense) + Bold Verdict: **`CONDITIONAL GO (HITL Pilot) / NO-GO (Auto-Send)`**.

### On-Slide Content
- **Time-Saved Evaluation Framework:**
  - Measures Manual (`Read + Classify + Draft`) vs. AI-Assisted (`AI Runtime + Human Review`) across 10 tickets.
  - *Illustrative Example Only (awaiting live stopwatch data):* Saving 160s/ticket ($240\text{s} \rightarrow 80\text{s}$, $66.7\%$) equals **66.67 agent-hours saved/day** at 1,500 tickets/day.
- **Two Improvement Iterations:** (1) Fixed Bug-vs-Tech & angry-tone inflation; (2) Enforced KB citations & Prompt E hallucination auditing.
- **Responsible AI & Final Recommendation:**
  - **Human-in-the-Loop (HITL)** mandatory; prompt injections auto-escalate; zero hardcoded keys.
  - **Decision:** **CONDITIONAL GO** for an internal HITL pilot; **NO-GO** for unsupervised auto-send until Paid/Vertex AI (`asia-south1`) migration, 30-ticket audit ($\ge 98\%$ JSON, 0% hallucination), and PII masking are verified.

### Speaker Notes (Slide 4)
> "To answer our main business question—how much time is saved per ticket—our 10-vs-10 stopwatch experiment records manual reading, classifying, and drafting against AI runtime plus human review, scaling the measured delta to 1,500 tickets per day. Through two single-variable prompt iterations, we tightened urgency rules and added claim-level grounding checks. Finally, our Responsible AI review recommends a Conditional GO for an internal Human-in-the-Loop pilot—never unsupervised auto-sending—and requires upgrading from the Free Tier to Vertex AI before any real customer data enters production. Thank you, I am ready for viva questions."

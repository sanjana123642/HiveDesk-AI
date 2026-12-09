# HiveDesk — Customer Support Ticket Triage & Draft Reply Automation

**Case Study No. 88:** HelpHive (Customer Support & SaaS · Hyderabad, India · 1,500 Tickets/Day)  
**Program:** B.Tech CSE (2025–2029), Semester II — AI & Prompt Engineering  

> **Core Safety Principle (Human-in-the-Loop):** HiveDesk never sends customer replies automatically. Every AI-generated draft passes strict JSON/Knowledge-Base validation and waits for explicit human agent approval (`Approve`, `Reject`, or `Escalate`).

---

## Key Features

### 1. Live Ticket Triage & Human Approval Workbench
- **Real-Time Queue Metrics:** Displays live summary cards for Total Tickets, Pending Tickets, High Priority (`Critical` / `High`), and Awaiting Human Approval.
- **Ticket Intake & Synthetic Loader:** Supports custom chat transcripts or one-click loading of all **30 synthetic test tickets** (`TKT-001` to `TKT-030`) across Web Chat, Email, and In-App Widget channels.
- **6-Step AI Processing Timeline:** Tracks each ticket through Input Cleaning & ID Generation, Category & Urgency Classification, Entity Extraction, KB-Grounded Drafting, QA & Injection Gate, and the Human Approval Gate.
- **AI Analysis & Validation Gate:** Outputs 7-class Category, color-coded Urgency (`Critical`, `High`, `Medium`, `Low`), extracted JSON entities, `KB-01`–`KB-10` policy citations, JSON Schema check (`PASS/FAIL`), QA Audit status, and bounded Retry Count (`0/1`).
- **Interactive Reply Panel:** Includes a prominent *Not Sent – Requires Human Approval* banner, an editable draft response box, and functional **Copy**, **Regenerate**, **Approve**, **Reject**, and **Escalate to Specialist** actions with confirmation dialogs.
- **Immutable Audit Log:** Records every AI execution, retry, approval, rejection reason, escalation, and reviewer timestamp.

### 2. Safety, Grounding & Validation Guardrails
- **Knowledge Base Grounding (`KB-01` to `KB-10`):** Prevents policy hallucinations by requiring citations to verified HelpHive rules and escalating out-of-KB requests (e.g., custom HIPAA/legal clauses).
- **Prompt Injection Defense:** Isolates untrusted customer messages inside `<CUSTOMER_MESSAGE>` delimiters and auto-escalates override attempts (`TKT-028`, `TKT-029`).
- **Bounded 1-Retry Loop:** Automatically attempts at most one schema-repair retry on malformed output before escalating to a human specialist.
- **Secure Key Handling:** All Gemini API keys remain strictly server-side (`process.env.GEMINI_API_KEY` / Apps Script `PropertiesService`) and are never exposed in client UI code.

### 3. Built-In Evaluation & Experiment Labs
- **30-Ticket Scored Audit (`30-Ticket & 10-Run Lab`):** Batch-executes the 30-ticket edge-case suite with filterable status views (`All`, `Passed`, `Needs Review`, `Pending`), inline transcript/draft inspection, error notes, and **CSV / Markdown** export.
- **10-Run Reliability Benchmark:** Runs `TKT-001` ten consecutive times to verify JSON validity, classification stability, KB citation consistency, and response latency.
- **10-vs-10 Stopwatch Lab:** Times Manual handling (Read + Classify + Draft) versus AI-Assisted handling (AI Processing + Human Review), renders a live comparison bar chart, and projects daily agent-hours saved at 1,500 tickets/day.
- **ChatGPT vs. Gemini Comparison (`12 Tickets`):** Runs Gemini live alongside copy-ready ChatGPT prompts and an automated JSON grader for side-by-side accuracy and latency comparison.
- **Two Single-Variable Prompt Iterations:** Measures **Before vs. After** impact for Iteration 1 (Bug-vs-Technical tie-breaker + anti-tone-bias urgency rubric) and Iteration 2 (mandatory KB citations + Prompt E QA audit).

### 4. Architecture, Google Workspace Automation & Academic Deliverables
- **Canvas & Workflow Blueprint:** Includes the complete Problem Canvas, 4-stage workflow breakdown, 6-step prompt chain contracts, and an interactive/Mermaid flowchart.
- **11-Folder Deliverables Explorer:** Browse, copy, or download all case study documentation, prompt library (`v1`–`v3`), Google Sheets schema, Google Apps Script (`Code.gs`), synthetic dataset, responsible AI review, viva scripts, and **Full Source Code (.zip)**.
- **Academic Report & 4-Slide Presentation:** Built-in print/PDF-ready 2–3 page academic report, time-savings chart, and interactive 4-slide viva presentation deck with speaker notes.
- **Workspace Utilities:** Global search across tickets, files, and views; live activity notifications; backend health status (`/api/health`); and customizable reviewer preferences.

---

## Technology Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS, Lucide Icons, JSZip
- **Backend:** Node.js, Express, `@google/genai` SDK (`gemini-4-hydrogen` with `gemini-3.1-flash-lite` fallback)
- **Low-Code Automation Deliverables:** Google Forms, Google Sheets, Google Apps Script (`Code.gs`)

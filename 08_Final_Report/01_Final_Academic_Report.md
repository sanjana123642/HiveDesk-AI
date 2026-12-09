# HelpHive — Ticket Triage and Draft Reply Automation (Case Study No. 88)
**Academic Project Report | B.Tech CSE (2025–2029), Semester 3
Name - Sanjana Bashya
Roll Number - 150096725113
Cohort- Larry Page

---

## 1. Introduction and Problem Statement
HelpHive is a B2B SaaS customer support operations team in Hyderabad, India, processing approximately **1,500 incoming support tickets per day** across billing, technical integrations, login/2FA access, bug reports, feature requests, cancellations, and general inquiries. Under a purely manual workflow, L1/L2 agents spend significant time reading unstructured chat transcripts, assigning categories and urgency tiers, extracting invoice or email identifiers, searching internal policy documents, and drafting replies from scratch.

**Core Business Question:** *How much agent time is saved per ticket—and across 1,500 daily tickets—when an LLM automates ticket triage and knowledge-base-grounded reply drafting under strict human-in-the-loop (HITL) approval?*

To protect customer trust and prevent policy hallucinations, this system operates under one non-negotiable invariant: **no reply is ever sent automatically; a human agent must review and approve every draft before dispatch.**

---

## 2. Problem Canvas and Workflow Architecture
The Problem Canvas defines HelpHive's personas (L1/L2 agents and team leads), unstructured chat inputs, structured JSON + draft outputs, pain points (repetitive drafting, inconsistent urgency tagging, policy errors), KPIs (time saved/ticket, JSON validity $\ge 98\%$, 0% policy hallucination, 100% human approval), and risks (prompt injection, free-tier privacy).

The system implements a deterministic **four-stage workflow**:
1. **Stage 1 (Trigger & Clean):** Google Form intake generates a unique ID (`HH-YYYYMMDD-XXXX`), sanitizes whitespace/control characters, and logs the raw ticket.
2. **Stage 2 (AI Prompt Chain):** Gemini classifies category and urgency, extracts entities, drafts a reply grounded strictly in HelpHive's Knowledge Base (`KB-01`–`KB-10`), and runs an independent QA grounding audit.
3. **Stage 3 (Validation & Bounded Retry):** Apps Script verifies valid JSON, allowed enum values, and real KB citation IDs. Invalid outputs receive **at most 1 retry**; a second failure triggers automatic escalation to a human specialist.
4. **Stage 4 (Human Approval & Logging):** Safe drafts enter `Pending Human Approval`. Agents click **Approve** or **Reject & Escalate**, writing an immutable entry to `Audit_Log`.

---

## 3. Prompt Engineering and Prompt Chaining
All six modular prompts (**A:** Category, **B:** Urgency, **C:** Entity Extraction, **D:** KB-Grounded Reply, **E:** Hallucination Check, **F:** Final QA Gate) were engineered using all six building blocks: **Role, Context, Task, Constraints, Positive/Negative Examples, and Strict JSON Output Format**. Prompts evolved across versioned iterations (`v1` → `v2` → `v3`) to eliminate free-text label drift, tone-biased urgency inflation, and ungrounded policy promises.

A 6-step prompt chain links deterministic JavaScript (`Step 1` cleaning and `Step 6` human logging) around JSON-contracted LLM steps (`Steps 2–5`), isolating untrusted user text inside `<CUSTOMER_MESSAGE>` delimiters to neutralize prompt injections.

---

## 4. Tool Comparison: ChatGPT vs. Google Gemini
Verified 2026 official specifications show comparable context windows (~1.05M tokens on OpenAI flagship GPT-6 API vs. 1M tokens on Gemini Flash/Pro). However, **OpenAI's developer API offers no permanent free tier** (requiring pre-funded billing credits), whereas **Google AI Studio provides a free prototyping tier** on Flash models and integrates natively with Google Forms, Google Sheets, and Google Apps Script (`UrlFetchApp`). Critically, official documentation notes that **Gemini Free Tier** data may be used for product improvement/human review, whereas **Gemini Paid Tier / Vertex AI** and **OpenAI API** exclude API traffic from model training by default. Side-by-side experimental accuracy/latency benchmarks on the 12 test tickets are configured for execution and marked `[PENDING EXECUTION]` until measured locally.

---

## 5. Implementation
A complete low-code automation stack was built alongside an interactive full-stack verification workbench:
- **Intake & Database:** `HelpHive_Ticket_Intake_Form` (4 fields) linked to `HelpHive_Triage_DB` Google Sheet (`Tickets`, `Knowledge_Base`, and `Audit_Log` tabs, 18 columns `A`–`R`).
- **Automation (`Code.gs`):** Uses `PropertiesService.getScriptProperties()` for `GEMINI_API_KEY` (zero hardcoded secrets), loads `KB-01`–`KB-10`, enforces `MAX_RETRIES = 1`, flags uncertainty/injection/Critical tickets for escalation, and exposes custom Google Sheets menu buttons for **Approve** and **Reject**.

---

## 6. Testing and Measured Results
A 30-ticket synthetic dataset (`TKT-001`–`TKT-030`) was constructed covering all 7 categories plus Critical outages, missing info, duplicate tickets, prompt injections (`TKT-028`, `TKT-029`), and out-of-KB legal queries (`TKT-030`). An audit rubric (`Correct`, `Partly correct`, `Wrong`, `Unverifiable`) and a 10-run fixed-ticket reliability template (`TKT-001`) are prepared. Actual benchmark execution columns remain honestly marked `[PENDING EXECUTION]` until the student executes the test suite via the Workbench or Google Apps Script.

---

## 7. Manual vs. AI-Assisted Time Comparison
A stopwatch protocol compares 10 diverse tickets processed manually (Reading + Classification + Drafting) against AI-assisted processing (Automated AI Runtime + Human Review/Approval). Using clearly labeled **illustrative assumptions** solely to demonstrate the scaling equation, saving 160 seconds per ticket ($240\text{s} \rightarrow 80\text{s}$, $66.7\%$) would yield **66.67 agent-hours/day** across 1,500 daily tickets. Actual stopwatch measurements must be recorded in `05_Validation_and_Benchmark_Results/03_Manual_vs_Automated_Time_Experiment.md` before final submission.

---

## 8. Responsible AI Review
Key safeguards address urgency tone bias (operational impact rubric), data minimization (fictional test data + card masking), copyright (HelpHive-authored KB), hallucination defense (claim-level Prompt E audit), prompt injection isolation, and `PropertiesService` / server-side key security. We adopt **Human-in-the-Loop (HITL)** oversight and recommend a **Conditional GO for an internal HITL Pilot** (and **NO-GO for unsupervised auto-sending**), contingent upon upgrading to a Paid/Vertex AI tier (`asia-south1`) before any real customer PII is processed.

---

## 9. Improvement Iterations
Two single-variable iterations were designed: **Iteration 1** introduced explicit `Bug report` vs. `Technical issue` tie-breakers and anti-tone-bias rules to Prompts A/B; **Iteration 2** enforced verified `kb_citations` and independent Prompt E fact-checking. Before-and-after measurement tables await live execution.

---

## 10. Conclusion and Limitations
The HelpHive prototype demonstrates a disciplined, low-code architecture combining structured JSON prompt chaining, bounded retries, KB grounding, and mandatory human approval. Current limitations include single-label category assignment on mixed-intent tickets (`TKT-024`), reliance on a static 10-section KB, and pending live stopwatch and ChatGPT cross-model measurements.

---

## 11. AI-Use Disclosure & References
*Disclosure:* Generative AI tools were used to assist in drafting prompt templates, Apps Script scaffolding, synthetic fictional test cases, and documentation formatting; all architectural choices, safety controls, and experimental verification procedures were reviewed and owned by the student author.  
*References:*  
1. Google AI for Developers — *Gemini API Documentation, Pricing & Terms*: `https://ai.google.dev/gemini-api/docs`  
2. OpenAI Platform — *API Pricing, Context Windows & Data Privacy*: `https://platform.openai.com/docs`  
3. Google Developers — *Google Apps Script Reference (`UrlFetchApp`, `PropertiesService`)*: `https://developers.google.com/apps-script`

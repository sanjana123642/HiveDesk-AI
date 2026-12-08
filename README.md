# HelpHive-Customer-Support-and-SaaS-Ticket-Triage-and-Draft-Reply-Automation


**Project:** HelpHive – Customer Support and SaaS: Ticket Triage and Draft Reply Automation  
**Student Track:** B.Tech CSE (2025–2029), Semester II — AI & Prompt Engineering

---

## 1. Complete Folder Map (Where Every File Belongs)

| Folder | File(s) Inside | Purpose |
| :--- | :--- | :--- |
| `01_Problem_Canvas_and_Workflow` | `01_Problem_Canvas.md`, `02_Workflow_Design_and_Mermaid.md` | Complete problem canvas, manual vs. AI comparison, 1,500/day scaling math, 4-stage Mermaid flowchart. |
| `02_Prompt_Library` | `01_Prompt_Engineering_Library.md`, `02_Prompt_Chaining_Contracts.md` | Versioned prompts `A–F` (`v1→v3`) using all 6 blocks + 6-step JSON input/output chaining contracts. |
| `03_Source_Code_and_Automation` | `01_Google_Form_and_Sheet_Schema.md`, `02_Apps_Script_Code.gs`, `03_API_and_Trigger_Setup_Guide.md` | Exact Google Form fields, 18-col Sheet schema, copy-paste Apps Script (`Code.gs`), trigger & key setup. |
| `04_Synthetic_Test_Dataset` | `01_HelpHive_Knowledge_Base.md`, `02_Synthetic_30_Tickets.json`, `03_Synthetic_30_Tickets.md` | Official fictional KB (`KB-01`–`KB-10`) + 30 fictional transcripts covering all categories & edge cases. |
| `05_Validation_and_Benchmark_Results` | `01_Evaluation_Metrics_and_Audit_Template.md`, `02_10_Run_Reliability_Experiment.md`, `03_Manual_vs_Automated_Time_Experiment.md`, `04_Two_Improvement_Iterations.md`, `05_Error_Log_Template.md` | Formulas, 30-ticket audit table, 10-run consistency test, mandatory 10v10 stopwatch lab, 2 iterations, error log. |
| `06_ChatGPT_vs_Gemini_Comparison` | `01_Tool_Comparison_ChatGPT_vs_Gemini.md` | Verified 2026 specs vs. pending experimental benchmark + executable comparison procedure. |
| `07_Responsible_AI_Review` | `01_Responsible_AI_Review.md` | 9-part Responsible AI audit, HITL justification, and Conditional GO / NO-GO deployment verdict. |
| `08_Final_Report` | `01_Final_Academic_Report.md` | Ready-to-submit 2–3 page academic report (also printable to PDF directly from the web app). |
| `09_Four_Slide_Presentation` | `01_Four_Slide_Deck.md` | Exactly 4 slides with visual layout specs and beginner speaker notes. |
| `10_Demo_and_Viva` | `01_Live_Demo_Script.md`, `02_Viva_Questions_and_Answers.md` | Live demo script (normal, retry, approve, reject, injection) + 28 viva Q&As. |
| `11_README_and_Setup_Guide` | `01_README_and_Beginner_Setup_Guide.md` | This master index and beginner execution checklist. |

---

## 2. How to Use This Project (Two Complementary Ways)

### Option A: Interactive Web Workbench (Right Here in AI Studio)
1. **Live Triage Workbench:** Submit any fictional ticket (or click **Load Sample Ticket** from the 30-ticket dataset), watch the real server-side Gemini prompt chain run Step 1 → Step 5 with validation and max-1 retry, and then test **Approve & Log** or **Reject & Escalate** in the Human Queue.
2. **30-Ticket & 10-Run Evaluation Lab:** Run live Gemini audits against `TKT-001`–`TKT-030` or execute the 10-run reliability experiment on `TKT-001` and export the measured results!
3. **10 vs. 10 Stopwatch Lab:** Use the built-in Manual Stopwatch (Reading → Classifying → Drafting) and AI-Assisted Stopwatch (AI Time + Review Time) across the 10 benchmark tickets to generate your real time-saved table and bar chart.
4. **Deliverables & ZIP Export:** Browse every folder `01`–`11`, print the 2–3 page Academic Report to PDF, step through the 4-Slide Presentation, or click **Download All 11 Folders (.zip)** for submission!

### Option B: Google Forms + Google Sheets + Apps Script (Low-Code Stack)
1. Follow `03_Source_Code_and_Automation/03_API_and_Trigger_Setup_Guide.md` step-by-step.
2. Paste `02_Apps_Script_Code.gs` into your Sheet's Apps Script editor and store your Gemini key via **HelpHive AI Triage → 1. Set Gemini API Key**.
3. Submit tickets from your Google Form and approve/reject drafts directly inside Google Sheets.

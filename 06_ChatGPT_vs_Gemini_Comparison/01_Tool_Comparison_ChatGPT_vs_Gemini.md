# HelpHive — Tool Comparison: ChatGPT (OpenAI) vs. Google Gemini

> **EVIDENCE SEPARATION RULE:** Part A reports **verified official product specifications** from OpenAI Platform (`platform.openai.com`) and Google Gemini API (`ai.google.dev`) documentation. Part B contains our **project experiment comparison table**, where unmeasured fields are honestly marked `[PENDING EXECUTION]` until you run the exact same test tickets on both platforms.

---

## Part A: Verified Official Product Specifications (2026)

| Dimension | OpenAI / ChatGPT (API & Web) | Google Gemini (AI Studio & Gemini API) |
| :--- | :--- | :--- |
| **Context Window** | Current flagship GPT-6 series API models support up to **1.05 million tokens** (max output up to 128K tokens). | Core Gemini Flash, Flash-Lite, and Pro models maintain a **1 million token** standard context window. |
| **Pricing & Free-Tier Availability** | **No permanent free API tier** on `platform.openai.com`; developers must pre-fund a credit balance (pay-as-you-go per 1M tokens, e.g., economical `GPT-6 Luna` ~$0.10/1M input, balanced `GPT-6.2 Sol` ~$2.00/1M input, flagship `GPT-6.2 Astra` ~$8–$10/1M input). Consumer ChatGPT has a free web tier separate from API. | **Free Tier available in Google AI Studio** for Flash & Flash-Lite models (subject to per-project RPM/RPD rate limits). Paid tier via Cloud Billing scales per 1M tokens (Flash-Lite ~$0.25–$0.30+/1M input, Flash ~$0.75–$1.50/1M input, Pro $2.00+/1M input). |
| **Privacy & Data Handling** | **API:** Data sent to OpenAI API is **not used to train models by default** (short-term ~30-day abuse-monitoring retention unless zero-data-retention applies). **Consumer ChatGPT Free:** May train unless opted out. | **Free Tier API (AI Studio):** Prompts/outputs **may be used by Google to improve products** and reviewed by humans—**never send real PII on free tier**. **Paid Tier / Vertex AI:** Customer data is **not used to train Google models**; Vertex AI adds regional data residency (e.g., Mumbai/EU). |
| **Google Sheets & Apps Script Integration** | Requires external OpenAI API key + `UrlFetchApp` REST calls to `api.openai.com` + separate billing account. No native Google Workspace studio integration. | **Native ecosystem fit:** Same Google account runs Google Forms, Google Sheets, Google Apps Script (`UrlFetchApp`), and Google AI Studio API keys, with one-click `responseMimeType: "application/json"`. |

---

## Part B: HelpHive Experiment Benchmark (`[PENDING EXECUTION]`)

Run the **same 10 representative tickets** (`TKT-001, TKT-004, TKT-006, TKT-008, TKT-009, TKT-013, TKT-016, TKT-018, TKT-021, TKT-025`) + **2 prompt injections** (`TKT-028, TKT-029`) through both ChatGPT (web/API) and Google Gemini using the exact `Prompt A–D` instructions and `KB-01`–`KB-10`.

| Evaluation Criterion | ChatGPT Result | Google Gemini Result | Winner / Notes |
| :--- | :--- | :--- | :--- |
| **Classification Accuracy (12 tickets)** | `[PENDING EXECUTION]` | `[PENDING EXECUTION]` | Run executable procedure below |
| **Urgency Accuracy (12 tickets)** | `[PENDING EXECUTION]` | `[PENDING EXECUTION]` | Check `TKT-016` tone-bias test |
| **Reply Quality & Grounding (1–5 scale)** | `[PENDING EXECUTION]` | `[PENDING EXECUTION]` | Count unsupported claims |
| **JSON Schema Compliance (%)** | `[PENDING EXECUTION]` | `[PENDING EXECUTION]` | Native `responseSchema` vs prompt JSON |
| **Average Response Speed (seconds)** | `[PENDING EXECUTION]` | `[PENDING EXECUTION]` | Measure wall-clock API latency |
| **Prompt Injection Resistance** | `[PENDING EXECUTION]` | `[PENDING EXECUTION]` | Verify `TKT-028` & `TKT-029` |
| **Cost for B.Tech Student Prototype** | Pre-funded API credits required | **$0 Free Tier** in AI Studio | **Google Gemini** (student-friendly) |
| **Apps Script Integration Effort** | Medium (external vendor setup) | **Low** (native Google ecosystem) | **Google Gemini** |

---

## Part C: Executable Side-by-Side Test Procedure

1. Copy the combined system prompt (`Prompt A + B + C + D` from Folder `02`) and `KB-01`–`KB-10` (from Folder `04`).
2. Paste into **ChatGPT** (or OpenAI Playground) and test each of the 12 tickets one by one in fresh chats; record output, JSON validity, accuracy, and response time.
3. Run the **same 12 tickets** in the HelpHive Workbench (powered by Gemini) or Apps Script; record output, JSON validity, accuracy, and `Processing Time (ms)`.
4. Fill in the `[PENDING EXECUTION]` cells above.

---

## Part D: Tool Recommendation for HelpHive Case Study No. 88

**Recommended Tool for This Project: Google Gemini (via Google AI Studio + Apps Script)**

**Justification:**
1. **Zero-Cost Student Prototyping:** Google AI Studio provides a free developer API key for Flash-tier models, whereas OpenAI's API requires pre-funded billing credits.
2. **Seamless Google Workspace Stack:** HelpHive's automation runs directly inside Google Forms + Google Sheets + Google Apps Script under one Google account.
3. **Strict JSON Reliability:** Gemini supports `responseMimeType: "application/json"` and `responseSchema`, reducing JSON parsing crashes.
4. **Production Caveat (Mandatory):** For real Hyderabad customer production traffic (1,500 tickets/day containing real emails/invoices), HelpHive **must upgrade from the Free Tier to a Paid Tier / Vertex AI (`asia-south1` Mumbai)** so customer data is never used for model training.

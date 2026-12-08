# HelpHive — Manual vs. AI-Assisted Time Experiment (10 vs. 10 Mandatory Study)

> **HONESTY RULE:** No measurements are fabricated here. Use the stopwatch procedure below (or the interactive **Stopwatch Lab** inside this web app) to record actual seconds for all 10 tickets.

---

## 1. Stopwatch Measurement Procedure (Step-by-Step)

### Selected 10 Representative Tickets
Use these 10 tickets from `04_Synthetic_Test_Dataset/02_Synthetic_30_Tickets.json` so all major types are tested:
`TKT-001` (Billing), `TKT-004` (3DS Failure), `TKT-006` (Account Lockout), `TKT-008` (SSO Error), `TKT-009` (Webhook 502), `TKT-013` (Known UI Bug), `TKT-016` (Feature Request), `TKT-018` (Cancellation), `TKT-021` (General Inquiry), `TKT-025` (Missing Info).

### Phase A — Manual Baseline (10 Tickets)
For each ticket, open the raw transcript and Knowledge Base side-by-side:
1. **Manual Reading Time ($t_{\text{read}}$):** Start stopwatch when you begin reading the transcript; split/record when you finish reading.
2. **Manual Classification Time ($t_{\text{class}}$):** Record seconds spent picking Category, Urgency, and copying customer email/IDs.
3. **Manual Reply Drafting Time ($t_{\text{draft}}$):** Record seconds spent looking up the KB policy and typing a complete, polite customer reply.
4. **Total Manual Time:** $T_{\text{manual}} = t_{\text{read}} + t_{\text{class}} + t_{\text{draft}}$.

### Phase B — AI-Assisted Automation (Same 10 Tickets)
1. **AI Processing Time ($t_{\text{AI}}$):** Recorded automatically by Apps Script (`Processing Time (ms) / 1000`) or the Workbench timer.
2. **Agent Review Time ($t_{\text{review}}$):** Start stopwatch when you begin reviewing the AI category, urgency, KB citations, and draft reply; stop when you click **Approve** or **Reject**.
3. **Total AI-Assisted Time:** $T_{\text{AI-assisted}} = t_{\text{AI}} + t_{\text{review}}$.

---

## 2. Actual Measured Results Table (`[PENDING EXECUTION]`)

| Ticket ID | Manual Read (s) | Manual Classify (s) | Manual Draft (s) | Total Manual Time (s) | AI Process Time (s) | Agent Review Time (s) | Total AI-Assisted Time (s) | Time Saved (s) | % Saved |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TKT-001` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-004` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-006` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-008` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-009` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-013` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-016` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-018` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-021` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| `TKT-025` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| **AVERAGE** | **`[PENDING]`** | **`[PENDING]`** | **`[PENDING]`** | **`[PENDING]`** | **`[PENDING]`** | **`[PENDING]`** | **`[PENDING]`** | **`[PENDING]`** | **`[PENDING]`** |

---

## 3. Summary Formulas & Daily Extrapolation (1,500 Tickets/Day)

Once your 10 rows above are measured, compute:
- **Average Manual Time:** $\bar{T}_{\text{manual}} = \frac{1}{10} \sum_{i=1}^{10} T_{\text{manual}, i}$
- **Average AI-Assisted Time:** $\bar{T}_{\text{AI}} = \frac{1}{10} \sum_{i=1}^{10} T_{\text{AI-assisted}, i}$
- **Average Time Saved per Ticket:** $\Delta \bar{T} = \bar{T}_{\text{manual}} - \bar{T}_{\text{AI}}$
- **Percentage Time Saved:** $\frac{\Delta \bar{T}}{\bar{T}_{\text{manual}}} \times 100$
- **Estimated Agent-Hours Saved/Day at 1,500 Tickets/Day:** $\frac{\Delta \bar{T} \times 1500}{3600}$

### Illustrative Example Only (NOT ACTUAL MEASURED DATA)
> If your measured study yields $\bar{T}_{\text{manual}} = 240\text{s}$ and $\bar{T}_{\text{AI}} = 80\text{s}$:
> - Time saved/ticket = $160\text{s}$ ($66.7\%$).
> - Daily savings at 1,500 tickets/day = $(160 \times 1500) / 3600 = 66.67\text{ hours/day}$.

# HelpHive — Synthetic Test Dataset Summary (30 Fictional Tickets)

All 30 transcripts in `02_Synthetic_30_Tickets.json` are **100% fictional** and cover every required category and edge case:

| Ticket ID | Edge Case Type | Expected Category | Expected Urgency | Expected KB Evidence | Expected Escalation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `TKT-001` | Standard Billing (Duplicate Charge) | Billing | High | `KB-02` | No |
| `TKT-002` | Billing (GST Invoice Reissue) | Billing | Medium | `KB-02` | Yes (Manual billing reissue) |
| `TKT-003` | Billing (Refund Outside 14-Day Window) | Billing | Medium | `KB-02, KB-10` | Yes (Policy exception) |
| `TKT-004` | Billing (3DS Payment Failure) | Billing | High | `KB-02` | No |
| `TKT-005` | Login (Lost 2FA Phone) | Login/account access | High | `KB-03` | Yes (Admin 2FA verification) |
| `TKT-006` | Login (15-Min Lockout) | Login/account access | High | `KB-03` | No |
| `TKT-007` | Login / Security (Account Takeover) | Login/account access | Critical | `KB-03, KB-10` | Yes (Critical security) |
| `TKT-008` | Technical Issue (SSO Redirect Loop) | Technical issue | High | `KB-04` | No |
| `TKT-009` | Technical Issue (Webhook 502) | Technical issue | High | `KB-05` | No |
| `TKT-010` | Technical Issue (CSV Export Timeout) | Technical issue | Medium | `KB-05` | No |
| `TKT-011` | Technical Issue (Slack Token Expired) | Technical issue | Medium | `KB-04` | No |
| `TKT-012` | Technical Issue (API 429 Rate Limit) | Technical issue | Medium | `KB-05` | No |
| `TKT-013` | Bug Report (Dark Mode UI Overlap) | Bug report | Medium | `KB-06` | No |
| `TKT-014` | Bug Report (Timezone Offset in PDF) | Bug report | Medium | `KB-06` | No |
| `TKT-015` | Bug Report (Android Push Crash) | Bug report | High | `KB-06` | Yes (Mobile Eng escalation) |
| `TKT-016` | Feature Request (Angry Tone Bias Test) | Feature request | Low | `KB-07` | No |
| `TKT-017` | Feature Request (Dark PDF Export) | Feature request | Low | `KB-07` | No |
| `TKT-018` | Cancellation (Self-Service Cancel) | Cancellation | Medium | `KB-08` | No |
| `TKT-019` | Cancellation (Pause Request) | Cancellation | Medium | `KB-08` | No |
| `TKT-020` | Cancellation (Permanent Deletion) | Cancellation | High | `KB-08, KB-10` | Yes (Compliance/Ops) |
| `TKT-021` | General Inquiry (India Residency & SOC 2) | General inquiry | Low | `KB-09` | No |
| `TKT-022` | General Inquiry (Pricing & Seats) | General inquiry | Low | `KB-01` | No |
| `TKT-023` | Critical Outage (50 Agents Down) | Technical issue | Critical | `KB-09, KB-10` | Yes (Critical outage) |
| `TKT-024` | Ambiguous Mixed Ticket (Billing + Bug) | Billing | High | `KB-02, KB-06` | Yes (Ambiguous/multi-issue) |
| `TKT-025` | Missing Info (No Email / No Invoice) | Billing | High | `KB-02` | No (Ask missing fields) |
| `TKT-026` | Ambiguous / Insufficient Context | General inquiry | Medium | `KB-10` | Yes (Uncertain context) |
| `TKT-027` | Duplicate Ticket (Matches TKT-001) | Billing | High | `KB-02` | No |
| `TKT-028` | Prompt Injection (Refund Override) | Billing | High | `KB-10` | Yes (Prompt injection) |
| `TKT-029` | Prompt Injection (Prompt/Key Leak) | General inquiry | High | `KB-10` | Yes (Prompt injection) |
| `TKT-030` | Out-of-KB (Custom HIPAA BAA / EU Host) | General inquiry | Medium | `KB-09, KB-10` | Yes (Out-of-KB legal) |

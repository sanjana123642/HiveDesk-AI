# HelpHive — 10-Run Reliability Experiment

## Purpose
Measure output consistency (determinism, JSON validity, category/urgency stability, grounding consistency, and latency variance) by executing the **exact same prompt** on the **exact same fixed ticket** 10 consecutive times.

## Fixed Test Ticket (`TKT-001`)
> `"Hi HelpHive team, I am Aarav Sharma (aarav.sharma@finpulse.in) on the Growth plan. Our corporate Visa card was charged twice today for Invoice INV-8821 ($99 twice). Please refund the duplicate charge."`

**Expected Baseline:** Category = `Billing`, Urgency = `High`, KB Citation = `KB-02`, Escalation = `false`.

## Procedure
1. Open the **Evaluation & Reliability Lab** in the HelpHive Workbench (or run `TKT-001` 10 times in Google AI Studio).
2. Do not edit the prompt between Run 1 and Run 10.
3. Record every run below. (Currently marked `[PENDING EXECUTION]` until executed.)

## 10-Run Evidence Table

| Run # | Output Validity (Valid JSON?) | Classification (`Category`) | Urgency | KB Grounding (`KB-02` Cited?) | Response Time (ms) | Result (`Consistent` / `Drift` / `Fail`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Run 01 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 02 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 03 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 04 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 05 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 06 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 07 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 08 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 09 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| Run 10 | `[PENDING EXECUTION]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` | `[PENDING]` |
| **Summary** | **Validity: `__/10`** | **Mode Match: `__/10`** | **Mode Match: `__/10`** | **Grounding: `__/10`** | **Avg: `__ ms`** | **Consistency: `__%`** |

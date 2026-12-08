import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const MERMAID_CODE = `flowchart TD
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
    MarkRejected --> HumanEsc`;

export const WorkflowAndCanvas: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyMermaid = () => {
    navigator.clipboard.writeText(MERMAID_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Problem Canvas & Four-Stage Workflow Architecture
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
          HelpHive · Hyderabad, India · 1,500 support tickets/day · Strict Human-in-the-Loop automation blueprint.
        </p>
      </div>

      {/* Problem Canvas Table */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900">01. Complete Problem Canvas</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <th className="py-3 pr-6 font-semibold text-slate-800 w-48 align-top">User / Persona</th>
                <td className="py-3 text-slate-700">
                  L1 & L2 Customer Support Agents (Hyderabad hub, 60–90 tickets/shift) and Support Team Leads monitoring SLAs and QA logs.
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-6 font-semibold text-slate-800 align-top">Input</th>
                <td className="py-3 text-slate-700">
                  Unstructured fictional customer chat transcripts (billing, technical, login, bug, feature, cancellation, general) + HelpHive KB (<span className="font-mono text-xs">KB-01</span>–<span className="font-mono text-xs">KB-10</span>).
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-6 font-semibold text-slate-800 align-top">Output</th>
                <td className="py-3 text-slate-700">
                  Clean Ticket ID, Category (7 labels), Urgency (4 levels), Extracted JSON entities, KB-grounded Draft Reply, Validation & QA status, and Human Approval Log.
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-6 font-semibold text-slate-800 align-top">Pain Points</th>
                <td className="py-3 text-slate-700">
                  2–4 minutes/ticket lost to manual reading/tagging, inconsistent urgency routing, repetitive KB copy-pasting, and risk of unverified policy promises.
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-6 font-semibold text-slate-800 align-top">Business Goals</th>
                <td className="py-3 text-slate-700">
                  Cut per-ticket handling time across 1,500 daily tickets, enforce 100% Human-in-the-Loop approval (zero auto-sends), and escalate high-risk tickets safely.
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-6 font-semibold text-slate-800 align-top">KPIs & Targets</th>
                <td className="py-3 text-slate-700">
                  Seconds & % saved/ticket (10v10 stopwatch) · Daily agent-hours saved · JSON Validity &ge; 98% · Hallucination Rate = 0% · Human Approval = 100%.
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-6 font-semibold text-slate-800 align-top">Risks & Limits</th>
                <td className="py-3 text-slate-700">
                  LLM policy hallucinations, prompt-injection attacks, free-tier API training policies on PII, JSON formatting errors, and emotional tone bias.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Visual SVG Flowchart (Standard Flowchart Symbols) */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              02. Four-Stage Flowchart (With 1-Retry Loop & Human Checkpoints)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Stadium = Start/End · Rectangle = Process · Diamond = Decision · Double-Framed Box = Human Checkpoint
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyMermaid}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Mermaid Code' : 'Copy Mermaid Source'}
          </button>
        </div>

        <div className="overflow-x-auto border border-slate-100 rounded-md bg-slate-50 p-4">
          <svg
            viewBox="0 0 980 620"
            className="w-full min-w-[780px] h-auto"
            role="img"
            aria-label="HelpHive Four-Stage Triage Workflow Diagram"
          >
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
              </marker>
            </defs>

            {/* Start */}
            <rect x="30" y="24" width="210" height="44" rx="22" fill="#0F172A" />
            <text x="135" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              Start: Form Ticket Submitted
            </text>

            <line x1="240" y1="46" x2="285" y2="46" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Stage 1 */}
            <rect x="288" y="20" width="240" height="52" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="408" y="42" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600">
              Stage 1: Clean Text &amp; ID
            </text>
            <text x="408" y="59" textAnchor="middle" fill="#475569" fontSize="10.5">
              HH-YYYYMMDD-XXXX · Load KB
            </text>

            <line x1="528" y1="46" x2="575" y2="46" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Stage 2 */}
            <rect x="578" y="20" width="260" height="52" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="708" y="42" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600">
              Stage 2: Gemini Prompt Chain
            </text>
            <text x="708" y="59" textAnchor="middle" fill="#475569" fontSize="10.5">
              Classify · Extract · Draft · QA
            </text>

            {/* Down to Decision 1 */}
            <line x1="708" y1="72" x2="708" y2="122" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Decision 1: Valid JSON & Grounded? */}
            <polygon points="708,125 835,175 708,225 581,175" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="708" y="171" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="600">
              Stage 3: Valid JSON
            </text>
            <text x="708" y="186" textAnchor="middle" fill="#92400E" fontSize="10.5">
              &amp; KB Citations?
            </text>

            {/* No -> Retry < 1? */}
            <line x1="581" y1="175" x2="462" y2="175" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="524" y="167" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="600">No</text>

            <polygon points="365,125 460,175 365,225 270,175" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="365" y="172" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="600">
              Retry Count
            </text>
            <text x="365" y="187" textAnchor="middle" fill="#92400E" fontSize="10.5">
              &lt; 1?
            </text>

            {/* Retry Yes -> Back to Stage 2 */}
            <polyline points="365,125 365,98 670,98 670,74" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="515" y="92" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="600">
              Yes: Retry = 1 + Schema Hint
            </text>

            {/* Retry No -> Escalate */}
            <line x1="270" y1="175" x2="175" y2="175" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="224" y="167" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="600">No (Max 1)</text>

            <rect x="30" y="148" width="142" height="54" rx="4" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
            <text x="101" y="171" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="600">
              Escalate: Retry
            </text>
            <text x="101" y="187" textAnchor="middle" fill="#991B1B" fontSize="10.5">
              Validation Failed
            </text>

            {/* Yes from Validation -> Risk Check */}
            <line x1="708" y1="225" x2="708" y2="268" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="722" y="250" fill="#15803D" fontSize="10.5" fontWeight="600">Yes</text>

            <polygon points="708,270 848,322 708,374 568,322" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="708" y="317" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="600">
              Critical, Injection,
            </text>
            <text x="708" y="333" textAnchor="middle" fill="#92400E" fontSize="10.5">
              or Uncertain?
            </text>

            {/* Risk Yes -> Escalate */}
            <line x1="568" y1="322" x2="295" y2="322" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="440" y="314" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="600">
              Yes (Policy / Risk Triggered)
            </text>

            {/* Human Specialist Escalation Checkpoint */}
            <rect x="30" y="290" width="260" height="64" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            <rect x="36" y="296" width="248" height="52" rx="2" fill="none" stroke="#DC2626" strokeWidth="1" />
            <text x="160" y="319" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="600">
              HUMAN CHECKPOINT: Specialist
            </text>
            <text x="160" y="336" textAnchor="middle" fill="#7F1D1D" fontSize="10.5">
              Handles Escalated Ticket Manually
            </text>

            <line x1="101" y1="202" x2="101" y2="288" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Risk No -> Pending Human Approval */}
            <line x1="708" y1="374" x2="708" y2="412" stroke="#15803D" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="722" y="396" fill="#15803D" fontSize="10.5" fontWeight="600">No</text>

            {/* Human Review Checkpoint */}
            <rect x="558" y="415" width="300" height="60" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
            <rect x="564" y="421" width="288" height="48" rx="2" fill="none" stroke="#2563EB" strokeWidth="1" />
            <text x="708" y="442" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="600">
              STAGE 4 HUMAN CHECKPOINT
            </text>
            <text x="708" y="459" textAnchor="middle" fill="#1E40AF" fontSize="10.5">
              Agent Reviews Transcript, KB &amp; Draft
            </text>

            <line x1="558" y1="445" x2="468" y2="445" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Agent Decision */}
            <polygon points="365,400 465,445 365,490 265,445" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="365" y="442" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="600">
              Agent Approves
            </text>
            <text x="365" y="457" textAnchor="middle" fill="#92400E" fontSize="10.5">
              Draft Reply?
            </text>

            {/* Rejected -> Back to Specialist */}
            <line x1="265" y1="445" x2="160" y2="445" stroke="#DC2626" strokeWidth="1.5" />
            <line x1="160" y1="445" x2="160" y2="356" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="215" y="437" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="600">Rejected</text>

            {/* Approved -> Audit Log -> End */}
            <line x1="365" y1="490" x2="365" y2="532" stroke="#15803D" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="398" y="514" fill="#15803D" fontSize="10.5" fontWeight="600">Approved</text>

            <line x1="160" y1="354" x2="160" y2="558" stroke="#475569" strokeWidth="1.5" />
            <line x1="160" y1="558" x2="235" y2="558" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

            <rect x="238" y="534" width="254" height="48" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="365" y="555" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600">
              Audit Log Updated in Sheets
            </text>
            <text x="365" y="571" textAnchor="middle" fill="#475569" fontSize="10.5">
              Decision · Status · Latency · Reason
            </text>

            <line x1="492" y1="558" x2="565" y2="558" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

            <rect x="568" y="536" width="250" height="44" rx="22" fill="#0F172A" />
            <text x="693" y="562" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
              End: Logged (Zero Auto-Send)
            </text>
          </svg>
        </div>

        <details className="text-xs text-slate-600">
          <summary className="cursor-pointer font-medium text-slate-700 hover:text-slate-900">
            View raw Mermaid flowchart definition
          </summary>
          <pre className="mt-2 p-4 bg-slate-900 text-slate-100 rounded-md overflow-x-auto font-mono">
            {MERMAID_CODE}
          </pre>
        </details>
      </section>
    </div>
  );
};

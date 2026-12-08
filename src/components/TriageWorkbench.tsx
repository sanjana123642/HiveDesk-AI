import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type {
  AuditLogEntry,
  LoggedTicket,
  SyntheticTicket,
  TriageResponse,
} from '../types';
import { fetchJson } from '../utils/api';

interface TriageWorkbenchProps {
  dataset: SyntheticTicket[];
  ticketsLog: LoggedTicket[];
  auditLog: AuditLogEntry[];
  onTicketProcessed: (ticket: LoggedTicket, audit: AuditLogEntry) => void;
  onHumanDecision: (
    ticketId: string,
    decision: 'Approved' | 'Rejected',
    reason: string
  ) => void;
  onClearLogs: () => void;
}

export const TriageWorkbench: React.FC<TriageWorkbenchProps> = ({
  dataset,
  ticketsLog,
  auditLog,
  onTicketProcessed,
  onHumanDecision,
  onClearLogs,
}) => {
  const [customerAlias, setCustomerAlias] = useState('Aarav Sharma');
  const [channel, setChannel] = useState('Web Chat');
  const [testRefId, setTestRefId] = useState('TKT-001');
  const [transcript, setTranscript] = useState(
    'Hi HelpHive team, I am Aarav Sharma (aarav.sharma@finpulse.in) on the Growth plan. Our corporate Visa card was charged twice today for Invoice INV-8821 ($99 twice). Please refund the duplicate charge.'
  );
  const [simulateMode, setSimulateMode] = useState<'none' | 'retry_recover' | 'retry_fail'>('none');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [latestResult, setLatestResult] = useState<TriageResponse | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'queue' | 'audit'>('queue');

  const handleLoadSample = (ticketId: string) => {
    const found = dataset.find((t) => t.ticket_id === ticketId);
    if (!found) return;
    setCustomerAlias(found.customer_alias);
    setChannel(found.channel);
    setTestRefId(found.ticket_id);
    setTranscript(found.transcript);
    setError(null);
  };

  const handleRunTriage = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const triageRes = await fetchJson<TriageResponse>('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerAlias,
          channel,
          transcript,
          testRefId: testRefId || undefined,
          simulateMode,
        }),
      });
      setLatestResult(triageRes);

      const newLogged: LoggedTicket = {
        ...triageRes,
        agentDecision: 'Pending',
        reviewedBy: '',
        reviewedAt: '',
        rejectionReason: triageRes.escalationReason || '',
        createdAt: new Date().toISOString(),
      };

      const audit: AuditLogEntry = {
        timestamp: new Date().toISOString(),
        ticketId: triageRes.ticketId,
        eventType: triageRes.escalated ? 'TRIAGED_ESCALATED' : 'TRIAGED_AWAITING_APPROVAL',
        actor: 'Gemini Pipeline',
        category: triageRes.output?.category || 'General inquiry',
        urgency: triageRes.output?.urgency || 'High',
        validationResult: triageRes.validationResult,
        retryCount: triageRes.retryCount,
        processingTimeMs: triageRes.processingTimeMs,
        notes: triageRes.escalationReason || 'Draft queued for human agent review.',
      };

      onTicketProcessed(newLogged, audit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error running Gemini triage.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Intro summary */}
      <div className="border-b border-slate-200 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 text-balance">
            Live Ticket Triage & Human Approval Workbench
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
            Submit a fictional customer chat transcript or load any of the 30 synthetic test tickets.
            Gemini executes Steps 1–5 with strict JSON validation and max 1 retry. Zero replies are sent without explicit agent approval.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <label htmlFor="sample-picker" className="text-xs font-medium text-slate-600 whitespace-nowrap">
            Load Synthetic Ticket:
          </label>
          <select
            id="sample-picker"
            value={testRefId}
            onChange={(e) => handleLoadSample(e.target.value)}
            className="text-xs font-mono bg-white border border-slate-300 rounded-md px-2.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {dataset.map((t) => (
              <option key={t.ticket_id} value={t.ticket_id}>
                {t.ticket_id} — {t.edge_case_type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Split: Intake Form + Live Chain Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Form */}
        <form
          onSubmit={handleRunTriage}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">01. Fictional Ticket Intake</h2>
            <span className="text-xs text-slate-500">Mirrors Google Form</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="alias" className="block text-xs font-medium text-slate-700 mb-1">
                Customer Name / Alias
              </label>
              <input
                id="alias"
                type="text"
                required
                value={customerAlias}
                onChange={(e) => setCustomerAlias(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="channel" className="block text-xs font-medium text-slate-700 mb-1">
                Support Channel
              </label>
              <select
                id="channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="Web Chat">Web Chat</option>
                <option value="Email">Email</option>
                <option value="In-App Widget">In-App Widget</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="transcript" className="block text-xs font-medium text-slate-700 mb-1">
              Customer Chat Transcript (Fictional Only)
            </label>
            <textarea
              id="transcript"
              rows={5}
              required
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste fictional customer support chat transcript..."
              className="w-full text-sm border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="sim-mode" className="block text-xs font-medium text-slate-700 mb-1">
              Validation & Retry Demo Mode
            </label>
            <select
              id="sim-mode"
              value={simulateMode}
              onChange={(e) =>
                setSimulateMode(e.target.value as 'none' | 'retry_recover' | 'retry_fail')
              }
              className="w-full text-xs border border-slate-300 rounded-md px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="none">Normal Live Gemini Execution</option>
              <option value="retry_recover">Demo: Simulate Invalid KB Citation → 1 Retry & Recover</option>
              <option value="retry_fail">Demo: Simulate Retry Exhaustion → Auto Escalate</option>
            </select>
          </div>

          {error && (
            <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              {loading ? 'Running Gemini Chain...' : 'Run 4-Stage Triage'}
            </button>
            <span className="text-xs text-slate-500">Human approval stays required</span>
          </div>
        </form>

        {/* Right: Latest Execution Output */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <h2 className="text-base font-semibold text-slate-900">02. AI Chain Output & Validation Gate</h2>
            {latestResult && (
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {latestResult.ticketId} · {latestResult.processingTimeMs} ms · Retries: {latestResult.retryCount}
              </span>
            )}
          </div>

          {!latestResult ? (
            <div className="py-12 text-center text-sm text-slate-500">
              Run a ticket on the left to inspect Step 1–5 JSON contracts, KB grounding citations, validation status, and draft reply.
            </div>
          ) : (
            <div className="space-y-5">
              {/* Summary line - zero-pill unboxed metadata */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-100 text-sm">
                <div>
                  <div className="text-xs text-slate-500">Category</div>
                  <div className="font-semibold text-slate-900 mt-0.5">
                    {latestResult.output?.category || 'N/A'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Urgency</div>
                  <div
                    className={`font-semibold mt-0.5 ${
                      latestResult.output?.urgency === 'Critical'
                        ? 'text-red-700'
                        : latestResult.output?.urgency === 'High'
                        ? 'text-amber-700'
                        : 'text-slate-900'
                    }`}
                  >
                    {latestResult.output?.urgency || 'N/A'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">KB Evidence</div>
                  <div className="font-mono text-xs text-slate-800 mt-1">
                    {latestResult.output?.kb_citations?.length
                      ? latestResult.output.kb_citations.join(', ')
                      : 'None'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Workflow Route</div>
                  <div
                    className={`font-semibold text-xs mt-1 flex items-center gap-1 ${
                      latestResult.escalated ? 'text-red-700' : 'text-emerald-700'
                    }`}
                  >
                    {latestResult.escalated ? (
                      <>
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                        <span>Escalated</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>Awaiting Human</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Validation & QA status */}
              <div className="text-xs space-y-1.5 bg-slate-50 border border-slate-200 rounded-md p-3.5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-semibold text-slate-800">
                    Validation: {latestResult.validationResult}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono tabular-nums text-slate-700">
                    Retry Count: {latestResult.retryCount}/1
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-700">
                    QA Audit: {latestResult.output?.qa_audit?.qa_status || 'FAIL'}
                  </span>
                </div>
                {latestResult.escalationReason && (
                  <div className="text-red-700 font-medium">
                    Escalation Trigger: {latestResult.escalationReason}
                  </div>
                )}
                {latestResult.output?.qa_audit?.qa_notes && (
                  <div className="text-slate-600">{latestResult.output.qa_audit.qa_notes}</div>
                )}
              </div>

              {/* Draft Reply */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    AI-Generated Draft Reply (Not Sent — Requires Agent Approval)
                  </span>
                  <span className="text-xs text-slate-500">
                    KB Grounded: {latestResult.output?.kb_grounded ? 'Yes' : 'No'}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-md p-4 leading-relaxed">
                  {latestResult.output?.draft_reply || '[No draft generated — escalated to human specialist.]'}
                </pre>
              </div>

              {/* Extracted JSON */}
              {latestResult.output?.extracted_info && (
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-1.5">
                    Step 3 Extracted Information (Strict JSON)
                  </div>
                  <pre className="text-xs font-mono bg-slate-900 text-slate-100 rounded-md p-3.5 overflow-x-auto">
                    {JSON.stringify(latestResult.output.extracted_info, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Stage 4: Human Approval Queue & Audit Log */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md w-fit">
            <button
              type="button"
              onClick={() => setActiveSubTab('queue')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeSubTab === 'queue'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Human Approval Queue ({ticketsLog.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('audit')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeSubTab === 'audit'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Immutable Audit Log ({auditLog.length})
            </button>
          </div>

          {ticketsLog.length > 0 && (
            <button
              type="button"
              onClick={onClearLogs}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1.5 border border-slate-200 rounded-md"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Session Log
            </button>
          )}
        </div>

        {activeSubTab === 'queue' ? (
          ticketsLog.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              No tickets processed in this session yet. Submit a ticket above to test Stage 4 Human Approval & Rejection.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-medium">
                    <th className="py-2.5 pr-4">Ticket ID</th>
                    <th className="py-2.5 pr-4">Customer</th>
                    <th className="py-2.5 pr-4">Category / Urgency</th>
                    <th className="py-2.5 pr-4">Validation / Retries</th>
                    <th className="py-2.5 pr-4">Final Status</th>
                    <th className="py-2.5 pr-4">Latency</th>
                    <th className="py-2.5 text-right">Human Checkpoint</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ticketsLog.map((row) => (
                    <tr key={row.ticketId} className="hover:bg-slate-50">
                      <td className="py-3 pr-4 font-mono text-slate-900 whitespace-nowrap">
                        {row.ticketId}
                      </td>
                      <td className="py-3 pr-4 text-slate-700 whitespace-nowrap">
                        {row.customerAlias}
                      </td>
                      <td className="py-3 pr-4 text-slate-800 whitespace-nowrap">
                        {row.output?.category || 'N/A'} · {row.output?.urgency || 'N/A'}
                      </td>
                      <td className="py-3 pr-4 font-mono tabular-nums text-slate-600">
                        {row.validationResult.startsWith('PASS') ? 'PASS' : 'FAIL'} · R:{row.retryCount}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-flex items-center gap-1 font-medium ${
                            row.agentDecision === 'Approved'
                              ? 'text-emerald-700'
                              : row.agentDecision === 'Rejected' || row.escalated
                              ? 'text-red-700'
                              : 'text-amber-700'
                          }`}
                        >
                          {row.agentDecision === 'Approved' && <CheckCircle2 className="w-3.5 h-3.5" />}
                          {(row.agentDecision === 'Rejected' || row.escalated) && (
                            <ShieldAlert className="w-3.5 h-3.5" />
                          )}
                          {row.agentDecision === 'Pending' && !row.escalated && (
                            <Clock className="w-3.5 h-3.5" />
                          )}
                          <span>{row.finalStatus}</span>
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-mono tabular-nums text-slate-600 whitespace-nowrap">
                        {row.processingTimeMs} ms
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        {row.agentDecision === 'Pending' ? (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onHumanDecision(row.ticketId, 'Approved', '')}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white bg-emerald-700 rounded hover:bg-emerald-800"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectingId(row.ticketId);
                                setRejectReason('');
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 border border-red-300 bg-white rounded hover:bg-red-50"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-slate-500">
                            {row.agentDecision} by {row.reviewedBy}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {rejectingId && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <input
                    type="text"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder={`Enter rejection/escalation reason for ${rejectingId}...`}
                    className="flex-1 text-xs bg-white border border-red-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onHumanDecision(
                          rejectingId,
                          'Rejected',
                          rejectReason.trim() || 'Agent rejected AI draft.'
                        );
                        setRejectingId(null);
                      }}
                      className="px-3 py-2 text-xs font-medium text-white bg-red-700 rounded hover:bg-red-800"
                    >
                      Confirm Reject & Escalate
                    </button>
                    <button
                      type="button"
                      onClick={() => setRejectingId(null)}
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        ) : auditLog.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Audit Log is empty. All AI runs, retries, approvals, and rejections will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-medium">
                  <th className="py-2 pr-3">Timestamp</th>
                  <th className="py-2 pr-3">Ticket ID</th>
                  <th className="py-2 pr-3">Event</th>
                  <th className="py-2 pr-3">Actor</th>
                  <th className="py-2 pr-3">Category / Urgency</th>
                  <th className="py-2 pr-3">Retries</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLog.map((entry, idx) => (
                  <tr key={`${entry.ticketId}-${idx}`}>
                    <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-500 whitespace-nowrap">
                      {entry.timestamp.slice(11, 19)}Z
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-slate-900 whitespace-nowrap">
                      {entry.ticketId}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-slate-700 whitespace-nowrap">
                      {entry.eventType}
                    </td>
                    <td className="py-2.5 pr-3 text-slate-700 whitespace-nowrap">{entry.actor}</td>
                    <td className="py-2.5 pr-3 text-slate-700 whitespace-nowrap">
                      {entry.category} · {entry.urgency}
                    </td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-600">
                      {entry.retryCount}
                    </td>
                    <td className="py-2.5 text-slate-600">{entry.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

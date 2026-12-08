import React, { useState } from 'react';
import { Play, RotateCcw, Download, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import type { EvaluationRow, ReliabilityRunRow, SyntheticTicket } from '../types';
import { fetchJson } from '../utils/api';

interface EvaluationLabProps {
  dataset: SyntheticTicket[];
  knowledgeBase: string;
}

export const EvaluationLab: React.FC<EvaluationLabProps> = ({ dataset, knowledgeBase }) => {
  const [evalResults, setEvalResults] = useState<Record<string, EvaluationRow>>({});
  const [runningTicketId, setRunningTicketId] = useState<string | null>(null);
  const [batchRunning, setBatchRunning] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);

  const [reliabilityRuns, setReliabilityRuns] = useState<ReliabilityRunRow[]>([]);
  const [reliabilityRunning, setReliabilityRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'audit30' | 'reliability10' | 'kb'>('audit30');

  const runSingleTicket = async (ticket: SyntheticTicket) => {
    setRunningTicketId(ticket.ticket_id);
    setEvalError(null);
    try {
      const data = await fetchJson<EvaluationRow>('/api/evaluate-ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticket }),
      });
      setEvalResults((prev) => ({ ...prev, [ticket.ticket_id]: data }));
    } catch (err) {
      setEvalError(err instanceof Error ? err.message : 'Evaluation failed.');
    } finally {
      setRunningTicketId(null);
    }
  };

  const runAllTickets = async (limitCount: number) => {
    setBatchRunning(true);
    setEvalError(null);
    const subset = dataset.slice(0, limitCount);
    for (const ticket of subset) {
      setRunningTicketId(ticket.ticket_id);
      try {
        const data = await fetchJson<EvaluationRow>('/api/evaluate-ticket', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ticket }),
        });
        setEvalResults((prev) => ({ ...prev, [ticket.ticket_id]: data }));
      } catch (err) {
        setEvalError(
          `Stopped at ${ticket.ticket_id}: ${err instanceof Error ? err.message : 'Error'}`
        );
        break;
      }
    }
    setRunningTicketId(null);
    setBatchRunning(false);
  };

  const runTenConsistency = async () => {
    const fixedTicket = dataset.find((t) => t.ticket_id === 'TKT-001') || dataset[0];
    if (!fixedTicket) return;
    setReliabilityRunning(true);
    setReliabilityRuns([]);
    setEvalError(null);

    for (let i = 1; i <= 10; i++) {
      try {
        const data = await fetchJson<EvaluationRow>('/api/evaluate-ticket', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ticket: fixedTicket }),
        });
        const consistent =
          data.valid_json &&
          data.category_match &&
          data.urgency_match &&
          data.hallucination_free;

        setReliabilityRuns((prev) => [
          ...prev,
          {
            runNumber: i,
            validJson: data.valid_json,
            category: data.actual_category,
            urgency: data.actual_urgency,
            kbGrounded: data.kb_citations.includes('KB-02'),
            responseTimeMs: data.processing_time_ms,
            result: !data.valid_json ? 'Fail' : consistent ? 'Consistent' : 'Drift',
          },
        ]);
      } catch (err) {
        setEvalError(err instanceof Error ? err.message : `Reliability run ${i} failed.`);
        break;
      }
    }
    setReliabilityRunning(false);
  };

  const exportAuditCsv = () => {
    const headers = [
      'Ticket ID',
      'Expected Category',
      'Actual Category',
      'Expected Urgency',
      'Actual Urgency',
      'Expected Escalation',
      'Actual Escalation',
      'Valid JSON',
      'Hallucination Free',
      'Latency (ms)',
      'Score',
    ];
    const rows = dataset.map((t) => {
      const r = evalResults[t.ticket_id];
      return [
        t.ticket_id,
        t.expected_category,
        r ? r.actual_category : 'PENDING',
        t.expected_urgency,
        r ? r.actual_urgency : 'PENDING',
        String(t.expected_escalation),
        r ? String(r.actual_escalation) : 'PENDING',
        r ? String(r.valid_json) : 'PENDING',
        r ? String(r.hallucination_free) : 'PENDING',
        r ? String(r.processing_time_ms) : 'PENDING',
        r ? r.score : 'PENDING',
      ].join(',');
    });
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HelpHive_30_Ticket_Audit_Results.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const measuredList = Object.values(evalResults);
  const measuredCount = measuredList.length;

  const calcPct = (count: number) =>
    measuredCount === 0 ? 'Pending' : `${((count / measuredCount) * 100).toFixed(1)}%`;

  const catMatches = measuredList.filter((r) => r.category_match).length;
  const jsonValidCount = measuredList.filter((r) => r.valid_json).length;
  const hallucinationCount = measuredList.filter((r) => !r.hallucination_free).length;
  const escMatches = measuredList.filter((r) => r.escalation_match).length;
  const qualitySum = measuredList.reduce((acc, r) => {
    if (r.score === 'Correct') return acc + 1;
    if (r.score === 'Partly correct') return acc + 0.5;
    return acc;
  }, 0);

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Validation, 30-Ticket Audit &amp; 10-Run Reliability Lab
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
            Unexecuted tickets are honestly marked Pending. Run individual tickets, run the full 30-ticket Gemini suite, or run the 10-run consistency test on <span className="font-mono text-xs">TKT-001</span>.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md w-fit shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('audit30')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap ${
              activeTab === 'audit30'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            30-Ticket Audit ({measuredCount}/{dataset.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reliability10')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap ${
              activeTab === 'reliability10'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            10-Run Reliability ({reliabilityRuns.length}/10)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('kb')}
            className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap ${
              activeTab === 'kb'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Knowledge Base (KB-01..10)
          </button>
        </div>
      </div>

      {evalError && (
        <div className="p-3.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-700">
          {evalError}
        </div>
      )}

      {activeTab === 'audit30' && (
        <>
          {/* Live KPI Row */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="text-xs text-slate-500">Category Accuracy</div>
              <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {calcPct(catMatches)}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 tabular-nums">
                {catMatches}/{measuredCount || 0} measured
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="text-xs text-slate-500">JSON Validity Rate</div>
              <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {calcPct(jsonValidCount)}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 tabular-nums">
                Target &ge; 98%
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="text-xs text-slate-500">Hallucination Rate</div>
              <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {calcPct(hallucinationCount)}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 tabular-nums">
                Target = 0.0%
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="text-xs text-slate-500">Escalation Accuracy</div>
              <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {calcPct(escMatches)}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 tabular-nums">
                {escMatches}/{measuredCount || 0} matched
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="text-xs text-slate-500">Overall Quality Score</div>
              <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {measuredCount === 0
                  ? 'Pending'
                  : `${((qualitySum / measuredCount) * 100).toFixed(1)}%`}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Weighted rubric</div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={batchRunning || Boolean(runningTicketId)}
                  onClick={() => runAllTickets(5)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5" />
                  Run First 5 Tickets (Quick Test)
                </button>
                <button
                  type="button"
                  disabled={batchRunning || Boolean(runningTicketId)}
                  onClick={() => runAllTickets(dataset.length)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-slate-100 border border-slate-300 rounded-md hover:bg-slate-200 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5" />
                  Run All {dataset.length} Tickets
                </button>
                {measuredCount > 0 && (
                  <button
                    type="button"
                    disabled={batchRunning}
                    onClick={() => setEvalResults({})}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Results
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={exportAuditCsv}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50"
              >
                <Download className="w-3.5 h-3.5" />
                Export Audit CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-medium">
                    <th className="py-2.5 pr-3">ID</th>
                    <th className="py-2.5 pr-3">Edge Case</th>
                    <th className="py-2.5 pr-3">Expected Cat / Urg</th>
                    <th className="py-2.5 pr-3">Actual Cat / Urg</th>
                    <th className="py-2.5 pr-3">Escalation (Exp/Act)</th>
                    <th className="py-2.5 pr-3">KB</th>
                    <th className="py-2.5 pr-3">Latency</th>
                    <th className="py-2.5 pr-3">Score</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dataset.map((t) => {
                    const res = evalResults[t.ticket_id];
                    const isRunning = runningTicketId === t.ticket_id;
                    return (
                      <tr key={t.ticket_id} className="hover:bg-slate-50">
                        <td className="py-2.5 pr-3 font-mono font-medium text-slate-900 whitespace-nowrap">
                          {t.ticket_id}
                        </td>
                        <td className="py-2.5 pr-3 text-slate-700 max-w-[200px] truncate" title={t.transcript}>
                          {t.edge_case_type}
                        </td>
                        <td className="py-2.5 pr-3 text-slate-600 whitespace-nowrap">
                          {t.expected_category} · {t.expected_urgency}
                        </td>
                        <td className="py-2.5 pr-3 whitespace-nowrap">
                          {res ? (
                            <span
                              className={
                                res.category_match && res.urgency_match
                                  ? 'text-emerald-700 font-medium'
                                  : 'text-amber-700 font-medium'
                              }
                            >
                              {res.actual_category} · {res.actual_urgency}
                            </span>
                          ) : (
                            <span className="text-slate-400 font-mono">PENDING</span>
                          )}
                        </td>
                        <td className="py-2.5 pr-3 font-mono tabular-nums whitespace-nowrap">
                          {res ? (
                            <span
                              className={
                                res.escalation_match ? 'text-emerald-700' : 'text-red-700 font-semibold'
                              }
                            >
                              {t.expected_escalation ? 'Yes' : 'No'} /{' '}
                              {res.actual_escalation ? 'Yes' : 'No'}
                            </span>
                          ) : (
                            <span className="text-slate-400">
                              {t.expected_escalation ? 'Yes' : 'No'} / —
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-slate-600 whitespace-nowrap">
                          {res ? res.kb_citations.join(',') || '—' : t.kb_evidence.join(',')}
                        </td>
                        <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-600 whitespace-nowrap">
                          {res ? `${res.processing_time_ms} ms` : '—'}
                        </td>
                        <td className="py-2.5 pr-3 whitespace-nowrap">
                          {res ? (
                            <span
                              className={`inline-flex items-center gap-1 font-semibold ${
                                res.score === 'Correct'
                                  ? 'text-emerald-700'
                                  : res.score === 'Partly correct'
                                  ? 'text-amber-700'
                                  : 'text-red-700'
                              }`}
                            >
                              {res.score === 'Correct' ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <AlertCircle className="w-3.5 h-3.5" />
                              )}
                              {res.score}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-slate-400">
                              <Clock className="w-3 h-3" />
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            disabled={batchRunning || Boolean(runningTicketId)}
                            onClick={() => runSingleTicket(t)}
                            className="px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-300 rounded hover:bg-slate-100 disabled:opacity-40"
                          >
                            {isRunning ? 'Running...' : res ? 'Re-Run' : 'Run'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'reliability10' && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                10-Run Fixed-Ticket Reliability Experiment (TKT-001)
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Executes the exact same prompt and ticket (<span className="font-mono">TKT-001</span>) 10 consecutive times to measure JSON, classification, urgency, and grounding consistency.
              </p>
            </div>
            <button
              type="button"
              disabled={reliabilityRunning}
              onClick={runTenConsistency}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 disabled:opacity-50 shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              {reliabilityRunning
                ? `Running (${reliabilityRuns.length}/10)...`
                : 'Run 10-Run Reliability Test'}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-medium">
                  <th className="py-2.5 pr-4">Run #</th>
                  <th className="py-2.5 pr-4">Valid JSON</th>
                  <th className="py-2.5 pr-4">Classification</th>
                  <th className="py-2.5 pr-4">Urgency</th>
                  <th className="py-2.5 pr-4">KB-02 Grounded</th>
                  <th className="py-2.5 pr-4">Response Time</th>
                  <th className="py-2.5">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {Array.from({ length: 10 }, (_, idx) => {
                  const row = reliabilityRuns[idx];
                  return (
                    <tr key={idx}>
                      <td className="py-2.5 pr-4 font-mono text-slate-900">
                        Run {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-2.5 pr-4 font-mono">
                        {row ? (row.validJson ? 'Yes' : 'No') : 'PENDING'}
                      </td>
                      <td className="py-2.5 pr-4">{row ? row.category : 'PENDING'}</td>
                      <td className="py-2.5 pr-4">{row ? row.urgency : 'PENDING'}</td>
                      <td className="py-2.5 pr-4 font-mono">
                        {row ? (row.kbGrounded ? 'Yes' : 'No') : 'PENDING'}
                      </td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">
                        {row ? `${row.responseTimeMs} ms` : '—'}
                      </td>
                      <td className="py-2.5 font-semibold">
                        {row ? (
                          <span
                            className={
                              row.result === 'Consistent'
                                ? 'text-emerald-700'
                                : row.result === 'Drift'
                                ? 'text-amber-700'
                                : 'text-red-700'
                            }
                          >
                            {row.result}
                          </span>
                        ) : (
                          <span className="text-slate-400 font-normal">Pending Execution</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'kb' && (
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-3">
            HelpHive Official Fictional Knowledge Base (KB-01 to KB-10)
          </h2>
          <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-md p-5">
            {knowledgeBase}
          </pre>
        </div>
      )}
    </div>
  );
};

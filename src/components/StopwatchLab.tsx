import React, { useEffect, useState } from 'react';
import { Play, Square, Download, RotateCcw } from 'lucide-react';
import type { StopwatchRecord, SyntheticTicket, TriageResponse } from '../types';
import { fetchJson } from '../utils/api';

const BENCHMARK_IDS = [
  'TKT-001',
  'TKT-004',
  'TKT-006',
  'TKT-008',
  'TKT-009',
  'TKT-013',
  'TKT-016',
  'TKT-018',
  'TKT-021',
  'TKT-025',
];

interface StopwatchLabProps {
  dataset: SyntheticTicket[];
  knowledgeBase: string;
}

const STORAGE_KEY = 'helphive_stopwatch_records_v1';

export const StopwatchLab: React.FC<StopwatchLabProps> = ({ dataset, knowledgeBase }) => {
  const [records, setRecords] = useState<Record<string, StopwatchRecord>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
    const init: Record<string, StopwatchRecord> = {};
    for (const id of BENCHMARK_IDS) {
      init[id] = {
        ticketId: id,
        manualReadSec: null,
        manualClassifySec: null,
        manualDraftSec: null,
        aiProcessSec: null,
        agentReviewSec: null,
      };
    }
    return init;
  });

  const [selectedId, setSelectedId] = useState<string>(BENCHMARK_IDS[0]);
  const [manualPhase, setManualPhase] = useState<'idle' | 'read' | 'classify' | 'draft'>('idle');
  const [phaseStartMs, setPhaseStartMs] = useState<number>(0);
  const [elapsedDisplay, setElapsedDisplay] = useState<number>(0);
  const [manualDraftText, setManualDraftText] = useState('');

  const [aiRunning, setAiRunning] = useState(false);
  const [aiResult, setAiResult] = useState<TriageResponse | null>(null);
  const [reviewRunning, setReviewRunning] = useState(false);
  const [reviewStartMs, setReviewStartMs] = useState<number>(0);
  const [reviewElapsed, setReviewElapsed] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ignore
    }
  }, [records]);

  useEffect(() => {
    if (manualPhase === 'idle' && !reviewRunning) return;
    const timer = setInterval(() => {
      if (manualPhase !== 'idle') {
        setElapsedDisplay((Date.now() - phaseStartMs) / 1000);
      }
      if (reviewRunning) {
        setReviewElapsed((Date.now() - reviewStartMs) / 1000);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [manualPhase, phaseStartMs, reviewRunning, reviewStartMs]);

  const activeTicket = dataset.find((t) => t.ticket_id === selectedId);

  const updateField = (ticketId: string, field: keyof StopwatchRecord, value: number | null) => {
    setRecords((prev) => ({
      ...prev,
      [ticketId]: {
        ...(prev[ticketId] || {
          ticketId,
          manualReadSec: null,
          manualClassifySec: null,
          manualDraftSec: null,
          aiProcessSec: null,
          agentReviewSec: null,
        }),
        [field]: value,
      },
    }));
  };

  const advanceManualStopwatch = () => {
    const now = Date.now();
    const sec = Number(((now - phaseStartMs) / 1000).toFixed(1));
    if (manualPhase === 'idle') {
      setManualDraftText('');
      setManualPhase('read');
      setPhaseStartMs(now);
      setElapsedDisplay(0);
    } else if (manualPhase === 'read') {
      updateField(selectedId, 'manualReadSec', sec);
      setManualPhase('classify');
      setPhaseStartMs(now);
      setElapsedDisplay(0);
    } else if (manualPhase === 'classify') {
      updateField(selectedId, 'manualClassifySec', sec);
      setManualPhase('draft');
      setPhaseStartMs(now);
      setElapsedDisplay(0);
    } else if (manualPhase === 'draft') {
      updateField(selectedId, 'manualDraftSec', sec);
      setManualPhase('idle');
      setElapsedDisplay(0);
    }
  };

  const runAiAndStartReviewTimer = async () => {
    if (!activeTicket) return;
    setAiRunning(true);
    setError(null);
    setAiResult(null);
    try {
      const data = await fetchJson<TriageResponse>('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerAlias: activeTicket.customer_alias,
          channel: activeTicket.channel,
          transcript: activeTicket.transcript,
          testRefId: activeTicket.ticket_id,
        }),
      });
      setAiResult(data);
      const aiSec = Number((data.processingTimeMs / 1000).toFixed(2));
      updateField(selectedId, 'aiProcessSec', aiSec);
      setReviewStartMs(Date.now());
      setReviewElapsed(0);
      setReviewRunning(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error running AI timer.');
    } finally {
      setAiRunning(false);
    }
  };

  const stopReviewAndSave = () => {
    const revSec = Number(((Date.now() - reviewStartMs) / 1000).toFixed(1));
    updateField(selectedId, 'agentReviewSec', revSec);
    setReviewRunning(false);
    setReviewElapsed(0);
  };

  const resetAll = () => {
    const empty: Record<string, StopwatchRecord> = {};
    for (const id of BENCHMARK_IDS) {
      empty[id] = {
        ticketId: id,
        manualReadSec: null,
        manualClassifySec: null,
        manualDraftSec: null,
        aiProcessSec: null,
        agentReviewSec: null,
      };
    }
    setRecords(empty);
  };

  const exportCsv = () => {
    const headers = [
      'Ticket ID',
      'Manual Read (s)',
      'Manual Classify (s)',
      'Manual Draft (s)',
      'Total Manual (s)',
      'AI Process (s)',
      'Agent Review (s)',
      'Total AI-Assisted (s)',
      'Time Saved (s)',
      '% Saved',
    ];
    const rows = BENCHMARK_IDS.map((id) => {
      const r = records[id];
      const man =
        r.manualReadSec !== null && r.manualClassifySec !== null && r.manualDraftSec !== null
          ? Number((r.manualReadSec + r.manualClassifySec + r.manualDraftSec).toFixed(1))
          : null;
      const ai =
        r.aiProcessSec !== null && r.agentReviewSec !== null
          ? Number((r.aiProcessSec + r.agentReviewSec).toFixed(1))
          : null;
      const saved = man !== null && ai !== null ? Number((man - ai).toFixed(1)) : null;
      const pct = saved !== null && man && man > 0 ? `${((saved / man) * 100).toFixed(1)}%` : 'PENDING';
      return [
        id,
        r.manualReadSec ?? 'PENDING',
        r.manualClassifySec ?? 'PENDING',
        r.manualDraftSec ?? 'PENDING',
        man ?? 'PENDING',
        r.aiProcessSec ?? 'PENDING',
        r.agentReviewSec ?? 'PENDING',
        ai ?? 'PENDING',
        saved ?? 'PENDING',
        pct,
      ].join(',');
    });
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HelpHive_10v10_Time_Experiment.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Compute completed rows
  const completedRows = BENCHMARK_IDS.map((id) => {
    const r = records[id];
    const man =
      r.manualReadSec !== null && r.manualClassifySec !== null && r.manualDraftSec !== null
        ? r.manualReadSec + r.manualClassifySec + r.manualDraftSec
        : null;
    const ai =
      r.aiProcessSec !== null && r.agentReviewSec !== null
        ? r.aiProcessSec + r.agentReviewSec
        : null;
    return { id, man, ai };
  });

  const bothDone = completedRows.filter((x) => x.man !== null && x.ai !== null) as {
    id: string;
    man: number;
    ai: number;
  }[];

  const avgManual =
    bothDone.length > 0 ? bothDone.reduce((s, x) => s + x.man, 0) / bothDone.length : null;
  const avgAi =
    bothDone.length > 0 ? bothDone.reduce((s, x) => s + x.ai, 0) / bothDone.length : null;
  const avgSaved = avgManual !== null && avgAi !== null ? avgManual - avgAi : null;
  const pctSaved =
    avgSaved !== null && avgManual && avgManual > 0 ? (avgSaved / avgManual) * 100 : null;
  const dailyHoursSaved = avgSaved !== null ? (avgSaved * 1500) / 3600 : null;

  const maxChartSec = Math.max(
    100,
    ...completedRows.map((x) => Math.max(x.man || 0, x.ai || 0))
  );

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Manual vs. AI-Assisted Stopwatch Experiment (10 vs. 10)
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
            Measure actual stopwatch seconds for 10 tickets processed manually versus AI-assisted with mandatory human review. Metrics stay <span className="font-mono text-xs">PENDING</span> until recorded.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 border border-slate-300 rounded-md hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Timings
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800"
          >
            <Download className="w-3.5 h-3.5" />
            Export Results CSV
          </button>
        </div>
      </div>

      {/* Measured Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Avg. Manual Time</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {avgManual !== null ? `${avgManual.toFixed(1)}s` : 'PENDING'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">{bothDone.length}/10 completed</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Avg. AI-Assisted Time</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {avgAi !== null ? `${avgAi.toFixed(1)}s` : 'PENDING'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">AI + Human Review</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Avg. Time Saved / Ticket</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-emerald-700 mt-1">
            {avgSaved !== null ? `${avgSaved.toFixed(1)}s` : 'PENDING'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Measured delta</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">% Time Saved</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-emerald-700 mt-1">
            {pctSaved !== null ? `${pctSaved.toFixed(1)}%` : 'PENDING'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Relative reduction</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Est. Hours Saved / Day</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {dailyHoursSaved !== null ? `${dailyHoursSaved.toFixed(1)} hrs` : 'PENDING'}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">At 1,500 tickets/day</div>
        </div>
      </div>

      {/* Interactive Stopwatch Station */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              01. Active Ticket &amp; Manual Stopwatch
            </h2>
            <select
              value={selectedId}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setManualPhase('idle');
                setReviewRunning(false);
                setAiResult(null);
              }}
              className="text-xs font-mono border border-slate-300 rounded px-2.5 py-1.5 bg-white"
            >
              {BENCHMARK_IDS.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </div>

          {activeTicket && (
            <div className="space-y-3">
              <div className="text-xs text-slate-500">
                {activeTicket.edge_case_type} · {activeTicket.channel}
              </div>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-800">
                {activeTicket.transcript}
              </div>

              <div className="flex items-center justify-between bg-slate-900 text-white rounded-md p-4">
                <div>
                  <div className="text-xs text-slate-300">
                    {manualPhase === 'idle'
                      ? 'Manual Stopwatch Ready'
                      : `Timing Phase: ${manualPhase.toUpperCase()}`}
                  </div>
                  <div className="text-2xl font-mono tabular-nums font-semibold mt-0.5">
                    {elapsedDisplay.toFixed(1)}s
                  </div>
                </div>
                <button
                  type="button"
                  onClick={advanceManualStopwatch}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white text-slate-900 rounded hover:bg-slate-100"
                >
                  {manualPhase === 'idle' ? (
                    <>
                      <Play className="w-3.5 h-3.5" /> Start Reading
                    </>
                  ) : manualPhase === 'read' ? (
                    'Log Read & Start Classify'
                  ) : manualPhase === 'classify' ? (
                    'Log Classify & Start Draft'
                  ) : (
                    <>
                      <Square className="w-3.5 h-3.5" /> Stop &amp; Save Draft Time
                    </>
                  )}
                </button>
              </div>

              <textarea
                rows={3}
                value={manualDraftText}
                onChange={(e) => setManualDraftText(e.target.value)}
                placeholder="Type your manual draft reply here during the manual drafting phase..."
                className="w-full text-xs border border-slate-300 rounded-md p-2.5"
              />

              <details className="text-xs text-slate-600">
                <summary className="cursor-pointer font-medium text-slate-700">
                  Reference Knowledge Base while timing manually
                </summary>
                <pre className="mt-2 whitespace-pre-wrap font-sans bg-slate-50 border border-slate-200 rounded p-3 max-h-48 overflow-y-auto">
                  {knowledgeBase}
                </pre>
              </details>
            </div>
          )}
        </div>

        {/* AI-Assisted Stopwatch */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              02. AI-Assisted Stopwatch (AI Time + Review Time)
            </h2>
            <span className="text-xs font-mono text-slate-500">{selectedId}</span>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-md p-4">
            <div>
              <div className="text-xs text-slate-500">
                {reviewRunning
                  ? 'Agent Review Stopwatch Running...'
                  : 'Click Run AI to time Gemini + start your review clock'}
              </div>
              <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                {reviewRunning
                  ? `${reviewElapsed.toFixed(1)}s`
                  : records[selectedId]?.agentReviewSec !== null
                  ? `Review: ${records[selectedId].agentReviewSec}s`
                  : '0.0s'}
              </div>
            </div>

            {!reviewRunning ? (
              <button
                type="button"
                disabled={aiRunning}
                onClick={runAiAndStartReviewTimer}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded hover:bg-slate-800 disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5" />
                {aiRunning ? 'Running Gemini...' : 'Run AI + Start Review Clock'}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopReviewAndSave}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-emerald-700 rounded hover:bg-emerald-800"
              >
                <Square className="w-3.5 h-3.5" />
                Approve &amp; Save Review Time
              </button>
            )}
          </div>

          {aiResult?.output ? (
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-4 text-slate-700 font-medium">
                <span>Category: {aiResult.output.category}</span>
                <span>·</span>
                <span>Urgency: {aiResult.output.urgency}</span>
                <span>·</span>
                <span className="font-mono">
                  AI Time: {(aiResult.processingTimeMs / 1000).toFixed(2)}s
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs bg-slate-50 border border-slate-200 rounded-md p-3.5 text-slate-800 leading-relaxed">
                {aiResult.output.draft_reply}
              </pre>
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-md">
              Run Gemini for {selectedId} to inspect the draft and time your human review.
            </div>
          )}
        </div>
      </div>

      {/* Editable Results Table & Labelled Bar Graph */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            03. Complete 10-vs-10 Time Results Table (Editable Stopwatch Entries)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Values auto-populate from the stopwatches above, or you may type exact external stopwatch seconds directly.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-medium">
                <th className="py-2 pr-3">Ticket</th>
                <th className="py-2 pr-2">Read (s)</th>
                <th className="py-2 pr-2">Classify (s)</th>
                <th className="py-2 pr-2">Draft (s)</th>
                <th className="py-2 pr-3">Total Manual</th>
                <th className="py-2 pr-2">AI (s)</th>
                <th className="py-2 pr-2">Review (s)</th>
                <th className="py-2 pr-3">Total AI-Assist</th>
                <th className="py-2 pr-3">Saved (s)</th>
                <th className="py-2">% Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {BENCHMARK_IDS.map((id) => {
                const r = records[id];
                const man =
                  r.manualReadSec !== null &&
                  r.manualClassifySec !== null &&
                  r.manualDraftSec !== null
                    ? r.manualReadSec + r.manualClassifySec + r.manualDraftSec
                    : null;
                const ai =
                  r.aiProcessSec !== null && r.agentReviewSec !== null
                    ? r.aiProcessSec + r.agentReviewSec
                    : null;
                const saved = man !== null && ai !== null ? man - ai : null;
                const pct = saved !== null && man && man > 0 ? (saved / man) * 100 : null;

                const numInput = (field: keyof StopwatchRecord, val: number | null) => (
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={val ?? ''}
                    placeholder="—"
                    onChange={(e) =>
                      updateField(
                        id,
                        field,
                        e.target.value === '' ? null : Number(e.target.value)
                      )
                    }
                    className="w-16 px-1.5 py-1 text-xs border border-slate-200 rounded bg-white text-slate-900"
                  />
                );

                return (
                  <tr key={id}>
                    <td className="py-2 pr-3 font-semibold text-slate-900">{id}</td>
                    <td className="py-2 pr-2">{numInput('manualReadSec', r.manualReadSec)}</td>
                    <td className="py-2 pr-2">
                      {numInput('manualClassifySec', r.manualClassifySec)}
                    </td>
                    <td className="py-2 pr-2">{numInput('manualDraftSec', r.manualDraftSec)}</td>
                    <td className="py-2 pr-3 font-semibold text-slate-900">
                      {man !== null ? `${man.toFixed(1)}s` : 'PENDING'}
                    </td>
                    <td className="py-2 pr-2">{numInput('aiProcessSec', r.aiProcessSec)}</td>
                    <td className="py-2 pr-2">{numInput('agentReviewSec', r.agentReviewSec)}</td>
                    <td className="py-2 pr-3 font-semibold text-slate-900">
                      {ai !== null ? `${ai.toFixed(1)}s` : 'PENDING'}
                    </td>
                    <td className="py-2 pr-3 font-semibold text-emerald-700">
                      {saved !== null ? `${saved.toFixed(1)}s` : 'PENDING'}
                    </td>
                    <td className="py-2 font-semibold text-emerald-700">
                      {pct !== null ? `${pct.toFixed(1)}%` : 'PENDING'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Labelled Comparison Bar Graph */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Comparison Graph: Total Manual Time vs. Total AI-Assisted Time (Seconds)
            </h3>
            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-slate-800 inline-block rounded-xs" />
                Manual Time (s)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-blue-600 inline-block rounded-xs" />
                AI-Assisted Time (s)
              </span>
            </div>
          </div>

          <div className="overflow-x-auto bg-slate-50 border border-slate-200 rounded-md p-4">
            <svg viewBox="0 0 820 250" className="w-full min-w-[650px] h-auto" role="img" aria-label="Manual vs AI-Assisted Time Bar Chart">
              {/* Y-axis baseline & grid */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = 200 - frac * 165;
                const val = Math.round(maxChartSec * frac);
                return (
                  <g key={frac}>
                    <line x1="50" y1={y} x2="800" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                    <text x="42" y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" className="font-mono">
                      {val}s
                    </text>
                  </g>
                );
              })}

              {completedRows.map((row, idx) => {
                const groupX = 65 + idx * 73;
                const manH = row.man ? (row.man / maxChartSec) * 165 : 0;
                const aiH = row.ai ? (row.ai / maxChartSec) * 165 : 0;
                return (
                  <g key={row.id}>
                    <rect
                      x={groupX}
                      y={200 - manH}
                      width="22"
                      height={manH}
                      fill="#1E293B"
                      rx="2"
                    />
                    {row.man !== null && (
                      <text x={groupX + 11} y={195 - manH} textAnchor="middle" fontSize="9" fill="#1E293B" className="font-mono">
                        {Math.round(row.man)}
                      </text>
                    )}

                    <rect
                      x={groupX + 25}
                      y={200 - aiH}
                      width="22"
                      height={aiH}
                      fill="#2563EB"
                      rx="2"
                    />
                    {row.ai !== null && (
                      <text x={groupX + 36} y={195 - aiH} textAnchor="middle" fontSize="9" fill="#1D4ED8" className="font-mono">
                        {Math.round(row.ai)}
                      </text>
                    )}

                    <text x={groupX + 23} y="222" textAnchor="middle" fontSize="10" fill="#334155" className="font-mono">
                      {row.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Note: Bars appear as soon as you record timings for each ticket. Worked illustrative assumptions (e.g., 240s manual vs. 80s AI-assisted = 66.67 agent-hours/day at 1,500 tickets/day) are kept strictly separate in Folder 01 and Folder 05 documentation.
          </p>
        </div>
      </div>
    </div>
  );
};

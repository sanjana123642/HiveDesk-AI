import { useEffect, useState } from 'react';
import JSZip from 'jszip';
import {
  Activity,
  Download,
  FileCode2,
  FileText,
  GitBranch,
  Menu,
  PlayCircle,
  Timer,
  X,
} from 'lucide-react';
import type {
  AuditLogEntry,
  DeliverableFolder,
  LoggedTicket,
  SyntheticTicket,
} from './types';
import { fetchJson } from './utils/api';
import { TriageWorkbench } from './components/TriageWorkbench';
import { WorkflowAndCanvas } from './components/WorkflowAndCanvas';
import { EvaluationLab } from './components/EvaluationLab';
import { StopwatchLab } from './components/StopwatchLab';
import { DeliverablesExplorer } from './components/DeliverablesExplorer';
import { ReportAndSlides } from './components/ReportAndSlides';

type SectionId =
  | 'workbench'
  | 'workflow'
  | 'evaluation'
  | 'stopwatch'
  | 'deliverables'
  | 'report';

const NAV_ITEMS: { id: SectionId; label: string; icon: typeof PlayCircle }[] = [
  { id: 'workbench', label: 'Live Triage & Queue', icon: PlayCircle },
  { id: 'workflow', label: 'Canvas & Workflow', icon: GitBranch },
  { id: 'evaluation', label: '30-Ticket & 10-Run Lab', icon: Activity },
  { id: 'stopwatch', label: '10v10 Stopwatch Lab', icon: Timer },
  { id: 'deliverables', label: '11-Folder Deliverables', icon: FileCode2 },
  { id: 'report', label: 'Report & 4 Slides', icon: FileText },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('workbench');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [dataset, setDataset] = useState<SyntheticTicket[]>([]);
  const [knowledgeBase, setKnowledgeBase] = useState<string>('');
  const [folders, setFolders] = useState<DeliverableFolder[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [zipDownloading, setZipDownloading] = useState(false);

  const [ticketsLog, setTicketsLog] = useState<LoggedTicket[]>(() => {
    try {
      const saved = localStorage.getItem('helphive_tickets_log_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem('helphive_audit_log_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('helphive_tickets_log_v1', JSON.stringify(ticketsLog));
    } catch {
      // ignore
    }
  }, [ticketsLog]);

  useEffect(() => {
    try {
      localStorage.setItem('helphive_audit_log_v1', JSON.stringify(auditLog));
    } catch {
      // ignore
    }
  }, [auditLog]);

  useEffect(() => {
    let cancelled = false;
    async function fetchInitial() {
      try {
        const [dsData, delivData] = await Promise.all([
          fetchJson<{ tickets: SyntheticTicket[]; knowledgeBase: string }>('/api/dataset'),
          fetchJson<{ folders: DeliverableFolder[] }>('/api/deliverables'),
        ]);

        if (!cancelled) {
          setDataset(dsData.tickets || []);
          setKnowledgeBase(dsData.knowledgeBase || '');
          setFolders(delivData.folders || []);
          setLoadingData(false);
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Failed to load case study files.');
          setLoadingData(false);
        }
      }
    }
    fetchInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleTicketProcessed = (ticket: LoggedTicket, audit: AuditLogEntry) => {
    setTicketsLog((prev) => [ticket, ...prev]);
    setAuditLog((prev) => [audit, ...prev]);
  };

  const handleHumanDecision = (
    ticketId: string,
    decision: 'Approved' | 'Rejected',
    reason: string
  ) => {
    const now = new Date().toISOString();
    const reviewer = 'agent.reviewer@helphive.local';

    setTicketsLog((prev) =>
      prev.map((row) =>
        row.ticketId === ticketId
          ? {
              ...row,
              agentDecision: decision,
              reviewedBy: reviewer,
              reviewedAt: now,
              rejectionReason: reason || row.rejectionReason,
              finalStatus:
                decision === 'Approved'
                  ? 'Approved - Ready for Manual Send'
                  : 'Escalated - Rejected by Agent',
            }
          : row
      )
    );

    const matched = ticketsLog.find((t) => t.ticketId === ticketId);
    setAuditLog((prev) => [
      {
        timestamp: now,
        ticketId,
        eventType: decision === 'Approved' ? 'HUMAN_APPROVED' : 'HUMAN_REJECTED',
        actor: reviewer,
        category: matched?.output?.category || 'General inquiry',
        urgency: matched?.output?.urgency || 'Medium',
        validationResult: decision.toUpperCase(),
        retryCount: matched?.retryCount || 0,
        processingTimeMs: 0,
        notes:
          decision === 'Approved'
            ? 'Agent approved draft for manual sending.'
            : reason || 'Agent rejected AI draft.',
      },
      ...prev,
    ]);
  };

  const handleClearLogs = () => {
    setTicketsLog([]);
    setAuditLog([]);
  };

  const handleDownloadZip = async () => {
    setZipDownloading(true);
    try {
      const data = await fetchJson<{ files: { path: string; content: string }[] }>(
        '/api/full-source'
      );
      const zip = new JSZip();
      for (const file of data.files) {
        zip.file(file.path, file.content);
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'HelpHive_CaseStudy88_Full_Code_and_Deliverables.zip';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Failed to generate ZIP.');
    } finally {
      setZipDownloading(false);
    }
  };

  const currentNav = NAV_ITEMS.find((item) => item.id === activeSection);

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200">
        <div className="h-16 px-5 flex items-center border-b border-slate-200">
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            HelpHive Case Study 88
          </span>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 text-xs text-slate-500 space-y-1">
          <div className="font-medium text-slate-700">B.Tech CSE (2025–2029)</div>
          <div>Hyderabad SaaS · 1,500 tickets/day</div>
          <div>Mandatory Human-in-the-Loop</div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-50 w-64 bg-white h-full border-r border-slate-200 flex flex-col">
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200">
              <span className="text-base font-bold text-slate-900">HelpHive Case Study</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-slate-600 hover:text-slate-900"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-xs font-medium whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="no-print h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-xs sm:text-sm text-slate-500 truncate">
              <span>HelpHive Support Automation</span>
              <span className="mx-2">/</span>
              <span className="font-semibold text-slate-900">{currentNav?.label}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={zipDownloading || folders.length === 0}
            onClick={handleDownloadZip}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{zipDownloading ? 'Packaging...' : 'Download Full Code (.zip)'}</span>
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          {loadingData ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Loading HelpHive Case Study 88 workspace and 11 deliverable folders...
            </div>
          ) : loadError ? (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
              {loadError}
            </div>
          ) : (
            <>
              {activeSection === 'workbench' && (
                <TriageWorkbench
                  dataset={dataset}
                  ticketsLog={ticketsLog}
                  auditLog={auditLog}
                  onTicketProcessed={handleTicketProcessed}
                  onHumanDecision={handleHumanDecision}
                  onClearLogs={handleClearLogs}
                />
              )}
              {activeSection === 'workflow' && <WorkflowAndCanvas />}
              {activeSection === 'evaluation' && (
                <EvaluationLab dataset={dataset} knowledgeBase={knowledgeBase} />
              )}
              {activeSection === 'stopwatch' && (
                <StopwatchLab dataset={dataset} knowledgeBase={knowledgeBase} />
              )}
              {activeSection === 'deliverables' && (
                <DeliverablesExplorer folders={folders} />
              )}
              {activeSection === 'report' && <ReportAndSlides />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

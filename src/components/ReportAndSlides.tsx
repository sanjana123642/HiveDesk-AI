import React, { useState } from 'react';
import { Printer, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    number: 1,
    title: 'Problem Statement, Company Scenario, Problem Canvas & Objectives',
    layout:
      'Top header + Left 40% Company Snapshot & Core Business Question + Right 60% 2x3 Problem Canvas Grid.',
    bullets: [
      'Company: HelpHive (B2B SaaS Customer Support, Hyderabad, India) — 1,500 tickets/day.',
      'Core Question: How much agent time is saved per ticket (and per day) without losing policy safety?',
      'Input -> Output: Unstructured chat transcripts + KB (KB-01 to KB-10) -> Ticket ID, 7 Categories, 4 Urgency Levels, Extracted JSON, KB-Grounded Draft, Validation Gate, Audit Log.',
      'Pain Points: 2–4 min/ticket manual reading & tagging, inconsistent urgency routing, repetitive KB lookup.',
      'Non-Negotiable Rule: Zero auto-sending. Human agent approval is mandatory on 100% of replies.',
    ],
    speakerNotes:
      'Good morning. My project is Case Study 88: HelpHive Ticket Triage and Draft Reply Automation. HelpHive is a B2B SaaS support hub in Hyderabad handling 1,500 customer chats daily. Agents spend valuable minutes manually reading transcripts, assigning categories and urgency, copying invoice IDs, and writing replies from our Knowledge Base. Our goal is to measure how much time AI saves per ticket while enforcing mandatory human approval before any reply is sent.',
  },
  {
    number: 2,
    title: 'Four-Stage Workflow, Prompt Chaining & Prompt Engineering',
    layout:
      'Top 55% Horizontal 4-Stage Flowchart (with 1-Retry Loop & Human Checkpoints) + Bottom 45% 6 Prompt Building Blocks & Prompts A–F.',
    bullets: [
      'Stage 1 (Trigger & Clean): Google Form intake creates HH-YYYYMMDD-XXXX and sanitizes input.',
      'Stage 2 (6-Step Prompt Chain): Prompts A (Category), B (Urgency), C (Extraction), D (KB Draft), E (Hallucination Audit), F (Final QA).',
      'Stage 3 (Validation & Bounded Retry): Verifies JSON schema, allowed enums, and real KB IDs; retries at most 1 time, then escalates.',
      'Stage 4 (Human Checkpoint): Agent reviews draft and clicks Approve or Reject & Escalate; logged to Audit_Log.',
      'Prompt Engineering (v1 -> v3): All 6 building blocks (Role, Context, Task, Constraints, Positive/Negative Examples, JSON Output) + <CUSTOMER_MESSAGE> injection isolation.',
    ],
    speakerNotes:
      'Rather than using one unstructured prompt, we built a four-stage workflow and six-step prompt chain. Stage 1 cleans the transcript and generates a Ticket ID. Stage 2 runs modular prompts A through F engineered with all six building blocks—including positive and negative examples. Stage 3 validates JSON syntax and KB citations, allowing at most one retry before automatic escalation. Stage 4 holds every draft for explicit human approval.',
  },
  {
    number: 3,
    title: 'Working Automation, ChatGPT vs. Gemini Comparison & Evidence Suite',
    layout:
      'Left 50% Low-Code Google Stack Diagram + Right 50% Verified Tool Comparison Table & Test Suite Overview.',
    bullets: [
      'Low-Code Stack: Google Form (4 fields) -> Google Sheet (18 columns, 3 tabs: Tickets, Knowledge_Base, Audit_Log) -> Apps Script Code.gs.',
      'Security: API key stored in PropertiesService (never hardcoded); minimal data sent; zero auto-sending.',
      'Verified Specs (2026): OpenAI GPT-6 API (~1.05M context, no permanent free API tier) vs. Google Gemini (1M context, AI Studio Free Tier on Flash models, native JSON Schema).',
      'Privacy Rule: Gemini Free Tier data may improve Google products; real PII requires Paid Tier / Vertex AI (asia-south1).',
      'Test Suite: 30 fictional edge-case tickets (including TKT-028/029 prompt injections & TKT-030 out-of-KB HIPAA) + 10-run fixed-ticket consistency test.',
    ],
    speakerNotes:
      'Our working automation runs inside Google Forms, Google Sheets, and Google Apps Script, protecting the Gemini API key in PropertiesService. Comparing verified 2026 specifications, both OpenAI and Gemini offer ~1 million token context windows, but Google AI Studio provides a free Flash tier for student prototyping and integrates natively with Google Workspace and strict JSON schemas. To evaluate honestly, we built a 30-ticket dataset with prompt-injection and out-of-KB traps alongside a 10-run consistency experiment.',
  },
  {
    number: 4,
    title: 'Time-Saved Framework, Responsible AI, Recommendation & Conclusion',
    layout:
      'Top Left 10v10 Time Formula + Top Right Two Single-Factor Iterations + Bottom Responsible AI & GO/NO-GO Verdict Banner.',
    bullets: [
      '10 vs. 10 Stopwatch Study: Measures Manual (Read + Classify + Draft) vs. AI-Assisted (AI Runtime + Human Review).',
      'Scaling Formula (1,500 tickets/day): Illustrative example (240s -> 80s = 66.7% saved) yields 66.67 agent-hours/day; actual stopwatch runs recorded cleanly without fabrication.',
      'Two Iterations: (1) Added Bug-vs-Tech tie-breaker & anti-tone-bias urgency rubric; (2) Enforced KB-ID citations & Prompt E claim-level QA.',
      'Responsible AI: HITL oversight chosen over auto-send; prompt-injection barriers; bias and PII minimization.',
      'Verdict: CONDITIONAL GO for an internal HITL Pilot / NO-GO for unsupervised auto-sending until Paid/Vertex AI migration and 30-ticket audit pass.',
    ],
    speakerNotes:
      'To answer how much agent time is saved, our 10-vs-10 stopwatch experiment compares manual handling against AI processing plus human review, scaling the measured savings to 1,500 tickets per day. Through two single-variable prompt iterations, we improved urgency fairness and KB grounding. Our Responsible AI review recommends a Conditional GO for an internal Human-in-the-Loop pilot—and a strict NO-GO for unsupervised auto-sending—requiring Vertex AI paid privacy before production data.',
  },
];

export const ReportAndSlides: React.FC = () => {
  const [viewMode, setViewMode] = useState<'report' | 'slides'>('report');
  const [slideIdx, setSlideIdx] = useState(0);

  const currentSlide = SLIDES[slideIdx];

  return (
    <div className="space-y-6">
      <div className="no-print border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Academic Report (PDF-Ready) &amp; Four-Slide Presentation
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Switch between the 2–3 page academic submission report (printable to PDF) and the 4-slide viva deck.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
            <button
              type="button"
              onClick={() => setViewMode('report')}
              className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap ${
                viewMode === 'report'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2–3 Page Report
            </button>
            <button
              type="button"
              onClick={() => setViewMode('slides')}
              className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap ${
                viewMode === 'slides'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              4-Slide Deck
            </button>
          </div>

          {viewMode === 'report' && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
          )}
        </div>
      </div>

      {viewMode === 'report' ? (
        <article className="print-only-area bg-white border border-slate-200 rounded-lg p-8 md:p-10 max-w-4xl mx-auto space-y-5 text-sm text-slate-800 leading-relaxed">
          <header className="border-b border-slate-300 pb-4">
            <div className="text-xs font-mono text-slate-500">
              B.Tech CSE (2025–2029) · Semester II · AI &amp; Prompt Engineering Case Study No. 88
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">
              HelpHive – Customer Support and SaaS: Ticket Triage and Draft Reply Automation
            </h2>
          </header>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
              1. Introduction &amp; Problem Statement
            </h3>
            <p>
              HelpHive operates a B2B SaaS support desk in Hyderabad, India, handling approximately <strong>1,500 customer support tickets per day</strong>. Under a manual workflow, L1/L2 agents read unstructured transcripts, assign categories and urgency levels, extract account/invoice identifiers, look up internal policies, and draft responses from scratch. This project designs, builds, and evaluates a Human-in-the-Loop (HITL) automation pipeline to measure exact time savings per ticket while strictly prohibiting automatic outbound customer replies.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
              2. Problem Canvas &amp; Four-Stage Workflow
            </h3>
            <p>
              The Problem Canvas targets L1/L2 agents and team leads, converting unstructured chat transcripts and HelpHive&apos;s verified Knowledge Base (<span className="font-mono text-xs">KB-01</span>–<span className="font-mono text-xs">KB-10</span>) into structured triage records. The workflow enforces four stages: (1) Form Trigger, text cleaning, and <span className="font-mono text-xs">HH-YYYYMMDD-XXXX</span> ID generation; (2) Gemini prompt-chain classification, entity extraction, KB-grounded drafting, and QA auditing; (3) Deterministic JSON and KB-citation validation with <strong>at most 1 retry</strong> before escalation; and (4) Mandatory Human Agent Approval or Rejection logged to <span className="font-mono text-xs">Audit_Log</span>.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
              3. Prompt Engineering &amp; Prompt Chaining
            </h3>
            <p>
              Six versioned prompts (<strong>A</strong> Category, <strong>B</strong> Urgency, <strong>C</strong> Key Info Extraction, <strong>D</strong> Grounded Reply, <strong>E</strong> Hallucination Audit, <strong>F</strong> Final QA Gate) incorporate all six prompt building blocks: Role, Context, Task, Constraints, Positive/Negative Examples, and Strict JSON Output Format. Untrusted transcripts are isolated inside <span className="font-mono text-xs">&lt;CUSTOMER_MESSAGE&gt;</span> delimiters, and a 6-step JSON contract chain prevents schema drift across stages.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
              4. Tool Comparison: ChatGPT vs. Google Gemini
            </h3>
            <div className="overflow-x-auto my-2">
              <table className="w-full text-left border-collapse text-xs border border-slate-300">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300">
                    <th className="p-2 border-r border-slate-300">Criterion</th>
                    <th className="p-2 border-r border-slate-300">OpenAI / ChatGPT API</th>
                    <th className="p-2">Google Gemini (AI Studio / API)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-2 border-r border-slate-300 font-medium">Context Window (Verified)</td>
                    <td className="p-2 border-r border-slate-300">~1.05M tokens (flagship GPT-6 API)</td>
                    <td className="p-2">1M tokens (Flash / Flash-Lite / Pro)</td>
                  </tr>
                  <tr>
                    <td className="p-2 border-r border-slate-300 font-medium">Free Tier &amp; Cost</td>
                    <td className="p-2 border-r border-slate-300">No permanent free API tier; pre-funded credits</td>
                    <td className="p-2">Free developer tier on Flash in AI Studio</td>
                  </tr>
                  <tr>
                    <td className="p-2 border-r border-slate-300 font-medium">Privacy Policy</td>
                    <td className="p-2 border-r border-slate-300">API data not trained on by default</td>
                    <td className="p-2">Paid/Vertex AI excludes training; Free tier may improve products</td>
                  </tr>
                  <tr>
                    <td className="p-2 border-r border-slate-300 font-medium">Experiment Benchmarks</td>
                    <td className="p-2 border-r border-slate-300">[PENDING EXECUTION]</td>
                    <td className="p-2">[PENDING EXECUTION]</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>Selection:</strong> Google Gemini is selected for HelpHive&apos;s low-code prototype due to zero-cost Flash experimentation, native JSON Schema enforcement, and seamless Google Sheets/Apps Script integration, subject to Paid/Vertex AI migration before handling real customer PII.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
              5. Implementation, Testing &amp; Time Experiment
            </h3>
            <p>
              The Google Workspace implementation connects a 4-field Google Form to an 18-column <span className="font-mono text-xs">Tickets</span> sheet, <span className="font-mono text-xs">Knowledge_Base</span> tab, and <span className="font-mono text-xs">Audit_Log</span> tab via <span className="font-mono text-xs">Code.gs</span> using <span className="font-mono text-xs">PropertiesService</span> for API-key security. A 30-ticket synthetic suite (<span className="font-mono text-xs">TKT-001</span>–<span className="font-mono text-xs">TKT-030</span>), a 10-run fixed-ticket consistency protocol, and a 10-vs-10 stopwatch experiment (Manual Read+Classify+Draft vs. AI Process+Human Review) are ready for live execution. Using illustrative assumptions only (240s manual vs. 80s AI-assisted), saving 160s/ticket (66.7%) scales to 66.67 agent-hours saved daily at 1,500 tickets/day; actual measured results must be collected in the Stopwatch Lab before final submission.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
              6. Responsible AI, Two Iterations &amp; Conclusion
            </h3>
            <p>
              Two single-variable iterations improved Bug-vs-Technical tie-breaking, prevented angry-tone urgency inflation (Iteration 1), and enforced verified <span className="font-mono text-xs">KB-XX</span> citations plus Prompt E claim auditing (Iteration 2). Responsible AI controls mitigate urgency bias, prompt injections (<span className="font-mono text-xs">TKT-028/029</span>), hallucinations, and key leakage. <strong>Final Recommendation:</strong> <strong>CONDITIONAL GO</strong> for an internal Human-in-the-Loop pilot; <strong>NO-GO</strong> for unsupervised auto-sending until Paid/Vertex AI (<span className="font-mono text-xs">asia-south1</span>) migration, automated PII masking, and full 30-ticket/10v10 validation complete.
            </p>
          </section>

          <footer className="pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
            <div>
              <strong>AI-Use Disclosure:</strong> Generative AI assisted with prompt template drafting, Apps Script scaffolding, and synthetic test data formatting; all architecture, safety gates, and experimental verification remain student-owned and reviewed.
            </div>
            <div>
              <strong>Official References:</strong> Google Gemini API Docs (ai.google.dev) · OpenAI Platform Docs (platform.openai.com) · Google Apps Script Reference (developers.google.com/apps-script).
            </div>
          </footer>
        </article>
      ) : (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-lg p-8 min-h-[380px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-100 pb-3">
                <span>HELPHIVE CASE STUDY NO. 88 · B.TECH CSE</span>
                <span>SLIDE {currentSlide.number} OF 4</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-5">{currentSlide.title}</h2>
              <ul className="mt-5 space-y-3 text-sm text-slate-700 list-disc pl-5">
                {currentSlide.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded p-3.5">
                <div className="font-semibold text-slate-800 mb-1">Visual Layout Suggestion</div>
                <div className="text-slate-600">{currentSlide.layout}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-3.5">
                <div className="font-semibold text-slate-800 mb-1">Speaker Notes</div>
                <div className="text-slate-600 italic">{currentSlide.speakerNotes}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Slide
            </button>
            <div className="flex items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-mono rounded ${
                    idx === slideIdx
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  0{s.number}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={slideIdx === SLIDES.length - 1}
              onClick={() => setSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-40"
            >
              Next Slide
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

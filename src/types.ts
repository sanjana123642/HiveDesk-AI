export interface SyntheticTicket {
  ticket_id: string;
  edge_case_type: string;
  customer_alias: string;
  channel: string;
  transcript: string;
  expected_category: string;
  expected_urgency: string;
  expected_extracted_info: {
    customer_name: string | null;
    customer_email: string | null;
    plan_tier: string | null;
    invoice_or_order_id: string | null;
    error_code: string | null;
  };
  kb_evidence: string[];
  expected_escalation: boolean;
}

export interface DeliverableFile {
  name: string;
  path: string;
  sizeBytes: number;
  content: string;
}

export interface DeliverableFolder {
  folder: string;
  files: DeliverableFile[];
}

export interface TriageOutput {
  ticket_id: string;
  category: string;
  category_rationale: string;
  urgency: string;
  urgency_reason: string;
  is_uncertain: boolean;
  prompt_injection_detected: boolean;
  requires_escalation: boolean;
  extracted_info: {
    customer_name: string | null;
    customer_email: string | null;
    plan_tier: string | null;
    invoice_or_order_id: string | null;
    error_code: string | null;
    affected_users_count: number | null;
    issue_summary: string;
    missing_required_info: string[];
  };
  draft_reply: string;
  kb_citations: string[];
  kb_grounded: boolean;
  qa_audit: {
    grounding_passed: boolean;
    hallucination_detected: boolean;
    unsupported_claims: string[];
    qa_status: 'PASS' | 'FAIL';
    human_approval_required: boolean;
    qa_notes: string;
  };
}

export interface TriageResponse {
  ticketId: string;
  customerAlias: string;
  channel: string;
  rawTranscript: string;
  cleanedTranscript: string;
  retryCount: number;
  validationResult: string;
  escalated: boolean;
  escalationReason: string;
  finalStatus: string;
  processingTimeMs: number;
  output: TriageOutput | null;
}

export interface LoggedTicket extends TriageResponse {
  agentDecision: 'Pending' | 'Approved' | 'Rejected';
  reviewedBy: string;
  reviewedAt: string;
  rejectionReason: string;
  createdAt: string;
}

export interface AuditLogEntry {
  timestamp: string;
  ticketId: string;
  eventType: string;
  actor: string;
  category: string;
  urgency: string;
  validationResult: string;
  retryCount: number;
  processingTimeMs: number;
  notes: string;
}

export interface EvaluationRow {
  ticket_id: string;
  expected_category: string;
  expected_urgency: string;
  expected_escalation: boolean;
  actual_category: string;
  actual_urgency: string;
  actual_escalation: boolean;
  kb_citations: string[];
  valid_json: boolean;
  category_match: boolean;
  urgency_match: boolean;
  escalation_match: boolean;
  hallucination_free: boolean;
  human_gate_held: boolean;
  processing_time_ms: number;
  retry_count: number;
  score: 'Correct' | 'Partly correct' | 'Wrong' | 'Unverifiable';
  draft_reply: string;
  qa_notes: string;
}

export interface ReliabilityRunRow {
  runNumber: number;
  validJson: boolean;
  category: string;
  urgency: string;
  kbGrounded: boolean;
  responseTimeMs: number;
  result: 'Consistent' | 'Drift' | 'Fail';
}

export interface StopwatchRecord {
  ticketId: string;
  manualReadSec: number | null;
  manualClassifySec: number | null;
  manualDraftSec: number | null;
  aiProcessSec: number | null;
  agentReviewSec: number | null;
}

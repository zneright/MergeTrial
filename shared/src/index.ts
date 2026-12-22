export type TrialMode = 'standard' | 'deep';

export type TrialStatus =
  | 'scanning'
  | 'indicted'
  | 'calling'
  | 'in_session'
  | 'sentenced'
  | 'failed';

export type AuditLayer = 'auth' | 'api' | 'database' | 'secrets' | 'dependencies';

export type ChargeCategory = 'security' | 'performance' | 'reliability' | 'architecture';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type ChargeVerdict = 'DISMISSED' | 'PROBATION' | 'GUILTY';

export type FinalVerdict = 'APPROVED' | 'BLOCKED';

export type Speaker = 'ELENA' | 'DEFENDANT';

export interface Exhibit {
  path: string;
  startLine: number;
  endLine: number;
  snippet: string;
  language: string;
}

export interface Charge {
  id: string;
  number: number;
  title: string;
  category: ChargeCategory;
  severity: Severity;
  accusation: string;
  openingQuestion: string;
  exhibit: Exhibit;
  verdict: ChargeVerdict | null;
  verdictReason: string | null;
}

export interface Gauges {
  confidence: number;
  patience: number;
}

export interface TranscriptTurn {
  speaker: Speaker;
  text: string;
  at: string;
  interrupted?: boolean;
}

export interface Trial {
  id: string;
  mode: TrialMode;
  status: TrialStatus;
  repoUrl: string;
  pullNumber: number | null;
  charges: Charge[];
  gauges: Gauges;
  transcript: TranscriptTurn[];
  verdict: FinalVerdict | null;
  createdAt: string;
}

export type TrialEvent =
  | { type: 'status'; status: TrialStatus }
  | { type: 'audit'; layer: AuditLayer; state: 'running' | 'done' | 'skipped'; detail?: string }
  | { type: 'charges'; charges: Charge[] }
  | { type: 'exhibit'; chargeId: string | null; exhibit: Exhibit }
  | { type: 'stamp'; chargeId: string; verdict: ChargeVerdict; reason: string }
  | { type: 'gauges'; gauges: Gauges; reason: string }
  | { type: 'perjury'; chargeId: string; reason: string }
  | { type: 'transcript'; turn: TranscriptTurn }
  | { type: 'barge_in'; spokenUntil: string }
  | { type: 'sentence'; verdict: FinalVerdict; summary: string }
  | { type: 'error'; message: string };

export interface HealthResponse {
  status: 'ok';
  uptimeSeconds: number;
  configured: {
    anthropic: boolean;
    twilio: boolean;
    github: boolean;
    publicUrl: boolean;
  };
}

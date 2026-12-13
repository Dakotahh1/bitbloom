// Shapes shared by the C and Python runtimes and the judge.

export type Severity = 'error' | 'warning' | 'note';

export interface Diagnostic {
  line: number;
  col: number;
  severity: Severity;
  /** Original compiler/interpreter message. */
  raw: string;
  /** Short explanation in Spanish. */
  message: string;
  /** Extra advice, when we have it. */
  tip?: string;
  notes: Diagnostic[];
}

export interface Echo {
  /** Index in stdout where the program read this line. */
  at: number;
  text: string;
}

/** A chart the program showed (plt.show(), p.show()) or an image it saved. */
export interface Figure {
  /** Index in stdout where the program showed it. */
  at: number;
  /** The PNG as a data URL. */
  src: string;
  /** Size to show it at, in CSS pixels. */
  width: number;
  height: number;
  /** File name, when the program saved the image instead of showing it. */
  name?: string;
  /** The chart's title, for people who cannot see it. */
  title?: string;
}

export type RunStatus =
  'ok' | 'compile-error' | 'runtime-error' | 'timeout' | 'output-limit' | 'stopped' | 'internal-error';

export interface RunError {
  title: string;
  detail: string;
  line?: number;
  raw: string;
}

export interface RunOutcome {
  status: RunStatus;
  stdout: string;
  stderr: string;
  echoes: Echo[];
  /** Index in stdout where the program first asked for input that was not there, or -1. */
  eofAt: number;
  exitCode: number | null;
  diagnostics: Diagnostic[];
  error?: RunError;
  files: Record<string, string>;
  figures: Figure[];
  ms: number;
}

export interface RunOptions {
  input?: string;
  files?: Record<string, string>;
  timeoutMs?: number;
  /** Judge mode: input is handed out token by token so prompts can be detected. */
  judge?: boolean;
  /** Live output while the program runs. */
  onOutput?: (chunk: string) => void;
  /** Libraries being downloaded, or imported for the first time, before the program starts. */
  onPackages?: (names: string[], step: 'download' | 'import') => void;
}

export interface RuntimeState {
  phase: 'idle' | 'loading' | 'ready' | 'error';
  /** 0..1 while downloading, -1 when the progress is unknown. */
  progress: number;
  message: string;
}

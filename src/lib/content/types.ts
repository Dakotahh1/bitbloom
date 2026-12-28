// Shapes of the course content generated from /content by scripts/content/build.mjs.

/** A world: a course with its own content, progress and colors. */
export type LangId = 'c' | 'python' | 'java' | 'datos' | 'estructuras' | 'algoritmos';
/** The engine that runs a world's code. Several worlds may share one. */
export type RuntimeId = 'c' | 'python' | 'java';
export type Difficulty = 'facil' | 'media' | 'dificil';

export interface TestCase {
  name: string;
  input: string;
  expected: string;
  hidden?: boolean;
  /** Files available to the program before it runs (e.g. for fopen/open exercises). */
  files?: Record<string, string>;
  /** Files the program must create; their content is compared too. */
  expectedFiles?: Record<string, string>;
  /** Charts the program must show at least (data world). */
  figures?: number;
}

export interface Hint {
  /** Number of failed checks after which the hint becomes available. */
  after: number;
  html: string;
}

/** A quick question with its options. */
export interface QuizData {
  question: string;
  options: string[];
  /** Position of the right option, counting from 0. */
  answer: number;
  explain?: string;
}

/** An idea Pip stops at while you read a lesson, perhaps with a question about it. */
export interface MomentData extends Partial<QuizData> {
  /** Ready to be shown, in HTML. */
  idea: string;
}

/** What Pip uses to help with an exercise. */
export interface ExerciseHelp {
  /** The plan in words, without code (HTML). */
  steps: string[];
  /** The detail of the statement that is easiest to miss (HTML). */
  watch: string;
  /** Position of the visible test to solve by hand. */
  case?: number;
  /** A question about the statement, for the exercises no test can be solved by hand. */
  quiz?: QuizData;
}

/** A question students ask about a topic, with its answer. */
export interface Doubt {
  id: string;
  topicId: string;
  question: string;
  /** Other ways of asking it; only the search uses them. */
  also: string[];
  /** The answer (HTML). */
  html: string;
  /** Where the lesson explains it. */
  lessonId: string;
  /** Id of the heading inside the lesson. */
  section?: string;
}

export interface LessonMeta {
  id: string;
  title: string;
  topicId: string;
  minutes: number;
}

export interface Lesson extends LessonMeta {
  html: string;
  /** Plain text used by the material search. */
  text: string;
}

export interface ExerciseMeta {
  id: string;
  title: string;
  topicId: string;
  moduleId: string;
  difficulty: Difficulty;
  minutes: number;
  xp: number;
  tags: string[];
  summary: string;
}

export interface Exercise extends ExerciseMeta {
  statementHtml: string;
  template: string;
  solution: string;
  explanationHtml: string;
  hints: Hint[];
  tests: TestCase[];
  timeoutMs: number;
  /** How output is compared: exact (default, prompts ignored), tokens or numbers. */
  check: 'exact' | 'tokens' | 'numbers';
  /** Rules of restrictions.js this exercise may break, because its statement asks for it. */
  allow?: string[];
  /** Rules of restrictions.js this exercise enforces even where the course allows them. */
  forbid?: string[];
  /** Challenges have none. */
  help?: ExerciseHelp;
}

export interface TopicMeta {
  id: string;
  moduleId: string;
  title: string;
  summary: string;
  icon: string;
  lessons: LessonMeta[];
  exercises: string[];
}

export interface ModuleMeta {
  id: string;
  title: string;
  summary: string;
  topics: TopicMeta[];
}

export interface ChallengeMeta {
  id: string;
  title: string;
  description: string;
  moduleId: string;
  kind: 'control' | 'certamen' | 'reto';
  timeLimitMin: number;
  difficulty: Difficulty;
  exercises: string[];
}

export interface GameSnippet {
  id: string;
  code: string;
  /** Output Rush: options and the index of the right one. */
  options?: string[];
  answer?: number;
  /** Bug Hunt: 1-based line with the bug, the corrected line and why. */
  bugLine?: number;
  fix?: string;
  explain?: string;
  /** Parsons: the solution lines in order (code is joined lines). */
  lines?: string[];
  /** Parsons: groups of 1-based lines that may appear in any order among themselves. */
  swap?: number[][];
  prompt?: string;
  /** Input used when the content checker runs the snippet. */
  input?: string;
  level?: 1 | 2 | 3;
  /** Traza: the exact output to type. Completa: what the program prints once filled in. */
  output?: string;
}

/** Parejas: an expression and the value it prints. */
export interface GamePair {
  id: string;
  level?: 1 | 2 | 3;
  expr: string;
  /** What printing the expression shows. */
  value: string;
  /** C only: the printf format the value is printed with, when it is not %d. */
  fmt?: string;
}

export interface GamesData {
  outputRush: GameSnippet[];
  bugHunt: GameSnippet[];
  parsons: GameSnippet[];
  typing: GameSnippet[];
  trace: GameSnippet[];
  fill: GameSnippet[];
  pairs: GamePair[];
  /** Code shown above the boards of a level ("1" to "3"); its expressions use it. */
  pairsContext?: Record<string, string>;
}

export interface CourseIndex {
  lang: LangId;
  title: string;
  course: string;
  modules: ModuleMeta[];
  exercises: Record<string, ExerciseMeta>;
  challenges: ChallengeMeta[];
  /** topic id that contains each exercise (used to lazy-load the right chunk) */
  exerciseTopic: Record<string, string>;
  counts: { lessons: number; exercises: number; challenges: number };
}

export interface TopicBundle {
  topicId: string;
  lessons: Lesson[];
  exercises: Exercise[];
}

import { lsGet, lsSet, plain } from './persist';

export type ThemeId = 'auto' | 'noche' | 'dia' | 'contraste' | 'neon' | 'bosque';
export type CodeFont = 'atkinson' | 'recursive' | 'casual' | 'monocraft' | 'system';
export type Personality = 'tranquilo' | 'entusiasta' | 'bromista';
/**
 * When Pip talks without being asked: never ('nunca'), only for things that matter
 * ('poco', the default) or also small talk now and then ('normal').
 */
export type Chattiness = 'nunca' | 'poco' | 'normal';

export interface Settings {
  version: 2;
  theme: ThemeId;
  uiScale: number;
  density: 'comfortable' | 'compact';
  motion: 'auto' | 'full' | 'reduced';
  texture: boolean;
  sound: boolean;
  volume: number;
  editor: {
    font: CodeFont;
    fontSize: number;
    lineHeight: number;
    tabSize: 2 | 4;
    wrap: boolean;
    lineNumbers: boolean;
    autoClose: boolean;
    highlightLine: boolean;
    liveCheck: boolean;
    ligatures: boolean;
  };
  companion: {
    enabled: boolean;
    name: string;
    body: string;
    leaf: string;
    accessory: string;
    personality: Personality;
    chattiness: Chattiness;
    side: 'right' | 'left';
    /** Small, peeking version of the companion that stays out of the way. */
    mini: boolean;
    /** Pip walks around, peeks in from the edges and hops onto cards now and then. */
    roam: boolean;
  };
  learning: {
    dailyGoal: number;
    hintsAfter: number;
    solutionPolicy: 'aprobado' | 'intentos' | 'siempre';
    breakReminderMin: number;
  };
  profile: {
    name: string;
    onboarded: boolean;
    /** Saw the guided tour, or chose to skip it. */
    toured: boolean;
    createdAt: string;
  };
}

export const defaultSettings = (): Settings => ({
  version: 2,
  theme: 'auto',
  uiScale: 1,
  density: 'comfortable',
  motion: 'auto',
  texture: false,
  sound: true,
  volume: 0.7,
  editor: {
    font: 'atkinson',
    fontSize: 15,
    lineHeight: 1.6,
    tabSize: 4,
    wrap: false,
    lineNumbers: true,
    autoClose: true,
    highlightLine: true,
    liveCheck: true,
    ligatures: false,
  },
  companion: {
    enabled: true,
    name: 'Pip',
    body: 'lima',
    leaf: 'hoja',
    accessory: 'ninguno',
    personality: 'entusiasta',
    chattiness: 'poco',
    side: 'right',
    mini: false,
    roam: true,
  },
  learning: {
    dailyGoal: 40,
    hintsAfter: 2,
    solutionPolicy: 'aprobado',
    breakReminderMin: 50,
  },
  profile: {
    name: '',
    onboarded: false,
    toured: false,
    createdAt: new Date().toISOString(),
  },
});

/** Settings of Pip's voice, removed in 1.2: dropped from saved settings. */
const VOICE_KEYS = ['voice', 'timbre', 'pitch', 'speed'];

function merge(base: Settings, saved: Partial<Settings> | null): Settings {
  if (!saved) return base;
  const s: Settings = {
    ...base,
    ...saved,
    version: base.version,
    editor: { ...base.editor, ...saved.editor },
    companion: { ...base.companion, ...saved.companion },
    learning: { ...base.learning, ...saved.learning },
    profile: { ...base.profile, ...saved.profile },
  };
  for (const k of VOICE_KEYS) delete (s.companion as Record<string, unknown>)[k];
  // Until 1.2 Pip chatted by default ('normal') and there was a 'mucho'. People found it too
  // talkative, so the old default becomes the quiet one and 'mucho' the chatty one.
  if ((saved.version ?? 1) < 2) {
    const old = String(saved.companion?.chattiness ?? 'normal');
    s.companion.chattiness = old === 'mucho' ? 'normal' : 'poco';
    // Recursive Mono was the default code font: move people on the old default to the new one.
    if (saved.editor?.font === 'recursive') s.editor.font = 'atkinson';
    // The dotted background was on by default and people found the screens too busy.
    s.texture = false;
  }
  if (!['nunca', 'poco', 'normal'].includes(s.companion.chattiness)) s.companion.chattiness = 'poco';
  // Early builds stored the daily goal in exercises; it is XP now.
  if (s.learning.dailyGoal < 10) s.learning.dailyGoal = base.learning.dailyGoal;
  // JetBrains Mono was the code font in 1.0 and Recursive Mono in 1.1; the default is Atkinson
  // Hyperlegible Mono now, and Recursive stays as a choice.
  if (!['atkinson', 'recursive', 'casual', 'monocraft', 'system'].includes(s.editor.font))
    s.editor.font = 'atkinson';
  if (!['tranquilo', 'entusiasta', 'bromista'].includes(s.companion.personality))
    s.companion.personality = 'entusiasta';
  return s;
}

export const settings = $state<Settings>(
  merge(defaultSettings(), lsGet<Partial<Settings> | null>('settings', null)),
);

const CODE_FONTS: Record<CodeFont, string> = {
  atkinson: "'Atkinson Hyperlegible Mono', 'Cascadia Code', ui-monospace, monospace",
  recursive: "'Recursive Mono', 'Cascadia Code', ui-monospace, monospace",
  casual: "'Recursive Mono Casual', 'Recursive Mono', ui-monospace, monospace",
  monocraft: "'Monocraft', 'Recursive Mono', monospace",
  system: "ui-monospace, 'Cascadia Code', Consolas, monospace",
};

const darkQuery = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

export function resolvedTheme(theme: ThemeId = settings.theme): Exclude<ThemeId, 'auto'> {
  if (theme !== 'auto') return theme;
  return darkQuery && !darkQuery.matches ? 'dia' : 'noche';
}

export function applySettings(s: Settings = settings) {
  const root = document.documentElement;
  const theme = resolvedTheme(s.theme);
  root.dataset.theme = theme;
  root.dataset.density = s.density;
  root.dataset.texture = s.texture ? 'on' : 'off';
  root.dataset.ligatures = s.editor.ligatures ? 'on' : 'off';
  if (s.motion === 'auto') delete root.dataset.motion;
  else root.dataset.motion = s.motion;
  root.style.setProperty('--ui-scale', String(s.uiScale));
  root.style.setProperty('--code-size', `${s.editor.fontSize}px`);
  root.style.setProperty('--code-line-height', String(s.editor.lineHeight));
  root.style.setProperty('--font-code', CODE_FONTS[s.editor.font]);
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim() || '#0b1015');
}

export function reducedMotion(): boolean {
  if (settings.motion === 'reduced') return true;
  if (settings.motion === 'full') return false;
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function resetSettings() {
  const keepProfile = settings.profile;
  Object.assign(settings, defaultSettings(), { profile: keepProfile });
}

/** Starts persisting and applying settings. Call once from the root component. */
export function initSettings() {
  $effect(() => {
    const snapshot = plain(settings);
    lsSet('settings', snapshot);
    applySettings(snapshot);
  });
  darkQuery?.addEventListener('change', () => applySettings());
}

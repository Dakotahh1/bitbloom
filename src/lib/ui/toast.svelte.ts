import type { IconName } from '$lib/icons';

export type ToastTone = 'neutral' | 'success' | 'danger' | 'warning' | 'info' | 'reward';

export interface ToastAction {
  label: string;
  run: () => void;
}

export interface Toast {
  id: number;
  title: string;
  message?: string;
  tone: ToastTone;
  icon?: IconName;
  /** Milliseconds on screen; 0 keeps it until the user closes it. */
  duration: number;
  action?: ToastAction;
}

let nextId = 1;

export const toasts = $state<Toast[]>([]);

export function toast(
  input: Omit<Toast, 'id' | 'tone' | 'duration'> & { tone?: ToastTone; duration?: number },
) {
  const t: Toast = { id: nextId++, tone: 'neutral', duration: 3800, ...input };
  toasts.push(t);
  if (toasts.length > 4) toasts.splice(0, toasts.length - 4);
  if (t.duration > 0) setTimeout(() => dismiss(t.id), t.duration);
  return t.id;
}

export function dismiss(id: number) {
  const i = toasts.findIndex((t) => t.id === id);
  if (i >= 0) toasts.splice(i, 1);
}

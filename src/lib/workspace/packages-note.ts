/** What Python is doing before the program starts, while it fetches or loads the libraries. */
export interface PackagesStatus {
  names: string[];
  step: 'download' | 'import';
}

const list = (names: string[]) =>
  names.length > 1 ? `${names.slice(0, -1).join(', ')} y ${names.at(-1)}` : (names[0] ?? '');

export function packagesNote(s: PackagesStatus): string {
  return s.step === 'download'
    ? `Descargando ${list(s.names)}. Solo pasa la primera vez que usas cada librería.`
    : `Cargando ${list(s.names)}…`;
}

/** Folds a new message into the status: downloads add up, the import step replaces them. */
export function nextStatus(prev: PackagesStatus | null, names: string[], step: PackagesStatus['step']) {
  if (prev && prev.step === step) return { step, names: [...new Set([...prev.names, ...names])] };
  return { step, names };
}

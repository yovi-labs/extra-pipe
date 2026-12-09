// Replaced by the Angular build: `false` (and tree-shaken) in production.
declare const ngDevMode: boolean | object | null | undefined;
const reported = new Set<string>();
/** Dev-mode only, once per distinct message. Never called for null/undefined input. */
export function warnInvalid(owner: string, reason: string): void {
  if (typeof ngDevMode === 'undefined' || !ngDevMode) return;
  const message = `[extra-pipe] ${owner}: ${reason}`;
  if (reported.has(message)) return;
  reported.add(message);
  console.warn(message);
}
/** Test hook: forget reported messages so a warning can be asserted again. */
export function resetDiagnostics(): void {
  reported.clear();
}

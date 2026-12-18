import type { StartupTiming } from '../../../../apps/desktop/src/startupPresentation';

export function hasStartupShell() {
  return Boolean(window.__meagentStartupUpdate && document.getElementById('startup'));
}

export function updateStartupShell(state: StartupTiming, language: string, leaving: boolean) {
  const element = document.getElementById('startup');
  if (!element || !window.__meagentStartupUpdate) return;
  element.style.visibility = 'visible';
  window.__meagentStartupUpdate({ ...state, language, leaving });
}

export function hideStartupShell() {
  const element = document.getElementById('startup');
  if (element) element.style.visibility = 'hidden';
}

export function releaseStartupShell() {
  window.__meagentStartupCleanup?.();
  document.getElementById('meagent-startup-shell')?.remove();
  delete window.__meagentStartupCleanup;
  delete window.__meagentStartupUpdate;
}

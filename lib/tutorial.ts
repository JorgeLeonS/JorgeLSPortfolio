/**
 * Tutorial prompt state. Each prompt is shown once per visitor (localStorage), stays up for the
 * current visit until it's dismissed or the visitor performs the action, and never shows again.
 */
const KEY = (id: string) => `jols:tutorial:${id}`;
const listeners = new Set<() => void>();
const shownThisVisit = new Set<string>();
const finishedThisVisit = new Set<string>();
let version = 0;

function stored(id: string): boolean {
  try {
    return localStorage.getItem(KEY(id)) !== null;
  } catch {
    return true; // storage blocked: don't nag
  }
}

function emit() {
  version++;
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getVersion = () => version;

/** Should this prompt be on screen right now? */
export function isPending(id: string): boolean {
  if (finishedThisVisit.has(id)) return false;
  return shownThisVisit.has(id) || !stored(id);
}

/** Has this prompt been completed or seen on an earlier visit? */
export function isFinished(id: string): boolean {
  return finishedThisVisit.has(id) || (stored(id) && !shownThisVisit.has(id));
}

export function markShown(id: string) {
  if (shownThisVisit.has(id)) return;
  shownThisVisit.add(id);
  try {
    localStorage.setItem(KEY(id), "seen");
  } catch {
    /* ignore */
  }
}

/** Call when the visitor performs the action a prompt teaches, or dismisses it. */
export function completeTutorial(id: string) {
  if (finishedThisVisit.has(id)) return;
  finishedThisVisit.add(id);
  try {
    localStorage.setItem(KEY(id), "done");
  } catch {
    /* ignore */
  }
  emit();
}

/** localStorage key set to `off` when the visitor turns shortcuts off. */
const STORAGE_KEY = 'prtfo-shortcuts';

/** Tells {@link subscribeShortcuts} listeners on this page of a change. */
const CHANGE_EVENT = 'prtfo-shortcuts-change';

/**
 * Inline script that restores the choice before first paint, so the key
 * hints in the nav don't flash. Must stay dependency-free.
 */
export const shortcutsInitScript = `try{if(localStorage.getItem('${STORAGE_KEY}')==='off')document.documentElement.dataset.shortcuts='off'}catch(e){}`;

/** Whether single-key shortcuts are on (`<html data-shortcuts>`). */
export function shortcutsEnabled() {
  return document.documentElement.dataset.shortcuts !== 'off';
}

/** Turns shortcuts on or off, and remembers it. */
export function setShortcuts(on: boolean) {
  const root = document.documentElement;
  if (on) delete root.dataset.shortcuts;
  else root.dataset.shortcuts = 'off';
  try {
    if (on) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, 'off');
  } catch {
    // Still applies for this page view.
  }
  dispatchEvent(new Event(CHANGE_EVENT));
}

/** Calls back on every change, for `useSyncExternalStore`. */
export function subscribeShortcuts(onChange: () => void) {
  addEventListener(CHANGE_EVENT, onChange);
  return () => removeEventListener(CHANGE_EVENT, onChange);
}

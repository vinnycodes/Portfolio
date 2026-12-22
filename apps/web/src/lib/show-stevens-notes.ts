/**
 * "Show me StevensNotes": a suggestion in the chats that, instead of
 * asking, takes the visitor to the Monday brief's Ship step, where
 * StevensNotes runs live. Sent as a window event, so the chats don't need
 * to know where the brief is or how it picks a step.
 *
 * @see components/ask/AskProvider.tsx for when it's offered
 * @see components/sections/Brief/MondayBrief.tsx for where it goes
 */

export const SHOW_STEVENS_NOTES = 'Show me StevensNotes';

const EVENT = 'show-stevens-notes';

export function showStevensNotes() {
  window.dispatchEvent(new Event(EVENT));
}

/** Calls `handler` each time it's asked for; returns the way to stop. */
export function onShowStevensNotes(handler: () => void) {
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

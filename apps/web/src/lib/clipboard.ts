/**
 * Copies text to the clipboard. Tries the Clipboard API first, then the
 * legacy `execCommand('copy')` on a hidden textarea (older Safari, http
 * origins).
 *
 * @returns `false` when both methods are blocked, so the caller can fall
 * back (the email links open the mail app instead).
 * @see components/ui/ContactMenu/index.tsx
 * @see components/layout/Footer/EmailLink.tsx
 */
export async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.style.cssText = 'position:fixed;opacity:0';
    document.body.append(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  }
}

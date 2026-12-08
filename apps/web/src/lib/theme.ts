/** Color themes. The dark palette applies when `<html data-theme="dark">`. */
export type Theme = 'light' | 'dark';

/** localStorage key holding the visitor's explicit theme choice. */
export const THEME_STORAGE_KEY = 'prtfo-theme';

/**
 * Inline script that restores a saved dark choice before first paint, so the
 * wrong theme never flashes. Without a saved choice the site stays light
 * (the `:root` palette), regardless of the OS preference.
 * Must stay dependency-free: it runs before React and any bundle.
 */
export const themeInitScript = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

/** Theme currently applied to the document. */
export function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/** Apply a theme and remember it. Storage failures (private mode) are ignored. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Theme still applies for this page view.
  }
}

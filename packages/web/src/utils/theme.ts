import type { depot } from '@depot/core';
import { MATERIAL } from '@/constants/settings';

export const THEME_STORAGE_KEY = 'depot-theme';

/**
 * Applies the resolved theme as a `.dark` class on <html> and mirrors the
 * choice to localStorage so the inline script in index.html can restore it
 * synchronously on the next load (settings themselves live in IndexedDB,
 * which resolves too late to avoid a flash).
 */
export const applyTheme = (theme: depot.Theme) => {
  const isDark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  document.documentElement.classList.toggle('dark', isDark);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', isDark ? '#16141b' : '#faf8ff');

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // private mode / storage disabled — the class is still applied for this session
  }
};

/** Common to the app, the studio samples and dialogs rendered in the top layer. */
export const applyAppearance = (appearance: depot.Appearance) => {
  const root = document.documentElement;
  const { accent, tint, radius, scale, ...elements } = appearance;
  root.style.setProperty('--seed', accent);
  root.style.setProperty('--tint', `${tint}%`);
  root.style.setProperty('--corner', `${radius}px`);
  root.style.fontSize = `${scale}%`;
  for (const [key, value] of Object.entries(elements)) {
    if (Object.hasOwn(MATERIAL, key)) root.dataset[key] = value;
  }
};

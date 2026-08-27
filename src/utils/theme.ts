export type Theme = 'paper' | 'slate';

const THEME_KEY = 'portfolio_theme_mode';

export function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'paper';
  const saved = localStorage.getItem(THEME_KEY) as Theme | null;
  if (saved === 'paper' || saved === 'slate') return saved;
  return 'paper'; // Default to the vintage drafting paper theme
}

export function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'slate') {
    root.classList.add('dark');
    root.classList.remove('paper');
    root.setAttribute('data-theme', 'slate');
  } else {
    root.classList.remove('dark');
    root.classList.add('paper');
    root.setAttribute('data-theme', 'paper');
  }
  localStorage.setItem(THEME_KEY, theme);
  window.dispatchEvent(new CustomEvent('theme-changed', { detail: { theme } }));
}

export function toggleTheme(): Theme {
  const current = (localStorage.getItem(THEME_KEY) as Theme) || 'paper';
  const next: Theme = current === 'paper' ? 'slate' : 'paper';
  applyTheme(next);
  return next;
}

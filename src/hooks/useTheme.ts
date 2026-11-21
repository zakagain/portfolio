import { useCallback, useState } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'portfolio-theme'
const THEME_COLOR: Record<Theme, string> = {
  dark: '#050505',
  light: '#a9d4ff',
}

function getCurrentTheme(): Theme {
  if (typeof document === 'undefined') {
    return 'dark'
  }
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
  metas.forEach((meta) => {
    meta.content = THEME_COLOR[theme]
  })
}

/**
 * Reads and flips the `data-theme` attribute on <html>. The attribute itself is
 * applied before first paint by a blocking script in index.html; this hook
 * mirrors it for React and persists explicit user choices.
 */
export function useTheme() {
  // Initialise from the attribute the inline script set. The prerendered HTML
  // renders identically either way: nothing in the toggle's markup depends on
  // the theme (icons swap in CSS).
  const [theme, setTheme] = useState<Theme>(getCurrentTheme)

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark'
      applyTheme(next)
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* Private mode / quota: the toggle still works for this session. */
      }
      return next
    })
  }, [])

  return { theme, toggle }
}

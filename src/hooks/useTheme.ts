import { useCallback, useState } from 'react'

export type Theme = 'dark' | 'light'

/** Where the switch was pressed, in viewport pixels: the centre of the toggle. */
export type ThemeOrigin = { x: number; y: number }

const STORAGE_KEY = 'portfolio-theme'
const THEME_COLOR: Record<Theme, string> = {
  dark: '#050505',
  light: '#faf8f5',
}

/** How long the fallback colour sweep lasts — a little past the transition. */
const SWEEP_MS = 400

type ViewTransitionLike = {
  ready: Promise<void>
  finished: Promise<void>
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike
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

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Reads and flips the `data-theme` attribute on <html>. The attribute itself is
 * applied before first paint by a blocking script in index.html; this hook
 * mirrors it for React and persists explicit user choices.
 */
export function useTheme() {
  // Initialise from the attribute the inline script set. The prerendered HTML
  // renders identically either way: nothing in the toggle's markup depends on
  // the theme (both icons render, CSS cross-fades them).
  const [theme, setTheme] = useState<Theme>(getCurrentTheme)

  const toggle = useCallback((origin?: ThemeOrigin) => {
    const next: Theme = getCurrentTheme() === 'dark' ? 'light' : 'dark'

    const commit = () => {
      setTheme(next)
      applyTheme(next)
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* Private mode / quota: the toggle still works for this session. */
      }
    }

    const reduced = prefersReducedMotion()
    const doc = document as DocumentWithViewTransition

    // No View Transitions, or reduced motion asked for: swap at once and let
    // the CSS colour sweep carry the change if motion is allowed at all.
    if (!doc.startViewTransition || reduced) {
      if (!reduced) {
        const root = document.documentElement
        root.classList.add('is-theme-switching')
        window.setTimeout(() => root.classList.remove('is-theme-switching'), SWEEP_MS)
      }
      commit()
      return
    }

    const x = origin?.x ?? window.innerWidth - 32
    const y = origin?.y ?? 32
    // Big enough to reach the furthest corner from the button.
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    const transition = doc.startViewTransition(commit)

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 550,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        /* The transition was skipped or interrupted; the theme is still applied. */
      })
  }, [])

  return { theme, toggle }
}

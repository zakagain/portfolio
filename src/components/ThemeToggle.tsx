import type { MouseEvent } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { useTheme } from '../hooks/useTheme'

/**
 * Dark/light switch for the nav bar. Both icons are always rendered and CSS
 * swaps their visibility off the `data-theme` attribute on <html>, so the
 * prerendered markup is identical to the first client paint (no hydration
 * mismatch) and the correct icon shows even before React hydrates.
 */
export function ThemeToggle() {
  const { toggle } = useTheme()

  // The new theme wipes in from the centre of this button, whether it was
  // pressed with a pointer or reached with the keyboard.
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <GlassButton
      type="button"
      size="sm"
      material="tinted"
      className="theme-toggle w-8 !px-0 bg-[var(--surface)] text-[var(--fg)]"
      onClick={handleClick}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      {/* Sun: shown in dark mode, meaning "switch to light". */}
      <svg
        className="theme-toggle__icon theme-toggle__icon--sun"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" />
      </svg>
      {/* Moon: shown in light mode, meaning "switch to dark". */}
      <svg
        className="theme-toggle__icon theme-toggle__icon--moon"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M20.4 13.2A8.5 8.5 0 1 1 10.8 3.6a7 7 0 0 0 9.6 9.6Z" />
      </svg>
    </GlassButton>
  )
}

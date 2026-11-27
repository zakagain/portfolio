import { useState, useRef } from 'react'
import { createPortal } from 'react-dom'

/**
 * An email address rendered as a plain link (no mailto) that copies itself to
 * the clipboard. Clicking leaves the address untouched and shows a short-lived
 * "Copied" pill with a green check mark anchored near the cursor. The pill is
 * portaled to document.body so every instance is independent and never trapped
 * by a parent's stacking context.
 */
export function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  async function handleCopy(event: React.MouseEvent) {
    try {
      await navigator.clipboard.writeText(email)
      if (timer.current) clearTimeout(timer.current)
      setCopied(true)
      setPos({ x: event.clientX, y: event.clientY })
      timer.current = setTimeout(() => {
        setCopied(false)
        timer.current = null
      }, 1500)
    } catch {
      // Clipboard unavailable: nothing to fall back to.
    }
  }

  return (
    <>
      <button
        type="button"
        className="legal__email"
        onClick={handleCopy}
        aria-label="Copy email to clipboard"
      >
        {email}
      </button>
      {copied && pos && (
        createPortal(
          <div
            className="copy-pop"
            style={{ left: pos.x, top: pos.y - 26 }}
            role="status"
            aria-live="polite"
          >
            <svg
              className="copy-pop__check"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Copied</span>
          </div>,
          document.body,
        )
      )}
      <span aria-live="polite" className="sr-only">
        {copied ? `Copied ${email} to clipboard` : ''}
      </span>
    </>
  )
}

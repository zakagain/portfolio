import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  children?: ReactNode
  /** Optional blurb shown under the heading. */
  lede?: string
  /** Section index, set in mono above the title. */
  index?: string
}

/**
 * Heading block at the top of a standalone page: an index number, the title,
 * then an optional blurb.
 */
export function PageHeader({ title, lede, index }: PageHeaderProps) {
  return (
    <header className="page-header">
      {index ? <p className="page-header__index">{index}</p> : null}
      <h1 className="page-header__title">{title}</h1>
      {lede ? <p className="page-header__lede">{lede}</p> : null}
    </header>
  )
}

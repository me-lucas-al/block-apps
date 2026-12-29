import type { MouseEvent, ReactNode } from 'react'
import { isPlainLeftClick } from '../../routing/isPlainLeftClick'
import { navigateTo } from '../../routing/navigation'

type PageLinkProps = {
  readonly path: string
  readonly className?: string
  readonly children: ReactNode
}

export function PageLink({ path, className, children }: PageLinkProps) {
  const openPageWithoutReload = (event: MouseEvent) => {
    if (!isPlainLeftClick(event)) return
    event.preventDefault()
    navigateTo(path)
  }

  return (
    <a href={path} className={className} onClick={openPageWithoutReload}>
      {children}
    </a>
  )
}

import { useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { POPUP_SECTIONS, type PopupSection } from '../popupSections'

const FOCUS_STEP_BY_KEY: Readonly<Record<string, number>> = { ArrowRight: 1, ArrowLeft: -1 }

export function buildTabId(panelId: string, section: PopupSection): string {
  return `${panelId}-${section}`
}

type SectionTabsProps = {
  readonly panelId: string
  readonly selectedSection: PopupSection
  readonly onSelect: (section: PopupSection) => void
}

export function SectionTabs({ panelId, selectedSection, onSelect }: SectionTabsProps) {
  const tabListRef = useRef<HTMLDivElement>(null)

  const selectNeighborTab = (event: KeyboardEvent) => {
    const focusStep = FOCUS_STEP_BY_KEY[event.key]
    if (focusStep === undefined) return
    const selectedIndex = POPUP_SECTIONS.findIndex(({ section }) => section === selectedSection)
    const nextIndex = (selectedIndex + focusStep + POPUP_SECTIONS.length) % POPUP_SECTIONS.length
    const nextSection = POPUP_SECTIONS[nextIndex]
    if (!nextSection) return
    event.preventDefault()
    onSelect(nextSection.section)
    tabListRef.current?.querySelectorAll('button')[nextIndex]?.focus()
  }

  return (
    <div ref={tabListRef} className="segmented" role="tablist" aria-label="O que bloquear" onKeyDown={selectNeighborTab}>
      {POPUP_SECTIONS.map(({ section, label }) => (
        <button
          key={section}
          id={buildTabId(panelId, section)}
          type="button"
          role="tab"
          className="segmented__option"
          aria-selected={section === selectedSection}
          aria-controls={panelId}
          tabIndex={section === selectedSection ? 0 : -1}
          onClick={() => onSelect(section)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

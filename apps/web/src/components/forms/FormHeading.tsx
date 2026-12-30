import { useEffect, useRef } from 'react'

type FormHeadingProps = {
  readonly title: string
  readonly descriptionId?: string
}

export function FormHeading({ title, descriptionId }: FormHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <h1 ref={headingRef} tabIndex={-1} aria-describedby={descriptionId}>
      {title}
    </h1>
  )
}

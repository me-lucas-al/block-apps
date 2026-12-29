import { useEffect, useRef } from 'react'

type FormHeadingProps = {
  readonly title: string
}

export function FormHeading({ title }: FormHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <h1 ref={headingRef} tabIndex={-1}>
      {title}
    </h1>
  )
}

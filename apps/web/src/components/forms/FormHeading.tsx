import { useEffect, useRef } from 'react'

type FormHeadingProps = {
  readonly title: string
  readonly headingTag?: 'h1' | 'h3'
}

export function FormHeading({ title, headingTag: HeadingTag = 'h1' }: FormHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <HeadingTag ref={headingRef} tabIndex={-1}>
      {title}
    </HeadingTag>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'

/* Shows the image if its file exists in /public, else a clearly marked placeholder naming the file it waits for. */
export default function Media({ src, alt, className = 'cover' }: { src: string; alt: string; className?: string }) {
  const [missing, setMissing] = useState(false)
  const ref = useRef<HTMLImageElement>(null)
  // The error can fire before hydration attaches onError, so also check once mounted.
  useEffect(() => {
    const el = ref.current
    if (el?.complete && el.naturalWidth === 0) setMissing(true)
  }, [src])

  if (missing)
    return (
      <div className={`${className} pending`} role="img" aria-label={`${alt} (pending)`}>
        <span>IMAGE PENDING</span>
        <code>{src}</code>
      </div>
    )
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} className={className} src={src} alt={alt} onError={() => setMissing(true)} />
}

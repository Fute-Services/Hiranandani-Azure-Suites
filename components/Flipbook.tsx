'use client'

import { useEffect, useRef, useState } from 'react'
// @ts-expect-error page-flip ships no type declarations
import { PageFlip } from 'page-flip'

/* Brochure flipbook, same library and settings as Hiranandani Sands Alibaug.
   Pages are pre-rendered images (scripts/brochure_pages.py), so no PDF parsing in the browser. */
export default function Flipbook({ pages }: { pages: string[] }) {
  const host = useRef<HTMLDivElement>(null)
  const flip = useRef<{ flipNext(): void; flipPrev(): void; destroy(): void } | null>(null)
  const [at, setAt] = useState(0)
  const [zoom, setZoom] = useState(1)
  const ZOOMS = [1, 1.25, 1.5, 2]
  const zi = ZOOMS.indexOf(zoom)

  useEffect(() => {
    // Built outside React: page-flip moves these nodes into its own wrapper.
    const book = document.createElement('div')
    host.current!.appendChild(book)
    const els = pages.map((src, i) => {
      const p = document.createElement('div')
      p.className = 'page'
      const img = document.createElement('img')
      img.src = src
      img.alt = `Brochure page ${i + 1}`
      img.loading = 'lazy'
      img.draggable = false
      p.appendChild(img)
      book.appendChild(p)
      return p
    })
    // Square pages sized to the space: a two-page spread on wide screens, one page on phones.
    const { clientWidth: w, clientHeight: h } = host.current!
    const side = Math.floor(Math.min(h, w < 760 ? w : w / 2))
    const pf = new PageFlip(book, {
      width: side, height: side, size: 'stretch',
      minWidth: 200, maxWidth: side, minHeight: 200, maxHeight: side,
      drawShadow: true, showCover: true, usePortrait: true, flippingTime: 600,
      swipeDistance: 30, showPageCorners: true, mobileScrollSupport: false,
    })
    pf.loadFromHTML(els)
    pf.on('flip', (e: { data: number }) => setAt(e.data))
    flip.current = pf
    const el = host.current!
    return () => { pf.destroy(); flip.current = null; el.innerHTML = '' }
  }, [pages])

  return (
    <div className="flipbook">
      {/* The book is built once at its natural size; zoom scales the view and the frame scrolls to read. */}
      <div className={`book-view${zoom > 1 ? ' zoomed' : ''}`}>
        <div className="book-host" ref={host} style={{ zoom }} />
      </div>
      <div className="book-bar">
        <button className="btn sq" aria-label="Previous page" onClick={() => flip.current?.flipPrev()}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <span className="book-count">{at + 1} / {pages.length}</span>
        <button className="btn sq" aria-label="Next page" onClick={() => flip.current?.flipNext()}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <span className="book-sep" />
        <button className="btn sq" aria-label="Zoom out" disabled={zi === 0} onClick={() => setZoom(ZOOMS[zi - 1])}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20M7.5 10.5h6" /></svg>
        </button>
        <button className="book-count zoom-val" onClick={() => setZoom(1)} aria-label="Reset zoom">{Math.round(zoom * 100)}%</button>
        <button className="btn sq" aria-label="Zoom in" disabled={zi === ZOOMS.length - 1} onClick={() => setZoom(ZOOMS[zi + 1])}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20M7.5 10.5h6M10.5 7.5v6" /></svg>
        </button>
      </div>
    </div>
  )
}

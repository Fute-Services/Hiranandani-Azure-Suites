'use client'

import { useEffect, useRef, useState } from 'react'
// @ts-expect-error page-flip ships no type declarations
import { PageFlip } from 'page-flip'

const ZOOMS = [1, 1.25, 1.5, 2, 2.5]

/* Brochure flipbook, same library and settings as Hiranandani Sands Alibaug.
   Pages are pre-rendered images (scripts/brochure_pages.py), so no PDF parsing in the browser. */
export default function Flipbook({ pages, download }: { pages: string[]; download: string }) {
  const host = useRef<HTMLDivElement>(null)
  const flip = useRef<{ flipNext(): void; flipPrev(): void } | null>(null)
  const at = useRef(0)
  const [page, setPage] = useState(0)
  const [zi, setZi] = useState(0)
  const zoom = ZOOMS[zi]

  useEffect(() => {
    // Built outside React: page-flip moves these nodes into its own wrapper.
    const el = host.current!
    const book = document.createElement('div')
    el.appendChild(book)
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
    // Zoom rebuilds the book larger; the host scrolls to pan, and it reopens on the same page.
    const single = el.clientWidth < 760
    const side = Math.floor(Math.min(el.clientHeight, single ? el.clientWidth : el.clientWidth / 2) * zoom)
    book.style.width = `${single ? side : side * 2}px`
    book.style.height = `${side}px`
    const pf = new PageFlip(book, {
      width: side, height: side, size: 'stretch',
      minWidth: 200, maxWidth: side, minHeight: 200, maxHeight: side,
      drawShadow: true, showCover: true, usePortrait: true, flippingTime: 600,
      swipeDistance: 30, showPageCorners: true, mobileScrollSupport: false,
      startPage: at.current,
    })
    pf.loadFromHTML(els)
    pf.on('flip', (e: { data: number }) => { at.current = e.data; setPage(e.data) })
    flip.current = pf
    // Centre the zoomed book in the scroll area.
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2
    return () => { pf.destroy(); flip.current = null; el.innerHTML = '' }
  }, [pages, zoom])

  return (
    <div className="flipbook">
      <div className="book-tools">
        <button className="btn sq" aria-label="Zoom out" disabled={zi === 0} onClick={() => setZi(zi - 1)}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
        </button>
        <span className="book-count">{Math.round(zoom * 100)}%</span>
        <button className="btn sq" aria-label="Zoom in" disabled={zi === ZOOMS.length - 1} onClick={() => setZi(zi + 1)}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
        </button>
        <a className="btn gold" href={download} download>
          Download brochure
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg>
        </a>
      </div>
      <div className={`book-host${zoom > 1 ? ' zoomed' : ''}`} ref={host} />
      <div className="book-bar">
        <button className="btn sq" aria-label="Previous page" onClick={() => flip.current?.flipPrev()}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <span className="book-count">{page + 1} / {pages.length}</span>
        <button className="btn sq" aria-label="Next page" onClick={() => flip.current?.flipNext()}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  )
}

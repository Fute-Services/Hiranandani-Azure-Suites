'use client'

import { useEffect, useRef, useState } from 'react'
import Flipbook from './Flipbook'
import SuiteExplorer from './SuiteExplorer'
import { GALLERY, INFO, LEGACY, MEDIA, PROJECT, RIGHT_RAIL, SECTIONS, photo } from '@/lib/data'

/* Port of the "Azure Suites - Sands Alibaug (polished)" prototype: header, left menu, stage with a
   cross-fading background, footer with section dots. Adds the client list: walkthrough, location film,
   360°, brochure, and Project Info / Legacy as on Hiranandani Sands Alibaug. */
/* eslint-disable @next/next/no-img-element */

const N = SECTIONS.length
const at = (id: string) => SECTIONS.findIndex((s) => s.id === id)
const wrap = (i: number, n: number) => (i + n) % n

function Icon({ d, size }: { d: string; size?: number }) {
  return (
    <svg className="i" viewBox="0 0 24 24" style={size ? { width: size, height: size } : undefined} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
const Arrow = () => <Icon d="M5 12h14M13 6l6 6-6 6" size={14} />

/* Drag-to-look 360° viewer: pans an equirectangular image horizontally, auto-rotating until touched. */
function Pano({ src }: { src: string }) {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const d = el.current!
    let x = 0, drag: number | null = null, idle = true, raf = 0
    const tick = () => { if (idle) x -= 0.25; d.style.backgroundPositionX = `${x}px`; raf = requestAnimationFrame(tick) }
    const down = (e: PointerEvent) => { drag = e.clientX; idle = false; d.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => { if (drag !== null) { x += e.clientX - drag; drag = e.clientX } }
    const up = () => { drag = null }
    d.addEventListener('pointerdown', down); d.addEventListener('pointermove', move); d.addEventListener('pointerup', up)
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); d.removeEventListener('pointerdown', down); d.removeEventListener('pointermove', move); d.removeEventListener('pointerup', up) }
  }, [])
  return <div ref={el} className="pano" role="img" aria-label="360° view, drag to look around" style={{ backgroundImage: `url("${src}")` }} />
}

/* Project Info and Legacy, the cream layout of Hiranandani Sands Alibaug. */
function ProjectInfo({ legacy, setLegacy }: { legacy: boolean; setLegacy: (v: boolean) => void }) {
  if (!legacy)
    return (
      <div className="pinfo" key="info">
        <div className="info-text">
          <img className="info-circle" src="/media/info/circle.png" alt="" />
          <div className="info-body">
            <h1>{INFO.title}</h1>
            <p className="info-tag">{INFO.tagline}</p>
            <p className="info-copy">{INFO.text}</p>
            {INFO.sections.map((sec, i) => (
              <div className="info-sec" key={i}>
                <h3>{sec.title}</h3>
                <ul>{sec.points.map((pt, k) => <li key={k}>{pt}</li>)}</ul>
              </div>
            ))}
            <button type="button" className="info-legacy" onClick={() => setLegacy(true)}>
              <img src="/media/info/legacy-button.png" alt="The Legacy" />
            </button>
            <img className="info-line" src="/media/info/gold-line.png" alt="" />
          </div>
        </div>
        <div className="info-img"><img src={photo('exterior')} alt="Azure Bay" /></div>
      </div>
    )
  return (
    <div className="pinfo legacy" key="legacy">
      <div className="info-text">
        <img className="info-circle" src="/media/info/circle.png" alt="" />
        <div className="info-body">
          <h1>{LEGACY.title.map((t) => <span key={t}>{t}</span>)}</h1>
          <h2>{LEGACY.sub}</h2>
          <p className="info-copy">{LEGACY.text}</p>
          <div className="stats">
            {LEGACY.stats.map((st) => (
              <div key={st.value}><h3>{st.value}</h3><img src={st.icon} alt="" /><p>{st.text}</p></div>
            ))}
          </div>
          <p className="serving"><b>Proudly Serving: </b>{LEGACY.serving}</p>
        </div>
      </div>
      <div className="info-img"><img className="legacy-img" src="/media/info/legacy.webp" alt="The Hiranandani legacy" /></div>
      <img className="legacy-circle" src="/media/info/legacy-circle.png" alt="" />
      <button type="button" className="info-back" aria-label="Back to project overview" onClick={() => setLegacy(false)}>
        <img src="/media/info/back.png" alt="" />
      </button>
    </div>
  )
}

export default function Interface() {
  const [splash, setSplash] = useState(true)
  const [section, setSection] = useState(0)
  const [sub, setSub] = useState(0)
  const [gi, setGi] = useState(0)
  const [menu, setMenu] = useState(true)
  const [film, setFilm] = useState(false)
  const [pano, setPano] = useState(false)
  const [brochureMissing, setBrochureMissing] = useState(false)
  const [bg, setBg] = useState({ a: '', b: '', front: 'a' as 'a' | 'b' })

  const d = SECTIONS[section]
  const item = d.items[sub]
  const id = d.id
  const suitesAt = at('suites')
  const go = (i: number) => { setSection(i); setSub(0); setGi(0) }
  const select = (i: number) => { setSub(i); setGi(0) }
  const step = (k: number) => go(wrap(section + k, N))

  // Background follows the gallery image or the item's photo; two layers cross-fade.
  const bgUrl = photo(id === 'gallery' ? GALLERY[sub][gi][0] : item.bg)
  useEffect(() => {
    setBg((p) => (p[p.front] === bgUrl ? p : p.front === 'a' ? { ...p, b: bgUrl, front: 'b' } : { ...p, a: bgUrl, front: 'a' }))
  }, [bgUrl])

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 2600)
    fetch(MEDIA.brochure, { method: 'HEAD' }).then((r) => setBrochureMissing(!r.ok), () => setBrochureMissing(true))
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setFilm(false); setPano(false); return }
      if (film || pano) return
      const n = d.items.length
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowDown') { e.preventDefault(); select(wrap(sub + 1, n)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); select(wrap(sub - 1, n)) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const cinema = () => {
    setMenu(!menu)
    if (menu && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
    else if (!menu && document.fullscreenElement) document.exitFullscreen?.()
  }
  const wide = id === 'gallery' || id === 'brochure' || id === 'suites'
  const rail = (side: 'left' | 'right') => SECTIONS.map((x, i) => ({ x, i })).filter(({ x }) => RIGHT_RAIL.includes(x.id) === (side === 'right'))
  const railItem = ({ x, i }: { x: (typeof SECTIONS)[number]; i: number }) => (
    <button key={x.id} className={`menu${section === i ? ' active' : ''}`} onClick={() => go(i)} aria-current={section === i ? 'page' : undefined}>
      <span className="ic"><Icon d={x.icon} /></span><span className="name">{x.title}</span>
    </button>
  )
  // Top-right action of a screen: download on Brochure, back to the start on Suite Explorer.
  let corner: React.ReactNode = null

  let body: React.ReactNode = null
  if (id === 'arrival')
    body = (
      <div className="actions">
        <button className="btn gold" onClick={() => go(1)}>Discover Azure Bay <Arrow /></button>
        <button className="btn" onClick={() => go(suitesAt)}>Choose your floor</button>
        <button className="btn" onClick={() => setFilm(true)}>Watch walkthrough</button>
      </div>
    )
  if (id === 'destination')
    body = item.place ? (
      <div className="frame">
        <iframe className="map" loading="lazy" title={`${item.place} map`} src={`https://maps.google.com/maps?q=${encodeURIComponent(item.place + ', Maharashtra, India')}&z=12&output=embed`} />
        <div className="map-cap"><span>{item.tab}</span><b>{item.place}</b></div>
      </div>
    ) : (
      <div className="frame">
        <video className="map film-v" src={MEDIA.locationVideo} poster={photo('coast')} preload="metadata" autoPlay muted loop playsInline controls />
        <div className="map-cap"><span>Location film</span><b>Hiranandani Sands, Alibaug</b></div>
      </div>
    )
  if (id === 'suites') {
    body = <SuiteExplorer />
    corner = <button className="btn corner" onClick={() => go(0)}><Icon d="M15 5l-7 7 7 7" size={14} />Back to Azure Bay</button>
  }
  if (id === 'gallery') {
    const L = GALLERY[sub], g = L[gi]
    const show = (i: number) => setGi(wrap(i, L.length))
    body = (
      <div className="viewer">
        <div className="shot">
          <img key={`${sub}-${gi}`} src={photo(g[0])} alt={g[1]} />
          <button className="nav l" onClick={() => show(gi - 1)} aria-label="Previous image"><Icon d="M15 5l-7 7 7 7" /></button>
          <button className="nav r" onClick={() => show(gi + 1)} aria-label="Next image"><Icon d="M9 5l7 7-7 7" /></button>
          <div className="count">{gi + 1} / {L.length}</div>
          <div className="cap"><h4><small>{item.tab}</small>{g[1]}</h4><p>{g[2]}</p></div>
        </div>
        <div className="strip">
          {L.map((x, k) => (
            <button key={k} className={k === gi ? 'on' : ''} onClick={() => show(k)}>
              <div className="tb" style={{ backgroundImage: `url(${photo(x[0])})` }} />
              <span>{x[1]}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }
  if (id === 'brochure')
    body = brochureMissing ? (
      <div className="frame"><div className="pending"><span>BROCHURE PENDING</span><code>{MEDIA.brochure}</code></div></div>
    ) : (
      <Flipbook pages={MEDIA.brochurePages} />
    )
  if (id === 'brochure' && !brochureMissing)
    corner = <a className="btn gold corner" href={MEDIA.brochure} download>Download brochure <Icon d="M12 4v11M7 10l5 5 5-5M5 20h14" size={14} /></a>

  return (
    <>
      {splash && (
        <button type="button" className="splash" aria-label="Enter" onClick={() => setSplash(false)}>
          <img src={PROJECT.splashLogo} alt="Hiranandani Sands Alibaug" />
          <b>AZURE BAY</b>
          <small>HIRANANDANI SANDS, ALIBAUG</small>
        </button>
      )}

      <header>
        <div><img className="logo" src={PROJECT.logo} alt="Hiranandani Communities" /></div>
        <div className="brand"><b>AZURE BAY</b><small>HIRANANDANI SANDS, ALIBAUG</small></div>
        <div className="head-r" />
      </header>

      <div className={`layout${menu ? ' with-menu' : ''}`}>
        <div id="left" className={`rail${menu ? '' : ' hidden'}`}>
          <nav className="rcap" aria-label="Sections">{rail('left').map(railItem)}</nav>
          <button className="round" onClick={() => step(-1)} aria-label="Previous section"><Icon d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" /></button>
        </div>
        <div id="right" className={`rail${menu ? '' : ' hidden'}`}>
          <nav className="rcap" aria-label="More">
            {rail('right').map(railItem)}
            <button className="menu" onClick={() => setFilm(true)}>
              <span className="ic"><Icon d="M3 6h13v12H3zM16 10l5-3v10l-5-3" /></span><span className="name">Walkthrough</span>
            </button>
          </nav>
          <button className="round txt" onClick={() => setPano(true)} aria-label="360° view">360°</button>
        </div>
        <main>
          <div className={`bg${bg.front === 'a' ? ' on' : ''}`} style={{ backgroundImage: bg.a ? `url(${bg.a})` : undefined }} />
          <div className={`bg${bg.front === 'b' ? ' on' : ''}`} style={{ backgroundImage: bg.b ? `url(${bg.b})` : undefined }} />
          <div className="veil" />
          {id === 'info' ? (
            <ProjectInfo legacy={sub === 1} setLegacy={(v) => select(v ? 1 : 0)} />
          ) : (
            <div className="scroller" key={`${section}-${sub}`}>
              <div className={`screen${wide ? ' wide' : ''}`}>
                {corner}
                <div className="eyebrow">{d.title}</div>
                {id === 'arrival' ? <h1>Azure <i>Bay</i></h1> : <h2>{item.title}</h2>}
                {d.items.length > 1 && (
                  <div className="subtabs">
                    {d.items.map((x, i) => (
                      <button key={x.tab} className={`subtab${sub === i ? ' on' : ''}`} onClick={() => select(i)}>{x.tab}</button>
                    ))}
                  </div>
                )}
                {item.text && <p className="lead">{item.text}</p>}
                {body}
                <p className="note">ILLUSTRATIVE PROTOTYPE · PROJECT CONTENT SUBJECT TO APPROVAL</p>
              </div>
            </div>
          )}
        </main>
      </div>

      <footer>
        <div className="progress" style={{ width: `${((section + (sub + 1) / d.items.length) / N) * 100}%` }} />
        <div className="f-l">
          <button className="fb" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><Icon d="M4 7h16M4 12h16M4 17h10" /><span>Menu</span></button>
          <button className="fb" onClick={() => go(0)} aria-label="Home"><Icon d="M4 11l8-6 8 6v8H4zM10 19v-5h4v5" /><span>Home</span></button>
          <span className="f-title">AZURE BAY</span>
        </div>
        <div className="dots">
          {SECTIONS.map((x, i) => <button key={x.id} className={`dot${section === i ? ' on' : ''}`} onClick={() => go(i)} aria-label={x.title} />)}
        </div>
        <div className="f-r">
          <button className="fb" onClick={() => step(-1)} aria-label="Previous section"><Icon d="M15 5l-7 7 7 7" /></button>
          <button className="fb" onClick={() => step(1)} aria-label="Next section"><Icon d="M9 5l7 7-7 7" /></button>
          <button className="fb" onClick={cinema} aria-label="Cinema mode"><Icon d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></button>
        </div>
      </footer>

      {film && (
        <div className="overlay" role="dialog" aria-label="Walkthrough">
          <iframe src={MEDIA.walkthrough} title="Project walkthrough" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          <button className="btn close" onClick={() => setFilm(false)}>Close</button>
        </div>
      )}
      {pano && (
        <div className="overlay" role="dialog" aria-label="360° view">
          <Pano src={MEDIA.pano} />
          <span className="pano-hint">Drag to look around</span>
          <button className="btn close" onClick={() => setPano(false)}>Close</button>
        </div>
      )}
    </>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import Flipbook from './Flipbook'
import { FLOORS, GALLERY, INFO, LEGACY, MEDIA, PROJECT, ROOMS, SECTIONS, SUITES, ord, photo, type RoomId } from '@/lib/data'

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

/* Front elevation with one clickable band per floor (drawn in the image's 959×1600 space). */
const FL_TOP = 297, FL_BOT = 1365
function Elevation({ floor, onPick }: { floor: number; onPick: (f: number) => void }) {
  const [hov, setHov] = useState(0)
  const h = (FL_BOT - FL_TOP) / FLOORS
  return (
    <div className="canvas bleed full tall elev-on">
      <div className="hint"><small>SELECT A FLOOR</small><span>{hov ? `${ord(hov)} Floor` : floor ? `${ord(floor)} Floor selected` : 'Hover a floor'}</span></div>
      <div className="elevs one">
        <figure className="epane">
          <div className="ebox">
            <img src={MEDIA.elevation} alt="Front Elevation" />
            <svg viewBox="0 0 959 1600" preserveAspectRatio="xMidYMid meet">
              {Array.from({ length: FLOORS }, (_, k) => k + 1).map((f) => {
                const y = FL_BOT - f * h
                return (
                  <g key={f} className={`fl${floor === f ? ' sel' : ''}${hov === f ? ' hv' : ''}`} onClick={() => onPick(f)} onMouseEnter={() => setHov(f)} onMouseLeave={() => setHov(0)}>
                    <rect className="hit" x={236} y={y} width={542} height={h} />
                    <g className="tag" transform={`translate(790,${y + h / 2})`}>
                      <rect x={0} y={-26} width={200} height={52} rx={26} />
                      <text x={100} y={10} textAnchor="middle">{ord(f).toUpperCase()} FLOOR</text>
                    </g>
                  </g>
                )
              })}
            </svg>
          </div>
          <figcaption>Front Elevation</figcaption>
        </figure>
      </div>
    </div>
  )
}

const SUITE_POS: Record<(typeof SUITES)[number], [number, number]> = { A: [30, 30], B: [330, 30], C: [30, 215], D: [330, 215] }
function FloorPlan({ unit, open }: { unit: string | null; open: (u: string) => void }) {
  return (
    <svg className="fplan" viewBox="0 0 600 380">
      <rect x="20" y="20" width="560" height="340" fill="#efe7d8" stroke="#0c2128" strokeWidth="5" />
      <rect x="270" y="20" width="60" height="340" fill="#e2d8c5" /><rect x="20" y="175" width="560" height="30" fill="#e2d8c5" />
      <rect x="278" y="160" width="44" height="60" fill="#cfc3ab" stroke="#0c2128" strokeWidth="1.5" />
      <text x="300" y="194" textAnchor="middle" fontSize="9" letterSpacing="2" fill="#0c2128">LIFT</text>
      {SUITES.map((u) => {
        const [x, y] = SUITE_POS[u]
        return (
          <g key={u} className={`st${unit === u ? ' sel' : ''}`} onClick={() => open(u)}>
            <rect x={x} y={y} width="240" height="135" stroke="#0c2128" strokeWidth="2" />
            <text x={x + 120} y={y + 66} textAnchor="middle" fontSize="22" fontFamily="var(--serif)">Suite {u}</text>
            <text x={x + 120} y={y + 88} textAnchor="middle" fontSize="9" letterSpacing="3">VIEW PLAN →</text>
          </g>
        )
      })}
      <text x="300" y="372" textAnchor="middle" fontSize="9" letterSpacing="3" fill="#0c2128" opacity=".6">COMMON CORRIDOR · LIFT CORE</text>
    </svg>
  )
}

const ROOM_SHAPES: [RoomId, React.ReactNode, number, number][] = [
  ['bedroom', <rect key="s" x="15" y="15" width="175" height="145" />, 102, 92],
  ['dining', <rect key="s" x="190" y="15" width="135" height="145" />, 257, 92],
  ['bath', <rect key="s" x="325" y="15" width="110" height="100" />, 380, 70],
  ['kitchen', <rect key="s" x="15" y="160" width="125" height="120" />, 77, 224],
  ['living', <polygon key="s" points="140,160 325,160 325,115 435,115 435,280 140,280" />, 300, 230],
  ['balcony', <rect key="s" x="15" y="280" width="420" height="30" />, 225, 300],
]
function UnitPlan({ room, pick }: { room: RoomId; pick: (r: RoomId) => void }) {
  return (
    <svg className="uplan" viewBox="0 0 450 320">
      <g className="rooms">
        {ROOM_SHAPES.map(([k, shape, tx, ty]) => (
          <g key={k} className={`rm${room === k ? ' sel' : ''}`} onClick={() => pick(k)}>
            {shape}
            <text x={tx} y={ty} textAnchor="middle">{ROOMS[k].name.toUpperCase()}</text>
          </g>
        ))}
      </g>
      <path d="M15 15h420v265H15z M190 15v145H15 M140 160v120 M325 15v100h110" fill="none" stroke="#0c2128" strokeWidth="5" pointerEvents="none" />
      <path d="M190 160h135" stroke="#0c2128" strokeWidth="1" strokeDasharray="4 4" pointerEvents="none" />
      <rect x="15" y="280" width="420" height="30" fill="none" stroke="#0c2128" strokeWidth="1.5" pointerEvents="none" />
    </svg>
  )
}

function MasterPlan({ explore }: { explore: () => void }) {
  return (
    <>
      <div className="frame"><div className="plan" style={{ padding: 0 }}><svg viewBox="0 0 600 340">
        <defs><pattern id="tr" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.4" fill="#8aa180" /></pattern></defs>
        <rect width="600" height="340" fill="#a9b99c" />
        <path d="M0 0h104q-46 170 24 340H0Z" fill="#7fb0bd" /><path d="M0 0h88q-38 170 20 340H0Z" fill="#6aa0ae" />
        <text x="34" y="175" fill="#f6f2e9" fontSize="11" letterSpacing="4" transform="rotate(-90 34 175)" textAnchor="middle">ARABIAN SEA</text>
        <path d="M168 0v340M136 168h464" stroke="#efe7d6" strokeWidth="18" />
        <path d="M168 0v340M136 168h464" stroke="#d9cdb3" strokeWidth="1" strokeDasharray="6 6" />
        <g fill="url(#tr)"><rect x="196" y="22" width="150" height="122" /><rect x="380" y="22" width="196" height="122" /></g>
        <g fill="#e2d6bf" opacity=".9"><rect x="206" y="32" width="56" height="44" /><rect x="276" y="32" width="56" height="44" /><rect x="392" y="32" width="70" height="44" /><rect x="476" y="32" width="88" height="44" /></g>
        <g className="parcel" onClick={explore}>
          <rect x="196" y="194" width="380" height="124" fill="#c9b28a" stroke="#fff" strokeWidth="3" />
          <rect x="196" y="194" width="380" height="124" fill="none" stroke="#0c2128" strokeWidth="1" strokeDasharray="4 4" opacity=".4" />
          <text x="386" y="252" textAnchor="middle" fill="#0c2128" fontSize="24" fontFamily="var(--serif)">Azure Bay</text>
          <text x="386" y="276" textAnchor="middle" fill="#0c2128" fontSize="10" letterSpacing="3">EXPLORE SUITES →</text>
        </g>
        <circle cx="572" cy="164" r="12" fill="#efe7d6" stroke="#0c2128" strokeWidth="1" /><path d="M572 154l4 11h-8z" fill="#0c2128" />
      </svg></div></div>
      <div className="legend">
        <span><i style={{ background: '#c9b28a' }} />Azure Bay</span><span><i style={{ background: '#8aa180' }} />Landscape</span>
        <span><i style={{ background: '#e2d6bf' }} />Other parcels</span><span><i style={{ background: '#7fb0bd' }} />Waterfront</span>
      </div>
    </>
  )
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
  const [floor, setFloor] = useState(0)
  const [unit, setUnit] = useState<string | null>(null)
  const [room, setRoom] = useState<RoomId>('living')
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

  // Background follows the gallery image, the selected room, or the item's photo; two layers cross-fade.
  const bgUrl = photo(id === 'gallery' ? GALLERY[sub][gi][0] : id === 'suites' && sub === 2 ? ROOMS[room].ph : item.bg)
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
  const chooseFloor = (f: number) => { setFloor(f); setSub(1) }
  const chooseUnit = (u: string) => { setUnit(u); setRoom('living'); setSub(2) }
  const f = floor || 1
  const wide = id === 'gallery' || id === 'brochure' || (id === 'suites' && sub < 3)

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
  if (id === 'community' && sub < 2)
    body = (
      <>
        <MasterPlan explore={() => go(suitesAt)} />
        <div className="actions"><button className="btn gold" onClick={() => go(suitesAt)}>Explore suites <Arrow /></button></div>
      </>
    )
  if (id === 'suites' && sub === 0) body = <Elevation floor={floor} onPick={chooseFloor} />
  if (id === 'suites' && sub === 1)
    body = (
      <>
        <div className="canvas full"><FloorPlan unit={unit} open={chooseUnit} /></div>
        <div className="actions"><button className="btn" onClick={() => select(0)}>← Back to elevation</button><span className="tagline">{ord(f)} Floor · click a suite to open its plan</span></div>
      </>
    )
  if (id === 'suites' && sub === 2) {
    const R = ROOMS[room]
    body = (
      <div className="split room">
        <div className="canvas"><UnitPlan room={room} pick={setRoom} /></div>
        <div className="info">
          <span className="k">{ord(f)} Floor · Suite {unit ?? 'A'}</span>
          <h4>{R.name}</h4>
          <div className="pic"><img key={room} src={photo(R.ph)} alt={R.name} /></div>
          <p>{R.t}</p>
          <div className="back">
            <button className="btn" onClick={() => select(1)}>← Floor plan</button>
            <button className="btn gold" onClick={() => go(at('amenities'))}>Amenities <Arrow /></button>
          </div>
        </div>
      </div>
    )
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
      <>
        <Flipbook pages={MEDIA.brochurePages} />
        <div className="actions"><a className="btn gold" href={MEDIA.brochure} download>Download brochure <Arrow /></a></div>
      </>
    )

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
          <nav className="rcap" aria-label="Sections">
            {SECTIONS.map((x, i) => (
              <button key={x.id} className={`menu${section === i ? ' active' : ''}`} onClick={() => go(i)} aria-current={section === i ? 'page' : undefined}>
                <span className="ic"><Icon d={x.icon} /></span><span className="name">{x.title}</span>
              </button>
            ))}
          </nav>
          <button className="round" onClick={() => step(-1)} aria-label="Previous section"><Icon d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" /></button>
        </div>
        <div id="right" className={`rail${menu ? '' : ' hidden'}`}>
          <nav className="rcap" aria-label="Quick actions">
            <button className={`menu${id === 'suites' ? ' active' : ''}`} onClick={() => go(suitesAt)}>
              <span className="ic"><Icon d="M4 4h16v16H4zM4 12h9V4M13 12v8" /></span><span className="name">Explore Suites</span>
            </button>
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
                <div className="eyebrow">{d.title}</div>
                {id === 'arrival' ? <h1>Azure <i>Bay</i></h1> : <h2>{item.title}</h2>}
                {d.items.length > 1 && (
                  <div className="subtabs">
                    {d.items.map((x, i) => (
                      <button key={x.tab} className={`subtab${sub === i ? ' on' : ''}`} onClick={() => select(i)}>{x.tab}</button>
                    ))}
                  </div>
                )}
                {item.text && !(id === 'suites' && sub === 0) && <p className="lead">{item.text}</p>}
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

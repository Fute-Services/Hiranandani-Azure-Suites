'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Media from './Media'
import { AMENITIES, CATS, DETAILS, GALLERY, LANDMARKS, MEDIA, PROJECT, SITE } from '@/lib/data'

/* Layout follows the team's project-l-t presentation: left chapter rail, top brand + round actions,
   bottom-centre sub-tabs, serif titles bottom-left, gold-bordered map labels. */

type View = 'home' | 'location' | 'plan' | 'details' | 'gallery'
const VIEWS: { id: View; label: string; icon: string }[] = [
  { id: 'home', label: 'Overview', icon: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6' },
  { id: 'location', label: 'Location', icon: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5' },
  { id: 'plan', label: 'Plans', icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { id: 'details', label: 'Details', icon: 'M4 21V8l8-5 8 5v13M9 21v-6h6v6M9 10h.01M15 10h.01' },
  { id: 'gallery', label: 'Gallery', icon: 'M3 5h18v14H3zM3 15l5-5 5 5 3-3 5 5M15.5 9.5h.01' },
]
const catById = Object.fromEntries(CATS.map((c) => [c.id, c]))
const wrap = (i: number, n: number) => (i + n) % n

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
const PREV = 'M15 6l-6 6 6 6'
const NEXT = 'M9 6l6 6-6 6'
const INFO = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01'
const FULL = 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'

function Title({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="title" key={title}>
      <h1>{title}</h1>
      <span className="rule" />
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
    </div>
  )
}

export default function Interface() {
  const [intro, setIntro] = useState(true)
  const [view, setView] = useState<View>('home')
  const [cat, setCat] = useState('all')
  const [amenity, setAmenity] = useState<number | null>(null)
  const [photo, setPhoto] = useState<number | null>(null)
  const [film, setFilm] = useState(false)
  const [filmMissing, setFilmMissing] = useState(false)
  const vid = useRef<HTMLVideoElement>(null)

  const go = (v: View) => {
    setView(v)
    setAmenity(null)
    setPhoto(null)
  }
  const closeFilm = useCallback(() => {
    vid.current?.pause()
    setFilm(false)
  }, [])
  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }

  // Fallback if the exit animation never runs (e.g. reduced-motion users).
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 3600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (e.key === 'Escape') {
        if (film) closeFilm()
        else if (photo !== null) setPhoto(null)
        else if (amenity !== null) setAmenity(null)
      }
      if (step && photo !== null) setPhoto(wrap(photo + step, GALLERY.length))
      else if (step && amenity !== null) setAmenity(wrap(amenity + step, AMENITIES.length))
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [film, photo, amenity, closeFilm])

  const on = (v: View) => (view === v ? ' on' : '')
  const a = amenity === null ? null : AMENITIES[amenity]

  return (
    <div id="app">
      {/* Opening title card; fades out by itself or on tap, then the home page animates in. */}
      {intro && (
        <button type="button" className="intro" aria-label="Enter" onClick={() => setIntro(false)} onAnimationEnd={(e) => e.animationName === 'introOut' && setIntro(false)}>
          <span className="intro-name">Hiranandani</span>
          <span className="rule" />
          <span className="intro-title">Azure Suites</span>
        </button>
      )}
      <header className="top">
        <div className="brand">
          <span className="logo">Hiranandani</span>
          <span className="divider" />
          <span className="proj">
            <b>AZURE SUITES</b>
            <small>{PROJECT.location}</small>
          </span>
        </div>
        <div className="actions">
          <button type="button" className="round" aria-label="Project details" onClick={() => go('details')}><Icon d={INFO} /></button>
          <button type="button" className="round" aria-label="Toggle full-screen presentation" onClick={toggleFull}><Icon d={FULL} /></button>
        </div>
      </header>

      <nav className="rail" aria-label="Project chapters">
        {VIEWS.map((v) => (
          <button key={v.id} type="button" className="railItem" aria-pressed={view === v.id} onClick={() => go(v.id)}>
            <Icon d={v.icon} />
            <span>{v.label}</span>
          </button>
        ))}
      </nav>

      {/* OVERVIEW: aerial view */}
      <section className={`view${on('home')}`} aria-label="Overview">
        <Media src={MEDIA.aerial} alt="Aerial view of Hiranandani Azure Suites" />
        <div className="scrim-b" />
        {!intro && (
          <>
            <Title title={PROJECT.name} />
            <div className="dock">
              <div className="seg">
                <button type="button" aria-pressed>Overview</button>
                <button type="button" aria-pressed={false} onClick={() => setFilm(true)}>Walkthrough</button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* LOCATION: 2D map with always-on labels */}
      <section className={`view${on('location')}`} aria-label="Location">
        <div className="stage">
          <Media src={MEDIA.location} alt="2D location map" />
          <div className="tag site" style={{ left: `${SITE.x}%`, top: `${SITE.y}%` }}>
            <span className="label">{PROJECT.name}</span>
          </div>
          {LANDMARKS.map((l, i) => (
            <div key={l.id} className="tag" style={{ left: `${l.x}%`, top: `${l.y}%`, ['--i' as string]: i + 1 }}>
              <span className="label">{l.name}<small>{l.kind} · {l.distance}</small></span>
            </div>
          ))}
        </div>
        <div className="scrim-b" />
        <Title title={PROJECT.location} eyebrow={PROJECT.name} />
      </section>

      {/* PLANS: master plan with amenity hotspots */}
      <section className={`view${on('plan')}`} aria-label="Interactive master plan">
        <div className="stage">
          <Media src={MEDIA.masterplan} alt="Master plan" />
          {AMENITIES.map((s, i) =>
            cat !== 'all' && s.cat !== cat ? null : (
              <div key={`${cat}-${s.id}`} className={`spot${s.x > 62 ? ' flip' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%`, ['--i' as string]: i }}>
                <button type="button" aria-label={`Open ${s.name}`} onClick={() => setAmenity(i)}>
                  <Icon d={catById[s.cat].icon!} />
                </button>
                <div className="tip"><b>{s.name}</b><span>{catById[s.cat].label}</span></div>
              </div>
            ),
          )}
        </div>
        <div className="scrim-b" />
        <div className="dock">
          <div className="seg" role="group" aria-label="Filter amenities">
            {CATS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {c.label} <span className="count">{c.id === 'all' ? AMENITIES.length : AMENITIES.filter((s) => s.cat === c.id).length}</span>
              </button>
            ))}
          </div>
        </div>
        {a && (
          <div className="modal" role="dialog" aria-label={a.name}>
            <Media key={a.id} src={a.img} alt={a.name} />
            <div className="scrim-b" />
            <div className="title" key={a.id}>
              <h1>{a.name}</h1>
              <span className="rule" />
              <div className="eyebrow">{catById[a.cat].label}</div>
              <p>{a.desc}</p>
            </div>
            <div className="dock">
              <div className="seg">
                <button type="button" aria-label="Previous amenity" onClick={() => setAmenity(wrap(amenity! - 1, AMENITIES.length))}><Icon d={PREV} /></button>
                <button type="button" aria-pressed onClick={() => setAmenity(null)}>Back to plan</button>
                <button type="button" aria-label="Next amenity" onClick={() => setAmenity(wrap(amenity! + 1, AMENITIES.length))}><Icon d={NEXT} /></button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* DETAILS */}
      <section className={`view${on('details')}`} aria-label="Project details">
        <Media src={MEDIA.aerial} alt="" />
        <div className="scrim-full" />
        <div className="details">
          <h1>{PROJECT.name}</h1>
          <span className="rule" />
          <p>{PROJECT.intro}</p>
          <dl>
            {DETAILS.map((d) => (
              <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* GALLERY */}
      <section className={`view${on('gallery')}`} aria-label="Gallery">
        <div className="grid">
          {GALLERY.map((g, i) => (
            <button key={g.src} type="button" style={{ ['--i' as string]: i }} aria-label={`Open ${g.caption}`} onClick={() => setPhoto(i)}>
              <Media src={g.src} alt={g.caption} />
            </button>
          ))}
        </div>
        {photo !== null && (
          <div className="modal" role="dialog" aria-label={GALLERY[photo].caption}>
            <Media key={photo} src={GALLERY[photo].src} alt={GALLERY[photo].caption} className="contain" />
            <div className="dock">
              <div className="seg">
                <button type="button" aria-label="Previous image" onClick={() => setPhoto(wrap(photo - 1, GALLERY.length))}><Icon d={PREV} /></button>
                <span className="counter">{photo + 1} / {GALLERY.length} · {GALLERY[photo].caption}</span>
                <button type="button" aria-label="Next image" onClick={() => setPhoto(wrap(photo + 1, GALLERY.length))}><Icon d={NEXT} /></button>
                <button type="button" aria-pressed onClick={() => setPhoto(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* WALKTHROUGH FILM */}
      {film && (
        <div className="modal film" role="dialog" aria-label="Walkthrough">
          {filmMissing ? (
            <div className="contain pending"><span>VIDEO PENDING</span><code>{MEDIA.walkthrough}</code></div>
          ) : (
            <video ref={vid} className="contain" src={MEDIA.walkthrough} controls autoPlay playsInline onError={() => setFilmMissing(true)} />
          )}
          <div className="dock">
            <div className="seg">
              <button type="button" aria-pressed onClick={closeFilm}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

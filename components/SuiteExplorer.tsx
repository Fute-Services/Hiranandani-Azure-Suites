'use client'

import { useState } from 'react'
import { FLOOR_PLANS, PLAN_H, PLAN_W, SUITE_WINGS, type FloorPlanId } from '@/lib/data'

/* Suite Explorer: floor plan list and suite positions on the left, the plan in the middle with numbered
   markers, zoom controls and apartment details on the right. Zoom is click-only, nothing to drag. */

const ALL = SUITE_WINGS.flatMap((w) => w.suites.map((s) => ({ ...s, wing: w.name })))
const pct = (v: number, of: number) => `${(v / of) * 100}%`

function Glyph({ d }: { d: string }) {
  return <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
}

/* Placeholder drawing of the floor, laid out so the markers sit on its suites. A real plan image set in
   FLOOR_PLANS replaces it; the markers keep their positions. */
function PlanDrawing({ label }: { label: string }) {
  const upper = [55, 171, 259, 351, 442, 533, 625, 717, 807, 925]
  const lowL = [55, 152, 247, 340], lowR = [630, 730, 822, 925]
  const units: [number, number, number, number, boolean][] = [
    ...upper.slice(0, -1).map((x, i) => [x, 85, upper[i + 1] - x, 160, true] as [number, number, number, number, boolean]),
    ...[lowL, lowR].flatMap((xs) => xs.slice(0, -1).map((x, i) => [x, 285, xs[i + 1] - x, 115, false] as [number, number, number, number, boolean])),
  ]
  return (
    <svg className="fp-draw" viewBox={`0 0 ${PLAN_W} ${PLAN_H}`} aria-hidden="true">
      <rect width={PLAN_W} height={PLAN_H} fill="#f4f0e7" />
      <text x="40" y="52" fontSize="20" letterSpacing="1.5" fill="#0c2128">{label}</text>
      <rect x="55" y="245" width="870" height="40" fill="#dcc29a" />
      <rect x="340" y="285" width="290" height="215" fill="#e6e1d6" />
      {units.map(([x, y, w, h, up], k) => (
        <g key={k}>
          <rect x={x} y={y} width={w} height={h} fill="#fbf9f4" stroke="#36454a" strokeWidth="3" />
          <rect x={x + 10} y={up ? y + 10 : y + h - 42} width={w * 0.38} height="32" fill="#e7eef0" stroke="#9aa7aa" />
          <rect x={x + w * 0.22} y={up ? y + 70 : y + 12} width={w * 0.56} height={up ? 40 : 34} rx="3" fill="#efe2cf" stroke="#c4a77c" />
          <rect x={x + w - 22} y={up ? y + 12 : y + h - 30} width="12" height="18" fill="#e9a46a" opacity=".7" />
        </g>
      ))}
      <rect x="55" y="85" width="870" height="315" fill="none" stroke="#0c2128" strokeWidth="5" />
      <g stroke="#36454a" strokeWidth="3" fill="#cfd3d1">
        <rect x="360" y="300" width="60" height="60" /><rect x="430" y="300" width="60" height="60" />
        <rect x="540" y="300" width="70" height="60" />
      </g>
      <g stroke="#36454a" strokeWidth="2" fill="#b9bdbb">
        <rect x="360" y="380" width="110" height="110" /><rect x="500" y="380" width="110" height="110" />
      </g>
      <g stroke="#7d8483" strokeWidth="1.5">
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1="362" x2="468" y1={392 + i * 11} y2={392 + i * 11} />)}
        {Array.from({ length: 9 }, (_, i) => <line key={`r${i}`} x1="502" x2="608" y1={392 + i * 11} y2={392 + i * 11} />)}
      </g>
      <text x="485" y="275" textAnchor="middle" fontSize="11" letterSpacing="3" fill="#5b4a2f">CORRIDOR</text>
      <g transform="translate(895 490)" fill="#0c2128">
        <path d="M0-26L6 0 0 26-6 0z" opacity=".85" /><path d="M-26 0L0-6 26 0 0 6z" opacity=".55" />
        <text y="-32" textAnchor="middle" fontSize="11">N</text>
      </g>
    </svg>
  )
}

export default function SuiteExplorer() {
  const [plan, setPlan] = useState<FloorPlanId>('typical')
  const [suite, setSuite] = useState<string | null>(null)
  const [zoom, setZoom] = useState<'none' | 'image' | 'suite'>('none')
  const P = FLOOR_PLANS.find((p) => p.id === plan)!
  const S = ALL.find((s) => s.no === suite)

  const pick = (no: string) => setSuite(no)
  const origin = zoom === 'suite' && S ? `${pct(S.x, PLAN_W)} ${pct(S.y, PLAN_H)}` : '50% 50%'
  const scale = zoom === 'image' ? 1.7 : zoom === 'suite' ? 2.6 : 1

  return (
    <div className="sx">
      <aside className="sx-panel sx-left">
        <h3>Floor plans</h3>
        <div className="sx-plans">
          {FLOOR_PLANS.map((p) => (
            <button key={p.id} className={`sx-plan${plan === p.id ? ' on' : ''}`} onClick={() => { setPlan(p.id); setZoom('none') }}>
              {p.name}<Glyph d="M9 6l6 6-6 6" />
            </button>
          ))}
        </div>
        <div className="sx-k">Suite positions</div>
        {SUITE_WINGS.map((w) => (
          <div key={w.name}>
            <div className="sx-wing">{w.name}</div>
            <div className="sx-grid">
              {w.suites.map((s) => (
                <button key={s.no} className={suite === s.no ? 'on' : ''} onClick={() => pick(s.no)} aria-pressed={suite === s.no}>{s.no}</button>
              ))}
            </div>
          </div>
        ))}
        <button className="sx-clear" onClick={() => { setSuite(null); setZoom('none') }} disabled={!suite}>Clear selection</button>
      </aside>

      <section className="sx-panel sx-mid">
        <div className="sx-head"><h3>{P.name}</h3><span>Furnished top view</span></div>
        <div className="fp-stage">
          <div className="fp-zoom" style={{ transform: `scale(${scale})`, transformOrigin: origin }}>
            {P.img ? <img className="fp-draw" src={P.img} alt={`${P.name} plan`} draggable={false} /> : <PlanDrawing label={P.label} />}
            {ALL.map((s) => (
              <button key={s.no} className={`fp-pin${suite === s.no ? ' on' : ''}`} style={{ left: pct(s.x, PLAN_W), top: pct(s.y, PLAN_H) }} onClick={() => pick(s.no)} aria-label={`Suite ${s.no}`}>
                {s.no}
              </button>
            ))}
          </div>
        </div>
      </section>

      <aside className="sx-panel sx-right">
        <button className={`sx-zoom${zoom === 'image' ? ' on' : ''}`} onClick={() => setZoom(zoom === 'image' ? 'none' : 'image')}>
          <Glyph d={zoom === 'image' ? 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20M7.5 10.5h6' : 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20M7.5 10.5h6M10.5 7.5v6'} />
          {zoom === 'image' ? 'Zoom out' : 'Zoom image'}
        </button>
        <button className={`sx-zoom alt${zoom === 'suite' ? ' on' : ''}`} disabled={!S} onClick={() => setZoom(zoom === 'suite' ? 'none' : 'suite')}>
          <Glyph d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4M9 9h6v6H9z" />
          {zoom === 'suite' ? 'Show full floor' : 'Zoom selected suite'}
        </button>
        <hr />
        <h4>Apartment details</h4>
        {S ? (
          <>
            <div className="sx-title">Suite {S.no}</div>
            <dl>
              <dt>Floor</dt><dd>{P.name}</dd>
              <dt>Wing</dt><dd>{S.wing}</dd>
              <dt>Type</dt><dd>[TBC]</dd>
              <dt>Carpet area</dt><dd>[TBC]</dd>
            </dl>
          </>
        ) : (
          <>
            <div className="sx-title">Select a suite</div>
            <p>Choose a numbered position or select a suite directly on the floor plan.</p>
          </>
        )}
        <div className="sx-note">Unit names, sizes, floor assignments and availability require confirmation.</div>
      </aside>
    </div>
  )
}

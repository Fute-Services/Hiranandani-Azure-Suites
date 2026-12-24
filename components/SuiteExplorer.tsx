'use client'

import { useState } from 'react'
import { AREAS, AREA_NOTES, PLANS, ROOMS, type FlatType, type Plan, type PlanId } from '@/lib/data'

/* Suite Explorer: plan list and floors on the left, the plan drawing in the middle with a clickable area on
   each flat, zoom, details, carpet area statement and compass on the right. Zoom is click-only, nothing to drag. */
/* eslint-disable @next/next/no-img-element */

const pct = (v: number, of: number) => `${(v / of) * 100}%`

function Glyph({ d }: { d: string }) {
  return <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
}

/* Same orientation as the sale plan drawings: north points right. */
function Compass() {
  return (
    <svg className="compass" viewBox="0 0 120 104" role="img" aria-label="Compass: north is to the right of the plan">
      <g fill="none" stroke="#c9b28a" strokeWidth="1.5"><circle cx="52" cy="52" r="25" /><path d="M52 20v64M20 52h64" /></g>
      <path d="M84 52L52 58 46 52 52 46z" fill="#e3d3b2" />
      <path d="M20 52L52 46v12zM52 20l6 32H46zM52 84l-6-32h12z" fill="#c9b28a" opacity=".6" />
      <text x="52" y="10">W</text><text x="52" y="95">E</text><text x="10" y="52">S</text>
      <text transform="translate(98 52) rotate(90)">NORTH</text>
    </svg>
  )
}

function Statement({ plan, type }: { plan: Plan; type?: FlatType | null }) {
  const total = plan.id === 'unit' // only the unit plan drawing lists the total area
  const cols = total ? (['rera', 'other', 'total'] as const) : (['rera', 'other'] as const)
  const head = { rera: 'As per RERA', other: 'Other area', total: 'Total area' }
  return (
    <table className="cas">
      <thead>
        <tr><th rowSpan={2}>Flat type</th><th rowSpan={2}>Flat no.</th>{cols.map((c) => <th key={c} colSpan={2}>{head[c]}</th>)}</tr>
        <tr>{cols.map((c) => [<th key={`${c}m`}>sq.mt.</th>, <th key={`${c}f`}>sq.ft.</th>])}</tr>
      </thead>
      <tbody>
        {plan.statement.map(([t, nos]) => (
          <tr key={nos} className={t === type ? 'on' : undefined}>
            <td>{t?.replace('Type ', 'Type\u00a0') ?? '–'}</td><td>{nos}</td>
            {cols.map((c) => (t ? AREAS[t][c].map((v, i) => <td key={c + i}>{v}</td>) : <td key={c} colSpan={2}>Refuge</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function SuiteExplorer() {
  const [planId, setPlanId] = useState<PlanId>('typical')
  const [floor, setFloor] = useState(PLANS[0].floors[0])
  const [spotId, setSpotId] = useState<string | null>(null)
  const [zoom, setZoom] = useState<'none' | 'image' | 'spot'>('none')
  const P = PLANS.find((p) => p.id === planId)!
  const S = P.spots.find((s) => s.id === spotId)
  const isUnit = P.id === 'unit'
  const noun = isUnit ? 'unit' : 'flat'

  const openPlan = (p: Plan) => { setPlanId(p.id); setFloor(p.floors[0]); setSpotId(null); setZoom('none') }
  const clear = () => { setSpotId(null); setZoom('none') }

  const [x, y, w, h] = S?.box ?? [0, 0, P.w, P.h]
  const scale = zoom === 'image' ? 1.7 : zoom === 'spot' ? (isUnit ? 1.5 : 2.2) : 1
  // Centre the selected flat (or the whole plan), but never move the drawing's edge inside the frame.
  const shift = (c: number) => `${zoom === 'none' ? 0 : Math.min(0, Math.max(100 - 100 * scale, 50 - 100 * c * scale))}%`
  const view = zoom === 'spot' ? [(x + w / 2) / P.w, (y + h / 2) / P.h] : [0.5, 0.5]

  return (
    <div className="sx">
      <aside className="sx-panel sx-left">
        <h3>Floor plans</h3>
        <div className="sx-plans">
          {PLANS.map((p) => (
            <button key={p.id} className={`sx-plan${planId === p.id ? ' on' : ''}`} onClick={() => openPlan(p)} aria-pressed={planId === p.id}>
              {p.name}<Glyph d="M9 6l6 6-6 6" />
            </button>
          ))}
        </div>
        <div className="sx-k">{isUnit ? 'Unit types' : 'Floors'}</div>
        <div className={`sx-grid${isUnit ? ' one' : ''}`} key={P.id}>
          {isUnit
            ? P.spots.map((s) => <button key={s.id} className={spotId === s.id ? 'on' : ''} onClick={() => setSpotId(s.id)} aria-pressed={spotId === s.id}>{s.id}</button>)
            : P.floors.map((f) => <button key={f} className={floor === f ? 'on' : ''} onClick={() => setFloor(f)} aria-pressed={floor === f}>Floor {f}</button>)}
        </div>
        {P.img && <button className="sx-clear" onClick={clear} disabled={!S}>Clear selection</button>}
      </aside>

      <section className="sx-panel sx-mid">
        <div className="sx-head"><h3>{P.name}</h3><span>{isUnit ? 'Studio Type 1, Type 2 & 1BHK' : `Floor ${floor}`}</span></div>
        <div className="fp-stage">
          {P.img ? (
            <div className="fp-zoom" style={{ transform: `translate(${shift(view[0])}, ${shift(view[1])}) scale(${scale})` }}>
              <img className="fp-draw" src={P.img} width={P.w} height={P.h} alt={`${P.name} drawing`} draggable={false} />
              {P.spots.map((s) => (
                <button key={s.id} className={`fp-spot${spotId === s.id ? ' on' : ''}`} onClick={() => setSpotId(s.id)} aria-label={isUnit ? s.id : `Flat ${s.id}`} aria-pressed={spotId === s.id}
                  style={{ left: pct(s.box[0], P.w), top: pct(s.box[1], P.h), width: pct(s.box[2], P.w), height: pct(s.box[3], P.h) }} />
              ))}
            </div>
          ) : (
            <div className="fp-pending"><b>{P.name} plan</b><span>Plan image pending</span></div>
          )}
        </div>
      </section>

      <aside className="sx-panel sx-right">
        {P.img && (
          <>
            <div className="sx-zooms">
              <button className={`sx-zoom${zoom === 'image' ? ' on' : ''}`} onClick={() => setZoom(zoom === 'image' ? 'none' : 'image')}>
                <Glyph d={`M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20M7.5 10.5h6${zoom === 'image' ? '' : 'M10.5 7.5v6'}`} />
                {zoom === 'image' ? 'Zoom out' : 'Zoom image'}
              </button>
              <button className={`sx-zoom alt${zoom === 'spot' ? ' on' : ''}`} disabled={!S} onClick={() => setZoom(zoom === 'spot' ? 'none' : 'spot')}>
                <Glyph d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4M9 9h6v6H9z" />
                {zoom === 'spot' ? 'Show full plan' : `Zoom ${noun}`}
              </button>
            </div>
            <hr />
            <h4>{isUnit ? 'Unit details' : 'Apartment details'}</h4>
            {S ? (
              <>
                <div className="sx-title">{isUnit ? S.id : `Flat ${S.id}`}</div>
                <dl>
                  {isUnit && S.type ? (
                    ROOMS[S.type].map(([room, size]) => [<dt key={room}>{room}</dt>, <dd key={`${room}-size`}>{size}</dd>])
                  ) : (
                    <>
                      <dt>Floor</dt><dd>Floor {floor}</dd>
                      <dt>Type</dt><dd>{S.type ?? 'Refuge area'}</dd>
                      {S.type && <><dt>Carpet area (RERA)</dt><dd>{AREAS[S.type].rera[0]} sq.mt. / {AREAS[S.type].rera[1]} sq.ft.</dd>
                      <dt>Balcony</dt><dd>{AREAS[S.type].other[0]} sq.mt. / {AREAS[S.type].other[1]} sq.ft.</dd></>}
                    </>
                  )}
                </dl>
              </>
            ) : (
              <p>{isUnit ? 'Choose a unit type to see its room sizes.' : 'Select a flat on the floor plan to see its details.'}</p>
            )}
            <hr />
          </>
        )}
        <h4>Carpet area statement</h4>
        <Statement plan={P} type={S?.type} />
        <div className="sx-foot">
          <ol>{AREA_NOTES.map((n) => <li key={n}>{n}</li>)}</ol>
          {!isUnit && <Compass />}
        </div>
      </aside>
    </div>
  )
}

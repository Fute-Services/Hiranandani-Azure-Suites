// Self-check of lib/data.ts content: run with `npm run check` after editing content.
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const { SECTIONS, GALLERY, PHOTOS, PLANS, AREAS } = await import('../lib/data.ts')

const ids = SECTIONS.map((s) => s.id)
assert.equal(new Set(ids).size, ids.length, 'duplicate section ids')
for (const id of ['arrival', 'destination', 'suites', 'gallery', 'info', 'brochure']) assert.ok(ids.includes(id), `missing section ${id}`)
for (const s of SECTIONS) assert.ok(s.items.length > 0, `${s.id}: no items`)
assert.equal(GALLERY.length, SECTIONS.find((s) => s.id === 'gallery').items.length, 'one gallery list per Gallery tab')
assert.equal(SECTIONS.find((s) => s.id === 'info').items.length, 2, 'Project Info needs Overview + Legacy tabs')

const used = [...SECTIONS.flatMap((s) => s.items.map((i) => i.bg)), ...GALLERY.flat().map((g) => g[0])]
for (const p of used) {
  assert.ok(PHOTOS.includes(p), `unknown photo ${p}`)
  assert.ok(existsSync(new URL(`../public/media/photos/${p}.jpg`, import.meta.url)), `missing public/media/photos/${p}.jpg`)
}
// "1, 2, 5 to 11 & 14" -> [1, 2, 5..11, 14]
const flats = (s) => s.split(/,|&/).flatMap((x) => { const [a, b = a] = x.split('to').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i) })
for (const p of PLANS) {
  if (p.img) assert.ok(existsSync(new URL(`../public${p.img}`, import.meta.url)), `missing public${p.img}`)
  const type = new Map(p.statement.flatMap(([t, nos]) => flats(nos).map((n) => [String(n), t])))
  assert.equal(type.size, 15, `${p.id}: the statement must cover flats 1 to 15`)
  if (p.floors.length) for (const s of p.spots) assert.equal(s.type, type.get(s.id), `${p.id}: flat ${s.id} type differs from the statement`)
  for (const { id, box: [x, y, w, h] } of p.spots) assert.ok(x >= 0 && y >= 0 && x + w <= p.w && y + h <= p.h, `${p.id}: ${id} is outside the plan`)
}
const floors = PLANS.flatMap((p) => p.floors)
assert.equal(new Set(floors).size, floors.length, 'a floor is listed under two plans')
for (const [t, a] of Object.entries(AREAS)) for (const i of [0, 1]) assert.equal((+a.rera[i] + +a.other[i]).toFixed(2), a.total[i], `${t}: total area does not add up`)

const pending = ['location.mp4', 'brochure.pdf'].filter((f) => !existsSync(new URL(`../public/media/${f}`, import.meta.url)))
console.log(`data OK: ${SECTIONS.length} sections, ${GALLERY.flat().length} gallery images. Pending media: ${pending.join(', ') || 'none'}`)
const { MEDIA } = await import('../lib/data.ts')
for (const p of MEDIA.brochurePages) assert.ok(existsSync(new URL(`../public${p}`, import.meta.url)), `missing brochure page ${p}: run python scripts/brochure_pages.py`)
assert.ok(!existsSync(new URL(`../public/media/brochure/${String(MEDIA.brochurePages.length + 1).padStart(3, '0')}.webp`, import.meta.url)), 'more brochure pages on disk than MEDIA.brochurePages lists')
console.log(`brochure OK: ${MEDIA.brochurePages.length} flipbook pages`)

// Self-check of lib/data.ts content: run with `npm run check` after editing content.
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const { SECTIONS, GALLERY, PHOTOS, ROOMS, FLOORS, ord } = await import('../lib/data.ts')

const ids = SECTIONS.map((s) => s.id)
assert.equal(new Set(ids).size, ids.length, 'duplicate section ids')
for (const id of ['arrival', 'destination', 'community', 'suites', 'gallery', 'info', 'brochure']) assert.ok(ids.includes(id), `missing section ${id}`)
for (const s of SECTIONS) assert.ok(s.items.length > 0, `${s.id}: no items`)
assert.equal(GALLERY.length, SECTIONS.find((s) => s.id === 'gallery').items.length, 'one gallery list per Gallery tab')
assert.equal(SECTIONS.find((s) => s.id === 'info').items.length, 2, 'Project Info needs Overview + Legacy tabs')

const used = [...SECTIONS.flatMap((s) => s.items.map((i) => i.bg)), ...GALLERY.flat().map((g) => g[0]), ...Object.values(ROOMS).map((r) => r.ph)]
for (const p of used) {
  assert.ok(PHOTOS.includes(p), `unknown photo ${p}`)
  assert.ok(existsSync(new URL(`../public/media/photos/${p}.jpg`, import.meta.url)), `missing public/media/photos/${p}.jpg`)
}
assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 22, 23, 31].map(ord), ['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '23rd', '31st'])
assert.ok(FLOORS > 0)

const pending = ['location.mp4', 'brochure.pdf'].filter((f) => !existsSync(new URL(`../public/media/${f}`, import.meta.url)))
console.log(`data OK: ${SECTIONS.length} sections, ${GALLERY.flat().length} gallery images. Pending media: ${pending.join(', ') || 'none'}`)
const { MEDIA } = await import('../lib/data.ts')
for (const p of MEDIA.brochurePages) assert.ok(existsSync(new URL(`../public${p}`, import.meta.url)), `missing brochure page ${p}: run python scripts/brochure_pages.py`)
assert.ok(!existsSync(new URL(`../public/media/brochure/${String(MEDIA.brochurePages.length + 1).padStart(3, '0')}.webp`, import.meta.url)), 'more brochure pages on disk than MEDIA.brochurePages lists')
console.log(`brochure OK: ${MEDIA.brochurePages.length} flipbook pages`)

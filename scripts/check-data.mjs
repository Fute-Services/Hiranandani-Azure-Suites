// Self-check of lib/data.ts content: run with `npm run check` after editing content.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const src = readFileSync(new URL('../lib/data.ts', import.meta.url), 'utf8')
const cats = [...src.matchAll(/\{ id: '(\w+)', label:/g)].map((m) => m[1])
const items = [...src.matchAll(/\{ id: '(\w+)'(?:, cat: '(\w+)')?[^}]*?x: ([\d.]+), y: ([\d.]+)/g)]
assert.ok(cats.includes('all'), 'CATS needs an "all" entry')
const ids = items.map((m) => m[1])
assert.equal(new Set(ids).size, ids.length, 'duplicate amenity/landmark ids')
for (const [, id, cat, x, y] of items) {
  if (cat) assert.ok(cats.includes(cat), `${id}: unknown category ${cat}`)
  for (const v of [+x, +y]) assert.ok(v >= 0 && v <= 100, `${id}: position ${v} outside 0-100`)
}
const tbc = (src.match(/\[TBC\]/g) || []).length
console.log(`data OK: ${cats.length} categories, ${items.length} hotspots/landmarks, ${tbc} [TBC] placeholders pending client content`)

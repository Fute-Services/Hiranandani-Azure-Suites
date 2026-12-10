# FS3D042 · Hiranandani Azure Suites Interactive Interface

Next.js static site, same pattern as the Convention Centre interface. Sections: Home (aerial), Location (2D), Master plan (amenity hotspots), Project details, Gallery, plus the walkthrough film.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # validates lib/data.ts (ids, categories, hotspot positions)
npm run build   # writes ./out, a static folder to upload to the client's server
```

## Adding client media (no code change)

Drop files into `public/media/` with these names; each "PENDING" placeholder is replaced automatically:

| File | Used on |
|---|---|
| `aerial.jpg` | Home, Project details background |
| `location-map.jpg` | Location |
| `masterplan.jpg` | Master plan (16:9, top-down) |
| `walkthrough.mp4` | Walkthrough film |
| `amenities/a1.jpg` … `a8.jpg` | Amenity detail view |
| `gallery/01.jpg` … `08.jpg` | Gallery |
| `logo.png` | Reserved for header logo |

## Adding client content

Edit `lib/data.ts`: replace every `[TBC]`, set amenity names and categories, and set hotspot `x`/`y` (percent of the master plan image) once the final master plan is in. Run `npm run check` after.

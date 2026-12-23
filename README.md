# FS3D042 · Hiranandani Azure Suites Interactive Interface

Next.js static site built from the "Azure Suites - Sands Alibaug (polished)" prototype: header, left menu, footer with section dots, cross-fading backgrounds. Sections: Arrival, Location (location film + Google Maps connectivity), Community (master plan), Suite Explorer (elevation → floor plan → unit plan), Amenities, Gallery, Project Info / Legacy (as on Hiranandani Sands Alibaug), Brochure. Header has the 360° view; Arrival has the Vimeo walkthrough.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # validates lib/data.ts (sections, photos, gallery, floor labels)
npm run build   # writes ./out, a static folder to upload to the client's server
```

Keys: ← → sections, ↑ ↓ tabs, Esc closes the walkthrough / 360°.

## Media (no code change)

Drop files into `public/media/` with these names:

| File | Used on |
|---|---|
| `logo-light.png` | Header logo (input drive `hiranandaniLogo.png`, recoloured for the dark header) |
| `logo-dark.png` | Header logo on the pale pages (`logo-light.png` recoloured to black and grey) |
| `sands-alibaug-logo.png` | Loading screen (input drive `alibaug.jpeg`, background removed) |
| `elevation-front.jpg` | Suite Explorer elevation (959×1600; floor bands are drawn to this size) |
| `location.mp4` | Location › Location Film |
| `brochure.pdf` | Brochure |
| `360.jpg` | 360° button (equirectangular; demo image for now) |
| `photos/*.jpg` | Backgrounds, gallery, rooms (demo photos for now) |
| `info/*` | Project Info / Legacy artwork from Hiranandani Sands Alibaug |

The walkthrough is a Vimeo embed: change `MEDIA.walkthrough` in `lib/data.ts`.

## Content

All text lives in `lib/data.ts`. Replace every `[TBC]` (Project Overview copy), then run `npm run check`.

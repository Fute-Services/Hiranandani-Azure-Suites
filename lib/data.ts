/*
 * FS3D042 Hiranandani Azure Suites: all content lives here.
 * Text marked [TBC] and every media file below are pending client input.
 * To add media, drop a file into /public/media at the listed path: it appears automatically,
 * and until then a marked "PENDING" placeholder shows.
 */

export const PROJECT = {
  name: 'Hiranandani Azure Suites',
  location: '[TBC] Location',
  intro: '[TBC] Short project introduction, from client-approved content.',
  logo: '/media/logo.png',
}

export const MEDIA = {
  aerial: '/media/aerial.jpg',          // home page aerial view
  location: '/media/location-map.jpg',  // 2D location view
  masterplan: '/media/masterplan.jpg',  // top-down master plan for hotspots
  walkthrough: '/media/walkthrough.mp4',
}

export type Cat = { id: string; label: string; icon?: string }
export type Amenity = { id: string; cat: string; name: string; x: number; y: number; img: string; desc: string }
export type Landmark = { id: string; name: string; kind: string; distance: string; x: number; y: number }

export const CATS: Cat[] = [
  { id: 'all', label: 'All amenities' },
  { id: 'leisure', label: 'Leisure', icon: 'M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0' },
  { id: 'sports', label: 'Sports', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.6 5.6c3 2.6 3 10.2 0 12.8M18.4 5.6c-3 2.6-3 10.2 0 12.8' },
  { id: 'green', label: 'Landscape', icon: 'M12 21V11M12 11c-4 0-6-3-6-7 4 0 6 3 6 7zM12 14c4 0 6-3 6-7-4 0-6 3-6 7z' },
  { id: 'community', label: 'Community', icon: 'M5 21V10a7 7 0 0 1 14 0v11M3 21h18M9 21v-6a3 3 0 0 1 6 0v6' },
]

// shortcut: names, positions and descriptions are placeholders until the client's mapped amenity list arrives.
export const AMENITIES: Amenity[] = [
  { id: 'a1', cat: 'leisure', name: '[TBC] Amenity 1', x: 30, y: 35, img: '/media/amenities/a1.jpg', desc: '[TBC] Approved description.' },
  { id: 'a2', cat: 'leisure', name: '[TBC] Amenity 2', x: 45, y: 28, img: '/media/amenities/a2.jpg', desc: '[TBC] Approved description.' },
  { id: 'a3', cat: 'sports', name: '[TBC] Amenity 3', x: 60, y: 40, img: '/media/amenities/a3.jpg', desc: '[TBC] Approved description.' },
  { id: 'a4', cat: 'sports', name: '[TBC] Amenity 4', x: 70, y: 55, img: '/media/amenities/a4.jpg', desc: '[TBC] Approved description.' },
  { id: 'a5', cat: 'green', name: '[TBC] Amenity 5', x: 38, y: 62, img: '/media/amenities/a5.jpg', desc: '[TBC] Approved description.' },
  { id: 'a6', cat: 'green', name: '[TBC] Amenity 6', x: 52, y: 70, img: '/media/amenities/a6.jpg', desc: '[TBC] Approved description.' },
  { id: 'a7', cat: 'community', name: '[TBC] Amenity 7', x: 25, y: 50, img: '/media/amenities/a7.jpg', desc: '[TBC] Approved description.' },
  { id: 'a8', cat: 'community', name: '[TBC] Amenity 8', x: 64, y: 22, img: '/media/amenities/a8.jpg', desc: '[TBC] Approved description.' },
]

export const LANDMARKS: Landmark[] = [
  { id: 'l1', name: '[TBC] Landmark 1', kind: 'Connectivity', distance: '[TBC]', x: 25, y: 30 },
  { id: 'l2', name: '[TBC] Landmark 2', kind: 'Education', distance: '[TBC]', x: 70, y: 25 },
  { id: 'l3', name: '[TBC] Landmark 3', kind: 'Healthcare', distance: '[TBC]', x: 65, y: 70 },
  { id: 'l4', name: '[TBC] Landmark 4', kind: 'Retail', distance: '[TBC]', x: 30, y: 72 },
]
export const SITE = { x: 50, y: 50 } // project pin on the location map

export const DETAILS: { label: string; value: string }[] = [
  { label: 'Location', value: '[TBC]' },
  { label: 'Configuration', value: '[TBC]' },
  { label: 'Towers / floors', value: '[TBC]' },
  { label: 'Land area', value: '[TBC]' },
  { label: 'Possession', value: '[TBC]' },
  { label: 'RERA no.', value: '[TBC]' },
]

export const GALLERY: { src: string; caption: string }[] = Array.from({ length: 8 }, (_, i) => ({
  src: `/media/gallery/${String(i + 1).padStart(2, '0')}.jpg`,
  caption: `[TBC] Gallery image ${i + 1}`,
}))

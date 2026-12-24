/*
 * FS3D042 Hiranandani Azure Suites: all content lives here.
 * Structure and copy follow the "Azure Suites - Sands Alibaug (polished)" prototype.
 * Text marked [TBC] and media marked pending need client input: drop the file at the listed path.
 */

export const PROJECT = {
  name: 'Azure Bay',
  place: 'Hiranandani Sands, Alibaug',
  note: 'Premium furnished serviced apartments at Hiranandani Sands, Alibaug.',
  home: 'https://sands-glass-gallery.vercel.app', // Back to Home: Hiranandani Sands main interface, same link as the Villa interface
  splashLogo: '/media/sands-alibaug-logo.png', // input drive alibaug.jpeg (Hiranandani_alibaug_logo), background removed
}

export const MEDIA = {
  locationVideo: '/media/location.mp4',    // input drive: Hiranandani Sands MAP (2).mp4
  pano: '/media/360.jpg',                  // demo equirectangular image (Poly Haven, CC0)
  brochure: '/media/brochure.pdf',         // input drive: Hiranandani Sands Brochure Plots Sector Final.pdf
  // Flipbook pages rendered from brochure.pdf by scripts/brochure_pages.py (rerun after replacing the PDF)
  brochurePages: Array.from({ length: 108 }, (_, i) => `/media/brochure/${String(i + 1).padStart(3, '0')}.webp`),
  walkthrough: 'https://player.vimeo.com/video/1206030348?h=abb706b8ad&autoplay=1&dnt=1',
}

// Demo photos (Unsplash, from the prototype), saved locally so presentations work offline.
export const PHOTOS = ['exterior', 'night', 'living', 'bedroom', 'kitchen', 'pool', 'coast', 'garden', 'bath'] as const
export type Photo = (typeof PHOTOS)[number]
export const photo = (k: Photo) => `/media/photos/${k}.jpg`

export type SectionId = 'arrival' | 'destination' | 'suites' | 'amenities' | 'brochure' | 'gallery' | 'info'
// Gallery and Project Info sit in the right-hand rail; every other section in the left one.
export const RIGHT_RAIL: SectionId[] = ['gallery', 'info']
export type Item = { tab: string; title: string; text: string; bg: Photo }
export type Section = { id: SectionId; title: string; icon: string; items: Item[] }

export const SECTIONS: Section[] = [
  { id: 'arrival', title: 'Arrival', icon: 'M12 3l7 9-7 9-7-9z', items: [
    { tab: 'Introduction', title: 'Azure Bay', text: 'The art of effortless coastal living. Premium furnished serviced apartments within Hiranandani Sands, Alibaug.', bg: 'exterior' },
  ] },
  { id: 'destination', title: 'Location', icon: 'M12 21s-6-5.4-6-11a6 6 0 0112 0c0 5.6-6 11-6 11zM12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4', items: [
    { tab: 'Location Film', title: 'Hiranandani Sands', text: '', bg: 'coast' },
  ] },
  { id: 'suites', title: 'Suite Explorer', icon: 'M4 4h16v16H4zM4 12h9V4M13 12v8', items: [
    { tab: 'Floor Plans', title: 'Explore the floor', text: '', bg: 'exterior' },
  ] },
  { id: 'amenities', title: 'Amenities', icon: 'M3 15c2 0 2-1.5 4.5-1.5S9.5 15 12 15s2.5-1.5 4.5-1.5S19 15 21 15M3 19c2 0 2-1.5 4.5-1.5S9.5 19 12 19s2.5-1.5 4.5-1.5S19 19 21 19M8 12V5a2 2 0 014 0M14 12V5a2 2 0 014 0', items: [
    { tab: 'Swimming Pool', title: 'Resort-inspired relaxation', text: 'A refreshing retreat for residents.', bg: 'pool' },
    { tab: 'Wellness', title: 'Restore your balance', text: 'A tranquil wellness experience.', bg: 'living' },
    { tab: 'Fitness', title: 'Live actively', text: 'A dedicated fitness environment.', bg: 'living' },
    { tab: 'Dining', title: 'Gather and unwind', text: 'Hospitality-inspired dining spaces.', bg: 'kitchen' },
    { tab: 'Landscape', title: 'Reconnect with nature', text: 'Landscaped spaces for leisurely moments.', bg: 'garden' },
    { tab: 'Residents Lounge', title: 'Spaces to connect', text: 'Elegant social and relaxation spaces.', bg: 'living' },
  ] },
  { id: 'brochure', title: 'Brochure', icon: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7', items: [
    { tab: 'Brochure', title: 'Project brochure', text: 'Browse or download the Azure Bay brochure.', bg: 'exterior' },
  ] },
  { id: 'gallery', title: 'Gallery', icon: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 10.8a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6', items: [
    { tab: 'Exterior', title: 'Exterior collection', text: '', bg: 'exterior' },
    { tab: 'Interior', title: 'Interior collection', text: '', bg: 'living' },
  ] },
  { id: 'info', title: 'Project Info', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01', items: [
    { tab: 'Project Overview', title: 'Project Overview', text: '', bg: 'exterior' },
    { tab: 'The Legacy', title: 'The Hiranandani Legacy', text: '', bg: 'exterior' },
  ] },
]

// Gallery per tab of the Gallery section: [photo, title, caption]
export const GALLERY: [Photo, string, string][][] = [
  [['exterior', 'Day Elevation', 'A contemporary coastal facade, framed by landscaped edges and generous balconies.'],
   ['night', 'Night Elevation', 'The address glows after sunset with warm facade and landscape lighting.'],
   ['garden', 'Entrance Court', 'A hospitality-inspired arrival court with a landscaped drop-off.'],
   ['pool', 'Swimming Pool', 'A resort-style pool deck for slow mornings and sunset swims.'],
   ['garden', 'Landscape Gardens', 'Shaded walkways and green courts that connect the community.'],
   ['coast', 'Coastal Setting', 'Minutes from the beaches and jetties of the Alibaug coastline.']],
  [['living', 'Living Room', 'A curated lounge with sofa seating, media console and ambient lighting.'],
   ['kitchen', 'Dining', 'An intimate dining setting that opens onto the living space.'],
   ['bedroom', 'Bedroom', 'A king-size bed, upholstered headboard and built-in wardrobes.'],
   ['kitchen', 'Kitchenette', 'Modular cabinets with refrigerator, microwave and induction hob.'],
   ['bath', 'Bathroom', 'Premium sanitaryware, a stone vanity and a glass shower enclosure.'],
   ['living', 'Residents Lounge', 'Elegant social spaces to meet, relax and unwind.']],
]

// Suite Explorer. Areas and floors come from the sale plan drawings (AZURE SUITES, 26.11.2026).
export type FlatType = 'Studio Type 1' | 'Studio Type 2' | '1BHK'
export type Area = { rera: [string, string]; other: [string, string]; total: [string, string] } // [sq.mt., sq.ft.]
export const AREAS: Record<FlatType, Area> = {
  'Studio Type 1': { rera: ['30.88', '332.39'], other: ['2.10', '22.60'], total: ['32.98', '354.99'] },
  'Studio Type 2': { rera: ['35.12', '378.03'], other: ['2.10', '22.60'], total: ['37.22', '400.63'] },
  '1BHK': { rera: ['44.12', '474.90'], other: ['5.02', '54.03'], total: ['49.14', '528.93'] },
}
export const ROOMS: Record<FlatType, [string, string][]> = {
  'Studio Type 1': [['Studio apartment', `10'7" × 19'2"`], ['Kitchenette', `6'7" × 10'5"`], ['Toilet', `6'0" × 7'11"`], ['Balcony', `7'6" × 3'0"`]],
  'Studio Type 2': [['Studio apartment', `10'3" × 22'10"`], ['Kitchenette', `6'3" × 11'10"`], ['Toilet', `6'0" × 7'11"`], ['Entrance', `3'0" × 3'2"`], ['Balcony', `7'6" × 3'0"`]],
  '1BHK': [['Living', `16'10" × 10'6"`], ['Dining', `8'2" × 6'8"`], ['Kitchen', `8'0" × 6'3"`], ['Bedroom', `11'4" × 10'11"`], ['Toilet', `4'5" × 8'1"`], ['Bedroom balcony', `6'0" × 4'6"`], ['Living balcony', `4'6" × 6'0"`]],
}
export const AREA_NOTES = [
  'Minor variations up to (+/-) 3% in actual carpet areas may occur on account of site conditions / columns / finishes etc.',
  'In toilets, the carpet area are inclusive of ledge walls (if any).',
  'Convention 1 sq. mt. = 10.764 sq. ft.',
  'Other area comprise of balcony.',
]

// A spot is a clickable area [x, y, width, height] in the w × h space of its plan image; type null = refuge area.
export type Spot = { id: string; type: FlatType | null; box: [number, number, number, number] }
export type PlanId = 'typical' | 'refuge' | 'unit'
export type Plan = {
  id: PlanId; name: string; img: string; w: number; h: number
  floors: number[]                       // empty = not tied to floors (Unit plan)
  spots: Spot[]
  statement: [FlatType | null, string][] // carpet area rows: [type, flat numbers]; null = refuge area
}
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const flat = (no: number, type: FlatType | null, ...box: Spot['box']): Spot => ({ id: String(no), type, box })

export const PLANS: Plan[] = [
  {
    id: 'typical', name: 'Typical floor', img: '/media/floors/typical.webp', w: 1492, h: 728,
    // Client list. The drawing's title block leaves out the 17th floor: [TBC]
    floors: [...range(6, 9), ...range(11, 14), ...range(16, 19), ...range(21, 24), ...range(26, 29), ...range(31, 35)],
    spots: [
      flat(1, 'Studio Type 1', 342, 350, 151, 202), flat(2, 'Studio Type 1', 185, 350, 156, 202),
      flat(3, 'Studio Type 2', 32, 319, 150, 232), flat(4, '1BHK', 45, 18, 159, 299),
      flat(5, 'Studio Type 1', 204, 80, 155, 206), flat(6, 'Studio Type 1', 359, 80, 155, 206),
      flat(7, 'Studio Type 1', 514, 80, 156, 206), flat(8, 'Studio Type 1', 670, 80, 155, 206),
      flat(9, 'Studio Type 1', 825, 80, 155, 206), flat(10, 'Studio Type 1', 980, 80, 156, 206),
      flat(11, 'Studio Type 1', 1136, 80, 155, 206), flat(12, '1BHK', 1291, 18, 157, 299),
      flat(13, 'Studio Type 2', 1312, 319, 158, 232), flat(14, 'Studio Type 1', 1157, 350, 154, 202),
      flat(15, 'Studio Type 1', 1001, 350, 155, 202),
    ],
    statement: [['Studio Type 1', '1, 2, 5 to 11, 14, 15'], ['Studio Type 2', '3 & 13'], ['1BHK', '4 & 12']],
  },
  {
    id: 'refuge', name: 'Refuge floor', img: '/media/floors/refuge.webp', w: 1294, h: 666,
    floors: [5, 10, 15, 20, 25, 30],
    spots: [
      flat(1, 'Studio Type 1', 296, 294, 131, 176), flat(2, 'Studio Type 1', 160, 294, 135, 176),
      flat(3, 'Studio Type 2', 27, 267, 130, 202), flat(4, '1BHK', 38, 4, 138, 261),
      flat(5, 'Studio Type 1', 176, 58, 135, 180), flat(6, 'Studio Type 1', 311, 58, 135, 180),
      flat(7, 'Studio Type 1', 445, 58, 135, 180), flat(8, 'Studio Type 1', 581, 58, 135, 180),
      flat(9, 'Studio Type 1', 715, 58, 135, 180), flat(10, 'Studio Type 1', 850, 58, 135, 180),
      flat(11, 'Studio Type 1', 985, 58, 135, 180), flat(12, '1BHK', 1120, 4, 136, 261),
      flat(13, null, 1138, 265, 137, 203), flat(14, 'Studio Type 1', 1003, 294, 134, 176),
      flat(15, 'Studio Type 1', 868, 294, 135, 176),
    ],
    statement: [['Studio Type 1', '1, 2, 5 to 11, 14, 15'], ['Studio Type 2', '3'], ['1BHK', '4 & 12'], [null, '13']],
  },
  {
    id: 'unit', name: 'Unit plan', img: '/media/floors/unit.webp', w: 1162, h: 632,
    floors: [],
    spots: [
      { id: 'Studio Type 1', type: 'Studio Type 1', box: [28, 178, 314, 452] },
      { id: 'Studio Type 2', type: 'Studio Type 2', box: [398, 128, 354, 502] },
      { id: '1BHK', type: '1BHK', box: [758, 0, 394, 630] },
    ],
    statement: [['Studio Type 1', '1, 2, 5 to 11, 14, 15'], ['Studio Type 2', '3 & 13'], ['1BHK', '4 & 12']],
  },
]

// Project Info: same layout as Hiranandani Sands Alibaug. Overview copy is pending client input.
export const INFO = {
  title: 'Project Overview',
  tagline: '[TBC] Tagline',
  text: 'Azure Bay brings premium furnished serviced apartments to Hiranandani Sands, Alibaug. [TBC] Approved overview copy.',
  sections: [1, 2, 3].map((n) => ({ title: `[TBC] Highlight ${n}`, points: ['[TBC]', '[TBC]', '[TBC]'] })),
}

// Group legacy copy, identical to Hiranandani Sands Alibaug.
export const LEGACY = {
  title: ['The Hiranandani Legacy:', 'Over 45 Years of Excellence'],
  sub: 'A Foundation of Trust',
  text: 'Established in 1978, the Hiranandani Group is one of Mumbai’s most prestigious real estate developers, built on a vision of creating a "New India" through self-sufficient and enduring townships.',
  stats: [
    { value: '45+ Years', icon: '/media/info/years_icon.png', text: 'of exceeding expectations' },
    { value: '100+ Awards', icon: '/media/info/awards_icon.png', text: 'won for excellence in development.' },
    { value: '22,000+ Families', icon: '/media/info/families_icon.png', text: 'happy calling our townships home.' },
  ],
  serving: 'Powai, Panvel, Chennai, Thane, Gandhinagar, Khandala',
}


/*
 * FS3D042 Hiranandani Azure Suites: all content lives here.
 * Structure and copy follow the "Azure Suites - Sands Alibaug (polished)" prototype.
 * Text marked [TBC] and media marked pending need client input: drop the file at the listed path.
 */

export const PROJECT = {
  name: 'Azure Suites',
  place: 'Sands Alibaug',
  note: 'Premium furnished serviced apartments at Hiranandani Sands, Alibaug.',
  logo: '/media/logo-light.png',        // input drive hiranandaniLogo.png, grey text made ivory for the dark header
  splashLogo: '/media/sands-alibaug-logo.png', // input drive alibaug.jpeg (Hiranandani_alibaug_logo), background removed
}

export const MEDIA = {
  elevation: '/media/elevation-front.jpg', // 959×1600, floor overlay is drawn to this size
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

export type SectionId = 'arrival' | 'destination' | 'community' | 'suites' | 'amenities' | 'gallery' | 'info' | 'brochure'
export type Item = { tab: string; title: string; text: string; bg: Photo; place?: string }
export type Section = { id: SectionId; title: string; icon: string; items: Item[] }

export const SECTIONS: Section[] = [
  { id: 'arrival', title: 'Arrival', icon: 'M12 3l7 9-7 9-7-9z', items: [
    { tab: 'Introduction', title: 'Azure Suites', text: 'The art of effortless coastal living. Premium furnished serviced apartments within Hiranandani Sands, Alibaug.', bg: 'exterior' },
  ] },
  { id: 'destination', title: 'Destination', icon: 'M12 21s-6-5.4-6-11a6 6 0 0112 0c0 5.6-6 11-6 11zM12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4', items: [
    { tab: 'Location Film', title: 'Hiranandani Sands', text: 'A coastal township in Alibaug, on the Konkan coast of Maharashtra.', bg: 'coast' },
    { tab: 'Location Map', title: 'Discover Alibaug', text: 'A coastal destination on the Konkan coast of Maharashtra.', bg: 'coast', place: 'Alibaug' },
    { tab: 'Sea Connectivity', title: 'Mandwa Jetty', text: 'Regional ferry connectivity linking Alibaug with Mumbai.', bg: 'coast', place: 'Mandwa Jetty' },
    { tab: 'Road Connectivity', title: 'Atal Setu', text: 'Road connectivity to Mumbai via Navi Mumbai and the Atal Setu.', bg: 'coast', place: 'Atal Setu' },
    { tab: 'Landmarks', title: 'Nagaon Beach', text: 'The surrounding coastline, beaches and leisure destinations.', bg: 'coast', place: 'Nagaon Beach' },
    { tab: 'Mumbai Connection', title: 'Gateway of India', text: 'Passenger ferry connection from South Mumbai.', bg: 'coast', place: 'Gateway of India' },
  ] },
  { id: 'community', title: 'Community', icon: 'M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.6-3 2.6-5 5-5s4.4 2 5 5M11 20c.6-3 2.6-5 5-5s4.4 2 5 5', items: [
    { tab: 'Master Plan', title: 'A larger vision', text: 'Discover how Azure Suites sits within the wider Sands Alibaug community.', bg: 'garden' },
    { tab: 'Parcel Location', title: 'Azure Suites', text: 'A distinctive address within the larger community.', bg: 'exterior' },
    { tab: 'Community Lifestyle', title: 'Beyond your residence', text: 'Landscaped streets, open spaces and shared amenities for a considered community lifestyle.', bg: 'garden' },
  ] },
  { id: 'suites', title: 'Suite Explorer', icon: 'M4 4h16v16H4zM4 12h9V4M13 12v8', items: [
    { tab: 'Elevation', title: 'Choose your floor', text: 'Hover over the tower and click a floor to open its plan.', bg: 'exterior' },
    { tab: 'Floor Plan', title: 'Explore the floor', text: 'Click a suite to open its plan.', bg: 'exterior' },
    { tab: 'Unit Plan', title: 'Your private retreat', text: 'Click any room to see how it lives.', bg: 'living' },
    { tab: 'View from Suite', title: 'A coastal perspective', text: 'Illustrative view from a suite.', bg: 'coast' },
  ] },
  { id: 'amenities', title: 'Amenities', icon: 'M3 15c2 0 2-1.5 4.5-1.5S9.5 15 12 15s2.5-1.5 4.5-1.5S19 15 21 15M3 19c2 0 2-1.5 4.5-1.5S9.5 19 12 19s2.5-1.5 4.5-1.5S19 19 21 19M8 12V5a2 2 0 014 0M14 12V5a2 2 0 014 0', items: [
    { tab: 'Swimming Pool', title: 'Resort-inspired relaxation', text: 'A refreshing retreat for residents.', bg: 'pool' },
    { tab: 'Wellness', title: 'Restore your balance', text: 'A tranquil wellness experience.', bg: 'living' },
    { tab: 'Fitness', title: 'Live actively', text: 'A dedicated fitness environment.', bg: 'living' },
    { tab: 'Dining', title: 'Gather and unwind', text: 'Hospitality-inspired dining spaces.', bg: 'kitchen' },
    { tab: 'Landscape', title: 'Reconnect with nature', text: 'Landscaped spaces for leisurely moments.', bg: 'garden' },
    { tab: 'Residents Lounge', title: 'Spaces to connect', text: 'Elegant social and relaxation spaces.', bg: 'living' },
  ] },
  { id: 'gallery', title: 'Gallery', icon: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 10.8a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6', items: [
    { tab: 'Exterior', title: 'Exterior collection', text: '', bg: 'exterior' },
    { tab: 'Interior', title: 'Interior collection', text: '', bg: 'living' },
  ] },
  { id: 'info', title: 'Project Info', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01', items: [
    { tab: 'Project Overview', title: 'Project Overview', text: '', bg: 'exterior' },
    { tab: 'The Legacy', title: 'The Hiranandani Legacy', text: '', bg: 'exterior' },
  ] },
  { id: 'brochure', title: 'Brochure', icon: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7', items: [
    { tab: 'Brochure', title: 'Project brochure', text: 'Browse or download the Azure Suites brochure.', bg: 'exterior' },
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

export const FLOORS = 31
export const SUITES = ['A', 'B', 'C', 'D'] as const

export type RoomId = 'living' | 'dining' | 'bedroom' | 'kitchen' | 'bath' | 'balcony'
export const ROOMS: Record<RoomId, { name: string; ph: Photo; t: string }> = {
  living: { name: 'Living Room', ph: 'living', t: 'A curated lounge with sofa seating, media console and ambient lighting, opening onto the balcony.' },
  dining: { name: 'Dining', ph: 'kitchen', t: 'An intimate dining setting beside the living area, ideal for relaxed meals.' },
  bedroom: { name: 'Bedroom', ph: 'bedroom', t: 'King-size bed, upholstered headboard, wardrobes and bedside furniture.' },
  kitchen: { name: 'Kitchenette', ph: 'kitchen', t: 'Modular cabinets with refrigerator, microwave and induction hob.' },
  bath: { name: 'Bathroom', ph: 'bath', t: 'Premium sanitaryware, vanity and a glass shower enclosure.' },
  balcony: { name: 'Balcony', ph: 'coast', t: 'A private outdoor deck with open coastal views.' },
}

// Project Info: same layout as Hiranandani Sands Alibaug. Overview copy is pending client input.
export const INFO = {
  title: 'Project Overview',
  // Copy and image identical to Hiranandani Sands Alibaug (project-alibaug.vercel.app/project-info).
  tagline: 'A Destination Beyond Ordinary',
  text: 'Hiranandani Sands is a destination-led coastal township that brings together nature, hospitality, recreation and residences to create a unique lifestyle experience in Alibaug.',
  sections: [
    { title: 'Nature At Its Core', points: ['3 KM+ Coastline', '100+ Acres Wetlands', '27+ Acres Reserve Forest'] },
    { title: 'Life By The Water', points: ['Private Jetty', 'Yacht Club', 'Water Sports Arena'] },
    { title: 'Destination Living', points: ['5-Star Hospitality', 'Retail & Dining Experiences', 'Entertainment & Recreation'] },
  ],
  image: '/media/info/overview.webp',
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

// "1st", "2nd", "3rd", "11th", "21st" …
export const ord = (n: number) => n + (['th', 'st', 'nd', 'rd'][((n % 100) - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th')

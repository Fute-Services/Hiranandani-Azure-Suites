# FS3D042 Azure Suites: status, 16 Dec 2026

## Build

| | |
|---|---|
| Build commit | `ddc9aa7` (branch `client-feedback-dec15`, PR #4, not merged) |
| Built on | `main` at `b2a88c5` + client feedback of 15 Dec |
| Vercel deployment | `dpl_9L3izkcnWF8wwoqvkjVb52JYe6wu`, Ready, 15 Dec 15:27 IST |
| URL | https://hiranandani-azure-suites.vercel.app (**production, public**; see HOLD note) |
| Checks | `tsc` pass, `npm run check` pass (8 sections, 12 gallery images, 108 brochure pages, no missing files) |

**HOLD note:** the 16 Dec instruction is to hold deployment until QA PASS. This build is already live on the production URL, deployed on 15 Dec. Pausing the Vercel project takes it offline.

## Asset map

All files are under `public/media/`, and every one returned HTTP 200 on the deployed URL (checked 16 Dec).

| File | Used on | Source | Approved? |
|---|---|---|---|
| `logo-light.png` | Header | Input drive `hiranandaniLogo.png` (grey text recoloured ivory for the dark header) | Client media |
| `sands-alibaug-logo.png` | Loading screen | Input drive `alibaug.jpeg` (background removed) | Client media |
| `location.mp4` | Destination › Location Film | Input drive `Hiranandani Sands MAP (2).mp4` | Client media |
| `brochure.pdf` | Brochure download | Input drive `Hiranandani Sands Brochure Plots Sector Final.pdf` | Client media, but it is the Sands **plots** brochure |
| `brochure/001–108.webp` | Brochure flipbook | Rendered from `brochure.pdf` (`scripts/brochure_pages.py`) | Derived from the brochure above |
| Vimeo 1206030348 | Watch walkthrough | Client link `vimeo.com/1206030348/abb706b8ad` | Client media |
| `info/overview.webp` | Project Info › Overview image | Hiranandani Sands Alibaug project | Approved on the Alibaug project |
| `info/legacy.webp`, `legacy-circle.png`, `circle.png`, `gold-line.png`, `legacy-button.png`, `back.png`, `years/awards/families_icon.png` | Project Info › Overview / Legacy | Hiranandani Sands Alibaug project | Approved on the Alibaug project |
| `elevation-front.jpg` | Suite Explorer › Elevation | Extracted from the prototype `Azure Suites - Sands Alibaug (polished).html` | **Not confirmed** |
| `photos/exterior.jpg`, `night.jpg` | Arrival background, Community, Gallery › Exterior | Stock (Unsplash), from the prototype | **Demo** |
| `photos/living.jpg`, `bedroom.jpg`, `kitchen.jpg`, `bath.jpg` | Unit Plan rooms, Amenities, Gallery › Interior | Stock (Unsplash), from the prototype | **Demo** |
| `photos/pool.jpg`, `garden.jpg`, `coast.jpg` | Amenities, Community, Destination, View from Suite | Stock (Unsplash), from the prototype | **Demo** |
| `360.jpg` | 360° button | Poly Haven `hotel_rooftop_balcony` (CC0) | **Demo** |
| Google Maps embeds | Destination › Map / Sea / Road / Landmarks / Mumbai | `maps.google.com` search for Alibaug, Mandwa Jetty, Atal Setu, Nagaon Beach, Gateway of India | Locations not confirmed |

## Hotspot results (deployed build, Chrome desktop 1568×772, 16 Dec)

| Hotspot | Result |
|---|---|
| Elevation floor bands | **31/31 pass**: each opens Floor Plan with the matching floor (1st … 31st) |
| Floor Plan suites A–D | **4/4 pass**: each opens Unit Plan |
| Unit Plan rooms | **6/6 pass**: Bedroom, Dining, Bathroom, Kitchenette, Living Room, Balcony |
| Master Plan parcel | Pass: opens Suite Explorer |
| Destination tabs (Location Film + 5 maps) | 6/6 pass; film plays (20 s, no error); maps load the named places |
| Gallery thumbnails | Exterior 6/6, Interior 6/6 pass |
| Project Info › The Legacy / Back | Pass / pass |
| Brochure | Pass: next page (1→2/108), zoom 100→125→100% stays on the page, download link `/media/brochure.pdf` |
| 360° open / close | Pass / pass |
| Walkthrough (Vimeo) | Pass: opens player 1206030348 |
| Broken images | None |

Not yet tested: phone and tablet layouts, Safari and Firefox, slow network. Independent QA has not run.

## Missing approved media

1. **Interior and exterior renders** for Azure Suites. All 9 photos are stock demo images: backgrounds, gallery, rooms and amenities.
2. **360° panorama** of Azure Suites. A demo image is in place.
3. **Elevation**: approval of `elevation-front.jpg`, plus the floor count. **31 floors is assumed**, and the floor bands are drawn to this image.
4. **Floor plan, unit plan, master plan / parcel**: approved drawings. Current versions are illustrative SVGs. Suite letters A–D and the 6 room types are assumed.
5. **Amenity images**: pool, wellness, fitness, dining, landscape and residents' lounge. All use demo photos.
6. **View from Suite** image.
7. **Azure Suites brochure**. The supplied PDF is the Sands plots brochure.
8. **Project Overview copy** specific to Azure Suites. The Sands township copy is used, as requested on 15 Dec.
9. **Confirmation of map locations**: Mandwa Jetty, Atal Setu, Nagaon Beach, Gateway of India.

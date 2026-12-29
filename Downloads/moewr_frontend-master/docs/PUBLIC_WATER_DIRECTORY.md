# Public water directory and detail pages

## Delivered

- `/water-infrastructure` is now a searchable public directory. The homepage summary and `/water-infrastructure/map` remain available.
- Search by water point code or village/site. Filter by region, district, source type and all registry operational statuses. Region changes clear district and page; search/filter submission starts at page one.
- URL query parameters preserve applied filters for sharing and browser navigation.
- Server-side pagination uses 12 records per page, independent of the 1,000-marker overview preview cap.
- `/water-infrastructure/points/:code` provides a directly addressable public detail page with type, region, district, village, status, last-updated date and map.
- Directory cards and map popups link to details. English and Somali interface text follows the language switch.
- No administrative controls. Photos/documents remain excluded because the existing attachment schema does not identify approved public images.

## Backend

Added two anonymous GET routes to `backend/Router/waterPoint/publicWaterRoutes.js`:

- `/api/public/water-infrastructure/points?q=&region=&district=&type=&status=&page=`
- `/api/public/water-infrastructure/points/:code`

Both require database readiness and read only active registry records. Queries explicitly select safe fields. Responses project public code, type, region/district names, village, status, coordinates and last-updated timestamp. Region/district filters expose only option IDs and names. No notes, photos, documents, user references, implementation details or audit history are returned. The timestamp is record metadata, not an assessment date or proof of current water quality.

Filters validate scalar inputs, enums, ObjectIds and page bounds. Search is a length-bounded escaped literal expression. Query timeouts are bounded at 10 seconds. Missing/archived detail returns 404; service failure returns a generic 503. Existing admin authentication remains intact.

## Frontend files

Added `WaterDirectory.jsx`, `WaterPointDetail.jsx`, `usePublicRequest.js`, `directoryCopy.js`, `waterDirectory.css` under `src/publicWater/`, plus `tests/public-directory.test.jsx` and this report. Modified `src/App.jsx` and `src/publicWater/PublicWaterMap.jsx`. Backend integration coverage extends `backend/tests/waterRegistry.test.js`.

The new directory/detail requests use the existing `VITE_API_BASE_URL` with `/api/public/water-infrastructure/points`. They omit credentials, never read admin tokens, abort stale requests and time out after 15 seconds. Loading, retry, empty search and unavailable-detail states are distinct. The optional overview snapshot URL does not change these directory/detail routes.

Cards use three/two/one columns and forms three/two/one columns across desktop/tablet/mobile breakpoints. Detail facts and map stack on narrow screens. Inputs have labels, buttons have disabled pagination states, request feedback is announced, and focus styles are visible.

## Deployment and verification

Deploy backend and frontend together; no database migration or environment variable addition is required. No push or deployment was performed here. Browser visual verification remains unavailable in this session; automated tests cover API behavior and page interactions, not screenshot appearance.

Backend suite: 36/36 passed. Frontend suite: 99/99 passed across ten files. Production build passed in 30.44 seconds with the existing large-chunk warning. ESLint passed with zero errors and six existing legacy hook-dependency warnings. Syntax and diff checks passed.

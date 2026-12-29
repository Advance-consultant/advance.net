# Public Water Infrastructure Overview

## 1. Files added

- `src/publicWater/WaterOverview.jsx`: bilingual public presentation shared by the homepage and public destination pages.
- `src/publicWater/waterOverview.css`: scoped responsive styles.
- `src/publicWater/PublicWaterMap.jsx`: lazy-loaded Leaflet preview with public-field popups and OpenStreetMap attribution.
- `src/publicWater/data.js`: public-only fetch, validation and field projection.
- `tests/public-water.test.jsx`: privacy projection, coordinates, empty state, public links, request credentials, retry and cancellation tests.
- `docs/PUBLIC_WATER_OVERVIEW.md`: implementation and API contract.

## 2. Files modified

- `src/component/home.jsx`: exactly one overview section immediately before Ministry Officials (moved there at the user's request); name the existing homepage loading status for independent accessibility/testing.
- `src/App.jsx`: two public routes with public header/footer and fixed-header clearance.
- `tests/home-recovery.test.jsx`: scope the previous loading assertion to homepage fetching, since the new section independently reports its empty state.

## 3. Homepage section

Water Infrastructure Overview includes six summary cards, map preview, regional distribution bars with readable counts, the public planning/transparency note, and two CTAs. English/Somali follow the existing language switch. Unknown counts display an em dash; actual API zero counts display zero. No sample records or invented totals are shipped.

## 4. Data source

The frontend now defaults to `GET /api/public/water-infrastructure` on the existing API base URL. The new anonymous backend route reads active records from `water_registry_points`, computes all six counts and regional totals, and returns at most 1,000 map points. All active registered water points are included; archived records are excluded. This implements the requested display of existing infrastructure without adding a separate publication flag. The authenticated admin routes remain protected.

The backend explicitly projects only public code, source type, region/district names, village/site, status and coordinates. Private notes, implementation details, documents, attachments, audit fields and user references are excluded. An optional `VITE_PUBLIC_WATER_OVERVIEW_URL` can override the endpoint; no override is required. Deploy both backend and frontend to activate the connection. The endpoint implements the following contract; client projection is additional protection, not an access-control boundary.

```typescript
type PublicSnapshot = {
  public: true;
  summary: {
    total: number;
    boreholes: number;
    shallowWells: number;
    functional: number;
    nonFunctional: number;
    underMaintenance: number;
  };
  regions: Array<{ name: string; count: number }>;
  gis: {
    type: 'FeatureCollection';
    features: Array<{
      type: 'Feature';
      geometry: { type: 'Point'; coordinates: [number, number] }; // longitude, latitude
      properties: {
        code: string; type: string; region: string; district: string;
        village: string; status: string;
      };
    }>;
  };
};
```

Counts must be nonnegative safe integers. Return one complete regional summary; GIS may be a bounded public preview. The map explicitly labels the number of locations shown, rather than presenting it as the total registry size. Only approved public coordinates should be published. Popup projection drops extra fields and rejects invalid coordinates. No documents, internal notes, audit history, attachments or user information appear. The `public` flag identifies the response contract; it is not proof of server-side publication authorization.

## 5. Public routes

- `/water-infrastructure`: searchable public directory with region, district, type and status filters (see `PUBLIC_WATER_DIRECTORY.md`).
- `/water-infrastructure/points/:code`: public detail page for an active water point.
- `/water-infrastructure/map`: the same public snapshot with an expanded map.

Both work without login and stay separate from `/water-registry/*`. Neither offers edit/delete/admin controls.

## 6. Loading, empty and error behavior

- Default configuration: fetch the public endpoint on the existing API base URL.
- Pending request: loading text, unknown counts and `aria-busy` on the stat group.
- 404/204: unpublished/empty state. Valid zero-total response: empty message with true zeros.
- HTTP failure, invalid response or 15-second timeout: public-friendly error with retry; no raw server errors.
- No GIS/region records: independent map/list placeholders while valid totals remain visible.
- Requests omit credentials and cancel on unmount. Failed map coordinates are omitted. Map code and tile requests only load when valid public points exist; wheel zoom is disabled for normal page scrolling.

## 7. Responsive behavior

Stat cards use six columns on desktop, three below 1000px, and two below 700px. Map and regions stack on mobile, CTA buttons become full width, headings scale fluidly, and all new CSS is scoped to `.pwi`. Map heights are 290px on the homepage and 520px on the map page (400px mobile). Controls have visible keyboard focus. Browser visual verification could not run because the in-app browser discovery returned no available browsers; responsive behavior is implemented in CSS, not claimed visually verified.

## 8. Validation

- Full frontend test suite: 95/95 passed across nine files.
- ESLint: zero errors; six existing hook-dependency warnings in legacy components.
- Production build: passed; existing large-chunk and Browserslist freshness warnings remain.
- Browser visual verification unavailable as described above.

Backend route added: `backend/Router/waterPoint/publicWaterRoutes.js`; mounted in `backend/server.js`. Isolated integration coverage added in `backend/tests/waterRegistry.test.js`. Backend suite: 35/35 passed, including anonymous reads of actual test database records and exclusion of archived/private data. No backend deployment or frontend publication is performed by this change.

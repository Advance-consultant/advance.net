# 1. Executive Summary

Implemented the separate Water Point Registry & GIS frontend and its required authentication foundation in the existing Jubaland frontend. The registry uses only `/api/water-registry` endpoints. Existing Water Project and Energy Project domain directories, payloads and API names were preserved.

The module includes an overview dashboard, server-paginated list, five-step create/edit form, point details, GIS/nearby search, reports, admin Region/District management, append-only assessments, private photo/PDF uploads and authenticated previews/downloads. English and Somali translations are included.

Validation: **43 tests pass**; lint exits successfully with **0 errors and 7 untouched legacy warnings**; production build passes. No production API/data/storage/device was used by tests. Browser visual QA is **NOT VERIFIED**: the in-app browser was unavailable after the documented connection/discovery attempt. Responsive and accessibility behavior was reviewed in source and exercised where possible in jsdom component tests.

# 2. Files Added

Paths below are relative to `frontend/`.

```text
src/lib/auth.js
src/lib/useAuth.js
src/services/waterRegistryApi.js
src/locales/eng/registry.json
src/locales/som/registry.json
src/registry/
  Routes.jsx
  Layout.jsx
  Points.jsx
  PointForm.jsx
  Details.jsx
  Summary.jsx
  GIS.jsx
  Map.jsx
  Regions.jsx
  LocationSelect.jsx
  Filters.jsx
  Assessments.jsx
  Files.jsx
  domain.js
  useRequest.js
  ui.jsx
  registry.css
tests/
  setup.js
  auth-domain.test.jsx
  api.test.js
  workflows.test.jsx
  legacy-map.test.jsx
  reports-masters.test.jsx
vitest.config.js
docs/WATER_REGISTRY_FRONTEND_IMPLEMENTATION.md
```

Root `audit/` also contains saved lint/build/test evidence from this implementation. Those files are not application runtime code.

# 3. Files Modified

| File | Change |
| --- | --- |
| `package.json`, `package-lock.json` | Map dependencies, minimal test dependencies and test scripts |
| `src/App.jsx` | Lazy registry route group; admin-only account management guard |
| `src/pages/protectedRouter.jsx` | Blocking canonical-auth guard with optional role allowlist |
| `src/component/Admin/AdminLogin.jsx` | Canonical auth save, submission pending state, removal of commented historical copies and raw catch logging |
| `src/component/Admin/api.js` | Canonical token accessor and 401 behavior for the shared legacy Axios client |
| `src/component/Admin/Dashboard.jsx` | Distinct Water registry link, canonical reactive auth, shared logout, navigation semantics, compact registry layout mode; Users link admin-only |
| `src/component/Admin/AdminForm.jsx`, `userTable.jsx` | Existing account requests use the authenticated shared client; password inputs use password type |
| `src/component/Admin/user_dashboard.jsx` | Logout invokes canonical cleanup |
| `src/pages/logins/AdminLogin.jsx`, `AdminRegistration.jsx` | Unreachable stale alternative implementations now re-export the active components; no alternate token storage writer |
| `src/component/department/warehouse.jsx` | Remove three unused mutation handlers that caused lint errors; public read-only table behavior retained |
| `src/i18n.js` | Add the registry namespace without changing existing namespaces |

No backend files were changed in this frontend phase. No Water/Energy project domain files were modified.

# 4. Auth Foundation Changes

`auth.js` provides `getStoredAuth`, `getAccessToken`, `getCurrentUser`, `getCurrentRole`, `isAuthenticated`, `clearAuth`, `saveAuth`, `decodeToken`, `tokenExpired` and event subscription. `localStorage.admin = {token,user,role}` is the only identity source. The obsolete standalone `token` key is removed during save/logout and never read for authentication.

Missing/malformed JSON, missing token, missing user identity, missing role and invalid/expired JWT expiry return unauthenticated. JWT decoding is an expiration UX check, **not signature verification**. The backend remains authoritative for account existence, current role and all operations.

`useAuth` responds to local auth changes, cross-tab storage events and expiry timers. ProtectedRouter blocks children before mount and redirects unauthenticated sessions to `/AdminLogin`; optional `allowedRoles` displays an access-denied state for authenticated users outside the allowlist. Existing wrapped legacy routes do not inherit registry-only roles. AdminSidebar uses the same auth state instead of maintaining a separate JWT-decoding implementation.

Registry/shared-client 401 responses clear auth and navigate to login. Registry 403 responses preserve authentication and show access denied. There is no new refresh-token or current-account endpoint; the frontend does not invent either.

# 5. Registry API Client

`waterRegistryApi.js` uses `${API_BASE_URL}/api/water-registry`, with trailing slash normalization and a 30-second timeout. It attaches the current canonical Bearer token per request, supports query serialization, abort signals, JSON GET/POST/PUT/DELETE, multipart uploads and private blob GETs. Server field errors are extracted alongside status/message. There are no guessed alternative endpoints or automatic mutation retries.

Explicit methods cover Region/District listing and management; WaterPoint list/detail/create/update/archive; GIS, nearby and summary; assessment create/history/detail; point photos/documents; assessment photos; and both private download endpoint variants. Download requests are built from parent/file IDs, never from legacy public R2 URL helpers.

`useRequest` aborts obsolete requests and ignores stale completions, including mocked transports that do not honor cancellation. Pages use these methods rather than scattered direct Axios requests. The existing unrelated raw legacy API calls were not globally refactored.

# 6. Routes Added

| Route | Page | Allowed roles |
| --- | --- | --- |
| `/water-registry` | Overview summary | admin, water |
| `/water-registry/water-points` | Server-paginated list | admin, water |
| `/water-registry/water-points/new` | Five-step creation | admin, water |
| `/water-registry/water-points/:id` | Details, files, history | admin, water |
| `/water-registry/water-points/:id/edit` | Point editing | admin, water |
| `/water-registry/gis` | Marker pages and nearby search | admin, water |
| `/water-registry/reports` | Grouped reports | admin, water |
| `/water-registry/regions` | Region/District management | admin only |

The outer route blocks anonymous, energy and admin/hr before registry children mount. A second admin-only guard protects management. Unknown registry paths render a bounded empty state. Existing Water Project routes remain separate and unchanged.

# 7. Sidebar Changes

The existing Water section retains all six project list/create/achievement/photo links and adds a distinct **Water Point Registry & GIS** link. The section remains visible only to admin/water. Navigation uses NavLink semantics and section buttons expose expanded state. The registry itself has overview/list/GIS/reports/settings tabs with active styles and a language switcher.

The registry passes `compact` to AdminSidebar so the sidebar's old minimum-height wrapper does not create a blank full-screen region above new page content. Existing legacy consumers retain the default layout behavior. The mobile menu starts closed and its toggle remains available; desktop navigation stays visible.

# 8. Dashboard

Official total, Borehole, Shallow Well, Functional, Non-functional and Under-maintenance cards read backend `/summary` fields directly. They are never calculated from the current point-list page.

The dashboard shares scope filters with list/map/reports: Region, dependent District, Village/Site, type, status, year, implementer, funder, contractor, search and active/archive state. A selectable Recharts bar chart avoids crowding the first screen. Group choices cover all supported backend categories. Group table/chart pages are explicitly labeled as partial group pages, while summary cards retain full-scope totals.

# 9. Region/District Management

Admin-only management supports list, create, rename/code edits, deactivate and reactivate via supported PUT behavior. Lists use backend page/limit and active/inactive filters. District lists are filterable by Region. Editing a District disables its Region field and omits Region from the PUT payload, preserving the backend no-reparenting rule.

Deactivation/reactivation uses an accessible confirmation dialog. Backend 409 dependency conflicts remain visible instead of being treated as successful deletes. A successful master mutation refreshes dependent Region option lists, including the sibling District form.

Controlled RegionSelect/DistrictSelect provide labels, loading/error/disabled/empty states and explicit additional option-page loading (100 per request). Changing Region clears District. District requests are aborted/ignored on a Region change so earlier responses cannot replace current options. No geographic names are hard-coded outside isolated test fixtures.

# 10. Water Point List

The separate physical-infrastructure table shows generated code, type, Region, District, Village/Site, operational status, implementer, year and actions. It defaults to page 1, limit 50 and sort `-createdAt`; selectable limits are 25/50/100 and supported sort keys match the backend. Filters are applied to server requests and pagination resets when scope/sort/page-size changes.

The list does not fetch the whole registry or compute official totals locally. Horizontal overflow supports narrow viewports. Archived records can be listed, viewed and downloaded; edit controls are hidden for archived points. Archive is offered from details only to admins.

# 11. Water Point Form

Five sections: Basic Information; Location & GIS; Implementation Details; Technical/Beneficiary Details; Review & Save. This is newly written WaterPoint form state, not a cloned WaterProject payload.

Validation covers required type/status/Region/District/site, finite longitude ±180 and latitude ±90, construction year 1800 through the current UTC year, nonfuture/matching completion date, nonnegative measurements, safe whole-number beneficiary counts and yield-unit dependency. Server field errors are associated with controls, including coordinate-field mapping.

The review displays type, geography, site, coordinates, status, implementer/funder/contractor/year and optional technical/beneficiary values. A synchronous submission lock plus disabled saving state prevents double submission. Photos/PDFs are uploaded after creation from details.

Payloads whitelist backend fields. No code, actor, archive state or attachment metadata is submitted. GeoJSON is always `coordinates: [longitude, latitude]`. Type is disabled in edit and omitted from the update payload; generated code is never editable. Edit hydrates and submits all supported nested implementation/technical/beneficiary values to respect replacement semantics. Empty optional groups can be intentionally cleared without losing unrelated top-level fields.

# 12. GIS Map

Leaflet **1.9.4** and React Leaflet **5.0.0** were installed after checking React 19 compatibility. The package metadata requires React/ReactDOM ^19 and Leaflet ^1.9; this matches installed React/ReactDOM 19.1.1. References: [React Leaflet releases](https://github.com/PaulLeCam/react-leaflet/releases), [official setup](https://react-leaflet.js.org/docs/start-setup/).

The map has OpenStreetMap tile attribution, defined responsive height, manual coordinate inputs and map-click placement. Leaflet receives `[latitude,longitude]`; backend payloads retain `[longitude,latitude]`. Type markers have different colors and radii, with textual type/status in popups. Popups contain code, geography/site and detail link rather than full technical/history data.

GIS calls `/gis` with the common server filters and **200 markers per explicitly selected page**. It displays page/total metadata and does not assume page one is the entire registry. No uncontrolled fetch-all loop exists. Optional nearby search uses exact `lat`, `lng`, `radiusKm` query names, radius 0.001–100 km, limit 100 and distance in kilometers. The UI labels nearby results as a bounded nearest subset.

# 13. Reports

Reports use `/summary` groupBy: region, district, villageOrSite, waterSourceType, status, implementingOrganization, contractorCompany, fundingPartner or yearConstructed. Backend totals and group counts remain distinct. Group pages default to 50 and have explicit pagination. The same context-held filter scope persists while moving among list/map/overview/reports.

This supports infrastructure counts, construction timing, implementation/funding/drilling attribution and nonfunctional-location queries without referencing Water Project counts. Existing Recharts is reused; no new export library was added and no unrequested registry export workflow was implemented.

# 14. Assessments

Point details contain independent WaterPoint assessment history, ordered as returned by the backend (newest first), with server pagination. Date, status, quality, yield/unit, condition notes, maintenance flag, assessor, creation timestamp and private photographs are displayed.

Creation appends a record. There are no assessment edit/delete controls. The form checks required/native numeric/date rules and yield-unit dependency; server errors remain visible and associated with fields. Archived points retain readable history but hide creation/upload controls.

Saving an assessment never silently changes WaterPoint.status. If the saved status differs, the UI states both statuses and offers **Update current water point status**. Only after a separate confirmation does it issue the explicit WaterPoint PUT. Tests assert no PUT occurs before confirmation and that earlier observations remain displayed.

# 15. Photos/Documents

Existing-parent endpoints use one repeated multipart field: `files`. Frontend validation enforces at most 5 files per request and 5 MiB per file. Photos accept JPEG/PNG/WebP MIME types; documents accept PDF. Existing attachment counts enforce the per-parent maxima (20 photos, 10 documents; assessment photos 20). Backend signature/authorization checks remain final.

Point photos, point documents and assessment photos have distinct API methods and parent references. No client-provided storage key, bucket, public URL or file metadata registration is sent. Upload submission is locked while pending. Archived points hide upload controls and retain existing files. Registry photographs load on demand rather than all being fetched at list/map startup.

# 16. Authenticated Download

PrivateFile calls `/water-points/:id/files/:fileId` or `/assessments/:id/files/:fileId` with Bearer and blob response type. It creates an object URL for image/PDF preview or a download anchor. Closing preview, replacing the blob or unmounting revokes the prior URL. In-flight downloads abort on unmount; late completions are ignored.

Metadata's public-looking URL is not used as an image src or download destination. The component uses the backend `mimeType` field to distinguish PDFs. Tests verify exact authenticated endpoint construction and object URL cleanup on close/unmount. Real bucket access was not tested.

# 17. i18n

A separate `registry` namespace is registered for en/so. Navigation, page headings, controls, filter labels, statuses/types, form labels, buttons, empty/loading/denied/error states and common validation messages are translated. Backend enum values remain unchanged. Both locale files have matching key structure; existing namespaces are untouched. Server-specific diagnostic messages can remain in the language returned by the backend under translated common error headings.

# 18. Responsive/Accessibility

New pages use normal-flow content with a desktop sidebar margin and flexible grids; no fixed 400px offsets. Tables scroll horizontally. Map height uses a viewport-sensitive clamp. Field labels use generated IDs, htmlFor, required indicators and aria-invalid/describedby. Tabs use aria-current; navigation/steps expose current/expanded state. Statuses use text and color. Focus-visible styles are provided.

ConfirmDialog uses native dialog/showModal with a title association, cancel behavior, disabled controls while saving and restoration of the prior focused element on close. Private previews have image alt/iframe title. Tests exercise DOM labels and actionable confirmation behavior, but browser-specific focus-trap behavior, visual layout, keyboard traversal and actual device rendering remain **NOT VERIFIED** because the browser surface was unavailable.

# 19. Lazy Loading/Performance

App lazy-loads the entire registry route module. Registry overview/reports, list, form, details, GIS and master management are lazy page modules. Map/CSS load through a distinct lazy map module; public home does not eagerly import Leaflet. No large new media assets were introduced.

Build output includes separate Routes, Summary, Points, PointForm, Details, Regions, GIS, Map and helper chunks. Recharts was already an eager legacy dependency; lazy registry reports reuse that existing capability rather than duplicating it.

Final production build completed in **1 minute 3 seconds**. Sizes are Vite's reported kB.

| Chunk | Minified kB | gzip kB |
| --- | ---: | ---: |
| Main JavaScript | 2,661.29 | 771.52 |
| Registry routes JavaScript | 5.54 | 2.03 |
| Registry routes CSS | 3.53 | 1.28 |
| Summary | 2.44 | 1.12 |
| Points | 2.54 | 1.04 |
| Point form | 6.05 | 2.43 |
| Details | 9.35 | 3.24 |
| Regions/Districts | 4.25 | 1.53 |
| GIS | 2.21 | 1.11 |
| Map JavaScript | 155.94 | 45.77 |
| Map CSS | 15.04 | 6.38 |

The baseline main JavaScript was 2,646.50 kB (764.67 kB gzip); the increase is **14.79 kB minified / 6.85 kB gzip**. Lazy chunks above are loaded as their routes/components are used. Helper chunks are listed in the complete build log.

The existing ~59 MB homepage video and ~9 MB photograph are unchanged. Existing large-main-chunk and stale Browserslist warnings remain outside this module's scope.

# 20. Tests Added

Vitest 3.2.4 + jsdom 26.1.0 + Testing Library provide the minimal test setup; Vite/React plugin configuration is compatible with the existing Node 22 runtime. `npm test` and `npm run test:registry` run the suite.

**43/43 tests pass across five test files.** Coverage includes:

- Missing, incomplete, malformed, expired and cross-tab-cleared auth; admin/water allowed on registry routes; unauthorized roles denied before child mount; master management restricted to admin; legacy wrapped routes retain their own role scope.
- Canonical Bearer headers, query scope, multipart names, exact private endpoints, cancellation, 401 cleanup and 403 identity retention.
- Region load, Region-scoped District load, resetting District and ignoring stale responses; new master data refreshing dependent selectors; District update omitting re-parenting.
- Five-step creation through navigation, required fields, boundaries/order of coordinates, immutable code/type rules, complete nested edit values, date/year/yield/count validation.
- Server list/GIS/group pagination and official summary totals independent of current group/list rows.
- Invalid file type/size/count and cumulative limits; private blob preview and URL cleanup.
- Assessment history preservation and explicit-confirmation-only status update.
- GIS click-to-form coordinate plumbing and separate legacy Water/Energy project form endpoint/payload submissions.

Tests use local fixtures/API adapters or method mocks. Default HTTP/fetch are blocked for unmocked calls, and the test URL is loopback. No production MongoDB, R2, fingerprint device or production application API was used. Leaflet DOM/tile rendering is mocked in tests; that does not substitute for visual browser QA.

# 21. Lint Result

`npm run lint`: **PASS (exit 0), 0 errors, 7 pre-existing warnings**. New registry/auth/test files have no lint findings. The three old warehouse unused-function errors were removed.

Untouched `react-hooks/exhaustive-deps` warnings for missing `t`:

| File | Lines |
| --- | --- |
| `src/component/Admin/energyProject/energyProjectDetailts.jsx` | 996, 1024 |
| `src/component/Admin/waterProject/waterProjectDetails.jsx` | 1028, 1056 |
| `src/component/Assessments/assessmentSingalDetails.jsx` | 57 |
| `src/component/Event/EventProjectDetails.jsx` | 246 |
| `src/component/home.jsx` | 218 |

Evidence: root `audit/frontend-registry-lint.txt` and `audit/frontend-registry-lint.json`.

# 22. Build Result

`npm run build`: **PASS**, no import or compilation errors. Final measured duration and exact emitted sizes are recorded in the bundle table and root `audit/frontend-registry-build.txt`. A large main-chunk warning and 12-month-old caniuse-lite/Browserslist warning remain. No production deployment, commit or push was performed.

# 23. Existing Water Project Verification

**Existing Water Projects remain independent of Water Point Registry & GIS.** Git confirms zero domain-file changes under both `src/component/Admin/waterProject/` and `src/component/Admin/energyProject/`. Their old route declarations, fields, achievement forms and API names remain intact. No Borehole/Shallow Well field was added to them.

Regression tests render the actual legacy Water/Energy create forms, submit to mocked transport, assert the original multipart endpoint/title payload and destination, and assert no waterSourceType/location registry fields are introduced. A guard regression also permits Energy on unrelated legacy wrapped routes. Existing public/read/detail integrations are preserved by unchanged source, not claimed as production smoke-tested. Known legacy defects from the audit, such as dedicated photo endpoint behavior, were not redesigned.

# 24. Remaining Issues

- Browser visual QA, real OpenStreetMap tile availability, mobile/tablet/desktop rendering, real account login and private-bucket permissions remain deployment checks. Source/component coverage does not claim visual certification.
- The seven exact untouched legacy lint warnings, original large public assets and large eager main bundle remain. No broad frontend redesign or dependency upgrade was performed.
- Unrelated legacy raw Axios/fetch clients and permissive administrative route patterns remain outside the new registry. Registry requests and its guards use the new foundation; this is not a claim that every legacy module has been secured.
- The frontend decodes expiry for UX and relies on backend responses for current account/role validity. No unsupported refresh-token or account-validation endpoint was added.
- Existing backend deployment prerequisites still apply: MongoDB transactions/replica set, initialized indices, trusted accounts, private WATER_REGISTRY_BUCKET and correct CORS/credentials. Backend code/configuration was not changed here.
- No current clean dependency vulnerability scan is claimed. The prior audit's advisory-service connection failures were not replaced with invented counts.
- GIS uses explicit bounded pages; it does not cluster/fetch all matching points or validate authoritative geographic boundaries. Reports display paginated groups with whole-scope totals. Bulk import, offline sync, exports and restore endpoints were not introduced.

For development against a non-production backend, configure `VITE_API_BASE_URL` to its origin before running `npm run dev`. Existing URL defaults still point to the deployed legacy API, so isolated test configuration is deliberately separate. All implementation tests ran with mocks.

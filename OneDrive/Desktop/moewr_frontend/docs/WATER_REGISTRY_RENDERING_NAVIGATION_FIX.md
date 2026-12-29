# 1. Root Cause of "Loading?"

The literal `Loading?` came from `src/App.jsx`, in the outer Suspense wrapping the dynamically imported RegistryRoutes. That fallback replaced the entire registry, including its navigation. RegistryRoutes also wrapped its entire route tree in a second Suspense. Neither layer had an error boundary or a deadline for a stalled dynamic import.

**Confirmed code defect:** a pending route import could leave only the outer fallback visible indefinitely, with no navigation or recovery. A rejected import had no local recovery boundary. GIS imported Map directly, so a map module failure could prevent the GIS page module itself from loading.

**Incident diagnosis limit:** the reported persistent state could not be reproduced with the original source in the safe local runtime. Before implementation changes, an actual App/MemoryRouter test with canonical admin auth and mocked API responses rendered the original Overview heading successfully (446 ms test execution). Therefore this report does not invent a circular import, export mismatch, Leaflet incompatibility, authentication failure, or Vercel outage as the cause of the user's observed deployment incident. Its exact network/runtime trigger remains unconfirmed.

Inspection covered App, nested routes, guards, Layout, page default exports, API initialization, i18n setup, map imports/CSS and Vite/Vercel configuration. No missing page export, route collision, top-level awaited API initialization or registry import cycle was found. Backend calls happen in effects and cannot directly produce App's literal fallback. The existing Vercel catch-all rewrite is present. Browser discovery returned no available browser, so deployed console/network evidence was unavailable.

# 2. Exact Fix Applied

RegistryRoutes, Layout and the Summary/dashboard component are now statically imported. The root dashboard has no route-chunk dependency: its title, navigation and quick actions render even while the summary request is pending or fails.

Suspense now surrounds only the Outlet, inside the persistent registry shell. A path-keyed RegistryBoundary catches route errors and resets when navigating to another page. The shared lazyRegistry loader rejects stalled imports after 15 seconds. A recoverable error offers Reload page, which obtains a fresh document rather than retrying React.lazy's cached rejected promise. There is no automatic reload loop.

SafeMap provides its own lazy import, deadline, Suspense and error boundary for GIS, detail and form maps. A map failure leaves the surrounding form/page and registry navigation available. API requests retain their existing 30-second Axios timeout, explicit error/retry handling and cancellation.

# 3. Files Added

- `src/registry/RegistryBoundary.jsx`
- `src/registry/lazyRegistry.js`
- `src/registry/SafeMap.jsx`
- `src/registry/RegistryNavigation.jsx`
- `tests/registry-routing.test.jsx`
- `tests/registry-recovery.test.jsx`
- `docs/WATER_REGISTRY_RENDERING_NAVIGATION_FIX.md` (this report)

Evidence files are outside frontend, under root `audit/`: `registry-navigation-tests.txt`, `registry-navigation-lint.txt`, `registry-navigation-build.txt`, and `registry-navigation-http.json`.

# 4. Files Modified

| File | Change |
| --- | --- |
| `src/App.jsx` | Eager registry entry; removed outer Loading? fallback |
| `src/component/Admin/Dashboard.jsx` | Separate Water Projects/Registry groups; preserves all legacy links; scroll containment |
| `src/registry/Routes.jsx` | Eager summary, bounded lazy pages, three additional list-based routes |
| `src/registry/Layout.jsx` | Persistent shell, Outlet-only Suspense/error boundary, assessments tab |
| `src/registry/Summary.jsx` | Registry title and four dashboard quick links |
| `src/registry/Points.jsx` | Reusable typed/assessment views, absolute detail/edit links, registration empty-state action |
| `src/registry/Filters.jsx` | Locked source-type selection for fixed-type pages, including reset |
| `src/registry/GIS.jsx` | Map isolation through SafeMap |
| `src/registry/Details.jsx` | SafeMap, meaningful loading/error/empty header, assessment anchor |
| `src/registry/PointForm.jsx` | SafeMap, edit loading/error/empty header |
| `src/registry/ui.jsx` | Context-specific loading labels |
| `src/locales/eng/registry.json`, `src/locales/som/registry.json` | Navigation, recovery and assessment-overview translations |

No backend, package/dependency, auth storage/role rules or deployment configuration was changed in this task.

# 5. Registry Routes Verified

All routes below render actual components through App in jsdom integration tests. The production preview also returned HTTP 200 and the exact built SPA index for each URL. This is local direct-request verification, not a deployed-browser refresh claim.

| Route | Admin | Water | Visible page |
| --- | --- | --- | --- |
| `/water-registry` | Pass | Pass | Water Point Registry & GIS |
| `/water-registry/water-points` | Pass | Pass | All Water Points |
| `/water-registry/water-points/new` | Pass | Pass | Add Water Point |
| `/water-registry/water-points/:id` | Pass | Pass | Water point code/name |
| `/water-registry/water-points/:id/edit` | Pass | Pass | Edit water point |
| `/water-registry/boreholes` | Pass | Pass | Boreholes |
| `/water-registry/shallow-wells` | Pass | Pass | Shallow Wells |
| `/water-registry/gis` | Pass | Pass | GIS Map |
| `/water-registry/reports` | Pass | Pass | Water Point Reports |
| `/water-registry/assessments` | Pass | Pass | Water Point Assessments |
| `/water-registry/regions` | Pass | Denied | Regions & Districts / Access denied |

Tests assert page headings and resolution of the route fallback. Additional tests verify populated detail/history, real Leaflet module resolution, empty totals, failure/retry and link targets. Fixtures replace API transport; backend production data was not accessed.

# 6. New Sidebar Structure

Water contains two visibly separated groups:

```text
Water
  WATER PROJECTS
    Water Projects
    Add Water Project
    Water Achievements
    Add Water Achievement
    Water Photos
    Add Water Photos
  WATER POINT REGISTRY & GIS (collapsible)
    Registry Dashboard
    All Water Points
    Add Water Point
    Boreholes
    Shallow Wells
    GIS Map
    Reports
    Assessments
    Regions & Districts (admin only)
```

Registry links use exact NavLink active matching, blue/white active styling and wrapping text. The named group distinguishes registry Assessments from the existing Content Assessments entry. Sidebar scrolling has min-height zero and horizontal overflow containment. Active registry navigation expands its group and scrolls the active entry into view. Existing mobile toggle and close-on-navigation behavior remain.

# 7. Registry Dashboard

The root has the Water Point Registry & GIS heading, four quick links (all points, registration, GIS and reports), and six cards populated by GET `/api/water-registry/summary`: total points, Boreholes, Shallow Wells, Functional, Non-functional and Under maintenance. Tests confirm zero totals render as six zero values. Counts are not derived from list rows.

# 8. Water Point Table

Retains code, type, Region, District, village/site, status, implementing organization, construction year and actions. Server pagination, sorting and shared filters remain. Canonical absolute detail/edit URLs now work from every list-based route. Empty results offer Register First Water Point. Archive remains on the admin-only detail action; archived rows do not expose edit.

# 9. Add Water Point Form

The dedicated PointForm remains separate from WaterProjectForm. All five steps remain: Basic Information, Location & GIS, Implementation Details, Technical / Beneficiary Details, and Review & Save. The existing actual form submission/step-navigation test passes, and new tests reach the registration form from both admin and water sidebar flows. Map failure no longer blocks manual coordinate entry.

# 10. Boreholes

`/water-registry/boreholes` reuses Points with fixed `waterSourceType=BOREHOLE`. The heading/menu use Boreholes. The type filter is disabled; applying/resetting filters preserves the type. Tests assert the backend query and canonical detail/edit links. No model or endpoint was added.

# 11. Shallow Wells

`/water-registry/shallow-wells` reuses Points with fixed `waterSourceType=SHALLOW_WELL`. The heading/menu use Shallow Wells. Query and link behavior are tested like Boreholes. Both views retain server pagination and other supported filters.

# 12. GIS

GIS is independently lazy-loaded; its map is separately lazy-loaded through SafeMap. Region, District, source type, status, year and other existing filters remain. Marker popups retain code/type/status/location labels and detail links. Explicit bounded marker pagination and nearby search are unchanged.

A new integration test resolves the real React Leaflet/Leaflet chunk, finds the Leaflet container and OpenStreetMap attribution, and confirms the map-loading fallback disappears without an alert. Existing marker coordinate/click tests also pass. Real map tiles, viewport sizing and visual interaction were not browser-verified.

# 13. Reports

Reports reuse Summary and the unchanged summary endpoint. Supported groups remain Region, District, village/site, type, status, implementing organization, contractor, funding partner and construction year. Recharts and grouped tables use server summary data. Existing tests verify whole-scope totals and paginated groups independently.

# 14. Assessments

The new `/water-registry/assessments` overview reuses the searchable/filterable water-point list. It explicitly explains that it lists all water points and that assessment activity is available on the selected detail page. It does not falsely label points as having assessment activity.

Open assessments links to `/water-registry/water-points/:id#assessments`. Detail exposes the assessment section anchor and existing history/create flow. Tests navigate this link and verify GET `/water-points/:id/assessments`. No global assessment-list endpoint, achievement merge or per-row request fan-out was introduced. Existing active-point and backend permission checks govern assessment creation.

# 15. Regions & Districts

Existing master management remains: list/create/edit/deactivate/reactivate Regions; list/filter/create/edit/deactivate/reactivate Districts; unchanged 409 conflict handling. Only admin sees this Registry sidebar item. Water is denied by the nested route guard before master API requests. Existing master workflows and dependent-selector refresh tests pass.

# 16. Auth/Role Verification

Canonical auth and existing route guards were preserved. Both App and registry routes restrict access to admin/water. Admin-only master guards remain. Tests cover admin and water navigation, energy/admin/hr menu absence and route denial, anonymous login redirect and water master denial. Unauthorized tests assert no registry request was dispatched.

The complete login-to-sidebar flow uses the actual Login component with a mocked `/customerLogin` response, followed by every permitted Registry menu entry for admin and water. It does not claim a real-account login test.

# 17. Empty/Error/Loading States

The root shell and dashboard do not wait for route chunks. Other pages show Loading Water Registry while their chunk resolves; map widgets show Loading GIS Map. API loading remains inside the page, distinct from route loading. Auth is resolved synchronously from canonical storage; invalid/absent auth redirects rather than showing a fabricated auth spinner.

API failures preserve shell/title and expose Retry; an integration test recovers from an unavailable summary response. Empty summaries show zeros and empty lists offer registration. Detail/edit loading, error and missing-data paths now retain a header rather than returning a blank result. Chunk rejection/timeouts show a friendly local recovery panel without stack traces. Reload is manual; navigating elsewhere remains possible.

# 18. Tests

`npm test`: **PASS, exit 0; 78 passed, 0 failed, 7 test files; 22.15 seconds**.

There are 35 added tests: 33 App/route/sidebar/API-state/real-map integration cases and two chunk-recovery cases. Existing 43 tests remain passing. Coverage includes all requested routes, mocked login flows, role restrictions, all original Water menu links, fixed-type queries, assessment navigation, empty data, API retry, pending import timeout and rejected map recovery. Global HTTP/fetch test guards and mocked adapters keep tests isolated from production.

Evidence: `audit/registry-navigation-tests.txt`.

# 19. Lint

`npm run lint`: **PASS, exit 0; 0 errors, 7 untouched warnings**.

All seven warnings are existing missing `t` dependencies in useEffect:

| File | Lines |
| --- | --- |
| `src/component/Admin/energyProject/energyProjectDetailts.jsx` | 996, 1024 |
| `src/component/Admin/waterProject/waterProjectDetails.jsx` | 1028, 1056 |
| `src/component/Assessments/assessmentSingalDetails.jsx` | 57 |
| `src/component/Event/EventProjectDetails.jsx` | 246 |
| `src/component/home.jsx` | 218 |

Evidence: `audit/registry-navigation-lint.txt`. Git diff whitespace validation also passes.

# 20. Build

`npm run build`: **PASS, exit 0; 29.45 seconds; 1,278 modules transformed**.

| Emitted chunk | Minified kB | gzip kB |
| --- | ---: | ---: |
| Main JavaScript | 2,682.25 | 777.17 |
| Main CSS | 67.53 | 12.11 |
| SafeMap | 0.48 | 0.31 |
| GIS | 2.04 | 1.03 |
| Points | 2.93 | 1.12 |
| Regions | 4.14 | 1.47 |
| PointForm | 5.87 | 2.27 |
| Details | 9.29 | 3.14 |
| Map JavaScript | 155.94 | 45.77 |
| Map CSS | 15.04 | 6.38 |

Routes/Summary are intentionally no longer separate lazy chunks. Relative to the preceding implementation's main JavaScript (2,661.29 kB / 771.52 kB gzip), this increases the eager main bundle by 20.96 kB / 5.65 kB gzip to make the dashboard and recovery shell independent of route downloads. Recharts was already part of the legacy eager dependency graph.

The existing large-chunk and stale Browserslist warnings remain. Local production preview returned all 11 deep links as the SPA index and all 10 checked registry/main JS/CSS assets with HTTP 200, correct MIME types and byte-equivalent text. Existing Vercel rewrite remains unchanged; deployed Vercel behavior was not verified. The temporary local preview was stopped after checks.

Evidence: `audit/registry-navigation-build.txt`, `audit/registry-navigation-http.json`.

# 21. Existing Water Project Regression Check

Git shows **zero changes** under `src/component/Admin/waterProject/` and `src/component/Admin/energyProject/`. All six original Water Project sidebar links retain their original destinations. App's only route change is the Registry entry wrapper/import.

Existing tests render and submit the actual legacy Water/Energy forms through mocked transports and assert their original endpoints/payloads. They pass. No Region, District, Borehole, Shallow Well, GIS or WaterPoint status fields were added to Water Project forms. No backend domain was changed.

# 22. Remaining Issues

- The precise trigger of the user's reported persistent Loading? incident is unconfirmed. The original source resolved locally; the unsafe outer fallback path has been removed and pending/rejected chunk recovery is now tested. No claim is made that the deployed incident was observed or deployment logs examined.
- In-app browser discovery returned an empty list. Desktop/mobile visual layout, actual browser refresh, real account login and external tile service availability remain unverified. jsdom rendering and local production HTTP checks are reported separately above.
- Deployed Vercel cache/build settings were not inspected or changed. No deployment, commit, push, production API mutation or backend modification was performed.
- A very slow chunk request exceeding 15 seconds presents recovery; Reload page restarts loading. If the main entry asset itself cannot load, React cannot render any application recovery UI.
- Assessments overview lists selectable water points, not a global activity feed, because the backend contract has no global assessment-list endpoint.
- The seven legacy lint warnings and large existing main bundle/media assets remain. This work does not redesign unrelated Energy, Content, Operations or HR modules.

# 1. UI/UX Audit Summary

Completed a focused audit of the Water Point Registry frontend, followed by UI fixes that preserve the existing API contracts, auth rules and legacy Water Project domain. The before-change audit was saved to root `audit/registry-ux-before.md` before implementation.

The most consequential defects were CSS leaking into shared admin chrome, duplicated module navigation, tables disappearing during API failures, oversized list controls, and master forms mixed with their lists. The implementation now uses a single sidebar navigation, a grid-based Registry layout, compact controls, persistent table shells, clearer form sections and explicit page descriptions.

# 2. Screenshot Problems Confirmed

No image screenshots were attached to this request. The user-described symptoms were investigated in source and component tests; this is not a claim that screenshots or rendered browser viewports were inspected.

| Reported symptom | Evidence in the original UI | Correction |
| --- | --- | --- |
| Blank-looking white sidebar blocks | `.registry button` set white backgrounds throughout the module, overriding sidebar utility backgrounds while labels retained white text | Content-only CSS scope; shared chrome retains its own colors |
| Repeated top navigation | Layout rendered six route links already present in the sidebar | Removed top module tabs and repeated module-title row |
| Tall top area | Module title/language row, full tabs, then page heading | One page heading with description; language controls moved into admin header |
| Table disappears on failure | Points rendered the entire table only when response data had rows | Table headers remain in loading/error/empty states |
| Oversized sort/page controls | Expanding grid gave two selects the entire page width | Compact table toolbar with bounded select widths |
| Mixed master form/table | Form, activation selector, scope filters and rows shared one panel | Separate named form and table cards |

# 3. Root Causes

1. Styling scope: `.registry button` has higher specificity than individual utility classes. It applied a white background to shared sidebar section toggles. The labels were present; this was a color conflict, not missing data or empty NavLinks.
2. Layout duplication: Layout independently generated a full route menu in addition to RegistryNavigation inside the sidebar.
3. Conditional rendering: list headers and table structure were nested inside the successful non-empty response branch, so a 503 made the page look like only filters and an error.
4. Shared layout choices: expanding grids suited form fields but made sorting controls unnecessarily wide; one generic panel mixed Region/District forms and tables.
5. Details iterated arbitrary object keys, allowing optional empty/null values or internal-looking field presentation rather than a deliberate display schema.

The database error is separate from these UI defects. Its confirmed HTTP response and source path are documented in section 22.

# 4. Files Modified

All runtime modifications are frontend-only:

- `src/component/Admin/Dashboard.jsx`: optional header tools, compact Registry chrome hook and drawer state attribute; shared route/menu destinations unchanged.
- `src/registry/Layout.jsx`: removed repeated navigation/title, language switcher in header, persistent content boundary retained.
- `src/registry/registry.css`: scoped controls, grid shell, compact toolbars/cards, map sizes, responsive rules, button hierarchy and status/type colors.
- `src/registry/ui.jsx`: page descriptions, compact error/loading/empty UI, type badges and optional field helper IDs.
- `src/registry/RegistryNavigation.jsx`: explicit collapse indicator; labels and role restrictions retained.
- `src/registry/Points.jsx`, `Filters.jsx`: persistent shared table, assessment columns, compact toolbar, controlled filter expansion/count and fixed-source scope handling.
- `src/registry/Summary.jsx`: card/action hierarchy, descriptions, one grouped report section, compact selector.
- `src/registry/PointForm.jsx`: field grouping, integer constraints, step focus, edit code display, compact GPS controls and final save action.
- `src/registry/Details.jsx`: explicit display fields, missing-value labels, location card/map and badges.
- `src/registry/GIS.jsx`, `Map.jsx`: dedicated map sizing, map shell during loading, readable legends and optional point name in popup.
- `src/registry/Regions.jsx`: separate form/table cards, permanent table headers, Region updated date, precise save actions.
- `src/registry/Assessments.jsx`, `Files.jsx`: timeline presentation, form hierarchy, collapsible uploads and no-files text.
- `src/registry/LocationSelect.jsx`: suppresses misleading empty notice when the lookup request failed.
- `src/locales/eng/registry.json`, `src/locales/som/registry.json`: matching UI messages and descriptions.
- `tests/registry-routing.test.jsx`, `tests/reports-masters.test.jsx`, `tests/workflows.test.jsx`: regression coverage and updated accessible UI expectations.

Added this report at `docs/WATER_REGISTRY_UI_UX_AUDIT_FIX.md`. Routes, App, ProtectedRouter, auth helpers and waterRegistryApi were inspected and required no changes. No backend or dependency files were modified.

# 5. Navigation Changes

The left sidebar is the sole module navigation. Layout no longer renders Overview/Points/GIS/Reports/Assessments/Regions links above every page. Page-specific form steps remain. Dashboard quick actions remain because they are useful actions within that dashboard, not a repeated page-shell menu.

English/Somali controls now sit compactly in the admin header. Header language buttons retain visible EN/SO text.

# 6. Sidebar Fixes

Content button, input and heading styles now target `.registry-content`, so they cannot restyle sidebar/header controls. The collapsible Registry group has a visible label and collapse indicator, consistent link padding, wrapping text, hover styling and exact active-link state. All original Water Project items remain under their separate Water Projects heading.

The sidebar retains its scroll container and closes after mobile navigation. A narrow-screen hidden drawer is not keyboard-visible. The content layout uses a desktop grid with an in-flow sticky sidebar instead of a content margin offset. The mobile drawer remains an intentional overlay.

# 7. Dashboard UI

Purpose: overview of water point coverage and current condition. The page has one title and explanatory description, a compact expandable scope filter, six consistent cards, then registration/list/GIS/report quick actions. A single group selector and chart/table section follows.

Cards use backend summary totals, never current table rows. While unavailable, missing values remain unavailable rather than displaying fabricated zero totals. An actual zero response renders six zeros. Error and loading states preserve the heading and cards/actions.

# 8. All Water Points UI

Purpose: find and open records. This remains a list-only page with Add Water Point as its primary action. It has compact scope filters, a bounded sort/rows toolbar, a bordered table card and server pagination.

The nine columns remain Code, Type, Region, District, Village/Site, Status, Implementing Organization, Year and Actions. Headers now remain visible while loading, on 503 and with no records. Errors retain the backend message plus Retry. Empty state distinguishes initial registration from no filter matches. View/Edit remain compact row links; archive stays in authorized detail actions.

# 9. Boreholes UI

Uses the same Points component and table layout. Heading is Boreholes and requests retain `waterSourceType=BOREHOLE`. Type selection is disabled, with a readable type badge. Reset/Apply cannot change the fixed type. Applying filters here no longer leaks that forced type into the shared All Water Points scope.

# 10. Shallow Wells UI

Uses the same table with heading Shallow Wells and fixed `waterSourceType=SHALLOW_WELL`. Other scope filters and pagination remain available. It has a specific No Shallow Wells Found state and shares all list/error-shell improvements without duplicating table code.

# 11. Add/Edit Water Point Form

Purpose: registration/editing only; no table is mixed into this route. The five-step flow is retained, with a horizontally scrollable stepper, clear active state and step-heading focus. On desktop, field groups use two columns; on mobile, one column.

Technical and beneficiary fields now have separate fieldsets. Edit displays the existing generated code read-only and keeps source type disabled. Existing hydration, nested payload preservation, field validation, submission lock and API mutations remain intact. Save Water Point appears only on the final step.

# 12. Input/Dropdown Changes

The audit found that most control types were already correct; these were preserved rather than replaced with generic inputs.

| Fields | Control / requirement |
| --- | --- |
| Water source type | Required dropdown; disabled in edit; backend enum preserved |
| Water point name | Optional text |
| Operational status | Required dropdown with all six supported statuses |
| Village/site | Required text, entered once in Basic Information |
| Notes | Optional textarea |
| Water point code | Read-only display after creation; no input |
| Region | Required lookup dropdown |
| District | Required dependent dropdown; disabled until Region exists; clears on Region change |
| Latitude / Longitude | Required compact number controls, decimal steps and geographic limits; map picking retained |
| Organization type | Optional dropdown using supported enums |
| Implementer, funding partner, contractor, project/program | Optional text fields |
| Year constructed | Optional number; whole-number step, 1800 through current year |
| Completion date | Optional date input, no future date; existing year/date consistency validation retained |
| Depth / yield | Optional non-negative decimal number fields |
| Yield unit | Dropdown with readable labels such as Liters per second; backend enum submitted |
| Water quality / pump type / power source | Supported dropdowns with translated labels |
| Population / households served | Optional non-negative whole numbers; integer steps and existing safe-integer validation |
| Management type | Optional text; no invented dropdown values |
| Assessment date/status | Required date/dropdown |
| Assessment quality/yield/unit | Dropdown/number/dropdown |
| Condition notes / assessed by | Textarea / text |
| Maintenance required | Checkbox |
| Attachments | Existing constrained file picker, now in a collapsible upload section |

All controls keep linked labels, required indicators, consistent borders/heights, disabled states and field-error IDs. Helper text can be connected through aria-describedby.

# 13. Water Point Details

Purpose: read the point's current record and history. The header shows its code/name, with readable type/status badges and Edit plus admin-only Archive actions. The location card contains Region/District/site, coordinates and a smaller map preview.

Implementation, technical and beneficiary cards use explicit field lists. Missing optional values show Not recorded, preserving legitimate zero values. No arbitrary object dump is rendered. Notes, photos/documents and assessment history remain separate sections. Assessment anchor navigation uses the router location.

# 14. GIS UI

Purpose: spatial exploration. A dedicated map wrapper targets 65vh, bounded between 320 and 800px. The form/details map remains smaller (35vh, bounded between 240 and 380px). Filters and nearby search remain compact/collapsible.

The map shell remains mounted during API loading, with a small loading indicator. Source-type legends use readable badges rather than pixel-radius implementation text. Popups retain code, optional name, type, status, Region/District/site and View Details. No assessment or file history is embedded in popups. Map error isolation/manual GPS fallback remains unchanged.

# 15. Reports UI

Purpose: scoped aggregation. Reports have a distinct heading/description, scope filter, summary cards, one group selector, one chart and grouped table. Supported groupings and server pagination remain unchanged. The selector is bounded in a compact toolbar, and grouped tables have keyboard-focusable horizontal scroll regions.

# 16. Assessments UI

The overview is a point-selection page, with Code, Name, Type, Region, District, Status and View Assessments. Unrelated implementation/year columns and registration action were removed from this overview. Links open the existing point assessment anchor; no global assessment API is invented.

Inside detail, the dedicated collapsible Add Assessment form retains correct date, dropdown, number, textarea and checkbox controls. History is a separate timeline of cards with status/date, water quality/yield, maintenance requirement and assessor information. Upload sections within history are collapsible. Appending history and explicitly confirming any current-status change remain separate actions.

# 17. Region Form/Table

Region Management has a named Region form card and separate Region table card. Form fields are Name and Code, with Save Region and edit Cancel. The redundant activation selector was removed from the form; activation changes remain explicit confirmed table actions.

The table keeps Name, Code, Status, Updated and Actions. Header structure persists through loading/error/empty states. The selected active/inactive scope stays above the table rather than inside the edit form.

# 18. District Form/Table

District Management uses the same separation: a named District form with Region, Name and Code, alongside a named District table with its own Region/active-state filters. Save District and edit Cancel are clearly labeled. Region is disabled during edit because re-parenting is forbidden by the existing contract.

The table retains Region, District name, Code, Status and Actions. Deactivation/reactivation confirmations and 409 dependency conflict messages remain intact. Region creation still refreshes dependent District selectors.

# 19. Error/Loading/Empty States

Errors now use compact bordered banners with the real message and a secondary Retry action. A database failure does not remove list headers, filters, page actions or sidebar. Lookups no longer simultaneously claim empty data when their request failed.

A small spinner accompanies translated contextual loading text. Empty point pages distinguish no registered points from no filter matches and use source-specific headings. Missing file lists show No files uploaded yet. Errors are not converted to fake successful empty responses.

# 20. Responsive Fixes

The Registry shell uses a grid, in-flow desktop sticky sidebar and flexible min-width-zero content. Mobile keeps a collapsible overlay drawer. The compact header hides the redundant account box/ministry text at narrow widths so language controls and logout fit.

Forms collapse to one column, master form/list cards stack below 1100px, cards use two/three columns, toolbars wrap, the stepper scrolls horizontally and table overflow stays within dedicated regions. Dialogs are viewport-bounded. GIS and form maps have separate responsive height limits.

These rules were inspected in source and exercised where jsdom supports DOM/CSS behavior. **Actual mobile/tablet/desktop visual layout was not verified** because browser discovery returned no available browser.

# 21. Accessibility Fixes

Retained linked labels, field errors, dialog titles/cancel/focus restoration and aria-current navigation. Added explicit filter aria-expanded/aria-controls, named master forms/table regions, scoped column headers, keyboard-focusable table scroll areas and step-heading focus. Spinner and collapse glyphs are decorative; status/type always include text.

The sidebar CSS regression test reads the real stylesheet from disk and applies it to the rendered shell. It checks layout display and that labeled sidebar buttons do not receive white content-button backgrounds. This is a CSS/DOM regression test, not screenshot certification.

# 22. API Error Diagnosis

A read-only unauthenticated GET to the configured default API origin was performed; no production writes or fake points were created:

`GET https://api.moewr-jubalandstate.so/api/water-registry/summary?isActive=true&groupBy=region&page=1&limit=50`

The latest probe at **2026-09-11 10:29:43 UTC** returned **HTTP 503**:

```json
{"success":false,"message":"Registry database unavailable","errors":[]}
```

Source evidence: backend `controller/waterPoint/initialize.js` returns this exact response when `mongoose.connection.readyState !== 1`. `router/waterPoint/waterPointRoutes.js` runs that initializer before authenticateAccount/allowRoles. Therefore this response does **not** establish whether the user's token is valid; auth has not been reached. It is distinct from the transaction/replica-set write error handled in `common.js`.

The frontend interceptor preserves response status and backend message; it does not translate another error into Registry database unavailable. The server starts listening without awaiting its asynchronous MongoDB connection, so readiness matters, but the precise deployed connection failure (configuration/network/credentials/etc.) cannot be identified without server diagnostics. No secrets were read and no backend change was made.

Evidence: root `audit/registry-ux-api-diagnosis.json`.

# 23. Tests

`npm test`: **PASS, exit 0; 88 passed, 0 failed, 7 test files; 24.61 seconds**.

Ten additional UI regression cases cover actual stylesheet/sidebar color scope, removal of top navigation, visible language labels, 503 table/header preservation, filter expansion, fixed-type reset and scope isolation, assessment columns, separate master forms/tables, drawer behavior and missing-value presentation. Existing form tests were strengthened with control-type/number-step assertions. Legacy Water/Energy form tests, auth guards, file cleanup, map imports, lazy-error recovery and API contract tests remain in the suite.

Fixtures/mocks isolate test requests from production. Evidence: `audit/registry-ux-tests.txt`.

# 24. Lint

`npm run lint`: **PASS, exit 0; 0 errors, 7 untouched legacy warnings**. All warnings are existing missing `t` useEffect dependencies in Energy details (996/1024), Water details (1028/1056), Assessment details (57), Event details (246) and home (218). Git diff whitespace validation passes. Evidence: `audit/registry-ux-lint.txt`.

# 25. Build

`npm run build`: **PASS, exit 0; 29.92 seconds; 1,278 modules transformed**.

| Chunk | Minified kB | gzip kB |
| --- | ---: | ---: |
| Main JavaScript | 2,686.86 | 778.85 |
| Main CSS | 72.80 | 13.26 |
| SafeMap | 0.48 | 0.31 |
| GIS | 2.04 | 1.02 |
| Points | 3.85 | 1.42 |
| Regions | 4.94 | 1.75 |
| PointForm | 6.72 | 2.48 |
| Details | 10.30 | 3.44 |
| Map JavaScript | 156.00 | 45.78 |
| Map CSS | 15.04 | 6.38 |

The existing large-main-chunk warning and stale Browserslist warning remain. No dependency upgrades or new image assets were introduced. Evidence: `audit/registry-ux-build.txt`.

# 26. Existing Water Project Regression Verification

Git confirms zero changes under both `src/component/Admin/waterProject/` and `src/component/Admin/energyProject/`; backend git status also shows no changes. All original Water menu destinations remain: Water Projects, Add Water Project, Water Achievements, Add Water Achievement, Water Photos and Add Water Photos.

Actual legacy Water/Energy form regression tests preserve original endpoints/payloads. App routes and registry API/auth contracts were not modified in this task. No Water Point fields were added to Water Project forms, and no unrelated module was redesigned.

# 27. Remaining Issues

- The live Registry API returned 503 database-unavailable at the recorded probe time. UI improvements cannot make those backend records available; the real message remains visible. Backend diagnosis beyond the confirmed readiness gate is outside this frontend-only task.
- Browser tooling was unavailable. No screenshots, actual mobile/tablet/desktop renders, real-account login or external tile visual checks are claimed. CSS/DOM and component tests are reported separately.
- Existing seven legacy lint warnings and large public bundle/media assets remain.
- Assessments overview selects points because no global assessment-list endpoint exists. It does not fabricate activity counts.
- No deployment, commit, push, production data mutation or backend modification was performed.

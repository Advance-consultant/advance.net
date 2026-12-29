

// import { lazy, Suspense } from "react";
// import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { useWaterSnapshot } from "./data";
// import PublicWaterReports from "./PublicWaterReports";
// import "./waterOverview.css";

// const PublicWaterMap = lazy(
//   () => import("./PublicWaterMap"),
// );

// const copy = {
//   en: {
//     eyebrow: "WATER • COMMUNITIES • JUBALAND",

//     title: "Water Infrastructure Overview",

//     subtitle:
//       "Explore registered water infrastructure across Jubaland, including boreholes, shallow wells, barkads, water pans and water kiosks. This public section provides a simple overview of registered water sources, their operational status, regional distribution and map visibility.",

//     stats: {
//       total: "Total Water Sources",
//       boreholes: "Boreholes",
//       shallowWells: "Shallow Wells",
//       barkads: "Barkads",
//       waterPans: "Water Pans",
//       waterKiosks: "Water Kiosks",
//       functional: "Functional",
//       nonFunctional: "Non-Functional",
//       underMaintenance: "Under Maintenance",
//     },

//     map: "Water Sources on the Map",
//     region: "Across Our Regions",

//     empty:
//       "No public water infrastructure data is available yet.",

//     loading:
//       "Loading public water infrastructure…",

//     error:
//       "Public water infrastructure data is temporarily unavailable.",

//     retry: "Try again",

//     noMap:
//       "No public water source locations are available yet.",

//     noRegions:
//       "No regional breakdown is available yet.",

//     note:
//       "This registry supports evidence-based planning, transparency, and better coordination with development partners, NGOs, and donors.",

//     explore: "Explore Water Infrastructure",
//     viewMap: "View GIS Map",
//     back: "Back to homepage",

//     mapped: "public water sources shown",

//     code: "Water Source Code",
//     type: "Water Source Type",
//     district: "District",
//     village: "Village / Site",
//     status: "Status",
//     regionLabel: "Region",
//   },

//   so: {
//     eyebrow: "BIYAHA • BULSHADA • JUBALAND",

//     title: "Dulmarka Kaabayaasha Biyaha",

//     subtitle:
//       "La soco kaabayaasha biyaha ee ka diiwaangashan Jubaland, oo ay ku jiraan ceelasha dhaadheer, ceelasha gaagaaban, Barkadaha, Water Pans iyo Water Kiosks. Qaybtani waxay soo bandhigaysaa ilaha biyaha ee diiwaangashan, xaaladdooda shaqo, qaybinta gobollada iyo goobahooda khariidadda.",

//     stats: {
//       total: "Wadarta Ilaha Biyaha",
//       boreholes: "Ceelasha Dhaadheer",
//       shallowWells: "Ceelasha Gaagaaban",
//       barkads: "Barkadaha",
//       waterPans: "Water Pans",
//       waterKiosks: "Water Kiosks",
//       functional: "Shaqeynaya",
//       nonFunctional: "Aan Shaqeynayn",
//       underMaintenance: "Dayactir ku Jira",
//     },

//     map: "Ilaha Biyaha ee Khariidadda",
//     region: "Gobolladeenna",

//     empty:
//       "Weli lama hayo xog dadweyne oo ku saabsan kaabayaasha biyaha.",

//     loading:
//       "Waxaa la soo gelinayaa xogta kaabayaasha biyaha…",

//     error:
//       "Xogta kaabayaasha biyaha si ku meel gaar ah lama heli karo.",

//     retry: "Mar kale isku day",

//     noMap:
//       "Weli lama hayo ilo biyo oo dadweyne oo khariidadda lagu muujiyo.",

//     noRegions:
//       "Weli lama hayo xogta qaybinta gobollada.",

//     note:
//       "Diiwaankani wuxuu taageeraa qorsheyn xog ku saleysan, hufnaan iyo wada-shaqeyn wanaagsan oo lala yeesho bahwadaagta horumarinta, hay’adaha samafalka iyo deeq-bixiyeyaasha.",

//     explore: "Sahami Kaabayaasha Biyaha",
//     viewMap: "Eeg Khariidadda GIS",
//     back: "Ku noqo bogga hore",

//     mapped: "ilo biyo oo dadweyne ayaa muuqda",

//     code: "Koodhka Isha Biyaha",
//     type: "Nooca Isha Biyaha",
//     district: "Degmada",
//     village: "Tuulada / Goobta",
//     status: "Xaaladda",
//     regionLabel: "Gobolka",
//   },
// };

// const keys = [
//   "total",
//   "boreholes",
//   "shallowWells",
//   "barkads",
//   "waterPans",
//   "waterKiosks",
//   "functional",
//   "nonFunctional",
//   "underMaintenance",
// ];

// export default function WaterOverview({
//   page = false,
//   mapOnly = false,
// }) {
//   const { i18n } = useTranslation();

//   const language = (
//     i18n.resolvedLanguage ||
//     i18n.language ||
//     "en"
//   ).startsWith("so")
//     ? "so"
//     : "en";

//   const c = copy[language];

//   const {
//     data,
//     loading,
//     error,
//     retry,
//   } = useWaterSnapshot();

//   const number = new Intl.NumberFormat(
//     i18n.language || "en",
//   );

//   const regions =
//     data?.regions || [];

//   const max = Math.max(
//     1,
//     ...regions.map(
//       (region) => region.count,
//     ),
//   );

//   const Heading =
//     page ? "h1" : "h2";

//   return (
//     <>
//       <section
//         className={`pwi ${
//           mapOnly
//             ? "pwi-map-page"
//             : ""
//         }`}
//         aria-labelledby="pwi-title"
//       >
//         <div className="pwi-inner">
//           {page && (
//             <Link
//               className="pwi-back"
//               to="/"
//             >
//               ← {c.back}
//             </Link>
//           )}

//           {/* HEADER */}
//           <header className="pwi-header">
//             <p className="pwi-eyebrow">
//               {c.eyebrow}
//             </p>

//             <Heading id="pwi-title">
//               {mapOnly
//                 ? c.viewMap
//                 : c.title}
//             </Heading>

//             <p>
//               {c.subtitle}
//             </p>
//           </header>

//           {/* STATISTICS */}
//           <div
//             className="pwi-stats"
//             aria-busy={loading}
//           >
//             {keys.map(
//               (key, index) => (
//                 <div
//                   className={`pwi-stat pwi-stat-${index}`}
//                   key={key}
//                 >
//                   <span>
//                     {
//                       c.stats[
//                         key
//                       ]
//                     }
//                   </span>

//                   <strong>
//                     {data
//                       ? number.format(
//                           data
//                             .summary?.[
//                             key
//                           ] ?? 0,
//                         )
//                       : "—"}
//                   </strong>
//                 </div>
//               ),
//             )}
//           </div>

//           {/* LOADING / ERROR / EMPTY */}
//           {(loading ||
//             error ||
//             !data ||
//             data.summary
//               ?.total === 0) && (
//             <div
//               className="pwi-message"
//               role="status"
//             >
//               {loading
//                 ? c.loading
//                 : error
//                   ? c.error
//                   : c.empty}

//               {error && (
//                 <button
//                   type="button"
//                   onClick={
//                     retry
//                   }
//                 >
//                   {c.retry}
//                 </button>
//               )}
//             </div>
//           )}

//           {/* MAP + REGIONS */}
//           <div className="pwi-content">
//             {/* MAP */}
//             <div className="pwi-panel">
//               <h3>
//                 {c.map}
//               </h3>

//               <div
//                 className="pwi-map"
//                 aria-label={
//                   c.map
//                 }
//               >
//                 {data?.points
//                   ?.length ? (
//                   <Suspense
//                     fallback={
//                       <p className="pwi-placeholder">
//                         {
//                           c.loading
//                         }
//                       </p>
//                     }
//                   >
//                     <PublicWaterMap
//                       points={
//                         data.points
//                       }
//                       labels={{
//                         ...c,
//                         region:
//                           c.regionLabel,
//                       }}
//                     />
//                   </Suspense>
//                 ) : (
//                   <div className="pwi-placeholder">
//                     <span
//                       aria-hidden="true"
//                     >
//                       ◎
//                     </span>

//                     <p>
//                       {loading
//                         ? c.loading
//                         : c.noMap}
//                     </p>
//                   </div>
//                 )}
//               </div>

//               {Boolean(
//                 data?.points
//                   ?.length,
//               ) && (
//                 <p className="pwi-caption">
//                   {number.format(
//                     data.points
//                       .length,
//                   )}{" "}
//                   {c.mapped}
//                 </p>
//               )}
//             </div>

//             {/* REGIONS */}
//             <div className="pwi-panel">
//               <h3>
//                 {c.region}
//               </h3>

//               {regions.length ? (
//                 <ul className="pwi-regions">
//                   {regions.map(
//                     (region) => (
//                       <li
//                         key={
//                           region.name
//                         }
//                       >
//                         <div>
//                           <span>
//                             {
//                               region.name
//                             }
//                           </span>

//                           <strong>
//                             {number.format(
//                               region.count,
//                             )}
//                           </strong>
//                         </div>

//                         <div
//                           className="pwi-track"
//                           aria-hidden="true"
//                         >
//                           <span
//                             style={{
//                               width: `${
//                                 (region.count /
//                                   max) *
//                                 100
//                               }%`,
//                             }}
//                           />
//                         </div>
//                       </li>
//                     ),
//                   )}
//                 </ul>
//               ) : (
//                 <p className="pwi-region-empty">
//                   {loading
//                     ? c.loading
//                     : c.noRegions}
//                 </p>
//               )}

//               <p className="pwi-note">
//                 {c.note}
//               </p>
//             </div>
//           </div>

//           {/* EXISTING PUBLIC ACTIONS */}
//           {!mapOnly && (
//             <nav
//               className="pwi-actions"
//               aria-label={
//                 c.title
//               }
//             >
//               <Link to="/water-infrastructure">
//                 {c.explore}

//                 <span
//                   aria-hidden="true"
//                 >
//                   {" "}
//                   →
//                 </span>
//               </Link>

//               <Link to="/water-infrastructure/map">
//                 {c.viewMap}

//                 <span
//                   aria-hidden="true"
//                 >
//                   {" "}
//                   ↗
//                 </span>
//               </Link>
//             </nav>
//           )}
//         </div>
//       </section>

//       {/* ==================================================
//           PUBLIC WATER SOURCE REPORTS

//           This is intentionally part of the same public
//           Water Infrastructure page.

//           It appears directly below the public map/regions.
//           ================================================== */}

//       {!mapOnly && (
//         <PublicWaterReports />
//       )}
//     </>
//   );
// }

import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useWaterSnapshot } from "./data";

import PublicWaterReports from "./PublicWaterReports";
import PublicWaterAssessments from "./PublicWaterAssessments";

import "./waterOverview.css";

const PublicWaterMap = lazy(
  () => import("./PublicWaterMap"),
);

/* =========================================================
   PUBLIC COPY
   ========================================================= */

const copy = {
  en: {
    eyebrow: "WATER • COMMUNITIES • JUBALAND",

    title: "Water Infrastructure Overview",

    subtitle:
      "Explore registered water infrastructure across Jubaland, including boreholes, shallow wells, barkads, water pans and water kiosks. This public section provides a simple overview of registered water sources, their operational status, regional distribution and map visibility.",

    stats: {
      total: "Total Water Sources",
      boreholes: "Boreholes",
      shallowWells: "Shallow Wells",
      barkads: "Barkads",
      waterPans: "Water Pans",
      waterKiosks: "Water Kiosks",
      functional: "Functional",
      nonFunctional: "Non-Functional",
      underMaintenance: "Under Maintenance",
    },

    map: "Water Sources on the Map",

    region: "Across Our Regions",

    empty:
      "No public water infrastructure data is available yet.",

    loading:
      "Loading public water infrastructure…",

    error:
      "Public water infrastructure data is temporarily unavailable.",

    retry: "Try again",

    noMap:
      "No public water source locations are available yet.",

    noRegions:
      "No regional breakdown is available yet.",

    note:
      "This registry supports evidence-based planning, transparency, and better coordination with development partners, NGOs, and donors.",

    explore: "Explore Water Infrastructure",

    viewMap: "View GIS Map",

    back: "Back to homepage",

    mapped: "public water sources shown",

    code: "Water Source Code",

    type: "Water Source Type",

    district: "District",

    village: "Village / Site",

    status: "Status",

    regionLabel: "Region",
  },

  so: {
    eyebrow: "BIYAHA • BULSHADA • JUBALAND",

    title: "Dulmarka Kaabayaasha Biyaha",

    subtitle:
      "La soco kaabayaasha biyaha ee ka diiwaangashan Jubaland, oo ay ku jiraan ceelasha dhaadheer, ceelasha gaagaaban, Barkadaha, Water Pans iyo Water Kiosks. Qaybtani waxay soo bandhigaysaa ilaha biyaha ee diiwaangashan, xaaladdooda shaqo, qaybinta gobollada iyo goobahooda khariidadda.",

    stats: {
      total: "Wadarta Ilaha Biyaha",
      boreholes: "Ceelasha Dhaadheer",
      shallowWells: "Ceelasha Gaagaaban",
      barkads: "Barkadaha",
      waterPans: "Water Pans",
      waterKiosks: "Water Kiosks",
      functional: "Shaqeynaya",
      nonFunctional: "Aan Shaqeynayn",
      underMaintenance: "Dayactir ku Jira",
    },

    map: "Ilaha Biyaha ee Khariidadda",

    region: "Gobolladeenna",

    empty:
      "Weli lama hayo xog dadweyne oo ku saabsan kaabayaasha biyaha.",

    loading:
      "Waxaa la soo gelinayaa xogta kaabayaasha biyaha…",

    error:
      "Xogta kaabayaasha biyaha si ku meel gaar ah lama heli karo.",

    retry: "Mar kale isku day",

    noMap:
      "Weli lama hayo ilo biyo oo dadweyne oo khariidadda lagu muujiyo.",

    noRegions:
      "Weli lama hayo xogta qaybinta gobollada.",

    note:
      "Diiwaankani wuxuu taageeraa qorsheyn xog ku saleysan, hufnaan iyo wada-shaqeyn wanaagsan oo lala yeesho bahwadaagta horumarinta, hay’adaha samafalka iyo deeq-bixiyeyaasha.",

    explore: "Sahami Kaabayaasha Biyaha",

    viewMap: "Eeg Khariidadda GIS",

    back: "Ku noqo bogga hore",

    mapped: "ilo biyo oo dadweyne ayaa muuqda",

    code: "Koodhka Isha Biyaha",

    type: "Nooca Isha Biyaha",

    district: "Degmada",

    village: "Tuulada / Goobta",

    status: "Xaaladda",

    regionLabel: "Gobolka",
  },
};

/* =========================================================
   OVERVIEW STATISTICS
   ========================================================= */

const keys = [
  "total",
  "boreholes",
  "shallowWells",
  "barkads",
  "waterPans",
  "waterKiosks",
  "functional",
  "nonFunctional",
  "underMaintenance",
];

/* =========================================================
   COMPONENT
   ========================================================= */

export default function WaterOverview({
  page = false,
  mapOnly = false,
}) {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).startsWith("so")
    ? "so"
    : "en";

  const c = copy[language];

  const {
    data,
    loading,
    error,
    retry,
  } = useWaterSnapshot();

  const number =
    new Intl.NumberFormat(
      i18n.language || "en",
    );

  const regions =
    data?.regions || [];

  const max = Math.max(
    1,

    ...regions.map(
      (region) =>
        region.count,
    ),
  );

  const Heading =
    page ? "h1" : "h2";

  return (
    <>
      {/* ===================================================
          PUBLIC WATER INFRASTRUCTURE OVERVIEW
          =================================================== */}

      <section
        className={`pwi ${
          mapOnly
            ? "pwi-map-page"
            : ""
        }`}
        aria-labelledby="pwi-title"
      >
        <div className="pwi-inner">

          {/* BACK BUTTON */}

          {page && (
            <Link
              className="pwi-back"
              to="/"
            >
              ← {c.back}
            </Link>
          )}

          {/* =================================================
              HEADER
              ================================================= */}

          <header className="pwi-header">
            <p className="pwi-eyebrow">
              {c.eyebrow}
            </p>

            <Heading id="pwi-title">
              {mapOnly
                ? c.viewMap
                : c.title}
            </Heading>

            <p>
              {c.subtitle}
            </p>
          </header>

          {/* =================================================
              STATISTICS
              ================================================= */}

          <div
            className="pwi-stats"
            aria-busy={
              loading
            }
          >
            {keys.map(
              (
                key,
                index,
              ) => (
                <div
                  className={`pwi-stat pwi-stat-${index}`}
                  key={key}
                >
                  <span>
                    {
                      c.stats[
                        key
                      ]
                    }
                  </span>

                  <strong>
                    {data
                      ? number.format(
                          data
                            .summary?.[
                            key
                          ] ?? 0,
                        )
                      : "—"}
                  </strong>
                </div>
              ),
            )}
          </div>

          {/* =================================================
              LOADING / ERROR / EMPTY
              ================================================= */}

          {(loading ||
            error ||
            !data ||
            data.summary
              ?.total ===
              0) && (
            <div
              className="pwi-message"
              role="status"
            >
              {loading
                ? c.loading
                : error
                  ? c.error
                  : c.empty}

              {error && (
                <button
                  type="button"
                  onClick={
                    retry
                  }
                >
                  {c.retry}
                </button>
              )}
            </div>
          )}

          {/* =================================================
              MAP + REGIONS
              ================================================= */}

          <div className="pwi-content">

            {/* ===============================================
                PUBLIC MAP
                =============================================== */}

            <div className="pwi-panel">
              <h3>
                {c.map}
              </h3>

              <div
                className="pwi-map"
                aria-label={
                  c.map
                }
              >
                {data?.points
                  ?.length ? (
                  <Suspense
                    fallback={
                      <p className="pwi-placeholder">
                        {
                          c.loading
                        }
                      </p>
                    }
                  >
                    <PublicWaterMap
                      points={
                        data.points
                      }
                      labels={{
                        ...c,

                        region:
                          c.regionLabel,
                      }}
                    />
                  </Suspense>
                ) : (
                  <div className="pwi-placeholder">
                    <span
                      aria-hidden="true"
                    >
                      ◎
                    </span>

                    <p>
                      {loading
                        ? c.loading
                        : c.noMap}
                    </p>
                  </div>
                )}
              </div>

              {/* NUMBER OF MAPPED SOURCES */}

              {Boolean(
                data?.points
                  ?.length,
              ) && (
                <p className="pwi-caption">
                  {number.format(
                    data.points
                      .length,
                  )}{" "}
                  {c.mapped}
                </p>
              )}
            </div>

            {/* ===============================================
                REGIONAL OVERVIEW
                =============================================== */}

            <div className="pwi-panel">
              <h3>
                {c.region}
              </h3>

              {regions.length ? (
                <ul className="pwi-regions">
                  {regions.map(
                    (
                      region,
                    ) => (
                      <li
                        key={
                          region.name
                        }
                      >
                        <div>
                          <span>
                            {
                              region.name
                            }
                          </span>

                          <strong>
                            {number.format(
                              region.count,
                            )}
                          </strong>
                        </div>

                        <div
                          className="pwi-track"
                          aria-hidden="true"
                        >
                          <span
                            style={{
                              width: `${
                                (region.count /
                                  max) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      </li>
                    ),
                  )}
                </ul>
              ) : (
                <p className="pwi-region-empty">
                  {loading
                    ? c.loading
                    : c.noRegions}
                </p>
              )}

              <p className="pwi-note">
                {c.note}
              </p>
            </div>
          </div>

          {/* =================================================
              PUBLIC ACTIONS

              Hidden on mapOnly page.
              ================================================= */}

          {!mapOnly && (
            <nav
              className="pwi-actions"
              aria-label={
                c.title
              }
            >
              <Link to="/water-infrastructure">
                {
                  c.explore
                }

                <span
                  aria-hidden="true"
                >
                  {" "}
                  →
                </span>
              </Link>

              <Link to="/water-infrastructure/map">
                {
                  c.viewMap
                }

                <span
                  aria-hidden="true"
                >
                  {" "}
                  ↗
                </span>
              </Link>
            </nav>
          )}
        </div>
      </section>

      {/* ===================================================
          PUBLIC WATER INFRASTRUCTURE SECTIONS

          These sections are part of the SAME public page.
          They are NOT separate public pages.

          Order:
          1. Water Source Reports
          2. Water Source Assessments
          =================================================== */}

      {!mapOnly && (
        <>
          {/* ===============================================
              PUBLIC REPORTS
              =============================================== */}

          <PublicWaterReports />

          {/* ===============================================
              PUBLIC ASSESSMENTS
              =============================================== */}
{/* 
          <PublicWaterAssessments /> */}
        </>
      )}
    </>
  );
}
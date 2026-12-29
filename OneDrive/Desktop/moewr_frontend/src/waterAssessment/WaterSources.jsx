// import { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import { waterRegistryApi as api } from "../services/waterRegistryApi";
// import useRequest from "../registry/useRequest";

// import {
//   clearAuth,
//   getCurrentUser,
// } from "../lib/auth";

// /*
// |--------------------------------------------------------------------------
// | CONSTANTS
// |--------------------------------------------------------------------------
// */

// const WATER_SOURCE_TYPES = [
//   { value: "", label: "All Types" },
//   { value: "BOREHOLE", label: "Borehole" },
//   { value: "SHALLOW_WELL", label: "Shallow Well" },
//   { value: "BARKAD", label: "Barkad" },
//   { value: "WATER_PAN", label: "Water Pan" },
//   { value: "WATER_KIOSK", label: "Water Kiosk" },
// ];

// const STATUSES = [
//   { value: "", label: "All Statuses" },
//   { value: "FUNCTIONAL", label: "Functional" },
//   { value: "PARTIALLY_FUNCTIONAL", label: "Partially Functional" },
//   { value: "NON_FUNCTIONAL", label: "Non-Functional" },
//   { value: "UNDER_MAINTENANCE", label: "Under Maintenance" },
//   { value: "ABANDONED", label: "Abandoned" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// /*
// |--------------------------------------------------------------------------
// | HELPERS
// |--------------------------------------------------------------------------
// */

// function enumLabel(value) {
//   if (!value) return "—";

//   return String(value)
//     .toLowerCase()
//     .split("_")
//     .map(
//       (part) =>
//         part.charAt(0).toUpperCase() +
//         part.slice(1),
//     )
//     .join(" ");
// }

// function getPointName(point) {
//   return (
//     point?.waterPointName ||
//     point?.villageOrSite ||
//     enumLabel(point?.waterSourceType)
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | STATUS BADGE
// |--------------------------------------------------------------------------
// */

// function StatusBadge({ status }) {
//   const styles = {
//     FUNCTIONAL:
//       "bg-emerald-50 text-emerald-700 ring-emerald-200",

//     PARTIALLY_FUNCTIONAL:
//       "bg-amber-50 text-amber-700 ring-amber-200",

//     NON_FUNCTIONAL:
//       "bg-red-50 text-red-700 ring-red-200",

//     UNDER_MAINTENANCE:
//       "bg-sky-50 text-sky-700 ring-sky-200",

//     ABANDONED:
//       "bg-slate-100 text-slate-600 ring-slate-200",

//     UNKNOWN:
//       "bg-slate-100 text-slate-600 ring-slate-200",
//   };

//   return (
//     <span
//       className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
//         styles[status] ||
//         styles.UNKNOWN
//       }`}
//     >
//       {enumLabel(status)}
//     </span>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | WATER SOURCE CARD
// |--------------------------------------------------------------------------
// */

// function WaterSourceCard({ point }) {
//   return (
//     <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md">

//       <div className="flex items-start justify-between gap-4">

//         <div>
//           <p className="text-xs font-bold uppercase tracking-wide text-[#2FA8E1]">
//             {point.waterPointCode || "No Code"}
//           </p>

//           <h2 className="mt-1 text-lg font-bold text-slate-900">
//             {getPointName(point)}
//           </h2>

//           <p className="mt-1 text-sm text-slate-500">
//             {enumLabel(point.waterSourceType)}
//           </p>
//         </div>

//         <StatusBadge status={point.status} />
//       </div>

//       <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">

//         <div>
//           <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
//             Region
//           </dt>

//           <dd className="mt-1 text-sm font-semibold text-slate-700">
//             {point.region?.name || "—"}
//           </dd>
//         </div>

//         <div>
//           <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
//             District
//           </dt>

//           <dd className="mt-1 text-sm font-semibold text-slate-700">
//             {point.district?.name || "—"}
//           </dd>
//         </div>

//         <div className="col-span-2">
//           <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
//             Village / Site
//           </dt>

//           <dd className="mt-1 text-sm font-semibold text-slate-700">
//             {point.villageOrSite || "—"}
//           </dd>
//         </div>
//       </dl>

//       <div className="mt-5 grid gap-2 sm:grid-cols-2">

//         <Link
//           to={`/water-assessment/sources/${point._id}/history`}
//           className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//         >
//           Assessment History
//         </Link>

//         <Link
//           to={`/water-assessment/new/${point._id}`}
//           className="inline-flex items-center justify-center rounded-xl bg-[#2FA8E1] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
//         >
//           Start Assessment
//         </Link>
//       </div>
//     </article>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | PAGE
// |--------------------------------------------------------------------------
// */

// export default function WaterSources() {
//   const navigate = useNavigate();
//   const user = getCurrentUser();

//   const [page, setPage] = useState(1);

//   const [searchInput, setSearchInput] =
//     useState("");

//   const [search, setSearch] =
//     useState("");

//   const [region, setRegion] =
//     useState("");

//   const [district, setDistrict] =
//     useState("");

//   const [waterSourceType, setWaterSourceType] =
//     useState("");

//   const [status, setStatus] =
//     useState("");

//   /*
//   |--------------------------------------------------------------------------
//   | MASTER DATA
//   |--------------------------------------------------------------------------
//   */

//   const regionsRequest = useRequest(
//     api.getRegions,
//     [
//       {
//         page: 1,
//         limit: 100,
//         isActive: true,
//       },
//     ],
//   );

//   const districtsRequest = useRequest(
//     api.getDistricts,
//     [
//       {
//         page: 1,
//         limit: 100,
//         isActive: true,
//         region,
//       },
//     ],
//   );

//   /*
//   |--------------------------------------------------------------------------
//   | WATER SOURCES
//   |--------------------------------------------------------------------------
//   */

//   const filters = useMemo(
//     () => ({
//       page,
//       limit: 12,
//       isActive: true,
//       search,
//       region,
//       district,
//       waterSourceType,
//       status,
//       sort: "waterPointCode",
//     }),
//     [
//       page,
//       search,
//       region,
//       district,
//       waterSourceType,
//       status,
//     ],
//   );

//   const pointsRequest = useRequest(
//     api.getWaterPoints,
//     [filters],
//   );

//   const points =
//     pointsRequest.data?.data || [];

//   const meta =
//     pointsRequest.data?.meta || null;

//   const regions =
//     regionsRequest.data?.data || [];

//   const districts =
//     districtsRequest.data?.data || [];

//   /*
//   |--------------------------------------------------------------------------
//   | RESET DISTRICT WHEN REGION CHANGES
//   |--------------------------------------------------------------------------
//   */

//   useEffect(() => {
//     setDistrict("");
//     setPage(1);
//   }, [region]);

//   /*
//   |--------------------------------------------------------------------------
//   | SEARCH
//   |--------------------------------------------------------------------------
//   */

//   function handleSearch(event) {
//     event.preventDefault();

//     setSearch(searchInput.trim());
//     setPage(1);
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | RESET FILTERS
//   |--------------------------------------------------------------------------
//   */

//   function resetFilters() {
//     setSearchInput("");
//     setSearch("");
//     setRegion("");
//     setDistrict("");
//     setWaterSourceType("");
//     setStatus("");
//     setPage(1);
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | LOGOUT
//   |--------------------------------------------------------------------------
//   */

//   function logout() {
//     clearAuth();

//     navigate("/AdminLogin", {
//       replace: true,
//     });
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | PAGINATION
//   |--------------------------------------------------------------------------
//   */

//   const totalPages =
//     meta?.pages ||
//     meta?.totalPages ||
//     Math.max(
//       1,
//       Math.ceil((meta?.total || 0) / 12),
//     );

//   return (
//     <div className="min-h-screen bg-slate-50">

//       {/* HEADER */}

//       <header className="border-b border-slate-200 bg-white">
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

//           <div>
//             <Link
//               to="/water-assessment"
//               className="text-xs font-bold uppercase tracking-[0.18em] text-[#2FA8E1]"
//             >
//               MOEWR Jubaland
//             </Link>

//             <h1 className="mt-1 text-xl font-bold text-slate-900">
//               Water Assessment Portal
//             </h1>
//           </div>

//           <div className="flex items-center gap-4">

//             <div className="hidden text-right sm:block">
//               <p className="text-sm font-semibold text-slate-900">
//                 {user?.name || "Assessment Staff"}
//               </p>

//               <p className="text-xs text-slate-500">
//                 Water Assessor
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={logout}
//               className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//             >
//               Logout
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

//         {/* BACK */}

//         <Link
//           to="/water-assessment"
//           className="text-sm font-semibold text-[#2FA8E1]"
//         >
//           ← Assessment Dashboard
//         </Link>

//         {/* TITLE */}

//         <section className="mt-5">
//           <p className="text-sm font-semibold text-[#2FA8E1]">
//             Water Source Registry
//           </p>

//           <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
//             Select Water Source
//           </h2>

//           <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
//             Search the registered Water Source
//             Registry and select the source you
//             want to assess.
//           </p>
//         </section>

//         {/* FILTER PANEL */}

//         <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

//           <form onSubmit={handleSearch}>

//             <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">

//               {/* SEARCH */}

//               <div className="xl:col-span-2">
//                 <label
//                   htmlFor="water-source-search"
//                   className="mb-2 block text-sm font-semibold text-slate-700"
//                 >
//                   Search
//                 </label>

//                 <input
//                   id="water-source-search"
//                   value={searchInput}
//                   onChange={(event) =>
//                     setSearchInput(event.target.value)
//                   }
//                   placeholder="Code, name or village..."
//                   className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
//                 />
//               </div>

//               {/* REGION */}

//               <div>
//                 <label
//                   htmlFor="source-region"
//                   className="mb-2 block text-sm font-semibold text-slate-700"
//                 >
//                   Region
//                 </label>

//                 <select
//                   id="source-region"
//                   value={region}
//                   onChange={(event) =>
//                     setRegion(event.target.value)
//                   }
//                   className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2FA8E1]"
//                 >
//                   <option value="">
//                     All Regions
//                   </option>

//                   {regions.map((item) => (
//                     <option
//                       key={item._id}
//                       value={item._id}
//                     >
//                       {item.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* DISTRICT */}

//               <div>
//                 <label
//                   htmlFor="source-district"
//                   className="mb-2 block text-sm font-semibold text-slate-700"
//                 >
//                   District
//                 </label>

//                 <select
//                   id="source-district"
//                   value={district}
//                   onChange={(event) => {
//                     setDistrict(event.target.value);
//                     setPage(1);
//                   }}
//                   disabled={!region}
//                   className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none disabled:cursor-not-allowed disabled:bg-slate-100 focus:border-[#2FA8E1]"
//                 >
//                   <option value="">
//                     All Districts
//                   </option>

//                   {districts.map((item) => (
//                     <option
//                       key={item._id}
//                       value={item._id}
//                     >
//                       {item.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* TYPE */}

//               <div>
//                 <label
//                   htmlFor="source-type"
//                   className="mb-2 block text-sm font-semibold text-slate-700"
//                 >
//                   Source Type
//                 </label>

//                 <select
//                   id="source-type"
//                   value={waterSourceType}
//                   onChange={(event) => {
//                     setWaterSourceType(event.target.value);
//                     setPage(1);
//                   }}
//                   className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2FA8E1]"
//                 >
//                   {WATER_SOURCE_TYPES.map((item) => (
//                     <option
//                       key={item.value || "all"}
//                       value={item.value}
//                     >
//                       {item.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]">

//               <div>
//                 <label
//                   htmlFor="source-status"
//                   className="mb-2 block text-sm font-semibold text-slate-700"
//                 >
//                   Operational Status
//                 </label>

//                 <select
//                   id="source-status"
//                   value={status}
//                   onChange={(event) => {
//                     setStatus(event.target.value);
//                     setPage(1);
//                   }}
//                   className="w-full max-w-sm rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2FA8E1]"
//                 >
//                   {STATUSES.map((item) => (
//                     <option
//                       key={item.value || "all"}
//                       value={item.value}
//                     >
//                       {item.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="flex items-end gap-2">

//                 <button
//                   type="button"
//                   onClick={resetFilters}
//                   className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//                 >
//                   Reset
//                 </button>

//                 <button
//                   type="submit"
//                   className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-black"
//                 >
//                   Search
//                 </button>
//               </div>
//             </div>
//           </form>
//         </section>

//         {/* RESULT INFORMATION */}

//         <section className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

//           <div>
//             <h3 className="text-lg font-bold text-slate-900">
//               Registered Water Sources
//             </h3>

//             {!pointsRequest.loading && (
//               <p className="mt-1 text-sm text-slate-500">
//                 {meta?.total ?? points.length} result(s)
//                 found.
//               </p>
//             )}
//           </div>

//           <Link
//             to="/water-assessment/mine"
//             className="text-sm font-semibold text-[#2FA8E1]"
//           >
//             My Assessments →
//           </Link>
//         </section>

//         {/* ERRORS */}

//         {(regionsRequest.error ||
//           districtsRequest.error ||
//           pointsRequest.error) && (
//           <section
//             className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
//             role="alert"
//           >
//             <p className="font-semibold text-red-800">
//               Unable to load Water Sources.
//             </p>

//             <p className="mt-1 text-sm text-red-700">
//               {pointsRequest.error?.message ||
//                 regionsRequest.error?.message ||
//                 districtsRequest.error?.message ||
//                 "Please try again."}
//             </p>

//             <button
//               type="button"
//               onClick={() => {
//                 regionsRequest.reload();
//                 districtsRequest.reload();
//                 pointsRequest.reload();
//               }}
//               className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white"
//             >
//               Retry
//             </button>
//           </section>
//         )}

//         {/* LOADING */}

//         {pointsRequest.loading ? (
//           <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
//             Loading Water Sources...
//           </section>
//         ) : points.length ? (
//           <>
//             {/* WATER SOURCE GRID */}

//             <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

//               {points.map((point) => (
//                 <WaterSourceCard
//                   key={point._id}
//                   point={point}
//                 />
//               ))}
//             </section>

//             {/* PAGINATION */}

//             {totalPages > 1 && (
//               <nav
//                 className="mt-8 flex items-center justify-center gap-3"
//                 aria-label="Water Source pagination"
//               >
//                 <button
//                   type="button"
//                   disabled={page <= 1}
//                   onClick={() =>
//                     setPage((current) =>
//                       Math.max(1, current - 1),
//                     )
//                   }
//                   className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   Previous
//                 </button>

//                 <div className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
//                   Page {page} of {totalPages}
//                 </div>

//                 <button
//                   type="button"
//                   disabled={page >= totalPages}
//                   onClick={() =>
//                     setPage((current) =>
//                       Math.min(
//                         totalPages,
//                         current + 1,
//                       ),
//                     )
//                   }
//                   className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   Next
//                 </button>
//               </nav>
//             )}
//           </>
//         ) : (
//           !pointsRequest.error && (
//             <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

//               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-400">
//                 0
//               </div>

//               <h3 className="mt-4 text-lg font-bold text-slate-900">
//                 No Water Sources Found
//               </h3>

//               <p className="mt-1 text-sm text-slate-500">
//                 Try changing your search or filters.
//               </p>

//               <button
//                 type="button"
//                 onClick={resetFilters}
//                 className="mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
//               >
//                 Clear Filters
//               </button>
//             </section>
//           )
//         )}
//       </main>
//     </div>
//   );
// }


import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { Link } from "react-router-dom";

import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "../registry/useRequest";

/* ==========================================================================
   CONSTANTS
========================================================================== */

const WATER_SOURCE_TYPES = [
  {
    value: "",
    label: "All Types",
  },
  {
    value: "BOREHOLE",
    label: "Borehole",
  },
  {
    value: "SHALLOW_WELL",
    label: "Shallow Well",
  },
  {
    value: "BARKAD",
    label: "Barkad",
  },
  {
    value: "WATER_PAN",
    label: "Water Pan",
  },
  {
    value: "WATER_KIOSK",
    label: "Water Kiosk",
  },
];

const STATUSES = [
  {
    value: "",
    label: "All Statuses",
  },
  {
    value: "FUNCTIONAL",
    label: "Functional",
  },
  {
    value: "PARTIALLY_FUNCTIONAL",
    label: "Partially Functional",
  },
  {
    value: "NON_FUNCTIONAL",
    label: "Non-Functional",
  },
  {
    value: "UNDER_MAINTENANCE",
    label: "Under Maintenance",
  },
  {
    value: "ABANDONED",
    label: "Abandoned",
  },
  {
    value: "UNKNOWN",
    label: "Unknown",
  },
];

/* ==========================================================================
   HELPERS
========================================================================== */

function enumLabel(value) {
  if (!value) {
    return "—";
  }

  return String(value)
    .toLowerCase()
    .split("_")
    .map(
      (part) =>
        part.charAt(0).toUpperCase() +
        part.slice(1),
    )
    .join(" ");
}

function getPointName(point) {
  return (
    point?.waterPointName ||
    point?.villageOrSite ||
    enumLabel(
      point?.waterSourceType,
    )
  );
}

function extractLatestAssessment(
  response,
) {
  const possible =
    response?.data?.assessment ||
    response?.data ||
    response?.assessment ||
    response ||
    null;

  if (
    possible &&
    typeof possible === "object" &&
    possible._id
  ) {
    return possible;
  }

  return null;
}

/* ==========================================================================
   STATUS BADGE
========================================================================== */

function StatusBadge({
  status,
}) {
  const styles = {
    FUNCTIONAL:
      "bg-emerald-50 text-emerald-700 ring-emerald-200",

    PARTIALLY_FUNCTIONAL:
      "bg-amber-50 text-amber-700 ring-amber-200",

    NON_FUNCTIONAL:
      "bg-red-50 text-red-700 ring-red-200",

    UNDER_MAINTENANCE:
      "bg-sky-50 text-sky-700 ring-sky-200",

    ABANDONED:
      "bg-slate-100 text-slate-600 ring-slate-200",

    UNKNOWN:
      "bg-slate-100 text-slate-600 ring-slate-200",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[status] ||
        styles.UNKNOWN
      }`}
    >
      {enumLabel(status)}
    </span>
  );
}

/* ==========================================================================
   ASSESSMENT STATUS BADGE
========================================================================== */

function AssessmentStatusBadge({
  checking,
  latestAssessment,
}) {
  if (checking) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400" />
        Checking
      </span>
    );
  }

  if (latestAssessment) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Previously Assessed
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#087EBA]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#2FA8E1]" />
      First Assessment
    </span>
  );
}

/* ==========================================================================
   WATER SOURCE CARD
========================================================================== */

function WaterSourceCard({
  point,
}) {
  const [
    latestAssessment,
    setLatestAssessment,
  ] = useState(null);

  const [
    checkingAssessment,
    setCheckingAssessment,
  ] = useState(true);

  /* ==========================================================================
     CHECK LATEST ASSESSMENT
  ========================================================================== */

  useEffect(() => {
    const controller =
      new AbortController();

    let active = true;

    async function checkLatestAssessment() {
      setCheckingAssessment(true);

      try {
        const response =
          await api.getLatestAssessment(
            point._id,
            controller.signal,
          );

        if (!active) {
          return;
        }

        setLatestAssessment(
          extractLatestAssessment(
            response,
          ),
        );
      } catch (error) {
        if (
          !active ||
          controller.signal.aborted
        ) {
          return;
        }

        /*
         * If the Water Source has no previous
         * assessment, the API may return 404.
         *
         * That is treated as:
         * "Start First Assessment".
         */

        if (
          error?.status === 404 ||
          error?.response?.status === 404
        ) {
          setLatestAssessment(
            null,
          );

          return;
        }

        /*
         * Do not block the Water Source card
         * if latest-assessment lookup fails.
         *
         * Default to first-assessment behavior.
         */

        console.error(
          `Unable to check latest assessment for ${point._id}:`,
          error,
        );

        setLatestAssessment(
          null,
        );
      } finally {
        if (active) {
          setCheckingAssessment(
            false,
          );
        }
      }
    }

    if (point?._id) {
      checkLatestAssessment();
    } else {
      setCheckingAssessment(
        false,
      );
    }

    return () => {
      active = false;

      controller.abort();
    };
  }, [point?._id]);

  const hasAssessment =
    Boolean(
      latestAssessment?._id,
    );

  const assessmentRoute =
    hasAssessment
      ? `/water-assessment/new/${point._id}?mode=reassess`
      : `/water-assessment/new/${point._id}`;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md">

      {/* TOP ACCENT */}

      <div className="h-1 bg-gradient-to-r from-[#087EBA] via-[#2FA8E1] to-cyan-400" />

      <div className="p-5">

        {/* ================================================================
            HEADER
        ================================================================ */}

        <div className="flex items-start justify-between gap-4">

          <div className="min-w-0">

            <div className="flex items-center gap-3">

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#087EBA]">
                <i className="fa-solid fa-droplet text-sm" />
              </span>

              <div className="min-w-0">

                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
                  {point.waterPointCode ||
                    "No Code"}
                </p>

                <h2 className="mt-0.5 truncate text-lg font-black text-slate-900">
                  {getPointName(
                    point,
                  )}
                </h2>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">

              <span className="inline-flex rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-500">
                {enumLabel(
                  point.waterSourceType,
                )}
              </span>

              <AssessmentStatusBadge
                checking={
                  checkingAssessment
                }
                latestAssessment={
                  latestAssessment
                }
              />
            </div>
          </div>

          <StatusBadge
            status={
              point.status
            }
          />
        </div>

        {/* ================================================================
            LOCATION
        ================================================================ */}

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">

          <div className="rounded-xl bg-slate-50 p-3">

            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              Region
            </p>

            <p className="mt-1 truncate text-sm font-bold text-slate-700">
              {point.region?.name ||
                "—"}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3">

            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              District
            </p>

            <p className="mt-1 truncate text-sm font-bold text-slate-700">
              {point.district?.name ||
                "—"}
            </p>
          </div>

          <div className="col-span-2 rounded-xl bg-slate-50 p-3">

            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              Village / Site
            </p>

            <p className="mt-1 truncate text-sm font-bold text-slate-700">
              {point.villageOrSite ||
                "—"}
            </p>
          </div>
        </div>

        {/* ================================================================
            LATEST ASSESSMENT SUMMARY
        ================================================================ */}

        {!checkingAssessment &&
          latestAssessment && (
            <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/70 p-3">

              <div className="flex items-center justify-between gap-3">

                <div>
                  <p className="text-[10px] font-black uppercase tracking-wide text-amber-700">
                    Latest Assessment
                  </p>

                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    Existing assessment found
                  </p>
                </div>

                {latestAssessment
                  .riskCategory && (
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-amber-700 shadow-sm">
                    {enumLabel(
                      latestAssessment
                        .riskCategory,
                    )}
                  </span>
                )}
              </div>
            </div>
          )}

        {/* ================================================================
            ACTIONS
        ================================================================ */}

        <div className="mt-5 grid gap-2 sm:grid-cols-2">

          <Link
            to={`/water-assessment/sources/${point._id}/history`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-[#087EBA]"
          >
            <i className="fa-solid fa-clock-rotate-left text-xs" />

            Assessment History
          </Link>

          {checkingAssessment ? (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-500"
            >
              <i className="fa-solid fa-spinner fa-spin text-xs" />

              Checking...
            </button>
          ) : (
            <Link
              to={assessmentRoute}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-white transition ${
                hasAssessment
                  ? "bg-amber-500 hover:bg-amber-600"
                  : "bg-[#087EBA] hover:bg-[#076b9f]"
              }`}
            >
              <i
                className={`fa-solid ${
                  hasAssessment
                    ? "fa-rotate"
                    : "fa-clipboard-check"
                } text-xs`}
              />

              {hasAssessment
                ? "Re-Assess / Update"
                : "Start First Assessment"}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

/* ==========================================================================
   FILTER SELECT
========================================================================== */

function FilterSelect({
  label,
  id,
  value,
  onChange,
  disabled = false,
  children,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
      >
        {label}
      </label>

      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
      >
        {children}
      </select>
    </div>
  );
}

/* ==========================================================================
   PAGE
========================================================================== */

export default function WaterSources() {
  const [
    page,
    setPage,
  ] = useState(1);

  const [
    searchInput,
    setSearchInput,
  ] = useState("");

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    region,
    setRegion,
  ] = useState("");

  const [
    district,
    setDistrict,
  ] = useState("");

  const [
    waterSourceType,
    setWaterSourceType,
  ] = useState("");

  const [
    status,
    setStatus,
  ] = useState("");

  /* ==========================================================================
     REGIONS
  ========================================================================== */

  const regionsRequest =
    useRequest(
      api.getRegions,
      [
        {
          page: 1,
          limit: 100,
          isActive: true,
        },
      ],
    );

  /* ==========================================================================
     DISTRICTS
  ========================================================================== */

  const districtsRequest =
    useRequest(
      api.getDistricts,
      [
        {
          page: 1,
          limit: 100,
          isActive: true,
          region,
        },
      ],
    );

  /* ==========================================================================
     FILTER QUERY
  ========================================================================== */

  const filters =
    useMemo(
      () => ({
        page,
        limit: 12,
        isActive: true,
        search,
        region,
        district,
        waterSourceType,
        status,
        sort:
          "waterPointCode",
      }),
      [
        page,
        search,
        region,
        district,
        waterSourceType,
        status,
      ],
    );

  /* ==========================================================================
     WATER SOURCES
  ========================================================================== */

  const pointsRequest =
    useRequest(
      api.getWaterPoints,
      [filters],
    );

  const points =
    pointsRequest.data?.data ||
    [];

  const meta =
    pointsRequest.data?.meta ||
    null;

  const regions =
    regionsRequest.data?.data ||
    [];

  const districts =
    districtsRequest.data?.data ||
    [];

  /* ==========================================================================
     REGION CHANGE
  ========================================================================== */

  useEffect(() => {
    setDistrict("");
    setPage(1);
  }, [region]);

  /* ==========================================================================
     SEARCH
  ========================================================================== */

  function handleSearch(
    event,
  ) {
    event.preventDefault();

    setSearch(
      searchInput.trim(),
    );

    setPage(1);
  }

  /* ==========================================================================
     RESET FILTERS
  ========================================================================== */

  function resetFilters() {
    setSearchInput("");
    setSearch("");
    setRegion("");
    setDistrict("");
    setWaterSourceType("");
    setStatus("");
    setPage(1);
  }

  /* ==========================================================================
     PAGINATION
  ========================================================================== */

  const total =
    meta?.total ??
    points.length;

  const totalPages =
    meta?.pages ||
    meta?.totalPages ||
    Math.max(
      1,
      Math.ceil(
        (meta?.total || 0) /
          12,
      ),
    );

  const hasFilters =
    Boolean(
      search ||
        region ||
        district ||
        waterSourceType ||
        status,
    );

  /* ==========================================================================
     UI
  ========================================================================== */

  return (
    <div className="mx-auto max-w-[1450px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">

      {/* ================================================================
          PAGE HEADER
      ================================================================ */}

      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">

        <div>

          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5">

            <span className="h-2 w-2 rounded-full bg-[#2FA8E1]" />

            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#087EBA]">
              Water Source Registry
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#002B5C] sm:text-4xl">
            Select Water Source
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
            Search the registered Water Source Registry. Start the first assessment for a new source, or re-assess a source that already has assessment history.
          </p>
        </div>

        {/* <div className="flex flex-wrap gap-2">

          <Link
            to="/water-assessment"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-200 hover:text-[#087EBA]"
          >
            <i className="fa-solid fa-arrow-left text-xs" />

            Dashboard
          </Link>

          <Link
            to="/water-assessment/mine"
            className="inline-flex items-center gap-2 rounded-xl bg-[#087EBA] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#076b9f]"
          >
            <i className="fa-solid fa-clock-rotate-left text-xs" />

            My Assessments
          </Link>
        </div> */}

        <div className="flex flex-wrap gap-2">

  <Link
    to="/water-assessment"
    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-200 hover:text-[#087EBA]"
  >
    Dashboard
  </Link>

  <Link
    to="/water-assessment/register-source"
    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
  >
    + Register New Water Source
  </Link>

  <Link
    to="/water-assessment/mine"
    className="inline-flex items-center gap-2 rounded-xl bg-[#087EBA] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#076b9f]"
  >
    My Assessments
  </Link>

</div>
      </div>

      {/* ================================================================
          SUMMARY
      ================================================================ */}

      <section className="mt-8 grid gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#087EBA]">
              <i className="fa-solid fa-droplet" />
            </div>

            <div>

              <p className="text-sm font-semibold text-slate-500">
                Search Results
              </p>

              <p className="mt-1 text-2xl font-black text-slate-900">
                {pointsRequest.loading
                  ? "..."
                  : total}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <i className="fa-solid fa-filter" />
            </div>

            <div>

              <p className="text-sm font-semibold text-slate-500">
                Filters
              </p>

              <p className="mt-1 text-sm font-bold text-slate-900">
                {hasFilters
                  ? "Active filters applied"
                  : "Showing all active Water Sources"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          FILTER PANEL
      ================================================================ */}

      <section className="mt-5 rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
              Search & Filter
            </p>

            <h3 className="mt-1 text-lg font-black text-slate-900">
              Find a Water Source
            </h3>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={
                resetFilters
              }
              className="w-fit text-sm font-bold text-[#087EBA]"
            >
              Clear all filters
            </button>
          )}
        </div>

        <form
          onSubmit={
            handleSearch
          }
          className="p-5 sm:p-6"
        >

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">

            {/* SEARCH */}

            <div className="md:col-span-2 xl:col-span-2">

              <label
                htmlFor="water-source-search"
                className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
              >
                Search
              </label>

              <div className="relative">

                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <i className="fa-solid fa-magnifying-glass text-xs" />
                </span>

                <input
                  id="water-source-search"
                  value={
                    searchInput
                  }
                  onChange={(
                    event,
                  ) =>
                    setSearchInput(
                      event.target
                        .value,
                    )
                  }
                  placeholder="Code, name or village..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
                />
              </div>
            </div>

            {/* REGION */}

            <FilterSelect
              label="Region"
              id="source-region"
              value={region}
              onChange={(
                event,
              ) =>
                setRegion(
                  event.target
                    .value,
                )
              }
            >
              <option value="">
                All Regions
              </option>

              {regions.map(
                (item) => (
                  <option
                    key={
                      item._id
                    }
                    value={
                      item._id
                    }
                  >
                    {item.name}
                  </option>
                ),
              )}
            </FilterSelect>

            {/* DISTRICT */}

            <FilterSelect
              label="District"
              id="source-district"
              value={
                district
              }
              disabled={!region}
              onChange={(
                event,
              ) => {
                setDistrict(
                  event.target
                    .value,
                );

                setPage(1);
              }}
            >
              <option value="">
                All Districts
              </option>

              {districts.map(
                (item) => (
                  <option
                    key={
                      item._id
                    }
                    value={
                      item._id
                    }
                  >
                    {item.name}
                  </option>
                ),
              )}
            </FilterSelect>

            {/* TYPE */}

            <FilterSelect
              label="Source Type"
              id="source-type"
              value={
                waterSourceType
              }
              onChange={(
                event,
              ) => {
                setWaterSourceType(
                  event.target
                    .value,
                );

                setPage(1);
              }}
            >
              {WATER_SOURCE_TYPES.map(
                (item) => (
                  <option
                    key={
                      item.value ||
                      "all"
                    }
                    value={
                      item.value
                    }
                  >
                    {item.label}
                  </option>
                ),
              )}
            </FilterSelect>
          </div>

          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

            <div className="w-full lg:max-w-sm">

              <FilterSelect
                label="Operational Status"
                id="source-status"
                value={
                  status
                }
                onChange={(
                  event,
                ) => {
                  setStatus(
                    event.target
                      .value,
                  );

                  setPage(1);
                }}
              >
                {STATUSES.map(
                  (item) => (
                    <option
                      key={
                        item.value ||
                        "all"
                      }
                      value={
                        item.value
                      }
                    >
                      {item.label}
                    </option>
                  ),
                )}
              </FilterSelect>
            </div>

            <div className="flex flex-wrap gap-2">

              <button
                type="button"
                onClick={
                  resetFilters
                }
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Reset
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#002B5C] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#001f43]"
              >
                <i className="fa-solid fa-magnifying-glass text-xs" />

                Search
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* ================================================================
          ERRORS
      ================================================================ */}

      {(regionsRequest.error ||
        districtsRequest.error ||
        pointsRequest.error) && (
        <section
          className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5"
          role="alert"
        >

          <div className="flex items-start gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <i className="fa-solid fa-triangle-exclamation" />
            </div>

            <div className="flex-1">

              <p className="font-bold text-red-800">
                Unable to load Water Sources.
              </p>

              <p className="mt-1 text-sm text-red-600">
                {pointsRequest
                  .error
                  ?.message ||
                  regionsRequest
                    .error
                    ?.message ||
                  districtsRequest
                    .error
                    ?.message ||
                  "Please try again."}
              </p>

              <button
                type="button"
                onClick={() => {
                  regionsRequest.reload();

                  districtsRequest.reload();

                  pointsRequest.reload();
                }}
                className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-bold text-white"
              >
                Try Again
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
          LIST HEADER
      ================================================================ */}

      <section className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

        <div>

          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
            Registry
          </p>

          <h3 className="mt-1 text-xl font-black text-slate-900">
            Registered Water Sources
          </h3>

          {!pointsRequest.loading && (
            <p className="mt-1 text-sm text-slate-500">
              {total} result
              {total === 1
                ? ""
                : "s"}{" "}
              found.
            </p>
          )}
        </div>

        {!pointsRequest.loading &&
          totalPages > 1 && (
            <p className="text-sm font-semibold text-slate-500">
              Page {page} of{" "}
              {totalPages}
            </p>
          )}
      </section>

      {/* ================================================================
          LOADING
      ================================================================ */}

      {pointsRequest.loading && (
        <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {Array.from({
            length: 6,
          }).map(
            (_, index) => (
              <div
                key={index}
                className="h-[340px] animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ),
          )}
        </section>
      )}

      {/* ================================================================
          WATER SOURCE GRID
      ================================================================ */}

      {!pointsRequest.loading &&
        points.length > 0 && (
          <>
            <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

              {points.map(
                (point) => (
                  <WaterSourceCard
                    key={
                      point._id
                    }
                    point={
                      point
                    }
                  />
                ),
              )}
            </section>

            {/* PAGINATION */}

            {totalPages > 1 && (
              <nav
                className="mt-9 flex flex-wrap items-center justify-center gap-3"
                aria-label="Water Source pagination"
              >

                <button
                  type="button"
                  disabled={
                    page <= 1
                  }
                  onClick={() =>
                    setPage(
                      (
                        current,
                      ) =>
                        Math.max(
                          1,
                          current -
                            1,
                        ),
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-200 hover:text-[#087EBA] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <i className="fa-solid fa-arrow-left text-xs" />

                  Previous
                </button>

                <div className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-sm">
                  Page {page} of{" "}
                  {totalPages}
                </div>

                <button
                  type="button"
                  disabled={
                    page >=
                    totalPages
                  }
                  onClick={() =>
                    setPage(
                      (
                        current,
                      ) =>
                        Math.min(
                          totalPages,
                          current +
                            1,
                        ),
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-200 hover:text-[#087EBA] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next

                  <i className="fa-solid fa-arrow-right text-xs" />
                </button>
              </nav>
            )}
          </>
        )}

      {/* ================================================================
          EMPTY
      ================================================================ */}

      {!pointsRequest.loading &&
        !pointsRequest.error &&
        points.length === 0 && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-50 text-[#2FA8E1]">

              <i className="fa-solid fa-droplet text-lg" />
            </div>

            <h3 className="mt-4 text-lg font-black text-slate-900">
              No Water Sources Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              No registered Water Sources match the selected search criteria.
            </p>

            <button
              type="button"
              onClick={
                resetFilters
              }
              className="mt-5 rounded-xl bg-[#002B5C] px-5 py-2.5 text-sm font-bold text-white"
            >
              Clear Filters
            </button>
          </section>
        )}

      <div className="h-10" />
    </div>
  );
}
// // import { useEffect, useMemo, useState } from "react";
// // import { useTranslation } from "react-i18next";

// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   CartesianGrid,
// //   Tooltip,
// //   ResponsiveContainer,
// // } from "recharts";

// // import { API_BASE_URL } from "../lib/apiConfig";

// // const REPORT_ENDPOINT = `${API_BASE_URL.replace(
// //   /\/$/,
// //   "",
// // )}/api/public/water-infrastructure/reports`;

// // /* =========================================================
// //    CONTENT
// //    ========================================================= */

// // const copy = {
// //   en: {
// //     eyebrow: "PUBLIC WATER DATA",

// //     title: "Water Source Reports",

// //     description:
// //       "Explore public statistics on registered water sources across Jubaland by location, source type and operational status.",

// //     groupBy: "Group by",

// //     region: "Region",
// //     district: "District",
// //     waterSourceType: "Water Source Type",
// //     status: "Operational Status",

// //     total: "Total Water Sources",
// //     boreholes: "Boreholes",
// //     shallowWells: "Shallow Wells",
// //     barkads: "Barkads",
// //     waterPans: "Water Pans",
// //     waterKiosks: "Water Kiosks",

// //     functional: "Functional",
// //     nonFunctional: "Non-Functional",
// //     underMaintenance: "Under Maintenance",

// //     registered: "Registered sources",
// //     sourceType: "Water source type",
// //     operational: "Operational status",

// //     distribution: "Water Source Distribution",

// //     distributionDescription:
// //       "Compare registered water sources across the selected reporting category.",

// //     breakdown: "Report Breakdown",

// //     breakdownDescription:
// //       "Detailed distribution of registered public water sources.",

// //     group: "Group",

// //     loading:
// //       "Loading public water source reports…",

// //     error:
// //       "Public water source reports are temporarily unavailable.",

// //     empty:
// //       "No public water source report data is available yet.",

// //     retry: "Try Again",

// //     note:
// //       "Generated from active records in the public Water Source Registry.",

// //     records: "report groups",
// //   },

// //   so: {
// //     eyebrow: "XOGTA BIYAHA EE DADWEYNAHA",

// //     title: "Warbixinta Ilaha Biyaha",

// //     description:
// //       "La soco tirakoobka ilaha biyaha ee ka diiwaangashan Jubaland iyadoo loo eegayo goobta, nooca isha biyaha iyo xaaladda shaqo.",

// //     groupBy: "U kala saar",

// //     region: "Gobol",
// //     district: "Degmo",
// //     waterSourceType: "Nooca Isha Biyaha",
// //     status: "Xaaladda Shaqo",

// //     total: "Wadarta Ilaha Biyaha",
// //     boreholes: "Ceelasha Dhaadheer",
// //     shallowWells: "Ceelasha Gaagaaban",
// //     barkads: "Barkadaha",
// //     waterPans: "Water Pans",
// //     waterKiosks: "Water Kiosks",

// //     functional: "Shaqeynaya",
// //     nonFunctional: "Aan Shaqeynayn",
// //     underMaintenance: "Dayactir ku Jira",

// //     registered: "Ilo diiwaangashan",
// //     sourceType: "Nooca isha biyaha",
// //     operational: "Xaaladda shaqo",

// //     distribution: "Qaybinta Ilaha Biyaha",

// //     distributionDescription:
// //       "Isbarbar dhig ilaha biyaha ee diiwaangashan iyadoo loo eegayo qaybta la doortay.",

// //     breakdown: "Faahfaahinta Warbixinta",

// //     breakdownDescription:
// //       "Faahfaahinta qaybinta ilaha biyaha ee dadweynaha.",

// //     group: "Qayb",

// //     loading:
// //       "Warbixinta ilaha biyaha ayaa soo dhacaysa…",

// //     error:
// //       "Warbixinta ilaha biyaha si ku meel gaar ah lama heli karo.",

// //     empty:
// //       "Weli lama hayo xog warbixineed oo dadweyne.",

// //     retry: "Mar Kale Isku Day",

// //     note:
// //       "Waxaa laga soo saaray diiwaannada firfircoon ee Diiwaanka Ilaha Biyaha.",

// //     records: "qaybood oo warbixin ah",
// //   },
// // };

// // const GROUPS = [
// //   "region",
// //   "district",
// //   "waterSourceType",
// //   "status",
// // ];

// // /* =========================================================
// //    STAT CARD CONFIGURATION
// //    No external icon package required.
// //    ========================================================= */

// // const STAT_CONFIG = [
// //   {
// //     key: "total",
// //     symbol: "∑",
// //     card:
// //       "border-emerald-700 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 text-white shadow-emerald-900/10",
// //     symbolBox:
// //       "bg-white/15 text-white ring-1 ring-white/20",
// //     label: "text-emerald-50",
// //     value: "text-white",
// //     note: "text-emerald-100",
// //     dot: "bg-white",
// //     primary: true,
// //   },

// //   {
// //     key: "boreholes",
// //     symbol: "BH",
// //     card:
// //       "border-sky-100 bg-white",
// //     symbolBox:
// //       "bg-sky-50 text-sky-700 ring-1 ring-sky-100",
// //     label: "text-slate-500",
// //     value: "text-slate-950",
// //     note: "text-slate-400",
// //     dot: "bg-sky-700",
// //   },

// //   {
// //     key: "shallowWells",
// //     symbol: "SW",
// //     card:
// //       "border-purple-100 bg-white",
// //     symbolBox:
// //       "bg-purple-50 text-purple-700 ring-1 ring-purple-100",
// //     label: "text-slate-500",
// //     value: "text-slate-950",
// //     note: "text-slate-400",
// //     dot: "bg-purple-700",
// //   },

// //   {
// //     key: "barkads",
// //     symbol: "BK",
// //     card:
// //       "border-green-100 bg-white",
// //     symbolBox:
// //       "bg-green-50 text-green-700 ring-1 ring-green-100",
// //     label: "text-slate-500",
// //     value: "text-slate-950",
// //     note: "text-slate-400",
// //     dot: "bg-green-700",
// //   },

// //   {
// //     key: "waterPans",
// //     symbol: "WP",
// //     card:
// //       "border-orange-100 bg-white",
// //     symbolBox:
// //       "bg-orange-50 text-orange-700 ring-1 ring-orange-100",
// //     label: "text-slate-500",
// //     value: "text-slate-950",
// //     note: "text-slate-400",
// //     dot: "bg-orange-700",
// //   },

// //   {
// //     key: "waterKiosks",
// //     symbol: "WK",
// //     card:
// //       "border-indigo-100 bg-white",
// //     symbolBox:
// //       "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100",
// //     label: "text-slate-500",
// //     value: "text-slate-950",
// //     note: "text-slate-400",
// //     dot: "bg-indigo-700",
// //   },

// //   {
// //     key: "functional",
// //     symbol: "✓",
// //     card:
// //       "border-emerald-100 bg-white",
// //     symbolBox:
// //       "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",
// //     label: "text-slate-500",
// //     value: "text-emerald-700",
// //     note: "text-slate-400",
// //     dot: "bg-emerald-600",
// //   },

// //   {
// //     key: "nonFunctional",
// //     symbol: "×",
// //     card:
// //       "border-rose-100 bg-white",
// //     symbolBox:
// //       "bg-rose-50 text-rose-700 ring-1 ring-rose-100",
// //     label: "text-slate-500",
// //     value: "text-rose-700",
// //     note: "text-slate-400",
// //     dot: "bg-rose-600",
// //   },

// //   {
// //     key: "underMaintenance",
// //     symbol: "M",
// //     card:
// //       "border-amber-100 bg-white",
// //     symbolBox:
// //       "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
// //     label: "text-slate-500",
// //     value: "text-amber-700",
// //     note: "text-slate-400",
// //     dot: "bg-amber-500",
// //   },
// // ];

// // const REPORT_COLUMNS = [
// //   {
// //     key: "total",
// //     dot: "bg-emerald-600",
// //   },
// //   {
// //     key: "boreholes",
// //     dot: "bg-sky-700",
// //   },
// //   {
// //     key: "shallowWells",
// //     dot: "bg-purple-700",
// //   },
// //   {
// //     key: "barkads",
// //     dot: "bg-green-700",
// //   },
// //   {
// //     key: "waterPans",
// //     dot: "bg-orange-700",
// //   },
// //   {
// //     key: "waterKiosks",
// //     dot: "bg-indigo-700",
// //   },
// // ];

// // /* =========================================================
// //    HELPERS
// //    ========================================================= */

// // function safeNumber(value) {
// //   const number = Number(value);

// //   if (
// //     !Number.isFinite(number) ||
// //     number < 0
// //   ) {
// //     return 0;
// //   }

// //   return number;
// // }

// // /* =========================================================
// //    CUSTOM TOOLTIP
// //    ========================================================= */

// // function ChartTooltip({
// //   active,
// //   payload,
// //   label,
// //   totalLabel,
// //   number,
// // }) {
// //   if (
// //     !active ||
// //     !payload ||
// //     !payload.length
// //   ) {
// //     return null;
// //   }

// //   const value =
// //     payload[0]?.value ?? 0;

// //   return (
// //     <div className="min-w-[170px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
// //       <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-400">
// //         {label}
// //       </p>

// //       <div className="mt-3 flex items-center justify-between gap-6">
// //         <span className="text-xs font-medium text-slate-500">
// //           {totalLabel}
// //         </span>

// //         <strong className="text-xl font-black text-emerald-700">
// //           {number.format(
// //             safeNumber(value),
// //           )}
// //         </strong>
// //       </div>
// //     </div>
// //   );
// // }

// // /* =========================================================
// //    MAIN COMPONENT
// //    ========================================================= */

// // export default function PublicWaterReports() {
// //   const { i18n } =
// //     useTranslation();

// //   const language = (
// //     i18n.resolvedLanguage ||
// //     i18n.language ||
// //     "en"
// //   ).startsWith("so")
// //     ? "so"
// //     : "en";

// //   const c =
// //     copy[language];

// //   const number = useMemo(
// //     () =>
// //       new Intl.NumberFormat(
// //         i18n.language ||
// //           "en",
// //       ),
// //     [i18n.language],
// //   );

// //   const [groupBy, setGroupBy] =
// //     useState("region");

// //   const [
// //     revision,
// //     setRevision,
// //   ] = useState(0);

// //   const [state, setState] =
// //     useState({
// //       loading: true,
// //       error: false,
// //       data: null,
// //     });

// //   /* =======================================================
// //      LOAD PUBLIC REPORT DATA
// //      ======================================================= */

// //   useEffect(() => {
// //     const controller =
// //       new AbortController();

// //     let active = true;

// //     const timeout =
// //       setTimeout(
// //         () =>
// //           controller.abort(),
// //         15000,
// //       );

// //     setState({
// //       loading: true,
// //       error: false,
// //       data: null,
// //     });

// //     const endpoint =
// //       `${REPORT_ENDPOINT}` +
// //       `?groupBy=${encodeURIComponent(
// //         groupBy,
// //       )}`;

// //     fetch(endpoint, {
// //       credentials: "omit",

// //       signal:
// //         controller.signal,

// //       headers: {
// //         Accept:
// //           "application/json",
// //       },
// //     })
// //       .then(
// //         async (response) => {
// //           if (
// //             !response.ok
// //           ) {
// //             throw new Error(
// //               "Public report unavailable",
// //             );
// //           }

// //           const result =
// //             await response.json();

// //           if (
// //             result?.public !==
// //               true ||
// //             !result.summary ||
// //             !Array.isArray(
// //               result.groups,
// //             )
// //           ) {
// //             throw new Error(
// //               "Invalid public report response",
// //             );
// //           }

// //           return result;
// //         },
// //       )
// //       .then((data) => {
// //         if (!active) {
// //           return;
// //         }

// //         setState({
// //           loading: false,
// //           error: false,
// //           data,
// //         });
// //       })
// //       .catch(() => {
// //         if (!active) {
// //           return;
// //         }

// //         setState({
// //           loading: false,
// //           error: true,
// //           data: null,
// //         });
// //       })
// //       .finally(() => {
// //         clearTimeout(
// //           timeout,
// //         );
// //       });

// //     return () => {
// //       active = false;

// //       clearTimeout(
// //         timeout,
// //       );

// //       controller.abort();
// //     };
// //   }, [groupBy, revision]);

// //   const summary =
// //     state.data?.summary ||
// //     {};

// //   const rows =
// //     Array.isArray(
// //       state.data?.groups,
// //     )
// //       ? state.data.groups
// //       : [];

// //   return (
// //     <section
// //       id="water-source-reports"
// //       className="relative overflow-hidden bg-slate-50 py-16 lg:py-24"
// //     >
// //       {/* Decorative background */}

// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute left-0 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-100/40 blur-3xl"
// //       />

// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-sky-100/40 blur-3xl"
// //       />

// //       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

// //         {/* =================================================
// //             HEADER
// //             ================================================= */}

// //         <header className="mx-auto max-w-3xl text-center">
// //           <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm">
// //             <span className="h-2 w-2 rounded-full bg-emerald-600" />

// //             <span className="text-[11px] font-black uppercase tracking-[0.18em] text-emerald-700">
// //               {c.eyebrow}
// //             </span>
// //           </div>

// //           <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
// //             {c.title}
// //           </h2>

// //           <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
// //             {c.description}
// //           </p>
// //         </header>

// //         {/* =================================================
// //             LOADING
// //             ================================================= */}

// //         {state.loading && (
// //           <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
// //             {Array.from({
// //               length: 9,
// //             }).map(
// //               (_, index) => (
// //                 <div
// //                   key={index}
// //                   className="h-40 animate-pulse rounded-3xl border border-slate-200 bg-white shadow-sm"
// //                 />
// //               ),
// //             )}
// //           </div>
// //         )}

// //         {/* =================================================
// //             ERROR
// //             ================================================= */}

// //         {!state.loading &&
// //           state.error && (
// //             <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm">
// //               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-xl font-black text-rose-600">
// //                 !
// //               </div>

// //               <p className="mt-4 text-sm leading-6 text-slate-600">
// //                 {c.error}
// //               </p>

// //               <button
// //                 type="button"
// //                 onClick={() =>
// //                   setRevision(
// //                     (value) =>
// //                       value + 1,
// //                   )
// //                 }
// //                 className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"
// //               >
// //                 {c.retry}
// //               </button>
// //             </div>
// //           )}

// //         {/* =================================================
// //             DATA CONTENT
// //             ================================================= */}

// //         {!state.loading &&
// //           !state.error &&
// //           state.data && (
// //             <>
// //               {/* ===========================================
// //                   STAT CARDS
// //                   =========================================== */}

// //               <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
// //                 {STAT_CONFIG.map(
// //                   (
// //                     stat,
// //                     index,
// //                   ) => {
// //                     const isStatus =
// //                       [
// //                         "functional",
// //                         "nonFunctional",
// //                         "underMaintenance",
// //                       ].includes(
// //                         stat.key,
// //                       );

// //                     return (
// //                       <article
// //                         key={
// //                           stat.key
// //                         }
// //                         className={`group relative min-h-[160px] overflow-hidden rounded-3xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${stat.card}`}
// //                       >
// //                         {stat.primary && (
// //                           <>
// //                             <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10" />

// //                             <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-white/5" />
// //                           </>
// //                         )}

// //                         <div className="relative flex h-full flex-col">
// //                           <div className="flex items-start justify-between">
// //                             <div
// //                               className={`flex h-11 min-w-11 items-center justify-center rounded-2xl px-2 text-xs font-black ${stat.symbolBox}`}
// //                             >
// //                               {
// //                                 stat.symbol
// //                               }
// //                             </div>

// //                             <span
// //                               className={`mt-2 h-2.5 w-2.5 rounded-full ${stat.dot}`}
// //                             />
// //                           </div>

// //                           <p
// //                             className={`mt-5 text-[11px] font-black uppercase leading-4 tracking-[0.08em] ${stat.label}`}
// //                           >
// //                             {c[
// //                               stat.key
// //                             ]}
// //                           </p>

// //                           <strong
// //                             className={`mt-1 block text-3xl font-black tracking-tight ${stat.value}`}
// //                           >
// //                             {number.format(
// //                               safeNumber(
// //                                 summary[
// //                                   stat.key
// //                                 ],
// //                               ),
// //                             )}
// //                           </strong>

// //                           <p
// //                             className={`mt-auto pt-2 text-[11px] ${stat.note}`}
// //                           >
// //                             {stat.key ===
// //                             "total"
// //                               ? c.registered
// //                               : isStatus
// //                                 ? c.operational
// //                                 : c.sourceType}
// //                           </p>
// //                         </div>

// //                         {!stat.primary && (
// //                           <div
// //                             className={`absolute inset-x-0 bottom-0 h-1 ${stat.dot}`}
// //                           />
// //                         )}
// //                       </article>
// //                     );
// //                   },
// //                 )}
// //               </div>

// //               {/* ===========================================
// //                   CHART CARD
// //                   =========================================== */}

// //               <section className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">

// //                 {/* CHART TOP */}

// //                 <div className="flex flex-col gap-6 border-b border-slate-100 px-5 py-6 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
// //                   <div className="flex items-start gap-4">
// //                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100">
// //                       <div className="flex h-6 items-end gap-1">
// //                         <span className="block h-2 w-1.5 rounded-t bg-emerald-400" />
// //                         <span className="block h-4 w-1.5 rounded-t bg-emerald-500" />
// //                         <span className="block h-6 w-1.5 rounded-t bg-emerald-700" />
// //                       </div>
// //                     </div>

// //                     <div>
// //                       <h3 className="text-lg font-black text-slate-950 sm:text-xl">
// //                         {
// //                           c.distribution
// //                         }
// //                       </h3>

// //                       <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500 sm:text-sm">
// //                         {
// //                           c.distributionDescription
// //                         }
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <label className="w-full lg:w-64">
// //                     <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
// //                       {c.groupBy}
// //                     </span>

// //                     <select
// //                       value={
// //                         groupBy
// //                       }
// //                       onChange={(
// //                         event,
// //                       ) =>
// //                         setGroupBy(
// //                           event
// //                             .target
// //                             .value,
// //                         )
// //                       }
// //                       className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 outline-none transition hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
// //                     >
// //                       {GROUPS.map(
// //                         (
// //                           group,
// //                         ) => (
// //                           <option
// //                             key={
// //                               group
// //                             }
// //                             value={
// //                               group
// //                             }
// //                           >
// //                             {
// //                               c[
// //                                 group
// //                               ]
// //                             }
// //                           </option>
// //                         ),
// //                       )}
// //                     </select>
// //                   </label>
// //                 </div>

// //                 {!rows.length ? (
// //                   <div className="flex min-h-80 items-center justify-center p-10 text-center text-sm text-slate-500">
// //                     {c.empty}
// //                   </div>
// //                 ) : (
// //                   <div className="p-4 sm:p-7">

// //                     {/* META */}

// //                     <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
// //                       <div className="flex items-center gap-2">
// //                         <span className="h-3 w-3 rounded-full bg-emerald-600 shadow-[0_0_0_4px_rgba(5,150,105,0.10)]" />

// //                         <span className="text-sm font-bold text-slate-700">
// //                           {c[
// //                             groupBy
// //                           ]}
// //                         </span>
// //                       </div>

// //                       <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-500">
// //                         {rows.length}{" "}
// //                         {c.records}
// //                       </span>
// //                     </div>

// //                     {/* CHART */}

// //                     <div className="h-[350px] w-full sm:h-[410px]">
// //                       <ResponsiveContainer
// //                         width="100%"
// //                         height="100%"
// //                       >
// //                         <BarChart
// //                           data={rows}
// //                           margin={{
// //                             top: 15,
// //                             right: 15,
// //                             left: -5,
// //                             bottom:
// //                               rows.length >
// //                               6
// //                                 ? 38
// //                                 : 8,
// //                           }}
// //                           barCategoryGap="28%"
// //                         >
// //                           <defs>
// //                             <linearGradient
// //                               id="waterReportGradient"
// //                               x1="0"
// //                               y1="0"
// //                               x2="0"
// //                               y2="1"
// //                             >
// //                               <stop
// //                                 offset="0%"
// //                                 stopColor="#047857"
// //                               />

// //                               <stop
// //                                 offset="100%"
// //                                 stopColor="#34d399"
// //                               />
// //                             </linearGradient>
// //                           </defs>

// //                           <CartesianGrid
// //                             strokeDasharray="4 5"
// //                             vertical={
// //                               false
// //                             }
// //                             stroke="#e2e8f0"
// //                           />

// //                           <XAxis
// //                             dataKey="name"
// //                             axisLine={
// //                               false
// //                             }
// //                             tickLine={
// //                               false
// //                             }
// //                             interval={0}
// //                             angle={
// //                               rows.length >
// //                               6
// //                                 ? -25
// //                                 : 0
// //                             }
// //                             textAnchor={
// //                               rows.length >
// //                               6
// //                                 ? "end"
// //                                 : "middle"
// //                             }
// //                             height={
// //                               rows.length >
// //                               6
// //                                 ? 75
// //                                 : 42
// //                             }
// //                             tick={{
// //                               fontSize: 11,
// //                               fill: "#64748b",
// //                               fontWeight:
// //                                 600,
// //                             }}
// //                           />

// //                           <YAxis
// //                             allowDecimals={
// //                               false
// //                             }
// //                             axisLine={
// //                               false
// //                             }
// //                             tickLine={
// //                               false
// //                             }
// //                             width={42}
// //                             tick={{
// //                               fontSize: 11,
// //                               fill: "#94a3b8",
// //                             }}
// //                           />

// //                           <Tooltip
// //                             cursor={{
// //                               fill: "#ecfdf5",
// //                               opacity:
// //                                 0.7,
// //                             }}
// //                             content={(
// //                               props,
// //                             ) => (
// //                               <ChartTooltip
// //                                 {...props}
// //                                 totalLabel={
// //                                   c.total
// //                                 }
// //                                 number={
// //                                   number
// //                                 }
// //                               />
// //                             )}
// //                           />

// //                           <Bar
// //                             dataKey="total"
// //                             fill="url(#waterReportGradient)"
// //                             radius={[
// //                               10,
// //                               10,
// //                               3,
// //                               3,
// //                             ]}
// //                             maxBarSize={
// //                               76
// //                             }
// //                           />
// //                         </BarChart>
// //                       </ResponsiveContainer>
// //                     </div>

// //                     <div className="mt-2 border-t border-slate-100 pt-4">
// //                       <p className="text-[11px] leading-5 text-slate-400">
// //                         {c.note}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 )}
// //               </section>

// //               {/* ===========================================
// //                   REPORT TABLE
// //                   =========================================== */}

// //               {rows.length >
// //                 0 && (
// //                 <section className="mt-8 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.05)]">

// //                   {/* TABLE HEADER */}

// //                   <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
// //                     <div className="flex items-start gap-4">
// //                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 ring-1 ring-sky-100">
// //                         <div className="w-6 space-y-1">
// //                           <span className="block h-1 rounded-full bg-sky-700" />
// //                           <span className="block h-1 rounded-full bg-sky-500" />
// //                           <span className="block h-1 rounded-full bg-sky-300" />
// //                         </div>
// //                       </div>

// //                       <div>
// //                         <h3 className="text-lg font-black text-slate-950 sm:text-xl">
// //                           {
// //                             c.breakdown
// //                           }
// //                         </h3>

// //                         <p className="mt-1 text-xs text-slate-500 sm:text-sm">
// //                           {
// //                             c.breakdownDescription
// //                           }
// //                         </p>
// //                       </div>
// //                     </div>

// //                     <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
// //                       <span className="h-2 w-2 rounded-full bg-emerald-500" />

// //                       <span className="text-[11px] font-bold text-emerald-700">
// //                         {
// //                           rows.length
// //                         }{" "}
// //                         {c.records}
// //                       </span>
// //                     </div>
// //                   </div>

// //                   {/* TABLE */}

// //                   <div className="p-4 sm:p-6">
// //                     <div className="overflow-x-auto rounded-2xl border border-slate-200">
// //                       <table className="w-full min-w-[920px] border-collapse text-left">

// //                         <thead>
// //                           <tr className="bg-slate-50/90">
// //                             <th className="border-b border-slate-200 px-5 py-4 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400">
// //                               {
// //                                 c.group
// //                               }
// //                             </th>

// //                             {REPORT_COLUMNS.map(
// //                               (
// //                                 column,
// //                               ) => (
// //                                 <th
// //                                   key={
// //                                     column.key
// //                                   }
// //                                   className="border-b border-slate-200 px-4 py-4 text-center"
// //                                 >
// //                                   <div className="inline-flex items-center gap-2 whitespace-nowrap">
// //                                     <span
// //                                       className={`h-2.5 w-2.5 rounded-full ${column.dot}`}
// //                                     />

// //                                     <span className="text-[10px] font-black uppercase tracking-[0.08em] text-slate-400">
// //                                       {
// //                                         c[
// //                                           column
// //                                             .key
// //                                         ]
// //                                       }
// //                                     </span>
// //                                   </div>
// //                                 </th>
// //                               ),
// //                             )}
// //                           </tr>
// //                         </thead>

// //                         <tbody className="divide-y divide-slate-100">
// //                           {rows.map(
// //                             (
// //                               row,
// //                               index,
// //                             ) => (
// //                               <tr
// //                                 key={`${row.name}-${index}`}
// //                                 className="group bg-white transition duration-200 hover:bg-emerald-50/40"
// //                               >
// //                                 <td className="px-5 py-4">
// //                                   <div className="flex items-center gap-3">
// //                                     <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[11px] font-black text-slate-500 transition group-hover:bg-emerald-100 group-hover:text-emerald-700">
// //                                       {index +
// //                                         1}
// //                                     </span>

// //                                     <span className="whitespace-nowrap text-sm font-bold text-slate-800">
// //                                       {row.name ||
// //                                         "—"}
// //                                     </span>
// //                                   </div>
// //                                 </td>

// //                                 {REPORT_COLUMNS.map(
// //                                   (
// //                                     column,
// //                                   ) => {
// //                                     const value =
// //                                       safeNumber(
// //                                         row[
// //                                           column
// //                                             .key
// //                                         ],
// //                                       );

// //                                     return (
// //                                       <td
// //                                         key={
// //                                           column.key
// //                                         }
// //                                         className="px-4 py-4 text-center"
// //                                       >
// //                                         {column.key ===
// //                                         "total" ? (
// //                                           <span className="inline-flex min-w-[42px] items-center justify-center rounded-xl bg-emerald-50 px-3 py-1.5 text-sm font-black text-emerald-700 ring-1 ring-emerald-100">
// //                                             {number.format(
// //                                               value,
// //                                             )}
// //                                           </span>
// //                                         ) : value >
// //                                           0 ? (
// //                                           <span className="text-sm font-bold text-slate-700">
// //                                             {number.format(
// //                                               value,
// //                                             )}
// //                                           </span>
// //                                         ) : (
// //                                           <span className="text-sm text-slate-300">
// //                                             0
// //                                           </span>
// //                                         )}
// //                                       </td>
// //                                     );
// //                                   },
// //                                 )}
// //                               </tr>
// //                             ),
// //                           )}
// //                         </tbody>
// //                       </table>
// //                     </div>

// //                     {/* SOURCE TYPE LEGEND */}

// //                     <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
// //                       {REPORT_COLUMNS.slice(
// //                         1,
// //                       ).map(
// //                         (
// //                           column,
// //                         ) => (
// //                           <div
// //                             key={
// //                               column.key
// //                             }
// //                             className="flex items-center gap-2"
// //                           >
// //                             <span
// //                               className={`h-2.5 w-2.5 rounded-full ${column.dot}`}
// //                             />

// //                             <span className="text-[11px] font-semibold text-slate-500">
// //                               {
// //                                 c[
// //                                   column
// //                                     .key
// //                                 ]
// //                               }
// //                             </span>
// //                           </div>
// //                         ),
// //                       )}
// //                     </div>
// //                   </div>
// //                 </section>
// //               )}
// //             </>
// //           )}
// //       </div>
// //     </section>
// //   );
// // }


// import { useEffect, useMemo, useState } from "react";

// import { useTranslation } from "react-i18next";

// import {

//   BarChart,

//   Bar,

//   XAxis,

//   YAxis,

//   CartesianGrid,

//   Tooltip,

//   ResponsiveContainer,

// } from "recharts";

// import { API_BASE_URL } from "../lib/apiConfig";

// const REPORT_ENDPOINT = `${API_BASE_URL.replace(

//   /\/$/,

//   "",

// )}/api/public/water-infrastructure/reports`;

// /* =========================================================

//    CONTENT

//    ========================================================= */

// const copy = {

//   en: {

//     eyebrow: "PUBLIC WATER DATA",

//     title: "Water Source Reports",

//     description:

//       "Explore public statistics on registered water sources across Jubaland by location, source type and operational status.",

//     groupBy: "Group by",

//     region: "Region",

//     district: "District",

//     waterSourceType: "Water Source Type",

//     status: "Operational Status",

//     total: "Total Water Sources",

//     boreholes: "Boreholes",

//     shallowWells: "Shallow Wells",

//     barkads: "Barkads",

//     waterPans: "Water Pans",

//     waterKiosks: "Water Kiosks",

//     functional: "Functional",

//     nonFunctional: "Non-Functional",

//     underMaintenance: "Under Maintenance",

//     partiallyFunctional: "Partially Functional",

//     registered: "Registered sources",

//     sourceType: "Water source type",

//     operational: "Operational status",

//     distribution: "Water Source Distribution",

//     distributionDescription:

//       "Compare registered water sources across the selected reporting category.",

//     breakdown: "Report Breakdown",

//     breakdownDescription:

//       "Detailed distribution of registered public water sources.",

//     group: "Group",

//     loading:

//       "Loading public water source reports…",

//     error:

//       "Public water source reports are temporarily unavailable.",

//     empty:

//       "No public water source report data is available yet.",

//     retry: "Try Again",

//     note:

//       "Generated from active records in the public Water Source Registry.",

//     records: "report groups",

//   },

//   so: {

//     eyebrow: "XOGTA BIYAHA EE DADWEYNAHA",

//     title: "Warbixinta Ilaha Biyaha",

//     description:

//       "La soco tirakoobka ilaha biyaha ee ka diiwaangashan Jubaland iyadoo loo eegayo goobta, nooca isha biyaha iyo xaaladda shaqo.",

//     groupBy: "U kala saar",

//     region: "Gobol",

//     district: "Degmo",

//     waterSourceType: "Nooca Isha Biyaha",

//     status: "Xaaladda Shaqo",

//     total: "Wadarta Ilaha Biyaha",

//     boreholes: "Ceelasha Dhaadheer",

//     shallowWells: "Ceelasha Gaagaaban",

//     barkads: "Barkadaha",

//     waterPans: "Water Pans",

//     waterKiosks: "Water Kiosks",

//     functional: "Shaqeynaya",

//     nonFunctional: "Aan Shaqeynayn",

//     underMaintenance: "Dayactir ku Jira",

//     partiallyFunctional: "Qayb ahaan u Shaqeynaya",

//     registered: "Ilo diiwaangashan",

//     sourceType: "Nooca isha biyaha",

//     operational: "Xaaladda shaqo",

//     distribution: "Qaybinta Ilaha Biyaha",

//     distributionDescription:

//       "Isbarbar dhig ilaha biyaha ee diiwaangashan iyadoo loo eegayo qaybta la doortay.",

//     breakdown: "Faahfaahinta Warbixinta",

//     breakdownDescription:

//       "Faahfaahinta qaybinta ilaha biyaha ee dadweynaha.",

//     group: "Qayb",

//     loading:

//       "Warbixinta ilaha biyaha ayaa soo dhacaysa…",

//     error:

//       "Warbixinta ilaha biyaha si ku meel gaar ah lama heli karo.",

//     empty:

//       "Weli lama hayo xog warbixineed oo dadweyne.",

//     retry: "Mar Kale Isku Day",

//     note:

//       "Waxaa laga soo saaray diiwaannada firfircoon ee Diiwaanka Ilaha Biyaha.",

//     records: "qaybood oo warbixin ah",

//   },

// };

// const GROUPS = [

//   "region",

//   "district",

//   "waterSourceType",

//   "status",

// ];

// /* =========================================================

//    STAT CARD CONFIGURATION

//    No external icon package required.

//    ========================================================= */

// const STAT_CONFIG = [

//   {

//     key: "total",

//     symbol: "∑",

//     card:

//       "border-emerald-700 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 text-white shadow-emerald-900/10",

//     symbolBox:

//       "bg-white/15 text-white ring-1 ring-white/20",

//     label: "text-emerald-50",

//     value: "text-white",

//     note: "text-emerald-100",

//     dot: "bg-white",

//     primary: true,

//   },

//   {

//     key: "boreholes",

//     symbol: "BH",

//     card:

//       "border-sky-100 bg-white",

//     symbolBox:

//       "bg-sky-50 text-sky-700 ring-1 ring-sky-100",

//     label: "text-slate-500",

//     value: "text-slate-950",

//     note: "text-slate-400",

//     dot: "bg-sky-700",

//   },

//   {

//     key: "shallowWells",

//     symbol: "SW",

//     card:

//       "border-purple-100 bg-white",

//     symbolBox:

//       "bg-purple-50 text-purple-700 ring-1 ring-purple-100",

//     label: "text-slate-500",

//     value: "text-slate-950",

//     note: "text-slate-400",

//     dot: "bg-purple-700",

//   },

//   {

//     key: "barkads",

//     symbol: "BK",

//     card:

//       "border-green-100 bg-white",

//     symbolBox:

//       "bg-green-50 text-green-700 ring-1 ring-green-100",

//     label: "text-slate-500",

//     value: "text-slate-950",

//     note: "text-slate-400",

//     dot: "bg-green-700",

//   },

//   {

//     key: "waterPans",

//     symbol: "WP",

//     card:

//       "border-orange-100 bg-white",

//     symbolBox:

//       "bg-orange-50 text-orange-700 ring-1 ring-orange-100",

//     label: "text-slate-500",

//     value: "text-slate-950",

//     note: "text-slate-400",

//     dot: "bg-orange-700",

//   },

//   {

//     key: "waterKiosks",

//     symbol: "WK",

//     card:

//       "border-indigo-100 bg-white",

//     symbolBox:

//       "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100",

//     label: "text-slate-500",

//     value: "text-slate-950",

//     note: "text-slate-400",

//     dot: "bg-indigo-700",

//   },

//   {

//     key: "functional",

//     symbol: "✓",

//     card:

//       "border-emerald-100 bg-white",

//     symbolBox:

//       "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",

//     label: "text-slate-500",

//     value: "text-emerald-700",

//     note: "text-slate-400",

//     dot: "bg-emerald-600",

//   },

//   {

//     key: "nonFunctional",

//     symbol: "×",

//     card:

//       "border-rose-100 bg-white",

//     symbolBox:

//       "bg-rose-50 text-rose-700 ring-1 ring-rose-100",

//     label: "text-slate-500",

//     value: "text-rose-700",

//     note: "text-slate-400",

//     dot: "bg-rose-600",

//   },

//   {

//     key: "underMaintenance",

//     symbol: "M",

//     card:

//       "border-amber-100 bg-white",

//     symbolBox:

//       "bg-amber-50 text-amber-700 ring-1 ring-amber-100",

//     label: "text-slate-500",

//     value: "text-amber-700",

//     note: "text-slate-400",

//     dot: "bg-amber-500",

//   },



//   {
//     key: "partiallyFunctional",
//     symbol: "PF",
//     card:
//       "border-cyan-100 bg-white",
//     symbolBox:
//       "bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100",
//     label: "text-slate-500",
//     value: "text-cyan-700",
//     note: "text-slate-400",
//     dot: "bg-cyan-600",
//   },

// ];

// const REPORT_COLUMNS = [

//   {

//     key: "total",

//     dot: "bg-emerald-600",

//   },

//   {

//     key: "boreholes",

//     dot: "bg-sky-700",

//   },

//   {

//     key: "shallowWells",

//     dot: "bg-purple-700",

//   },

//   {

//     key: "barkads",

//     dot: "bg-green-700",

//   },

//   {

//     key: "waterPans",

//     dot: "bg-orange-700",

//   },

//   {

//     key: "waterKiosks",

//     dot: "bg-indigo-700",

//   },

// ];

// /* =========================================================

//    HELPERS

//    ========================================================= */

// function safeNumber(value) {

//   const number = Number(value);

//   if (

//     !Number.isFinite(number) ||

//     number < 0

//   ) {

//     return 0;

//   }

//   return number;

// }

// /* =========================================================

//    CUSTOM TOOLTIP

//    ========================================================= */

// function ChartTooltip({

//   active,

//   payload,

//   label,

//   totalLabel,

//   number,

// }) {

//   if (

//     !active ||

//     !payload ||

//     !payload.length

//   ) {

//     return null;

//   }

//   const value =

//     payload[0]?.value ?? 0;

//   return (

//     <div className="min-w-[170px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">

//       <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-400">

//         {label}

//       </p>

//       <div className="mt-3 flex items-center justify-between gap-6">

//         <span className="text-xs font-medium text-slate-500">

//           {totalLabel}

//         </span>

//         <strong className="text-xl font-black text-emerald-700">

//           {number.format(

//             safeNumber(value),

//           )}

//         </strong>

//       </div>

//     </div>

//   );

// }

// /* =========================================================

//    MAIN COMPONENT

//    ========================================================= */

// export default function PublicWaterReports() {

//   const { i18n } =

//     useTranslation();

//   const language = (

//     i18n.resolvedLanguage ||

//     i18n.language ||

//     "en"

//   ).startsWith("so")

//     ? "so"

//     : "en";

//   const c =

//     copy[language];

//   const number = useMemo(

//     () =>

//       new Intl.NumberFormat(

//         i18n.language ||

//           "en",

//       ),

//     [i18n.language],

//   );

//   const [groupBy, setGroupBy] =

//     useState("region");

//   const [

//     revision,

//     setRevision,

//   ] = useState(0);

//   const [state, setState] =

//     useState({

//       loading: true,

//       error: false,

//       data: null,

//     });

//   /* =======================================================

//      LOAD PUBLIC REPORT DATA

//      ======================================================= */

//   useEffect(() => {

//     const controller =

//       new AbortController();

//     let active = true;

//     const timeout =

//       setTimeout(

//         () =>

//           controller.abort(),

//         15000,

//       );

//     setState({

//       loading: true,

//       error: false,

//       data: null,

//     });

//     const endpoint =

//       `${REPORT_ENDPOINT}` +

//       `?groupBy=${encodeURIComponent(

//         groupBy,

//       )}`;

//     fetch(endpoint, {

//       credentials: "omit",

//       signal:

//         controller.signal,

//       headers: {

//         Accept:

//           "application/json",

//       },

//     })

//       .then(

//         async (response) => {

//           if (

//             !response.ok

//           ) {

//             throw new Error(

//               "Public report unavailable",

//             );

//           }

//           const result =

//             await response.json();

//           if (

//             result?.public !==

//               true ||

//             !result.summary ||

//             !Array.isArray(

//               result.groups,

//             )

//           ) {

//             throw new Error(

//               "Invalid public report response",

//             );

//           }

//           return result;

//         },

//       )

//       .then((data) => {

//         if (!active) {

//           return;

//         }

//         setState({

//           loading: false,

//           error: false,

//           data,

//         });

//       })

//       .catch(() => {

//         if (!active) {

//           return;

//         }

//         setState({

//           loading: false,

//           error: true,

//           data: null,

//         });

//       })

//       .finally(() => {

//         clearTimeout(

//           timeout,

//         );

//       });

//     return () => {

//       active = false;

//       clearTimeout(

//         timeout,

//       );

//       controller.abort();

//     };

//   }, [groupBy, revision]);

//   const summary =

//     state.data?.summary ||

//     {};

//   const rows =

//     Array.isArray(

//       state.data?.groups,

//     )

//       ? state.data.groups

//       : [];

//   const partiallyFunctional =
//     summary.partiallyFunctional != null
//       ? safeNumber(summary.partiallyFunctional)
//       : Math.max(
//           0,
//           safeNumber(summary.total) -
//             safeNumber(summary.functional) -
//             safeNumber(summary.nonFunctional) -
//             safeNumber(summary.underMaintenance),
//         );


//   return (

//     <section

//       id="water-source-reports"

//       className="relative overflow-hidden bg-slate-50 py-16 lg:py-24"

//     >

//       {/* Decorative background */}

//       <div

//         aria-hidden="true"

//         className="pointer-events-none absolute left-0 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-100/40 blur-3xl"

//       />

//       <div

//         aria-hidden="true"

//         className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-sky-100/40 blur-3xl"

//       />

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

//         {/* =================================================

//             HEADER

//             ================================================= */}

//         <header className="mx-auto max-w-3xl text-center">

//           <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm">

//             <span className="h-2 w-2 rounded-full bg-emerald-600" />

//             <span className="text-[11px] font-black uppercase tracking-[0.18em] text-emerald-700">

//               {c.eyebrow}

//             </span>

//           </div>

//           <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">

//             {c.title}

//           </h2>

//           <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">

//             {c.description}

//           </p>

//         </header>

//         {/* =================================================

//             LOADING

//             ================================================= */}

//         {state.loading && (

//           <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

//             {Array.from({

//               length: 10,

//             }).map(

//               (_, index) => (

//                 <div

//                   key={index}

//                   className="h-40 animate-pulse rounded-3xl border border-slate-200 bg-white shadow-sm"

//                 />

//               ),

//             )}

//           </div>

//         )}

//         {/* =================================================

//             ERROR

//             ================================================= */}

//         {!state.loading &&

//           state.error && (

//             <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm">

//               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-xl font-black text-rose-600">

//                 !

//               </div>

//               <p className="mt-4 text-sm leading-6 text-slate-600">

//                 {c.error}

//               </p>

//               <button

//                 type="button"

//                 onClick={() =>

//                   setRevision(

//                     (value) =>

//                       value + 1,

//                   )

//                 }

//                 className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"

//               >

//                 {c.retry}

//               </button>

//             </div>

//           )}

//         {/* =================================================

//             DATA CONTENT

//             ================================================= */}

//         {!state.loading &&

//           !state.error &&

//           state.data && (

//             <>

//               {/* ===========================================

//                   STAT CARDS

//                   =========================================== */}

//               <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

//                 {STAT_CONFIG.map(

//                   (

//                     stat,

//                     index,

//                   ) => {

//                     const isStatus = [
//                       "functional",
//                       "nonFunctional",
//                       "underMaintenance",
//                       "partiallyFunctional",
//                     ].includes(stat.key);

//                     return (

//                       <article

//                         key={

//                           stat.key

//                         }

//                         className={`group relative min-h-[160px] overflow-hidden rounded-3xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${stat.card}`}

//                       >

//                         {stat.primary && (

//                           <>

//                             <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10" />

//                             <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-white/5" />

//                           </>

//                         )}

//                         <div className="relative flex h-full flex-col">

//                           <div className="flex items-start justify-between">

//                             <div

//                               className={`flex h-11 min-w-11 items-center justify-center rounded-2xl px-2 text-xs font-black ${stat.symbolBox}`}

//                             >

//                               {

//                                 stat.symbol

//                               }

//                             </div>

//                             <span

//                               className={`mt-2 h-2.5 w-2.5 rounded-full ${stat.dot}`}

//                             />

//                           </div>

//                           <p

//                             className={`mt-5 text-[11px] font-black uppercase leading-4 tracking-[0.08em] ${stat.label}`}

//                           >

//                             {c[

//                               stat.key

//                             ]}

//                           </p>

//                           <strong

//                             className={`mt-1 block text-3xl font-black tracking-tight ${stat.value}`}

//                           >

//                             {number.format(
//                       stat.key === "partiallyFunctional"
//                         ? partiallyFunctional
//                         : safeNumber(
//                             summary[stat.key],
//                           ),
//                     )}

//                           </strong>

//                           <p

//                             className={`mt-auto pt-2 text-[11px] ${stat.note}`}

//                           >

//                             {stat.key ===

//                             "total"

//                               ? c.registered

//                               : isStatus

//                                 ? c.operational

//                                 : c.sourceType}

//                           </p>

//                         </div>

//                         {!stat.primary && (

//                           <div

//                             className={`absolute inset-x-0 bottom-0 h-1 ${stat.dot}`}

//                           />

//                         )}

//                       </article>

//                     );

//                   },

//                 )}

//               </div>

//               {/* ===========================================

//                   CHART CARD

//                   =========================================== */}

//               <section className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">

//                 {/* CHART TOP */}

//                 <div className="flex flex-col gap-6 border-b border-slate-100 px-5 py-6 sm:px-7 lg:flex-row lg:items-center lg:justify-between">

//                   <div className="flex items-start gap-4">

//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100">

//                       <div className="flex h-6 items-end gap-1">

//                         <span className="block h-2 w-1.5 rounded-t bg-emerald-400" />

//                         <span className="block h-4 w-1.5 rounded-t bg-emerald-500" />

//                         <span className="block h-6 w-1.5 rounded-t bg-emerald-700" />

//                       </div>

//                     </div>

//                     <div>

//                       <h3 className="text-lg font-black text-slate-950 sm:text-xl">

//                         {

//                           c.distribution

//                         }

//                       </h3>

//                       <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500 sm:text-sm">

//                         {

//                           c.distributionDescription

//                         }

//                       </p>

//                     </div>

//                   </div>

//                   <label className="w-full lg:w-64">

//                     <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">

//                       {c.groupBy}

//                     </span>

//                     <select

//                       value={

//                         groupBy

//                       }

//                       onChange={(

//                         event,

//                       ) =>

//                         setGroupBy(

//                           event

//                             .target

//                             .value,

//                         )

//                       }

//                       className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 outline-none transition hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"

//                     >

//                       {GROUPS.map(

//                         (

//                           group,

//                         ) => (

//                           <option

//                             key={

//                               group

//                             }

//                             value={

//                               group

//                             }

//                           >

//                             {

//                               c[

//                                 group

//                               ]

//                             }

//                           </option>

//                         ),

//                       )}

//                     </select>

//                   </label>

//                 </div>

//                 {!rows.length ? (

//                   <div className="flex min-h-80 items-center justify-center p-10 text-center text-sm text-slate-500">

//                     {c.empty}

//                   </div>

//                 ) : (

//                   <div className="p-4 sm:p-7">

//                     {/* META */}

//                     <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

//                       <div className="flex items-center gap-2">

//                         <span className="h-3 w-3 rounded-full bg-emerald-600 shadow-[0_0_0_4px_rgba(5,150,105,0.10)]" />

//                         <span className="text-sm font-bold text-slate-700">

//                           {c[

//                             groupBy

//                           ]}

//                         </span>

//                       </div>

//                       <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-500">

//                         {rows.length}{" "}

//                         {c.records}

//                       </span>

//                     </div>

//                     {/* CHART */}

//                     <div className="h-[350px] w-full sm:h-[410px]">

//                       <ResponsiveContainer

//                         width="100%"

//                         height="100%"

//                       >

//                         <BarChart

//                           data={rows}

//                           margin={{

//                             top: 15,

//                             right: 15,

//                             left: -5,

//                             bottom:

//                               rows.length >

//                               6

//                                 ? 38

//                                 : 8,

//                           }}

//                           barCategoryGap="28%"

//                         >

//                           <defs>

//                             <linearGradient

//                               id="waterReportGradient"

//                               x1="0"

//                               y1="0"

//                               x2="0"

//                               y2="1"

//                             >

//                               <stop

//                                 offset="0%"

//                                 stopColor="#047857"

//                               />

//                               <stop

//                                 offset="100%"

//                                 stopColor="#34d399"

//                               />

//                             </linearGradient>

//                           </defs>

//                           <CartesianGrid

//                             strokeDasharray="4 5"

//                             vertical={

//                               false

//                             }

//                             stroke="#e2e8f0"

//                           />

//                           <XAxis

//                             dataKey="name"

//                             axisLine={

//                               false

//                             }

//                             tickLine={

//                               false

//                             }

//                             interval={0}

//                             angle={

//                               rows.length >

//                               6

//                                 ? -25

//                                 : 0

//                             }

//                             textAnchor={

//                               rows.length >

//                               6

//                                 ? "end"

//                                 : "middle"

//                             }

//                             height={

//                               rows.length >

//                               6

//                                 ? 75

//                                 : 42

//                             }

//                             tick={{

//                               fontSize: 11,

//                               fill: "#64748b",

//                               fontWeight:

//                                 600,

//                             }}

//                           />

//                           <YAxis

//                             allowDecimals={

//                               false

//                             }

//                             axisLine={

//                               false

//                             }

//                             tickLine={

//                               false

//                             }

//                             width={42}

//                             tick={{

//                               fontSize: 11,

//                               fill: "#94a3b8",

//                             }}

//                           />

//                           <Tooltip

//                             cursor={{

//                               fill: "#ecfdf5",

//                               opacity:

//                                 0.7,

//                             }}

//                             content={(

//                               props,

//                             ) => (

//                               <ChartTooltip

//                                 {...props}

//                                 totalLabel={

//                                   c.total

//                                 }

//                                 number={

//                                   number

//                                 }

//                               />

//                             )}

//                           />

//                           <Bar

//                             dataKey="total"

//                             fill="url(#waterReportGradient)"

//                             radius={[

//                               10,

//                               10,

//                               3,

//                               3,

//                             ]}

//                             maxBarSize={

//                               76

//                             }

//                           />

//                         </BarChart>

//                       </ResponsiveContainer>

//                     </div>

//                     <div className="mt-2 border-t border-slate-100 pt-4">

//                       <p className="text-[11px] leading-5 text-slate-400">

//                         {c.note}

//                       </p>

//                     </div>

//                   </div>

//                 )}

//               </section>

//               {/* ===========================================

//                   REPORT TABLE

//                   =========================================== */}

//               {rows.length >

//                 0 && (

//                 <section className="mt-8 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.05)]">

//                   {/* TABLE HEADER */}

//                   <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">

//                     <div className="flex items-start gap-4">

//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 ring-1 ring-sky-100">

//                         <div className="w-6 space-y-1">

//                           <span className="block h-1 rounded-full bg-sky-700" />

//                           <span className="block h-1 rounded-full bg-sky-500" />

//                           <span className="block h-1 rounded-full bg-sky-300" />

//                         </div>

//                       </div>

//                       <div>

//                         <h3 className="text-lg font-black text-slate-950 sm:text-xl">

//                           {

//                             c.breakdown

//                           }

//                         </h3>

//                         <p className="mt-1 text-xs text-slate-500 sm:text-sm">

//                           {

//                             c.breakdownDescription

//                           }

//                         </p>

//                       </div>

//                     </div>

//                     <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">

//                       <span className="h-2 w-2 rounded-full bg-emerald-500" />

//                       <span className="text-[11px] font-bold text-emerald-700">

//                         {

//                           rows.length

//                         }{" "}

//                         {c.records}

//                       </span>

//                     </div>

//                   </div>

//                   {/* TABLE */}

//                   <div className="p-4 sm:p-6">

//                     <div className="overflow-x-auto rounded-2xl border border-slate-200">

//                       <table className="w-full min-w-[920px] border-collapse text-left">

//                         <thead>

//                           <tr className="bg-slate-50/90">

//                             <th className="border-b border-slate-200 px-5 py-4 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400">

//                               {

//                                 c.group

//                               }

//                             </th>

//                             {REPORT_COLUMNS.map(

//                               (

//                                 column,

//                               ) => (

//                                 <th

//                                   key={

//                                     column.key

//                                   }

//                                   className="border-b border-slate-200 px-4 py-4 text-center"

//                                 >

//                                   <div className="inline-flex items-center gap-2 whitespace-nowrap">

//                                     <span

//                                       className={`h-2.5 w-2.5 rounded-full ${column.dot}`}

//                                     />

//                                     <span className="text-[10px] font-black uppercase tracking-[0.08em] text-slate-400">

//                                       {

//                                         c[

//                                           column

//                                             .key

//                                         ]

//                                       }

//                                     </span>

//                                   </div>

//                                 </th>

//                               ),

//                             )}

//                           </tr>

//                         </thead>

//                         <tbody className="divide-y divide-slate-100">

//                           {rows.map(

//                             (

//                               row,

//                               index,

//                             ) => (

//                               <tr

//                                 key={`${row.name}-${index}`}

//                                 className="group bg-white transition duration-200 hover:bg-emerald-50/40"

//                               >

//                                 <td className="px-5 py-4">

//                                   <div className="flex items-center gap-3">

//                                     <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[11px] font-black text-slate-500 transition group-hover:bg-emerald-100 group-hover:text-emerald-700">

//                                       {index +

//                                         1}

//                                     </span>

//                                     <span className="whitespace-nowrap text-sm font-bold text-slate-800">

//                                       {row.name ||

//                                         "—"}

//                                     </span>

//                                   </div>

//                                 </td>

//                                 {REPORT_COLUMNS.map(

//                                   (

//                                     column,

//                                   ) => {

//                                     const value =

//                                       safeNumber(

//                                         row[

//                                           column

//                                             .key

//                                         ],

//                                       );

//                                     return (

//                                       <td

//                                         key={

//                                           column.key

//                                         }

//                                         className="px-4 py-4 text-center"

//                                       >

//                                         {column.key ===

//                                         "total" ? (

//                                           <span className="inline-flex min-w-[42px] items-center justify-center rounded-xl bg-emerald-50 px-3 py-1.5 text-sm font-black text-emerald-700 ring-1 ring-emerald-100">

//                                             {number.format(

//                                               value,

//                                             )}

//                                           </span>

//                                         ) : value >

//                                           0 ? (

//                                           <span className="text-sm font-bold text-slate-700">

//                                             {number.format(

//                                               value,

//                                             )}

//                                           </span>

//                                         ) : (

//                                           <span className="text-sm text-slate-300">

//                                             0

//                                           </span>

//                                         )}

//                                       </td>

//                                     );

//                                   },

//                                 )}

//                               </tr>

//                             ),

//                           )}

//                         </tbody>

//                       </table>

//                     </div>

//                     {/* SOURCE TYPE LEGEND */}

//                     <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">

//                       {REPORT_COLUMNS.slice(

//                         1,

//                       ).map(

//                         (

//                           column,

//                         ) => (

//                           <div

//                             key={

//                               column.key

//                             }

//                             className="flex items-center gap-2"

//                           >

//                             <span

//                               className={`h-2.5 w-2.5 rounded-full ${column.dot}`}

//                             />

//                             <span className="text-[11px] font-semibold text-slate-500">

//                               {

//                                 c[

//                                   column

//                                     .key

//                                 ]

//                               }

//                             </span>

//                           </div>

//                         ),

//                       )}

//                     </div>

//                   </div>

//                 </section>

//               )}

//             </>

//           )}

//       </div>

//     </section>

//   );

// }


import { useEffect, useMemo, useState } from "react";

import { useTranslation } from "react-i18next";

import {

  BarChart,

  Bar,

  XAxis,

  YAxis,

  CartesianGrid,

  Tooltip,

  LabelList,

  ResponsiveContainer,

} from "recharts";

import { API_BASE_URL } from "../lib/apiConfig";

const REPORT_ENDPOINT = `${API_BASE_URL.replace(

  /\/$/,

  "",

)}/api/public/water-infrastructure/reports`;

/* =========================================================

   CONTENT

   ========================================================= */

const copy = {

  en: {

    eyebrow: "PUBLIC WATER DATA",

    title: "Water Source Reports",

    description:

      "Explore public statistics on registered water sources across Jubaland by location, source type and operational status.",

    groupBy: "Group by",

    region: "Region",

    district: "District",

    waterSourceType: "Water Source Type",

    status: "Operational Status",

    total: "Total Water Sources",

    boreholes: "Boreholes",

    shallowWells: "Shallow Wells",

    barkads: "Barkads",

    waterPans: "Water Pans",

    waterKiosks: "Water Kiosks",

    functional: "Functional",

    nonFunctional: "Non-Functional",

    underMaintenance: "Under Maintenance",

    partiallyFunctional: "Partially Functional",

    registered: "Registered sources",

    sourceType: "Water source type",

    operational: "Operational status",

    distribution: "Water Source Distribution",

    distributionDescription:

      "Compare registered water sources across the selected reporting category.",

    breakdown: "Report Breakdown",

    breakdownDescription:

      "Detailed distribution of registered public water sources.",

    group: "Group",

    loading:

      "Loading public water source reports…",

    error:

      "Public water source reports are temporarily unavailable.",

    empty:

      "No public water source report data is available yet.",

    retry: "Try Again",

    note:

      "Generated from active records in the public Water Source Registry.",

    records: "report groups",

  },

  so: {

    eyebrow: "XOGTA BIYAHA EE DADWEYNAHA",

    title: "Warbixinta Ilaha Biyaha",

    description:

      "La soco tirakoobka ilaha biyaha ee ka diiwaangashan Jubaland iyadoo loo eegayo goobta, nooca isha biyaha iyo xaaladda shaqo.",

    groupBy: "U kala saar",

    region: "Gobol",

    district: "Degmo",

    waterSourceType: "Nooca Isha Biyaha",

    status: "Xaaladda Shaqo",

    total: "Wadarta Ilaha Biyaha",

    boreholes: "Ceelasha Dhaadheer",

    shallowWells: "Ceelasha Gaagaaban",

    barkads: "Barkadaha",

    waterPans: "Water Pans",

    waterKiosks: "Water Kiosks",

    functional: "Shaqeynaya",

    nonFunctional: "Aan Shaqeynayn",

    underMaintenance: "Dayactir ku Jira",

    partiallyFunctional: "Qayb ahaan u Shaqeynaya",

    registered: "Ilo diiwaangashan",

    sourceType: "Nooca isha biyaha",

    operational: "Xaaladda shaqo",

    distribution: "Qaybinta Ilaha Biyaha",

    distributionDescription:

      "Isbarbar dhig ilaha biyaha ee diiwaangashan iyadoo loo eegayo qaybta la doortay.",

    breakdown: "Faahfaahinta Warbixinta",

    breakdownDescription:

      "Faahfaahinta qaybinta ilaha biyaha ee dadweynaha.",

    group: "Qayb",

    loading:

      "Warbixinta ilaha biyaha ayaa soo dhacaysa…",

    error:

      "Warbixinta ilaha biyaha si ku meel gaar ah lama heli karo.",

    empty:

      "Weli lama hayo xog warbixineed oo dadweyne.",

    retry: "Mar Kale Isku Day",

    note:

      "Waxaa laga soo saaray diiwaannada firfircoon ee Diiwaanka Ilaha Biyaha.",

    records: "qaybood oo warbixin ah",

  },

};

const GROUPS = [

  "region",

  "district",

  "waterSourceType",

  "status",

];

/* =========================================================

   STAT CARD CONFIGURATION

   No external icon package required.

   ========================================================= */

const STAT_CONFIG = [

  {

    key: "total",

    symbol: "∑",

    card:

      "border-emerald-700 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 text-white shadow-emerald-900/10",

    symbolBox:

      "bg-white/15 text-white ring-1 ring-white/20",

    label: "text-emerald-50",

    value: "text-white",

    note: "text-emerald-100",

    dot: "bg-white",

    primary: true,

  },

  {

    key: "boreholes",

    symbol: "BH",

    card:

      "border-sky-100 bg-white",

    symbolBox:

      "bg-sky-50 text-sky-700 ring-1 ring-sky-100",

    label: "text-slate-500",

    value: "text-slate-950",

    note: "text-slate-400",

    dot: "bg-sky-700",

  },

  {

    key: "shallowWells",

    symbol: "SW",

    card:

      "border-purple-100 bg-white",

    symbolBox:

      "bg-purple-50 text-purple-700 ring-1 ring-purple-100",

    label: "text-slate-500",

    value: "text-slate-950",

    note: "text-slate-400",

    dot: "bg-purple-700",

  },

  {

    key: "barkads",

    symbol: "BK",

    card:

      "border-green-100 bg-white",

    symbolBox:

      "bg-green-50 text-green-700 ring-1 ring-green-100",

    label: "text-slate-500",

    value: "text-slate-950",

    note: "text-slate-400",

    dot: "bg-green-700",

  },

  {

    key: "waterPans",

    symbol: "WP",

    card:

      "border-orange-100 bg-white",

    symbolBox:

      "bg-orange-50 text-orange-700 ring-1 ring-orange-100",

    label: "text-slate-500",

    value: "text-slate-950",

    note: "text-slate-400",

    dot: "bg-orange-700",

  },

  {

    key: "waterKiosks",

    symbol: "WK",

    card:

      "border-indigo-100 bg-white",

    symbolBox:

      "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100",

    label: "text-slate-500",

    value: "text-slate-950",

    note: "text-slate-400",

    dot: "bg-indigo-700",

  },

  {

    key: "functional",

    symbol: "✓",

    card:

      "border-emerald-100 bg-white",

    symbolBox:

      "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",

    label: "text-slate-500",

    value: "text-emerald-700",

    note: "text-slate-400",

    dot: "bg-emerald-600",

  },

  {

    key: "nonFunctional",

    symbol: "×",

    card:

      "border-rose-100 bg-white",

    symbolBox:

      "bg-rose-50 text-rose-700 ring-1 ring-rose-100",

    label: "text-slate-500",

    value: "text-rose-700",

    note: "text-slate-400",

    dot: "bg-rose-600",

  },

  {

    key: "underMaintenance",

    symbol: "M",

    card:

      "border-amber-100 bg-white",

    symbolBox:

      "bg-amber-50 text-amber-700 ring-1 ring-amber-100",

    label: "text-slate-500",

    value: "text-amber-700",

    note: "text-slate-400",

    dot: "bg-amber-500",

  },



  {
    key: "partiallyFunctional",
    symbol: "PF",
    card:
      "border-cyan-100 bg-white",
    symbolBox:
      "bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100",
    label: "text-slate-500",
    value: "text-cyan-700",
    note: "text-slate-400",
    dot: "bg-cyan-600",
  },

];

const REPORT_COLUMNS = [

  {

    key: "total",

    dot: "bg-emerald-600",

  },

  {

    key: "boreholes",

    dot: "bg-sky-700",

  },

  {

    key: "shallowWells",

    dot: "bg-purple-700",

  },

  {

    key: "barkads",

    dot: "bg-green-700",

  },

  {

    key: "waterPans",

    dot: "bg-orange-700",

  },

  {

    key: "waterKiosks",

    dot: "bg-indigo-700",

  },

];

/* =========================================================

   HELPERS

   ========================================================= */

function safeNumber(value) {

  const number = Number(value);

  if (

    !Number.isFinite(number) ||

    number < 0

  ) {

    return 0;

  }

  return number;

}

/* =========================================================

   CUSTOM TOOLTIP

   ========================================================= */

function ChartTooltip({

  active,

  payload,

  label,

  totalLabel,

  number,

}) {

  if (

    !active ||

    !payload ||

    !payload.length

  ) {

    return null;

  }

  const value =

    payload[0]?.value ?? 0;

  return (

    <div className="min-w-[170px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">

      <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-400">

        {label}

      </p>

      <div className="mt-3 flex items-center justify-between gap-6">

        <span className="text-xs font-medium text-slate-500">

          {totalLabel}

        </span>

        <strong className="text-xl font-black text-emerald-700">

          {number.format(

            safeNumber(value),

          )}

        </strong>

      </div>

    </div>

  );

}

/* =========================================================

   MAIN COMPONENT

   ========================================================= */

export default function PublicWaterReports() {

  const { i18n } =

    useTranslation();

  const language = (

    i18n.resolvedLanguage ||

    i18n.language ||

    "en"

  ).startsWith("so")

    ? "so"

    : "en";

  const c =

    copy[language];

  const number = useMemo(

    () =>

      new Intl.NumberFormat(

        i18n.language ||

          "en",

      ),

    [i18n.language],

  );

  const [groupBy, setGroupBy] =

    useState("region");

  const [

    revision,

    setRevision,

  ] = useState(0);

  const [state, setState] =

    useState({

      loading: true,

      error: false,

      data: null,

    });

  /* =======================================================

     LOAD PUBLIC REPORT DATA

     ======================================================= */

  useEffect(() => {

    const controller =

      new AbortController();

    let active = true;

    const timeout =

      setTimeout(

        () =>

          controller.abort(),

        15000,

      );

    setState({

      loading: true,

      error: false,

      data: null,

    });

    const endpoint =

      `${REPORT_ENDPOINT}` +

      `?groupBy=${encodeURIComponent(

        groupBy,

      )}`;

    fetch(endpoint, {

      credentials: "omit",

      signal:

        controller.signal,

      headers: {

        Accept:

          "application/json",

      },

    })

      .then(

        async (response) => {

          if (

            !response.ok

          ) {

            throw new Error(

              "Public report unavailable",

            );

          }

          const result =

            await response.json();

          if (

            result?.public !==

              true ||

            !result.summary ||

            !Array.isArray(

              result.groups,

            )

          ) {

            throw new Error(

              "Invalid public report response",

            );

          }

          return result;

        },

      )

      .then((data) => {

        if (!active) {

          return;

        }

        setState({

          loading: false,

          error: false,

          data,

        });

      })

      .catch(() => {

        if (!active) {

          return;

        }

        setState({

          loading: false,

          error: true,

          data: null,

        });

      })

      .finally(() => {

        clearTimeout(

          timeout,

        );

      });

    return () => {

      active = false;

      clearTimeout(

        timeout,

      );

      controller.abort();

    };

  }, [groupBy, revision]);

  const summary =

    state.data?.summary ||

    {};

  const rows =

    Array.isArray(

      state.data?.groups,

    )

      ? state.data.groups

      : [];

  const partiallyFunctional =
    summary.partiallyFunctional != null
      ? safeNumber(summary.partiallyFunctional)
      : Math.max(
          0,
          safeNumber(summary.total) -
            safeNumber(summary.functional) -
            safeNumber(summary.nonFunctional) -
            safeNumber(summary.underMaintenance),
        );


  return (

    <section

      id="water-source-reports"

      className="relative overflow-hidden bg-slate-50 py-16 lg:py-24"

    >

      {/* Decorative background */}

      <div

        aria-hidden="true"

        className="pointer-events-none absolute left-0 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-100/40 blur-3xl"

      />

      <div

        aria-hidden="true"

        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-sky-100/40 blur-3xl"

      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* =================================================

            HEADER

            ================================================= */}

        <header className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm">

            <span className="h-2 w-2 rounded-full bg-emerald-600" />

            <span className="text-[11px] font-black uppercase tracking-[0.18em] text-emerald-700">

              {c.eyebrow}

            </span>

          </div>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">

            {c.title}

          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">

            {c.description}

          </p>

        </header>

        {/* =================================================

            LOADING

            ================================================= */}

        {state.loading && (

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

            {Array.from({

              length: 10,

            }).map(

              (_, index) => (

                <div

                  key={index}

                  className="h-40 animate-pulse rounded-3xl border border-slate-200 bg-white shadow-sm"

                />

              ),

            )}

          </div>

        )}

        {/* =================================================

            ERROR

            ================================================= */}

        {!state.loading &&

          state.error && (

            <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-xl font-black text-rose-600">

                !

              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">

                {c.error}

              </p>

              <button

                type="button"

                onClick={() =>

                  setRevision(

                    (value) =>

                      value + 1,

                  )

                }

                className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"

              >

                {c.retry}

              </button>

            </div>

          )}

        {/* =================================================

            DATA CONTENT

            ================================================= */}

        {!state.loading &&

          !state.error &&

          state.data && (

            <>

              {/* ===========================================

                  STAT CARDS

                  =========================================== */}

              <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

                {STAT_CONFIG.map(

                  (

                    stat,


                  ) => {

                    const isStatus = [
                      "functional",
                      "nonFunctional",
                      "underMaintenance",
                      "partiallyFunctional",
                    ].includes(stat.key);

                    return (

                      <article

                        key={

                          stat.key

                        }

                        className={`group relative min-h-[160px] overflow-hidden rounded-3xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${stat.card}`}

                      >

                        {stat.primary && (

                          <>

                            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10" />

                            <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-white/5" />

                          </>

                        )}

                        <div className="relative flex h-full flex-col">

                          <div className="flex items-start justify-between">

                            <div

                              className={`flex h-11 min-w-11 items-center justify-center rounded-2xl px-2 text-xs font-black ${stat.symbolBox}`}

                            >

                              {

                                stat.symbol

                              }

                            </div>

                            <span

                              className={`mt-2 h-2.5 w-2.5 rounded-full ${stat.dot}`}

                            />

                          </div>

                          <p

                            className={`mt-5 text-[11px] font-black uppercase leading-4 tracking-[0.08em] ${stat.label}`}

                          >

                            {c[

                              stat.key

                            ]}

                          </p>

                          <strong

                            className={`mt-1 block text-3xl font-black tracking-tight ${stat.value}`}

                          >

                            {number.format(
                      stat.key === "partiallyFunctional"
                        ? partiallyFunctional
                        : safeNumber(
                            summary[stat.key],
                          ),
                    )}

                          </strong>

                          <p

                            className={`mt-auto pt-2 text-[11px] ${stat.note}`}

                          >

                            {stat.key ===

                            "total"

                              ? c.registered

                              : isStatus

                                ? c.operational

                                : c.sourceType}

                          </p>

                        </div>

                        {!stat.primary && (

                          <div

                            className={`absolute inset-x-0 bottom-0 h-1 ${stat.dot}`}

                          />

                        )}

                      </article>

                    );

                  },

                )}

              </div>

              {/* ===========================================

                  CHART CARD

                  =========================================== */}

              <section className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">

                {/* CHART TOP */}

                <div className="flex flex-col gap-6 border-b border-slate-100 px-5 py-6 sm:px-7 lg:flex-row lg:items-center lg:justify-between">

                  <div className="flex items-start gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100">

                      <div className="flex h-6 items-end gap-1">

                        <span className="block h-2 w-1.5 rounded-t bg-emerald-400" />

                        <span className="block h-4 w-1.5 rounded-t bg-emerald-500" />

                        <span className="block h-6 w-1.5 rounded-t bg-emerald-700" />

                      </div>

                    </div>

                    <div>

                      <h3 className="text-lg font-black text-slate-950 sm:text-xl">

                        {

                          c.distribution

                        }

                      </h3>

                      <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500 sm:text-sm">

                        {

                          c.distributionDescription

                        }

                      </p>

                    </div>

                  </div>

                  <label className="w-full lg:w-64">

                    <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">

                      {c.groupBy}

                    </span>

                    <select

                      value={

                        groupBy

                      }

                      onChange={(

                        event,

                      ) =>

                        setGroupBy(

                          event

                            .target

                            .value,

                        )

                      }

                      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 outline-none transition hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"

                    >

                      {GROUPS.map(

                        (

                          group,

                        ) => (

                          <option

                            key={

                              group

                            }

                            value={

                              group

                            }

                          >

                            {

                              c[

                                group

                              ]

                            }

                          </option>

                        ),

                      )}

                    </select>

                  </label>

                </div>

                {!rows.length ? (

                  <div className="flex min-h-80 items-center justify-center p-10 text-center text-sm text-slate-500">

                    {c.empty}

                  </div>

                ) : (

                  <div className="p-4 sm:p-7">

                    {/* META */}

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                      <div className="flex items-center gap-2">

                        <span className="h-3 w-3 rounded-full bg-emerald-600 shadow-[0_0_0_4px_rgba(5,150,105,0.10)]" />

                        <span className="text-sm font-bold text-slate-700">

                          {c[

                            groupBy

                          ]}

                        </span>

                      </div>

                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-500">

                        {rows.length}{" "}

                        {c.records}

                      </span>

                    </div>

                    {/* CHART */}

                    <div className="h-[350px] w-full sm:h-[410px]">

                      <ResponsiveContainer

                        width="100%"

                        height="100%"

                      >

                        <BarChart

                          data={rows}

                          margin={{

                            top: 32,

                            right: 15,

                            left: -5,

                            bottom:

                              rows.length >

                              6

                                ? 38

                                : 8,

                          }}

                          barCategoryGap="28%"

                        >

                          <defs>

                            <linearGradient

                              id="waterReportGradient"

                              x1="0"

                              y1="0"

                              x2="0"

                              y2="1"

                            >

                              <stop

                                offset="0%"

                                stopColor="#047857"

                              />

                              <stop

                                offset="100%"

                                stopColor="#34d399"

                              />

                            </linearGradient>

                          </defs>

                          <CartesianGrid

                            strokeDasharray="4 5"

                            vertical={

                              false

                            }

                            stroke="#e2e8f0"

                          />

                          <XAxis

                            dataKey="name"

                            axisLine={

                              false

                            }

                            tickLine={

                              false

                            }

                            interval={0}

                            angle={

                              rows.length >

                              6

                                ? -25

                                : 0

                            }

                            textAnchor={

                              rows.length >

                              6

                                ? "end"

                                : "middle"

                            }

                            height={

                              rows.length >

                              6

                                ? 75

                                : 42

                            }

                            tick={{

                              fontSize: 11,

                              fill: "#64748b",

                              fontWeight:

                                600,

                            }}

                          />

                          <YAxis

                            allowDecimals={

                              false

                            }

                            axisLine={

                              false

                            }

                            tickLine={

                              false

                            }

                            width={42}

                            tick={{

                              fontSize: 11,

                              fill: "#94a3b8",

                            }}

                          />

                          <Tooltip

                            cursor={{

                              fill: "#ecfdf5",

                              opacity:

                                0.7,

                            }}

                            content={(

                              props,

                            ) => (

                              <ChartTooltip

                                {...props}

                                totalLabel={

                                  c.total

                                }

                                number={

                                  number

                                }

                              />

                            )}

                          />

                          <Bar


                            dataKey="total"


                            fill="url(#waterReportGradient)"


                            radius={[


                              10,


                              10,


                              3,


                              3,


                            ]}


                            maxBarSize={


                              76


                            }


                          >


                            <LabelList


                              dataKey="total"


                              position="top"


                              formatter={(value) =>


                                number.format(


                                  safeNumber(value),


                                )


                              }


                              style={{


                                fill: "#334155",


                                fontSize: 12,


                                fontWeight: 800,


                              }}


                            />


                          </Bar>

                        </BarChart>

                      </ResponsiveContainer>

                    </div>

                    <div className="mt-2 border-t border-slate-100 pt-4">

                      <p className="text-[11px] leading-5 text-slate-400">

                        {c.note}

                      </p>

                    </div>

                  </div>

                )}

              </section>

              {/* ===========================================

                  REPORT TABLE

                  =========================================== */}

              {rows.length >

                0 && (

                <section className="mt-8 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.05)]">

                  {/* TABLE HEADER */}

                  <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">

                    <div className="flex items-start gap-4">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 ring-1 ring-sky-100">

                        <div className="w-6 space-y-1">

                          <span className="block h-1 rounded-full bg-sky-700" />

                          <span className="block h-1 rounded-full bg-sky-500" />

                          <span className="block h-1 rounded-full bg-sky-300" />

                        </div>

                      </div>

                      <div>

                        <h3 className="text-lg font-black text-slate-950 sm:text-xl">

                          {

                            c.breakdown

                          }

                        </h3>

                        <p className="mt-1 text-xs text-slate-500 sm:text-sm">

                          {

                            c.breakdownDescription

                          }

                        </p>

                      </div>

                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">

                      <span className="h-2 w-2 rounded-full bg-emerald-500" />

                      <span className="text-[11px] font-bold text-emerald-700">

                        {

                          rows.length

                        }{" "}

                        {c.records}

                      </span>

                    </div>

                  </div>

                  {/* TABLE */}

                  <div className="p-4 sm:p-6">

                    <div className="overflow-x-auto rounded-2xl border border-slate-200">

                      <table className="w-full min-w-[920px] border-collapse text-left">

                        <thead>

                          <tr className="bg-slate-50/90">

                            <th className="border-b border-slate-200 px-5 py-4 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400">

                              {

                                c.group

                              }

                            </th>

                            {REPORT_COLUMNS.map(

                              (

                                column,

                              ) => (

                                <th

                                  key={

                                    column.key

                                  }

                                  className="border-b border-slate-200 px-4 py-4 text-center"

                                >

                                  <div className="inline-flex items-center gap-2 whitespace-nowrap">

                                    <span

                                      className={`h-2.5 w-2.5 rounded-full ${column.dot}`}

                                    />

                                    <span className="text-[10px] font-black uppercase tracking-[0.08em] text-slate-400">

                                      {

                                        c[

                                          column

                                            .key

                                        ]

                                      }

                                    </span>

                                  </div>

                                </th>

                              ),

                            )}

                          </tr>

                        </thead>

                        <tbody className="divide-y divide-slate-100">

                          {rows.map(

                            (

                              row,

                              index,

                            ) => (

                              <tr

                                key={`${row.name}-${index}`}

                                className="group bg-white transition duration-200 hover:bg-emerald-50/40"

                              >

                                <td className="px-5 py-4">

                                  <div className="flex items-center gap-3">

                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[11px] font-black text-slate-500 transition group-hover:bg-emerald-100 group-hover:text-emerald-700">

                                      {index +

                                        1}

                                    </span>

                                    <span className="whitespace-nowrap text-sm font-bold text-slate-800">

                                      {row.name ||

                                        "—"}

                                    </span>

                                  </div>

                                </td>

                                {REPORT_COLUMNS.map(

                                  (

                                    column,

                                  ) => {

                                    const value =

                                      safeNumber(

                                        row[

                                          column

                                            .key

                                        ],

                                      );

                                    return (

                                      <td

                                        key={

                                          column.key

                                        }

                                        className="px-4 py-4 text-center"

                                      >

                                        {column.key ===

                                        "total" ? (

                                          <span className="inline-flex min-w-[42px] items-center justify-center rounded-xl bg-emerald-50 px-3 py-1.5 text-sm font-black text-emerald-700 ring-1 ring-emerald-100">

                                            {number.format(

                                              value,

                                            )}

                                          </span>

                                        ) : value >

                                          0 ? (

                                          <span className="text-sm font-bold text-slate-700">

                                            {number.format(

                                              value,

                                            )}

                                          </span>

                                        ) : (

                                          <span className="text-sm text-slate-300">

                                            0

                                          </span>

                                        )}

                                      </td>

                                    );

                                  },

                                )}

                              </tr>

                            ),

                          )}

                        </tbody>

                      </table>

                    </div>

                    {/* SOURCE TYPE LEGEND */}

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">

                      {REPORT_COLUMNS.slice(

                        1,

                      ).map(

                        (

                          column,

                        ) => (

                          <div

                            key={

                              column.key

                            }

                            className="flex items-center gap-2"

                          >

                            <span

                              className={`h-2.5 w-2.5 rounded-full ${column.dot}`}

                            />

                            <span className="text-[11px] font-semibold text-slate-500">

                              {

                                c[

                                  column

                                    .key

                                ]

                              }

                            </span>

                          </div>

                        ),

                      )}

                    </div>

                  </div>

                </section>

              )}

            </>

          )}

      </div>

    </section>

  );

}

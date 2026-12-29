// import {
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
// } from "recharts";

// import {
//   API_BASE_URL,
// } from "../lib/apiConfig";

// /* ==========================================================================
//    API
// ========================================================================== */

// const ENDPOINT =
//   `${API_BASE_URL.replace(
//     /\/$/,
//     "",
//   )}/api/public/water-infrastructure/el-nino-report`;

// /* ==========================================================================
//    COLORS
// ========================================================================== */

// const RISK_COLORS = {
//   LOW: "#16a34a",
//   MODERATE: "#eab308",
//   HIGH: "#f97316",
//   CRITICAL: "#dc2626",
//   UNKNOWN: "#94a3b8",
// };

// const STATUS_COLORS = {
//   FUNCTIONAL: "#16a34a",
//   PARTIALLY_FUNCTIONAL:
//     "#eab308",
//   NON_FUNCTIONAL:
//     "#dc2626",
//   UNDER_MAINTENANCE:
//     "#f97316",
//   ABANDONED:
//     "#64748b",
//   UNKNOWN:
//     "#94a3b8",
// };

// const CHART_COLORS = [
//   "#087EBA",
//   "#2FA8E1",
//   "#16a34a",
//   "#eab308",
//   "#f97316",
//   "#dc2626",
//   "#7c3aed",
//   "#0891b2",
//   "#64748b",
// ];

// /* ==========================================================================
//    HELPERS
// ========================================================================== */

// function enumLabel(
//   value,
// ) {
//   if (!value) {
//     return "Unknown";
//   }

//   return String(value)
//     .toLowerCase()
//     .split("_")
//     .map(
//       (part) =>
//         part
//           .charAt(0)
//           .toUpperCase() +
//         part.slice(1),
//     )
//     .join(" ");
// }

// function number(
//   value,
// ) {
//   return new Intl.NumberFormat(
//     "en-US",
//   ).format(
//     Number(value || 0),
//   );
// }

// function money(
//   value,
// ) {
//   return new Intl.NumberFormat(
//     "en-US",
//     {
//       style: "currency",
//       currency: "USD",
//       maximumFractionDigits: 0,
//     },
//   ).format(
//     Number(value || 0),
//   );
// }

// function dateLabel(
//   value,
// ) {
//   if (!value) {
//     return "—";
//   }

//   const date =
//     new Date(value);

//   if (
//     Number.isNaN(
//       date.getTime(),
//     )
//   ) {
//     return "—";
//   }

//   return date.toLocaleDateString(
//     "en-GB",
//     {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     },
//   );
// }

// function objectToChart(
//   object = {},
// ) {
//   return Object.entries(
//     object || {},
//   )
//     .map(
//       ([key, value]) => ({
//         key,
//         name:
//           enumLabel(key),
//         value:
//           Number(value || 0),
//       }),
//     )
//     .filter(
//       (item) =>
//         item.value > 0,
//     );
// }

// /* ==========================================================================
//    COMPONENTS
// ========================================================================== */

// function SectionHeader({
//   eyebrow,
//   title,
//   description,
// }) {
//   return (
//     <div className="border-b border-slate-100 pb-5">
//       <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#2FA8E1]">
//         {eyebrow}
//       </p>

//       <h2 className="mt-1 text-2xl font-black text-[#002B5C]">
//         {title}
//       </h2>

//       {description && (
//         <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }

// function MetricCard({
//   label,
//   value,
//   subtitle,
//   tone = "blue",
// }) {
//   const tones = {
//     blue:
//       "border-sky-100 bg-gradient-to-br from-white to-sky-50",
//     green:
//       "border-emerald-100 bg-gradient-to-br from-white to-emerald-50",
//     amber:
//       "border-amber-100 bg-gradient-to-br from-white to-amber-50",
//     orange:
//       "border-orange-100 bg-gradient-to-br from-white to-orange-50",
//     red:
//       "border-red-100 bg-gradient-to-br from-white to-red-50",
//     violet:
//       "border-violet-100 bg-gradient-to-br from-white to-violet-50",
//   };

//   return (
//     <div
//       className={`rounded-2xl border p-5 shadow-sm ${
//         tones[tone] ||
//         tones.blue
//       }`}
//     >
//       <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">
//         {label}
//       </p>

//       <p className="mt-3 text-3xl font-black tracking-tight text-[#002B5C]">
//         {value}
//       </p>

//       {subtitle && (
//         <p className="mt-2 text-xs leading-5 text-slate-500">
//           {subtitle}
//         </p>
//       )}
//     </div>
//   );
// }

// function ChartCard({
//   title,
//   description,
//   children,
// }) {
//   return (
//     <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//       <h3 className="text-base font-black text-[#002B5C]">
//         {title}
//       </h3>

//       {description && (
//         <p className="mt-1 text-xs leading-5 text-slate-500">
//           {description}
//         </p>
//       )}

//       <div className="mt-5 h-[300px]">
//         {children}
//       </div>
//     </section>
//   );
// }

// function EmptyChart() {
//   return (
//     <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-sm font-semibold text-slate-400">
//       No data available
//     </div>
//   );
// }

// function DonutChart({
//   data,
//   colorMap,
// }) {
//   if (!data.length) {
//     return <EmptyChart />;
//   }

//   return (
//     <ResponsiveContainer
//       width="100%"
//       height="100%"
//     >
//       <PieChart>
//         <Pie
//           data={data}
//           dataKey="value"
//           nameKey="name"
//           cx="50%"
//           cy="45%"
//           innerRadius={65}
//           outerRadius={100}
//           paddingAngle={3}
//         >
//           {data.map(
//             (
//               item,
//               index,
//             ) => (
//               <Cell
//                 key={
//                   item.key
//                 }
//                 fill={
//                   colorMap?.[
//                     item.key
//                   ] ||
//                   CHART_COLORS[
//                     index %
//                       CHART_COLORS.length
//                   ]
//                 }
//               />
//             ),
//           )}
//         </Pie>

//         <Tooltip />

//         <Legend
//           verticalAlign="bottom"
//           height={40}
//         />
//       </PieChart>
//     </ResponsiveContainer>
//   );
// }

// function SimpleBarChart({
//   data,
// }) {
//   if (!data.length) {
//     return <EmptyChart />;
//   }

//   return (
//     <ResponsiveContainer
//       width="100%"
//       height="100%"
//     >
//       <BarChart
//         data={data}
//         margin={{
//           top: 5,
//           right: 10,
//           left: -15,
//           bottom: 20,
//         }}
//       >
//         <CartesianGrid
//           strokeDasharray="3 3"
//           vertical={false}
//         />

//         <XAxis
//           dataKey="name"
//           tick={{
//             fontSize: 11,
//           }}
//           interval={0}
//           height={55}
//         />

//         <YAxis
//           allowDecimals={
//             false
//           }
//           tick={{
//             fontSize: 11,
//           }}
//         />

//         <Tooltip />

//         <Bar
//           dataKey="value"
//           fill="#087EBA"
//           radius={[
//             7,
//             7,
//             0,
//             0,
//           ]}
//         />
//       </BarChart>
//     </ResponsiveContainer>
//   );
// }

// function Badge({
//   value,
// }) {
//   const classes = {
//     CRITICAL:
//       "border-red-200 bg-red-50 text-red-700",

//     HIGH:
//       "border-orange-200 bg-orange-50 text-orange-700",

//     MODERATE:
//       "border-amber-200 bg-amber-50 text-amber-700",

//     LOW:
//       "border-emerald-200 bg-emerald-50 text-emerald-700",

//     FUNCTIONAL:
//       "border-emerald-200 bg-emerald-50 text-emerald-700",

//     NON_FUNCTIONAL:
//       "border-red-200 bg-red-50 text-red-700",

//     PARTIALLY_FUNCTIONAL:
//       "border-amber-200 bg-amber-50 text-amber-700",

//     UNDER_MAINTENANCE:
//       "border-orange-200 bg-orange-50 text-orange-700",

//     COMPLETED:
//       "border-emerald-200 bg-emerald-50 text-emerald-700",

//     IN_PROGRESS:
//       "border-sky-200 bg-sky-50 text-sky-700",

//     PLANNED:
//       "border-violet-200 bg-violet-50 text-violet-700",

//     NOT_STARTED:
//       "border-slate-200 bg-slate-50 text-slate-700",

//     ON_HOLD:
//       "border-amber-200 bg-amber-50 text-amber-700",
//   };

//   return (
//     <span
//       className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-bold ${
//         classes[value] ||
//         "border-slate-200 bg-slate-50 text-slate-600"
//       }`}
//     >
//       {enumLabel(value)}
//     </span>
//   );
// }

// /* ==========================================================================
//    PAGE
// ========================================================================== */

// export default function PublicElNinoReport() {
//   const [
//     data,
//     setData,
//   ] =
//     useState(null);

//   const [
//     loading,
//     setLoading,
//   ] =
//     useState(true);

//   const [
//     error,
//     setError,
//   ] =
//     useState("");

//   const [
//     activeTab,
//     setActiveTab,
//   ] =
//     useState("overview");

//   /* ==========================================================================
//      LOAD
//   ========================================================================== */

//   async function load() {
//     setLoading(true);
//     setError("");

//     try {
//       const response =
//         await fetch(
//           ENDPOINT,
//           {
//             headers: {
//               Accept:
//                 "application/json",
//             },
//           },
//         );

//       if (!response.ok) {
//         throw new Error(
//           "Public El Niño report data could not be loaded.",
//         );
//       }

//       const json =
//         await response.json();

//       setData(
//         json,
//       );
//     } catch (err) {
//       setError(
//         err?.message ||
//           "Public El Niño report data is temporarily unavailable.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     load();
//   }, []);

//   /* ==========================================================================
//      DATA
//   ========================================================================== */

//   const summary =
//     data?.summary ||
//     {};

//   const current =
//     data?.current ||
//     {};

//   const regions =
//     data?.regions ||
//     [];

//   const recent =
//     data?.recent ||
//     [];

//   const riskData =
//     useMemo(
//       () =>
//         objectToChart(
//           current
//             .riskCategories,
//         ),
//       [
//         current
//           .riskCategories,
//       ],
//     );

//   const statusData =
//     useMemo(
//       () =>
//         objectToChart(
//           current
//             .operationalStatuses,
//         ),
//       [
//         current
//           .operationalStatuses,
//       ],
//     );

//   const qualityData =
//     objectToChart(
//       current.waterQuality,
//     );

//   const chlorinationData =
//     objectToChart(
//       current
//         .chlorinationStatuses,
//     );

//   const floodData =
//     objectToChart(
//       current
//         .floodExposure,
//     );

//   const accessData =
//     objectToChart(
//       current.accessRisk,
//     );

//   const contaminationData =
//     objectToChart(
//       current
//         .contaminationRisk,
//     );

//   const structuralData =
//     objectToChart(
//       current
//         .structuralConditions,
//     );

//   const alternativeData =
//     objectToChart(
//       current
//         .alternativeWaterSources,
//     );

//   const priorityData =
//     objectToChart(
//       current
//         .actionPriorities,
//     );

//   const actionStatusData =
//     objectToChart(
//       current
//         .actionStatuses,
//     );

//   const critical =
//     current
//       .riskCategories
//       ?.CRITICAL ||
//     0;

//   const high =
//     current
//       .riskCategories
//       ?.HIGH ||
//     0;

//   const tabs = [
//     {
//       id: "overview",
//       label:
//         "Overview",
//     },
//     {
//       id: "risk",
//       label:
//         "Risk & Resilience",
//     },
//     {
//       id: "actions",
//       label:
//         "Actions & Mitigation",
//     },
//     {
//       id: "records",
//       label:
//         "Recent Assessments",
//     },
//   ];

//   /* ==========================================================================
//      STATES
//   ========================================================================== */

//   if (loading) {
//     return (
//       <div className="min-h-[70vh] bg-slate-50 px-4 py-20">
//         <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
//           <p className="text-lg font-black text-[#002B5C]">
//             Loading El Niño Report...
//           </p>

//           <p className="mt-2 text-sm text-slate-500">
//             Retrieving public Water Source and assessment information.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (
//     error ||
//     !data
//   ) {
//     return (
//       <div className="min-h-[70vh] bg-slate-50 px-4 py-20">
//         <div className="mx-auto max-w-4xl rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
//           <h1 className="text-xl font-black text-red-900">
//             El Niño Report Unavailable
//           </h1>

//           <p className="mt-2 text-sm text-red-700">
//             {error}
//           </p>

//           <button
//             type="button"
//             onClick={load}
//             className="mt-5 rounded-xl bg-[#087EBA] px-5 py-3 text-sm font-bold text-white"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   /* ==========================================================================
//      UI
//   ========================================================================== */

//   return (
//     <div className="min-h-screen bg-[#f5f8fb]">

//       <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">

//         {/* ================================================================
//             HERO
//         ================================================================ */}

//         <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#002B5C] via-[#07598b] to-[#087EBA] text-white shadow-xl">

//           <div className="px-6 py-8 sm:px-8 lg:px-10 lg:py-10">

//             <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">

//               <div>
//                 <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-sky-100">
//                   Public Water Intelligence
//                 </div>

//                 <h1 className="mt-4 max-w-4xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
//                   El Niño Water Source & Assessment Report
//                 </h1>

//                 <p className="mt-3 max-w-3xl text-sm leading-7 text-sky-100 sm:text-base">
//                   Public monitoring of Water Sources, operational condition, flood exposure, risk classification and mitigation status across Jubaland.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() =>
//                   window.print()
//                 }
//                 className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20 print:hidden"
//               >
//                 Print Report
//               </button>
//             </div>
//           </div>

//           <div className="grid border-t border-white/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">

//             <div className="border-white/10 px-6 py-4 lg:border-r">
//               <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
//                 Water Sources
//               </p>

//               <p className="mt-1 text-2xl font-black">
//                 {number(
//                   summary
//                     .totalWaterSources,
//                 )}
//               </p>
//             </div>

//             <div className="border-white/10 px-6 py-4 lg:border-r">
//               <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
//                 Assessments
//               </p>

//               <p className="mt-1 text-2xl font-black">
//                 {number(
//                   summary
//                     .totalAssessments,
//                 )}
//               </p>
//             </div>

//             <div className="border-white/10 px-6 py-4 lg:border-r">
//               <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
//                 Population Served
//               </p>

//               <p className="mt-1 text-2xl font-black">
//                 {number(
//                   summary
//                     .estimatedPopulationServed,
//                 )}
//               </p>
//             </div>

//             <div className="px-6 py-4">
//               <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
//                 High / Critical Risk
//               </p>

//               <p className="mt-1 text-2xl font-black">
//                 {number(
//                   Number(
//                     critical,
//                   ) +
//                     Number(
//                       high,
//                     ),
//                 )}
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* ================================================================
//             KPI
//         ================================================================ */}

//         <section className="mt-7">

//           <SectionHeader
//             eyebrow="Executive Summary"
//             title="Current Public Indicators"
//             description="Current indicators based on registered Water Sources and the latest available assessment for each assessed source."
//           />

//           <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">

//             <MetricCard
//               label="Total Water Sources"
//               value={number(
//                 summary
//                   .totalWaterSources,
//               )}
//             />

//             <MetricCard
//               label="Sources Assessed"
//               value={number(
//                 summary
//                   .sourcesAssessed,
//               )}
//               tone="green"
//             />

//             <MetricCard
//               label="Not Assessed"
//               value={number(
//                 summary
//                   .sourcesNotAssessed,
//               )}
//               tone="amber"
//             />

//             <MetricCard
//               label="Critical Risk"
//               value={number(
//                 critical,
//               )}
//               tone="red"
//             />

//             <MetricCard
//               label="High Risk"
//               value={number(
//                 high,
//               )}
//               tone="orange"
//             />

//             <MetricCard
//               label="Population Served"
//               value={number(
//                 summary
//                   .estimatedPopulationServed,
//               )}
//               tone="green"
//             />

//             <MetricCard
//               label="Households Served"
//               value={number(
//                 summary
//                   .estimatedHouseholdsServed,
//               )}
//             />

//             <MetricCard
//               label="Storage Available"
//               value={`${number(
//                 summary
//                   .totalStorageAvailableM3,
//               )} m³`}
//             />

//             <MetricCard
//               label="Maintenance Required"
//               value={number(
//                 summary
//                   .maintenanceRequired,
//               )}
//               tone="orange"
//             />

//             <MetricCard
//               label="Estimated Mitigation Cost"
//               value={money(
//                 summary
//                   .estimatedCostUSD,
//               )}
//               tone="violet"
//             />
//           </div>
//         </section>

//         {/* ================================================================
//             TABS
//         ================================================================ */}

//         <div className="mt-7 flex overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1 shadow-sm print:hidden">

//           {tabs.map(
//             (tab) => (
//               <button
//                 key={tab.id}
//                 type="button"
//                 onClick={() =>
//                   setActiveTab(
//                     tab.id,
//                   )
//                 }
//                 className={`whitespace-nowrap rounded-xl px-5 py-3 text-sm font-bold transition ${
//                   activeTab ===
//                   tab.id
//                     ? "bg-[#002B5C] text-white shadow"
//                     : "text-slate-500 hover:bg-slate-50"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ),
//           )}
//         </div>

//         {/* ================================================================
//             OVERVIEW
//         ================================================================ */}

//         {activeTab ===
//           "overview" && (
//           <div className="mt-6 space-y-6">

//             <div className="grid gap-5 lg:grid-cols-2">

//               <ChartCard
//                 title="Current Risk Category"
//                 description="Latest risk classification for each assessed Water Source."
//               >
//                 <DonutChart
//                   data={
//                     riskData
//                   }
//                   colorMap={
//                     RISK_COLORS
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Current Operational Status"
//                 description="Latest assessed operational condition."
//               >
//                 <DonutChart
//                   data={
//                     statusData
//                   }
//                   colorMap={
//                     STATUS_COLORS
//                   }
//                 />
//               </ChartCard>
//             </div>

//             <SectionHeader
//               eyebrow="Water Service"
//               title="Water Quality & Chlorination"
//               description="Latest public-safe water-quality and chlorination assessment information."
//             />

//             <div className="grid gap-5 lg:grid-cols-2">

//               <ChartCard
//                 title="Water Quality"
//               >
//                 <SimpleBarChart
//                   data={
//                     qualityData
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Chlorination Status"
//               >
//                 <SimpleBarChart
//                   data={
//                     chlorinationData
//                   }
//                 />
//               </ChartCard>
//             </div>

//             {/* REGIONS */}

//             <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

//               <SectionHeader
//                 eyebrow="Geographic Distribution"
//                 title="Water Sources by Region"
//                 description="Current registered Water Source distribution."
//               />

//               <div className="mt-5 h-[330px]">

//                 <ResponsiveContainer
//                   width="100%"
//                   height="100%"
//                 >
//                   <BarChart
//                     data={
//                       regions
//                     }
//                   >
//                     <CartesianGrid
//                       strokeDasharray="3 3"
//                       vertical={
//                         false
//                       }
//                     />

//                     <XAxis
//                       dataKey="name"
//                     />

//                     <YAxis
//                       allowDecimals={
//                         false
//                       }
//                     />

//                     <Tooltip />

//                     <Bar
//                       dataKey="totalWaterSources"
//                       name="Water Sources"
//                       fill="#087EBA"
//                       radius={[
//                         7,
//                         7,
//                         0,
//                         0,
//                       ]}
//                     />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>

//               <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">

//                 <table className="min-w-full divide-y divide-slate-200 text-sm">

//                   <thead className="bg-slate-50">

//                     <tr>
//                       {[
//                         "Region",
//                         "Total",
//                         "Boreholes",
//                         "Shallow Wells",
//                         "Barkads",
//                         "Water Pans",
//                         "Water Kiosks",
//                       ].map(
//                         (
//                           heading,
//                         ) => (
//                           <th
//                             key={
//                               heading
//                             }
//                             className="px-4 py-3 text-left text-[10px] font-black uppercase text-slate-500"
//                           >
//                             {
//                               heading
//                             }
//                           </th>
//                         ),
//                       )}
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">

//                     {regions.map(
//                       (
//                         row,
//                       ) => (
//                         <tr
//                           key={
//                             row.name
//                           }
//                         >
//                           <td className="px-4 py-3 font-bold text-slate-800">
//                             {
//                               row.name
//                             }
//                           </td>

//                           <td className="px-4 py-3">
//                             {number(
//                               row.totalWaterSources,
//                             )}
//                           </td>

//                           <td className="px-4 py-3">
//                             {number(
//                               row.boreholes,
//                             )}
//                           </td>

//                           <td className="px-4 py-3">
//                             {number(
//                               row.shallowWells,
//                             )}
//                           </td>

//                           <td className="px-4 py-3">
//                             {number(
//                               row.barkads,
//                             )}
//                           </td>

//                           <td className="px-4 py-3">
//                             {number(
//                               row.waterPans,
//                             )}
//                           </td>

//                           <td className="px-4 py-3">
//                             {number(
//                               row.waterKiosks,
//                             )}
//                           </td>
//                         </tr>
//                       ),
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </section>
//           </div>
//         )}

//         {/* ================================================================
//             RISK
//         ================================================================ */}

//         {activeTab ===
//           "risk" && (
//           <div className="mt-6 space-y-6">

//             <SectionHeader
//               eyebrow="El Niño Resilience"
//               title="Flood & Risk Exposure"
//               description="Latest flood exposure, access, contamination and structural risk conditions."
//             />

//             <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">

//               <ChartCard
//                 title="Flood Exposure"
//               >
//                 <SimpleBarChart
//                   data={
//                     floodData
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Access Risk"
//               >
//                 <SimpleBarChart
//                   data={
//                     accessData
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Contamination Risk"
//               >
//                 <SimpleBarChart
//                   data={
//                     contaminationData
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Structural Condition"
//               >
//                 <SimpleBarChart
//                   data={
//                     structuralData
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Alternative Water Source Availability"
//               >
//                 <DonutChart
//                   data={
//                     alternativeData
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Overall Current Risk"
//               >
//                 <DonutChart
//                   data={
//                     riskData
//                   }
//                   colorMap={
//                     RISK_COLORS
//                   }
//                 />
//               </ChartCard>
//             </div>
//           </div>
//         )}

//         {/* ================================================================
//             ACTIONS
//         ================================================================ */}

//         {activeTab ===
//           "actions" && (
//           <div className="mt-6 space-y-6">

//             <SectionHeader
//               eyebrow="Mitigation"
//               title="Action & Mitigation Monitoring"
//               description="Public summary of mitigation priority and implementation status."
//             />

//             <div className="grid gap-5 lg:grid-cols-2">

//               <ChartCard
//                 title="Action Priority"
//               >
//                 <DonutChart
//                   data={
//                     priorityData
//                   }
//                 />
//               </ChartCard>

//               <ChartCard
//                 title="Action Status"
//               >
//                 <SimpleBarChart
//                   data={
//                     actionStatusData
//                   }
//                 />
//               </ChartCard>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

//               <MetricCard
//                 label="Urgent Priority"
//                 value={number(
//                   current
//                     .actionPriorities
//                     ?.URGENT,
//                 )}
//                 tone="red"
//               />

//               <MetricCard
//                 label="High Priority"
//                 value={number(
//                   current
//                     .actionPriorities
//                     ?.HIGH,
//                 )}
//                 tone="orange"
//               />

//               <MetricCard
//                 label="Actions In Progress"
//                 value={number(
//                   current
//                     .actionStatuses
//                     ?.IN_PROGRESS,
//                 )}
//               />

//               <MetricCard
//                 label="Actions Completed"
//                 value={number(
//                   current
//                     .actionStatuses
//                     ?.COMPLETED,
//                 )}
//                 tone="green"
//               />
//             </div>
//           </div>
//         )}

//         {/* ================================================================
//             RECENT RECORDS
//         ================================================================ */}

//         {activeTab ===
//           "records" && (
//           <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

//             <SectionHeader
//               eyebrow="Public Monitoring"
//               title="Recent Assessments"
//               description="Recent public-safe assessment records. Staff identities, internal notes and evidence files are excluded."
//             />

//             {recent.length ? (
//               <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">

//                 <table className="min-w-[1150px] w-full divide-y divide-slate-200 text-sm">

//                   <thead className="bg-slate-50">

//                     <tr>
//                       {[
//                         "Date",
//                         "Code",
//                         "Water Source",
//                         "Region",
//                         "District",
//                         "Type",
//                         "Status",
//                         "Flood Exposure",
//                         "Risk",
//                         "Score",
//                         "Priority",
//                         "Action Status",
//                       ].map(
//                         (
//                           heading,
//                         ) => (
//                           <th
//                             key={
//                               heading
//                             }
//                             className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-wide text-slate-500"
//                           >
//                             {
//                               heading
//                             }
//                           </th>
//                         ),
//                       )}
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">

//                     {recent.map(
//                       (
//                         item,
//                         index,
//                       ) => (
//                         <tr
//                           key={`${item.source?.code}-${item.assessmentDate}-${index}`}
//                           className="hover:bg-slate-50"
//                         >
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             {dateLabel(
//                               item.assessmentDate,
//                             )}
//                           </td>

//                           <td className="px-4 py-3 font-mono text-xs font-bold text-[#087EBA]">
//                             {item
//                               .source
//                               ?.code ||
//                               "—"}
//                           </td>

//                           <td className="px-4 py-3 font-bold text-slate-800">
//                             {item
//                               .source
//                               ?.name ||
//                               item
//                                 .source
//                                 ?.village ||
//                               "—"}
//                           </td>

//                           <td className="px-4 py-3">
//                             {item
//                               .source
//                               ?.region ||
//                               "—"}
//                           </td>

//                           <td className="px-4 py-3">
//                             {item
//                               .source
//                               ?.district ||
//                               "—"}
//                           </td>

//                           <td className="px-4 py-3">
//                             {item
//                               .source
//                               ?.type ||
//                               "—"}
//                           </td>

//                           <td className="px-4 py-3">
//                             <Badge
//                               value={
//                                 item.status
//                               }
//                             />
//                           </td>

//                           <td className="px-4 py-3">
//                             <Badge
//                               value={
//                                 item.currentFloodExposure
//                               }
//                             />
//                           </td>

//                           <td className="px-4 py-3">
//                             <Badge
//                               value={
//                                 item.riskCategory
//                               }
//                             />
//                           </td>

//                           <td className="px-4 py-3 font-black text-slate-800">
//                             {item.riskScore ??
//                               "—"}
//                           </td>

//                           <td className="px-4 py-3">
//                             <Badge
//                               value={
//                                 item.actionPriority
//                               }
//                             />
//                           </td>

//                           <td className="px-4 py-3">
//                             <Badge
//                               value={
//                                 item.actionStatus
//                               }
//                             />
//                           </td>
//                         </tr>
//                       ),
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             ) : (
//               <div className="mt-5 rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-500">
//                 No public assessment records are available yet.
//               </div>
//             )}
//           </section>
//         )}

//         {/* ================================================================
//             PUBLIC NOTE
//         ================================================================ */}

//         <section className="mt-7 rounded-2xl border border-sky-200 bg-sky-50 p-5">

//           <p className="font-black text-[#002B5C]">
//             Public Information Notice
//           </p>

//           <p className="mt-1 text-sm leading-6 text-slate-600">
//             This page contains aggregated and public-safe Water Source assessment information only. Assessor identities, contacts, internal notes, uploaded evidence, audit information and administrative records are not published.
//           </p>
//         </section>

//         <footer className="mt-7 border-t border-slate-200 py-5 text-xs text-slate-500">

//           <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">

//             <div>
//               <p className="font-black text-[#002B5C]">
//                 Ministry of Energy & Water Resources — Jubaland State
//               </p>

//               <p>
//                 Public El Niño Water Source Monitoring Report
//               </p>
//             </div>

//             <p>
//               Latest assessment:
//               {" "}
//               <strong>
//                 {dateLabel(
//                   summary.latestAssessment,
//                 )}
//               </strong>
//             </p>
//           </div>
//         </footer>
//       </div>

//       <style>
//         {`
//           @media print {
//             body {
//               background: white !important;
//             }

//             header,
//             nav,
//             button {
//               display: none !important;
//             }

//             .shadow,
//             .shadow-sm,
//             .shadow-xl {
//               box-shadow: none !important;
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// }


import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  API_BASE_URL,
} from "../lib/apiConfig";

/* ==========================================================================
   API
========================================================================== */

const BASE_ENDPOINT =
  `${API_BASE_URL.replace(
    /\/$/,
    "",
  )}/api/public/water-infrastructure/el-nino-report`;

/* ==========================================================================
   CONSTANTS
========================================================================== */

const SOURCE_TYPES = [
  "BOREHOLE",
  "SHALLOW_WELL",
  "BARKAD",
  "WATER_PAN",
  "WATER_KIOSK",
];

const STATUSES = [
  "FUNCTIONAL",
  "PARTIALLY_FUNCTIONAL",
  "NON_FUNCTIONAL",
  "UNDER_MAINTENANCE",
  "ABANDONED",
  "UNKNOWN",
];

const RISK_CATEGORIES = [
  "LOW",
  "MODERATE",
  "HIGH",
  "CRITICAL",
];

const ACTION_PRIORITIES = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
];

const ACTION_STATUSES = [
  "NOT_STARTED",
  "PLANNED",
  "IN_PROGRESS",
  "COMPLETED",
  "ON_HOLD",
];

const RISK_COLORS = {
  LOW: "#16a34a",
  MODERATE: "#eab308",
  HIGH: "#f97316",
  CRITICAL: "#dc2626",
  UNKNOWN: "#94a3b8",
};

const STATUS_COLORS = {
  FUNCTIONAL: "#16a34a",
  PARTIALLY_FUNCTIONAL:
    "#eab308",
  NON_FUNCTIONAL:
    "#dc2626",
  UNDER_MAINTENANCE:
    "#f97316",
  ABANDONED:
    "#64748b",
  UNKNOWN:
    "#94a3b8",
};

const CHART_COLORS = [
  "#087EBA",
  "#2FA8E1",
  "#16a34a",
  "#eab308",
  "#f97316",
  "#dc2626",
  "#7c3aed",
  "#0891b2",
  "#64748b",
];

/* ==========================================================================
   HELPERS
========================================================================== */

function enumLabel(
  value,
) {
  if (!value) {
    return "Unknown";
  }

  return String(value)
    .toLowerCase()
    .split("_")
    .map(
      (part) =>
        part
          .charAt(0)
          .toUpperCase() +
        part.slice(1),
    )
    .join(" ");
}

function number(
  value,
) {
  return new Intl.NumberFormat(
    "en-US",
  ).format(
    Number(value || 0),
  );
}

function money(
  value,
) {
  return new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    },
  ).format(
    Number(value || 0),
  );
}

function dateLabel(
  value,
) {
  if (!value) {
    return "—";
  }

  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return "—";
  }

  return date.toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  );
}

function objectToChart(
  object = {},
) {
  return Object.entries(
    object || {},
  )
    .map(
      ([key, value]) => ({
        key,
        name:
          enumLabel(key),

        value:
          Number(value || 0),
      }),
    )
    .filter(
      (item) =>
        item.value > 0,
    );
}

function cleanEnumKey(
  value,
) {
  if (!value) {
    return "";
  }

  return String(value)
    .trim()
    .toUpperCase()
    .replace(
      /[\s-]+/g,
      "_",
    );
}

function buildUrl(
  filters,
) {
  const params =
    new URLSearchParams();

  Object.entries(
    filters,
  ).forEach(
    ([key, value]) => {
      if (
        value !== "" &&
        value !== null &&
        value !== undefined
      ) {
        params.set(
          key,
          value,
        );
      }
    },
  );

  const query =
    params.toString();

  return query
    ? `${BASE_ENDPOINT}?${query}`
    : BASE_ENDPOINT;
}

/* ==========================================================================
   SMALL UI
========================================================================== */

function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="text-[11px] font-black uppercase tracking-[0.15em] text-[#2FA8E1]">
            {eyebrow}
          </p>
        )}

        <h2 className="mt-1 text-xl font-black text-[#002B5C] sm:text-2xl">
          {title}
        </h2>

        {description && (
          <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}

function MetricCard({
  label,
  value,
  subtitle,
  tone = "blue",
}) {
  const tones = {
    blue:
      "border-sky-100 bg-gradient-to-br from-white to-sky-50",

    green:
      "border-emerald-100 bg-gradient-to-br from-white to-emerald-50",

    amber:
      "border-amber-100 bg-gradient-to-br from-white to-amber-50",

    orange:
      "border-orange-100 bg-gradient-to-br from-white to-orange-50",

    red:
      "border-red-100 bg-gradient-to-br from-white to-red-50",

    violet:
      "border-violet-100 bg-gradient-to-br from-white to-violet-50",

    slate:
      "border-slate-200 bg-gradient-to-br from-white to-slate-50",
  };

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm ${
        tones[tone] ||
        tones.blue
      }`}
    >
      <p className="text-[11px] font-black uppercase tracking-[0.12em] text-slate-400">
        {label}
      </p>

      <p className="mt-3 text-3xl font-black tracking-tight text-[#002B5C]">
        {value}
      </p>

      {subtitle && (
        <p className="mt-2 text-xs leading-5 text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Badge({
  value,
}) {
  const key =
    cleanEnumKey(
      value,
    );

  const map = {
    CRITICAL:
      "bg-red-50 text-red-700 border-red-200",

    HIGH:
      "bg-orange-50 text-orange-700 border-orange-200",

    MODERATE:
      "bg-amber-50 text-amber-700 border-amber-200",

    LOW:
      "bg-emerald-50 text-emerald-700 border-emerald-200",

    FUNCTIONAL:
      "bg-emerald-50 text-emerald-700 border-emerald-200",

    PARTIALLY_FUNCTIONAL:
      "bg-amber-50 text-amber-700 border-amber-200",

    NON_FUNCTIONAL:
      "bg-red-50 text-red-700 border-red-200",

    UNDER_MAINTENANCE:
      "bg-orange-50 text-orange-700 border-orange-200",

    ABANDONED:
      "bg-slate-100 text-slate-700 border-slate-200",

    COMPLETED:
      "bg-emerald-50 text-emerald-700 border-emerald-200",

    IN_PROGRESS:
      "bg-sky-50 text-sky-700 border-sky-200",

    PLANNED:
      "bg-violet-50 text-violet-700 border-violet-200",

    NOT_STARTED:
      "bg-slate-100 text-slate-700 border-slate-200",

    ON_HOLD:
      "bg-amber-50 text-amber-700 border-amber-200",

    URGENT:
      "bg-red-50 text-red-700 border-red-200",

    MEDIUM:
      "bg-amber-50 text-amber-700 border-amber-200",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold ${
        map[key] ||
        "bg-slate-50 text-slate-600 border-slate-200"
      }`}
    >
      {value
        ? enumLabel(
            key,
          )
        : "—"}
    </span>
  );
}

function ChartCard({
  title,
  description,
  children,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-black text-[#002B5C]">
        {title}
      </h3>

      {description && (
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      )}

      <div className="mt-5 h-[300px]">
        {children}
      </div>
    </section>
  );
}

function EmptyChart() {
  return (
    <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-sm font-semibold text-slate-400">
      No data available
    </div>
  );
}

function DonutChart({
  data,
  colorMap,
}) {
  if (!data.length) {
    return <EmptyChart />;
  }

  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
    >
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="45%"
          innerRadius={65}
          outerRadius={100}
          paddingAngle={3}
        >
          {data.map(
            (
              item,
              index,
            ) => (
              <Cell
                key={
                  item.key
                }
                fill={
                  colorMap?.[
                    item.key
                  ] ||
                  CHART_COLORS[
                    index %
                      CHART_COLORS.length
                  ]
                }
              />
            ),
          )}
        </Pie>

        <Tooltip />

        <Legend
          verticalAlign="bottom"
          height={40}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

function SimpleBarChart({
  data,
}) {
  if (!data.length) {
    return <EmptyChart />;
  }

  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
    >
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 10,
          left: -15,
          bottom: 15,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          dataKey="name"
          tick={{
            fontSize: 11,
          }}
          interval={0}
          angle={
            data.length > 5
              ? -20
              : 0
          }
          height={
            data.length > 5
              ? 70
              : 40
          }
        />

        <YAxis
          allowDecimals={
            false
          }
          tick={{
            fontSize: 11,
          }}
        />

        <Tooltip />

        <Bar
          dataKey="value"
          fill="#087EBA"
          radius={[
            7,
            7,
            0,
            0,
          ]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

function FilterField({
  label,
  children,
}) {
  return (
    <label>
      <span className="mb-1.5 block text-xs font-bold text-slate-600">
        {label}
      </span>

      {children}
    </label>
  );
}

/* ==========================================================================
   MAIN PAGE
========================================================================== */

export default function PublicElNinoReport() {
  const [
    data,
    setData,
  ] =
    useState(null);

  const [
    loading,
    setLoading,
  ] =
    useState(true);

  const [
    error,
    setError,
  ] =
    useState("");

  const [
    activeTab,
    setActiveTab,
  ] =
    useState(
      "overview",
    );

  const [
    filters,
    setFilters,
  ] =
    useState({
      region: "",
      district: "",
      waterSourceType: "",
      status: "",
      riskCategory: "",
      actionPriority: "",
      actionStatus: "",
      dateFrom: "",
      dateTo: "",
    });

  /* ==========================================================================
     LOAD
  ========================================================================== */

  async function load() {
    setLoading(true);
    setError("");

    try {
      const url =
        buildUrl(
          filters,
        );

      const response =
        await fetch(
          url,
          {
            headers: {
              Accept:
                "application/json",
            },
          },
        );

      if (
        !response.ok
      ) {
        let message =
          "Public El Niño report data could not be loaded.";

        try {
          const json =
            await response.json();

          if (
            json?.message
          ) {
            message =
              json.message;
          }
        } catch {
          // ignore
        }

        throw new Error(
          message,
        );
      }

      const json =
        await response.json();

      setData(
        json,
      );
    } catch (err) {
      setError(
        err?.message ||
          "Public El Niño report data is temporarily unavailable.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.region,
    filters.district,
    filters.waterSourceType,
    filters.status,
    filters.riskCategory,
    filters.actionPriority,
    filters.actionStatus,
    filters.dateFrom,
    filters.dateTo,
  ]);

  /* ==========================================================================
     DATA
  ========================================================================== */

  const summary =
    data?.summary ||
    {};

  const current =
    data?.current ||
    {};

  const history =
    data?.history ||
    {};

  const regions = useMemo(() => data?.regions || [], [data]);

  const recent =
    data?.recent ||
    [];

  const filterOptions =
    data?.filters ||
    data?.options ||
    {};

  const sourceTypes =
    data?.sourceTypes ||
    {};

  const riskData =
    useMemo(
      () =>
        objectToChart(
          current
            .riskCategories,
        ),
      [
        current
          .riskCategories,
      ],
    );

  const statusData =
    useMemo(
      () =>
        objectToChart(
          current
            .operationalStatuses,
        ),
      [
        current
          .operationalStatuses,
      ],
    );

  const waterQualityData =
    objectToChart(
      current
        .waterQuality,
    );

  const chlorinationData =
    objectToChart(
      current
        .chlorinationStatuses,
    );

  const floodExposureData =
    objectToChart(
      current
        .floodExposure,
    );

  const accessRiskData =
    objectToChart(
      current.accessRisk,
    );

  const contaminationData =
    objectToChart(
      current
        .contaminationRisk,
    );

  const structuralData =
    objectToChart(
      current
        .structuralConditions,
    );

  const alternativeData =
    objectToChart(
      current
        .alternativeWaterSources,
    );

  const priorityData =
    objectToChart(
      current
        .actionPriorities,
    );

  const actionStatusData =
    objectToChart(
      current
        .actionStatuses,
    );

  const historyRiskData =
    objectToChart(
      history
        .riskCategories,
    );

  const historyStatusData =
    objectToChart(
      history
        .operationalStatuses,
    );

  const sourceTypeData =
    objectToChart(
      sourceTypes,
    );

  const criticalRisk =
    Number(
      current
        .riskCategories
        ?.CRITICAL ||
        summary
          .criticalRiskSources ||
        0,
    );

  const highRisk =
    Number(
      current
        .riskCategories
        ?.HIGH ||
        summary
          .highRiskSources ||
        0,
    );

  const functional =
    Number(
      current
        .operationalStatuses
        ?.FUNCTIONAL ||
        0,
    );

  const nonFunctional =
    Number(
      current
        .operationalStatuses
        ?.NON_FUNCTIONAL ||
        0,
    );

  const urgentActions =
    Number(
      current
        .actionPriorities
        ?.URGENT ||
        0,
    );

  const highPriority =
    Number(
      current
        .actionPriorities
        ?.HIGH ||
        0,
    );

  const openActions =
    Number(
      current
        .actionStatuses
        ?.NOT_STARTED ||
        0,
    ) +
    Number(
      current
        .actionStatuses
        ?.PLANNED ||
        0,
    ) +
    Number(
      current
        .actionStatuses
        ?.IN_PROGRESS ||
        0,
    );

  const highCriticalRisk =
    criticalRisk +
    highRisk;

  /* ==========================================================================
     FILTER OPTIONS
  ========================================================================== */

  const regionOptions =
    useMemo(
      () => {
        if (
          Array.isArray(
            filterOptions.regions,
          ) &&
          filterOptions
            .regions
            .length
        ) {
          return filterOptions.regions;
        }

        return regions.map(
          (region) => ({
            value:
              region._id ||
              region.value ||
              region.id ||
              region.name,

            label:
              region.label ||
              region.name,
          }),
        );
      },
      [
        filterOptions.regions,
        regions,
      ],
    );

  const districtOptions =
    Array.isArray(
      filterOptions.districts,
    )
      ? filterOptions.districts
      : [];

  /* ==========================================================================
     FILTER HANDLERS
  ========================================================================== */

  function changeFilter(
    field,
    value,
  ) {
    setFilters(
      (currentFilters) => ({
        ...currentFilters,

        [field]:
          value,

        ...(field ===
        "region"
          ? {
              district:
                "",
            }
          : {}),
      }),
    );
  }

  function clearFilters() {
    setFilters({
      region: "",
      district: "",
      waterSourceType: "",
      status: "",
      riskCategory: "",
      actionPriority: "",
      actionStatus: "",
      dateFrom: "",
      dateTo: "",
    });
  }

  const hasFilters =
    Object.values(
      filters,
    ).some(
      Boolean,
    );

  /* ==========================================================================
     TABS
  ========================================================================== */

  const tabs = [
    {
      id: "overview",
      label:
        "Executive Overview",
    },

    {
      id: "risk",
      label:
        "Risk & Resilience",
    },

    {
      id: "actions",
      label:
        "Actions & Mitigation",
    },

    {
      id: "assessments",
      label:
        "Assessment Records",
    },
  ];

  /* ==========================================================================
     LOADING ERROR
  ========================================================================== */

  if (
    loading &&
    !data
  ) {
    return (
      <div className="min-h-[70vh] bg-slate-50 px-4 py-20">
        <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-black text-[#002B5C]">
            Loading El Niño Report...
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Retrieving public Water Source and assessment information.
          </p>
        </div>
      </div>
    );
  }

  if (
    error &&
    !data
  ) {
    return (
      <div className="min-h-[70vh] bg-slate-50 px-4 py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
          <h1 className="text-xl font-black text-red-900">
            El Niño Report Unavailable
          </h1>

          <p className="mt-2 text-sm text-red-700">
            {error}
          </p>

          <button
            type="button"
            onClick={load}
            className="mt-5 rounded-xl bg-[#087EBA] px-5 py-3 text-sm font-bold text-white"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  /* ==========================================================================
     PAGE
  ========================================================================== */

  return (
    <div className="min-h-screen bg-[#f5f8fb]">

      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

        {/* ================================================================
            HERO
        ================================================================ */}

        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#002B5C] via-[#07598b] to-[#087EBA] text-white shadow-xl">

          <div className="px-6 py-7 sm:px-8 lg:px-10 lg:py-9">

            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">

              <div>
                <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-sky-100">
                  Ministry of Energy & Water Resources
                </div>

                <h1 className="mt-4 max-w-4xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                  El Niño Water Source & Assessment Intelligence Report
                </h1>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-sky-100 sm:text-base">
                  Comprehensive public Water Source Registry, field assessment, flood risk, service condition and mitigation analysis across Jubaland State.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 print:hidden">

                <button
                  type="button"
                  onClick={() =>
                    window.print()
                  }
                  className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Print Report
                </button>

                <button
                  type="button"
                  onClick={load}
                  disabled={
                    loading
                  }
                  className="rounded-xl bg-white px-5 py-3 text-sm font-black text-[#07598b] shadow transition hover:bg-sky-50 disabled:opacity-60"
                >
                  {loading
                    ? "Refreshing..."
                    : "Refresh Data"}
                </button>
              </div>
            </div>
          </div>

          <div className="grid border-t border-white/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">

            <div className="border-white/10 px-6 py-4 lg:border-r">
              <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
                Water Sources
              </p>

              <p className="mt-1 text-2xl font-black">
                {number(
                  summary
                    .totalWaterSources,
                )}
              </p>
            </div>

            <div className="border-white/10 px-6 py-4 lg:border-r">
              <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
                Assessments
              </p>

              <p className="mt-1 text-2xl font-black">
                {number(
                  summary
                    .totalAssessments,
                )}
              </p>
            </div>

            <div className="border-white/10 px-6 py-4 lg:border-r">
              <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
                Population Served
              </p>

              <p className="mt-1 text-2xl font-black">
                {number(
                  summary
                    .estimatedPopulationServed,
                )}
              </p>
            </div>

            <div className="px-6 py-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
                High / Critical Risk
              </p>

              <p className="mt-1 text-2xl font-black">
                {number(
                  highCriticalRisk,
                )}
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            FILTERS
        ================================================================ */}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:hidden">

          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
                Report Filters
              </p>

              <h2 className="mt-1 text-xl font-black text-[#002B5C]">
                Filter Public Report
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Filter Water Source and assessment information by geography, source type, condition, risk, action and assessment date.
              </p>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={
                  clearFilters
                }
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Clear All Filters
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

            <FilterField label="Region">

              <select
                value={
                  filters.region
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "region",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                <option value="">
                  All Regions
                </option>

                {regionOptions.map(
                  (
                    region,
                  ) => (
                    <option
                      key={
                        region.value
                      }
                      value={
                        region.value
                      }
                    >
                      {
                        region.label
                      }
                    </option>
                  ),
                )}
              </select>
            </FilterField>

            <FilterField label="District">

              <select
                value={
                  filters.district
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "district",
                    event
                      .target
                      .value,
                  )
                }
                disabled={
                  !filters.region &&
                  !districtOptions.length
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1] disabled:bg-slate-50 disabled:text-slate-400"
              >
                <option value="">
                  All Districts
                </option>

                {districtOptions.map(
                  (
                    district,
                  ) => (
                    <option
                      key={
                        district.value
                      }
                      value={
                        district.value
                      }
                    >
                      {
                        district.label
                      }
                    </option>
                  ),
                )}
              </select>
            </FilterField>

            <FilterField label="Water Source Type">

              <select
                value={
                  filters
                    .waterSourceType
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "waterSourceType",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                <option value="">
                  All Source Types
                </option>

                {SOURCE_TYPES.map(
                  (value) => (
                    <option
                      key={
                        value
                      }
                      value={
                        value
                      }
                    >
                      {enumLabel(
                        value,
                      )}
                    </option>
                  ),
                )}
              </select>
            </FilterField>

            <FilterField label="Operational Status">

              <select
                value={
                  filters.status
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "status",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                <option value="">
                  All Statuses
                </option>

                {STATUSES.map(
                  (value) => (
                    <option
                      key={
                        value
                      }
                      value={
                        value
                      }
                    >
                      {enumLabel(
                        value,
                      )}
                    </option>
                  ),
                )}
              </select>
            </FilterField>

            <FilterField label="Risk Category">

              <select
                value={
                  filters
                    .riskCategory
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "riskCategory",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                <option value="">
                  All Risks
                </option>

                {RISK_CATEGORIES.map(
                  (value) => (
                    <option
                      key={
                        value
                      }
                      value={
                        value
                      }
                    >
                      {enumLabel(
                        value,
                      )}
                    </option>
                  ),
                )}
              </select>
            </FilterField>

            <FilterField label="Action Priority">

              <select
                value={
                  filters
                    .actionPriority
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "actionPriority",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                <option value="">
                  All Priorities
                </option>

                {ACTION_PRIORITIES.map(
                  (value) => (
                    <option
                      key={
                        value
                      }
                      value={
                        value
                      }
                    >
                      {enumLabel(
                        value,
                      )}
                    </option>
                  ),
                )}
              </select>
            </FilterField>

            <FilterField label="Action Status">

              <select
                value={
                  filters
                    .actionStatus
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "actionStatus",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                <option value="">
                  All Action Statuses
                </option>

                {ACTION_STATUSES.map(
                  (value) => (
                    <option
                      key={
                        value
                      }
                      value={
                        value
                      }
                    >
                      {enumLabel(
                        value,
                      )}
                    </option>
                  ),
                )}
              </select>
            </FilterField>

            <FilterField label="Assessment Date From">

              <input
                type="date"
                value={
                  filters.dateFrom
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "dateFrom",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              />
            </FilterField>

            <FilterField label="Assessment Date To">

              <input
                type="date"
                value={
                  filters.dateTo
                }
                onChange={(
                  event,
                ) =>
                  changeFilter(
                    "dateTo",
                    event
                      .target
                      .value,
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              />
            </FilterField>
          </div>

          {loading && (
            <div className="mt-4 rounded-xl bg-sky-50 px-4 py-3 text-xs font-bold text-sky-700">
              Updating report...
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
        </section>

        {/* ================================================================
            EXECUTIVE KPI
        ================================================================ */}

        <section className="mt-6">

          <SectionHeader
            eyebrow="Executive Summary"
            title="Management Indicators"
            description="Current high-level indicators from the public Water Source Registry and Water Source assessment database."
          />

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">

            <MetricCard
              label="Total Water Sources"
              value={number(
                summary
                  .totalWaterSources,
              )}
              subtitle="Registered active Water Sources."
            />

            <MetricCard
              label="Total Assessments"
              value={number(
                summary
                  .totalAssessments,
              )}
              subtitle="Historical assessment records."
              tone="violet"
            />

            <MetricCard
              label="Sources Assessed"
              value={number(
                summary
                  .sourcesAssessed,
              )}
              subtitle="Unique sources with assessment records."
              tone="green"
            />

            <MetricCard
              label="Not Assessed"
              value={number(
                summary
                  .sourcesNotAssessed,
              )}
              subtitle="Sources without an assessment record."
              tone="amber"
            />

            <MetricCard
              label="Functional"
              value={number(
                functional,
              )}
              subtitle="Latest assessment status."
              tone="green"
            />

            <MetricCard
              label="Non-Functional"
              value={number(
                nonFunctional,
              )}
              subtitle="Latest assessment status."
              tone="red"
            />

            <MetricCard
              label="Critical Risk"
              value={number(
                criticalRisk,
              )}
              subtitle="Current critical-risk Water Sources."
              tone="red"
            />

            <MetricCard
              label="High Risk"
              value={number(
                highRisk,
              )}
              subtitle="Current high-risk Water Sources."
              tone="orange"
            />

            <MetricCard
              label="Urgent Actions"
              value={number(
                urgentActions,
              )}
              subtitle="Current urgent mitigation priorities."
              tone="red"
            />

            <MetricCard
              label="Open Actions"
              value={number(
                openActions,
              )}
              subtitle="Not started, planned or in progress."
              tone="amber"
            />

            <MetricCard
              label="Population Served"
              value={number(
                summary
                  .estimatedPopulationServed,
              )}
              subtitle="Estimated population recorded."
              tone="green"
            />

            <MetricCard
              label="Households Served"
              value={number(
                summary
                  .estimatedHouseholdsServed,
              )}
              subtitle="Estimated households recorded."
            />

            <MetricCard
              label="Storage Available"
              value={`${number(
                summary
                  .totalStorageAvailableM3,
              )} m³`}
              subtitle="Reported storage capacity."
            />

            <MetricCard
              label="Maintenance Required"
              value={number(
                summary
                  .maintenanceRequired,
              )}
              subtitle="Assessment records requiring maintenance."
              tone="orange"
            />

            <MetricCard
              label="Estimated Mitigation Cost"
              value={money(
                summary
                  .estimatedCostUSD,
              )}
              subtitle="Estimated reported intervention cost."
              tone="violet"
            />
          </div>
        </section>

        {/* ================================================================
            MANAGEMENT ATTENTION
        ================================================================ */}

        {(criticalRisk >
          0 ||
          highRisk >
            0 ||
          urgentActions >
            0) && (
          <section className="mt-6 rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-5 shadow-sm">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-red-600">
                  Management Attention
                </p>

                <h2 className="mt-1 text-xl font-black text-red-950">
                  Priority intervention indicators detected
                </h2>

                <p className="mt-1 max-w-3xl text-sm leading-6 text-red-800">
                  High and critical Water Sources and urgent mitigation actions require monitoring and operational follow-up.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">

                <div className="rounded-xl bg-white px-5 py-3 text-center shadow-sm">
                  <p className="text-2xl font-black text-red-700">
                    {number(
                      criticalRisk,
                    )}
                  </p>

                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    Critical
                  </p>
                </div>

                <div className="rounded-xl bg-white px-5 py-3 text-center shadow-sm">
                  <p className="text-2xl font-black text-orange-600">
                    {number(
                      highRisk,
                    )}
                  </p>

                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    High Risk
                  </p>
                </div>

                <div className="rounded-xl bg-white px-5 py-3 text-center shadow-sm">
                  <p className="text-2xl font-black text-red-700">
                    {number(
                      urgentActions,
                    )}
                  </p>

                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    Urgent
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================
            TABS
        ================================================================ */}

        <div className="mt-7 flex overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1 shadow-sm print:hidden">

          {tabs.map(
            (tab) => (
              <button
                key={
                  tab.id
                }
                type="button"
                onClick={() =>
                  setActiveTab(
                    tab.id,
                  )
                }
                className={`whitespace-nowrap rounded-xl px-5 py-3 text-sm font-bold transition ${
                  activeTab ===
                  tab.id
                    ? "bg-[#002B5C] text-white shadow"
                    : "text-slate-500 hover:bg-slate-50 hover:text-[#002B5C]"
                }`}
              >
                {tab.label}
              </button>
            ),
          )}
        </div>

        {/* ================================================================
            EXECUTIVE OVERVIEW
        ================================================================ */}

        {activeTab ===
          "overview" && (
          <div className="mt-6 space-y-6">

            <section>

              <SectionHeader
                eyebrow="Assessment Analytics"
                title="Condition & Risk Overview"
                description="Current Water Source condition and latest risk classification."
              />

              <div className="mt-5 grid gap-5 lg:grid-cols-2">

                <ChartCard
                  title="Current Risk Category"
                  description="Latest risk category for each assessed Water Source."
                >
                  <DonutChart
                    data={
                      riskData
                    }
                    colorMap={
                      RISK_COLORS
                    }
                  />
                </ChartCard>

                <ChartCard
                  title="Current Operational Status"
                  description="Latest operational condition recorded during assessment."
                >
                  <DonutChart
                    data={
                      statusData
                    }
                    colorMap={
                      STATUS_COLORS
                    }
                  />
                </ChartCard>
              </div>
            </section>

            <section>

              <SectionHeader
                eyebrow="Water Service"
                title="Water Quality & Chlorination"
                description="Current water-quality classification and chlorination status."
              />

              <div className="mt-5 grid gap-5 lg:grid-cols-2">

                <ChartCard title="Water Quality">
                  <SimpleBarChart
                    data={
                      waterQualityData
                    }
                  />
                </ChartCard>

                <ChartCard title="Chlorination Status">
                  <SimpleBarChart
                    data={
                      chlorinationData
                    }
                  />
                </ChartCard>
              </div>
            </section>

            <section>

              <SectionHeader
                eyebrow="Water Source Registry"
                title="Water Source Type Distribution"
                description="Distribution of registered Water Sources within the current report scope."
              />

              <div className="mt-5 grid gap-5 lg:grid-cols-2">

                <ChartCard title="Water Source Types">
                  <SimpleBarChart
                    data={
                      sourceTypeData
                    }
                  />
                </ChartCard>

                <ChartCard
                  title="Historical Risk Records"
                  description="Risk categories across historical assessment records."
                >
                  <DonutChart
                    data={
                      historyRiskData
                    }
                    colorMap={
                      RISK_COLORS
                    }
                  />
                </ChartCard>
              </div>
            </section>

            {/* ============================================================
                REGIONAL DISTRIBUTION
            ============================================================ */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

              <SectionHeader
                eyebrow="Regional Analysis"
                title="Water Source Distribution by Region"
                description="Regional Water Source distribution within the current public report scope."
              />

              {regions.length ? (
                <>
                  <div className="mt-5 h-[340px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >
                      <BarChart
                        data={
                          regions
                        }
                        margin={{
                          top: 10,
                          right: 10,
                          left: -10,
                          bottom: 20,
                        }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={
                            false
                          }
                        />

                        <XAxis
                          dataKey="name"
                          tick={{
                            fontSize: 11,
                          }}
                        />

                        <YAxis
                          allowDecimals={
                            false
                          }
                        />

                        <Tooltip />

                        <Bar
                          dataKey="totalWaterSources"
                          name="Total Water Sources"
                          fill="#087EBA"
                          radius={[
                            7,
                            7,
                            0,
                            0,
                          ]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">

                    <table className="min-w-full divide-y divide-slate-200 text-sm">

                      <thead className="bg-slate-50">
                        <tr>
                          {[
                            "Region",
                            "Total",
                            "Boreholes",
                            "Shallow Wells",
                            "Barkads",
                            "Water Pans",
                            "Water Kiosks",
                          ].map(
                            (
                              heading,
                            ) => (
                              <th
                                key={
                                  heading
                                }
                                className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-wide text-slate-500"
                              >
                                {
                                  heading
                                }
                              </th>
                            ),
                          )}
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100 bg-white">

                        {regions.map(
                          (
                            row,
                            index,
                          ) => (
                            <tr
                              key={`${row.name}-${index}`}
                              className="hover:bg-slate-50"
                            >
                              <td className="px-4 py-3 font-bold text-slate-800">
                                {row.name ||
                                  "Unknown"}
                              </td>

                              <td className="px-4 py-3 font-bold">
                                {number(
                                  row.totalWaterSources ||
                                    row.total ||
                                    row.count,
                                )}
                              </td>

                              <td className="px-4 py-3">
                                {number(
                                  row.boreholes,
                                )}
                              </td>

                              <td className="px-4 py-3">
                                {number(
                                  row.shallowWells,
                                )}
                              </td>

                              <td className="px-4 py-3">
                                {number(
                                  row.barkads,
                                )}
                              </td>

                              <td className="px-4 py-3">
                                {number(
                                  row.waterPans,
                                )}
                              </td>

                              <td className="px-4 py-3">
                                {number(
                                  row.waterKiosks,
                                )}
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div className="mt-5 rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-500">
                  No regional report data available.
                </div>
              )}
            </section>

            {/* ============================================================
                HISTORICAL STATUS
            ============================================================ */}

            <ChartCard
              title="Historical Assessment Status"
              description="Operational statuses recorded across all historical assessments in the selected scope."
            >
              <SimpleBarChart
                data={
                  historyStatusData
                }
              />
            </ChartCard>
          </div>
        )}

        {/* ================================================================
            RISK & RESILIENCE
        ================================================================ */}

        {activeTab ===
          "risk" && (
          <div className="mt-6 space-y-6">

            <SectionHeader
              eyebrow="El Niño Resilience"
              title="Flood & Risk Exposure Analysis"
              description="Current flood exposure, access risk, contamination risk, structural condition and alternative Water Source availability."
            />

            <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">

              <ChartCard title="Current Flood Exposure">
                <SimpleBarChart
                  data={
                    floodExposureData
                  }
                />
              </ChartCard>

              <ChartCard title="Access Risk">
                <SimpleBarChart
                  data={
                    accessRiskData
                  }
                />
              </ChartCard>

              <ChartCard title="Contamination Risk">
                <SimpleBarChart
                  data={
                    contaminationData
                  }
                />
              </ChartCard>

              <ChartCard title="Structural / Protection Condition">
                <SimpleBarChart
                  data={
                    structuralData
                  }
                />
              </ChartCard>

              <ChartCard title="Alternative Water Source Availability">
                <DonutChart
                  data={
                    alternativeData
                  }
                />
              </ChartCard>

              <ChartCard title="Overall Current Risk">
                <DonutChart
                  data={
                    riskData
                  }
                  colorMap={
                    RISK_COLORS
                  }
                />
              </ChartCard>
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

              <SectionHeader
                eyebrow="Risk Summary"
                title="Priority Risk Indicators"
                description="Current Water Sources requiring increased monitoring and intervention."
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                <MetricCard
                  label="Critical Risk"
                  value={number(
                    criticalRisk,
                  )}
                  tone="red"
                />

                <MetricCard
                  label="High Risk"
                  value={number(
                    highRisk,
                  )}
                  tone="orange"
                />

                <MetricCard
                  label="Moderate Risk"
                  value={number(
                    current
                      .riskCategories
                      ?.MODERATE ||
                      summary
                        .moderateRiskSources,
                  )}
                  tone="amber"
                />

                <MetricCard
                  label="Low Risk"
                  value={number(
                    current
                      .riskCategories
                      ?.LOW ||
                      summary
                        .lowRiskSources,
                  )}
                  tone="green"
                />
              </div>
            </section>
          </div>
        )}

        {/* ================================================================
            ACTIONS & MITIGATION
        ================================================================ */}

        {activeTab ===
          "actions" && (
          <div className="mt-6 space-y-6">

            <SectionHeader
              eyebrow="Mitigation Management"
              title="Action Plan Monitoring"
              description="Current action priorities, mitigation status and estimated intervention requirements."
            />

            <div className="grid gap-5 lg:grid-cols-2">

              <ChartCard title="Action Priority">
                <DonutChart
                  data={
                    priorityData
                  }
                />
              </ChartCard>

              <ChartCard title="Action Status">
                <SimpleBarChart
                  data={
                    actionStatusData
                  }
                />
              </ChartCard>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              <MetricCard
                label="Urgent Actions"
                value={number(
                  urgentActions,
                )}
                tone="red"
              />

              <MetricCard
                label="High Priority"
                value={number(
                  highPriority,
                )}
                tone="orange"
              />

              <MetricCard
                label="Open Actions"
                value={number(
                  openActions,
                )}
                tone="amber"
              />

              <MetricCard
                label="Estimated Cost"
                value={money(
                  summary
                    .estimatedCostUSD,
                )}
                tone="violet"
              />
            </div>
          </div>
        )}

        {/* ================================================================
            ASSESSMENT RECORDS
        ================================================================ */}

        {activeTab ===
          "assessments" && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <SectionHeader
              eyebrow="Assessment Records"
              title="Recent Public Assessments"
              description="Recent public-safe Water Source assessments matching the current report scope."
            />

            {recent.length ? (
              <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">

                <table className="min-w-[1300px] w-full divide-y divide-slate-200 text-sm">

                  <thead className="bg-slate-50">

                    <tr>
                      {[
                        "Date",
                        "Code",
                        "Water Source",
                        "Region",
                        "District",
                        "Type",
                        "Status",
                        "Water Quality",
                        "Chlorination",
                        "Flood Exposure",
                        "Risk",
                        "Score",
                        "Priority",
                        "Action Status",
                      ].map(
                        (
                          heading,
                        ) => (
                          <th
                            key={
                              heading
                            }
                            className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-wide text-slate-500"
                          >
                            {
                              heading
                            }
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 bg-white">

                    {recent.map(
                      (
                        item,
                        index,
                      ) => {
                        const source =
                          item.source ||
                          {};

                        return (
                          <tr
                            key={`${source.code || "source"}-${item.assessmentDate || index}-${index}`}
                            className="hover:bg-slate-50"
                          >
                            <td className="px-4 py-3 whitespace-nowrap">
                              {dateLabel(
                                item.assessmentDate,
                              )}
                            </td>

                            <td className="px-4 py-3 font-mono text-xs font-bold text-[#087EBA]">
                              {source.code ||
                                "—"}
                            </td>

                            <td className="px-4 py-3 font-bold text-slate-800">
                              {source.name ||
                                source.village ||
                                "—"}
                            </td>

                            <td className="px-4 py-3">
                              {source.region ||
                                "—"}
                            </td>

                            <td className="px-4 py-3">
                              {source.district ||
                                "—"}
                            </td>

                            <td className="px-4 py-3">
                              {source.type ||
                                "—"}
                            </td>

                            <td className="px-4 py-3">
                              <Badge
                                value={
                                  item.status
                                }
                              />
                            </td>

                            <td className="px-4 py-3">
                              {item.waterQuality
                                ? enumLabel(
                                    cleanEnumKey(
                                      item.waterQuality,
                                    ),
                                  )
                                : "—"}
                            </td>

                            <td className="px-4 py-3">
                              {item.chlorinationStatus
                                ? enumLabel(
                                    cleanEnumKey(
                                      item.chlorinationStatus,
                                    ),
                                  )
                                : "—"}
                            </td>

                            <td className="px-4 py-3">
                              <Badge
                                value={
                                  item.currentFloodExposure
                                }
                              />
                            </td>

                            <td className="px-4 py-3">
                              <Badge
                                value={
                                  item.riskCategory
                                }
                              />
                            </td>

                            <td className="px-4 py-3 font-black text-slate-800">
                              {item.riskScore ??
                                "—"}
                            </td>

                            <td className="px-4 py-3">
                              <Badge
                                value={
                                  item.actionPriority
                                }
                              />
                            </td>

                            <td className="px-4 py-3">
                              <Badge
                                value={
                                  item.actionStatus
                                }
                              />
                            </td>
                          </tr>
                        );
                      },
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-500">
                No public assessment records match the selected report filters.
              </div>
            )}
          </section>
        )}

        {/* ================================================================
            PUBLIC NOTICE
        ================================================================ */}

        <section className="mt-7 rounded-2xl border border-sky-200 bg-sky-50 p-5">

          <p className="font-black text-[#002B5C]">
            Public Information Notice
          </p>

          <p className="mt-1 text-sm leading-6 text-slate-600">
            This report presents public-safe Water Source Registry and assessment information. Assessor identities, staff contacts, internal notes, uploaded evidence, audit records and other restricted administrative information are excluded.
          </p>
        </section>

        {/* ================================================================
            FOOTER
        ================================================================ */}

        <footer className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-xs leading-5 text-slate-500 shadow-sm">

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="font-black text-[#002B5C]">
                Ministry of Energy & Water Resources — Jubaland State
              </p>

              <p>
                Public El Niño Water Source & Assessment Intelligence Report
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p>
                Latest assessment:
              </p>

              <p className="font-bold text-slate-700">
                {dateLabel(
                  summary
                    .latestAssessment,
                )}
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* ================================================================
          PRINT
      ================================================================ */}

      <style>
        {`
          @media print {
            body {
              background: white !important;
            }

            header,
            nav,
            button {
              display: none !important;
            }

            .shadow,
            .shadow-sm,
            .shadow-xl {
              box-shadow: none !important;
            }

            .rounded-3xl,
            .rounded-2xl,
            .rounded-xl {
              break-inside: avoid;
            }
          }
        `}
      </style>
    </div>
  );
}
// import {
//   Link,
//   useNavigate,
// } from "react-router-dom";

// import {
//   useMemo,
// } from "react";

// import {
//   clearAuth,
//   getCurrentUser,
// } from "../lib/auth";

// import {
//   waterRegistryApi as api,
// } from "../services/waterRegistryApi";

// import useRequest from "../registry/useRequest";

// /*
// |--------------------------------------------------------------------------
// | DATE FORMAT
// |--------------------------------------------------------------------------
// */

// function formatDate(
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
//     undefined,
//     {
//       year: "numeric",

//       month: "short",

//       day: "numeric",
//     },
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | ENUM LABEL
// |--------------------------------------------------------------------------
// */

// function enumLabel(
//   value,
// ) {
//   if (!value) {
//     return "—";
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

// /*
// |--------------------------------------------------------------------------
// | RISK BADGE
// |--------------------------------------------------------------------------
// */

// function RiskBadge({
//   value,
// }) {
//   const styles = {
//     LOW:
//       "bg-emerald-50 text-emerald-700 ring-emerald-200",

//     MODERATE:
//       "bg-amber-50 text-amber-700 ring-amber-200",

//     HIGH:
//       "bg-orange-50 text-orange-700 ring-orange-200",

//     CRITICAL:
//       "bg-red-50 text-red-700 ring-red-200",
//   };

//   if (!value) {
//     return (
//       <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
//         Not Scored
//       </span>
//     );
//   }

//   return (
//     <span
//       className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${
//         styles[value] ||
//         "bg-slate-100 text-slate-700 ring-slate-200"
//       }`}
//     >
//       {enumLabel(
//         value,
//       )}
//     </span>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | STATUS BADGE
// |--------------------------------------------------------------------------
// */

// function StatusBadge({
//   value,
// }) {
//   if (!value) {
//     return (
//       <span className="text-slate-500">
//         —
//       </span>
//     );
//   }

//   return (
//     <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 ring-1 ring-inset ring-sky-200">
//       {enumLabel(
//         value,
//       )}
//     </span>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | SUMMARY CARD
// |--------------------------------------------------------------------------
// */

// function SummaryCard({
//   label,
//   value,
//   description,
// }) {
//   return (
//     <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

//       <p className="text-sm font-medium text-slate-500">
//         {label}
//       </p>

//       <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
//         {value}
//       </p>

//       <p className="mt-2 text-xs leading-5 text-slate-500">
//         {description}
//       </p>
//     </article>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | QUICK ACTION
// |--------------------------------------------------------------------------
// */

// function QuickAction({
//   number,
//   title,
//   description,
//   to,
// }) {
//   return (
//     <Link
//       to={to}
//       className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
//     >
//       <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sm font-bold text-[#2FA8E1] transition group-hover:bg-[#2FA8E1] group-hover:text-white">
//         {number}
//       </div>

//       <h3 className="mt-5 text-lg font-bold text-slate-900">
//         {title}
//       </h3>

//       <p className="mt-2 text-sm leading-6 text-slate-600">
//         {description}
//       </p>

//       <p className="mt-4 text-sm font-semibold text-[#2FA8E1]">
//         Open →
//       </p>
//     </Link>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | DASHBOARD
// |--------------------------------------------------------------------------
// */

// export default function StaffAssessmentDashboard() {
//   const navigate =
//     useNavigate();

//   const user =
//     getCurrentUser();

//   /*
//   |--------------------------------------------------------------------------
//   | WATER SOURCES
//   |--------------------------------------------------------------------------
//   |
//   | We only need meta.total for dashboard.
//   |
//   */

//   const sourcesRequest =
//     useRequest(
//       api.getWaterPoints,
//       [
//         {
//           page: 1,

//           limit: 1,

//           isActive:
//             true,
//         },
//       ],
//     );

//   /*
//   |--------------------------------------------------------------------------
//   | MY ASSESSMENTS
//   |--------------------------------------------------------------------------
//   |
//   | Load up to 100 of the current user's
//   | assessments for dashboard statistics.
//   |
//   */

//   const assessmentsRequest =
//     useRequest(
//       api.getMyAssessments,
//       [
//         {
//           page: 1,

//           limit: 100,
//         },
//       ],
//     );

//   const assessments =
//     assessmentsRequest
//       .data?.data ||
//     [];

//   /*
//   |--------------------------------------------------------------------------
//   | TOTAL WATER SOURCES
//   |--------------------------------------------------------------------------
//   */

//   const totalWaterSources =
//     sourcesRequest.data
//       ?.meta?.total ??
//     sourcesRequest.data
//       ?.data?.length ??
//     0;

//   /*
//   |--------------------------------------------------------------------------
//   | TOTAL MY ASSESSMENTS
//   |--------------------------------------------------------------------------
//   */

//   const totalAssessments =
//     assessmentsRequest
//       .data?.meta?.total ??
//     assessments.length;

//   /*
//   |--------------------------------------------------------------------------
//   | HIGH / CRITICAL
//   |--------------------------------------------------------------------------
//   */

//   const highRiskCount =
//     useMemo(
//       () =>
//         assessments.filter(
//           (assessment) =>
//             assessment.riskCategory ===
//               "HIGH" ||
//             assessment.riskCategory ===
//               "CRITICAL",
//         ).length,
//       [assessments],
//     );

//   /*
//   |--------------------------------------------------------------------------
//   | RECENT
//   |--------------------------------------------------------------------------
//   */

//   const recentAssessments =
//     useMemo(
//       () =>
//         assessments.slice(
//           0,
//           5,
//         ),
//       [assessments],
//     );

//   /*
//   |--------------------------------------------------------------------------
//   | LOGOUT
//   |--------------------------------------------------------------------------
//   */

//   function handleLogout() {
//     clearAuth();

//     navigate(
//       "/AdminLogin",
//       {
//         replace:
//           true,
//       },
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | LOADING / ERROR FLAGS
//   |--------------------------------------------------------------------------
//   */

//   const loading =
//     sourcesRequest.loading ||
//     assessmentsRequest.loading;

//   const error =
//     sourcesRequest.error ||
//     assessmentsRequest.error;

//   return (
//     <div className="min-h-screen bg-slate-50">

//       {/* ================================================================
//           HEADER
//       ================================================================ */}

//       <header className="border-b border-slate-200 bg-white">
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

//           <div>
//             <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2FA8E1]">
//               MOEWR Jubaland
//             </p>

//             <h1 className="mt-1 text-xl font-bold text-slate-900">
//               Water Assessment
//               Portal
//             </h1>
//           </div>

//           <div className="flex items-center gap-4">

//             <div className="hidden text-right sm:block">

//               <p className="text-sm font-semibold text-slate-900">
//                 {user?.name ||
//                   "Assessment Staff"}
//               </p>

//               <p className="text-xs text-slate-500">
//                 Water Assessor
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={
//                 handleLogout
//               }
//               className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//             >
//               Logout
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ================================================================
//           MAIN
//       ================================================================ */}

//       <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

//         {/* INTRO */}

//         <section>
//           <p className="text-sm font-semibold text-[#2FA8E1]">
//             Field Assessment
//           </p>

//           <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//             Assessment Dashboard
//           </h2>

//           <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
//             Select registered Water
//             Sources, conduct field
//             assessments, upload
//             supporting evidence, and
//             review your assessment
//             history.
//           </p>
//         </section>

//         {/* ERROR */}

//         {error && (
//           <section
//             className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4"
//             role="alert"
//           >
//             <p className="font-semibold text-red-800">
//               Dashboard data could
//               not be loaded.
//             </p>

//             <p className="mt-1 text-sm text-red-700">
//               {error.message ||
//                 "Please try again."}
//             </p>

//             <button
//               type="button"
//               onClick={() => {
//                 sourcesRequest.reload();

//                 assessmentsRequest.reload();
//               }}
//               className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white"
//             >
//               Retry
//             </button>
//           </section>
//         )}

//         {/* ================================================================
//             SUMMARY CARDS
//         ================================================================ */}

//         <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

//           <SummaryCard
//             label="My Assessments"
//             value={
//               loading
//                 ? "..."
//                 : totalAssessments
//             }
//             description="Assessments recorded using your account."
//           />

//           <SummaryCard
//             label="Water Sources"
//             value={
//               loading
//                 ? "..."
//                 : totalWaterSources
//             }
//             description="Active registered Water Sources available for assessment."
//           />

//           <SummaryCard
//             label="High / Critical"
//             value={
//               loading
//                 ? "..."
//                 : highRiskCount
//             }
//             description="High or Critical assessments in your loaded assessment history."
//           />

//           <SummaryCard
//             label="Recent Records"
//             value={
//               loading
//                 ? "..."
//                 : recentAssessments.length
//             }
//             description="Your latest assessments displayed below."
//           />
//         </section>

//         {/* ================================================================
//             QUICK ACTIONS
//         ================================================================ */}

//         <section className="mt-10">

//           <div>
//             <h2 className="text-xl font-bold text-slate-900">
//               Quick Actions
//             </h2>

//             <p className="mt-1 text-sm text-slate-500">
//               Choose what you want
//               to do.
//             </p>
//           </div>

//           <div className="mt-5 grid gap-5 md:grid-cols-3">

//             <QuickAction
//               number="01"
//               title="Water Sources"
//               description="Search registered Water Sources and select one for field assessment."
//               to="/water-assessment/sources"
//             />

//             <QuickAction
//               number="02"
//               title="New Assessment"
//               description="Start the structured 8-step Water Source assessment workflow."
//               to="/water-assessment/new"
//             />

//             <QuickAction
//               number="03"
//               title="My Assessments"
//               description="Review assessments previously recorded using your account."
//               to="/water-assessment/mine"
//             />
//           </div>
//         </section>

//         {/* ================================================================
//             RECENT ASSESSMENTS
//         ================================================================ */}

//         <section className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

//           <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">

//             <div>
//               <h2 className="text-lg font-bold text-slate-900">
//                 Recent My
//                 Assessments
//               </h2>

//               <p className="mt-1 text-sm text-slate-500">
//                 Your five latest
//                 assessment records.
//               </p>
//             </div>

//             <Link
//               to="/water-assessment/mine"
//               className="text-sm font-semibold text-[#2FA8E1]"
//             >
//               View all →
//             </Link>
//           </div>

//           {assessmentsRequest.loading ? (
//             <div className="p-8 text-center text-sm text-slate-500">
//               Loading assessments...
//             </div>
//           ) : recentAssessments.length ===
//             0 ? (
//             <div className="p-10 text-center">

//               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-400">
//                 0
//               </div>

//               <h3 className="mt-4 font-semibold text-slate-900">
//                 No assessments yet
//               </h3>

//               <p className="mt-1 text-sm text-slate-500">
//                 Your completed field
//                 assessments will
//                 appear here.
//               </p>

//               <Link
//                 to="/water-assessment/sources"
//                 className="mt-5 inline-flex rounded-xl bg-[#2FA8E1] px-4 py-2.5 text-sm font-semibold text-white"
//               >
//                 Select Water Source
//               </Link>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">

//               <table className="min-w-full divide-y divide-slate-200">

//                 <thead className="bg-slate-50">
//                   <tr>
//                     <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Water Source
//                     </th>

//                     <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Location
//                     </th>

//                     <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Date
//                     </th>

//                     <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Status
//                     </th>

//                     <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Score
//                     </th>

//                     <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Risk
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-100 bg-white">

//                   {recentAssessments.map(
//                     (
//                       assessment,
//                     ) => {
//                       const point =
//                         assessment.waterPoint ||
//                         {};

//                       return (
//                         <tr
//                           key={
//                             assessment._id
//                           }
//                           className="transition hover:bg-slate-50"
//                         >
//                           <td className="whitespace-nowrap px-5 py-4">

//                             <p className="text-sm font-bold text-slate-900">
//                               {point.waterPointCode ||
//                                 "—"}
//                             </p>

//                             <p className="mt-0.5 max-w-[220px] truncate text-xs text-slate-500">
//                               {point.waterPointName ||
//                                 enumLabel(
//                                   point.waterSourceType,
//                                 )}
//                             </p>
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-4">

//                             <p className="text-sm text-slate-700">
//                               {point.district
//                                 ?.name ||
//                                 "—"}
//                             </p>

//                             <p className="mt-0.5 text-xs text-slate-500">
//                               {point.region
//                                 ?.name ||
//                                 point.villageOrSite ||
//                                 "—"}
//                             </p>
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
//                             {formatDate(
//                               assessment.assessmentDate,
//                             )}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-4">
//                             <StatusBadge
//                               value={
//                                 assessment.status
//                               }
//                             />
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-slate-900">
//                             {assessment.riskScore ??
//                               "—"}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-4">
//                             <RiskBadge
//                               value={
//                                 assessment.riskCategory
//                               }
//                             />
//                           </td>
//                         </tr>
//                       );
//                     },
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </section>

//         {/* ================================================================
//             8-STEP WORKFLOW
//         ================================================================ */}

//         <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

//           <div>
//             <h2 className="text-lg font-bold text-slate-900">
//               Field Assessment
//               Workflow
//             </h2>

//             <p className="mt-1 text-sm text-slate-500">
//               Every new assessment
//               follows these eight
//               stages.
//             </p>
//           </div>

//           <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

//             {[
//               "Basic Information",
//               "Location & GIS",
//               "Implementation Details",
//               "Technical Details & Beneficiaries",
//               "Flood Risk Assessment",
//               "Risk Scoring",
//               "Mitigation & Action Plan",
//               "Review & Save",
//             ].map(
//               (
//                 item,
//                 index,
//               ) => (
//                 <div
//                   key={
//                     item
//                   }
//                   className="rounded-xl border border-slate-200 bg-slate-50 p-4"
//                 >
//                   <p className="text-xs font-bold uppercase tracking-wide text-[#2FA8E1]">
//                     Step{" "}
//                     {index +
//                       1}
//                   </p>

//                   <p className="mt-2 text-sm font-semibold leading-5 text-slate-800">
//                     {item}
//                   </p>
//                 </div>
//               ),
//             )}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

// // import {
// //   useEffect,
// //   useMemo,
// //   useState,
// // } from "react";

// // import {
// //   Link,
// // } from "react-router-dom";

// // import { waterRegistryApi as api } from "../services/waterRegistryApi";

// // import AssessmentLayout from "./AssessmentLayout";

// // /* ==========================================================================
// //    HELPERS
// // ========================================================================== */

// // function safeArray(value) {
// //   return Array.isArray(value)
// //     ? value
// //     : [];
// // }

// // function enumLabel(value) {
// //   if (!value) {
// //     return "—";
// //   }

// //   return String(value)
// //     .toLowerCase()
// //     .split("_")
// //     .map(
// //       (part) =>
// //         part.charAt(0).toUpperCase() +
// //         part.slice(1),
// //     )
// //     .join(" ");
// // }

// // function formatDate(value) {
// //   if (!value) {
// //     return "—";
// //   }

// //   const date =
// //     new Date(value);

// //   if (
// //     Number.isNaN(
// //       date.getTime(),
// //     )
// //   ) {
// //     return "—";
// //   }

// //   return date.toLocaleDateString(
// //     undefined,
// //     {
// //       year: "numeric",
// //       month: "short",
// //       day: "numeric",
// //     },
// //   );
// // }

// // /* ==========================================================================
// //    STAT CARD
// // ========================================================================== */

// // function StatCard({
// //   label,
// //   value,
// //   description,
// //   icon,
// //   tone = "blue",
// // }) {
// //   const tones = {
// //     blue: {
// //       icon:
// //         "bg-sky-50 text-sky-600",
// //       line: "bg-sky-500",
// //     },

// //     orange: {
// //       icon:
// //         "bg-orange-50 text-orange-600",
// //       line: "bg-orange-500",
// //     },

// //     red: {
// //       icon:
// //         "bg-red-50 text-red-600",
// //       line: "bg-red-500",
// //     },

// //     emerald: {
// //       icon:
// //         "bg-emerald-50 text-emerald-600",
// //       line: "bg-emerald-500",
// //     },
// //   };

// //   const style =
// //     tones[tone] ||
// //     tones.blue;

// //   return (
// //     <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

// //       <div
// //         className={`absolute inset-x-0 top-0 h-1 ${style.line}`}
// //       />

// //       <div className="flex items-start justify-between gap-4">

// //         <div>
// //           <p className="text-sm font-semibold text-slate-500">
// //             {label}
// //           </p>

// //           <p className="mt-2 text-3xl font-black tracking-tight text-slate-900">
// //             {value}
// //           </p>
// //         </div>

// //         <div
// //           className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
// //         >
// //           <i
// //             className={`fa-solid ${icon}`}
// //           />
// //         </div>
// //       </div>

// //       <p className="mt-4 text-xs leading-5 text-slate-500">
// //         {description}
// //       </p>
// //     </article>
// //   );
// // }

// // /* ==========================================================================
// //    QUICK ACTION
// // ========================================================================== */

// // function QuickAction({
// //   to,
// //   icon,
// //   title,
// //   description,
// // }) {
// //   return (
// //     <Link
// //       to={to}
// //       className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
// //     >
// //       <div className="flex items-start gap-4">

// //         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#087EBA] transition group-hover:bg-[#087EBA] group-hover:text-white">
// //           <i
// //             className={`fa-solid ${icon}`}
// //           />
// //         </div>

// //         <div className="min-w-0 flex-1">

// //           <div className="flex items-center justify-between gap-3">

// //             <h3 className="font-bold text-slate-900">
// //               {title}
// //             </h3>

// //             <i className="fa-solid fa-arrow-right text-xs text-slate-300 transition group-hover:translate-x-1 group-hover:text-[#087EBA]" />
// //           </div>

// //           <p className="mt-2 text-sm leading-6 text-slate-500">
// //             {description}
// //           </p>
// //         </div>
// //       </div>
// //     </Link>
// //   );
// // }

// // /* ==========================================================================
// //    RISK BADGE
// // ========================================================================== */

// // function RiskBadge({
// //   value,
// // }) {
// //   const styles = {
// //     LOW:
// //       "border-emerald-200 bg-emerald-50 text-emerald-700",

// //     MODERATE:
// //       "border-amber-200 bg-amber-50 text-amber-700",

// //     HIGH:
// //       "border-orange-200 bg-orange-50 text-orange-700",

// //     CRITICAL:
// //       "border-red-200 bg-red-50 text-red-700",
// //   };

// //   if (!value) {
// //     return (
// //       <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-500">
// //         Not Scored
// //       </span>
// //     );
// //   }

// //   return (
// //     <span
// //       className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${
// //         styles[value] ||
// //         "border-slate-200 bg-slate-50 text-slate-600"
// //       }`}
// //     >
// //       {enumLabel(value)}
// //     </span>
// //   );
// // }

// // /* ==========================================================================
// //    STATUS BADGE
// // ========================================================================== */

// // function StatusBadge({
// //   value,
// // }) {
// //   const styles = {
// //     FUNCTIONAL:
// //       "bg-emerald-50 text-emerald-700",

// //     PARTIALLY_FUNCTIONAL:
// //       "bg-amber-50 text-amber-700",

// //     NON_FUNCTIONAL:
// //       "bg-red-50 text-red-700",

// //     UNDER_MAINTENANCE:
// //       "bg-sky-50 text-sky-700",

// //     ABANDONED:
// //       "bg-slate-100 text-slate-600",
// //   };

// //   if (!value) {
// //     return "—";
// //   }

// //   return (
// //     <span
// //       className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
// //         styles[value] ||
// //         "bg-slate-100 text-slate-600"
// //       }`}
// //     >
// //       {enumLabel(value)}
// //     </span>
// //   );
// // }

// // /* ==========================================================================
// //    WORKFLOW
// // ========================================================================== */

// // const WORKFLOW = [
// //   {
// //     step: 1,
// //     title:
// //       "Basic Information",
// //   },
// //   {
// //     step: 2,
// //     title:
// //       "Location & GIS",
// //   },
// //   {
// //     step: 3,
// //     title:
// //       "Implementation Details",
// //   },
// //   {
// //     step: 4,
// //     title:
// //       "Technical Details & Beneficiaries",
// //   },
// //   {
// //     step: 5,
// //     title:
// //       "Flood Risk Assessment",
// //   },
// //   {
// //     step: 6,
// //     title:
// //       "Risk Scoring",
// //   },
// //   {
// //     step: 7,
// //     title:
// //       "Mitigation & Action Plan",
// //   },
// //   {
// //     step: 8,
// //     title:
// //       "Review & Save",
// //   },
// // ];

// // /* ==========================================================================
// //    PAGE
// // ========================================================================== */

// // export default function StaffAssessmentDashboard() {
// //   const [
// //     assessments,
// //     setAssessments,
// //   ] = useState([]);

// //   const [
// //     totalAssessments,
// //     setTotalAssessments,
// //   ] = useState(0);

// //   const [
// //     loading,
// //     setLoading,
// //   ] = useState(true);

// //   const [
// //     error,
// //     setError,
// //   ] = useState("");

// //   const [
// //     revision,
// //     setRevision,
// //   ] = useState(0);

// //   /* ==========================================================================
// //      LOAD MY ASSESSMENTS

// //      No Water Source count request is made here because
// //      the dashboard no longer displays "53 Water Sources".
// //   ========================================================================== */

// //   useEffect(() => {
// //     const controller =
// //       new AbortController();

// //     let active = true;

// //     async function load() {
// //       setLoading(true);
// //       setError("");

// //       try {
// //         const response =
// //           await api.getMyAssessments(
// //             {
// //               page: 1,
// //               limit: 100,
// //             },
// //             controller.signal,
// //           );

// //         if (!active) {
// //           return;
// //         }

// //         const data =
// //           response?.data ||
// //           [];

// //         const records =
// //           safeArray(data);

// //         const meta =
// //           response?.meta ||
// //           {};

// //         setAssessments(
// //           records,
// //         );

// //         setTotalAssessments(
// //           Number(
// //             meta.total ??
// //               records.length,
// //           ),
// //         );
// //       } catch (loadError) {
// //         if (
// //           !active ||
// //           controller.signal
// //             .aborted
// //         ) {
// //           return;
// //         }

// //         setError(
// //           loadError?.message ||
// //             "Unable to load assessment dashboard.",
// //         );

// //         setAssessments([]);
// //         setTotalAssessments(0);
// //       } finally {
// //         if (active) {
// //           setLoading(false);
// //         }
// //       }
// //     }

// //     load();

// //     return () => {
// //       active = false;

// //       controller.abort();
// //     };
// //   }, [revision]);

// //   /* ==========================================================================
// //      SUMMARY
// //   ========================================================================== */

// //   const summary =
// //     useMemo(() => {
// //       let high = 0;
// //       let critical = 0;

// //       assessments.forEach(
// //         (assessment) => {
// //           if (
// //             assessment.riskCategory ===
// //             "HIGH"
// //           ) {
// //             high += 1;
// //           }

// //           if (
// //             assessment.riskCategory ===
// //             "CRITICAL"
// //           ) {
// //             critical += 1;
// //           }
// //         },
// //       );

// //       return {
// //         high,
// //         critical,
// //       };
// //     }, [assessments]);

// //   /* ==========================================================================
// //      RECENT
// //   ========================================================================== */

// //   const recent =
// //     useMemo(
// //       () =>
// //         [...assessments]
// //           .sort(
// //             (a, b) =>
// //               new Date(
// //                 b.assessmentDate ||
// //                   b.createdAt ||
// //                   0,
// //               ).getTime() -
// //               new Date(
// //                 a.assessmentDate ||
// //                   a.createdAt ||
// //                   0,
// //               ).getTime(),
// //           )
// //           .slice(0, 5),
// //       [assessments],
// //     );

// //   /* ==========================================================================
// //      UI
// //   ========================================================================== */

// //   return (
// //     <AssessmentLayout>

// //       <div className="mx-auto max-w-[1450px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">

// //         {/* ================================================================
// //             PAGE HEADER
// //         ================================================================ */}

// //         <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">

// //           <div>
// //             <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5">

// //               <span className="h-2 w-2 rounded-full bg-[#2FA8E1]" />

// //               <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#087EBA]">
// //                 Field Assessment
// //               </span>
// //             </div>

// //             <h2 className="mt-4 text-3xl font-black tracking-tight text-[#002B5C] sm:text-4xl">
// //               Assessment Dashboard
// //             </h2>

// //             <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
// //               Conduct Water Source assessments, review risk classifications,
// //               upload evidence and monitor your assessment history.
// //             </p>
// //           </div>

// //           <div className="flex flex-wrap gap-2">

// //             <Link
// //               to="/water-assessment/mine"
// //               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-[#087EBA]"
// //             >
// //               <i className="fa-solid fa-clock-rotate-left text-xs" />
// //               My Assessments
// //             </Link>

// //             <Link
// //               to="/water-assessment/sources"
// //               className="inline-flex items-center gap-2 rounded-xl bg-[#087EBA] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#076b9f]"
// //             >
// //               <i className="fa-solid fa-plus text-xs" />
// //               Start Assessment
// //             </Link>
// //           </div>
// //         </div>

// //         {/* ================================================================
// //             ERROR
// //         ================================================================ */}

// //         {error && (
// //           <div
// //             className="mt-7 flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between"
// //             role="alert"
// //           >
// //             <div>
// //               <p className="font-bold text-red-800">
// //                 Dashboard data could not be loaded.
// //               </p>

// //               <p className="mt-1 text-sm text-red-600">
// //                 {error}
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={() =>
// //                 setRevision(
// //                   (current) =>
// //                     current + 1,
// //                 )
// //               }
// //               className="w-fit rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white"
// //             >
// //               Try Again
// //             </button>
// //           </div>
// //         )}

// //         {/* ================================================================
// //             STATISTICS

// //             Water Sources count intentionally removed.
// //         ================================================================ */}

// //         <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

// //           <StatCard
// //             label="My Assessments"
// //             value={
// //               loading
// //                 ? "..."
// //                 : totalAssessments
// //             }
// //             description="Assessment records created through your staff account."
// //             icon="fa-clipboard-list"
// //             tone="blue"
// //           />

// //           <StatCard
// //             label="High Risk"
// //             value={
// //               loading
// //                 ? "..."
// //                 : summary.high
// //             }
// //             description="High-risk assessments among your loaded assessment records."
// //             icon="fa-triangle-exclamation"
// //             tone="orange"
// //           />

// //           <StatCard
// //             label="Critical Risk"
// //             value={
// //               loading
// //                 ? "..."
// //                 : summary.critical
// //             }
// //             description="Critical-risk assessments requiring close attention."
// //             icon="fa-circle-exclamation"
// //             tone="red"
// //           />

// //           <StatCard
// //             label="Recent Assessments"
// //             value={
// //               loading
// //                 ? "..."
// //                 : recent.length
// //             }
// //             description="Your latest assessment records displayed on this dashboard."
// //             icon="fa-clock-rotate-left"
// //             tone="emerald"
// //           />
// //         </section>

// //         {/* ================================================================
// //             QUICK ACTIONS
// //         ================================================================ */}

// //         <section className="mt-9">

// //           <div>
// //             <p className="text-xs font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
// //               Quick Actions
// //             </p>

// //             <h3 className="mt-1 text-xl font-black text-slate-900">
// //               What would you like to do?
// //             </h3>
// //           </div>

// //           <div className="mt-5 grid gap-4 md:grid-cols-3">

// //             <QuickAction
// //               to="/water-assessment/sources"
// //               icon="fa-droplet"
// //               title="Water Sources"
// //               description="Search the Water Source Registry and select a source for field assessment."
// //             />

// //             <QuickAction
// //               to="/water-assessment/sources"
// //               icon="fa-clipboard-check"
// //               title="New Assessment"
// //               description="Select a registered Water Source and begin the structured 8-step assessment."
// //             />

// //             <QuickAction
// //               to="/water-assessment/mine"
// //               icon="fa-clock-rotate-left"
// //               title="My Assessments"
// //               description="Review assessments previously recorded using your authenticated account."
// //             />
// //           </div>
// //         </section>

// //         {/* ================================================================
// //             RECENT ASSESSMENTS
// //         ================================================================ */}

// //         <section className="mt-9 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

// //           <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

// //             <div>
// //               <p className="text-xs font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
// //                 History
// //               </p>

// //               <h3 className="mt-1 text-lg font-black text-slate-900">
// //                 Recent My Assessments
// //               </h3>

// //               <p className="mt-1 text-xs text-slate-500">
// //                 Your latest Water Source assessment records.
// //               </p>
// //             </div>

// //             <Link
// //               to="/water-assessment/mine"
// //               className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#087EBA]"
// //             >
// //               View all
// //               <i className="fa-solid fa-arrow-right text-xs" />
// //             </Link>
// //           </div>

// //           {loading ? (
// //             <div className="space-y-3 p-6">

// //               {Array.from({
// //                 length: 3,
// //               }).map(
// //                 (_, index) => (
// //                   <div
// //                     key={index}
// //                     className="h-14 animate-pulse rounded-xl bg-slate-100"
// //                   />
// //                 ),
// //               )}
// //             </div>
// //           ) : recent.length === 0 ? (
// //             <div className="px-6 py-12 text-center">

// //               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-50 text-[#2FA8E1]">
// //                 <i className="fa-solid fa-clipboard-list text-lg" />
// //               </div>

// //               <h4 className="mt-4 font-bold text-slate-900">
// //                 No assessments yet
// //               </h4>

// //               <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
// //                 Once you complete a Water Source field assessment, it will appear here.
// //               </p>

// //               <Link
// //                 to="/water-assessment/sources"
// //                 className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#087EBA] px-4 py-2.5 text-sm font-bold text-white"
// //               >
// //                 <i className="fa-solid fa-droplet text-xs" />
// //                 Select Water Source
// //               </Link>
// //             </div>
// //           ) : (
// //             <div className="overflow-x-auto">

// //               <table className="w-full min-w-[900px]">

// //                 <thead className="bg-slate-50">
// //                   <tr>
// //                     <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
// //                       Water Source
// //                     </th>

// //                     <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
// //                       Assessment Date
// //                     </th>

// //                     <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
// //                       Status
// //                     </th>

// //                     <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
// //                       Risk Score
// //                     </th>

// //                     <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
// //                       Risk
// //                     </th>

// //                     <th className="px-6 py-3 text-right text-[10px] font-black uppercase tracking-wider text-slate-400">
// //                       Details
// //                     </th>
// //                   </tr>
// //                 </thead>

// //                 <tbody className="divide-y divide-slate-100">

// //                   {recent.map(
// //                     (assessment) => {
// //                       const point =
// //                         assessment.waterPoint ||
// //                         {};

// //                       return (
// //                         <tr
// //                           key={assessment._id}
// //                           className="transition hover:bg-slate-50/70"
// //                         >
// //                           <td className="px-6 py-4">

// //                             <p className="text-sm font-black text-slate-900">
// //                               {point.waterPointCode ||
// //                                 "—"}
// //                             </p>

// //                             <p className="mt-1 max-w-[240px] truncate text-xs text-slate-500">
// //                               {point.waterPointName ||
// //                                 point.villageOrSite ||
// //                                 enumLabel(
// //                                   point.waterSourceType,
// //                                 )}
// //                             </p>
// //                           </td>

// //                           <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-slate-600">
// //                             {formatDate(
// //                               assessment.assessmentDate,
// //                             )}
// //                           </td>

// //                           <td className="px-6 py-4">
// //                             <StatusBadge
// //                               value={assessment.status}
// //                             />
// //                           </td>

// //                           <td className="px-6 py-4">
// //                             <span className="text-lg font-black text-slate-900">
// //                               {assessment.riskScore ??
// //                                 "—"}
// //                             </span>
// //                           </td>

// //                           <td className="px-6 py-4">
// //                             <RiskBadge
// //                               value={assessment.riskCategory}
// //                             />
// //                           </td>

// //                           <td className="px-6 py-4 text-right">

// //                             <Link
// //                               to={`/water-assessment/assessment/${assessment._id}`}
// //                               className="inline-flex rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-sky-200 hover:text-[#087EBA]"
// //                             >
// //                               View Details
// //                             </Link>
// //                           </td>
// //                         </tr>
// //                       );
// //                     },
// //                   )}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </section>

// //         {/* ================================================================
// //             WORKFLOW
// //         ================================================================ */}

// //         <section className="mt-9 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

// //           <div>
// //             <p className="text-xs font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
// //               Standard Process
// //             </p>

// //             <h3 className="mt-1 text-lg font-black text-slate-900">
// //               Field Assessment Workflow
// //             </h3>

// //             <p className="mt-1 text-sm text-slate-500">
// //               Every new Water Source assessment follows these eight structured stages.
// //             </p>
// //           </div>

// //           <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

// //             {WORKFLOW.map(
// //               (item) => (
// //                 <article
// //                   key={item.step}
// //                   className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-sky-200 hover:bg-sky-50/40"
// //                 >
// //                   <div className="flex items-center gap-3">

// //                     <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-black text-[#087EBA] shadow-sm">
// //                       {item.step}
// //                     </span>

// //                     <p className="text-[10px] font-black uppercase tracking-wider text-[#2FA8E1]">
// //                       Step {item.step}
// //                     </p>
// //                   </div>

// //                   <h4 className="mt-3 text-sm font-bold leading-5 text-slate-800">
// //                     {item.title}
// //                   </h4>
// //                 </article>
// //               ),
// //             )}
// //           </div>
// //         </section>

// //         {/* BOTTOM SPACING */}

// //         <div className="h-8" />
// //       </div>
// //     </AssessmentLayout>
// //   );
// // }




import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { waterRegistryApi as api } from "../services/waterRegistryApi";

/* ==========================================================================
   HELPERS
========================================================================== */

function enumLabel(value) {
  if (!value) return "—";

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

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString(
    undefined,
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );
}

function extractRecords(response) {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (
    Array.isArray(
      response?.data?.data,
    )
  ) {
    return response.data.data;
  }

  return [];
}

function extractMeta(response) {
  return (
    response?.meta ||
    response?.data?.meta ||
    {}
  );
}

function getWaterPoint(assessment) {
  return (
    assessment?.waterPoint ||
    assessment?.waterSource ||
    {}
  );
}

function getWaterSourceType(
  assessment,
) {
  const point =
    getWaterPoint(assessment);

  return (
    point.waterSourceType ||
    point.type ||
    "UNKNOWN"
  );
}

function getWaterSourceName(
  assessment,
) {
  const point =
    getWaterPoint(assessment);

  return (
    point.waterPointName ||
    point.name ||
    point.villageOrSite ||
    enumLabel(
      point.waterSourceType,
    ) ||
    "Water Source"
  );
}

/* ==========================================================================
   STAT CARD
========================================================================== */

function StatCard({
  label,
  value,
  description,
  icon,
  tone,
}) {
  const tones = {
    blue: {
      line: "bg-[#2FA8E1]",
      icon:
        "bg-sky-50 text-[#087EBA]",
    },

    green: {
      line: "bg-emerald-500",
      icon:
        "bg-emerald-50 text-emerald-600",
    },

    amber: {
      line: "bg-amber-500",
      icon:
        "bg-amber-50 text-amber-600",
    },

    orange: {
      line: "bg-orange-500",
      icon:
        "bg-orange-50 text-orange-600",
    },

    red: {
      line: "bg-red-500",
      icon:
        "bg-red-50 text-red-600",
    },
  };

  const style =
    tones[tone] || tones.blue;

  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

      <div
        className={`absolute inset-x-0 top-0 h-1 ${style.line}`}
      />

      <div className="flex items-start justify-between gap-4">

        <div>
          <p className="text-sm font-semibold text-slate-500">
            {label}
          </p>

          <p className="mt-2 text-3xl font-black tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
        >
          <i
            className={`fa-solid ${icon}`}
          />
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        {description}
      </p>
    </article>
  );
}

/* ==========================================================================
   CHART CARD
========================================================================== */

function ChartCard({
  eyebrow,
  title,
  description,
  data,
  empty,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

      <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#2FA8E1]">
          {eyebrow}
        </p>

        <h3 className="mt-1 text-lg font-black text-slate-900">
          {title}
        </h3>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>

      <div className="p-4 sm:p-6">

        {empty ? (
          <div className="flex h-[290px] flex-col items-center justify-center text-center">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <i className="fa-solid fa-chart-column" />
            </div>

            <p className="mt-4 text-sm font-bold text-slate-700">
              No assessment data yet
            </p>

            <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
              The chart will update automatically when you create assessments.
            </p>
          </div>
        ) : (
          <div className="h-[290px] w-full">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={data}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 5,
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
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  cursor={{
                    fill:
                      "rgba(148,163,184,0.08)",
                  }}
                  contentStyle={{
                    borderRadius:
                      "12px",
                    border:
                      "1px solid #e2e8f0",
                  }}
                />

                <Bar
                  dataKey="value"
                  name="Assessments"
                  fill="#087EBA"
                  radius={[
                    7,
                    7,
                    0,
                    0,
                  ]}
                  maxBarSize={58}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   RISK BADGE
========================================================================== */

function RiskBadge({
  value,
}) {
  const styles = {
    LOW:
      "border-emerald-200 bg-emerald-50 text-emerald-700",

    MODERATE:
      "border-amber-200 bg-amber-50 text-amber-700",

    HIGH:
      "border-orange-200 bg-orange-50 text-orange-700",

    CRITICAL:
      "border-red-200 bg-red-50 text-red-700",
  };

  if (!value) {
    return (
      <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-500">
        Not Scored
      </span>
    );
  }

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${
        styles[value] ||
        "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   STATUS BADGE
========================================================================== */

function StatusBadge({
  value,
}) {
  const styles = {
    FUNCTIONAL:
      "bg-emerald-50 text-emerald-700",

    PARTIALLY_FUNCTIONAL:
      "bg-amber-50 text-amber-700",

    NON_FUNCTIONAL:
      "bg-red-50 text-red-700",

    UNDER_MAINTENANCE:
      "bg-sky-50 text-sky-700",

    ABANDONED:
      "bg-slate-100 text-slate-600",

    UNKNOWN:
      "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[value] ||
        "bg-slate-100 text-slate-600"
      }`}
    >
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   WORKFLOW
========================================================================== */

const WORKFLOW = [
  {
    step: 1,
    title:
      "Basic Information",
  },
  {
    step: 2,
    title:
      "Location & GIS",
  },
  {
    step: 3,
    title:
      "Implementation Details",
  },
  {
    step: 4,
    title:
      "Technical Details & Beneficiaries",
  },
  {
    step: 5,
    title:
      "Flood Risk Assessment",
  },
  {
    step: 6,
    title:
      "Risk Scoring",
  },
  {
    step: 7,
    title:
      "Mitigation & Action Plan",
  },
  {
    step: 8,
    title:
      "Review & Save",
  },
];

/* ==========================================================================
   DASHBOARD
========================================================================== */

export default function StaffAssessmentDashboard() {
  const [
    assessments,
    setAssessments,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  const [
    revision,
    setRevision,
  ] = useState(0);

  /* ==========================================================================
     LOAD ONLY LOGGED-IN USER'S ASSESSMENTS
  ========================================================================== */

  useEffect(() => {
    const controller =
      new AbortController();

    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        /*
         * IMPORTANT:
         * This endpoint returns assessments
         * belonging to the authenticated user.
         *
         * It does NOT load every assessor's records.
         */

        const firstResponse =
          await api.getMyAssessments(
            {
              page: 1,
              limit: 100,
            },
            controller.signal,
          );

        if (!active) return;

        let allRecords =
          extractRecords(
            firstResponse,
          );

        const firstMeta =
          extractMeta(
            firstResponse,
          );

        const totalPages =
          Number(
            firstMeta.pages ||
              firstMeta.totalPages ||
              1,
          );

        /*
         * If the assessor has more than 100
         * assessments, load the remaining pages
         * so analytics represent all of that
         * assessor's records.
         */

        if (totalPages > 1) {
          for (
            let page = 2;
            page <= totalPages;
            page += 1
          ) {
            const response =
              await api.getMyAssessments(
                {
                  page,
                  limit: 100,
                },
                controller.signal,
              );

            if (!active) {
              return;
            }

            allRecords = [
              ...allRecords,
              ...extractRecords(
                response,
              ),
            ];
          }
        }

        /*
         * Defensive duplicate protection.
         */

        const unique =
          Array.from(
            new Map(
              allRecords.map(
                (item) => [
                  item._id,
                  item,
                ],
              ),
            ).values(),
          );

        setAssessments(
          unique,
        );
      } catch (loadError) {
        if (
          !active ||
          controller.signal.aborted
        ) {
          return;
        }

        console.error(
          "Assessment dashboard error:",
          loadError,
        );

        setAssessments([]);

        setError(
          loadError?.message ||
            "Unable to load your assessment dashboard.",
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;

      controller.abort();
    };
  }, [revision]);

  /* ==========================================================================
     RISK SUMMARY
  ========================================================================== */

  const riskSummary =
    useMemo(() => {
      const summary = {
        LOW: 0,
        MODERATE: 0,
        HIGH: 0,
        CRITICAL: 0,
      };

      assessments.forEach(
        (assessment) => {
          const category =
            assessment.riskCategory;

          if (
            Object.prototype.hasOwnProperty.call(
              summary,
              category,
            )
          ) {
            summary[
              category
            ] += 1;
          }
        },
      );

      return summary;
    }, [assessments]);

  /* ==========================================================================
     RISK CHART
  ========================================================================== */

  const riskData =
    useMemo(
      () => [
        {
          name: "Low",
          value:
            riskSummary.LOW,
        },
        {
          name: "Moderate",
          value:
            riskSummary.MODERATE,
        },
        {
          name: "High",
          value:
            riskSummary.HIGH,
        },
        {
          name: "Critical",
          value:
            riskSummary.CRITICAL,
        },
      ],
      [riskSummary],
    );

  /* ==========================================================================
     OPERATIONAL STATUS CHART
  ========================================================================== */

  const statusData =
    useMemo(() => {
      const counts = {
        FUNCTIONAL: 0,
        PARTIALLY_FUNCTIONAL: 0,
        NON_FUNCTIONAL: 0,
        UNDER_MAINTENANCE: 0,
        ABANDONED: 0,
        UNKNOWN: 0,
      };

      assessments.forEach(
        (assessment) => {
          const status =
            assessment.status ||
            "UNKNOWN";

          if (
            Object.prototype.hasOwnProperty.call(
              counts,
              status,
            )
          ) {
            counts[
              status
            ] += 1;
          } else {
            counts.UNKNOWN += 1;
          }
        },
      );

      return [
        {
          name: "Functional",
          value:
            counts.FUNCTIONAL,
        },
        {
          name: "Partial",
          value:
            counts.PARTIALLY_FUNCTIONAL,
        },
        {
          name: "Non-Func.",
          value:
            counts.NON_FUNCTIONAL,
        },
        {
          name: "Maintenance",
          value:
            counts.UNDER_MAINTENANCE,
        },
        {
          name: "Abandoned",
          value:
            counts.ABANDONED,
        },
        {
          name: "Unknown",
          value:
            counts.UNKNOWN,
        },
      ];
    }, [assessments]);

  /* ==========================================================================
     WATER SOURCE TYPE CHART
  ========================================================================== */

  const typeData =
    useMemo(() => {
      const counts = {
        BOREHOLE: 0,
        SHALLOW_WELL: 0,
        BARKAD: 0,
        WATER_PAN: 0,
        WATER_KIOSK: 0,
        UNKNOWN: 0,
      };

      assessments.forEach(
        (assessment) => {
          const type =
            getWaterSourceType(
              assessment,
            );

          if (
            Object.prototype.hasOwnProperty.call(
              counts,
              type,
            )
          ) {
            counts[type] += 1;
          } else {
            counts.UNKNOWN += 1;
          }
        },
      );

      return [
        {
          name: "Borehole",
          value:
            counts.BOREHOLE,
        },
        {
          name: "Shallow Well",
          value:
            counts.SHALLOW_WELL,
        },
        {
          name: "Barkad",
          value:
            counts.BARKAD,
        },
        {
          name: "Water Pan",
          value:
            counts.WATER_PAN,
        },
        {
          name: "Kiosk",
          value:
            counts.WATER_KIOSK,
        },
      ];
    }, [assessments]);

  /* ==========================================================================
     RECENT ASSESSMENTS
  ========================================================================== */

  const recent =
    useMemo(
      () =>
        [...assessments]
          .sort(
            (a, b) =>
              new Date(
                b.assessmentDate ||
                  b.createdAt ||
                  0,
              ).getTime() -
              new Date(
                a.assessmentDate ||
                  a.createdAt ||
                  0,
              ).getTime(),
          )
          .slice(0, 5),
      [assessments],
    );

  const chartEmpty =
    assessments.length === 0;

  /* ==========================================================================
     UI
  ========================================================================== */

  return (
    <div className="mx-auto max-w-[1450px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">

      {/* ================================================================
          HEADER
      ================================================================ */}

      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">

        <div>

          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5">

            <span className="h-2 w-2 rounded-full bg-[#2FA8E1]" />

            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#087EBA]">
              My Field Assessments
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#002B5C] sm:text-4xl">
            Assessment Dashboard
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
            Review your Water Source assessments, risk classifications,
            operational conditions and assessment activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          <Link
            to="/water-assessment/mine"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-[#087EBA]"
          >
            <i className="fa-solid fa-clock-rotate-left text-xs" />

            My Assessments
          </Link>

          <Link
            to="/water-assessment/sources"
            className="inline-flex items-center gap-2 rounded-xl bg-[#087EBA] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#076b9f]"
          >
            <i className="fa-solid fa-plus text-xs" />

            Start Assessment
          </Link>
        </div>
      </div>

      {/* ================================================================
          ERROR
      ================================================================ */}

      {error && (
        <section className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-5">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="font-bold text-red-800">
                Unable to load your assessments.
              </p>

              <p className="mt-1 text-sm text-red-600">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setRevision(
                  (current) =>
                    current + 1,
                )
              }
              className="w-fit rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        </section>
      )}

      {/* ================================================================
          MY ANALYTICS CARDS
      ================================================================ */}

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

        <StatCard
          label="My Assessments"
          value={
            loading
              ? "..."
              : assessments.length
          }
          description="Total assessments recorded using your account."
          icon="fa-clipboard-list"
          tone="blue"
        />

        <StatCard
          label="Low Risk"
          value={
            loading
              ? "..."
              : riskSummary.LOW
          }
          description="Your assessments currently classified as Low Risk."
          icon="fa-circle-check"
          tone="green"
        />

        <StatCard
          label="Moderate Risk"
          value={
            loading
              ? "..."
              : riskSummary.MODERATE
          }
          description="Your assessments classified as Moderate Risk."
          icon="fa-triangle-exclamation"
          tone="amber"
        />

        <StatCard
          label="High Risk"
          value={
            loading
              ? "..."
              : riskSummary.HIGH
          }
          description="Your assessments currently classified as High Risk."
          icon="fa-triangle-exclamation"
          tone="orange"
        />

        <StatCard
          label="Critical Risk"
          value={
            loading
              ? "..."
              : riskSummary.CRITICAL
          }
          description="Your assessments requiring critical attention."
          icon="fa-circle-exclamation"
          tone="red"
        />
      </section>

      {/* ================================================================
          ANALYTICS TITLE
      ================================================================ */}

      <section className="mt-10">

        <p className="text-xs font-black uppercase tracking-[0.15em] text-[#2FA8E1]">
          My Analytics
        </p>

        <h3 className="mt-1 text-xl font-black text-slate-900">
          Assessment Analysis
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          These charts analyze only assessments recorded using your account.
        </p>
      </section>

      {/* ================================================================
          RISK + STATUS CHARTS
      ================================================================ */}

      <section className="mt-5 grid gap-5 xl:grid-cols-2">

        <ChartCard
          eyebrow="Risk Analysis"
          title="Assessments by Risk Category"
          description="Distribution of your assessments across Low, Moderate, High and Critical risk categories."
          data={riskData}
          empty={
            !loading &&
            chartEmpty
          }
        />

        <ChartCard
          eyebrow="Operational Analysis"
          title="Assessments by Operational Status"
          description="Current operational condition recorded during your field assessments."
          data={statusData}
          empty={
            !loading &&
            chartEmpty
          }
        />
      </section>

      {/* ================================================================
          WATER SOURCE TYPE CHART
      ================================================================ */}

      <section className="mt-5">

        <ChartCard
          eyebrow="Infrastructure Analysis"
          title="Assessments by Water Source Type"
          description="Water Source types represented in your own assessment records."
          data={typeData}
          empty={
            !loading &&
            chartEmpty
          }
        />
      </section>

      {/* ================================================================
          RECENT ASSESSMENTS
      ================================================================ */}

      <section className="mt-9 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

          <div>

            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#2FA8E1]">
              My History
            </p>

            <h3 className="mt-1 text-lg font-black text-slate-900">
              Recent My Assessments
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Your five most recent assessment records.
            </p>
          </div>

          <Link
            to="/water-assessment/mine"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#087EBA]"
          >
            View all

            <i className="fa-solid fa-arrow-right text-xs" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3 p-6">

            {Array.from({
              length: 3,
            }).map(
              (_, index) => (
                <div
                  key={index}
                  className="h-14 animate-pulse rounded-xl bg-slate-100"
                />
              ),
            )}
          </div>
        ) : recent.length === 0 ? (
          <div className="px-6 py-12 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-50 text-[#2FA8E1]">
              <i className="fa-solid fa-clipboard-list text-lg" />
            </div>

            <h4 className="mt-4 font-bold text-slate-900">
              No assessments yet
            </h4>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              You have not recorded a Water Source assessment using this account yet.
            </p>

            <Link
              to="/water-assessment/sources"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#087EBA] px-4 py-2.5 text-sm font-bold text-white"
            >
              <i className="fa-solid fa-plus text-xs" />

              Start First Assessment
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px]">

              <thead className="bg-slate-50">

                <tr>
                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Water Source
                  </th>

                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Assessment Date
                  </th>

                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Status
                  </th>

                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Risk Score
                  </th>

                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Risk Category
                  </th>

                  <th className="px-6 py-3 text-right text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {recent.map(
                  (assessment) => {
                    const point =
                      getWaterPoint(
                        assessment,
                      );

                    return (
                      <tr
                        key={
                          assessment._id
                        }
                        className="transition hover:bg-slate-50/70"
                      >

                        <td className="px-6 py-4">

                          <p className="text-sm font-black text-slate-900">
                            {point.waterPointCode ||
                              "—"}
                          </p>

                          <p className="mt-1 max-w-[250px] truncate text-xs text-slate-500">
                            {getWaterSourceName(
                              assessment,
                            )}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-slate-600">
                          {formatDate(
                            assessment.assessmentDate,
                          )}
                        </td>

                        <td className="px-6 py-4">

                          <StatusBadge
                            value={
                              assessment.status
                            }
                          />
                        </td>

                        <td className="px-6 py-4">

                          <span className="text-lg font-black text-slate-900">
                            {assessment.riskScore ??
                              "—"}
                          </span>
                        </td>

                        <td className="px-6 py-4">

                          <RiskBadge
                            value={
                              assessment.riskCategory
                            }
                          />
                        </td>

                        <td className="px-6 py-4 text-right">

                          <Link
                            to={`/water-assessment/assessment/${assessment._id}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-sky-200 hover:text-[#087EBA]"
                          >
                            View

                            <i className="fa-solid fa-arrow-right text-[10px]" />
                          </Link>
                        </td>
                      </tr>
                    );
                  },
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ================================================================
          WORKFLOW
      ================================================================ */}

      <section className="mt-9 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        <div>

          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#2FA8E1]">
            Standard Process
          </p>

          <h3 className="mt-1 text-lg font-black text-slate-900">
            Field Assessment Workflow
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Every Water Source assessment follows these eight structured stages.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {WORKFLOW.map(
            (item) => (
              <article
                key={
                  item.step
                }
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-sky-200 hover:bg-sky-50/40"
              >

                <div className="flex items-center gap-3">

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-black text-[#087EBA] shadow-sm">
                    {item.step}
                  </span>

                  <p className="text-[10px] font-black uppercase tracking-wider text-[#2FA8E1]">
                    Step{" "}
                    {item.step}
                  </p>
                </div>

                <h4 className="mt-3 text-sm font-bold leading-5 text-slate-800">
                  {item.title}
                </h4>
              </article>
            ),
          )}
        </div>
      </section>

      <div className="h-10" />
    </div>
  );
}
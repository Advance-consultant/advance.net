// // import { useState } from "react";
// // import { Link, useOutletContext } from "react-router-dom";
// // import { useTranslation } from "react-i18next";
// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   ResponsiveContainer,
// // } from "recharts";
// // import { waterRegistryApi as api } from "../services/waterRegistryApi";
// // import useRequest from "./useRequest";
// // import Filters from "./Filters";
// // import { filterQuery, GROUPS } from "./domain";
// // import {
// //   PageHeader,
// //   StatCard,
// //   Field,
// //   Pagination,
// //   ErrorState,
// //   LoadingState,
// //   EmptyState,
// // } from "./ui";
// // export default function Summary({ reports = false }) {
// //   const { t } = useTranslation("registry");
// //   const { filters, setFilters } = useOutletContext();
// //   const [groupBy, setGroupBy] = useState("region");
// //   const [page, setPage] = useState(1);
// //   const req = useRequest(api.getSummary, [
// //     { ...filterQuery(filters), groupBy, page, limit: 50 },
// //   ]);
// //   const d = req.data?.data;
// //   const rows =
// //     d?.groups.map((g) => ({
// //       ...g,
// //       name: ["status", "waterSourceType"].includes(groupBy)
// //         ? t("enum." + g.key)
// //         : g.name || "—",
// //     })) || [];
// //   return (
// //     <>
// //       <PageHeader
// //         title={t(reports ? "reports" : "title")}
// //         description={t(reports ? "reportsDescription" : "dashboardDescription")}
// //       />
// //       <Filters
// //         value={filters}
// //         onChange={(f) => {
// //           setFilters(f);
// //           setPage(1);
// //         }}
// //       />
// //       <ErrorState error={req.error} retry={req.reload} />
// //       {req.loading && <LoadingState label="loadingReports" />}
// //       {
// //         <>
// //           <div className="registry-stats">
// //             {[
// //               ["totalWaterPoints", d?.totalWaterPoints],
// //               ["boreholes", d?.boreholes],
// //               ["shallowWells", d?.shallowWells],
// //               ["enum.FUNCTIONAL", d?.statuses?.FUNCTIONAL],
// //               ["enum.NON_FUNCTIONAL", d?.statuses?.NON_FUNCTIONAL],
// //               ["enum.UNDER_MAINTENANCE", d?.statuses?.UNDER_MAINTENANCE],
// //             ].map(([label, value]) => (
// //               <StatCard key={label} label={t(label)} value={value} />
// //             ))}
// //           </div>
// //         </>
// //       }
// //       {!reports && (
// //         <div className="registry-quick-actions">
// //           {[
// //             ["water-points/new", "newPoint"],
// //             ["water-points", "points"],
// //             ["gis", "gis"],
// //             ["reports", "reports"],
// //           ].map(([path, label]) => (
// //             <Link
// //               className={
// //                 "registry-link" +
// //                 (path === "water-points/new" ? " registry-primary" : "")
// //               }
// //               key={path}
// //               to={"/water-registry/" + path}
// //             >
// //               {t(label)}
// //             </Link>
// //           ))}
// //         </div>
// //       )}
// //       <section className="registry-panel">
// //         <div className="registry-toolbar">
// //           <Field
// //             as="select"
// //             label={t("groupBy")}
// //             value={groupBy}
// //             onChange={(e) => {
// //               setGroupBy(e.target.value);
// //               setPage(1);
// //             }}
// //           >
// //             {GROUPS.map((g) => (
// //               <option key={g} value={g}>
// //                 {t(g)}
// //               </option>
// //             ))}
// //           </Field>
// //         </div>
// //         {d && (
// //           <>
// //             {rows.length ? (
// //               <>
// //                 <section>
// //                   <h2>{t(groupBy)}</h2>
// //                   <p className="text-sm mb-4">{t("chartScope")}</p>
// //                   <div className="registry-chart" aria-label={t(groupBy)}>
// //                     <ResponsiveContainer width="100%" height="100%">
// //                       <BarChart data={rows}>
// //                         <XAxis dataKey="name" hide={rows.length > 10} />
// //                         <YAxis allowDecimals={false} />
// //                         <Tooltip />
// //                         <Bar
// //                           dataKey="totalWaterPoints"
// //                           name={t("totalWaterPoints")}
// //                           fill="#087ba6"
// //                         />
// //                       </BarChart>
// //                     </ResponsiveContainer>
// //                   </div>
// //                 </section>
// //                 <div
// //                   className="registry-table"
// //                   role="region"
// //                   aria-label={t("groupBy")}
// //                   tabIndex={0}
// //                 >
// //                   <table>
// //                     <thead>
// //                       <tr>
// //                         {[
// //                           "group",
// //                           "totalWaterPoints",
// //                           "boreholes",
// //                           "shallowWells",
// //                         ].map((k) => (
// //                           <th scope="col" key={k}>
// //                             {t(k)}
// //                           </th>
// //                         ))}
// //                       </tr>
// //                     </thead>
// //                     <tbody>
// //                       {rows.map((g, i) => (
// //                         <tr key={String(g.key) + i}>
// //                           <td>{g.name}</td>
// //                           <td>{g.totalWaterPoints}</td>
// //                           <td>{g.boreholes}</td>
// //                           <td>{g.shallowWells}</td>
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
// //                 </div>
// //                 <Pagination meta={req.data.meta} page={page} onPage={setPage} />
// //               </>
// //             ) : (
// //               <EmptyState />
// //             )}
// //           </>
// //         )}
// //       </section>
// //     </>
// //   );
// // }


// import { useState } from "react";
// import { Link, useOutletContext } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// import { waterRegistryApi as api } from "../services/waterRegistryApi";
// import useRequest from "./useRequest";
// import Filters from "./Filters";
// import { filterQuery, GROUPS } from "./domain";

// import {
//   PageHeader,
//   StatCard,
//   Field,
//   Pagination,
//   ErrorState,
//   LoadingState,
//   EmptyState,
// } from "./ui";

// export default function Summary({ reports = false }) {
//   const { t } = useTranslation("registry");
//   const { filters, setFilters } = useOutletContext();

//   const [groupBy, setGroupBy] = useState("region");
//   const [page, setPage] = useState(1);

//   const req = useRequest(api.getSummary, [
//     {
//       ...filterQuery(filters),
//       groupBy,
//       page,
//       limit: 50,
//     },
//   ]);

//   const d = req.data?.data;

//   const rows =
//     d?.groups.map((g) => ({
//       ...g,
//       name: ["status", "waterSourceType"].includes(groupBy)
//         ? t("enum." + g.key)
//         : g.name || "—",
//     })) || [];

//   const stats = [
//     ["totalWaterPoints", d?.totalWaterPoints],

//     ["boreholes", d?.boreholes],
//     ["shallowWells", d?.shallowWells],
//     ["barkads", d?.barkads],
//     ["waterPans", d?.waterPans],
//     ["waterKiosks", d?.waterKiosks],

//     ["enum.FUNCTIONAL", d?.statuses?.FUNCTIONAL],
//     ["enum.NON_FUNCTIONAL", d?.statuses?.NON_FUNCTIONAL],
//     ["enum.UNDER_MAINTENANCE", d?.statuses?.UNDER_MAINTENANCE],
//   ];

//   const reportColumns = [
//     "group",
//     "totalWaterPoints",
//     "boreholes",
//     "shallowWells",
//     "barkads",
//     "waterPans",
//     "waterKiosks",
//   ];

//   return (
//     <>
//       <PageHeader
//         title={t(reports ? "reports" : "title")}
//         description={t(
//           reports ? "reportsDescription" : "dashboardDescription",
//         )}
//       />

//       <Filters
//         value={filters}
//         onChange={(f) => {
//           setFilters(f);
//           setPage(1);
//         }}
//       />

//       <ErrorState error={req.error} retry={req.reload} />

//       {req.loading && <LoadingState label="loadingReports" />}

//       <div className="registry-stats">
//         {stats.map(([label, value]) => (
//           <StatCard
//             key={label}
//             label={t(label)}
//             value={value ?? 0}
//           />
//         ))}
//       </div>

//       {!reports && (
//         <div className="registry-quick-actions">
//           {[
//             ["water-points/new", "newPoint"],
//             ["water-points", "points"],
//             ["gis", "gis"],
//             ["reports", "reports"],
//           ].map(([path, label]) => (
//             <Link
//               className={
//                 "registry-link" +
//                 (path === "water-points/new"
//                   ? " registry-primary"
//                   : "")
//               }
//               key={path}
//               to={"/water-registry/" + path}
//             >
//               {t(label)}
//             </Link>
//           ))}
//         </div>
//       )}

//       <section className="registry-panel">
//         <div className="registry-toolbar">
//           <Field
//             as="select"
//             label={t("groupBy")}
//             value={groupBy}
//             onChange={(e) => {
//               setGroupBy(e.target.value);
//               setPage(1);
//             }}
//           >
//             {GROUPS.map((g) => (
//               <option key={g} value={g}>
//                 {t(g)}
//               </option>
//             ))}
//           </Field>
//         </div>

//         {d && (
//           <>
//             {rows.length ? (
//               <>
//                 <section>
//                   <h2>{t(groupBy)}</h2>

//                   <p className="text-sm mb-4">
//                     {t("chartScope")}
//                   </p>

//                   <div
//                     className="registry-chart"
//                     aria-label={t(groupBy)}
//                   >
//                     <ResponsiveContainer
//                       width="100%"
//                       height="100%"
//                     >
//                       <BarChart data={rows}>
//                         <XAxis
//                           dataKey="name"
//                           hide={rows.length > 10}
//                         />

//                         <YAxis allowDecimals={false} />

//                         <Tooltip />

//                         <Bar
//                           dataKey="totalWaterPoints"
//                           name={t("totalWaterPoints")}
//                           fill="#087ba6"
//                         />
//                       </BarChart>
//                     </ResponsiveContainer>
//                   </div>
//                 </section>

//                 <div
//                   className="registry-table"
//                   role="region"
//                   aria-label={t("groupBy")}
//                   tabIndex={0}
//                 >
//                   <table>
//                     <thead>
//                       <tr>
//                         {reportColumns.map((k) => (
//                           <th scope="col" key={k}>
//                             {t(k)}
//                           </th>
//                         ))}
//                       </tr>
//                     </thead>

//                     <tbody>
//                       {rows.map((g, i) => (
//                         <tr key={String(g.key) + i}>
//                           <td>{g.name}</td>
//                           <td>{g.totalWaterPoints ?? 0}</td>
//                           <td>{g.boreholes ?? 0}</td>
//                           <td>{g.shallowWells ?? 0}</td>
//                           <td>{g.barkads ?? 0}</td>
//                           <td>{g.waterPans ?? 0}</td>
//                           <td>{g.waterKiosks ?? 0}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>

//                 <Pagination
//                   meta={req.data.meta}
//                   page={page}
//                   onPage={setPage}
//                 />
//               </>
//             ) : (
//               <EmptyState />
//             )}
//           </>
//         )}
//       </section>
//     </>
//   );
// }


import {
  useMemo,
  useState,
} from "react";

import {
  Link,
  useOutletContext,
} from "react-router-dom";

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
  waterRegistryApi as api,
} from "../services/waterRegistryApi";

import useRequest from "./useRequest";

import Filters from "./Filters";

import {
  filterQuery,
  GROUPS,
} from "./domain";

import {
  ErrorState,
  LoadingState,
  EmptyState,
  Pagination,
} from "./ui";

/* ==========================================================================
   CONSTANTS
========================================================================== */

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
  if (!value) return "Unknown";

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
  if (!value) return "—";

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

function extractWaterPoint(
  assessment,
) {
  return (
    assessment?.waterPoint ||
    {}
  );
}

function downloadBlob(
  blob,
  filename,
) {
  const url =
    window.URL.createObjectURL(
      blob,
    );

  const anchor =
    document.createElement(
      "a",
    );

  anchor.href = url;
  anchor.download =
    filename;

  document.body.appendChild(
    anchor,
  );

  anchor.click();
  anchor.remove();

  window.URL.revokeObjectURL(
    url,
  );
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
      role="group"
      aria-label={label}
      className={`rounded-2xl border p-5 shadow-sm ${tones[tone] || tones.blue}`}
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
  type = "default",
}) {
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

    default:
      "bg-slate-50 text-slate-600 border-slate-200",
  };

  const className =
    map[value] ||
    map[type] ||
    map.default;

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold ${className}`}
    >
      {enumLabel(value)}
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
  dataKey = "value",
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
          bottom: 10,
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
          dataKey={
            dataKey
          }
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

/* ==========================================================================
   MAIN
========================================================================== */

export default function Summary({
  reports = false,
}) {
  const {
    filters,
    setFilters,
  } =
    useOutletContext();

  const [
    groupBy,
    setGroupBy,
  ] =
    useState("region");

  const [
    page,
    setPage,
  ] =
    useState(1);

  const [
    activeTab,
    setActiveTab,
  ] =
    useState("overview");

  const [
    assessmentFilters,
    setAssessmentFilters,
  ] =
    useState({
      riskCategory: "",
      actionPriority: "",
      actionStatus: "",
      dateFrom: "",
      dateTo: "",
      createdBy: "",
    });

  const [
    exporting,
    setExporting,
  ] =
    useState(false);

  /* ==========================================================================
     REGISTRY QUERY
  ========================================================================== */

  const registryQuery =
    useMemo(
      () => ({
        ...filterQuery(
          filters,
        ),

        groupBy,
        page,
        limit: 50,
      }),
      [
        filters,
        groupBy,
        page,
      ],
    );

  const registryRequest =
    useRequest(
      api.getSummary,
      [
        registryQuery,
      ],
    );

  const registry =
    registryRequest.data
      ?.data;

  /* ==========================================================================
     ASSESSMENT QUERY

     IMPORTANT:
     only send fields accepted by assessmentReportQuery.
  ========================================================================== */

  const assessmentQuery =
    useMemo(
      () => ({
        ...(filters
          ?.region
          ? {
              region:
                filters.region,
            }
          : {}),

        ...(filters
          ?.district
          ? {
              district:
                filters.district,
            }
          : {}),

        ...(filters
          ?.waterSourceType
          ? {
              waterSourceType:
                filters.waterSourceType,
            }
          : {}),

        ...(filters
          ?.status
          ? {
              status:
                filters.status,
            }
          : {}),

        ...(assessmentFilters
          .riskCategory
          ? {
              riskCategory:
                assessmentFilters
                  .riskCategory,
            }
          : {}),

        ...(assessmentFilters
          .actionPriority
          ? {
              actionPriority:
                assessmentFilters
                  .actionPriority,
            }
          : {}),

        ...(assessmentFilters
          .actionStatus
          ? {
              actionStatus:
                assessmentFilters
                  .actionStatus,
            }
          : {}),

        ...(assessmentFilters
          .dateFrom
          ? {
              dateFrom:
                assessmentFilters
                  .dateFrom,
            }
          : {}),

        ...(assessmentFilters
          .dateTo
          ? {
              dateTo:
                assessmentFilters
                  .dateTo,
            }
          : {}),

        ...(assessmentFilters
          .createdBy
          ? {
              createdBy:
                assessmentFilters
                  .createdBy,
            }
          : {}),
      }),
      [
        filters,
        assessmentFilters,
      ],
    );

  const assessmentSummaryRequest =
    useRequest(
      api.getAssessmentReportSummary,
      [
        assessmentQuery,
      ],
    );

  const assessmentListRequest =
    useRequest(
      api.getAssessmentReports,
      [
        {
          ...assessmentQuery,
          page: 1,
          limit: 10,
        },
      ],
    );

  const assessment =
    assessmentSummaryRequest
      .data?.data ||
    {};

  const recentAssessments =
    assessmentListRequest
      .data?.data ||
    [];

  /* ==========================================================================
     REGISTRY GROUPS
  ========================================================================== */

  const registryRows =
    useMemo(
      () =>
        registry?.groups?.map(
          (group) => ({
            ...group,

            name:
              [
                "status",
                "waterSourceType",
              ].includes(
                groupBy,
              )
                ? enumLabel(
                    group.key,
                  )
                : group.name ||
                  enumLabel(
                    group.key,
                  ),
          }),
        ) || [],
      [
        registry,
        groupBy,
      ],
    );

  /* ==========================================================================
     ASSESSMENT CHART DATA
  ========================================================================== */

  const riskData =
    objectToChart(
      assessment
        .riskCategories,
    );

  const assessmentStatusData =
    objectToChart(
      assessment
        .operationalStatuses,
    );

  const waterQualityData =
    objectToChart(
      assessment.waterQuality,
    );

  const chlorinationData =
    objectToChart(
      assessment
        .chlorinationStatuses,
    );

  const floodExposureData =
    objectToChart(
      assessment
        .floodExposure,
    );

  const accessRiskData =
    objectToChart(
      assessment.accessRisk,
    );

  const contaminationData =
    objectToChart(
      assessment
        .contaminationRisk,
    );

  const structuralData =
    objectToChart(
      assessment
        .structuralConditions,
    );

  const alternativeData =
    objectToChart(
      assessment
        .alternativeWaterSources,
    );

  const priorityData =
    objectToChart(
      assessment
        .actionPriorities,
    );

  const actionStatusData =
    objectToChart(
      assessment
        .actionStatuses,
    );

  const assessorData =
    (
      assessment.assessors ||
      []
    ).map(
      (item) => ({
        name:
          item.name ||
          "Unknown",
        value:
          Number(
            item.assessments ||
              0,
          ),
      }),
    );

  /* ==========================================================================
     IMPORTANT COUNTS
  ========================================================================== */

  const criticalRisk =
    assessment
      .riskCategories
      ?.CRITICAL || 0;

  const highRisk =
    assessment
      .riskCategories
      ?.HIGH || 0;

  const functional =
    assessment
      .operationalStatuses
      ?.FUNCTIONAL || 0;

  const nonFunctional =
    assessment
      .operationalStatuses
      ?.NON_FUNCTIONAL ||
    0;

  const urgentActions =
    assessment
      .actionPriorities
      ?.URGENT || 0;

  const highPriority =
    assessment
      .actionPriorities
      ?.HIGH || 0;

  const actionsOpen =
    Number(
      assessment
        .actionStatuses
        ?.NOT_STARTED ||
        0,
    ) +
    Number(
      assessment
        .actionStatuses
        ?.PLANNED ||
        0,
    ) +
    Number(
      assessment
        .actionStatuses
        ?.IN_PROGRESS ||
        0,
    );

  const attentionTotal =
    Number(
      criticalRisk,
    ) +
    Number(
      highRisk,
    );

  /* ==========================================================================
     EXPORT
  ========================================================================== */

  async function exportCsv() {
    setExporting(true);

    try {
      const blob =
        await api.exportAssessmentReport(
          assessmentQuery,
        );

      downloadBlob(
        blob,
        `jubaland-water-assessment-${new Date()
          .toISOString()
          .slice(
            0,
            10,
          )}.csv`,
      );
    } catch (error) {
      console.error(
        "Assessment export failed:",
        error,
      );

      window.alert(
        error?.message ||
          "Assessment report could not be exported.",
      );
    } finally {
      setExporting(
        false,
      );
    }
  }

  /* ==========================================================================
     FILTER HELPERS
  ========================================================================== */

  function changeAssessmentFilter(
    field,
    value,
  ) {
    setAssessmentFilters(
      (current) => ({
        ...current,
        [field]:
          value,
      }),
    );
  }

  function clearAssessmentFilters() {
    setAssessmentFilters({
      riskCategory: "",
      actionPriority: "",
      actionStatus: "",
      dateFrom: "",
      dateTo: "",
      createdBy: "",
    });
  }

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
     PAGE
  ========================================================================== */

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

      {/* ================================================================
          HERO HEADER
      ================================================================ */}

      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#002B5C] via-[#07598b] to-[#087EBA] text-white shadow-xl">

        <div className="px-6 py-7 sm:px-8 lg:px-10 lg:py-9">

          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">

            <div>
              <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-sky-100">
                Ministry of Energy & Water Resources
              </div>

              <h1 className="mt-4 max-w-4xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                {reports
                  ? "Water Source & Assessment Intelligence Report"
                  : "Water Resources Intelligence Dashboard"}
              </h1>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-sky-100 sm:text-base">
                Comprehensive Water Source Registry, field assessment, flood risk, service condition, beneficiary and mitigation analysis for management decision-making.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 print:hidden">

              <button
                type="button"
                onClick={() =>
                  window.print()
                }
                className="registry-report-print rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Print Report
              </button>

              <button
                type="button"
                disabled={
                  exporting
                }
                onClick={
                  exportCsv
                }
                className="rounded-xl bg-white px-5 py-3 text-sm font-black text-[#07598b] shadow transition hover:bg-sky-50 disabled:opacity-60"
              >
                {exporting
                  ? "Exporting..."
                  : "Export 42-Column CSV"}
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
                registry?.totalWaterPoints,
              )}
            </p>
          </div>

          <div className="border-white/10 px-6 py-4 lg:border-r">
            <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
              Assessments
            </p>

            <p className="mt-1 text-2xl font-black">
              {number(
                assessment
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
                assessment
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
                attentionTotal,
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          REGISTRY FILTERS
      ================================================================ */}

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm print:hidden">

        <p className="mb-3 text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">
          Registry Scope Filters
        </p>

        <Filters
          value={
            filters
          }
          onChange={(
            newFilters,
          ) => {
            setFilters(
              newFilters,
            );

            setPage(1);
          }}
        />
      </section>

      {/* ================================================================
          ASSESSMENT FILTERS
      ================================================================ */}

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:hidden">

        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#2FA8E1]">
              Assessment Filters
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Refine risk, action and assessment-date analytics.
            </p>
          </div>

          <button
            type="button"
            onClick={
              clearAssessmentFilters
            }
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
          >
            Clear Assessment Filters
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

          <label>
            <span className="mb-1.5 block text-xs font-bold text-slate-600">
              Risk Category
            </span>

            <select
              value={
                assessmentFilters
                  .riskCategory
              }
              onChange={(
                event,
              ) =>
                changeAssessmentFilter(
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
              <option value="LOW">
                Low
              </option>
              <option value="MODERATE">
                Moderate
              </option>
              <option value="HIGH">
                High
              </option>
              <option value="CRITICAL">
                Critical
              </option>
            </select>
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-bold text-slate-600">
              Action Priority
            </span>

            <select
              value={
                assessmentFilters
                  .actionPriority
              }
              onChange={(
                event,
              ) =>
                changeAssessmentFilter(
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
              <option value="LOW">
                Low
              </option>
              <option value="MEDIUM">
                Medium
              </option>
              <option value="HIGH">
                High
              </option>
              <option value="URGENT">
                Urgent
              </option>
            </select>
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-bold text-slate-600">
              Action Status
            </span>

            <select
              value={
                assessmentFilters
                  .actionStatus
              }
              onChange={(
                event,
              ) =>
                changeAssessmentFilter(
                  "actionStatus",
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
              <option value="NOT_STARTED">
                Not Started
              </option>
              <option value="PLANNED">
                Planned
              </option>
              <option value="IN_PROGRESS">
                In Progress
              </option>
              <option value="COMPLETED">
                Completed
              </option>
              <option value="ON_HOLD">
                On Hold
              </option>
            </select>
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-bold text-slate-600">
              Date From
            </span>

            <input
              type="date"
              value={
                assessmentFilters
                  .dateFrom
              }
              onChange={(
                event,
              ) =>
                changeAssessmentFilter(
                  "dateFrom",
                  event
                    .target
                    .value,
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
            />
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-bold text-slate-600">
              Date To
            </span>

            <input
              type="date"
              value={
                assessmentFilters
                  .dateTo
              }
              onChange={(
                event,
              ) =>
                changeAssessmentFilter(
                  "dateTo",
                  event
                    .target
                    .value,
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
            />
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-bold text-slate-600">
              Assessor
            </span>

            <select
              value={
                assessmentFilters
                  .createdBy
              }
              onChange={(
                event,
              ) =>
                changeAssessmentFilter(
                  "createdBy",
                  event
                    .target
                    .value,
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
            >
              <option value="">
                All Assessors
              </option>

              {(
                assessment
                  .assessors ||
                []
              ).map(
                (
                  assessor,
                ) => (
                  <option
                    key={
                      assessor.id
                    }
                    value={
                      assessor.id
                    }
                  >
                    {assessor.name}
                  </option>
                ),
              )}
            </select>
          </label>
        </div>
      </section>

      {/* ================================================================
          ERRORS
      ================================================================ */}

      <div className="mt-5">
        <ErrorState
          error={
            registryRequest.error
          }
          retry={
            registryRequest.reload
          }
        />

        <ErrorState
          error={
            assessmentSummaryRequest.error
          }
          retry={
            assessmentSummaryRequest.reload
          }
        />

        <ErrorState
          error={
            assessmentListRequest.error
          }
          retry={
            assessmentListRequest.reload
          }
        />
      </div>

      {(registryRequest.loading ||
        assessmentSummaryRequest.loading) && (
        <LoadingState label="Loading report analytics..." />
      )}

      {/* ================================================================
          KPI CARDS
      ================================================================ */}

      <section className="mt-6">

        <SectionHeader
          eyebrow="Executive Summary"
          title="Management Indicators"
          description="Current high-level indicators from the Water Source Registry and field assessment database."
        />

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">

          <MetricCard
            label="Total Water Sources"
            value={number(
              registry?.totalWaterPoints,
            )}
            subtitle="Active sources within the selected registry scope."
          />

          <MetricCard
            label="Total Assessments"
            value={number(
              assessment
                .totalAssessments,
            )}
            subtitle="Historical field assessment records."
            tone="violet"
          />

          <MetricCard
            label="Functional"
            value={number(
              functional,
            )}
            subtitle="Functional according to assessment records."
            tone="green"
          />

          <MetricCard
            label="Non-Functional"
            value={number(
              nonFunctional,
            )}
            subtitle="Reported as non-functional."
            tone="red"
          />

          <MetricCard
            label="Critical Risk"
            value={number(
              criticalRisk,
            )}
            subtitle="Assessments classified as critical."
            tone="red"
          />

          <MetricCard
            label="High Risk"
            value={number(
              highRisk,
            )}
            subtitle="Assessments requiring significant attention."
            tone="orange"
          />

          <MetricCard
            label="Urgent Actions"
            value={number(
              urgentActions,
            )}
            subtitle="Mitigation actions with urgent priority."
            tone="red"
          />

          <MetricCard
            label="Open Actions"
            value={number(
              actionsOpen,
            )}
            subtitle="Not started, planned or in progress."
            tone="amber"
          />

          <MetricCard
            label="Population Served"
            value={number(
              assessment
                .estimatedPopulationServed,
            )}
            subtitle="Total estimated population recorded in assessments."
            tone="green"
          />

          <MetricCard
            label="Households Served"
            value={number(
              assessment
                .estimatedHouseholdsServed,
            )}
            subtitle="Estimated households recorded in assessments."
            tone="blue"
          />

          <MetricCard
            label="Storage Available"
            value={`${number(
              assessment
                .totalStorageAvailableM3,
            )} m³`}
            subtitle="Total reported storage capacity."
            tone="blue"
          />

          <MetricCard
            label="Estimated Mitigation Cost"
            value={money(
              assessment
                .estimatedCostUSD,
            )}
            subtitle="Total estimated action cost."
            tone="violet"
          />
        </div>
      </section>

      {/* ================================================================
          QUICK ACTIONS
      ================================================================ */}

      {!reports && (
        <section className="mt-6 flex flex-wrap gap-3 print:hidden">

          <Link
            to="/water-registry/water-points/new"
            className="rounded-xl bg-[#087EBA] px-5 py-3 text-sm font-bold text-white shadow-sm"
          >
            Register Water Source
          </Link>

          <Link
            to="/water-registry/water-points"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600"
          >
            Water Sources
          </Link>

          <Link
            to="/water-registry/gis"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600"
          >
            GIS Map
          </Link>

          <Link
            to="/water-assessment/reports"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600"
          >
            Assessment Reports
          </Link>
        </section>
      )}

      {/* ================================================================
          ATTENTION PANEL
      ================================================================ */}

      {(criticalRisk >
        0 ||
        highRisk >
          0 ||
        urgentActions >
          0) && (
        <section className="mt-6 rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-5 shadow-sm">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <p className="text-xs font-black uppercase tracking-[0.14em] text-red-600">
                Management Attention
              </p>

              <h2 className="mt-1 text-xl font-black text-red-950">
                Priority intervention indicators detected
              </h2>

              <p className="mt-1 text-sm leading-6 text-red-800">
                Review high and critical risk assessments together with urgent mitigation actions before operational planning.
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
              key={tab.id}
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
          OVERVIEW
      ================================================================ */}

      {activeTab ===
        "overview" && (
        <div className="mt-6 space-y-6">

          <section>
            <SectionHeader
              eyebrow="Assessment Analytics"
              title="Condition & Risk Overview"
              description="Operational condition and risk classification recorded through field assessments."
            />

            <div className="mt-5 grid gap-5 lg:grid-cols-2">

              <ChartCard
                title="Risk Category"
                description="Distribution of assessment risk classifications."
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
                title="Operational Status"
                description="Condition recorded at assessment time."
              >
                <DonutChart
                  data={
                    assessmentStatusData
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
              eyebrow="Service Quality"
              title="Water Quality & Chlorination"
              description="Reported water-quality condition and chlorination status."
            />

            <div className="mt-5 grid gap-5 lg:grid-cols-2">

              <ChartCard
                title="Water Quality"
              >
                <SimpleBarChart
                  data={
                    waterQualityData
                  }
                />
              </ChartCard>

              <ChartCard
                title="Chlorination Status"
              >
                <SimpleBarChart
                  data={
                    chlorinationData
                  }
                />
              </ChartCard>
            </div>
          </section>

          {/* ==============================================================
              REGISTRY BREAKDOWN
          ============================================================== */}

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <SectionHeader
              eyebrow="Registry Analysis"
              title="Water Source Distribution"
              description="Compare registered Water Sources using the selected grouping."
              action={
                <select
                  value={
                    groupBy
                  }
                  onChange={(
                    event,
                  ) => {
                    setGroupBy(
                      event
                        .target
                        .value,
                    );

                    setPage(
                      1,
                    );
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 print:hidden"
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
                        {enumLabel(
                          group,
                        )}
                      </option>
                    ),
                  )}
                </select>
              }
            />

            {registryRows.length ? (
              <>
                <div className="mt-5 h-[340px]">

                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <BarChart
                      data={
                        registryRows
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
                        dataKey="totalWaterPoints"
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
                          "Group",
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

                      {registryRows.map(
                        (
                          row,
                          index,
                        ) => (
                          <tr
                            key={`${row.key}-${index}`}
                            className="hover:bg-slate-50"
                          >
                            <td className="px-4 py-3 font-bold text-slate-800">
                              {
                                row.name
                              }
                            </td>

                            <td className="px-4 py-3">
                              {number(
                                row.totalWaterPoints,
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

                <div className="mt-4 print:hidden">

                  <Pagination
                    meta={
                      registryRequest
                        .data
                        ?.meta
                    }
                    page={
                      page
                    }
                    onPage={
                      setPage
                    }
                  />
                </div>
              </>
            ) : (
              <div className="mt-5">
                <EmptyState />
              </div>
            )}
          </section>
        </div>
      )}

      {/* ================================================================
          RISK & RESILIENCE
      ================================================================ */}

      {activeTab ===
        "risk" && (
        <div className="mt-6 space-y-6">

          <SectionHeader
            eyebrow="Flood & Resilience"
            title="Risk Exposure Analysis"
            description="Flood exposure, accessibility, contamination, structural condition and alternative-source resilience."
          />

          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">

            <ChartCard
              title="Current Flood Exposure"
            >
              <SimpleBarChart
                data={
                  floodExposureData
                }
              />
            </ChartCard>

            <ChartCard
              title="Access Risk"
            >
              <SimpleBarChart
                data={
                  accessRiskData
                }
              />
            </ChartCard>

            <ChartCard
              title="Contamination Risk"
            >
              <SimpleBarChart
                data={
                  contaminationData
                }
              />
            </ChartCard>

            <ChartCard
              title="Structural / Protection Condition"
            >
              <SimpleBarChart
                data={
                  structuralData
                }
              />
            </ChartCard>

            <ChartCard
              title="Alternative Water Source Availability"
            >
              <DonutChart
                data={
                  alternativeData
                }
              />
            </ChartCard>

            <ChartCard
              title="Overall Risk Category"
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
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <SectionHeader
              eyebrow="Maintenance"
              title="Maintenance Requirement"
              description="Assessment records indicating whether maintenance intervention is required."
            />

            <div className="mt-5 grid gap-4 sm:grid-cols-2">

              <MetricCard
                label="Maintenance Required"
                value={number(
                  assessment
                    .maintenance
                    ?.required,
                )}
                tone="orange"
              />

              <MetricCard
                label="Maintenance Not Required"
                value={number(
                  assessment
                    .maintenance
                    ?.notRequired,
                )}
                tone="green"
              />
            </div>
          </section>
        </div>
      )}

      {/* ================================================================
          ACTIONS
      ================================================================ */}

      {activeTab ===
        "actions" && (
        <div className="mt-6 space-y-6">

          <SectionHeader
            eyebrow="Mitigation Management"
            title="Action Plan Monitoring"
            description="Priority, implementation status, cost and responsible assessment activity."
          />

          <div className="grid gap-5 lg:grid-cols-2">

            <ChartCard
              title="Action Priority"
            >
              <DonutChart
                data={
                  priorityData
                }
              />
            </ChartCard>

            <ChartCard
              title="Action Status"
            >
              <SimpleBarChart
                data={
                  actionStatusData
                }
              />
            </ChartCard>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <MetricCard
              label="Urgent"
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
                actionsOpen,
              )}
              tone="amber"
            />

            <MetricCard
              label="Estimated Cost"
              value={money(
                assessment
                  .estimatedCostUSD,
              )}
              tone="violet"
            />
          </div>

          <ChartCard
            title="Assessments by Assessor"
            description="Top assessors within the current report scope."
          >
            <SimpleBarChart
              data={
                assessorData
              }
            />
          </ChartCard>

          {(
            assessment
              .assessors ||
            []
          ).length >
            0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

              <h3 className="text-lg font-black text-[#002B5C]">
                Assessor Activity
              </h3>

              <div className="mt-4 overflow-x-auto">

                <table className="min-w-full divide-y divide-slate-200 text-sm">

                  <thead className="bg-slate-50">

                    <tr>
                      <th className="px-4 py-3 text-left text-[10px] font-black uppercase text-slate-500">
                        Assessor
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] font-black uppercase text-slate-500">
                        Email
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] font-black uppercase text-slate-500">
                        Role
                      </th>

                      <th className="px-4 py-3 text-right text-[10px] font-black uppercase text-slate-500">
                        Assessments
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {assessment.assessors.map(
                      (
                        assessor,
                      ) => (
                        <tr
                          key={
                            assessor.id
                          }
                        >
                          <td className="px-4 py-3 font-bold text-slate-800">
                            {
                              assessor.name
                            }
                          </td>

                          <td className="px-4 py-3 text-slate-500">
                            {assessor.email ||
                              "—"}
                          </td>

                          <td className="px-4 py-3">
                            <Badge
                              value={
                                assessor.role
                              }
                            />
                          </td>

                          <td className="px-4 py-3 text-right font-black text-[#087EBA]">
                            {number(
                              assessor.assessments,
                            )}
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )}

      {/* ================================================================
          ASSESSMENTS TABLE
      ================================================================ */}

      {activeTab ===
        "assessments" && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <SectionHeader
            eyebrow="Assessment Records"
            title="Recent Assessments"
            description="Most recent assessment records matching the current report filters."
            action={
              <button
                type="button"
                onClick={
                  exportCsv
                }
                disabled={
                  exporting
                }
                className="rounded-xl bg-[#087EBA] px-5 py-2.5 text-sm font-bold text-white print:hidden"
              >
                Export Full Dataset
              </button>
            }
          />

          {assessmentListRequest.loading ? (
            <LoadingState label="Loading assessments..." />
          ) : recentAssessments.length ? (
            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">

              <table className="min-w-[1200px] w-full divide-y divide-slate-200 text-sm">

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
                      "Risk",
                      "Score",
                      "Priority",
                      "Action Status",
                      "Assessor",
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

                  {recentAssessments.map(
                    (
                      item,
                    ) => {
                      const point =
                        extractWaterPoint(
                          item,
                        );

                      return (
                        <tr
                          key={
                            item._id
                          }
                          className="hover:bg-slate-50"
                        >
                          <td className="px-4 py-3 whitespace-nowrap">
                            {dateLabel(
                              item.assessmentDate,
                            )}
                          </td>

                          <td className="px-4 py-3 font-mono text-xs font-bold text-[#087EBA]">
                            {point.waterPointCode ||
                              "—"}
                          </td>

                          <td className="px-4 py-3 font-bold text-slate-800">
                            {point.waterPointName ||
                              point.villageOrSite ||
                              "—"}
                          </td>

                          <td className="px-4 py-3">
                            {point
                              .region
                              ?.name ||
                              "—"}
                          </td>

                          <td className="px-4 py-3">
                            {point
                              .district
                              ?.name ||
                              "—"}
                          </td>

                          <td className="px-4 py-3">
                            {enumLabel(
                              point.waterSourceType,
                            )}
                          </td>

                          <td className="px-4 py-3">
                            <Badge
                              value={
                                item.status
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

                          <td className="px-4 py-3">
                            {item
                              .assessorName ||
                              item
                                .assessedByName ||
                              item
                                .createdBy
                                ?.name ||
                              "—"}
                          </td>
                        </tr>
                      );
                    },
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-5">
              <EmptyState />
            </div>
          )}
        </section>
      )}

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
              Water Source Registry & Assessment Management System
            </p>
          </div>

          <div className="text-left sm:text-right">
            <p>
              Report generated:
            </p>

            <p className="font-bold text-slate-700">
              {new Date().toLocaleString(
                "en-GB",
              )}
            </p>
          </div>
        </div>
      </footer>

      {/* ================================================================
          PRINT STYLES
      ================================================================ */}

      <style>
        {`
          @media print {
            body {
              background: white !important;
            }

            aside,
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

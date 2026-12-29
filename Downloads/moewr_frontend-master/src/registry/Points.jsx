// import { useState } from "react";
// import { Link, useOutletContext } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { waterRegistryApi as api } from "../services/waterRegistryApi";
// import useRequest from "./useRequest";
// import Filters from "./Filters";
// import { filterQuery } from "./domain";
// import {
//   PageHeader,
//   LoadingState,
//   ErrorState,
//   EmptyState,
//   Pagination,
//   StatusBadge,
//   TypeBadge,
//   Field,
// } from "./ui";
// export default function Points({ sourceType, assessments = false }) {
//   const { t } = useTranslation("registry");
//   const { filters, setFilters } = useOutletContext();
//   const [page, setPage] = useState(1),
//     [limit, setLimit] = useState(50),
//     [sort, setSort] = useState("-createdAt");
//   const req = useRequest(api.getWaterPoints, [
//     {
//       ...filterQuery(filters),
//       ...(sourceType ? { waterSourceType: sourceType } : {}),
//       page,
//       limit,
//       sort,
//     },
//   ]);
//   const title = t(
//     assessments
//       ? "assessmentOverview"
//       : sourceType === "BOREHOLE"
//         ? "boreholes"
//         : sourceType === "SHALLOW_WELL"
//           ? "shallowWells"
//           : "points",
//   );
//   const columns = assessments
//     ? [
//         "code",
//         "waterPointName",
//         "waterSourceType",
//         "region",
//         "district",
//         "status",
//         "actions",
//       ]
//     : [
//         "code",
//         "waterSourceType",
//         "region",
//         "district",
//         "villageOrSite",
//         "status",
//         "implementingOrganization",
//         "yearConstructed",
//         "actions",
//       ];
//   const hasFilters = Object.entries(filterQuery(filters)).some(
//     ([k, v]) =>
//       (k !== "isActive" && v !== "") ||
//       (k === "isActive" && String(v) === "false"),
//   );
//   const emptyTitle = t(
//     sourceType === "BOREHOLE"
//       ? "emptyBoreholes"
//       : sourceType === "SHALLOW_WELL"
//         ? "emptyShallowWells"
//         : hasFilters
//           ? "noPointsFound"
//           : "noPointsYet",
//   );
//   return (
//     <>
//       <PageHeader
//         title={title}
//         description={t(
//           assessments ? "assessmentOverviewHelp" : "pointsDescription",
//         )}
//       >
//         {!assessments && (
//           <Link
//             className="registry-link registry-primary"
//             to="/water-registry/water-points/new"
//           >
//             {t("newPoint")}
//           </Link>
//         )}
//       </PageHeader>
//       <Filters
//         fixedType={sourceType}
//         value={{
//           ...filters,
//           ...(sourceType ? { waterSourceType: sourceType } : {}),
//         }}
//         onChange={(f) => {
//           setFilters(
//             sourceType ? { ...f, waterSourceType: filters.waterSourceType } : f,
//           );
//           setPage(1);
//         }}
//       />
//       <section className="registry-table-card" aria-label={title}>
//         <div className="registry-toolbar">
//           <Field
//             as="select"
//             label={t("sort")}
//             value={sort}
//             onChange={(e) => {
//               setSort(e.target.value);
//               setPage(1);
//             }}
//           >
//             {[
//               "-createdAt",
//               "createdAt",
//               "waterPointCode",
//               "-waterPointCode",
//               "waterPointName",
//               "-waterPointName",
//               "yearConstructed",
//               "-yearConstructed",
//             ].map((v) => (
//               <option key={v} value={v}>
//                 {t(
//                   v.replace("-", "") === "waterPointCode"
//                     ? "code"
//                     : v.replace("-", ""),
//                 )}{" "}
//                 {v.startsWith("-") ? "\u2193" : "\u2191"}
//               </option>
//             ))}
//           </Field>
//           <Field
//             as="select"
//             label={t("limit")}
//             value={limit}
//             onChange={(e) => {
//               setLimit(Number(e.target.value));
//               setPage(1);
//             }}
//           >
//             {[25, 50, 100].map((n) => (
//               <option key={n}>{n}</option>
//             ))}
//           </Field>
//           {sourceType && <TypeBadge type={sourceType} />}
//         </div>
//         <ErrorState
//           error={req.error}
//           retry={req.reload}
//           title={t("unablePoints")}
//         />
//         <div
//           className="registry-table"
//           role="region"
//           aria-label={t("pointTable")}
//           tabIndex={0}
//         >
//           <table aria-label={title}>
//             <thead>
//               <tr>
//                 {columns.map((k) => (
//                   <th scope="col" key={k}>
//                     {t(k)}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {req.loading ? (
//                 <tr>
//                   <td colSpan={columns.length}>
//                     <LoadingState label="loadingPoints" />
//                   </td>
//                 </tr>
//               ) : req.error ? (
//                 <tr>
//                   <td colSpan={columns.length}>{t("dataUnavailable")}</td>
//                 </tr>
//               ) : !req.data?.data.length ? (
//                 <tr>
//                   <td colSpan={columns.length}>
//                     <EmptyState
//                       title={emptyTitle}
//                       description={t(hasFilters ? "noMatches" : "registerHelp")}
//                     >
//                       {!assessments && (
//                         <Link
//                           className="registry-link registry-primary"
//                           to="/water-registry/water-points/new"
//                         >
//                           {t("registerFirst")}
//                         </Link>
//                       )}
//                     </EmptyState>
//                   </td>
//                 </tr>
//               ) : (
//                 req.data.data.map((p) => {
//                   const to = "/water-registry/water-points/" + p._id;
//                   return (
//                     <tr key={p._id}>
//                       <td>
//                         <Link
//                           className="underline"
//                           to={to + (assessments ? "#assessments" : "")}
//                         >
//                           {p.waterPointCode}
//                         </Link>
//                       </td>
//                       {assessments && (
//                         <td>{p.waterPointName || t("notRecorded")}</td>
//                       )}
//                       <td>
//                         <TypeBadge type={p.waterSourceType} />
//                       </td>
//                       <td>{p.region?.name || t("notRecorded")}</td>
//                       <td>{p.district?.name || t("notRecorded")}</td>
//                       {!assessments && (
//                         <td>{p.villageOrSite || t("notRecorded")}</td>
//                       )}
//                       <td>
//                         <StatusBadge status={p.status} />
//                       </td>
//                       {!assessments && (
//                         <>
//                           <td>
//                             {p.implementation?.implementingOrganization ||
//                               t("notRecorded")}
//                           </td>
//                           <td>
//                             {p.implementation?.yearConstructed ??
//                               t("notRecorded")}
//                           </td>
//                         </>
//                       )}
//                       <td>
//                         <div className="registry-row-actions">
//                           <Link to={to + (assessments ? "#assessments" : "")}>
//                             {t(assessments ? "openAssessments" : "view")}
//                           </Link>
//                           {!assessments && p.isActive && (
//                             <Link to={to + "/edit"}>{t("edit")}</Link>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//         {req.data && (
//           <Pagination meta={req.data.meta} page={page} onPage={setPage} />
//         )}
//       </section>
//     </>
//   );
// }

import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "./useRequest";
import Filters from "./Filters";
import { filterQuery } from "./domain";

import {
  PageHeader,
  LoadingState,
  ErrorState,
  EmptyState,
  Pagination,
  StatusBadge,
  TypeBadge,
  Field,
} from "./ui";

const SOURCE_CONFIG = {
  BOREHOLE: {
    title: "boreholes",
    empty: "emptyBoreholes",
  },

  SHALLOW_WELL: {
    title: "shallowWells",
    empty: "emptyShallowWells",
  },

  BARKAD: {
    title: "barkads",
    empty: "emptyBarkads",
  },

  WATER_PAN: {
    title: "waterPans",
    empty: "emptyWaterPans",
  },

  WATER_KIOSK: {
    title: "waterKiosks",
    empty: "emptyWaterKiosks",
  },
};

export default function Points({
  sourceType,
  assessments = false,
}) {
  const { t } = useTranslation("registry");
  const { filters, setFilters } = useOutletContext();

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [sort, setSort] = useState("-createdAt");

  const sourceConfig = sourceType
    ? SOURCE_CONFIG[sourceType]
    : null;

  const req = useRequest(api.getWaterPoints, [
    {
      ...filterQuery(filters),

      ...(sourceType
        ? {
            waterSourceType: sourceType,
          }
        : {}),

      page,
      limit,
      sort,
    },
  ]);

  const title = assessments
    ? t("assessmentOverview")
    : sourceConfig
      ? t(sourceConfig.title)
      : t("points");

  const columns = assessments
    ? [
        "code",
        "waterPointName",
        "waterSourceType",
        "region",
        "district",
        "status",
        "actions",
      ]
    : [
        "code",
        "waterSourceType",
        "region",
        "district",
        "villageOrSite",
        "status",
        "implementingOrganization",
        "yearConstructed",
        "actions",
      ];

  const hasFilters = Object.entries(
    filterQuery(filters),
  ).some(
    ([k, v]) =>
      (k !== "isActive" && v !== "") ||
      (k === "isActive" && String(v) === "false"),
  );

  const emptyTitle = sourceConfig
    ? t(sourceConfig.empty)
    : t(
        hasFilters
          ? "noPointsFound"
          : "noPointsYet",
      );

  return (
    <>
      <PageHeader
        title={title}
        description={t(
          assessments
            ? "assessmentOverviewHelp"
            : "pointsDescription",
        )}
      >
        {!assessments && (
          <Link
            className="registry-link registry-primary"
            to="/water-registry/water-points/new"
          >
            {t("newPoint")}
          </Link>
        )}
      </PageHeader>

      <Filters
        fixedType={sourceType}
        value={{
          ...filters,

          ...(sourceType
            ? {
                waterSourceType: sourceType,
              }
            : {}),
        }}
        onChange={(f) => {
          /*
           * Source-specific pages always keep their
           * own fixed source type.
           *
           * The shared global filters must not accidentally
           * change Borehole/Barkad/etc. pages into another type.
           */
          setFilters(
            sourceType
              ? {
                  ...f,
                  waterSourceType:
                    filters.waterSourceType || "",
                }
              : f,
          );

          setPage(1);
        }}
      />

      <section
        className="registry-table-card"
        aria-label={title}
      >
        <div className="registry-toolbar">
          <Field
            as="select"
            label={t("sort")}
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            {[
              "-createdAt",
              "createdAt",
              "waterPointCode",
              "-waterPointCode",
              "waterPointName",
              "-waterPointName",
              "yearConstructed",
              "-yearConstructed",
            ].map((v) => (
              <option key={v} value={v}>
                {t(
                  v.replace("-", "") ===
                    "waterPointCode"
                    ? "code"
                    : v.replace("-", ""),
                )}{" "}
                {v.startsWith("-") ? "↓" : "↑"}
              </option>
            ))}
          </Field>

          <Field
            as="select"
            label={t("limit")}
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
          >
            {[25, 50, 100].map((n) => (
              <option
                key={n}
                value={n}
              >
                {n}
              </option>
            ))}
          </Field>

          {sourceType && (
            <TypeBadge type={sourceType} />
          )}
        </div>

        <ErrorState
          error={req.error}
          retry={req.reload}
          title={t("unablePoints")}
        />

        <div
          className="registry-table"
          role="region"
          aria-label={t("pointTable")}
          tabIndex={0}
        >
          <table aria-label={title}>
            <thead>
              <tr>
                {columns.map((k) => (
                  <th
                    scope="col"
                    key={k}
                  >
                    {t(k)}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {req.loading ? (
                <tr>
                  <td colSpan={columns.length}>
                    <LoadingState label="loadingPoints" />
                  </td>
                </tr>
              ) : req.error ? (
                <tr>
                  <td colSpan={columns.length}>
                    {t("dataUnavailable")}
                  </td>
                </tr>
              ) : !req.data?.data?.length ? (
                <tr>
                  <td colSpan={columns.length}>
                    <EmptyState
                      title={emptyTitle}
                      description={t(
                        hasFilters
                          ? "noMatches"
                          : "registerHelp",
                      )}
                    >
                      {!assessments && (
                        <Link
                          className="registry-link registry-primary"
                          to="/water-registry/water-points/new"
                        >
                          {t("registerFirst")}
                        </Link>
                      )}
                    </EmptyState>
                  </td>
                </tr>
              ) : (
                req.data.data.map((p) => {
                  const to =
                    "/water-registry/water-points/" +
                    p._id;

                  return (
                    <tr key={p._id}>
                      <td>
                        <Link
                          className="underline"
                          to={
                            to +
                            (assessments
                              ? "#assessments"
                              : "")
                          }
                        >
                          {p.waterPointCode}
                        </Link>
                      </td>

                      {assessments && (
                        <td>
                          {p.waterPointName ||
                            t("notRecorded")}
                        </td>
                      )}

                      <td>
                        <TypeBadge
                          type={p.waterSourceType}
                        />
                      </td>

                      <td>
                        {p.region?.name ||
                          t("notRecorded")}
                      </td>

                      <td>
                        {p.district?.name ||
                          t("notRecorded")}
                      </td>

                      {!assessments && (
                        <td>
                          {p.villageOrSite ||
                            t("notRecorded")}
                        </td>
                      )}

                      <td>
                        <StatusBadge
                          status={p.status}
                        />
                      </td>

                      {!assessments && (
                        <>
                          <td>
                            {p.implementation
                              ?.implementingOrganization ||
                              t("notRecorded")}
                          </td>

                          <td>
                            {p.implementation
                              ?.yearConstructed ??
                              t("notRecorded")}
                          </td>
                        </>
                      )}

                      <td>
                        <div className="registry-row-actions">
                          <Link
                            to={
                              to +
                              (assessments
                                ? "#assessments"
                                : "")
                            }
                          >
                            {t(
                              assessments
                                ? "openAssessments"
                                : "view",
                            )}
                          </Link>

                          {!assessments &&
                            p.isActive && (
                              <Link to={to + "/edit"}>
                                {t("edit")}
                              </Link>
                            )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {req.data && (
          <Pagination
            meta={req.data.meta}
            page={page}
            onPage={setPage}
          />
        )}
      </section>
    </>
  );
}
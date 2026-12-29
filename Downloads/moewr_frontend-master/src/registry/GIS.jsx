// import { useState } from "react";
// import { useOutletContext, Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { waterRegistryApi as api } from "../services/waterRegistryApi";
// import useRequest from "./useRequest";
// import RegistryMap from "./SafeMap";
// import Filters from "./Filters";
// import { filterQuery } from "./domain";
// import {
//   PageHeader,
//   Field,
//   ErrorState,
//   LoadingState,
//   EmptyState,
//   TypeBadge,
//   Pagination,
// } from "./ui";
// export default function GIS() {
//   const { t } = useTranslation("registry");
//   const { filters, setFilters } = useOutletContext();
//   const [page, setPage] = useState(1);
//   const [input, setInput] = useState({ lat: "", lng: "", radiusKm: 10 });
//   const [nearby, setNearby] = useState(null);
//   const req = useRequest(
//     nearby ? api.getNearbyWaterPoints : api.getGISMarkers,
//     [
//       {
//         ...filterQuery(filters),
//         ...(nearby ? { ...nearby, limit: 100 } : { page, limit: 200 }),
//       },
//     ],
//   );
//   return (
//     <>
//       <PageHeader title={t("gis")} description={t("gisDescription")} />
//       <Filters
//         value={filters}
//         onChange={(f) => {
//           setFilters(f);
//           setPage(1);
//         }}
//       />
//       <details className="registry-panel">
//         <summary>{t("nearby")}</summary>
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             setNearby({ ...input });
//           }}
//         >
//           <div className="registry-grid">
//             {[
//               ["lat", "latitude", -90, 90],
//               ["lng", "longitude", -180, 180],
//               ["radiusKm", "radiusKm", 0.001, 100],
//             ].map(([k, label, min, max]) => (
//               <Field
//                 key={k}
//                 label={t(label)}
//                 type="number"
//                 step="any"
//                 required
//                 min={min}
//                 max={max}
//                 value={input[k]}
//                 onChange={(e) =>
//                   setInput((v) => ({ ...v, [k]: e.target.value }))
//                 }
//               />
//             ))}
//           </div>
//           <div className="registry-actions">
//             <button>{t("nearby")}</button>
//             <button
//               type="button"
//               onClick={() => {
//                 setNearby(null);
//                 setPage(1);
//               }}
//             >
//               {t("reset")}
//             </button>
//           </div>
//         </form>
//       </details>
//       <ErrorState error={req.error} retry={req.reload} />
//       {req.loading && <LoadingState label="loadingMap" />}
//       {
//         <>
//           <p className="mb-3">
//             {nearby ? t("nearbyLimit", { limit: 100 }) : t("markerScope")}
//           </p>
//           <p className="mb-3">
//             <TypeBadge type="BOREHOLE" /> <TypeBadge type="SHALLOW_WELL" />
//           </p>
//           <div className="registry-gis">
//             <RegistryMap
//               points={req.data?.data || []}
//               onPick={(lat, lng) =>
//                 setInput((v) => ({
//                   ...v,
//                   lat: lat.toFixed(6),
//                   lng: lng.toFixed(6),
//                 }))
//               }
//             />
//           </div>
//           {req.data?.data.length === 0 && <EmptyState />}
//           {!nearby && req.data && (
//             <Pagination meta={req.data.meta} page={page} onPage={setPage} />
//           )}
//           {nearby && (
//             <ul className="registry-panel">
//               {req.data?.data.map((p) => (
//                 <li key={p._id}>
//                   <Link
//                     className="underline"
//                     to={"/water-registry/water-points/" + p._id}
//                   >
//                     {p.waterPointCode}
//                   </Link>{" "}
//                   · {(p.distanceMeters / 1000).toFixed(2)} km
//                 </li>
//               ))}
//             </ul>
//           )}
//         </>
//       }
//     </>
//   );
// }


import { useState } from "react";
import { useOutletContext, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "./useRequest";
import RegistryMap from "./SafeMap";
import Filters from "./Filters";
import { filterQuery, TYPES } from "./domain";

import {
  PageHeader,
  Field,
  ErrorState,
  LoadingState,
  EmptyState,
  TypeBadge,
  Pagination,
} from "./ui";

export default function GIS() {
  const { t } = useTranslation("registry");
  const { filters, setFilters } = useOutletContext();

  const [page, setPage] = useState(1);

  const [input, setInput] = useState({
    lat: "",
    lng: "",
    radiusKm: 10,
  });

  const [nearby, setNearby] = useState(null);

  const req = useRequest(
    nearby ? api.getNearbyWaterPoints : api.getGISMarkers,
    [
      {
        ...filterQuery(filters),

        ...(nearby
          ? {
              ...nearby,
              limit: 100,
            }
          : {
              page,
              limit: 200,
            }),
      },
    ],
  );

  return (
    <>
      <PageHeader
        title={t("gis")}
        description={t("gisDescription")}
      />

      <Filters
        value={filters}
        onChange={(f) => {
          setFilters(f);
          setPage(1);
        }}
      />

      <details className="registry-panel">
        <summary>{t("nearby")}</summary>

        <form
          onSubmit={(e) => {
            e.preventDefault();

            setNearby({
              ...input,
            });
          }}
        >
          <div className="registry-grid">
            {[
              ["lat", "latitude", -90, 90],
              ["lng", "longitude", -180, 180],
              ["radiusKm", "radiusKm", 0.001, 100],
            ].map(([k, label, min, max]) => (
              <Field
                key={k}
                label={t(label)}
                type="number"
                step="any"
                required
                min={min}
                max={max}
                value={input[k]}
                onChange={(e) =>
                  setInput((v) => ({
                    ...v,
                    [k]: e.target.value,
                  }))
                }
              />
            ))}
          </div>

          <div className="registry-actions">
            <button type="submit">
              {t("nearby")}
            </button>

            <button
              type="button"
              onClick={() => {
                setNearby(null);
                setInput({
                  lat: "",
                  lng: "",
                  radiusKm: 10,
                });
                setPage(1);
              }}
            >
              {t("reset")}
            </button>
          </div>
        </form>
      </details>

      <ErrorState
        error={req.error}
        retry={req.reload}
      />

      {req.loading && (
        <LoadingState label="loadingMap" />
      )}

      <>
        <p className="mb-3">
          {nearby
            ? t("nearbyLimit", {
                limit: 100,
              })
            : t("markerScope")}
        </p>

        {/* Water source type legend */}
        <div
          className="registry-actions"
          aria-label={t("waterSourceType")}
        >
          {TYPES.map((type) => (
            <TypeBadge
              key={type}
              type={type}
            />
          ))}
        </div>

        <div className="registry-gis">
          <RegistryMap
            points={req.data?.data || []}
            onPick={(lat, lng) =>
              setInput((v) => ({
                ...v,
                lat: lat.toFixed(6),
                lng: lng.toFixed(6),
              }))
            }
          />
        </div>

        {!req.loading &&
          !req.error &&
          req.data?.data?.length === 0 && (
            <EmptyState />
          )}

        {!nearby && req.data && (
          <Pagination
            meta={req.data.meta}
            page={page}
            onPage={setPage}
          />
        )}

        {nearby && req.data?.data?.length > 0 && (
          <ul className="registry-panel">
            {req.data.data.map((p) => (
              <li key={p._id}>
                <Link
                  className="underline"
                  to={
                    "/water-registry/water-points/" +
                    p._id
                  }
                >
                  {p.waterPointCode}
                </Link>

                {" · "}

                <TypeBadge
                  type={p.waterSourceType}
                />

                {p.distanceMeters !== undefined && (
                  <>
                    {" · "}
                    {(p.distanceMeters / 1000).toFixed(2)} km
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </>
    </>
  );
}
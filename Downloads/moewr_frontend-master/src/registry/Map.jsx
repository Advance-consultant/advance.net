// import { useEffect } from "react";
// import {
//   MapContainer,
//   TileLayer,
//   CircleMarker,
//   Popup,
//   useMap,
//   useMapEvents,
// } from "react-leaflet";
// import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import "leaflet/dist/leaflet.css";
// function Click({ onPick }) {
//   useMapEvents({ click: (e) => onPick?.(e.latlng.lat, e.latlng.lng) });
//   return null;
// }
// function Fit({ positions }) {
//   const map = useMap();
//   const key = JSON.stringify(positions);
//   useEffect(() => {
//     const p = JSON.parse(key);
//     if (p.length === 1) map.setView(p[0], 12);
//     else if (p.length) map.fitBounds(p, { padding: [30, 30], maxZoom: 13 });
//   }, [key, map]);
//   return null;
// }
// export default function RegistryMap({
//   points = [],
//   latitude,
//   longitude,
//   onPick,
// }) {
//   const { t } = useTranslation("registry");
//   const valid =
//     latitude !== "" &&
//     longitude !== "" &&
//     latitude !== undefined &&
//     longitude !== undefined &&
//     Number.isFinite(Number(latitude)) &&
//     Number.isFinite(Number(longitude)) &&
//     Math.abs(Number(latitude)) <= 90 &&
//     Math.abs(Number(longitude)) <= 180;
//   const positions = points.map((p) => [
//     p.location.coordinates[1],
//     p.location.coordinates[0],
//   ]);
//   if (valid) positions.push([Number(latitude), Number(longitude)]);
//   return (
//     <MapContainer
//       center={[0, 42]}
//       zoom={6}
//       scrollWheelZoom={false}
//       className="registry-map"
//     >
//       <TileLayer
//         attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//         url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />
//       <Fit positions={positions} />
//       {onPick && <Click onPick={onPick} />}
//       {valid && (
//         <CircleMarker
//           center={[Number(latitude), Number(longitude)]}
//           radius={9}
//           pathOptions={{ color: "#b45309", fillOpacity: 0.8 }}
//         />
//       )}
//       {points.map((p) => (
//         <CircleMarker
//           key={p._id}
//           center={[p.location.coordinates[1], p.location.coordinates[0]]}
//           radius={p.waterSourceType === "BOREHOLE" ? 9 : 6}
//           pathOptions={{
//             color: p.waterSourceType === "BOREHOLE" ? "#075985" : "#7e22ce",
//             fillOpacity: 0.8,
//           }}
//         >
//           <Popup>
//             <strong>{p.waterPointCode}</strong>
//             {p.waterPointName && <p>{p.waterPointName}</p>}
//             <p>
//               {t("enum." + p.waterSourceType)} · {t("enum." + p.status)}
//             </p>
//             <p>
//               {p.region?.name} / {p.district?.name}
//               <br />
//               {p.villageOrSite}
//             </p>
//             {p.distanceMeters !== undefined && (
//               <p>
//                 {t("distance")}: {(p.distanceMeters / 1000).toFixed(2)} km
//               </p>
//             )}
//             <Link to={"/water-registry/water-points/" + p._id}>
//               {t("view")}
//             </Link>
//           </Popup>
//         </CircleMarker>
//       ))}
//     </MapContainer>
//   );
// }

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "leaflet/dist/leaflet.css";

function Click({ onPick }) {
  useMapEvents({
    click: (e) => onPick?.(e.latlng.lat, e.latlng.lng),
  });

  return null;
}

function Fit({ positions }) {
  const map = useMap();
  const key = JSON.stringify(positions);

  useEffect(() => {
    const p = JSON.parse(key);

    if (p.length === 1) {
      map.setView(p[0], 12);
    } else if (p.length) {
      map.fitBounds(p, {
        padding: [30, 30],
        maxZoom: 13,
      });
    }
  }, [key, map]);

  return null;
}

/*
 * Map marker styles for every supported Water Point source type.
 *
 * Keep these values in sync with:
 * - backend modules/waterPoint/shared.js
 * - frontend registry/domain.js
 */
const SOURCE_STYLES = {
  BOREHOLE: {
    color: "#075985",
    radius: 9,
  },

  SHALLOW_WELL: {
    color: "#7e22ce",
    radius: 7,
  },

  BARKAD: {
    color: "#15803d",
    radius: 8,
  },

  WATER_PAN: {
    color: "#c2410c",
    radius: 8,
  },

  WATER_KIOSK: {
    color: "#4338ca",
    radius: 7,
  },
};

const DEFAULT_SOURCE_STYLE = {
  color: "#475569",
  radius: 7,
};

function sourceStyle(type) {
  return SOURCE_STYLES[type] || DEFAULT_SOURCE_STYLE;
}

export default function RegistryMap({
  points = [],
  latitude,
  longitude,
  onPick,
}) {
  const { t } = useTranslation("registry");

  const valid =
    latitude !== "" &&
    longitude !== "" &&
    latitude !== undefined &&
    longitude !== undefined &&
    Number.isFinite(Number(latitude)) &&
    Number.isFinite(Number(longitude)) &&
    Math.abs(Number(latitude)) <= 90 &&
    Math.abs(Number(longitude)) <= 180;

  const positions = points
    .filter(
      (p) =>
        p?.location?.coordinates &&
        Array.isArray(p.location.coordinates) &&
        p.location.coordinates.length === 2 &&
        Number.isFinite(Number(p.location.coordinates[0])) &&
        Number.isFinite(Number(p.location.coordinates[1])),
    )
    .map((p) => [
      Number(p.location.coordinates[1]),
      Number(p.location.coordinates[0]),
    ]);

  if (valid) {
    positions.push([
      Number(latitude),
      Number(longitude),
    ]);
  }

  return (
    <MapContainer
      center={[0, 42]}
      zoom={6}
      scrollWheelZoom={false}
      className="registry-map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Fit positions={positions} />

      {onPick && <Click onPick={onPick} />}

      {valid && (
        <CircleMarker
          center={[
            Number(latitude),
            Number(longitude),
          ]}
          radius={9}
          pathOptions={{
            color: "#b45309",
            fillOpacity: 0.8,
          }}
        />
      )}

      {points
        .filter(
          (p) =>
            p?.location?.coordinates &&
            Array.isArray(p.location.coordinates) &&
            p.location.coordinates.length === 2 &&
            Number.isFinite(Number(p.location.coordinates[0])) &&
            Number.isFinite(Number(p.location.coordinates[1])),
        )
        .map((p) => {
          const style = sourceStyle(p.waterSourceType);

          return (
            <CircleMarker
              key={p._id}
              center={[
                Number(p.location.coordinates[1]),
                Number(p.location.coordinates[0]),
              ]}
              radius={style.radius}
              pathOptions={{
                color: style.color,
                fillColor: style.color,
                fillOpacity: 0.8,
              }}
            >
              <Popup>
                <strong>{p.waterPointCode}</strong>

                {p.waterPointName && (
                  <p>{p.waterPointName}</p>
                )}

                <p>
                  {t("enum." + p.waterSourceType)} ·{" "}
                  {t("enum." + p.status)}
                </p>

                <p>
                  {p.region?.name || t("notRecorded")}
                  {" / "}
                  {p.district?.name || t("notRecorded")}
                  <br />
                  {p.villageOrSite || t("notRecorded")}
                </p>

                {p.distanceMeters !== undefined && (
                  <p>
                    {t("distance")}:{" "}
                    {(p.distanceMeters / 1000).toFixed(2)} km
                  </p>
                )}

                <Link
                  to={
                    "/water-registry/water-points/" +
                    p._id
                  }
                >
                  {t("view")}
                </Link>
              </Popup>
            </CircleMarker>
          );
        })}
    </MapContainer>
  );
}

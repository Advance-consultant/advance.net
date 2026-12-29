// // import { useEffect } from 'react';
// // import { Link } from 'react-router-dom';
// // import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
// // import 'leaflet/dist/leaflet.css';

// // function Bounds({ points }) {
// //   const map = useMap();
// //   useEffect(() => {
// //     if (points.length) map.fitBounds(points.map(p => p.coordinates), { padding: [30, 30], maxZoom: 11 });
// //   }, [map, points]);
// //   return null;
// // }
// // export default function PublicWaterMap({ points, labels }) {
// //   return <MapContainer center={[0.3, 42]} zoom={6} scrollWheelZoom={false} className="pwi-leaflet">
// //     <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
// //     <Bounds points={points} />
// //     {points.map((p, i) => <CircleMarker key={`${p.code}-${i}`} center={p.coordinates} radius={7} pathOptions={{ color: '#fff', weight: 2, fillColor: p.status === 'Functional' ? '#237d52' : p.status === 'Non-Functional' ? '#b45309' : '#247fa4', fillOpacity: 1 }}>
// //       <Popup><dl>{['code', 'type', 'region', 'district', 'village', 'status'].map(key => <div key={key}><dt><strong>{labels[key]}</strong></dt><dd>{p[key] || '—'}</dd></div>)}</dl>{p.code && <Link to={`/water-infrastructure/points/${encodeURIComponent(p.code)}`}>{labels.details || (labels.code === 'Water Point Code' ? 'View details' : 'Eeg faahfaahinta')} →</Link>}</Popup>
// //     </CircleMarker>)}
// //   </MapContainer>;
// // }

// import { useEffect } from "react";
// import { Link } from "react-router-dom";
// import {
//   MapContainer,
//   TileLayer,
//   CircleMarker,
//   Popup,
//   useMap,
// } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// const SOURCE_STYLES = {
//   BOREHOLE: {
//     label: "Borehole",
//     color: "#075985",
//   },

//   SHALLOW_WELL: {
//     label: "Shallow Well",
//     color: "#7e22ce",
//   },

//   BARKAD: {
//     label: "Barkad",
//     color: "#15803d",
//   },

//   WATER_PAN: {
//     label: "Water Pan",
//     color: "#c2410c",
//   },

//   WATER_KIOSK: {
//     label: "Water Kiosk",
//     color: "#4338ca",
//   },
// };

// const TYPE_LOOKUP = {
//   BOREHOLE: "BOREHOLE",
//   Borehole: "BOREHOLE",

//   SHALLOW_WELL: "SHALLOW_WELL",
//   "Shallow Well": "SHALLOW_WELL",

//   BARKAD: "BARKAD",
//   Barkad: "BARKAD",

//   WATER_PAN: "WATER_PAN",
//   "Water Pan": "WATER_PAN",

//   WATER_KIOSK: "WATER_KIOSK",
//   "Water Kiosk": "WATER_KIOSK",
// };

// const FALLBACK_STYLE = {
//   label: "Unknown",
//   color: "#64748b",
// };

// function getSourceStyle(type) {
//   const normalizedType = TYPE_LOOKUP[type];

//   return (
//     SOURCE_STYLES[normalizedType] ||
//     FALLBACK_STYLE
//   );
// }

// function Bounds({ points }) {
//   const map = useMap();

//   useEffect(() => {
//     const positions = points.map(
//       (point) => point.coordinates,
//     );

//     if (positions.length === 1) {
//       map.setView(positions[0], 11);
//     } else if (positions.length > 1) {
//       map.fitBounds(positions, {
//         padding: [30, 30],
//         maxZoom: 11,
//       });
//     }

//     /*
//      * Important:
//      * Recalculate Leaflet dimensions after the
//      * surrounding layout has finished rendering.
//      */
//     const timer = setTimeout(() => {
//       map.invalidateSize();
//     }, 100);

//     return () => clearTimeout(timer);
//   }, [map, points]);

//   return null;
// }

// export default function PublicWaterMap({
//   points = [],
//   labels = {},
// }) {
//   const validPoints = points.filter(
//     (point) =>
//       Array.isArray(point.coordinates) &&
//       point.coordinates.length === 2 &&
//       Number.isFinite(
//         Number(point.coordinates[0]),
//       ) &&
//       Number.isFinite(
//         Number(point.coordinates[1]),
//       ) &&
//       Math.abs(
//         Number(point.coordinates[0]),
//       ) <= 90 &&
//       Math.abs(
//         Number(point.coordinates[1]),
//       ) <= 180,
//   );

//   const isSomali =
//     labels.code &&
//     labels.code !== "Water Point Code";

//   const legendLabels = {
//     BOREHOLE: isSomali
//       ? "Ceel Dheer"
//       : "Borehole",

//     SHALLOW_WELL: isSomali
//       ? "Ceel Gaaban"
//       : "Shallow Well",

//     BARKAD: "Barkad",

//     WATER_PAN: "Water Pan",

//     WATER_KIOSK: "Water Kiosk",
//   };

//   return (
//     <div
//       className="pwi-public-map-wrapper"
//       style={{
//         width: "100%",
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//       }}
//     >
//       {/* MAP */}
//       <MapContainer
//         center={[0.3, 42]}
//         zoom={6}
//         scrollWheelZoom={false}
//         className="pwi-leaflet"
//         style={{
//           width: "100%",
//           flex: "1 1 auto",
//           minHeight: "190px",
//         }}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//         />

//         <Bounds points={validPoints} />

//         {validPoints.map(
//           (point, index) => {
//             const sourceStyle =
//               getSourceStyle(point.type);

//             return (
//               <CircleMarker
//                 key={`${
//                   point.code ||
//                   "water-point"
//                 }-${index}`}
//                 center={[
//                   Number(
//                     point.coordinates[0],
//                   ),
//                   Number(
//                     point.coordinates[1],
//                   ),
//                 ]}
//                 radius={7}
//                 pathOptions={{
//                   color: "#ffffff",
//                   weight: 2,
//                   fillColor:
//                     sourceStyle.color,
//                   fillOpacity: 1,
//                 }}
//               >
//                 <Popup>
//                   <dl>
//                     {[
//                       "code",
//                       "type",
//                       "region",
//                       "district",
//                       "village",
//                       "status",
//                     ].map((key) => (
//                       <div key={key}>
//                         <dt>
//                           <strong>
//                             {labels[key] ||
//                               key}
//                           </strong>
//                         </dt>

//                         <dd>
//                           {point[key] ||
//                             "—"}
//                         </dd>
//                       </div>
//                     ))}
//                   </dl>

//                   {point.code && (
//                     <Link
//                       to={`/water-infrastructure/points/${encodeURIComponent(
//                         point.code,
//                       )}`}
//                     >
//                       {labels.details ||
//                         (labels.code ===
//                         "Water Point Code"
//                           ? "View details"
//                           : "Eeg faahfaahinta")}{" "}
//                       →
//                     </Link>
//                   )}
//                 </Popup>
//               </CircleMarker>
//             );
//           },
//         )}
//       </MapContainer>

//       {/* WATER SOURCE TYPE LEGEND */}
//       <div
//         className="pwi-map-legend"
//         aria-label={
//           isSomali
//             ? "Noocyada goobaha biyaha"
//             : "Water point types"
//         }
//       >
//         {Object.entries(
//           SOURCE_STYLES,
//         ).map(([type, style]) => (
//           <div
//             className="pwi-map-legend-item"
//             key={type}
//           >
//             <span
//               className="pwi-map-legend-dot"
//               style={{
//                 backgroundColor:
//                   style.color,
//               }}
//               aria-hidden="true"
//             />

//             <span>
//               {legendLabels[type] ||
//                 style.label}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

/*
 * Water source styles
 */
const SOURCE_STYLES = {
  BOREHOLE: {
    label: "Borehole",
    color: "#075985",
  },

  SHALLOW_WELL: {
    label: "Shallow Well",
    color: "#7e22ce",
  },

  BARKAD: {
    label: "Barkad",
    color: "#15803d",
  },

  WATER_PAN: {
    label: "Water Pan",
    color: "#c2410c",
  },

  WATER_KIOSK: {
    label: "Water Kiosk",
    color: "#4338ca",
  },
};

/*
 * Normalize different water source type values
 */
const TYPE_LOOKUP = {
  BOREHOLE: "BOREHOLE",
  Borehole: "BOREHOLE",
  borehole: "BOREHOLE",

  SHALLOW_WELL: "SHALLOW_WELL",
  "Shallow Well": "SHALLOW_WELL",
  shallow_well: "SHALLOW_WELL",

  BARKAD: "BARKAD",
  Barkad: "BARKAD",
  barkad: "BARKAD",

  WATER_PAN: "WATER_PAN",
  "Water Pan": "WATER_PAN",
  water_pan: "WATER_PAN",

  WATER_KIOSK: "WATER_KIOSK",
  "Water Kiosk": "WATER_KIOSK",
  water_kiosk: "WATER_KIOSK",
};

/*
 * Fallback if an unknown water source type is received
 */
const FALLBACK_STYLE = {
  label: "Unknown",
  color: "#64748b",
};

/*
 * Get the correct map marker style
 */
function getSourceStyle(type) {
  const normalizedType = TYPE_LOOKUP[type];

  return SOURCE_STYLES[normalizedType] || FALLBACK_STYLE;
}

/*
 * Automatically fit the map around available points
 */
function Bounds({ points }) {
  const map = useMap();

  useEffect(() => {
    const positions = points.map((point) => [
      Number(point.coordinates[0]),
      Number(point.coordinates[1]),
    ]);

    if (positions.length === 1) {
      map.setView(positions[0], 11);
    } else if (positions.length > 1) {
      map.fitBounds(positions, {
        padding: [30, 30],
        maxZoom: 11,
      });
    }

    /*
     * Recalculate Leaflet dimensions after
     * the surrounding layout has rendered.
     */
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => clearTimeout(timer);
  }, [map, points]);

  return null;
}

/*
 * Public Water Infrastructure Map
 */
export default function PublicWaterMap({
  points = [],
  labels = {},
  language = "en",
}) {
  /*
   * Only keep points with valid coordinates
   */
  const validPoints = points.filter(
    (point) =>
      Array.isArray(point.coordinates) &&
      point.coordinates.length === 2 &&
      Number.isFinite(Number(point.coordinates[0])) &&
      Number.isFinite(Number(point.coordinates[1])) &&
      Math.abs(Number(point.coordinates[0])) <= 90 &&
      Math.abs(Number(point.coordinates[1])) <= 180,
  );

  /*
   * Language detection
   *
   * IMPORTANT:
   * Do not determine the language from labels.code.
   * The actual language is passed directly to this component.
   */
  const isSomali = language === "so";

  /*
   * Map legend translations
   */
  const legendLabels = {
    BOREHOLE: isSomali ? "Ceel Dheer" : "Borehole",

    SHALLOW_WELL: isSomali
      ? "Ceel Gaaban"
      : "Shallow Well",

    BARKAD: "Barkad",

    WATER_PAN: isSomali
      ? "Balli Biyood"
      : "Water Pan",

    WATER_KIOSK: isSomali
      ? "Kiyuus Biyood"
      : "Water Kiosk",
  };

  /*
   * Popup button translation
   */
  const detailsLabel =
    labels.details ||
    (isSomali
      ? "Eeg faahfaahinta"
      : "View details");

  return (
    <div
      className="pwi-public-map-wrapper"
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* MAP */}
      <MapContainer
        center={[0.3, 42]}
        zoom={6}
        scrollWheelZoom={false}
        className="pwi-leaflet"
        style={{
          width: "100%",
          flex: "1 1 auto",
          minHeight: "190px",
        }}
      >
        {/* OPENSTREETMAP */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* AUTO FIT MAP */}
        <Bounds points={validPoints} />

        {/* WATER POINT MARKERS */}
        {validPoints.map((point, index) => {
          const sourceStyle = getSourceStyle(
            point.type,
          );

          return (
            <CircleMarker
              key={`${
                point.code || "water-point"
              }-${index}`}
              center={[
                Number(point.coordinates[0]),
                Number(point.coordinates[1]),
              ]}
              radius={7}
              pathOptions={{
                color: "#ffffff",
                weight: 2,
                fillColor: sourceStyle.color,
                fillOpacity: 1,
              }}
            >
              {/* POPUP */}
              <Popup>
                <dl>
                  {[
                    "code",
                    "type",
                    "region",
                    "district",
                    "village",
                    "status",
                  ].map((key) => (
                    <div key={key}>
                      <dt>
                        <strong>
                          {labels[key] || key}
                        </strong>
                      </dt>

                      <dd>
                        {point[key] || "—"}
                      </dd>
                    </div>
                  ))}
                </dl>

                {point.code && (
                  <Link
                    to={`/water-infrastructure/points/${encodeURIComponent(
                      point.code,
                    )}`}
                  >
                    {detailsLabel} →
                  </Link>
                )}
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* WATER SOURCE TYPE LEGEND */}
      <div
        className="pwi-map-legend"
        aria-label={
          isSomali
            ? "Noocyada goobaha biyaha"
            : "Water point types"
        }
      >
        {Object.entries(SOURCE_STYLES).map(
          ([type, style]) => (
            <div
              className="pwi-map-legend-item"
              key={type}
            >
              <span
                className="pwi-map-legend-dot"
                style={{
                  backgroundColor: style.color,
                }}
                aria-hidden="true"
              />

              <span>
                {legendLabels[type] ||
                  style.label}
              </span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
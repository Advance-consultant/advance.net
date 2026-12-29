// import { useEffect, useState } from 'react';
// import { API_BASE_URL } from '../lib/apiConfig';

// // Anonymous public projection; never use the authenticated registry API.
// export const publicEndpoint = import.meta.env.VITE_PUBLIC_WATER_OVERVIEW_URL || `${API_BASE_URL.replace(/\/$/, '')}/api/public/water-infrastructure`;
// const count = value => Number.isSafeInteger(value) && value >= 0 ? value : null;
// const label = value => typeof value === 'string' ? value.slice(0, 160) : '';
// export function publicSnapshot(raw) {
//   if (!raw || raw.public !== true || !raw.summary || !Array.isArray(raw.regions) || raw.gis?.type !== 'FeatureCollection' || !Array.isArray(raw.gis.features)) throw new Error('Invalid public snapshot');
//   const keys = ['total', 'boreholes', 'shallowWells', 'functional', 'nonFunctional', 'underMaintenance'];
//   const summary = Object.fromEntries(keys.map(key => [key, count(raw.summary[key])]));
//   if (Object.values(summary).some(value => value === null)) throw new Error('Invalid summary');
//   const regions = raw.regions.filter(r => r && label(r.name) && count(r.count) !== null).map(r => ({ name: label(r.name), count: r.count }));
//   const points = raw.gis.features.flatMap(feature => {
//     const coordinates = feature?.geometry?.coordinates;
//     if (feature?.geometry?.type !== 'Point' || !Array.isArray(coordinates)) return [];
//     const [lng, lat] = coordinates;
//     if (!Number.isFinite(lng) || !Number.isFinite(lat) || Math.abs(lng) > 180 || Math.abs(lat) > 90) return [];
//     const p = feature.properties || {};
//     return [{ coordinates: [lat, lng], ...Object.fromEntries(['code', 'type', 'region', 'district', 'village', 'status'].map(key => [key, label(p[key])])) }];
//   });
//   return { summary, regions, points };
// }

// export function useWaterSnapshot(endpoint = publicEndpoint) {
//   const [revision, setRevision] = useState(0);
//   const [state, setState] = useState({ loading: Boolean(endpoint), data: null, error: false });
//   useEffect(() => {
//     if (!endpoint) return;
//     const controller = new AbortController();
//     const timeout = setTimeout(() => controller.abort(), 15000);
//     let active = true;
//     setState({ loading: true, data: null, error: false });
//     // Native fetch deliberately avoids admin Axios interceptors and tokens.
//     fetch(endpoint, { credentials: 'omit', signal: controller.signal, headers: { Accept: 'application/json' } })
//       .then(async response => {
//         if (response.status === 404 || response.status === 204) return null;
//         if (!response.ok) throw new Error('Public data unavailable');
//         return publicSnapshot(await response.json());
//       })
//       .then(data => { if (active) setState({ loading: false, data, error: false }); })
//       .catch(() => { if (active) setState({ loading: false, data: null, error: true }); })
//       .finally(() => clearTimeout(timeout));
//     return () => { active = false; clearTimeout(timeout); controller.abort(); };
//   }, [endpoint, revision]);
//   return { ...state, retry: () => setRevision(value => value + 1) };
// }


import { useEffect, useState } from "react";

import { API_BASE_URL } from "../lib/apiConfig";

// Anonymous public projection; never use the authenticated registry API.
export const publicEndpoint =
  import.meta.env.VITE_PUBLIC_WATER_OVERVIEW_URL ||
  `${API_BASE_URL.replace(/\/$/, "")}/api/public/water-infrastructure`;

const count = (value) =>
  Number.isSafeInteger(value) && value >= 0
    ? value
    : null;

const label = (value) =>
  typeof value === "string"
    ? value.slice(0, 160)
    : "";

export function publicSnapshot(raw) {
  if (
    !raw ||
    raw.public !== true ||
    !raw.summary ||
    !Array.isArray(raw.regions) ||
    raw.gis?.type !== "FeatureCollection" ||
    !Array.isArray(raw.gis.features)
  ) {
    throw new Error("Invalid public snapshot");
  }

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

  const summary = Object.fromEntries(
    keys.map((key) => [
      key,
      count(raw.summary[key]),
    ]),
  );

  if (
    Object.values(summary).some(
      (value) => value === null,
    )
  ) {
    throw new Error("Invalid summary");
  }

  const regions = raw.regions
    .filter(
      (region) =>
        region &&
        label(region.name) &&
        count(region.count) !== null,
    )
    .map((region) => ({
      name: label(region.name),
      count: region.count,
    }));

  const points = raw.gis.features.flatMap(
    (feature) => {
      const coordinates =
        feature?.geometry?.coordinates;

      if (
        feature?.geometry?.type !== "Point" ||
        !Array.isArray(coordinates)
      ) {
        return [];
      }

      const [lng, lat] = coordinates;

      if (
        !Number.isFinite(lng) ||
        !Number.isFinite(lat) ||
        Math.abs(lng) > 180 ||
        Math.abs(lat) > 90
      ) {
        return [];
      }

      const properties =
        feature.properties || {};

      return [
        {
          coordinates: [lat, lng],

          ...Object.fromEntries(
            [
              "code",
              "type",
              "region",
              "district",
              "village",
              "status",
            ].map((key) => [
              key,
              label(properties[key]),
            ]),
          ),
        },
      ];
    },
  );

  return {
    summary,
    regions,
    points,
  };
}

export function useWaterSnapshot(
  endpoint = publicEndpoint,
) {
  const [revision, setRevision] =
    useState(0);

  const [state, setState] = useState({
    loading: Boolean(endpoint),
    data: null,
    error: false,
  });

  useEffect(() => {
    if (!endpoint) return;

    const controller =
      new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      15000,
    );

    let active = true;

    setState({
      loading: true,
      data: null,
      error: false,
    });

    // Native fetch deliberately avoids admin Axios
    // interceptors and authentication tokens.
    fetch(endpoint, {
      credentials: "omit",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
    })
      .then(async (response) => {
        if (
          response.status === 404 ||
          response.status === 204
        ) {
          return null;
        }

        if (!response.ok) {
          throw new Error(
            "Public data unavailable",
          );
        }

        return publicSnapshot(
          await response.json(),
        );
      })
      .then((data) => {
        if (active) {
          setState({
            loading: false,
            data,
            error: false,
          });
        }
      })
      .catch(() => {
        if (active) {
          setState({
            loading: false,
            data: null,
            error: true,
          });
        }
      })
      .finally(() => {
        clearTimeout(timeout);
      });

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [endpoint, revision]);

  return {
    ...state,

    retry: () =>
      setRevision(
        (value) => value + 1,
      ),
  };
}
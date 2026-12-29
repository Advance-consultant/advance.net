// import axios from "axios";
// import { API_BASE_URL } from "../lib/apiConfig";
// import { getAccessToken, unauthorized } from "../lib/auth";
// export const registryClient = axios.create({
//   baseURL: API_BASE_URL.replace(/\/+$/, "") + "/api/water-registry",
//   timeout: 30000,
// });
// registryClient.interceptors.request.use((config) => {
//   const token = getAccessToken();
//   if (!token) {
//     unauthorized();
//     return Promise.reject(new Error("Session expired"));
//   }
//   config.headers.Authorization = "Bearer " + token;
//   return config;
// });
// registryClient.interceptors.response.use(
//   (r) => r,
//   async (error) => {
//     if (error.response?.status === 401) unauthorized();
//     let data = error.response?.data;
//     if (data instanceof Blob) {
//       try {
//         data = JSON.parse(await data.text());
//       } catch {
//         data = {};
//       }
//     }
//     error.status = error.response?.status;
//     error.fields = Object.fromEntries(
//       (data?.errors || []).map((e) => [e.field, e.message]),
//     );
//     error.message = data?.message || error.message;
//     return Promise.reject(error);
//   },
// );
// export const cleanQuery = (q) =>
//   Object.fromEntries(
//     Object.entries(q || {}).filter(
//       ([, v]) => v !== "" && v !== null && v !== undefined,
//     ),
//   );
// const get = (url, params, signal) =>
//   registryClient
//     .get(url, { params: cleanQuery(params), signal })
//     .then((r) => r.data);
// const write = (method, url, body) =>
//   registryClient[method](url, body).then((r) => r.data);
// const remove = (url) => registryClient.delete(url).then((r) => r.data);
// const upload = (url, files) => {
//   const body = new FormData();
//   files.forEach((f) => body.append("files", f));
//   return write("post", url, body);
// };
// const blob = (url, signal) =>
//   registryClient.get(url, { responseType: "blob", signal }).then((r) => r.data);
// export const waterRegistryApi = {
//   getRegions: (q, s) => get("/regions", q, s),
//   createRegion: (b) => write("post", "/regions", b),
//   updateRegion: (id, b) => write("put", "/regions/" + id, b),
//   deactivateRegion: (id) => remove("/regions/" + id),
//   getDistricts: (q, s) => get("/districts", q, s),
//   createDistrict: (b) => write("post", "/districts", b),
//   updateDistrict: (id, b) => write("put", "/districts/" + id, b),
//   deactivateDistrict: (id) => remove("/districts/" + id),
//   getWaterPoints: (q, s) => get("/water-points", q, s),
//   getWaterPoint: (id, s) => get("/water-points/" + id, {}, s),
//   createWaterPoint: (b) => write("post", "/water-points", b),
//   updateWaterPoint: (id, b) => write("put", "/water-points/" + id, b),
//   archiveWaterPoint: (id) => remove("/water-points/" + id),
//   getGISMarkers: (q, s) => get("/gis", q, s),
//   getNearbyWaterPoints: (q, s) => get("/nearby", q, s),
//   getSummary: (q, s) => get("/summary", q, s),
//   createAssessment: (id, b) =>
//     write("post", "/water-points/" + id + "/assessments", b),
//   getAssessments: (id, q, s) =>
//     get("/water-points/" + id + "/assessments", q, s),
//   getAssessment: (id, s) => get("/assessments/" + id, {}, s),
//   uploadWaterPointPhotos: (id, f) =>
//     upload("/water-points/" + id + "/photos", f),
//   uploadWaterPointDocuments: (id, f) =>
//     upload("/water-points/" + id + "/documents", f),
//   uploadAssessmentPhotos: (id, f) =>
//     upload("/assessments/" + id + "/photos", f),
//   downloadWaterPointFile: (id, file, s) =>
//     blob("/water-points/" + id + "/files/" + file, s),
//   downloadAssessmentFile: (id, file, s) =>
//     blob("/assessments/" + id + "/files/" + file, s),
// };

import axios from "axios";

import {
  API_BASE_URL,
} from "../lib/apiConfig";

import {
  getAccessToken,
  unauthorized,
} from "../lib/auth";

/*
|--------------------------------------------------------------------------
| REGISTRY AXIOS CLIENT
|--------------------------------------------------------------------------
*/

export const registryClient =
  axios.create({
    baseURL:
      API_BASE_URL.replace(
        /\/+$/,
        "",
      ) +
      "/api/water-registry",

    timeout: 30000,
  });

/*
|--------------------------------------------------------------------------
| REQUEST INTERCEPTOR
|--------------------------------------------------------------------------
*/

registryClient.interceptors.request.use(
  (config) => {
    const token =
      getAccessToken();

    if (!token) {
      unauthorized();

      return Promise.reject(
        new Error(
          "Session expired",
        ),
      );
    }

    config.headers.Authorization =
      "Bearer " + token;

    return config;
  },
);

/*
|--------------------------------------------------------------------------
| RESPONSE INTERCEPTOR
|--------------------------------------------------------------------------
*/

registryClient.interceptors.response.use(
  (response) =>
    response,

  async (error) => {
    if (
      error.response
        ?.status === 401
    ) {
      unauthorized();
    }

    let data =
      error.response?.data;

    /*
     * Blob responses may contain JSON error
     * payloads when downloads fail.
     */
    if (
      data instanceof Blob
    ) {
      try {
        data =
          JSON.parse(
            await data.text(),
          );
      } catch {
        data = {};
      }
    }

    error.status =
      error.response?.status;

    error.fields =
      Object.fromEntries(
        (
          data?.errors ||
          []
        ).map(
          (item) => [
            item.field,
            item.message,
          ],
        ),
      );

    error.message =
      data?.message ||
      error.message;

    return Promise.reject(
      error,
    );
  },
);

/*
|--------------------------------------------------------------------------
| QUERY CLEANER
|--------------------------------------------------------------------------
*/

export const cleanQuery = (
  query,
) =>
  Object.fromEntries(
    Object.entries(
      query || {},
    ).filter(
      ([, value]) =>
        value !== "" &&
        value !== null &&
        value !==
          undefined,
    ),
  );

/*
|--------------------------------------------------------------------------
| GENERIC REQUEST HELPERS
|--------------------------------------------------------------------------
*/

const get = (
  url,
  params,
  signal,
) =>
  registryClient
    .get(url, {
      params:
        cleanQuery(
          params,
        ),

      signal,
    })
    .then(
      (response) =>
        response.data,
    );

const write = (
  method,
  url,
  body,
) =>
  registryClient[
    method
  ](url, body).then(
    (response) =>
      response.data,
  );

const remove = (
  url,
) =>
  registryClient
    .delete(url)
    .then(
      (response) =>
        response.data,
    );

/*
|--------------------------------------------------------------------------
| FILE UPLOAD
|--------------------------------------------------------------------------
*/

const upload = (
  url,
  files,
) => {
  const body =
    new FormData();

  files.forEach(
    (file) => {
      body.append(
        "files",
        file,
      );
    },
  );

  return write(
    "post",
    url,
    body,
  );
};

/*
|--------------------------------------------------------------------------
| FILE DOWNLOAD
|--------------------------------------------------------------------------
*/

const blob = (
  url,
  signal,
) =>
  registryClient
    .get(url, {
      responseType:
        "blob",

      signal,
    })
    .then(
      (response) =>
        response.data,
    );

/*
|--------------------------------------------------------------------------
| WATER REGISTRY API
|--------------------------------------------------------------------------
*/

export const waterRegistryApi = {
  /*
  |--------------------------------------------------------------------------
  | REGIONS
  |--------------------------------------------------------------------------
  */

  getRegions: (
    query,
    signal,
  ) =>
    get(
      "/regions",
      query,
      signal,
    ),

  createRegion: (
    body,
  ) =>
    write(
      "post",
      "/regions",
      body,
    ),

  updateRegion: (
    id,
    body,
  ) =>
    write(
      "put",
      "/regions/" +
        id,
      body,
    ),

  deactivateRegion: (
    id,
  ) =>
    remove(
      "/regions/" +
        id,
    ),

  /*
  |--------------------------------------------------------------------------
  | DISTRICTS
  |--------------------------------------------------------------------------
  */

  getDistricts: (
    query,
    signal,
  ) =>
    get(
      "/districts",
      query,
      signal,
    ),

  createDistrict: (
    body,
  ) =>
    write(
      "post",
      "/districts",
      body,
    ),

  updateDistrict: (
    id,
    body,
  ) =>
    write(
      "put",
      "/districts/" +
        id,
      body,
    ),

  deactivateDistrict: (
    id,
  ) =>
    remove(
      "/districts/" +
        id,
    ),

  /*
  |--------------------------------------------------------------------------
  | WATER SOURCES
  |--------------------------------------------------------------------------
  */

  getWaterPoints: (
    query,
    signal,
  ) =>
    get(
      "/water-points",
      query,
      signal,
    ),

  getWaterPoint: (
    id,
    signal,
  ) =>
    get(
      "/water-points/" +
        id,
      {},
      signal,
    ),

  createWaterPoint: (
    body,
  ) =>
    write(
      "post",
      "/water-points",
      body,
    ),

  updateWaterPoint: (
    id,
    body,
  ) =>
    write(
      "put",
      "/water-points/" +
        id,
      body,
    ),

  archiveWaterPoint: (
    id,
  ) =>
    remove(
      "/water-points/" +
        id,
    ),

  /*
  |--------------------------------------------------------------------------
  | GIS
  |--------------------------------------------------------------------------
  */

  getGISMarkers: (
    query,
    signal,
  ) =>
    get(
      "/gis",
      query,
      signal,
    ),

  getNearbyWaterPoints: (
    query,
    signal,
  ) =>
    get(
      "/nearby",
      query,
      signal,
    ),

  /*
  |--------------------------------------------------------------------------
  | WATER SOURCE REGISTRY SUMMARY
  |--------------------------------------------------------------------------
  */

  getSummary: (
    query,
    signal,
  ) =>
    get(
      "/summary",
      query,
      signal,
    ),

  /*
  |--------------------------------------------------------------------------
  | CREATE ASSESSMENT
  |--------------------------------------------------------------------------
  */

  createAssessment: (
    waterPointId,
    body,
  ) =>
    write(
      "post",
      "/water-points/" +
        waterPointId +
        "/assessments",
      body,
    ),

  /*
  |--------------------------------------------------------------------------
  | WATER SOURCE ASSESSMENT HISTORY
  |--------------------------------------------------------------------------
  */

  getAssessments: (
    waterPointId,
    query,
    signal,
  ) =>
    get(
      "/water-points/" +
        waterPointId +
        "/assessments",
      query,
      signal,
    ),

  /*
  |--------------------------------------------------------------------------
  | LATEST ASSESSMENT
  |--------------------------------------------------------------------------
  */

  getLatestAssessment: (
    waterPointId,
    signal,
  ) =>
    get(
      "/water-points/" +
        waterPointId +
        "/assessments/latest",
      {},
      signal,
    ),

  /*
  |--------------------------------------------------------------------------
  | SINGLE ASSESSMENT
  |--------------------------------------------------------------------------
  */

  getAssessment: (
    assessmentId,
    signal,
  ) =>
    get(
      "/assessments/" +
        assessmentId,
      {},
      signal,
    ),

  /*
  |--------------------------------------------------------------------------
  | MY ASSESSMENTS
  |--------------------------------------------------------------------------
  |
  | Used by:
  |
  | water_assessor
  | admin
  | water
  |
  */

  getMyAssessments: (
    query,
    signal,
  ) =>
    get(
      "/assessments/mine",
      query,
      signal,
    ),

  /*
  |--------------------------------------------------------------------------
  | WATER SOURCE PHOTOS
  |--------------------------------------------------------------------------
  */

  uploadWaterPointPhotos: (
    id,
    files,
  ) =>
    upload(
      "/water-points/" +
        id +
        "/photos",
      files,
    ),

  /*
  |--------------------------------------------------------------------------
  | WATER SOURCE DOCUMENTS
  |--------------------------------------------------------------------------
  */

  uploadWaterPointDocuments:
    (
      id,
      files,
    ) =>
      upload(
        "/water-points/" +
          id +
          "/documents",
        files,
      ),

  /*
  |--------------------------------------------------------------------------
  | LEGACY ASSESSMENT PHOTOS
  |--------------------------------------------------------------------------
  */

  uploadAssessmentPhotos:
    (
      id,
      files,
    ) =>
      upload(
        "/assessments/" +
          id +
          "/photos",
        files,
      ),

  /*
  |--------------------------------------------------------------------------
  | NEW ASSESSMENT EVIDENCE
  |--------------------------------------------------------------------------
  |
  | Supports:
  |
  | JPEG
  | PNG
  | PDF
  |
  */

  uploadAssessmentEvidence:
    (
      assessmentId,
      files,
    ) =>
      upload(
        "/assessments/" +
          assessmentId +
          "/evidence",
        files,
      ),

  /*
  |--------------------------------------------------------------------------
  | WATER SOURCE FILE DOWNLOAD
  |--------------------------------------------------------------------------
  */

  downloadWaterPointFile:
    (
      id,
      fileId,
      signal,
    ) =>
      blob(
        "/water-points/" +
          id +
          "/files/" +
          fileId,
        signal,
      ),

  /*
  |--------------------------------------------------------------------------
  | ASSESSMENT FILE DOWNLOAD
  |--------------------------------------------------------------------------
  */

  downloadAssessmentFile:
    (
      assessmentId,
      fileId,
      signal,
    ) =>
      blob(
        "/assessments/" +
          assessmentId +
          "/files/" +
          fileId,
        signal,
      ),

  /*
  |--------------------------------------------------------------------------
  | ASSESSMENT REPORT LIST
  |--------------------------------------------------------------------------
  |
  | admin / water only
  |
  */

  getAssessmentReports:
    (
      query,
      signal,
    ) =>
      get(
        "/assessment-reports",
        query,
        signal,
      ),

  /*
  |--------------------------------------------------------------------------
  | ASSESSMENT REPORT SUMMARY
  |--------------------------------------------------------------------------
  */

  getAssessmentReportSummary:
    (
      query,
      signal,
    ) =>
      get(
        "/assessment-reports/summary",
        query,
        signal,
      ),

  /*
  |--------------------------------------------------------------------------
  | OFFICIAL 42-COLUMN EXPORT
  |--------------------------------------------------------------------------
  */

  exportAssessmentReport:
    (
      query,
      signal,
    ) =>
      registryClient
        .get(
          "/assessment-reports/export",
          {
            params:
              cleanQuery(
                query,
              ),

            responseType:
              "blob",

            signal,
          },
        )
        .then(
          (response) =>
            response.data,
        ),
};
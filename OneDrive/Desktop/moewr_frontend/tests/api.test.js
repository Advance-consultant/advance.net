import { beforeEach, it, expect, vi } from "vitest";
import axios from "axios";
import { saveAuth, clearAuth, getAccessToken } from "../src/lib/auth";
import {
  registryClient,
  waterRegistryApi as api,
} from "../src/services/waterRegistryApi";
vi.mock("../src/lib/auth", async (original) => {
  const actual = await original();
  return { ...actual, unauthorized: vi.fn(() => actual.clearAuth()) };
});
import { unauthorized } from "../src/lib/auth";
const session = () => ({
  token:
    btoa("{}") +
    "." +
    btoa(JSON.stringify({ exp: Date.now() / 1000 + 3600 })) +
    ".sig",
  user: { id: "u" },
  role: "water",
});
let requests;
beforeEach(() => {
  requests = [];
  saveAuth(session());
  registryClient.defaults.adapter = async (config) => {
    requests.push(config);
    return {
      data: { success: true, data: [], meta: { page: 1, pages: 0, total: 0 } },
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    };
  };
});
it("attaches canonical Bearer and exact serialized filter params to all read scopes", async () => {
  const q = {
    region: "a".repeat(24),
    district: "b".repeat(24),
    waterSourceType: "BOREHOLE",
    isActive: false,
    search: "",
  };
  await api.getWaterPoints(q);
  await api.getGISMarkers(q);
  await api.getSummary(q);
  expect(requests.map((r) => r.url)).toEqual([
    "/water-points",
    "/gis",
    "/summary",
  ]);
  for (const r of requests) {
    expect(r.headers.Authorization).toBe("Bearer " + getAccessToken());
    expect(r.params).toEqual({ ...q, search: undefined });
    expect(r.baseURL).toBe("http://127.0.0.1:39999/api/water-registry");
  }
});
it("401 clears auth while 403 retains it and carries field errors", async () => {
  registryClient.defaults.adapter = async (config) => {
    throw new axios.AxiosError("Denied", "ERR_BAD_RESPONSE", config, null, {
      status: 401,
      data: { message: "Invalid session" },
      config,
    });
  };
  await expect(api.getRegions()).rejects.toMatchObject({ status: 401 });
  expect(unauthorized).toHaveBeenCalled();
  expect(localStorage.getItem("admin")).toBeNull();
  saveAuth(session());
  registryClient.defaults.adapter = async (config) => {
    throw new axios.AxiosError("Denied", "ERR_BAD_RESPONSE", config, null, {
      status: 403,
      data: {
        message: "Role denied",
        errors: [{ field: "name", message: "invalid" }],
      },
      config,
    });
  };
  await expect(api.getRegions()).rejects.toMatchObject({
    status: 403,
    fields: { name: "invalid" },
  });
  expect(localStorage.getItem("admin")).not.toBeNull();
});
it("multipart uses one files field per file with Bearer", async () => {
  const file = new File(["png"], "a.png", { type: "image/png" });
  await api.uploadWaterPointPhotos("p", [file, file]);
  expect(requests[0].url).toBe("/water-points/p/photos");
  expect([...requests[0].data.keys()]).toEqual(["files", "files"]);
  expect(requests[0].headers.Authorization).toMatch(/^Bearer /);
});
it("private downloads use fixed authenticated blob endpoints, not supplied URLs", async () => {
  await api.downloadWaterPointFile("p", "f");
  await api.downloadAssessmentFile("a", "f");
  expect(requests.map((r) => r.url)).toEqual([
    "/water-points/p/files/f",
    "/assessments/a/files/f",
  ]);
  expect(requests.every((r) => r.responseType === "blob")).toBe(true);
});
it("cancellation is passed to the transport without fallback retries", async () => {
  const c = new AbortController();
  c.abort();
  await expect(api.getWaterPoints({}, c.signal)).rejects.toMatchObject({
    code: "ERR_CANCELED",
  });
  expect(requests).toHaveLength(0);
});
it("all mutation endpoints match the dedicated contract", async () => {
  await api.createRegion({ name: "R" });
  await api.updateRegion("r", { name: "R2" });
  await api.deactivateRegion("r");
  await api.createDistrict({ region: "r", name: "D" });
  await api.updateDistrict("d", { name: "D2" });
  await api.deactivateDistrict("d");
  await api.createWaterPoint({ status: "FUNCTIONAL" });
  await api.updateWaterPoint("p", { status: "UNKNOWN" });
  await api.archiveWaterPoint("p");
  await api.createAssessment("p", { status: "UNKNOWN" });
  expect(requests.map((r) => [r.method, r.url])).toEqual([
    ["post", "/regions"],
    ["put", "/regions/r"],
    ["delete", "/regions/r"],
    ["post", "/districts"],
    ["put", "/districts/d"],
    ["delete", "/districts/d"],
    ["post", "/water-points"],
    ["put", "/water-points/p"],
    ["delete", "/water-points/p"],
    ["post", "/water-points/p/assessments"],
  ]);
  clearAuth();
});

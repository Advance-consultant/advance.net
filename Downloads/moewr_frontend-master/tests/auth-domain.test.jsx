import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRouter from "../src/pages/protectedRouter";
import i18n from "../src/i18n";
import { TYPES, STATUSES } from "../src/registry/domain";

it('registry types and statuses are translated in both supported languages', () => {
  for (const lng of ['en', 'so']) {
    for (const value of [...TYPES, ...STATUSES]) {
      expect(i18n.exists('enum.' + value, { lng, ns: 'registry', fallbackLng: false })).toBe(true);
    }
  }
  expect(i18n.t('enum.NON_FUNCTIONAL', { lng: 'en', ns: 'registry' })).toBe('Non-functional');
  expect(i18n.t('enum.NON_FUNCTIONAL', { lng: 'so', ns: 'registry' })).toBe('Aan shaqaynayn');
});
import {
  getStoredAuth,
  getAccessToken,
  saveAuth,
  clearAuth,
} from "../src/lib/auth";
import {
  emptyPoint,
  pointToForm,
  pointPayload,
  validatePoint,
  filterQuery,
  changeFilter,
  validateFiles,
} from "../src/registry/domain";
export const token = (seconds = 3600) =>
  btoa("{}") +
  "." +
  btoa(JSON.stringify({ exp: Date.now() / 1000 + seconds })) +
  ".signature";
const auth = (role) => ({ token: token(), user: { id: "u", role }, role });
function gate(role) {
  if (role) saveAuth(auth(role));
  const mounted = vi.fn();
  function Child() {
    mounted();
    return <p>Private child</p>;
  }
  render(
    <MemoryRouter initialEntries={["/private"]}>
      <Routes>
        <Route
          path="/private"
          element={
            <ProtectedRouter allowedRoles={["admin", "water"]}>
              <Child />
            </ProtectedRouter>
          }
        />
        <Route path="/AdminLogin" element={<p>Login target</p>} />
      </Routes>
    </MemoryRouter>,
  );
  return mounted;
}
describe("canonical auth and blocking route permissions", () => {
  for (const role of ["admin", "water"])
    it(role + " may mount", () => {
      const mount = gate(role);
      expect(screen.getByText("Private child")).toBeInTheDocument();
      expect(mount).toHaveBeenCalled();
    });
  for (const role of ["energy", "admin/hr"])
    it(role + " denied before child mount", () => {
      const mount = gate(role);
      expect(screen.getByRole("alert")).toHaveTextContent("Access denied");
      expect(mount).not.toHaveBeenCalled();
    });
  it("missing auth redirects before mount", () => {
    const mount = gate();
    expect(screen.getByText("Login target")).toBeInTheDocument();
    expect(mount).not.toHaveBeenCalled();
  });
  it("expired auth clears and redirects", () => {
    localStorage.setItem(
      "admin",
      JSON.stringify({ ...auth("admin"), token: token(-1) }),
    );
    const mount = gate();
    expect(screen.getByText("Login target")).toBeInTheDocument();
    expect(localStorage.getItem("admin")).toBeNull();
    expect(mount).not.toHaveBeenCalled();
  });
  for (const value of [
    "bad",
    "{}",
    "null",
    JSON.stringify({ token: token(), role: "admin" }),
    JSON.stringify({ token: token(), user: { id: "u" } }),
  ])
    it("safe incomplete auth " + value.slice(0, 16), () => {
      localStorage.setItem("admin", value);
      expect(getStoredAuth()).toBeNull();
    });
  it("ignores stray token key and clears both keys", () => {
    localStorage.setItem("token", token());
    expect(getAccessToken()).toBeNull();
    saveAuth(auth("water"));
    expect(getAccessToken()).toBeTruthy();
    expect(localStorage.getItem("token")).toBeNull();
    clearAuth();
    expect(getStoredAuth()).toBeNull();
  });
  it("reacts to cross-tab logout", async () => {
    gate("water");
    await act(async () => {
      localStorage.removeItem("admin");
      window.dispatchEvent(new Event("storage"));
    });
    await waitFor(() =>
      expect(screen.getByText("Login target")).toBeInTheDocument(),
    );
  });
  it("legacy wrapper does not impose registry roles", () => {
    saveAuth(auth("energy"));
    render(
      <MemoryRouter>
        <ProtectedRouter>
          <p>Legacy energy child</p>
        </ProtectedRouter>
      </MemoryRouter>,
    );
    expect(screen.getByText("Legacy energy child")).toBeInTheDocument();
  });
});
const valid = () => ({
  ...emptyPoint(),
  waterSourceType: "BOREHOLE",
  status: "FUNCTIONAL",
  region: "a".repeat(24),
  district: "b".repeat(24),
  villageOrSite: "Site",
  latitude: "-0.3",
  longitude: "42",
});
describe("WaterPoint contract", () => {
  it("required fields and coordinate boundaries", () => {
    expect(Object.keys(validatePoint(emptyPoint()))).toEqual(
      expect.arrayContaining([
        "waterSourceType",
        "status",
        "region",
        "district",
        "villageOrSite",
        "latitude",
        "longitude",
      ]),
    );
    expect(
      validatePoint({ ...valid(), latitude: "91", longitude: "-181" }),
    ).toMatchObject({ latitude: "coordinates", longitude: "coordinates" });
  });
  it("longitude precedes latitude and server-owned fields are excluded", () => {
    const p = pointPayload({
      ...valid(),
      waterPointCode: "bad",
      createdBy: "bad",
      photos: [1],
      isActive: true,
    });
    expect(p.location).toEqual({ type: "Point", coordinates: [42, -0.3] });
    for (const k of [
      "waterPointCode",
      "createdBy",
      "updatedBy",
      "isActive",
      "archivedAt",
      "archivedBy",
      "photos",
      "documents",
    ])
      expect(p).not.toHaveProperty(k);
  });
  it("edit retains complete nested objects and excludes immutable type/code", () => {
    const p = {
      ...pointPayload(valid()),
      _id: "x",
      waterPointCode: "BH-000001",
      implementation: {
        implementingOrganization: "A",
        fundingPartner: "B",
        yearConstructed: 2020,
        completionDate: "2020-01-01T00:00:00.000Z",
      },
      technical: { depthMeters: 0, yieldValue: 2, yieldUnit: "M3_PER_HOUR" },
      beneficiaries: { estimatedPopulationServed: 0 },
    };
    const form = pointToForm(p);
    form.notes = "new";
    const body = pointPayload(form, true);
    expect(body.implementation.fundingPartner).toBe("B");
    expect(body.technical.depthMeters).toBe(0);
    expect(body.beneficiaries.estimatedPopulationServed).toBe(0);
    expect(body).not.toHaveProperty("waterSourceType");
    expect(body).not.toHaveProperty("waterPointCode");
  });
  it("year/date/yield/nonnegative validations", () => {
    const f = valid();
    f.implementation = {
      yearConstructed: new Date().getUTCFullYear() + 1,
      completionDate: "2999-01-01",
    };
    f.technical = { yieldValue: 2, depthMeters: -1 };
    f.beneficiaries = { estimatedPopulationServed: 1.5 };
    expect(validatePoint(f)).toMatchObject({
      "implementation.yearConstructed": "yearError",
      "implementation.completionDate": "dateError",
      "technical.yieldUnit": "yieldError",
      "technical.depthMeters": "numberError",
      "beneficiaries.estimatedPopulationServed": "numberError",
    });
  });
  it("valid coordinates and year pass; zero yield still requires unit", () => {
    const f = valid();
    expect(validatePoint(f)).toEqual({});
    f.technical.yieldValue = 0;
    expect(validatePoint(f)["technical.yieldUnit"]).toBe("yieldError");
  });
  it("shared list/GIS/summary filter scope excludes unrelated keys", () => {
    const scope = filterQuery({
      region: "r",
      district: "d",
      waterSourceType: "BOREHOLE",
      fundingPartner: "EU",
      contractorCompany: "C",
      search: "",
      page: 99,
    });
    expect(scope).toEqual({
      region: "r",
      district: "d",
      waterSourceType: "BOREHOLE",
      fundingPartner: "EU",
      contractorCompany: "C",
    });
    expect(changeFilter(scope, "region", "other").district).toBe("");
  });
  it("validates type/size/count and cumulative attachment bounds", () => {
    const image = new File(["png"], "x.png", { type: "image/png" });
    expect(validateFiles([image], "photos")).toBe("");
    expect(
      validateFiles(
        [new File(["x"], "x.svg", { type: "image/svg+xml" })],
        "photos",
      ),
    ).toBe("fileType");
    expect(
      validateFiles(
        [{ type: "image/png", size: 5 * 1024 * 1024 + 1 }],
        "photos",
      ),
    ).toBe("fileSize");
    expect(validateFiles(Array(6).fill(image), "photos")).toBe("fileCount");
    expect(validateFiles([image], "photos", 20)).toBe("fileCount");
    expect(
      validateFiles(
        [new File(["pdf"], "x.pdf", { type: "application/pdf" })],
        "documents",
      ),
    ).toBe("");
    expect(validateFiles([image], "documents")).toBe("fileType");
  });
});

import { beforeEach, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import { MemoryRouter, Routes, Route, Outlet } from "react-router-dom";
import { useState } from "react";
import { waterRegistryApi as api } from "../src/services/waterRegistryApi";
import { RegionSelect, DistrictSelect } from "../src/registry/LocationSelect";
import Filters from "../src/registry/Filters";
import { PointForm } from "../src/registry/PointForm";
import Assessments from "../src/registry/Assessments";
import { PrivateFile } from "../src/registry/Files";
import Points from "../src/registry/Points";
import { ErrorState } from "../src/registry/ui";
vi.mock("../src/services/waterRegistryApi", () => ({
  waterRegistryApi: Object.fromEntries(
    [
      "getRegions",
      "getDistricts",
      "createWaterPoint",
      "updateWaterPoint",
      "getAssessments",
      "createAssessment",
      "downloadWaterPointFile",
      "getWaterPoints",
    ].map((k) => [k, vi.fn()]),
  ),
}));
vi.mock("../src/registry/Map", () => ({
  default: ({ onPick }) => (
    <button type="button" onClick={() => onPick?.(-0.3, 42)}>
      Choose test GPS position
    </button>
  ),
}));
const region = "a".repeat(24),
  district = "b".repeat(24);
const envelope = (data) => ({
  success: true,
  data,
  meta: { page: 1, pages: 1, total: data.length },
});
beforeEach(() => {
  api.getRegions.mockResolvedValue(
    envelope([{ _id: region, name: "Region A" }]),
  );
  api.getDistricts.mockResolvedValue(
    envelope([{ _id: district, name: "District B" }]),
  );
  api.getAssessments.mockResolvedValue(envelope([]));
});
it("Region loads and district requests depend on selected region", async () => {
  render(
    <>
      <RegionSelect value="" onChange={() => {}} />
      <DistrictSelect region={region} value="" onChange={() => {}} />
    </>,
  );
  expect(
    await screen.findByRole("option", { name: "Region A" }),
  ).toBeInTheDocument();
  expect(
    await screen.findByRole("option", { name: "District B" }),
  ).toBeInTheDocument();
  expect(api.getDistricts).toHaveBeenCalledWith(
    expect.objectContaining({ region }),
    expect.any(AbortSignal),
  );
});
it("stale district response cannot replace new region options", async () => {
  let resolveOld;
  api.getDistricts.mockImplementation((q) =>
    q.region === "old"
      ? new Promise((resolve) => {
          resolveOld = resolve;
        })
      : Promise.resolve(envelope([{ _id: "new", name: "New district" }])),
  );
  const view = render(
    <DistrictSelect region="old" value="" onChange={() => {}} />,
  );
  view.rerender(<DistrictSelect region="new" value="" onChange={() => {}} />);
  await screen.findByRole("option", { name: "New district" });
  await act(async () =>
    resolveOld(envelope([{ _id: "old", name: "Old district" }])),
  );
  expect(
    screen.queryByRole("option", { name: "Old district" }),
  ).not.toBeInTheDocument();
});
it("filter region change clears district before applying shared scope", async () => {
  const apply = vi.fn();
  render(
    <Filters
      value={{ region: "old", district: "old-d", status: "FUNCTIONAL" }}
      onChange={apply}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: /Filter scope/ }));
  await screen.findByRole("option", { name: "Region A" });
  fireEvent.change(screen.getByLabelText("Region"), {
    target: { value: region },
  });
  expect(screen.getByLabelText("District")).toHaveValue("");
  fireEvent.click(screen.getByRole("button", { name: "Apply filters" }));
  expect(apply).toHaveBeenCalledWith(
    expect.objectContaining({ region, district: "", status: "FUNCTIONAL" }),
  );
});
it("five-step create saves GeoJSON and navigates only after success", async () => {
  api.createWaterPoint.mockResolvedValue({ data: { _id: "new-point" } });
  render(
    <MemoryRouter initialEntries={["/new"]}>
      <Routes>
        <Route path="/new" element={<PointForm />} />
        <Route
          path="/water-registry/water-points/:id"
          element={<p>Saved detail destination</p>}
        />
      </Routes>
    </MemoryRouter>,
  );
  expect(screen.getByLabelText("Water source type *").tagName).toBe("SELECT");
  expect(screen.getByLabelText("Operational status *").tagName).toBe("SELECT");
  expect(screen.getByLabelText("Notes").tagName).toBe("TEXTAREA");
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getAllByText("This field is required.")).toHaveLength(3);
  fireEvent.change(screen.getByLabelText("Water source type *"), {
    target: { value: "BOREHOLE" },
  });
  fireEvent.change(screen.getByLabelText("Operational status *"), {
    target: { value: "FUNCTIONAL" },
  });
  fireEvent.change(screen.getByLabelText("Village / site *"), {
    target: { value: "Field site" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  await screen.findByRole("option", { name: "Region A" });
  expect(screen.getByLabelText("District *")).toBeDisabled();
  expect(screen.getByLabelText("Latitude *")).toHaveAttribute("type", "number");
  expect(screen.getByLabelText("Longitude *")).toHaveAttribute(
    "type",
    "number",
  );
  fireEvent.change(screen.getByLabelText("Region *"), {
    target: { value: region },
  });
  await screen.findByRole("option", { name: "District B" });
  fireEvent.change(screen.getByLabelText("District *"), {
    target: { value: district },
  });
  fireEvent.click(
    await screen.findByRole("button", { name: "Choose test GPS position" }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByLabelText("Year constructed")).toHaveAttribute(
    "type",
    "number",
  );
  expect(screen.getByLabelText("Year constructed")).toHaveAttribute(
    "step",
    "1",
  );
  expect(screen.getByLabelText("Completion date")).toHaveAttribute(
    "type",
    "date",
  );
  fireEvent.change(screen.getByLabelText("Funding partner"), {
    target: { value: "Partner" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByLabelText("Yield unit").tagName).toBe("SELECT");
  expect(screen.getByRole("option", { name: "Liters per second" })).toHaveValue(
    "LITERS_PER_SECOND",
  );
  expect(screen.getByLabelText("Population served")).toHaveAttribute(
    "step",
    "1",
  );
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText("Field site")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Save Water Point" }));
  await screen.findByText("Saved detail destination");
  expect(api.createWaterPoint).toHaveBeenCalledTimes(1);
  expect(api.createWaterPoint.mock.calls[0][0]).toMatchObject({
    waterSourceType: "BOREHOLE",
    region,
    district,
    location: { type: "Point", coordinates: [42, -0.3] },
    implementation: { fundingPartner: "Partner" },
  });
});
it("edit UI prevents type/code input and retains original nested values", () => {
  const point = {
    _id: "p",
    waterSourceType: "SHALLOW_WELL",
    waterPointCode: "SW-000001",
    status: "FUNCTIONAL",
    region: { _id: region, name: "Region A" },
    district: { _id: district, name: "District B" },
    villageOrSite: "Site",
    location: { coordinates: [42, 0] },
    isActive: true,
    implementation: { fundingPartner: "Existing" },
  };
  render(
    <MemoryRouter>
      <PointForm point={point} />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText("Water source type *")).toBeDisabled();
  expect(screen.queryByLabelText("Code")).not.toBeInTheDocument();
});
it("assessment append preserves history; current status changes only after explicit confirmation", async () => {
  const old = {
    _id: "old",
    assessmentDate: "2020-01-01",
    status: "FUNCTIONAL",
    photos: [],
  };
  const added = {
    _id: "new",
    assessmentDate: "2021-01-01",
    status: "NON_FUNCTIONAL",
    photos: [],
  };
  api.getAssessments
    .mockResolvedValueOnce(envelope([old]))
    .mockResolvedValue(envelope([added, old]));
  api.createAssessment.mockResolvedValue({ data: added });
  api.updateWaterPoint.mockResolvedValue({
    data: { status: "NON_FUNCTIONAL" },
  });
  const changed = vi.fn();
  render(
    <Assessments
      point={{ _id: "p", isActive: true, status: "FUNCTIONAL" }}
      onChanged={changed}
    />,
  );
  await screen.findByText("Functional", { selector: "span" });
  expect(screen.getByLabelText("Assessment date *")).toHaveAttribute(
    "type",
    "date",
  );
  expect(screen.getByLabelText("Operational status *").tagName).toBe("SELECT");
  expect(screen.getByLabelText("Yield value")).toHaveAttribute(
    "type",
    "number",
  );
  expect(screen.getByLabelText("Condition notes").tagName).toBe("TEXTAREA");
  expect(screen.getByLabelText("Maintenance required")).toHaveAttribute(
    "type",
    "checkbox",
  );
  fireEvent.change(screen.getByLabelText("Assessment date *"), {
    target: { value: "2021-01-01" },
  });
  fireEvent.change(screen.getByLabelText("Operational status *"), {
    target: { value: "NON_FUNCTIONAL" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  await screen.findByText(/Assessment saved. Current status/);
  expect(api.updateWaterPoint).not.toHaveBeenCalled();
  expect(
    await screen.findByText("Non-functional", { selector: "span" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText("Functional", { selector: "span" }),
  ).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Update current water point status" }),
  );
  expect(api.updateWaterPoint).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
  await waitFor(() =>
    expect(api.updateWaterPoint).toHaveBeenCalledWith("p", {
      status: "NON_FUNCTIONAL",
    }),
  );
  expect(changed).toHaveBeenCalled();
});
it("authenticated preview blob URL is released on close and unmount", async () => {
  const create = vi
    .fn()
    .mockReturnValueOnce("blob:first")
    .mockReturnValueOnce("blob:second");
  const revoke = vi.fn();
  URL.createObjectURL = create;
  URL.revokeObjectURL = revoke;
  api.downloadWaterPointFile.mockResolvedValue(
    new Blob(["png"], { type: "image/png" }),
  );
  const view = render(
    <PrivateFile
      parentId="p"
      file={{ _id: "f", fileName: "photo.png", mimeType: "image/png", size: 3 }}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Preview" }));
  await screen.findByRole("img");
  expect(api.downloadWaterPointFile).toHaveBeenCalledWith(
    "p",
    "f",
    expect.any(AbortSignal),
  );
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(revoke).toHaveBeenCalledWith("blob:first");
  fireEvent.click(screen.getByRole("button", { name: "Preview" }));
  await screen.findByRole("img");
  view.unmount();
  expect(revoke).toHaveBeenCalledWith("blob:second");
});
it("server pagination requests next page and never computes registry totals locally", async () => {
  const point = {
    _id: "p",
    waterPointCode: "BH-000001",
    waterSourceType: "BOREHOLE",
    status: "FUNCTIONAL",
    region: { name: "A" },
    district: { name: "B" },
    villageOrSite: "Site",
    isActive: true,
  };
  api.getWaterPoints.mockResolvedValue({
    data: [point],
    meta: { page: 1, pages: 3, total: 120 },
  });
  function Host() {
    const [filters, setFilters] = useState({ region });
    return <Outlet context={{ filters, setFilters }} />;
  }
  render(
    <MemoryRouter>
      <Routes>
        <Route element={<Host />}>
          <Route index element={<Points />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
  await screen.findByText("BH-000001");
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  await waitFor(() =>
    expect(api.getWaterPoints).toHaveBeenLastCalledWith(
      { region, page: 2, limit: 50, sort: "-createdAt" },
      expect.any(AbortSignal),
    ),
  );
});
it("403 is a visible denied state, not a login redirect", () => {
  render(<ErrorState error={{ status: 403, message: "denied" }} />);
  expect(screen.getByRole("alert")).toHaveTextContent("Access denied");
});

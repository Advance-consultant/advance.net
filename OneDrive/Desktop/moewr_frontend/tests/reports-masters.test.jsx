import { beforeEach, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter, Routes, Route, Outlet } from "react-router-dom";
import { useState } from "react";
import Summary from "../src/registry/Summary";
import GIS from "../src/registry/GIS";
import Regions from "../src/registry/Regions";
import { waterRegistryApi as api } from "../src/services/waterRegistryApi";
vi.mock("../src/services/waterRegistryApi", () => ({
  waterRegistryApi: Object.fromEntries(
    [
      "getSummary",
      "getAssessmentReportSummary",
      "getAssessmentReports",
      "getGISMarkers",
      "getNearbyWaterPoints",
      "getRegions",
      "getDistricts",
      "createRegion",
      "createDistrict",
      "updateDistrict",
    ].map((k) => [k, vi.fn()]),
  ),
}));
vi.mock("../src/registry/Map", () => ({
  default: ({ points }) => <p>{points.length} markers</p>,
}));
vi.mock("recharts", async (importOriginal) => ({
  ...await importOriginal(),
  BarChart: ({ children }) => <div>{children}</div>,
  Bar: () => null,
  XAxis: () => null,
  YAxis: () => null,
  Tooltip: () => null,
  ResponsiveContainer: ({ children }) => <div>{children}</div>,
  CartesianGrid: () => null,
  PieChart: ({ children }) => <div>{children}</div>,
  Pie: () => null,
  Cell: () => null,
  Legend: () => null,
}));
const r = "a".repeat(24),
  d = "b".repeat(24);
const envelope = (data, total = data.length) => ({
  data,
  meta: { page: 1, limit: 50, total, pages: Math.ceil(total / 50) },
});
beforeEach(() => {
  api.getAssessmentReportSummary.mockResolvedValue({ data: {} });
  api.getAssessmentReports.mockResolvedValue(envelope([]));
  api.getRegions.mockResolvedValue(
    envelope([{ _id: r, name: "Region A", isActive: true }]),
  );
  api.getDistricts.mockResolvedValue(
    envelope([
      {
        _id: d,
        region: { _id: r, name: "Region A" },
        name: "District B",
        isActive: true,
      },
    ]),
  );
});
function host(page) {
  function Layout() {
    const [filters, setFilters] = useState({
      region: r,
      district: d,
      waterSourceType: "BOREHOLE",
    });
    return <Outlet context={{ filters, setFilters }} />;
  }
  render(
    <MemoryRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={page} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}
it("summary official totals use response totals and group pagination stays bounded", async () => {
  api.getSummary.mockResolvedValue({
    data: {
      totalWaterPoints: 900,
      boreholes: 800,
      shallowWells: 100,
      statuses: {
        FUNCTIONAL: 600,
        NON_FUNCTIONAL: 200,
        UNDER_MAINTENANCE: 100,
      },
      groups: [
        {
          key: r,
          name: "Region A",
          totalWaterPoints: 50,
          boreholes: 50,
          shallowWells: 0,
        },
      ],
    },
    meta: { page: 1, pages: 2, total: 80 },
  });
  host(<Summary reports />);
  await waitFor(() => expect(within(screen.getByRole("group", { name: "Total Water Sources" })).getByText("900")).toBeVisible());
  expect(api.getSummary).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  await waitFor(() =>
    expect(api.getSummary).toHaveBeenLastCalledWith(
      {
        region: r,
        district: d,
        waterSourceType: "BOREHOLE",
        groupBy: "region",
        page: 2,
        limit: 50,
      },
      expect.any(AbortSignal),
    ),
  );
});
it("GIS loads only explicitly requested 200-marker pages and respects shared scope", async () => {
  api.getGISMarkers.mockResolvedValue({
    data: [],
    meta: { page: 1, pages: 3, total: 450 },
  });
  host(<GIS />);
  await screen.findByText("0 markers");
  expect(api.getGISMarkers).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  await waitFor(() =>
    expect(api.getGISMarkers).toHaveBeenLastCalledWith(
      {
        region: r,
        district: d,
        waterSourceType: "BOREHOLE",
        page: 2,
        limit: 200,
      },
      expect.any(AbortSignal),
    ),
  );
  expect(api.getGISMarkers).toHaveBeenCalledTimes(2);
});
it("Region create refreshes District region options without reloading page", async () => {
  let newRegion = false;
  api.createRegion.mockImplementation(async () => {
    newRegion = true;
    return { data: { _id: "c".repeat(24), name: "New region" } };
  });
  api.getRegions.mockImplementation(async () =>
    envelope([
      { _id: r, name: "Region A", isActive: true },
      ...(newRegion
        ? [{ _id: "c".repeat(24), name: "New region", isActive: true }]
        : []),
    ]),
  );
  render(<Regions />);
  const sections = document.querySelectorAll("section.registry-master");
  const regionForm = within(sections[0]);
  fireEvent.change(regionForm.getByLabelText("Name *"), {
    target: { value: "New region" },
  });
  fireEvent.click(regionForm.getByRole("button", { name: "Save Region" }));
  await waitFor(() =>
    expect(
      within(sections[1]).getAllByRole("option", { name: "New region" }).length,
    ).toBeGreaterThan(0),
  );
  expect(api.createRegion).toHaveBeenCalledWith({
    name: "New region",
    code: "",
    isActive: true,
  });
});
it("District edit never sends a re-parenting field", async () => {
  api.updateDistrict.mockResolvedValue({ data: {} });
  render(<Regions />);
  const section = document.querySelectorAll("section.registry-master")[1];
  await within(section).findByText("District B");
  fireEvent.click(within(section).getByRole("button", { name: "Edit" }));
  expect(within(section).getByLabelText("Region *")).toBeDisabled();
  fireEvent.change(within(section).getByLabelText("Name *"), {
    target: { value: "Renamed" },
  });
  fireEvent.click(
    within(section).getByRole("button", { name: "Save District" }),
  );
  await waitFor(() =>
    expect(api.updateDistrict).toHaveBeenCalledWith(d, {
      name: "Renamed",
      code: "",
      isActive: true,
    }),
  );
});

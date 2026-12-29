import { readFileSync } from "node:fs";
import { beforeEach, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";
import axios from "axios";
import AdminSidebar from "../src/component/Admin/Dashboard";
import { saveAuth } from "../src/lib/auth";
import { registryClient } from "../src/services/waterRegistryApi";
const point = {
  _id: "p1",
  waterPointCode: "BH-001",
  waterPointName: "Test borehole",
  waterSourceType: "BOREHOLE",
  status: "FUNCTIONAL",
  region: { _id: "r1", name: "Region A" },
  district: { _id: "d1", name: "District A" },
  villageOrSite: "Site A",
  location: { type: "Point", coordinates: [42, 0] },
  implementation: {},
  technical: {},
  beneficiaries: {},
  photos: [],
  documents: [],
  isActive: true,
};
const list = (data) => ({
  data,
  meta: { page: 1, pages: data.length ? 1 : 0, total: data.length, limit: 50 },
});
const summary = {
  data: {
    totalWaterPoints: 0,
    boreholes: 0,
    shallowWells: 0,
    statuses: { FUNCTIONAL: 0, NON_FUNCTIONAL: 0, UNDER_MAINTENANCE: 0 },
    groups: [],
  },
  meta: { page: 1, pages: 0, total: 0, limit: 50 },
};
function login(role = "admin") {
  saveAuth({
    token:
      btoa("{}") +
      "." +
      btoa(JSON.stringify({ exp: Date.now() / 1000 + 3600 })) +
      ".sig",
    user: { id: "u", role },
    role,
  });
}
let failSummary = false;
let points = [];
beforeEach(() => {
  failSummary = false;
  points = [];
  registryClient.defaults.adapter = vi.fn(async (config) => {
    if (failSummary && config.url === "/summary")
      throw new Error("Offline test");
    const data =
      config.url === "/summary"
        ? summary
        : config.url === "/water-points/p1"
          ? { data: point }
          : config.url === "/water-points"
            ? list(points)
            : list([]);
    return { data, status: 200, headers: {}, config };
  });
});
function host(path = "/water-registry", role = "admin") {
  if (role) login(role);
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
const pages = [
  ["", "Water Resources Intelligence Dashboard"],
  ["water-points", "All Water Points"],
  ["water-points/new", "Add Water Point"],
  ["water-points/p1", /BH-001/],
  ["water-points/p1/edit", "Edit water point"],
  ["boreholes", "Boreholes"],
  ["shallow-wells", "Shallow Wells"],
  ["gis", "GIS Map"],
  ["reports", "Water Source & Assessment Intelligence Report"],
  ["assessments", "Water Point Assessments"],
  ["regions", "Regions & Districts"],
];
for (const role of ["admin", "water"])
  for (const [path, title] of pages.filter(
    ([p]) => role === "admin" || p !== "regions",
  ))
    it(`${role} direct route /water-registry/${path} renders actual page`, async () => {
      host("/water-registry" + (path ? "/" + path : ""), role);
      await waitFor(() =>
        expect(screen.getByRole("heading", { name: title })).toBeVisible(),
      );
      await waitFor(() =>
        expect(
          screen.queryByText("Loading Water Registry..."),
        ).not.toBeInTheDocument(),
      );
      expect(screen.queryByText("Loading?")).not.toBeInTheDocument();
    });
for (const role of ["admin", "water"])
  it(`${role} navigates the complete sidebar flow and retains legacy links`, async () => {
    const authResponse = {
      token:
        btoa("{}") +
        "." +
        btoa(JSON.stringify({ exp: Date.now() / 1000 + 3600 })) +
        ".sig",
      user: { id: "u", role },
    };
    const post = vi
      .spyOn(axios, "post")
      .mockResolvedValue({ data: authResponse });
    vi.stubGlobal("alert", vi.fn());
    host("/AdminLogin", null);
    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "fixture@example.test" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "test-only-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Login" }));
    await screen.findByRole("heading", { name: "Admin Portal" });
    expect(post).toHaveBeenCalledWith(
      expect.stringContaining("/customerLogin"),
      { email: "fixture@example.test", password: "test-only-password" },
    );
    post.mockRestore();
    const nav = document.querySelector("aside nav");
    expect(
      within(nav).getByRole("link", { name: "Water Projects" }),
    ).toHaveAttribute("href", "/WaterProjectTable");
    for (const name of [
      "Add Water Project",
      "Water Achievements",
      "Add Water Achievement",
      "Water Photos",
      "Add Water Photos",
    ])
      expect(within(nav).getByRole("link", { name })).toBeInTheDocument();
    fireEvent.click(
      within(nav).getByRole("link", { name: "Registry Dashboard" }),
    );
    await screen.findByRole("heading", { name: "Water Resources Intelligence Dashboard" });
    const links = [
      ["All Water Points", "All Water Points"],
      ["Add Water Point", "Add Water Point"],
      ["Boreholes", "Boreholes"],
      ["Shallow Wells", "Shallow Wells"],
      ["GIS Map", "GIS Map"],
      ["Reports", "Water Source & Assessment Intelligence Report"],
      ["Assessments", "Water Point Assessments"],
      ...(role === "admin"
        ? [["Regions & Districts", "Regions & Districts"]]
        : []),
    ];
    for (const [label, title] of links) {
      const menu = document.querySelector("aside nav");
      fireEvent.click(
        within(menu)
          .getAllByRole("link", { name: label })
          .find((a) => a.getAttribute("href").startsWith("/water-registry")),
      );
      await screen.findByRole("heading", { name: title });
      expect(
        within(document.querySelector("aside nav"))
          .getAllByRole("link", { name: label })
          .find((a) => a.getAttribute("href").startsWith("/water-registry")),
      ).toHaveAttribute("aria-current", "page");
    }
    if (role === "water")
      expect(
        within(document.querySelector("aside nav")).queryByRole("link", {
          name: "Regions & Districts",
        }),
      ).not.toBeInTheDocument();
  }, 15000);
for (const role of ["energy", "admin/hr"])
  it(`${role} sees no Registry menu and is denied direct access`, async () => {
    login(role);
    const v = render(
      <MemoryRouter>
        <AdminSidebar />
      </MemoryRouter>,
    );
    expect(
      screen.queryByRole("link", { name: "Registry Dashboard" }),
    ).not.toBeInTheDocument();
    v.unmount();
    host("/water-registry", role);
    expect(
      await screen.findByRole("heading", { name: "Access denied" }),
    ).toBeVisible();
    expect(registryClient.defaults.adapter).not.toHaveBeenCalled();
  });
it("water is denied master route before any master request", async () => {
  host("/water-registry/regions", "water");
  expect(
    await screen.findByRole("heading", { name: "Access denied" }),
  ).toBeVisible();
  expect(registryClient.defaults.adapter).not.toHaveBeenCalled();
});
it("anonymous direct route redirects to login without registry request", async () => {
  host("/water-registry", null);
  await waitFor(() =>
    expect(screen.getByPlaceholderText("Enter your password")).toBeVisible(),
  );
  expect(registryClient.defaults.adapter).not.toHaveBeenCalled();
});
for (const [path, type] of [
  ["boreholes", "BOREHOLE"],
  ["shallow-wells", "SHALLOW_WELL"],
])
  it(`${path} fixes backend type and uses canonical detail/edit links`, async () => {
    points = [point];
    host("/water-registry/" + path);
    await screen.findByRole("link", { name: "BH-001" });
    expect(registryClient.defaults.adapter).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/water-points",
        params: expect.objectContaining({
          waterSourceType: type,
          page: 1,
          limit: 50,
        }),
      }),
    );
    expect(screen.getByRole("link", { name: "View details" })).toHaveAttribute(
      "href",
      "/water-registry/water-points/p1",
    );
    expect(screen.getByRole("link", { name: "Edit" })).toHaveAttribute(
      "href",
      "/water-registry/water-points/p1/edit",
    );
    expect(screen.getByLabelText("Water source type")).toBeDisabled();
  });
it("zero totals render as zero; empty list offers registration", async () => {
  const v = host();
  await waitFor(() => expect(within(screen.getByRole("group", { name: "Total Water Sources" })).getByText("0")).toBeVisible());
  v.unmount();
  host("/water-registry/water-points");
  expect(
    await screen.findByRole("link", { name: "Register First Water Point" }),
  ).toBeVisible();
});
it("API failure preserves navigation and title and Retry recovers", async () => {
  failSummary = true;
  host();
  expect(await screen.findByText("Offline test")).toBeVisible();
  expect(
    screen.getByRole("heading", { name: "Water Resources Intelligence Dashboard" }),
  ).toBeVisible();
  expect(
    within(document.querySelector("aside nav")).getByRole("link", {
      name: "Registry Dashboard",
    }),
  ).toBeVisible();
  failSummary = false;
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  await waitFor(() => expect(within(screen.getByRole("group", { name: "Total Water Sources" })).getByText("0")).toBeVisible());
});
it("assessments overview opens point history without inventing a global assessment API", async () => {
  points = [point];
  host("/water-registry/assessments");
  const link = await screen.findByRole("link", { name: "View Assessments" });
  expect(link).toHaveAttribute(
    "href",
    "/water-registry/water-points/p1#assessments",
  );
  fireEvent.click(link);
  expect(
    await screen.findByRole("heading", { name: "Assessment history" }),
  ).toBeVisible();
  expect(registryClient.defaults.adapter).toHaveBeenCalledWith(
    expect.objectContaining({ url: "/water-points/p1/assessments" }),
  );
  expect(
    registryClient.defaults.adapter.mock.calls.every(
      ([c]) => c.method === "get",
    ),
  ).toBe(true);
});

it("GIS resolves the real Leaflet chunk and renders the map container independently", async () => {
  host("/water-registry/gis");
  await waitFor(
    () =>
      expect(document.querySelector(".leaflet-container")).toBeInTheDocument(),
    { timeout: 5000 },
  );
  expect(screen.getByRole("heading", { name: "GIS Map" })).toBeVisible();
  expect(screen.getByRole("link", { name: "OpenStreetMap" })).toHaveAttribute(
    "href",
    "https://www.openstreetmap.org/copyright",
  );
  expect(screen.queryByText("Loading GIS Map...")).not.toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it("registry content styles do not paint white blocks on sidebar buttons", async () => {
  const css = readFileSync("src/registry/registry.css", "utf8");
  const style = document.createElement("style");
  style.textContent =
    "button {background:transparent} .text-white {color:rgb(255,255,255)}" +
    css;
  document.head.appendChild(style);
  try {
    host();
    expect(getComputedStyle(document.querySelector(".registry")).display).toBe(
      "grid",
    );
    expect(
      getComputedStyle(document.querySelector(".registry-admin-chrome"))
        .display,
    ).toBe("contents");
    const aside = document.querySelector("aside");
    for (const button of aside.querySelectorAll("button")) {
      expect(
        button.textContent.trim() || button.getAttribute("aria-label"),
      ).toBeTruthy();
      expect(getComputedStyle(button).backgroundColor).not.toBe(
        "rgb(255, 255, 255)",
      );
    }
    const group = within(aside).getByRole("group", {
      name: "Water Point Registry & GIS",
    });
    for (const link of within(group).getAllByRole("link"))
      expect(link.textContent.trim()).toBeTruthy();
  } finally {
    style.remove();
  }
});
it("page shell has one primary Registry navigation and compact language controls", () => {
  host("/water-registry/water-points");
  expect(document.querySelector(".registry-tabs")).not.toBeInTheDocument();
  expect(
    screen.getAllByRole("link", { name: "Registry Dashboard" }),
  ).toHaveLength(1);
  const header = document.querySelector(".registry-admin-chrome > header");
  expect(within(header).getByRole("button", { name: "EN" })).toHaveTextContent(
    "EN",
  );
  expect(within(header).getByRole("button", { name: "SO" })).toHaveTextContent(
    "SO",
  );
});
it("503 keeps list header, filters and table columns while preserving the server message", async () => {
  const original = registryClient.defaults.adapter;
  registryClient.defaults.adapter = vi.fn(async (config) => {
    if (config.url === "/water-points")
      throw Object.assign(new Error("Request failed"), {
        config,
        response: {
          status: 503,
          data: { message: "Registry database unavailable", errors: [] },
        },
      });
    return original(config);
  });
  host("/water-registry/water-points");
  expect(
    await screen.findByText("Registry database unavailable"),
  ).toBeVisible();
  expect(
    screen.getByRole("heading", { name: "All Water Points" }),
  ).toBeVisible();
  for (const name of [
    "Code",
    "Water source type",
    "Region",
    "District",
    "Actions",
  ])
    expect(screen.getByRole("columnheader", { name })).toBeVisible();
  expect(screen.getByRole("button", { name: /Filter scope/ })).toBeVisible();
  expect(screen.getByRole("button", { name: "Retry" })).toBeVisible();
  expect(
    screen.queryByText("No Water Points Registered Yet"),
  ).not.toBeInTheDocument();
});
it("filter toolbar collapses and expands with explicit state and connected panel", async () => {
  host("/water-registry/water-points");
  const toggle = screen.getByRole("button", { name: /Filter scope/ });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  expect(panel).not.toBeVisible();
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(panel).toBeVisible();
  fireEvent.click(toggle);
  expect(panel).not.toBeVisible();
});
for (const [path, type] of [
  ["boreholes", "BOREHOLE"],
  ["shallow-wells", "SHALLOW_WELL"],
])
  it(`${path} reset retains fixed type without leaking it into all points`, async () => {
    host("/water-registry/" + path);
    await screen.findByRole("heading", {
      name: path === "boreholes" ? "Boreholes" : "Shallow Wells",
    });
    fireEvent.click(screen.getByRole("button", { name: /Filter scope/ }));
    expect(screen.getByLabelText("Water source type")).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() =>
      expect(registryClient.defaults.adapter).toHaveBeenCalledWith(
        expect.objectContaining({
          url: "/water-points",
          params: expect.objectContaining({ waterSourceType: type }),
        }),
      ),
    );
    fireEvent.click(
      within(document.querySelector("aside")).getByRole("link", {
        name: "All Water Points",
      }),
    );
    await screen.findByRole("heading", { name: "All Water Points" });
    await waitFor(() => {
      const calls = registryClient.defaults.adapter.mock.calls.filter(
        ([c]) => c.url === "/water-points",
      );
      expect(calls.at(-1)[0].params.waterSourceType).toBeUndefined();
    });
  });
it("assessment access table has name and assessment actions rather than project implementation columns", async () => {
  points = [point];
  host("/water-registry/assessments");
  await screen.findByRole("link", { name: "View Assessments" });
  expect(
    screen.getByRole("columnheader", { name: "Water point name" }),
  ).toBeVisible();
  expect(
    screen.queryByRole("columnheader", { name: "Implementing organization" }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("columnheader", { name: "Year constructed" }),
  ).not.toBeInTheDocument();
  expect(
    within(document.querySelector("main")).queryByRole("link", {
      name: "Add Water Point",
    }),
  ).not.toBeInTheDocument();
});
it("master forms and tables are separate named regions, including zero-data headers", async () => {
  host("/water-registry/regions");
  const form = await screen.findByRole("form", { name: "Region form" });
  const table = screen.getByRole("table", { name: "Region table" });
  expect(form).not.toContainElement(table);
  expect(
    within(form).queryByLabelText("Record visibility"),
  ).not.toBeInTheDocument();
  const district = screen.getByRole("form", { name: "District form" });
  expect(district).not.toContainElement(
    screen.getByRole("table", { name: "District table" }),
  );
  expect(
    within(form).getByRole("button", { name: "Save Region" }),
  ).toBeVisible();
  expect(
    within(district).getByRole("button", { name: "Save District" }),
  ).toBeVisible();
});
it("mobile sidebar toggle and link navigation close the drawer without empty items", async () => {
  host();
  const toggle = screen.getByRole("button", { name: "Toggle sidebar" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  expect(document.querySelector("aside")).toHaveAttribute("data-open", "true");
  fireEvent.click(
    within(document.querySelector("aside")).getByRole("link", {
      name: "All Water Points",
    }),
  );
  await screen.findByRole("heading", { name: "All Water Points" });
  expect(document.querySelector("aside")).toHaveAttribute("data-open", "false");
});
it("details render explicit missing-value labels and compact type/status badges", async () => {
  host("/water-registry/water-points/p1");
  await screen.findByRole("heading", { name: /BH-001/ });
  await waitFor(() =>
    expect(screen.getAllByText("Not recorded").length).toBeGreaterThan(5),
  );
  expect(screen.queryByText("undefined")).not.toBeInTheDocument();
  expect(screen.queryByText("null")).not.toBeInTheDocument();
});

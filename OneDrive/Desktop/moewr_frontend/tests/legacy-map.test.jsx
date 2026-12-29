import { it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import WaterProjectForm from "../src/component/Admin/waterProject/waterProjectForm";
import EnergyProjectForm from "../src/component/Admin/energyProject/energyProjectForm";
import RegistryMap from "../src/registry/Map";
const mapState = vi.hoisted(() => ({
  events: null,
  map: { setView: vi.fn(), fitBounds: vi.fn() },
}));
vi.mock("react-leaflet", () => ({
  MapContainer: ({ children }) => <div>{children}</div>,
  TileLayer: () => null,
  CircleMarker: ({ center, children }) => (
    <div data-testid="marker" data-position={JSON.stringify(center)}>
      {children}
    </div>
  ),
  Popup: ({ children }) => <div>{children}</div>,
  useMap: () => mapState.map,
  useMapEvents: (events) => {
    mapState.events = events;
  },
}));
it("GIS click passes latitude/longitude to form and renders GeoJSON in Leaflet order", () => {
  const pick = vi.fn();
  render(
    <MemoryRouter>
      <RegistryMap
        onPick={pick}
        points={[
          {
            _id: "p",
            waterPointCode: "BH-000001",
            waterSourceType: "BOREHOLE",
            status: "FUNCTIONAL",
            villageOrSite: "Site",
            region: { name: "Region" },
            district: { name: "District" },
            location: { coordinates: [42, -0.3] },
          },
        ]}
      />
    </MemoryRouter>,
  );
  mapState.events.click({ latlng: { lat: -0.4, lng: 43 } });
  expect(pick).toHaveBeenCalledWith(-0.4, 43);
  expect(screen.getByTestId("marker")).toHaveAttribute(
    "data-position",
    "[-0.3,42]",
  );
  expect(screen.getByRole("link", { name: "View details" })).toHaveAttribute(
    "href",
    "/water-registry/water-points/p",
  );
});
for (const [name, Component, endpoint, destination] of [
  [
    "Water",
    WaterProjectForm,
    "/createProjectWater/waterProject",
    "/WaterProjectTable",
  ],
  [
    "Energy",
    EnergyProjectForm,
    "/createProjectEnergy/EnergyProject",
    "/EnergyProjectTable",
  ],
])
  it(
    name + " legacy create keeps original multipart domain endpoint",
    async () => {
      vi.spyOn(window, "alert").mockImplementation(() => {});
      let request;
      axios.defaults.adapter = async (config) => {
        request = config;
        return {
          data: {},
          status: 201,
          statusText: "Created",
          headers: {},
          config,
        };
      };
      render(
        <MemoryRouter initialEntries={["/form"]}>
          <Routes>
            <Route path="/form" element={<Component />} />
            <Route
              path={destination}
              element={<p>Legacy list destination</p>}
            />
          </Routes>
        </MemoryRouter>,
      );
      fireEvent.change(
        screen.getByLabelText(/Title/, { selector: "input#title" }),
        { target: { value: "Legacy project" } },
      );
      fireEvent.submit(
        screen.getByRole("button", { name: "Save Project" }).closest("form"),
      );
      await waitFor(() => expect(request).toBeTruthy());
      expect(request.url).toContain(endpoint);
      expect(request.data.get("title")).toBe("Legacy project");
      expect(request.data.has("waterSourceType")).toBe(false);
      expect(request.data.has("location")).toBe(false);
      await screen.findByText("Legacy list destination");
    },
  );

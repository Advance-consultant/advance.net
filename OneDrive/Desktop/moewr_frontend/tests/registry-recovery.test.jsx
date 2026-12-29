import { Suspense } from "react";
import { it, expect, vi } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import lazyRegistry from "../src/registry/lazyRegistry";
import RegistryBoundary from "../src/registry/RegistryBoundary";
it("stalled lazy import times out to recovery instead of permanent fallback", async () => {
  vi.useFakeTimers();
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    const Never = lazyRegistry(() => new Promise(() => {}), 100);
    render(
      <RegistryBoundary>
        <Suspense fallback={<p>Loading test chunk</p>}>
          <Never />
        </Suspense>
      </RegistryBoundary>,
    );
    expect(screen.getByText("Loading test chunk")).toBeVisible();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(101);
    });
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Unable to load this Registry component",
    );
    expect(screen.getByRole("button", { name: "Reload page" })).toBeVisible();
    expect(screen.queryByText("Loading test chunk")).not.toBeInTheDocument();
  } finally {
    vi.useRealTimers();
    log.mockRestore();
  }
});
it("rejected map chunk leaves shell navigation usable and dashboard reachable", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    const Broken = lazyRegistry(() =>
      Promise.reject(new Error("Failed to fetch dynamically imported module")),
    );
    render(
      <MemoryRouter initialEntries={["/gis"]}>
        <Routes>
          <Route
            element={
              <>
                <Link to="/">Dashboard navigation</Link>
                <Outlet />
              </>
            }
          >
            <Route
              path="gis"
              element={
                <>
                  <h1>GIS page shell</h1>
                  <RegistryBoundary>
                    <Suspense fallback={<p>Loading map</p>}>
                      <Broken />
                    </Suspense>
                  </RegistryBoundary>
                </>
              }
            />
            <Route index element={<h1>Registry dashboard available</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByRole("alert")).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "GIS page shell" }),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("link", { name: "Dashboard navigation" }));
    expect(
      screen.getByRole("heading", { name: "Registry dashboard available" }),
    ).toBeVisible();
  } finally {
    log.mockRestore();
  }
});

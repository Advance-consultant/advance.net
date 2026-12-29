import { it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  renderHook,
  act,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import Home from "../src/component/home";
import usePublicData from "../src/lib/usePublicData";
it("homepage survives four 500 failures and retry recovers without rejected promises", async () => {
  const get = vi
    .spyOn(axios, "get")
    .mockRejectedValue(
      Object.assign(new Error("Server unavailable"), {
        response: { status: 500 },
      }),
    );
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Some information is temporarily unavailable",
  );
  await waitFor(() => expect(get).toHaveBeenCalledTimes(4));
  expect(document.querySelector("video")).toBeInTheDocument();
  get.mockImplementation(async (url) => ({
    data: url.includes("/readProjectEvent/")
      ? { items: [], total: 0, limit: 50 }
      : [],
  }));
  fireEvent.click(
    screen.getByRole("button", { name: "Retry unavailable information" }),
  );
  await waitFor(() =>
    expect(screen.queryByRole("alert")).not.toBeInTheDocument(),
  );
  expect(get).toHaveBeenCalledTimes(8);
  expect(
    get.mock.calls.every(
      ([, config]) =>
        config.timeout === 15000 && config.signal instanceof AbortSignal,
    ),
  ).toBe(true);
});
it("successful event response does not change limit to zero and cause another fetch", async () => {
  const get = vi
    .spyOn(axios, "get")
    .mockImplementation(async (url) => ({
      data: url.includes("/readProjectEvent/")
        ? { items: [], total: 0, limit: 50 }
        : [],
    }));
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.queryByRole("status", { name: "Homepage data loading" })).not.toBeInTheDocument(),
  );
  expect(get).toHaveBeenCalledTimes(4);
  expect(
    get.mock.calls
      .filter(([url]) => url.includes("/readProjectEvent/"))
      .map(([url]) => url),
  ).toEqual([expect.stringContaining("page=1&limit=50")]);
});
it("old public request cannot overwrite newer data after URL change", async () => {
  let resolveOld;
  vi.spyOn(axios, "get").mockImplementation((url) =>
    url === "old"
      ? new Promise((resolve) => {
          resolveOld = resolve;
        })
      : Promise.resolve({ data: ["new"] }),
  );
  const { result, rerender, unmount } = renderHook(
    ({ url }) => usePublicData(url),
    { initialProps: { url: "old" } },
  );
  rerender({ url: "new" });
  await waitFor(() => expect(result.current.data).toEqual(["new"]));
  await act(async () => resolveOld({ data: ["old"] }));
  expect(result.current.data).toEqual(["new"]);
  unmount();
});

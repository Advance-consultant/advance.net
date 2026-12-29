import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import axios from "axios";
import i18n from "../src/i18n";
axios.defaults.adapter = () =>
  Promise.reject(new Error("Unmocked HTTP request blocked by test setup"));
beforeEach(() => {
  localStorage.clear();
  i18n.changeLanguage("en");
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.reject(new Error("Network disabled in tests"))),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute("open", "");
};
HTMLDialogElement.prototype.close = function () {
  this.removeAttribute("open");
};

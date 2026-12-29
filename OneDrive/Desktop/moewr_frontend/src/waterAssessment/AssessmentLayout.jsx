import { useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  clearAuth,
  getCurrentRole,
  getCurrentUser,
} from "../lib/auth";

/* ==========================================================================
   NAVIGATION
========================================================================== */

const MAIN_LINKS = [
  {
    label: "Assessment Dashboard",
    shortLabel: "Dashboard",
    to: "/water-assessment",
    icon: "fa-chart-pie",
    end: true,
  },
  {
    label: "Water Sources",
    shortLabel: "Water Sources",
    to: "/water-assessment/sources",
    icon: "fa-droplet",
  },
  {
    label: "New Assessment",
    shortLabel: "New Assessment",
    to: "/water-assessment/sources",
    icon: "fa-clipboard-check",
  },
  {
    label: "My Assessments",
    shortLabel: "My Assessments",
    to: "/water-assessment/mine",
    icon: "fa-clock-rotate-left",
  },
  {
  label: "Reports",
  shortLabel: "Reports",
  to: "/water-assessment/reports",
  icon: "fa-chart-column",
},
];

const WORKFLOW = [
  "Basic Information",
  "Location & GIS",
  "Implementation Details",
  "Technical Details & Beneficiaries",
  "Flood Risk Assessment",
  "Risk Scoring",
  "Mitigation & Action Plan",
  "Review & Save",
];

/* ==========================================================================
   HELPERS
========================================================================== */

function roleLabel(role) {
  const labels = {
    admin: "Administrator",
    water: "Water Department",
    water_assessor: "Water Assessor",
  };

  return labels[role] || role || "Assessment Staff";
}

/* ==========================================================================
   SIDEBAR LINK
========================================================================== */

function SidebarLink({
  to,
  icon,
  children,
  end = false,
  onClick,
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
          isActive
            ? "bg-white text-[#087EBA] shadow-sm"
            : "text-white/85 hover:bg-white/10 hover:text-white"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
              isActive
                ? "bg-sky-50 text-[#087EBA]"
                : "bg-white/10 text-white group-hover:bg-white/15"
            }`}
          >
            <i
              className={`fa-solid ${icon} text-sm`}
            />
          </span>

          <span className="truncate">
            {children}
          </span>
        </>
      )}
    </NavLink>
  );
}

/* ==========================================================================
   LAYOUT
========================================================================== */

export default function AssessmentLayout({
  children,
}) {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const user = getCurrentUser();

  const role = getCurrentRole();

  const canViewReports = [
    "admin",
    "water",
  ].includes(role);

  function closeMobile() {
    setMobileOpen(false);
  }

  function logout() {
    clearAuth();

    navigate("/AdminLogin", {
      replace: true,
    });
  }

  return (
    <div className="min-h-screen bg-[#f5f8fb] text-slate-900">

      {/* ================================================================
          MOBILE OVERLAY
      ================================================================ */}

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* ================================================================
          SIDEBAR
      ================================================================ */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-[#087EBA] text-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* BRAND */}

        <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-white/10 bg-[#076b9f] px-5">

          <Link
            to="/water-assessment"
            onClick={closeMobile}
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#087EBA] shadow-sm">
              <i className="fa-solid fa-droplet text-lg" />
            </div>

            <div className="min-w-0">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-sky-100">
                MOEWR Jubaland
              </p>

              <p className="mt-1 truncate text-sm font-bold text-white">
                Water Assessment
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={closeMobile}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* SCROLLABLE NAVIGATION */}

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 [scrollbar-width:thin]">

          {/* MAIN */}

          <p className="px-3 text-[10px] font-black uppercase tracking-[0.18em] text-sky-100/70">
            Assessments
          </p>

          <nav className="mt-3 space-y-1.5">
            {MAIN_LINKS.map((item) => (
              <SidebarLink
                key={`${item.label}-${item.to}`}
                to={item.to}
                icon={item.icon}
                end={item.end}
                onClick={closeMobile}
              >
                {item.label}
              </SidebarLink>
            ))}

            {canViewReports && (
              <SidebarLink
                to="/water-assessment/reports"
                icon="fa-chart-column"
                onClick={closeMobile}
              >
                Assessment Reports
              </SidebarLink>
            )}
          </nav>

          {/* DIVIDER */}

          <div className="my-6 border-t border-white/10" />

          {/* WORKFLOW */}

          <p className="px-3 text-[10px] font-black uppercase tracking-[0.18em] text-sky-100/70">
            8-Step Workflow
          </p>

          <div className="mt-3 space-y-1">
            {WORKFLOW.map(
              (item, index) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-lg px-3 py-2 text-white/70"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-[10px] font-black text-white">
                    {index + 1}
                  </span>

                  <span className="pt-0.5 text-xs font-medium leading-5">
                    {item}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>

        {/* SIDEBAR FOOTER */}

        <div className="shrink-0 border-t border-white/10 bg-[#076b9f] p-4">

          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/10 p-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-[#087EBA]">
              {String(
                user?.name ||
                  "U",
              )
                .trim()
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">
                {user?.name ||
                  "Assessment Staff"}
              </p>

              <p className="mt-0.5 truncate text-[10px] text-sky-100/80">
                {roleLabel(role)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/15"
          >
            <i className="fa-solid fa-right-from-bracket" />
            Logout
          </button>
        </div>
      </aside>

      {/* ================================================================
          APPLICATION AREA
      ================================================================ */}

      <div className="min-h-screen lg:pl-[280px]">

        {/* ==============================================================
            NAVBAR
        ============================================================== */}

        <header className="sticky top-0 z-30 h-[82px] border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">

          <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

            {/* LEFT */}

            <div className="flex min-w-0 items-center gap-3">

              <button
                type="button"
                onClick={() =>
                  setMobileOpen(true)
                }
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
              >
                <i className="fa-solid fa-bars" />
              </button>

              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#2FA8E1]">
                  Ministry of Energy & Water Resources
                </p>

                <h1 className="mt-1 truncate text-base font-bold text-[#002B5C] sm:text-lg">
                  Water Assessment Portal
                </h1>
              </div>
            </div>

            {/* RIGHT */}

            <div className="flex shrink-0 items-center gap-3">

              <div className="hidden rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-right sm:block">
                <p className="text-xs font-bold text-slate-800">
                  {user?.name ||
                    "Assessment Staff"}
                </p>

                <p className="mt-0.5 text-[10px] font-semibold text-slate-500">
                  {roleLabel(role)}
                </p>
              </div>

              <button
                type="button"
                onClick={logout}
                className="hidden h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:flex"
              >
                <i className="fa-solid fa-right-from-bracket text-xs" />
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* ==============================================================
            CONTENT
        ============================================================== */}

        <main className="min-h-[calc(100vh-82px)]">
  {children || <Outlet />}
</main>
      </div>
    </div>
  );
}
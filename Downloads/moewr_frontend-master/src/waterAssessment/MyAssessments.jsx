import { useMemo, useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "../registry/useRequest";

import {
  clearAuth,
  getCurrentUser,
} from "../lib/auth";

/* ==========================================================================
   CONSTANTS
========================================================================== */

const RISK_OPTIONS = [
  { value: "", label: "All Risk Categories" },
  { value: "LOW", label: "Low" },
  { value: "MODERATE", label: "Moderate" },
  { value: "HIGH", label: "High" },
  { value: "CRITICAL", label: "Critical" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "FUNCTIONAL", label: "Functional" },
  {
    value: "PARTIALLY_FUNCTIONAL",
    label: "Partially Functional",
  },
  {
    value: "NON_FUNCTIONAL",
    label: "Non-Functional",
  },
  {
    value: "UNDER_MAINTENANCE",
    label: "Under Maintenance",
  },
  { value: "ABANDONED", label: "Abandoned" },
  { value: "UNKNOWN", label: "Unknown" },
];

const ACTION_STATUS_OPTIONS = [
  { value: "", label: "All Action Statuses" },
  { value: "NOT_STARTED", label: "Not Started" },
  { value: "PLANNED", label: "Planned" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "ON_HOLD", label: "On Hold" },
];

/* ==========================================================================
   HELPERS
========================================================================== */

function enumLabel(value) {
  if (!value) return "—";

  return String(value)
    .toLowerCase()
    .split("_")
    .map(
      (part) =>
        part.charAt(0).toUpperCase() +
        part.slice(1),
    )
    .join(" ");
}

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString(
    undefined,
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );
}

/* ==========================================================================
   RISK BADGE
========================================================================== */

function RiskBadge({ value }) {
  const styles = {
    LOW:
      "border-emerald-200 bg-emerald-50 text-emerald-700",

    MODERATE:
      "border-amber-200 bg-amber-50 text-amber-700",

    HIGH:
      "border-orange-200 bg-orange-50 text-orange-700",

    CRITICAL:
      "border-red-200 bg-red-50 text-red-700",
  };

  if (!value) {
    return (
      <span className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
        Not Scored
      </span>
    );
  }

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${
        styles[value] ||
        "border-slate-200 bg-slate-100 text-slate-700"
      }`}
    >
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   STATUS BADGE
========================================================================== */

function StatusBadge({ value }) {
  const styles = {
    FUNCTIONAL:
      "border-emerald-200 bg-emerald-50 text-emerald-700",

    PARTIALLY_FUNCTIONAL:
      "border-amber-200 bg-amber-50 text-amber-700",

    NON_FUNCTIONAL:
      "border-red-200 bg-red-50 text-red-700",

    UNDER_MAINTENANCE:
      "border-sky-200 bg-sky-50 text-sky-700",

    ABANDONED:
      "border-slate-200 bg-slate-100 text-slate-600",

    UNKNOWN:
      "border-slate-200 bg-slate-100 text-slate-600",
  };

  if (!value) return "—";

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${
        styles[value] ||
        styles.UNKNOWN
      }`}
    >
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   ACTION STATUS BADGE
========================================================================== */

function ActionBadge({ value }) {
  const styles = {
    NOT_STARTED:
      "bg-slate-100 text-slate-600",

    PLANNED:
      "bg-sky-50 text-sky-700",

    IN_PROGRESS:
      "bg-amber-50 text-amber-700",

    COMPLETED:
      "bg-emerald-50 text-emerald-700",

    ON_HOLD:
      "bg-red-50 text-red-700",
  };

  if (!value) return "—";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[value] ||
        "bg-slate-100 text-slate-600"
      }`}
    >
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   SUMMARY CARD
========================================================================== */

function SummaryCard({
  label,
  value,
  help,
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-3xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        {help}
      </p>
    </article>
  );
}

/* ==========================================================================
   MAIN PAGE
========================================================================== */

export default function MyAssessments() {
  const navigate = useNavigate();

  const user = getCurrentUser();

  const [page, setPage] =
    useState(1);

  const [riskCategory, setRiskCategory] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [actionStatus, setActionStatus] =
    useState("");

  const [dateFrom, setDateFrom] =
    useState("");

  const [dateTo, setDateTo] =
    useState("");

  /* ========================================================================
     QUERY
  ======================================================================== */

  const query = useMemo(
    () => ({
      page,
      limit: 20,
      riskCategory,
      status,
      actionStatus,
      dateFrom,
      dateTo,
    }),
    [
      page,
      riskCategory,
      status,
      actionStatus,
      dateFrom,
      dateTo,
    ],
  );

  const request = useRequest(
    api.getMyAssessments,
    [query],
  );

  const assessments = useMemo(() => request.data?.data || [], [request.data]);

  const meta =
    request.data?.meta || {};

  const total =
    meta.total ??
    assessments.length;

  const totalPages =
    meta.pages ||
    meta.totalPages ||
    Math.max(
      1,
      Math.ceil(total / 20),
    );

  /* ========================================================================
     CURRENT PAGE SUMMARY
  ======================================================================== */

  const currentPageSummary =
    useMemo(() => {
      let critical = 0;
      let high = 0;
      let pendingActions = 0;

      assessments.forEach(
        (assessment) => {
          if (
            assessment.riskCategory ===
            "CRITICAL"
          ) {
            critical += 1;
          }

          if (
            assessment.riskCategory ===
            "HIGH"
          ) {
            high += 1;
          }

          if (
            assessment.actionStatus &&
            assessment.actionStatus !==
              "COMPLETED"
          ) {
            pendingActions += 1;
          }
        },
      );

      return {
        critical,
        high,
        pendingActions,
      };
    }, [assessments]);

  /* ========================================================================
     RESET FILTERS
  ======================================================================== */

  function resetFilters() {
    setRiskCategory("");
    setStatus("");
    setActionStatus("");
    setDateFrom("");
    setDateTo("");
    setPage(1);
  }

  /* ========================================================================
     LOGOUT
  ======================================================================== */

  function logout() {
    clearAuth();

    navigate(
      "/AdminLogin",
      {
        replace: true,
      },
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

          <div>
            <Link
              to="/water-assessment"
              className="text-xs font-bold uppercase tracking-[0.18em] text-[#2FA8E1]"
            >
              MOEWR Jubaland
            </Link>

            <h1 className="mt-1 text-xl font-bold text-slate-900">
              Water Assessment Portal
            </h1>
          </div>

          <div className="flex items-center gap-4">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-900">
                {user?.name ||
                  "Assessment Staff"}
              </p>

              <p className="text-xs text-slate-500">
                Water Assessor
              </p>
            </div>

            <button
              type="button"
              onClick={logout}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* NAV */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <Link
            to="/water-assessment"
            className="text-sm font-semibold text-[#2FA8E1]"
          >
            ← Assessment Dashboard
          </Link>

          <Link
            to="/water-assessment/sources"
            className="rounded-xl bg-[#2FA8E1] px-4 py-2.5 text-sm font-semibold text-white"
          >
            + New Assessment
          </Link>
        </div>

        {/* TITLE */}

        <section className="mt-6">
          <p className="text-sm font-semibold text-[#2FA8E1]">
            Assessment History
          </p>

          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            My Assessments
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            Review assessments recorded
            using your authenticated staff
            account.
          </p>
        </section>

        {/* SUMMARY */}

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryCard
            label="Total Assessments"
            value={
              request.loading
                ? "..."
                : total
            }
            help="Total assessment records returned for your account."
          />

          <SummaryCard
            label="Critical"
            value={
              request.loading
                ? "..."
                : currentPageSummary.critical
            }
            help="Critical-risk records on the current page."
          />

          <SummaryCard
            label="High Risk"
            value={
              request.loading
                ? "..."
                : currentPageSummary.high
            }
            help="High-risk records on the current page."
          />

          <SummaryCard
            label="Pending Actions"
            value={
              request.loading
                ? "..."
                : currentPageSummary.pendingActions
            }
            help="Non-completed action plans on the current page."
          />
        </section>

        {/* FILTERS */}

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>
              <h3 className="font-bold text-slate-900">
                Filters
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Narrow your assessment history.
              </p>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-[#2FA8E1]"
            >
              Reset Filters
            </button>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Risk Category
              </label>

              <select
                value={riskCategory}
                onChange={(e) => {
                  setRiskCategory(
                    e.target.value,
                  );
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                {RISK_OPTIONS.map(
                  (option) => (
                    <option
                      key={
                        option.value ||
                        "all"
                      }
                      value={
                        option.value
                      }
                    >
                      {option.label}
                    </option>
                  ),
                )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Operational Status
              </label>

              <select
                value={status}
                onChange={(e) => {
                  setStatus(
                    e.target.value,
                  );
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                {STATUS_OPTIONS.map(
                  (option) => (
                    <option
                      key={
                        option.value ||
                        "all"
                      }
                      value={
                        option.value
                      }
                    >
                      {option.label}
                    </option>
                  ),
                )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Action Status
              </label>

              <select
                value={actionStatus}
                onChange={(e) => {
                  setActionStatus(
                    e.target.value,
                  );
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              >
                {ACTION_STATUS_OPTIONS.map(
                  (option) => (
                    <option
                      key={
                        option.value ||
                        "all"
                      }
                      value={
                        option.value
                      }
                    >
                      {option.label}
                    </option>
                  ),
                )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Date From
              </label>

              <input
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(
                    e.target.value,
                  );
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Date To
              </label>

              <input
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(
                    e.target.value,
                  );
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2FA8E1]"
              />
            </div>
          </div>
        </section>

        {/* ERROR */}

        {request.error && (
          <section
            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4"
            role="alert"
          >
            <p className="font-semibold text-red-800">
              Unable to load assessments.
            </p>

            <p className="mt-1 text-sm text-red-700">
              {request.error.message ||
                "Please try again."}
            </p>

            <button
              type="button"
              onClick={request.reload}
              className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white"
            >
              Retry
            </button>
          </section>
        )}

        {/* TABLE */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-5 py-4">

            <h3 className="font-bold text-slate-900">
              Assessment Records
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              {request.loading
                ? "Loading records..."
                : `${total} assessment(s) found.`}
            </p>
          </div>

          {request.loading ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Loading assessments...
            </div>
          ) : assessments.length ===
            0 ? (
            <div className="p-10 text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-400">
                0
              </div>

              <h3 className="mt-4 font-bold text-slate-900">
                No Assessments Found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                No assessment records match
                the selected filters.
              </p>

              <Link
                to="/water-assessment/sources"
                className="mt-5 inline-flex rounded-xl bg-[#2FA8E1] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Start Assessment
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="min-w-full divide-y divide-slate-200">

                <thead className="bg-slate-50">
                  <tr>
                    <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Water Source
                    </th>

                    <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Assessment Date
                    </th>

                    <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Status
                    </th>

                    <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Score
                    </th>

                    <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Risk
                    </th>

                    <th className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Action
                    </th>

                    <th className="whitespace-nowrap px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                      View
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {assessments.map(
                    (assessment) => {
                      const point =
                        assessment.waterPoint ||
                        {};

                      return (
                        <tr
                          key={
                            assessment._id
                          }
                          className="hover:bg-slate-50"
                        >
                          <td className="px-5 py-4">

                            <p className="whitespace-nowrap text-sm font-bold text-slate-900">
                              {point.waterPointCode ||
                                "—"}
                            </p>

                            <p className="mt-1 max-w-[220px] truncate text-xs text-slate-500">
                              {point.waterPointName ||
                                point.villageOrSite ||
                                enumLabel(
                                  point.waterSourceType,
                                )}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {point.district
                                ?.name ||
                                "—"}
                              {" · "}
                              {point.region
                                ?.name ||
                                "—"}
                            </p>
                          </td>

                          <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-700">
                            {formatDate(
                              assessment.assessmentDate,
                            )}
                          </td>

                          <td className="whitespace-nowrap px-5 py-4">
                            <StatusBadge
                              value={
                                assessment.status
                              }
                            />
                          </td>

                          <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-slate-900">
                            {assessment.riskScore ??
                              "—"}
                          </td>

                          <td className="whitespace-nowrap px-5 py-4">
                            <RiskBadge
                              value={
                                assessment.riskCategory
                              }
                            />
                          </td>

                          <td className="whitespace-nowrap px-5 py-4">
                            <ActionBadge
                              value={
                                assessment.actionStatus
                              }
                            />
                          </td>

                          <td className="whitespace-nowrap px-5 py-4 text-right">

                            <Link
                              to={`/water-assessment/assessment/${assessment._id}`}
                              className="inline-flex rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-[#2FA8E1] hover:text-[#2FA8E1]"
                            >
                              View Details
                            </Link>
                          </td>
                        </tr>
                      );
                    },
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* PAGINATION */}

        {!request.loading &&
          totalPages > 1 && (
          <nav className="mt-7 flex flex-wrap items-center justify-center gap-3">

            <button
              type="button"
              disabled={page <= 1}
              onClick={() =>
                setPage((current) =>
                  Math.max(
                    1,
                    current - 1,
                  ),
                )
              }
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700">
              Page {page} of{" "}
              {totalPages}
            </span>

            <button
              type="button"
              disabled={
                page >= totalPages
              }
              onClick={() =>
                setPage((current) =>
                  Math.min(
                    totalPages,
                    current + 1,
                  ),
                )
              }
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        )}
      </main>
    </div>
  );
}
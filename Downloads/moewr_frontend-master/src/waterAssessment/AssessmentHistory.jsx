import { useMemo, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "../registry/useRequest";

import {
  clearAuth,
  getCurrentUser,
} from "../lib/auth";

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

function getName(value) {
  if (!value) return "—";

  if (typeof value === "string") {
    return value;
  }

  return (
    value.name ||
    value.title ||
    value.label ||
    "—"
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
      <span className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
        Not Scored
      </span>
    );
  }

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${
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

  if (!value) {
    return "—";
  }

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
        styles[value] ||
        styles.UNKNOWN
      }`}
    >
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   ACTION BADGE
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

  if (!value) {
    return "—";
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[value] ||
        "bg-slate-100 text-slate-600"
      }`}
    >
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   SOURCE DETAIL
========================================================================== */

function SourceDetail({
  label,
  value,
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-bold text-slate-800">
        {value || "—"}
      </p>
    </div>
  );
}

/* ==========================================================================
   MAIN PAGE
========================================================================== */

export default function AssessmentHistory() {
  const {
    waterPointId,
  } = useParams();

  const navigate =
    useNavigate();

  const user =
    getCurrentUser();

  const [page, setPage] =
    useState(1);

  /* ========================================================================
     SOURCE
  ======================================================================== */

  const sourceRequest =
    useRequest(
      api.getWaterPoint,
      [waterPointId],
    );

  const point =
    sourceRequest.data?.data ||
    sourceRequest.data ||
    null;

  /* ========================================================================
     ASSESSMENTS
  ======================================================================== */

  const historyRequest =
    useRequest(
      api.getAssessments,
      [
        waterPointId,
        {
          page,
          limit: 20,
        },
      ],
    );

  const assessments = useMemo(() => historyRequest.data?.data || [], [historyRequest.data]);

  const meta =
    historyRequest.data?.meta ||
    {};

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
     SUMMARY
  ======================================================================== */

  const summary = useMemo(
    () => {
      let low = 0;
      let moderate = 0;
      let high = 0;
      let critical = 0;

      assessments.forEach(
        (assessment) => {
          switch (
            assessment.riskCategory
          ) {
            case "LOW":
              low += 1;
              break;

            case "MODERATE":
              moderate += 1;
              break;

            case "HIGH":
              high += 1;
              break;

            case "CRITICAL":
              critical += 1;
              break;

            default:
              break;
          }
        },
      );

      return {
        low,
        moderate,
        high,
        critical,
      };
    },
    [assessments],
  );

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

  const loading =
    sourceRequest.loading ||
    historyRequest.loading;

  const error =
    sourceRequest.error ||
    historyRequest.error;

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

        {/* NAVIGATION */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <Link
            to="/water-assessment/sources"
            className="text-sm font-semibold text-[#2FA8E1]"
          >
            ← Water Sources
          </Link>

          {point?._id && (
            <Link
              to={`/water-assessment/new/${point._id}`}
              className="rounded-xl bg-[#2FA8E1] px-4 py-2.5 text-sm font-semibold text-white"
            >
              + New Assessment
            </Link>
          )}
        </div>

        {/* ERROR */}

        {error && (
          <section
            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4"
            role="alert"
          >
            <p className="font-semibold text-red-800">
              Unable to load Water Source history.
            </p>

            <p className="mt-1 text-sm text-red-700">
              {error.message ||
                "Please try again."}
            </p>

            <button
              type="button"
              onClick={() => {
                sourceRequest.reload();
                historyRequest.reload();
              }}
              className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white"
            >
              Retry
            </button>
          </section>
        )}

        {/* SOURCE HEADER */}

        {sourceRequest.loading ? (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm text-slate-500">
              Loading Water Source...
            </p>
          </section>
        ) : point ? (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2FA8E1]">
                  Water Source Assessment History
                </p>

                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {point.waterPointCode ||
                    "Water Source"}
                </h2>

                <p className="mt-2 text-sm text-slate-600">
                  {point.waterPointName ||
                    point.villageOrSite ||
                    enumLabel(
                      point.waterSourceType,
                    )}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 px-5 py-3 text-center">

                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Total Assessments
                </p>

                <p className="mt-1 text-3xl font-bold text-slate-900">
                  {total}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 border-t border-slate-200 pt-5 sm:grid-cols-2 lg:grid-cols-5">

              <SourceDetail
                label="Source Type"
                value={enumLabel(
                  point.waterSourceType,
                )}
              />

              <SourceDetail
                label="Region"
                value={getName(
                  point.region,
                )}
              />

              <SourceDetail
                label="District"
                value={getName(
                  point.district,
                )}
              />

              <SourceDetail
                label="Village / Site"
                value={
                  point.villageOrSite ||
                  point.village ||
                  "—"
                }
              />

              <SourceDetail
                label="Current Registry Status"
                value={enumLabel(
                  point.status,
                )}
              />
            </div>
          </section>
        ) : null}

        {/* CURRENT PAGE RISK SUMMARY */}

        {!historyRequest.loading &&
          assessments.length >
            0 && (
          <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Low
              </p>

              <p className="mt-1 text-2xl font-bold text-emerald-900">
                {summary.low}
              </p>

              <p className="mt-1 text-xs text-emerald-700">
                Current page
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                Moderate
              </p>

              <p className="mt-1 text-2xl font-bold text-amber-900">
                {summary.moderate}
              </p>

              <p className="mt-1 text-xs text-amber-700">
                Current page
              </p>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
                High
              </p>

              <p className="mt-1 text-2xl font-bold text-orange-900">
                {summary.high}
              </p>

              <p className="mt-1 text-xs text-orange-700">
                Current page
              </p>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                Critical
              </p>

              <p className="mt-1 text-2xl font-bold text-red-900">
                {summary.critical}
              </p>

              <p className="mt-1 text-xs text-red-700">
                Current page
              </p>
            </div>
          </section>
        )}

        {/* HISTORY */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-5 py-4">

            <h3 className="font-bold text-slate-900">
              Historical Assessments
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Each assessment is retained as a separate historical record.
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Loading assessment history...
            </div>
          ) : assessments.length ===
            0 ? (
            <div className="p-10 text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-400">
                0
              </div>

              <h3 className="mt-4 font-bold text-slate-900">
                No Assessment History
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                This Water Source has not been assessed yet.
              </p>

              {point?._id && (
                <Link
                  to={`/water-assessment/new/${point._id}`}
                  className="mt-5 inline-flex rounded-xl bg-[#2FA8E1] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Start First Assessment
                </Link>
              )}
            </div>
          ) : (
            <div className="p-5 sm:p-6">

              <div className="relative">

                <div className="absolute bottom-0 left-[18px] top-0 hidden w-px bg-slate-200 sm:block" />

                <div className="space-y-5">

                  {assessments.map(
                    (
                      assessment,
                      index,
                    ) => (
                      <article
                        key={
                          assessment._id
                        }
                        className="relative sm:pl-14"
                      >
                        {/* TIMELINE POINT */}

                        <div
                          className={`absolute left-0 top-5 hidden h-9 w-9 items-center justify-center rounded-full border-4 border-white text-xs font-bold text-white shadow-sm sm:flex ${
                            index === 0
                              ? "bg-[#2FA8E1]"
                              : "bg-slate-400"
                          }`}
                        >
                          {index ===
                          0
                            ? "N"
                            : index +
                              1}
                        </div>

                        {/* CARD */}

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">

                            <div>
                              <div className="flex flex-wrap items-center gap-2">

                                <h4 className="text-lg font-bold text-slate-900">
                                  {formatDate(
                                    assessment.assessmentDate,
                                  )}
                                </h4>

                                {index ===
                                  0 && (
                                  <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700">
                                    Latest
                                  </span>
                                )}
                              </div>

                              <p className="mt-2 text-sm text-slate-500">
                                Assessment record{" "}
                                {assessment._id}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-2">

                              <StatusBadge
                                value={
                                  assessment.status
                                }
                              />

                              <RiskBadge
                                value={
                                  assessment.riskCategory
                                }
                              />
                            </div>
                          </div>

                          {/* DETAILS */}

                          <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-5">

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Risk Score
                              </p>

                              <p className="mt-1 text-xl font-bold text-slate-900">
                                {assessment.riskScore ??
                                  "—"}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Flood Exposure
                              </p>

                              <p className="mt-1 text-sm font-semibold text-slate-800">
                                {enumLabel(
                                  assessment.currentFloodExposure,
                                )}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Water Quality
                              </p>

                              <p className="mt-1 text-sm font-semibold text-slate-800">
                                {enumLabel(
                                  assessment.waterQuality,
                                )}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Action Priority
                              </p>

                              <p className="mt-1 text-sm font-semibold text-slate-800">
                                {enumLabel(
                                  assessment.actionPriority,
                                )}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Action Status
                              </p>

                              <div className="mt-1">
                                <ActionBadge
                                  value={
                                    assessment.actionStatus
                                  }
                                />
                              </div>
                            </div>
                          </div>

                          {/* ACTIONS */}

                          <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-4">

                            <Link
                              to={`/water-assessment/assessment/${assessment._id}`}
                              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#2FA8E1] hover:text-[#2FA8E1]"
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </article>
                    ),
                  )}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* PAGINATION */}

        {!historyRequest.loading &&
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

        {/* FOOTER ACTION */}

        <div className="mt-8 flex flex-wrap justify-between gap-3">

          <Link
            to="/water-assessment"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
          >
            Assessment Dashboard
          </Link>

          <Link
            to="/water-assessment/mine"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
          >
            My Assessments
          </Link>
        </div>
      </main>
    </div>
  );
}
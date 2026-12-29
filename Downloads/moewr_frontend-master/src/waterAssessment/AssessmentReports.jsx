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

const WATER_SOURCE_TYPES = [
  { value: "", label: "All Source Types" },
  { value: "BOREHOLE", label: "Borehole" },
  { value: "SHALLOW_WELL", label: "Shallow Well" },
  { value: "BARKAD", label: "Barkad" },
  { value: "WATER_PAN", label: "Water Pan" },
  { value: "WATER_KIOSK", label: "Water Kiosk" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All Operational Statuses" },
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

const RISK_OPTIONS = [
  { value: "", label: "All Risk Categories" },
  { value: "LOW", label: "Low" },
  { value: "MODERATE", label: "Moderate" },
  { value: "HIGH", label: "High" },
  { value: "CRITICAL", label: "Critical" },
];

const ACTION_PRIORITY_OPTIONS = [
  { value: "", label: "All Priorities" },
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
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

function unwrapData(response) {
  if (!response) return null;

  return response.data ?? response;
}

function getSummaryNumber(
  summary,
  keys,
) {
  for (const key of keys) {
    const value = summary?.[key];

    if (
      value !== undefined &&
      value !== null &&
      !Number.isNaN(Number(value))
    ) {
      return Number(value);
    }
  }

  return 0;
}

/* ==========================================================================
   BADGES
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

function PriorityBadge({ value }) {
  const styles = {
    LOW:
      "bg-slate-100 text-slate-600",

    MEDIUM:
      "bg-sky-50 text-sky-700",

    HIGH:
      "bg-orange-50 text-orange-700",

    URGENT:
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
  tone = "default",
}) {
  const styles = {
    default:
      "border-slate-200 bg-white",

    low:
      "border-emerald-200 bg-emerald-50",

    moderate:
      "border-amber-200 bg-amber-50",

    high:
      "border-orange-200 bg-orange-50",

    critical:
      "border-red-200 bg-red-50",
  };

  return (
    <article
      className={`rounded-2xl border p-5 shadow-sm ${
        styles[tone] ||
        styles.default
      }`}
    >
      <p className="text-sm font-medium text-slate-600">
        {label}
      </p>

      <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        {help}
      </p>
    </article>
  );
}

/* ==========================================================================
   FILTER FIELD
========================================================================== */

function FilterSelect({
  label,
  value,
  onChange,
  options,
  disabled = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <select
        value={value}
        disabled={disabled}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2FA8E1] disabled:cursor-not-allowed disabled:bg-slate-100"
      >
        {options.map((option) => (
          <option
            key={option.value || "all"}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ==========================================================================
   MAIN
========================================================================== */

export default function AssessmentReports() {
  const navigate = useNavigate();

  const user = getCurrentUser();

  const [page, setPage] =
    useState(1);

  const [region, setRegion] =
    useState("");

  const [district, setDistrict] =
    useState("");

  const [
    waterSourceType,
    setWaterSourceType,
  ] = useState("");

  const [status, setStatus] =
    useState("");

  const [
    riskCategory,
    setRiskCategory,
  ] = useState("");

  const [
    actionPriority,
    setActionPriority,
  ] = useState("");

  const [
    actionStatus,
    setActionStatus,
  ] = useState("");

  const [dateFrom, setDateFrom] =
    useState("");

  const [dateTo, setDateTo] =
    useState("");

  const [
    exporting,
    setExporting,
  ] = useState(false);

  const [
    exportError,
    setExportError,
  ] = useState("");

  /* ==========================================================================
     REGIONS
  ========================================================================== */

  const regionsRequest = useRequest(
    api.getRegions,
    [
      {
        page: 1,
        limit: 100,
        isActive: true,
      },
    ],
  );

  const regions =
    regionsRequest.data?.data ||
    [];

  /* ==========================================================================
     DISTRICTS
  ========================================================================== */

  const districtsRequest =
    useRequest(
      api.getDistricts,
      [
        {
          page: 1,
          limit: 100,
          isActive: true,
          region,
        },
      ],
    );

  const districts =
    districtsRequest.data?.data ||
    [];

  /* ==========================================================================
     FILTER QUERY
  ========================================================================== */

  const filters = useMemo(
    () => ({
      region,
      district,
      waterSourceType,
      status,
      riskCategory,
      actionPriority,
      actionStatus,
      dateFrom,
      dateTo,
    }),
    [
      region,
      district,
      waterSourceType,
      status,
      riskCategory,
      actionPriority,
      actionStatus,
      dateFrom,
      dateTo,
    ],
  );

  /* ==========================================================================
     REPORT LIST
  ========================================================================== */

  const reportQuery = useMemo(
    () => ({
      ...filters,
      page,
      limit: 20,
    }),
    [filters, page],
  );

  const reportRequest = useRequest(
    api.getAssessmentReports,
    [reportQuery],
  );

  const assessments =
    reportRequest.data?.data ||
    [];

  const meta =
    reportRequest.data?.meta ||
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

  /* ==========================================================================
     REPORT SUMMARY
  ========================================================================== */

  const summaryRequest = useRequest(
    api.getAssessmentReportSummary,
    [filters],
  );

  const summary =
    unwrapData(
      summaryRequest.data,
    ) || {};

  /*
   * The backend report summary may expose
   * counts either directly or inside a risk
   * category object. Support both safely.
   */

  const riskCounts =
    summary.riskCategories ||
    summary.riskCategory ||
    summary.byRiskCategory ||
    {};

  const totalAssessments =
    getSummaryNumber(
      summary,
      [
        "totalAssessments",
        "total",
        "assessmentCount",
      ],
    ) || total;

  const lowCount =
    getSummaryNumber(
      summary,
      [
        "lowRisk",
        "low",
      ],
    ) ||
    Number(
      riskCounts.LOW ??
      riskCounts.low ??
      0,
    );

  const moderateCount =
    getSummaryNumber(
      summary,
      [
        "moderateRisk",
        "moderate",
      ],
    ) ||
    Number(
      riskCounts.MODERATE ??
      riskCounts.moderate ??
      0,
    );

  const highCount =
    getSummaryNumber(
      summary,
      [
        "highRisk",
        "high",
      ],
    ) ||
    Number(
      riskCounts.HIGH ??
      riskCounts.high ??
      0,
    );

  const criticalCount =
    getSummaryNumber(
      summary,
      [
        "criticalRisk",
        "critical",
      ],
    ) ||
    Number(
      riskCounts.CRITICAL ??
      riskCounts.critical ??
      0,
    );

  /* ==========================================================================
     CHANGE REGION
  ========================================================================== */

  function changeRegion(value) {
    setRegion(value);
    setDistrict("");
    setPage(1);
  }

  /* ==========================================================================
     RESET
  ========================================================================== */

  function resetFilters() {
    setRegion("");
    setDistrict("");
    setWaterSourceType("");
    setStatus("");
    setRiskCategory("");
    setActionPriority("");
    setActionStatus("");
    setDateFrom("");
    setDateTo("");
    setPage(1);
    setExportError("");
  }

  /* ==========================================================================
     CSV EXPORT
  ========================================================================== */

  async function exportCSV() {
    if (exporting) return;

    setExporting(true);
    setExportError("");

    try {
      const file =
        await api.exportAssessmentReport(
          filters,
        );

      const url =
        window.URL.createObjectURL(
          file,
        );

      const link =
        document.createElement("a");

      /*
       * Date in filename makes repeated exports
       * easy to distinguish.
       */

      const stamp =
        new Date()
          .toISOString()
          .slice(0, 10);

      link.href = url;

      link.download =
        `water-source-assessment-report-${stamp}.csv`;

      document.body.appendChild(
        link,
      );

      link.click();

      link.remove();

      window.URL.revokeObjectURL(
        url,
      );
    } catch (error) {
      setExportError(
        error?.message ||
          "Unable to export the assessment report.",
      );
    } finally {
      setExporting(false);
    }
  }

  /* ==========================================================================
     LOGOUT
  ========================================================================== */

  function logout() {
    clearAuth();

    navigate(
      "/AdminLogin",
      {
        replace: true,
      },
    );
  }

  const error =
    reportRequest.error ||
    summaryRequest.error ||
    regionsRequest.error ||
    districtsRequest.error;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

          <div>
            <Link
              to="/Dashboard"
              className="text-xs font-bold uppercase tracking-[0.18em] text-[#2FA8E1]"
            >
              MOEWR Jubaland
            </Link>

            <h1 className="mt-1 text-xl font-bold text-slate-900">
              Water Assessment Reports
            </h1>
          </div>

          <div className="flex items-center gap-4">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-900">
                {user?.name ||
                  "Administrator"}
              </p>

              <p className="text-xs text-slate-500">
                {enumLabel(
                  user?.role ||
                    "Water Administration",
                )}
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

      <main className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8">

        {/* TOP NAV */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <Link
            to="/Dashboard"
            className="text-sm font-semibold text-[#2FA8E1]"
          >
            ← Admin Dashboard
          </Link>

          <div className="flex flex-wrap gap-2">

            <Link
              to="/water-registry"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              Water Source Registry
            </Link>

            <button
              type="button"
              disabled={exporting}
              onClick={exportCSV}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {exporting
                ? "Preparing CSV..."
                : "Export 42-Column CSV"}
            </button>
          </div>
        </div>

        {/* INTRO */}

        <section className="mt-7">

          <p className="text-sm font-semibold text-[#2FA8E1]">
            Water Source Assessments
          </p>

          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Assessment Reports
          </h2>

          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">
            Review assessment results,
            filter records by location,
            Water Source characteristics,
            risk and action status, and
            export the official 42-column
            assessment dataset.
          </p>
        </section>

        {/* SUMMARY */}

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

          <SummaryCard
            label="Total Assessments"
            value={
              summaryRequest.loading
                ? "..."
                : totalAssessments
            }
            help="Assessment records matching the active filters."
          />

          <SummaryCard
            label="Low Risk"
            value={
              summaryRequest.loading
                ? "..."
                : lowCount
            }
            help="Assessments with a Low risk category."
            tone="low"
          />

          <SummaryCard
            label="Moderate Risk"
            value={
              summaryRequest.loading
                ? "..."
                : moderateCount
            }
            help="Assessments with a Moderate risk category."
            tone="moderate"
          />

          <SummaryCard
            label="High Risk"
            value={
              summaryRequest.loading
                ? "..."
                : highCount
            }
            help="Assessments with a High risk category."
            tone="high"
          />

          <SummaryCard
            label="Critical Risk"
            value={
              summaryRequest.loading
                ? "..."
                : criticalCount
            }
            help="Assessments with a Critical risk category."
            tone="critical"
          />
        </section>

        {/* FILTERS */}

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex flex-wrap items-start justify-between gap-4">

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Report Filters
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                The same active filters are applied to
                the table, summary and CSV export.
              </p>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-[#2FA8E1]"
            >
              Reset All Filters
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

            {/* REGION */}

            <FilterSelect
              label="Region"
              value={region}
              onChange={(e) =>
                changeRegion(
                  e.target.value,
                )
              }
              options={[
                {
                  value: "",
                  label: "All Regions",
                },
                ...regions.map(
                  (item) => ({
                    value: item._id,
                    label: item.name,
                  }),
                ),
              ]}
            />

            {/* DISTRICT */}

            <FilterSelect
              label="District"
              value={district}
              disabled={!region}
              onChange={(e) => {
                setDistrict(
                  e.target.value,
                );
                setPage(1);
              }}
              options={[
                {
                  value: "",
                  label: "All Districts",
                },
                ...districts.map(
                  (item) => ({
                    value: item._id,
                    label: item.name,
                  }),
                ),
              ]}
            />

            {/* SOURCE TYPE */}

            <FilterSelect
              label="Water Source Type"
              value={waterSourceType}
              onChange={(e) => {
                setWaterSourceType(
                  e.target.value,
                );
                setPage(1);
              }}
              options={
                WATER_SOURCE_TYPES
              }
            />

            {/* STATUS */}

            <FilterSelect
              label="Operational Status"
              value={status}
              onChange={(e) => {
                setStatus(
                  e.target.value,
                );
                setPage(1);
              }}
              options={STATUS_OPTIONS}
            />

            {/* RISK */}

            <FilterSelect
              label="Risk Category"
              value={riskCategory}
              onChange={(e) => {
                setRiskCategory(
                  e.target.value,
                );
                setPage(1);
              }}
              options={RISK_OPTIONS}
            />

            {/* PRIORITY */}

            <FilterSelect
              label="Action Priority"
              value={actionPriority}
              onChange={(e) => {
                setActionPriority(
                  e.target.value,
                );
                setPage(1);
              }}
              options={
                ACTION_PRIORITY_OPTIONS
              }
            />

            {/* ACTION STATUS */}

            <FilterSelect
              label="Action Status"
              value={actionStatus}
              onChange={(e) => {
                setActionStatus(
                  e.target.value,
                );
                setPage(1);
              }}
              options={
                ACTION_STATUS_OPTIONS
              }
            />

            {/* DATE FROM */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Assessment Date From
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
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2FA8E1]"
              />
            </div>

            {/* DATE TO */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Assessment Date To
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
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2FA8E1]"
              />
            </div>
          </div>
        </section>

        {/* EXPORT ERROR */}

        {exportError && (
          <section
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
            role="alert"
          >
            <p className="font-semibold text-red-800">
              Export Failed
            </p>

            <p className="mt-1 text-sm text-red-700">
              {exportError}
            </p>
          </section>
        )}

        {/* GENERAL ERROR */}

        {error && (
          <section
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
            role="alert"
          >
            <p className="font-semibold text-red-800">
              Report data could not be loaded.
            </p>

            <p className="mt-1 text-sm text-red-700">
              {error.message ||
                "Please try again."}
            </p>

            <button
              type="button"
              onClick={() => {
                regionsRequest.reload();
                districtsRequest.reload();
                reportRequest.reload();
                summaryRequest.reload();
              }}
              className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white"
            >
              Retry
            </button>
          </section>
        )}

        {/* TABLE */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Assessment Records
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {reportRequest.loading
                  ? "Loading..."
                  : `${total} assessment record(s) found.`}
              </p>
            </div>

            <button
              type="button"
              disabled={exporting}
              onClick={exportCSV}
              className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
            >
              {exporting
                ? "Preparing Export..."
                : "Download CSV"}
            </button>
          </div>

          {reportRequest.loading ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Loading assessment report...
            </div>
          ) : assessments.length ===
            0 ? (
            <div className="p-10 text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-400">
                0
              </div>

              <h3 className="mt-4 font-bold text-slate-900">
                No Assessment Records
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                No assessments match the selected report filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="min-w-[1250px] w-full divide-y divide-slate-200">

                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Water Source
                    </th>

                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Location
                    </th>

                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Assessment Date
                    </th>

                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Status
                    </th>

                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Risk Score
                    </th>

                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Risk Category
                    </th>

                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Action Priority
                    </th>

                    <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Details
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 bg-white">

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
                          {/* SOURCE */}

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
                              {enumLabel(
                                point.waterSourceType,
                              )}
                            </p>
                          </td>

                          {/* LOCATION */}

                          <td className="px-5 py-4">

                            <p className="whitespace-nowrap text-sm font-semibold text-slate-700">
                              {point.district
                                ?.name ||
                                "—"}
                            </p>

                            <p className="mt-1 whitespace-nowrap text-xs text-slate-500">
                              {point.region
                                ?.name ||
                                "—"}
                            </p>
                          </td>

                          {/* DATE */}

                          <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-700">
                            {formatDate(
                              assessment.assessmentDate,
                            )}
                          </td>

                          {/* STATUS */}

                          <td className="whitespace-nowrap px-5 py-4">
                            <StatusBadge
                              value={
                                assessment.status
                              }
                            />
                          </td>

                          {/* SCORE */}

                          <td className="whitespace-nowrap px-5 py-4">

                            <p className="text-xl font-bold text-slate-900">
                              {assessment.riskScore ??
                                "—"}
                            </p>

                            {assessment.likelihood &&
                              assessment.impact && (
                              <p className="mt-1 text-xs text-slate-400">
                                {
                                  assessment.likelihood
                                }{" "}
                                ×{" "}
                                {
                                  assessment.impact
                                }
                              </p>
                            )}
                          </td>

                          {/* RISK */}

                          <td className="whitespace-nowrap px-5 py-4">
                            <RiskBadge
                              value={
                                assessment.riskCategory
                              }
                            />
                          </td>

                          {/* PRIORITY */}

                          <td className="whitespace-nowrap px-5 py-4">
                            <PriorityBadge
                              value={
                                assessment.actionPriority
                              }
                            />
                          </td>

                          {/* VIEW */}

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

        {!reportRequest.loading &&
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

        {/* INFORMATION */}

        <section className="mt-8 rounded-2xl border border-sky-100 bg-sky-50 p-5">

          <h3 className="font-bold text-sky-900">
            Official Assessment Export
          </h3>

          <p className="mt-2 max-w-4xl text-sm leading-6 text-sky-800">
            The CSV export is generated by
            the backend and includes the
            official 42 assessment columns.
            Active report filters are
            applied to the exported
            dataset. Risk Score and Risk
            Category are the authoritative
            server-calculated values.
          </p>
        </section>
      </main>
    </div>
  );
}
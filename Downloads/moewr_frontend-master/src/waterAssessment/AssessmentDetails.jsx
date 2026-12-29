import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { waterRegistryApi as api } from "../services/waterRegistryApi";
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

function displayValue(value) {
  if (value === true) return "Yes";
  if (value === false) return "No";

  if (
    value === "" ||
    value === null ||
    value === undefined
  ) {
    return "—";
  }

  return value;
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

function formatDateTime(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString();
}

function formatBytes(bytes) {
  const size = Number(bytes);

  if (!Number.isFinite(size)) {
    return "—";
  }

  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${(
      size / 1024
    ).toFixed(1)} KB`;
  }

  return `${(
    size /
    (1024 * 1024)
  ).toFixed(1)} MB`;
}

function getFileName(file) {
  return (
    file?.originalName ||
    file?.filename ||
    file?.fileName ||
    file?.name ||
    "Evidence File"
  );
}

function getFileId(file) {
  return (
    file?._id ||
    file?.id ||
    file?.fileId
  );
}

function getFileType(file) {
  return (
    file?.mimeType ||
    file?.contentType ||
    file?.type ||
    ""
  );
}

/* ==========================================================================
   RISK BADGE
========================================================================== */

function RiskBadge({ category }) {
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

  if (!category) {
    return (
      <span className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
        Not Scored
      </span>
    );
  }

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${
        styles[category] ||
        "border-slate-200 bg-slate-100 text-slate-700"
      }`}
    >
      {enumLabel(category)}
    </span>
  );
}

/* ==========================================================================
   STATUS BADGE
========================================================================== */

function StatusBadge({ value }) {
  return (
    <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
      {enumLabel(value)}
    </span>
  );
}

/* ==========================================================================
   DETAIL ITEM
========================================================================== */

function DetailItem({
  label,
  value,
  enumValue = false,
}) {
  const displayed =
    enumValue && value
      ? enumLabel(value)
      : displayValue(value);

  return (
    <div className="border-b border-slate-100 py-3 last:border-b-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </dt>

      <dd className="mt-1 whitespace-pre-wrap text-sm font-medium text-slate-800">
        {displayed}
      </dd>
    </div>
  );
}

/* ==========================================================================
   DETAIL SECTION
========================================================================== */

function DetailSection({
  title,
  description,
  children,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="font-bold text-slate-900">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {description}
          </p>
        )}
      </div>

      <dl className="px-5">
        {children}
      </dl>
    </section>
  );
}

/* ==========================================================================
   EVIDENCE SECTION
========================================================================== */

function EvidenceSection({
  assessment,
  reload,
}) {
  const [files, setFiles] =
    useState([]);

  const [uploading, setUploading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [downloadingId, setDownloadingId] =
    useState("");

  const assessmentId =
    assessment?._id;

  const evidence =
    assessment?.assessmentDocuments ||
    [];

  /* ========================================================================
     FILE SELECTION
  ======================================================================== */

  function handleFiles(event) {
    setError("");
    setSuccess("");

    const selected = Array.from(
      event.target.files || [],
    );

    if (selected.length > 5) {
      setError(
        "You can upload a maximum of 5 files per request.",
      );

      event.target.value = "";

      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
    ];

    for (const file of selected) {
      if (
        !allowedTypes.includes(
          file.type,
        )
      ) {
        setError(
          `${file.name}: only JPEG, PNG and PDF files are allowed.`,
        );

        event.target.value = "";

        return;
      }

      if (
        file.size >
        5 * 1024 * 1024
      ) {
        setError(
          `${file.name}: file exceeds the 5 MB limit.`,
        );

        event.target.value = "";

        return;
      }
    }

    if (
      evidence.length +
        selected.length >
      20
    ) {
      setError(
        "An assessment can contain a maximum of 20 evidence files.",
      );

      event.target.value = "";

      return;
    }

    setFiles(selected);
  }

  /* ========================================================================
     UPLOAD
  ======================================================================== */

  async function uploadEvidence() {
    if (
      uploading ||
      !files.length
    ) {
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      await api.uploadAssessmentEvidence(
        assessmentId,
        files,
      );

      setFiles([]);

      setSuccess(
        "Evidence uploaded successfully.",
      );

      const input =
        document.getElementById(
          "assessment-evidence-input",
        );

      if (input) {
        input.value = "";
      }

      await reload();
    } catch (uploadError) {
      setError(
        uploadError?.message ||
          "Evidence upload failed.",
      );
    } finally {
      setUploading(false);
    }
  }

  /* ========================================================================
     DOWNLOAD
  ======================================================================== */

  async function downloadEvidence(file) {
    const fileId =
      getFileId(file);

    if (!fileId) {
      setError(
        "File ID is missing.",
      );

      return;
    }

    setDownloadingId(fileId);
    setError("");

    try {
      const blob =
        await api.downloadAssessmentFile(
          assessmentId,
          fileId,
        );

      const url =
        window.URL.createObjectURL(
          blob,
        );

      const link =
        document.createElement("a");

      link.href = url;

      link.download =
        getFileName(file);

      document.body.appendChild(
        link,
      );

      link.click();

      link.remove();

      window.URL.revokeObjectURL(
        url,
      );
    } catch (downloadError) {
      setError(
        downloadError?.message ||
          "Unable to download file.",
      );
    } finally {
      setDownloadingId("");
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

      <div className="border-b border-slate-200 px-5 py-4">

        <h2 className="font-bold text-slate-900">
          Assessment Evidence
        </h2>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Upload field photos and supporting PDF documents for this assessment.
        </p>
      </div>

      <div className="p-5">

        {/* UPLOAD BOX */}

        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">

          <label
            htmlFor="assessment-evidence-input"
            className="block text-sm font-bold text-slate-800"
          >
            Select Evidence Files
          </label>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            JPEG, PNG or PDF. Maximum 5 MB per file, 5 files per upload, and 20 evidence files per assessment.
          </p>

          <input
            id="assessment-evidence-input"
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
            onChange={handleFiles}
            className="mt-4 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
          />

          {/* SELECTED */}

          {files.length > 0 && (
            <div className="mt-4">

              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Selected Files
              </p>

              <div className="mt-2 space-y-2">

                {files.map(
                  (file) => (
                    <div
                      key={`${file.name}-${file.size}`}
                      className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white px-3 py-2"
                    >
                      <div className="min-w-0">

                        <p className="truncate text-sm font-semibold text-slate-800">
                          {file.name}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-500">
                          {formatBytes(
                            file.size,
                          )}
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-slate-400">
                        {file.type ===
                        "application/pdf"
                          ? "PDF"
                          : "IMAGE"}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}

          <button
            type="button"
            disabled={
              uploading ||
              !files.length
            }
            onClick={uploadEvidence}
            className="mt-4 rounded-xl bg-[#2FA8E1] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading
              ? "Uploading..."
              : "Upload Evidence"}
          </button>
        </div>

        {/* MESSAGES */}

        {error && (
          <div
            className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4"
            role="alert"
          >
            <p className="text-sm font-semibold text-red-700">
              {error}
            </p>
          </div>
        )}

        {success && (
          <div
            className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
            role="status"
          >
            <p className="text-sm font-semibold text-emerald-700">
              {success}
            </p>
          </div>
        )}

        {/* EXISTING EVIDENCE */}

        <div className="mt-7">

          <div className="flex items-center justify-between gap-3">

            <h3 className="font-bold text-slate-900">
              Existing Evidence
            </h3>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {evidence.length} / 20
            </span>
          </div>

          {evidence.length === 0 ? (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">

              <p className="text-sm font-semibold text-slate-700">
                No evidence uploaded yet.
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Uploaded field photos and PDF documents will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">

              {evidence.map(
                (file, index) => {
                  const fileId =
                    getFileId(file);

                  const type =
                    getFileType(file);

                  return (
                    <article
                      key={
                        fileId ||
                        `${getFileName(
                          file,
                        )}-${index}`
                      }
                      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">

                        <div className="flex items-center gap-2">

                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                            {type.includes(
                              "pdf",
                            )
                              ? "PDF"
                              : "IMG"}
                          </span>

                          <div className="min-w-0">

                            <p className="truncate text-sm font-bold text-slate-800">
                              {getFileName(
                                file,
                              )}
                            </p>

                            <p className="mt-0.5 text-xs text-slate-500">
                              {formatBytes(
                                file.size,
                              )}

                              {file.createdAt &&
                                ` · ${formatDate(
                                  file.createdAt,
                                )}`}
                            </p>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={
                          downloadingId ===
                          fileId
                        }
                        onClick={() =>
                          downloadEvidence(
                            file,
                          )
                        }
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                      >
                        {downloadingId ===
                        fileId
                          ? "Downloading..."
                          : "Download"}
                      </button>
                    </article>
                  );
                },
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   MAIN
========================================================================== */

export default function AssessmentDetails() {
  const { assessmentId } =
    useParams();

  const navigate =
    useNavigate();

  const user =
    getCurrentUser();

  const [
    assessment,
    setAssessment,
  ] = useState(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  const [
    version,
    setVersion,
  ] = useState(0);

  /* ========================================================================
     LOAD ASSESSMENT
  ======================================================================== */

  useEffect(() => {
    const controller =
      new AbortController();

    let active = true;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const response =
          await api.getAssessment(
            assessmentId,
            controller.signal,
          );

        if (!active) {
          return;
        }

        const data =
          response?.data ||
          response;

        if (!data?._id) {
          throw new Error(
            "Assessment could not be found.",
          );
        }

        setAssessment(data);
      } catch (loadError) {
        if (
          active &&
          !controller.signal
            .aborted
        ) {
          setError(
            loadError?.message ||
              "Unable to load assessment.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (!assessmentId) {
      setError(
        "Assessment ID is missing.",
      );

      setLoading(false);

      return () => {};
    }

    load();

    return () => {
      active = false;

      controller.abort();
    };
  }, [
    assessmentId,
    version,
  ]);

  async function reload() {
    setVersion(
      (current) =>
        current + 1,
    );
  }

  function logout() {
    clearAuth();

    navigate(
      "/AdminLogin",
      {
        replace: true,
      },
    );
  }

  /* ========================================================================
     LOADING
  ======================================================================== */

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">

        <div className="rounded-2xl border border-slate-200 bg-white px-8 py-7 text-center shadow-sm">

          <p className="font-semibold text-slate-800">
            Loading Assessment...
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Retrieving assessment details.
          </p>
        </div>
      </div>
    );
  }

  /* ========================================================================
     ERROR
  ======================================================================== */

  if (
    error ||
    !assessment
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">

        <div className="w-full max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">

          <h1 className="text-xl font-bold text-slate-900">
            Unable to Load Assessment
          </h1>

          <p className="mt-2 text-sm text-red-700">
            {error ||
              "Assessment not found."}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">

            <button
              type="button"
              onClick={() =>
                setVersion(
                  (current) =>
                    current + 1,
                )
              }
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              Retry
            </button>

            <Link
              to="/water-assessment"
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================================
     DATA
  ======================================================================== */

  const point =
    assessment.waterPoint ||
    {};

  const riskCategory =
    assessment.riskCategory;

  /* ========================================================================
     PAGE
  ======================================================================== */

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
            to="/water-assessment"
            className="text-sm font-semibold text-[#2FA8E1]"
          >
            ← Assessment Dashboard
          </Link>

          <Link
            to="/water-assessment/sources"
            className="text-sm font-semibold text-slate-600"
          >
            Water Sources
          </Link>
        </div>

        {/* PAGE HEADING */}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2FA8E1]">
                Assessment Record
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

              <p className="mt-1 text-sm text-slate-500">
                {point.district?.name ||
                  "—"}
                {" · "}
                {point.region?.name ||
                  "—"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">

              <StatusBadge
                value={
                  assessment.status
                }
              />

              <RiskBadge
                category={
                  riskCategory
                }
              />
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 lg:grid-cols-4">

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Assessment Date
              </p>

              <p className="mt-1 font-bold text-slate-800">
                {formatDate(
                  assessment.assessmentDate,
                )}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Risk Score
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {assessment.riskScore ??
                  "—"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Created
              </p>

              <p className="mt-1 font-semibold text-slate-800">
                {formatDateTime(
                  assessment.createdAt,
                )}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Assessment ID
              </p>

              <p className="mt-1 break-all text-xs font-semibold text-slate-600">
                {assessment._id}
              </p>
            </div>
          </div>
        </section>

        {/* DETAILS GRID */}

        <div className="mt-6 grid gap-6 lg:grid-cols-2">

          {/* BASIC */}

          <DetailSection title="Basic Information">

            <DetailItem
              label="Assessment Date"
              value={formatDate(
                assessment.assessmentDate,
              )}
            />

            <DetailItem
              label="Operational Status"
              value={
                assessment.status
              }
              enumValue
            />

            <DetailItem
              label="Management Type"
              value={
                assessment.managementType
              }
              enumValue
            />

            <DetailItem
              label="Management / Operator"
              value={
                assessment.managementOperatorName
              }
            />
          </DetailSection>

          {/* TECHNICAL */}

          <DetailSection title="Technical Details & Beneficiaries">

            <DetailItem
              label="Current Yield"
              value={
                assessment.yieldValue !==
                  undefined &&
                assessment.yieldValue !==
                  null
                  ? `${assessment.yieldValue} ${enumLabel(
                      assessment.yieldUnit,
                    )}`
                  : "—"
              }
            />

            <DetailItem
              label="Storage Available"
              value={
                assessment.storageAvailableM3 !==
                  undefined &&
                assessment.storageAvailableM3 !==
                  null
                  ? `${assessment.storageAvailableM3} m³`
                  : "—"
              }
            />

            <DetailItem
              label="Water Quality"
              value={
                assessment.waterQuality
              }
              enumValue
            />

            <DetailItem
              label="Chlorination Status"
              value={
                assessment.chlorinationStatus
              }
              enumValue
            />

            <DetailItem
              label="Maintenance Required"
              value={
                assessment.maintenanceRequired
              }
            />

            <DetailItem
              label="Estimated Households Served"
              value={
                assessment.estimatedHouseholdsServed
              }
            />

            <DetailItem
              label="Estimated Population Served"
              value={
                assessment.estimatedPopulationServed
              }
            />
          </DetailSection>

          {/* FLOOD */}

          <DetailSection title="Flood Risk Assessment">

            <DetailItem
              label="2023 Flood Impact"
              value={
                assessment.floodImpact2023
              }
              enumValue
            />

            <DetailItem
              label="2023 Damage / Service Disruption"
              value={
                assessment.floodDamageDisruption2023
              }
            />

            <DetailItem
              label="Current Flood Exposure"
              value={
                assessment.currentFloodExposure
              }
              enumValue
            />

            <DetailItem
              label="Distance to River / Wadi / Drainage"
              value={
                assessment.distanceToRiverWadiDrainageM !==
                  undefined &&
                assessment.distanceToRiverWadiDrainageM !==
                  null
                  ? `${assessment.distanceToRiverWadiDrainageM} m`
                  : "—"
              }
            />

            <DetailItem
              label="Access Risk"
              value={
                assessment.accessRisk
              }
              enumValue
            />

            <DetailItem
              label="Contamination Risk"
              value={
                assessment.contaminationRisk
              }
              enumValue
            />

            <DetailItem
              label="Structural Protection Condition"
              value={
                assessment.structuralProtectionCondition
              }
              enumValue
            />

            <DetailItem
              label="Alternative Water Source Available"
              value={
                assessment.alternativeWaterSourceAvailable
              }
              enumValue
            />

            <DetailItem
              label="Alternative Source Distance"
              value={
                assessment.alternativeSourceDistanceKm !==
                  undefined &&
                assessment.alternativeSourceDistanceKm !==
                  null
                  ? `${assessment.alternativeSourceDistanceKm} km`
                  : "—"
              }
            />

            <DetailItem
              label="Critical Facilities / Settlements Served"
              value={
                assessment.criticalFacilitiesSettlementsServed
              }
            />
          </DetailSection>

          {/* RISK */}

          <DetailSection
            title="Risk Scoring"
            description="These are the authoritative values calculated by the backend."
          >

            <DetailItem
              label="Likelihood"
              value={
                assessment.likelihood
              }
            />

            <DetailItem
              label="Impact"
              value={
                assessment.impact
              }
            />

            <DetailItem
              label="Risk Score"
              value={
                assessment.riskScore
              }
            />

            <DetailItem
              label="Risk Category"
              value={
                assessment.riskCategory
              }
              enumValue
            />
          </DetailSection>

          {/* MITIGATION */}

          <div className="lg:col-span-2">

            <DetailSection title="Mitigation & Action Plan">

              <DetailItem
                label="Recommended Immediate Action"
                value={
                  assessment.recommendedImmediateAction
                }
              />

              <DetailItem
                label="Pre-Flood Mitigation Required"
                value={
                  assessment.preFloodMitigationRequired
                }
              />

              <DetailItem
                label="Action Priority"
                value={
                  assessment.actionPriority
                }
                enumValue
              />

              <DetailItem
                label="Responsible Focal Agency"
                value={
                  assessment.responsibleFocalAgency
                }
              />

              <DetailItem
                label="Target Completion Date"
                value={
                  assessment.targetCompletionDate
                    ? formatDate(
                        assessment.targetCompletionDate,
                      )
                    : "—"
                }
              />

              <DetailItem
                label="Estimated Cost USD"
                value={
                  assessment.estimatedCostUSD !==
                    undefined &&
                  assessment.estimatedCostUSD !==
                    null
                    ? `$${Number(
                        assessment.estimatedCostUSD,
                      ).toLocaleString()}`
                    : "—"
                }
              />

              <DetailItem
                label="Action Status"
                value={
                  assessment.actionStatus
                }
                enumValue
              />
            </DetailSection>
          </div>
        </div>

        {/* EVIDENCE */}

        <div className="mt-6">

          <EvidenceSection
            assessment={
              assessment
            }
            reload={reload}
          />
        </div>
      </main>
    </div>
  );
}
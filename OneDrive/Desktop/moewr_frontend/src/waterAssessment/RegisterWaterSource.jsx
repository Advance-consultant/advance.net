import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { waterRegistryApi as api } from "../services/waterRegistryApi";

import {
  emptyPoint,
  pointPayload,
  validatePoint,
  TYPES,
  STATUSES,
  ORGS,
  UNITS,
  QUALITY,
  PUMPS,
  POWER,
} from "../registry/domain";

import {
  RegionSelect,
  DistrictSelect,
} from "../registry/LocationSelect";

import RegistryMap from "../registry/SafeMap";

/* ==========================================================================
   STEPS
========================================================================== */

const STEPS = [
  {
    number: 1,
    title: "Basic Information",
  },
  {
    number: 2,
    title: "Location & GIS",
  },
  {
    number: 3,
    title: "Implementation Details",
  },
  {
    number: 4,
    title: "Technical & Beneficiaries",
  },
  {
    number: 5,
    title: "Review & Register",
  },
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

function displayValue(value) {
  if (
    value === "" ||
    value === undefined ||
    value === null
  ) {
    return "—";
  }

  return value;
}

function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Unable to register Water Source."
  );
}

function normaliseCreatedPoint(response) {
  return (
    response?.data?.data ||
    response?.data ||
    response?.item ||
    response
  );
}

/* ==========================================================================
   INPUT
========================================================================== */

function Field({
  label,
  required = false,
  error,
  help,
  ...props
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-600">
            *
          </span>
        )}
      </label>

      <input
        {...props}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
        }`}
      />

      {help && !error && (
        <p className="mt-1.5 text-xs leading-5 text-slate-500">
          {help}
        </p>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ==========================================================================
   SELECT
========================================================================== */

function SelectField({
  label,
  options,
  required = false,
  error,
  placeholder = "Select",
  ...props
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-600">
            *
          </span>
        )}
      </label>

      <select
        {...props}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
        }`}
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((option) => {
          const value =
            typeof option === "string"
              ? option
              : option.value;

          const label =
            typeof option === "string"
              ? enumLabel(option)
              : option.label;

          return (
            <option
              key={value}
              value={value}
            >
              {label}
            </option>
          );
        })}
      </select>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ==========================================================================
   TEXTAREA
========================================================================== */

function TextareaField({
  label,
  error,
  ...props
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <textarea
        {...props}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-500"
            : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
        }`}
      />

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ==========================================================================
   REVIEW ITEM
========================================================================== */

function ReviewItem({
  label,
  value,
  enumValue = false,
}) {
  return (
    <div className="border-b border-slate-100 py-3 last:border-0">
      <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
        {label}
      </dt>

      <dd className="mt-1 text-sm font-semibold text-slate-800">
        {enumValue
          ? enumLabel(value)
          : displayValue(value)}
      </dd>
    </div>
  );
}

/* ==========================================================================
   COMPONENT
========================================================================== */

export default function RegisterWaterSource() {
  const navigate =
    useNavigate();

  const savingLock =
    useRef(false);

  const [
    currentStep,
    setCurrentStep,
  ] = useState(1);

  const [
    form,
    setForm,
  ] = useState(() =>
    emptyPoint(),
  );

  const [
    errors,
    setErrors,
  ] = useState({});

  const [
    submitError,
    setSubmitError,
  ] = useState("");

  const [
    saving,
    setSaving,
  ] = useState(false);

  const [
    createdPoint,
    setCreatedPoint,
  ] = useState(null);

  /* ==========================================================================
     RESET DISTRICT WHEN REGION CHANGES
  ========================================================================== */

  useEffect(() => {
    setForm((current) => {
      if (
        !current.region ||
        !current.district
      ) {
        return current;
      }

      return current;
    });
  }, [form.region]);

  /* ==========================================================================
     CHANGE
  ========================================================================== */

  function change(
    field,
    value,
    group,
  ) {
    setForm((current) => {
      if (group) {
        return {
          ...current,
          [group]: {
            ...current[group],
            [field]: value,
          },
        };
      }

      return {
        ...current,
        [field]: value,

        ...(field === "region"
          ? {
              district: "",
              districtName: "",
            }
          : {}),
      };
    });

    setErrors((current) => {
      const next = {
        ...current,
      };

      delete next[
        group
          ? `${group}.${field}`
          : field
      ];

      return next;
    });

    setSubmitError("");
  }

  /* ==========================================================================
     ERROR
  ========================================================================== */

  function errorFor(
    field,
    group,
  ) {
    return errors[
      group
        ? `${group}.${field}`
        : field
    ];
  }

  /* ==========================================================================
     VALIDATE CURRENT STEP
  ========================================================================== */

  function validateCurrentStep() {
    const all =
      validatePoint(form);

    let allowedFields = [];

    if (currentStep === 1) {
      allowedFields = [
        "waterSourceType",
        "waterPointName",
        "status",
        "villageOrSite",
        "notes",
      ];
    }

    if (currentStep === 2) {
      allowedFields = [
        "region",
        "district",
        "latitude",
        "longitude",
        "location.coordinates.0",
        "location.coordinates.1",
      ];
    }

    if (currentStep === 3) {
      allowedFields = [
        "implementation.organizationType",
        "implementation.implementingOrganization",
        "implementation.fundingPartner",
        "implementation.contractorCompany",
        "implementation.projectOrProgramName",
        "implementation.yearConstructed",
        "implementation.completionDate",
      ];
    }

    if (currentStep === 4) {
      allowedFields = [
        "technical.depthMeters",
        "technical.yieldValue",
        "technical.yieldUnit",
        "technical.waterQuality",
        "technical.pumpType",
        "technical.powerSource",

        "beneficiaries.estimatedPopulationServed",
        "beneficiaries.estimatedHouseholdsServed",
        "beneficiaries.managementType",
      ];
    }

    const relevant = {};

    Object.entries(
      all || {},
    ).forEach(
      ([field, message]) => {
        if (
          allowedFields.includes(
            field,
          )
        ) {
          relevant[field] =
            message;
        }
      },
    );

    setErrors(relevant);

    return (
      Object.keys(relevant)
        .length === 0
    );
  }

  /* ==========================================================================
     NEXT
  ========================================================================== */

  function nextStep() {
    if (
      currentStep < 5 &&
      !validateCurrentStep()
    ) {
      return;
    }

    setCurrentStep(
      (current) =>
        Math.min(
          5,
          current + 1,
        ),
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  /* ==========================================================================
     PREVIOUS
  ========================================================================== */

  function previousStep() {
    if (currentStep === 1) {
      navigate(
        "/water-assessment/sources",
      );

      return;
    }

    setCurrentStep(
      (current) =>
        Math.max(
          1,
          current - 1,
        ),
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  /* ==========================================================================
     SAVE
  ========================================================================== */

  async function saveWaterSource() {
    if (
      savingLock.current
    ) {
      return;
    }

    const validation =
      validatePoint(form);

    if (
      Object.keys(
        validation || {},
      ).length
    ) {
      setErrors(
        validation,
      );

      setSubmitError(
        "Please review the highlighted fields before registering the Water Source.",
      );

      return;
    }

    savingLock.current = true;

    setSaving(true);
    setSubmitError("");

    try {
      /*
       * pointPayload() already converts:
       *
       * latitude / longitude
       * into:
       *
       * location: {
       *   type: "Point",
       *   coordinates: [longitude, latitude]
       * }
       *
       * and converts numeric fields correctly.
       */
      const payload =
        pointPayload(form);

      const response =
        await api.createWaterPoint(
          payload,
        );

      const point =
        normaliseCreatedPoint(
          response,
        );

      if (!point?._id) {
        throw new Error(
          "Water Source was registered but the new Water Source ID was not returned.",
        );
      }

      setCreatedPoint(
        point,
      );
    } catch (error) {
      const fieldErrors = {
        ...(error?.fields ||
          {}),
      };

      /*
       * Backend GeoJSON errors are mapped
       * back to the visible fields.
       */
      if (
        fieldErrors[
          "location.coordinates.0"
        ]
      ) {
        fieldErrors.longitude =
          fieldErrors[
            "location.coordinates.0"
          ];
      }

      if (
        fieldErrors[
          "location.coordinates.1"
        ]
      ) {
        fieldErrors.latitude =
          fieldErrors[
            "location.coordinates.1"
          ];
      }

      setErrors(
        fieldErrors,
      );

      setSubmitError(
        getErrorMessage(
          error,
        ),
      );
    } finally {
      savingLock.current =
        false;

      setSaving(false);
    }
  }

  /* ==========================================================================
     OPTIONS
  ========================================================================== */

  const typeOptions =
    useMemo(
      () =>
        TYPES.map(
          (value) => ({
            value,
            label:
              enumLabel(value),
          }),
        ),
      [],
    );

  const statusOptions =
    useMemo(
      () =>
        STATUSES.map(
          (value) => ({
            value,
            label:
              enumLabel(value),
          }),
        ),
      [],
    );

  /* ==========================================================================
     SUCCESS
  ========================================================================== */

  if (createdPoint) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">

        <section className="overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-sm">

          <div className="border-b border-emerald-100 bg-emerald-50 px-6 py-8 sm:px-8">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-2xl font-black text-white">
              ✓
            </div>

            <h1 className="mt-5 text-3xl font-black text-slate-900">
              Water Source Registered
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              The Water Source has been added to the Registry successfully. You can now start its first field assessment.
            </p>
          </div>

          <div className="p-6 sm:p-8">

            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Code
                </dt>

                <dd className="mt-1 font-black text-[#087EBA]">
                  {createdPoint.waterPointCode ||
                    "Generated"}
                </dd>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Name
                </dt>

                <dd className="mt-1 font-bold text-slate-800">
                  {createdPoint.waterPointName ||
                    form.waterPointName ||
                    form.villageOrSite}
                </dd>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Type
                </dt>

                <dd className="mt-1 font-bold text-slate-800">
                  {enumLabel(
                    createdPoint.waterSourceType ||
                      form.waterSourceType,
                  )}
                </dd>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Village / Site
                </dt>

                <dd className="mt-1 font-bold text-slate-800">
                  {createdPoint.villageOrSite ||
                    form.villageOrSite}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/water-assessment/new/${createdPoint._id}`,
                  )
                }
                className="rounded-xl bg-[#087EBA] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#076b9f]"
              >
                Start First Assessment
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/water-assessment/sources",
                  )
                }
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Back to Water Sources
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ==========================================================================
     PAGE
  ========================================================================== */

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">

      {/* ================================================================
          HEADER
      ================================================================ */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

        <div>
          <Link
            to="/water-assessment/sources"
            className="text-sm font-bold text-[#2FA8E1]"
          >
            ← Water Sources
          </Link>

          <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-[#2FA8E1]">
            Water Source Registry
          </p>

          <h1 className="mt-1 text-3xl font-black tracking-tight text-[#002B5C]">
            Register New Water Source
          </h1>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
            Register a Water Source discovered during field work. After registration, you can immediately start the first 8-step assessment.
          </p>
        </div>
      </div>

      {/* ================================================================
          INFORMATION
      ================================================================ */}

      <section className="mt-7 rounded-2xl border border-sky-200 bg-sky-50 p-5">

        <p className="font-bold text-sky-900">
          Registration before Assessment
        </p>

        <p className="mt-1 text-sm leading-6 text-sky-800">
          This form creates the master Water Source record only. Flood risk, current condition, mitigation actions and assessment history will be recorded in the separate 8-step assessment after registration.
        </p>
      </section>

      {/* ================================================================
          PROGRESS
      ================================================================ */}

      <section className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="flex min-w-[780px] gap-2">

          {STEPS.map(
            (step) => {
              const active =
                currentStep ===
                step.number;

              const completed =
                currentStep >
                step.number;

              return (
                <div
                  key={step.number}
                  className="flex flex-1 items-start"
                >
                  <div className="min-w-[120px] flex-1">

                    <button
                      type="button"
                      disabled={
                        step.number >
                        currentStep
                      }
                      onClick={() =>
                        setCurrentStep(
                          step.number,
                        )
                      }
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black ${
                        completed
                          ? "bg-emerald-600 text-white"
                          : active
                            ? "bg-[#2FA8E1] text-white"
                            : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {completed
                        ? "✓"
                        : step.number}
                    </button>

                    <p
                      className={`mt-2 text-xs font-bold ${
                        active
                          ? "text-[#087EBA]"
                          : completed
                            ? "text-emerald-700"
                            : "text-slate-500"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>

                  {step.number <
                    5 && (
                    <div
                      className={`mt-4 h-0.5 flex-1 ${
                        completed
                          ? "bg-emerald-500"
                          : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
              );
            },
          )}
        </div>
      </section>

      {/* ================================================================
          ERROR
      ================================================================ */}

      {submitError && (
        <section className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">

          <p className="font-bold text-red-800">
            Water Source could not be registered.
          </p>

          <p className="mt-1 text-sm text-red-700">
            {submitError}
          </p>
        </section>
      )}

      {/* ================================================================
          FORM
      ================================================================ */}

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

        {/* ==============================================================
            STEP 1
        ============================================================== */}

        {currentStep === 1 && (
          <>
            <div className="border-b border-slate-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2FA8E1]">
                Step 1 of 5
              </p>

              <h2 className="mt-1 text-2xl font-black text-slate-900">
                Basic Information
              </h2>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <SelectField
                label="Water Source Type"
                required
                options={
                  typeOptions
                }
                value={
                  form.waterSourceType
                }
                error={errorFor(
                  "waterSourceType",
                )}
                onChange={(e) =>
                  change(
                    "waterSourceType",
                    e.target.value,
                  )
                }
              />

              <Field
                label="Water Source Name"
                type="text"
                maxLength={200}
                placeholder="e.g. Madina Shallow Well"
                value={
                  form.waterPointName
                }
                error={errorFor(
                  "waterPointName",
                )}
                onChange={(e) =>
                  change(
                    "waterPointName",
                    e.target.value,
                  )
                }
              />

              <SelectField
                label="Operational Status"
                required
                options={
                  statusOptions
                }
                value={
                  form.status
                }
                error={errorFor(
                  "status",
                )}
                onChange={(e) =>
                  change(
                    "status",
                    e.target.value,
                  )
                }
              />

              <Field
                label="Village / Settlement"
                required
                type="text"
                maxLength={200}
                placeholder="Village or site name"
                value={
                  form.villageOrSite
                }
                error={errorFor(
                  "villageOrSite",
                )}
                onChange={(e) =>
                  change(
                    "villageOrSite",
                    e.target.value,
                  )
                }
              />

              <div className="md:col-span-2">
                <TextareaField
                  label="Notes"
                  rows={4}
                  maxLength={5000}
                  placeholder="Optional Water Source registration notes..."
                  value={
                    form.notes
                  }
                  error={errorFor(
                    "notes",
                  )}
                  onChange={(e) =>
                    change(
                      "notes",
                      e.target.value,
                    )
                  }
                />
              </div>
            </div>
          </>
        )}

        {/* ==============================================================
            STEP 2
        ============================================================== */}

        {currentStep === 2 && (
          <>
            <div className="border-b border-slate-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2FA8E1]">
                Step 2 of 5
              </p>

              <h2 className="mt-1 text-2xl font-black text-slate-900">
                Location & GIS
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Select the administrative location and record accurate GPS coordinates.
              </p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <RegionSelect
                value={
                  form.region
                }
                selectedLabel={
                  form.regionName
                }
                required
                error={errorFor(
                  "region",
                )}
                onChange={(
                  value,
                  name,
                ) => {
                  change(
                    "region",
                    value,
                  );

                  setForm(
                    (current) => ({
                      ...current,
                      regionName:
                        name,
                      district:
                        "",
                      districtName:
                        "",
                    }),
                  );
                }}
              />

              <DistrictSelect
                region={
                  form.region
                }
                value={
                  form.district
                }
                selectedLabel={
                  form.districtName
                }
                required
                error={errorFor(
                  "district",
                )}
                onChange={(
                  value,
                  name,
                ) => {
                  change(
                    "district",
                    value,
                  );

                  setForm(
                    (current) => ({
                      ...current,
                      districtName:
                        name,
                    }),
                  );
                }}
              />
            </div>

            <div className="mt-6">

              <p className="mb-3 text-sm leading-6 text-slate-500">
                Click the map to select the Water Source location, or enter latitude and longitude manually.
              </p>

              <RegistryMap
                latitude={
                  form.latitude
                }
                longitude={
                  form.longitude
                }
                onPick={(
                  lat,
                  lng,
                ) =>
                  setForm(
                    (current) => ({
                      ...current,
                      latitude:
                        lat.toFixed(
                          6,
                        ),
                      longitude:
                        lng.toFixed(
                          6,
                        ),
                    }),
                  )
                }
              />

              <div className="mt-5 grid gap-5 md:grid-cols-2">

                <Field
                  label="Latitude"
                  required
                  type="number"
                  min="-90"
                  max="90"
                  step="any"
                  placeholder="e.g. -0.358000"
                  value={
                    form.latitude
                  }
                  error={
                    errorFor(
                      "latitude",
                    ) ||
                    errors[
                      "location.coordinates.1"
                    ]
                  }
                  onChange={(e) =>
                    change(
                      "latitude",
                      e.target.value,
                    )
                  }
                />

                <Field
                  label="Longitude"
                  required
                  type="number"
                  min="-180"
                  max="180"
                  step="any"
                  placeholder="e.g. 42.545000"
                  value={
                    form.longitude
                  }
                  error={
                    errorFor(
                      "longitude",
                    ) ||
                    errors[
                      "location.coordinates.0"
                    ]
                  }
                  onChange={(e) =>
                    change(
                      "longitude",
                      e.target.value,
                    )
                  }
                />
              </div>
            </div>
          </>
        )}

        {/* ==============================================================
            STEP 3
        ============================================================== */}

        {currentStep === 3 && (
          <>
            <div className="border-b border-slate-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2FA8E1]">
                Step 3 of 5
              </p>

              <h2 className="mt-1 text-2xl font-black text-slate-900">
                Implementation Details
              </h2>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <SelectField
                label="Organization Type"
                options={ORGS}
                value={
                  form.implementation
                    ?.organizationType ||
                  ""
                }
                error={errorFor(
                  "organizationType",
                  "implementation",
                )}
                onChange={(e) =>
                  change(
                    "organizationType",
                    e.target.value,
                    "implementation",
                  )
                }
              />

              <Field
                label="Implementing Organization"
                type="text"
                value={
                  form.implementation
                    ?.implementingOrganization ||
                  ""
                }
                error={errorFor(
                  "implementingOrganization",
                  "implementation",
                )}
                onChange={(e) =>
                  change(
                    "implementingOrganization",
                    e.target.value,
                    "implementation",
                  )
                }
              />

              <Field
                label="Funding Partner"
                type="text"
                value={
                  form.implementation
                    ?.fundingPartner ||
                  ""
                }
                error={errorFor(
                  "fundingPartner",
                  "implementation",
                )}
                onChange={(e) =>
                  change(
                    "fundingPartner",
                    e.target.value,
                    "implementation",
                  )
                }
              />

              <Field
                label="Contractor Company"
                type="text"
                value={
                  form.implementation
                    ?.contractorCompany ||
                  ""
                }
                error={errorFor(
                  "contractorCompany",
                  "implementation",
                )}
                onChange={(e) =>
                  change(
                    "contractorCompany",
                    e.target.value,
                    "implementation",
                  )
                }
              />

              <Field
                label="Project / Program Name"
                type="text"
                value={
                  form.implementation
                    ?.projectOrProgramName ||
                  ""
                }
                error={errorFor(
                  "projectOrProgramName",
                  "implementation",
                )}
                onChange={(e) =>
                  change(
                    "projectOrProgramName",
                    e.target.value,
                    "implementation",
                  )
                }
              />

              <Field
                label="Year Constructed"
                type="number"
                min="1800"
                max={
                  new Date().getFullYear()
                }
                step="1"
                value={
                  form.implementation
                    ?.yearConstructed ||
                  ""
                }
                error={errorFor(
                  "yearConstructed",
                  "implementation",
                )}
                onChange={(e) =>
                  change(
                    "yearConstructed",
                    e.target.value,
                    "implementation",
                  )
                }
              />

              <Field
                label="Completion Date"
                type="date"
                max={
                  new Date()
                    .toISOString()
                    .slice(
                      0,
                      10,
                    )
                }
                value={
                  form.implementation
                    ?.completionDate ||
                  ""
                }
                error={errorFor(
                  "completionDate",
                  "implementation",
                )}
                help="If Year Constructed is provided, the completion date must be in the same year."
                onChange={(e) =>
                  change(
                    "completionDate",
                    e.target.value,
                    "implementation",
                  )
                }
              />
            </div>
          </>
        )}

        {/* ==============================================================
            STEP 4
        ============================================================== */}

        {currentStep === 4 && (
          <>
            <div className="border-b border-slate-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2FA8E1]">
                Step 4 of 5
              </p>

              <h2 className="mt-1 text-2xl font-black text-slate-900">
                Technical & Beneficiaries
              </h2>
            </div>

            <h3 className="mt-6 text-base font-black text-slate-900">
              Technical Details
            </h3>

            <div className="mt-4 grid gap-5 md:grid-cols-2">

              <Field
                label="Depth (metres)"
                type="number"
                min="0"
                step="any"
                value={
                  form.technical
                    ?.depthMeters ||
                  ""
                }
                error={errorFor(
                  "depthMeters",
                  "technical",
                )}
                onChange={(e) =>
                  change(
                    "depthMeters",
                    e.target.value,
                    "technical",
                  )
                }
              />

              <Field
                label="Yield / Capacity"
                type="number"
                min="0"
                step="any"
                value={
                  form.technical
                    ?.yieldValue ||
                  ""
                }
                error={errorFor(
                  "yieldValue",
                  "technical",
                )}
                onChange={(e) =>
                  change(
                    "yieldValue",
                    e.target.value,
                    "technical",
                  )
                }
              />

              <SelectField
                label="Yield Unit"
                options={UNITS}
                value={
                  form.technical
                    ?.yieldUnit ||
                  ""
                }
                error={errorFor(
                  "yieldUnit",
                  "technical",
                )}
                onChange={(e) =>
                  change(
                    "yieldUnit",
                    e.target.value,
                    "technical",
                  )
                }
              />

              <SelectField
                label="Water Quality"
                options={QUALITY}
                value={
                  form.technical
                    ?.waterQuality ||
                  ""
                }
                error={errorFor(
                  "waterQuality",
                  "technical",
                )}
                onChange={(e) =>
                  change(
                    "waterQuality",
                    e.target.value,
                    "technical",
                  )
                }
              />

              <SelectField
                label="Pump Type"
                options={PUMPS}
                value={
                  form.technical
                    ?.pumpType ||
                  ""
                }
                error={errorFor(
                  "pumpType",
                  "technical",
                )}
                onChange={(e) =>
                  change(
                    "pumpType",
                    e.target.value,
                    "technical",
                  )
                }
              />

              <SelectField
                label="Power Source"
                options={POWER}
                value={
                  form.technical
                    ?.powerSource ||
                  ""
                }
                error={errorFor(
                  "powerSource",
                  "technical",
                )}
                onChange={(e) =>
                  change(
                    "powerSource",
                    e.target.value,
                    "technical",
                  )
                }
              />
            </div>

            <div className="my-7 border-t border-slate-200" />

            <h3 className="text-base font-black text-slate-900">
              Beneficiaries
            </h3>

            <div className="mt-4 grid gap-5 md:grid-cols-2">

              <Field
                label="Estimated Population Served"
                type="number"
                min="0"
                step="1"
                value={
                  form.beneficiaries
                    ?.estimatedPopulationServed ||
                  ""
                }
                error={errorFor(
                  "estimatedPopulationServed",
                  "beneficiaries",
                )}
                onChange={(e) =>
                  change(
                    "estimatedPopulationServed",
                    e.target.value,
                    "beneficiaries",
                  )
                }
              />

              <Field
                label="Estimated Households Served"
                type="number"
                min="0"
                step="1"
                value={
                  form.beneficiaries
                    ?.estimatedHouseholdsServed ||
                  ""
                }
                error={errorFor(
                  "estimatedHouseholdsServed",
                  "beneficiaries",
                )}
                onChange={(e) =>
                  change(
                    "estimatedHouseholdsServed",
                    e.target.value,
                    "beneficiaries",
                  )
                }
              />

              <Field
                label="Management Type"
                type="text"
                placeholder="e.g. Community Water Committee"
                value={
                  form.beneficiaries
                    ?.managementType ||
                  ""
                }
                error={errorFor(
                  "managementType",
                  "beneficiaries",
                )}
                onChange={(e) =>
                  change(
                    "managementType",
                    e.target.value,
                    "beneficiaries",
                  )
                }
              />
            </div>
          </>
        )}

        {/* ==============================================================
            STEP 5
        ============================================================== */}

        {currentStep === 5 && (
          <>
            <div className="border-b border-slate-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2FA8E1]">
                Step 5 of 5
              </p>

              <h2 className="mt-1 text-2xl font-black text-slate-900">
                Review & Register
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Confirm the Water Source information before adding it to the Registry.
              </p>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">

              <section className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-black text-slate-900">
                  Basic Information
                </h3>

                <dl className="mt-3">
                  <ReviewItem
                    label="Water Source Type"
                    value={
                      form.waterSourceType
                    }
                    enumValue
                  />

                  <ReviewItem
                    label="Water Source Name"
                    value={
                      form.waterPointName
                    }
                  />

                  <ReviewItem
                    label="Status"
                    value={
                      form.status
                    }
                    enumValue
                  />

                  <ReviewItem
                    label="Village / Settlement"
                    value={
                      form.villageOrSite
                    }
                  />
                </dl>
              </section>

              <section className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-black text-slate-900">
                  Location
                </h3>

                <dl className="mt-3">
                  <ReviewItem
                    label="Region"
                    value={
                      form.regionName
                    }
                  />

                  <ReviewItem
                    label="District"
                    value={
                      form.districtName
                    }
                  />

                  <ReviewItem
                    label="Latitude"
                    value={
                      form.latitude
                    }
                  />

                  <ReviewItem
                    label="Longitude"
                    value={
                      form.longitude
                    }
                  />
                </dl>
              </section>

              <section className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-black text-slate-900">
                  Implementation
                </h3>

                <dl className="mt-3">
                  <ReviewItem
                    label="Organization Type"
                    value={
                      form.implementation
                        ?.organizationType
                    }
                    enumValue
                  />

                  <ReviewItem
                    label="Implementing Organization"
                    value={
                      form.implementation
                        ?.implementingOrganization
                    }
                  />

                  <ReviewItem
                    label="Funding Partner"
                    value={
                      form.implementation
                        ?.fundingPartner
                    }
                  />

                  <ReviewItem
                    label="Project / Program"
                    value={
                      form.implementation
                        ?.projectOrProgramName
                    }
                  />

                  <ReviewItem
                    label="Year Constructed"
                    value={
                      form.implementation
                        ?.yearConstructed
                    }
                  />
                </dl>
              </section>

              <section className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-black text-slate-900">
                  Technical
                </h3>

                <dl className="mt-3">
                  <ReviewItem
                    label="Depth"
                    value={
                      form.technical
                        ?.depthMeters
                        ? `${form.technical.depthMeters} m`
                        : ""
                    }
                  />

                  <ReviewItem
                    label="Yield"
                    value={
                      form.technical
                        ?.yieldValue
                        ? `${form.technical.yieldValue} ${enumLabel(
                            form
                              .technical
                              .yieldUnit,
                          )}`
                        : ""
                    }
                  />

                  <ReviewItem
                    label="Water Quality"
                    value={
                      form.technical
                        ?.waterQuality
                    }
                    enumValue
                  />

                  <ReviewItem
                    label="Pump Type"
                    value={
                      form.technical
                        ?.pumpType
                    }
                    enumValue
                  />

                  <ReviewItem
                    label="Power Source"
                    value={
                      form.technical
                        ?.powerSource
                    }
                    enumValue
                  />
                </dl>
              </section>

              <section className="rounded-xl border border-slate-200 p-5 lg:col-span-2">
                <h3 className="font-black text-slate-900">
                  Beneficiaries & Notes
                </h3>

                <dl className="mt-3 grid gap-x-6 md:grid-cols-2">
                  <ReviewItem
                    label="Estimated Population"
                    value={
                      form.beneficiaries
                        ?.estimatedPopulationServed
                    }
                  />

                  <ReviewItem
                    label="Estimated Households"
                    value={
                      form.beneficiaries
                        ?.estimatedHouseholdsServed
                    }
                  />

                  <ReviewItem
                    label="Management Type"
                    value={
                      form.beneficiaries
                        ?.managementType
                    }
                  />

                  <ReviewItem
                    label="Notes"
                    value={
                      form.notes
                    }
                  />
                </dl>
              </section>
            </div>

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
              <p className="font-bold text-amber-900">
                What happens after registration?
              </p>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                The system will create the Water Source and generate its Water Source Code. You will then be able to start the first 8-step assessment immediately.
              </p>
            </div>
          </>
        )}

        {/* ================================================================
            ACTIONS
        ================================================================ */}

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">

          <button
            type="button"
            disabled={saving}
            onClick={
              previousStep
            }
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            {currentStep === 1
              ? "Cancel"
              : "Previous"}
          </button>

          {currentStep < 5 ? (
            <button
              type="button"
              disabled={saving}
              onClick={
                nextStep
              }
              className="rounded-xl bg-[#087EBA] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#076b9f]"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={
                saveWaterSource
              }
              className="rounded-xl bg-emerald-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "Registering Water Source..."
                : "Register Water Source"}
            </button>
          )}
        </div>
      </section>

      <div className="h-10" />
    </div>
  );
}
// export const TYPES = ["BOREHOLE", "SHALLOW_WELL"];
export const TYPES = [
  "BOREHOLE",
  "SHALLOW_WELL",
  "BARKAD",
  "WATER_PAN",
  "WATER_KIOSK",
];
export const STATUSES = [
  "FUNCTIONAL",
  "NON_FUNCTIONAL",
  "PARTIALLY_FUNCTIONAL",
  "UNDER_MAINTENANCE",
  "ABANDONED",
  "UNKNOWN",
];
export const ORGS = [
  "GOVERNMENT",
  "NGO",
  "UN_AGENCY",
  "PRIVATE_COMPANY",
  "COMMUNITY",
  "DONOR_PARTNER",
  "OTHER",
  "UNKNOWN",
];
export const UNITS = [
  "M3_PER_HOUR",
  "LITERS_PER_SECOND",
  "LITERS_PER_MINUTE",
  "UNKNOWN",
];
export const QUALITY = ["FRESH", "BRACKISH", "SALINE", "UNKNOWN"];
export const PUMPS = [
  "HAND_PUMP",
  "SUBMERSIBLE",
  "SURFACE_PUMP",
  "OTHER",
  "NONE",
  "UNKNOWN",
];
export const POWER = [
  "SOLAR",
  "GRID",
  "DIESEL",
  "MANUAL",
  "HYBRID",
  "NONE",
  "UNKNOWN",
];
export const GROUPS = [
  "region",
  "district",
  "villageOrSite",
  "waterSourceType",
  "status",
  "implementingOrganization",
  "contractorCompany",
  "fundingPartner",
  "yearConstructed",
];
export const FILTER_KEYS = [
  "region",
  "district",
  "villageOrSite",
  "waterSourceType",
  "status",
  "yearConstructed",
  "implementingOrganization",
  "fundingPartner",
  "contractorCompany",
  "search",
  "isActive",
];
export const filterQuery = (f) =>
  Object.fromEntries(
    FILTER_KEYS.filter((k) => f[k] !== "" && f[k] !== undefined).map((k) => [
      k,
      f[k],
    ]),
  );
export const changeFilter = (f, k, v) => ({
  ...f,
  [k]: v,
  ...(k === "region" ? { district: "" } : {}),
});
export const emptyPoint = () => ({
  waterSourceType: "",
  waterPointName: "",
  status: "",
  region: "",
  district: "",
  villageOrSite: "",
  latitude: "",
  longitude: "",
  notes: "",
  implementation: {},
  technical: {},
  beneficiaries: {},
});
export function pointToForm(p) {
  return {
    ...emptyPoint(),
    waterSourceType: p.waterSourceType,
    waterPointName: p.waterPointName || "",
    status: p.status,
    region: p.region?._id || p.region,
    district: p.district?._id || p.district,
    villageOrSite: p.villageOrSite,
    latitude: String(p.location.coordinates[1]),
    longitude: String(p.location.coordinates[0]),
    notes: p.notes || "",
    implementation: {
      ...p.implementation,
      completionDate: p.implementation?.completionDate?.slice(0, 10) || "",
    },
    technical: { ...p.technical },
    beneficiaries: { ...p.beneficiaries },
  };
}
const numeric = {
  implementation: ["yearConstructed"],
  technical: ["depthMeters", "yieldValue"],
  beneficiaries: ["estimatedPopulationServed", "estimatedHouseholdsServed"],
};
const fields = {
  implementation: [
    "organizationType",
    "implementingOrganization",
    "fundingPartner",
    "contractorCompany",
    "projectOrProgramName",
    "yearConstructed",
    "completionDate",
  ],
  technical: [
    "depthMeters",
    "yieldValue",
    "yieldUnit",
    "waterQuality",
    "pumpType",
    "powerSource",
  ],
  beneficiaries: [
    "estimatedPopulationServed",
    "estimatedHouseholdsServed",
    "managementType",
  ],
};
export function pointPayload(f, edit = false) {
  const p = {
    waterPointName: f.waterPointName.trim(),
    status: f.status,
    region: f.region,
    district: f.district,
    villageOrSite: f.villageOrSite.trim(),
    notes: f.notes.trim(),
    location: {
      type: "Point",
      coordinates: [Number(f.longitude), Number(f.latitude)],
    },
  };
  if (!edit) p.waterSourceType = f.waterSourceType;
  for (const group of Object.keys(fields)) {
    p[group] = {};
    for (const k of fields[group]) {
      const v = f[group]?.[k];
      if (v !== "" && v !== null && v !== undefined)
        p[group][k] = numeric[group].includes(k)
          ? Number(v)
          : typeof v === "string"
            ? v.trim()
            : v;
    }
  }
  return p;
}
export function validatePoint(f) {
  const e = {};
  for (const k of [
    "waterSourceType",
    "status",
    "region",
    "district",
    "villageOrSite",
  ])
    if (!String(f[k] || "").trim()) e[k] = "required";
  for (const [k, max] of [
    ["longitude", 180],
    ["latitude", 90],
  ])
    if (
      f[k] === "" ||
      !Number.isFinite(Number(f[k])) ||
      Math.abs(Number(f[k])) > max
    )
      e[k] = "coordinates";
  const y = f.implementation.yearConstructed;
  const date = f.implementation.completionDate;
  if (
    y !== undefined &&
    y !== "" &&
    (!Number.isInteger(Number(y)) ||
      Number(y) < 1800 ||
      Number(y) > new Date().getUTCFullYear())
  )
    e["implementation.yearConstructed"] = "yearError";
  if (
    date &&
    (Number.isNaN(Date.parse(date)) ||
      new Date(date) > new Date() ||
      (y !== "" &&
        y !== undefined &&
        new Date(date).getUTCFullYear() !== Number(y)))
  )
    e["implementation.completionDate"] = "dateError";
  for (const [group, keys] of Object.entries(numeric))
    for (const k of keys) {
      const v = f[group]?.[k];
      if (
        v !== undefined &&
        v !== "" &&
        (!Number.isFinite(Number(v)) ||
          Number(v) < 0 ||
          (group === "beneficiaries" && !Number.isSafeInteger(Number(v))))
      )
        e[group + "." + k] = "numberError";
    }
  if (
    f.technical.yieldValue !== undefined &&
    f.technical.yieldValue !== "" &&
    !f.technical.yieldUnit
  )
    e["technical.yieldUnit"] = "yieldError";
  return e;
}
export function validateFiles(files, kind, existing = 0) {
  if (!files.length) return "chooseFiles";
  if (
    files.length > 5 ||
    existing + files.length > (kind === "documents" ? 10 : 20)
  )
    return "fileCount";
  const types =
    kind === "documents"
      ? ["application/pdf"]
      : ["image/jpeg", "image/png", "image/webp"];
  if (files.some((f) => !types.includes(f.type))) return "fileType";
  if (files.some((f) => f.size > 5 * 1024 * 1024)) return "fileSize";
  return "";
}

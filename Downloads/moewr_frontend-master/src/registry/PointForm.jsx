import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "./useRequest";
import {
  emptyPoint,
  pointToForm,
  pointPayload,
  validatePoint,
  TYPES,
  STATUSES,
  ORGS,
  UNITS,
  QUALITY,
  PUMPS,
  POWER,
} from "./domain";
import { RegionSelect, DistrictSelect } from "./LocationSelect";
import { PageHeader, Field, SelectField, LoadingState, ErrorState } from "./ui";
import RegistryMap from "./SafeMap";
const steps = ["basic", "location", "implementation", "technical", "review"];
export default function PointFormPage() {
  const { t } = useTranslation("registry");
  const { id } = useParams();
  const req = useRequest(id ? api.getWaterPoint : null, id ? [id] : []);
  if (id && req.loading)
    return (
      <>
        <PageHeader title={t("editPoint")} />
        <LoadingState />
      </>
    );
  if (req.error)
    return (
      <>
        <PageHeader title={t("editPoint")} />
        <ErrorState error={req.error} retry={req.reload} />
      </>
    );
  if (id && !req.data?.data)
    return (
      <>
        <PageHeader title={t("editPoint")} />
        <p>{t("empty")}</p>
      </>
    );
  return <PointForm key={id || "new"} point={req.data?.data} />;
}
export function PointForm({ point }) {
  const { t } = useTranslation("registry");
  const navigate = useNavigate();
  const [f, setF] = useState(() => (point ? pointToForm(point) : emptyPoint()));
  const [step, setStep] = useState(0);
  const stepHeading = useRef(null);
  useEffect(() => {
    stepHeading.current?.focus();
  }, [step]);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const lock = useRef(false);
  const change = (k, v, group) => {
    setF((old) =>
      group
        ? { ...old, [group]: { ...old[group], [k]: v } }
        : {
            ...old,
            [k]: v,
            ...(k === "region" ? { district: "", districtName: "" } : {}),
          },
    );
    setErrors({});
  };
  const err = (k) =>
    errors[k] ? t(errors[k], { defaultValue: errors[k] }) : undefined;
  const input = (k, group, type = "text") => (
    <Field
      key={k}
      label={t(k)}
      error={err(group ? group + "." + k : k)}
      type={type}
      required={k === "latitude" || k === "longitude"}
      step={
        type === "number"
          ? [
              "yearConstructed",
              "estimatedPopulationServed",
              "estimatedHouseholdsServed",
            ].includes(k)
            ? "1"
            : "any"
          : undefined
      }
      min={
        k === "latitude"
          ? -90
          : k === "longitude"
            ? -180
            : k === "yearConstructed"
              ? 1800
              : type === "number"
                ? 0
                : undefined
      }
      max={
        k === "latitude"
          ? 90
          : k === "longitude"
            ? 180
            : k === "yearConstructed"
              ? new Date().getUTCFullYear()
              : k === "completionDate"
                ? new Date().toISOString().slice(0, 10)
                : undefined
      }
      maxLength={k === "notes" ? 5000 : 200}
      value={(group ? f[group][k] : f[k]) ?? ""}
      onChange={(e) => change(k, e.target.value, group)}
    />
  );
  const select = (k, options, group) => (
    <SelectField
      key={k}
      label={t(k)}
      error={err(group ? group + "." + k : k)}
      options={options}
      value={group ? f[group][k] : f[k]}
      disabled={k === "waterSourceType" && Boolean(point)}
      required={["waterSourceType", "status"].includes(k)}
      onChange={(e) => change(k, e.target.value, group)}
    />
  );
  function next() {
    const all = validatePoint(f);
    const relevant = Object.fromEntries(
      Object.entries(all).filter(([k]) =>
        step === 0
          ? ["waterSourceType", "status", "villageOrSite"].includes(k)
          : step === 1
            ? ["region", "district", "latitude", "longitude"].includes(k)
            : step === 2
              ? k.startsWith("implementation")
              : k.startsWith("technical") || k.startsWith("beneficiaries"),
      ),
    );
    setErrors(relevant);
    if (!Object.keys(relevant).length) setStep((s) => s + 1);
  }
  async function save(e) {
    e.preventDefault();
    if (step < 4) {
      next();
      return;
    }
    if (lock.current) return;
    const all = validatePoint(f);
    setErrors(all);
    if (Object.keys(all).length) {
      setError(new Error(t("reviewError")));
      return;
    }
    lock.current = true;
    setSaving(true);
    setError(null);
    try {
      const res = point
        ? await api.updateWaterPoint(point._id, pointPayload(f, true))
        : await api.createWaterPoint(pointPayload(f));
      navigate("/water-registry/water-points/" + res.data._id);
    } catch (e) {
      setError(e);
      const fields = { ...e.fields };
      if (fields["location.coordinates.0"])
        fields.longitude = fields["location.coordinates.0"];
      if (fields["location.coordinates.1"])
        fields.latitude = fields["location.coordinates.1"];
      setErrors(fields);
    } finally {
      lock.current = false;
      setSaving(false);
    }
  }
  if (point && !point.isActive)
    return <p className="registry-panel">{t("archived")}</p>;
  return (
    <>
      <PageHeader
        title={t(point ? "editPoint" : "newPoint")}
        description={t("formDescription")}
      />
      {point && (
        <p className="registry-panel">
          <strong>{t("code")}:</strong> {point.waterPointCode}
        </p>
      )}
      <p className="registry-description">{t("immutable")}</p>
      <nav className="registry-steps" aria-label={t("review")}>
        {steps.map((s, i) => (
          <button
            key={s}
            type="button"
            disabled={saving || i > step}
            aria-current={i === step ? "step" : undefined}
            onClick={() => setStep(i)}
          >
            {i + 1}. {t(s)}
          </button>
        ))}
      </nav>
      <ErrorState error={error} />
      {Object.keys(errors).length > 0 && <p role="alert">{t("reviewError")}</p>}
      <form noValidate onSubmit={save} className="registry-panel registry-form">
        <h2 ref={stepHeading} tabIndex={-1}>
          {t(steps[step])}
        </h2>
        {step === 0 && (
          <div className="registry-grid">
            {select("waterSourceType", TYPES)}
            {input("waterPointName")}
            {select("status", STATUSES)}
            <Field
              label={t("villageOrSite")}
              required
              maxLength={200}
              value={f.villageOrSite}
              error={err("villageOrSite")}
              onChange={(e) => change("villageOrSite", e.target.value)}
            />
            <Field
              as="textarea"
              label={t("notes")}
              maxLength={5000}
              value={f.notes}
              onChange={(e) => change("notes", e.target.value)}
            />
          </div>
        )}
        {step === 1 && (
          <>
            <div className="registry-grid">
              <RegionSelect
                value={f.region}
                selectedLabel={f.regionName || point?.region?.name}
                onChange={(v, name) => {
                  change("region", v);
                  setF((old) => ({ ...old, regionName: name }));
                }}
                required
                error={err("region")}
              />
              <DistrictSelect
                region={f.region}
                value={f.district}
                selectedLabel={f.districtName || point?.district?.name}
                onChange={(v, name) => {
                  change("district", v);
                  setF((old) => ({ ...old, districtName: name }));
                }}
                required
                error={err("district")}
              />
            </div>
            <p className="registry-description mb-3">{t("mapHint")}</p>

            <RegistryMap
              latitude={f.latitude}
              longitude={f.longitude}
              onPick={(lat, lng) =>
                setF((old) => ({
                  ...old,
                  latitude: lat.toFixed(6),
                  longitude: lng.toFixed(6),
                }))
              }
            />
            <div className="registry-coordinate-grid">
              {input("latitude", null, "number")}
              {input("longitude", null, "number")}
            </div>
          </>
        )}
        {step === 2 && (
          <div className="registry-grid">
            {select("organizationType", ORGS, "implementation")}
            {[
              "implementingOrganization",
              "fundingPartner",
              "contractorCompany",
              "projectOrProgramName",
            ].map((k) => input(k, "implementation"))}
            {input("yearConstructed", "implementation", "number")}
            {input("completionDate", "implementation", "date")}
          </div>
        )}
        {step === 3 && (
          <>
            <fieldset>
              <legend>{t("technical")}</legend>
              <div className="registry-grid">
                {["depthMeters", "yieldValue"].map((k) =>
                  input(k, "technical", "number"),
                )}
                {select("yieldUnit", UNITS, "technical")}
                {select("waterQuality", QUALITY, "technical")}
                {select("pumpType", PUMPS, "technical")}
                {select("powerSource", POWER, "technical")}
              </div>
            </fieldset>
            <fieldset>
              <legend>{t("beneficiaries")}</legend>
              <div className="registry-grid">
                {["estimatedPopulationServed", "estimatedHouseholdsServed"].map(
                  (k) => input(k, "beneficiaries", "number"),
                )}
                {input("managementType", "beneficiaries")}
              </div>
            </fieldset>
          </>
        )}
        {step === 4 && (
          <>
            <dl>
              {[
                "waterSourceType",
                "waterPointName",
                "status",
                "region",
                "district",
                "villageOrSite",
                "latitude",
                "longitude",
                "notes",
              ].map((k) => (
                <div key={k}>
                  <dt>{t(k)}</dt>
                  <dd>
                    {["status", "waterSourceType"].includes(k)
                      ? t("enum." + f[k])
                      : f[k + "Name"] || point?.[k]?.name || f[k] || "—"}
                  </dd>
                </div>
              ))}
            </dl>
            {["implementation", "technical", "beneficiaries"].map((group) => (
              <section key={group} className="mt-6">
                <h2>{t(group)}</h2>
                <dl>
                  {Object.entries(f[group])
                    .filter(([, v]) => v !== "" && v !== undefined)
                    .map(([k, v]) => (
                      <div key={k}>
                        <dt>{t(k)}</dt>
                        <dd>{t("enum." + v, { defaultValue: String(v) })}</dd>
                      </div>
                    ))}
                </dl>
              </section>
            ))}
          </>
        )}
        <div className="registry-actions">
          <button
            type="button"
            disabled={saving}
            onClick={() => (step ? setStep((s) => s - 1) : navigate(-1))}
          >
            {t("back")}
          </button>
          <button className="registry-primary" disabled={saving}>
            {saving ? t("saving") : t(step === 4 ? "savePoint" : "next")}
          </button>
        </div>
      </form>
    </>
  );
}

import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { RegionSelect, DistrictSelect } from "./LocationSelect";
import { Field, SelectField } from "./ui";
import { changeFilter, STATUSES, TYPES } from "./domain";
export default function Filters({ value, onChange, fixedType }) {
  const { t } = useTranslation("registry");
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const count = Object.entries(value).filter(
    ([k, v]) =>
      v !== "" &&
      v !== undefined &&
      v !== null &&
      !(k === "isActive" && String(v) === "true") &&
      !(k === "waterSourceType" && fixedType),
  ).length;
  const [draft, setDraft] = useState(value);
  const change = (k, v) => setDraft((f) => changeFilter(f, k, v));
  return (
    <div className="registry-panel registry-filters">
      <button
        type="button"
        className="registry-filter-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>
          {t("filters")}{" "}
          {count > 0 && <span className="registry-badge">{count}</span>}
        </span>
        <span>{t(open ? "collapse" : "expand")}</span>
      </button>
      <form
        id={panelId}
        hidden={!open}
        onSubmit={(e) => {
          e.preventDefault();
          onChange({
            ...draft,
            ...(fixedType ? { waterSourceType: fixedType } : {}),
          });
        }}
      >
        <div className="registry-grid mt-4">
          <RegionSelect
            value={draft.region}
            onChange={(v) => change("region", v)}
          />
          <DistrictSelect
            region={draft.region}
            value={draft.district}
            onChange={(v) => change("district", v)}
          />
          <SelectField
            label={t("waterSourceType")}
            options={TYPES}
            disabled={Boolean(fixedType)}
            value={draft.waterSourceType}
            onChange={(e) => change("waterSourceType", e.target.value)}
          />
          <SelectField
            label={t("status")}
            options={STATUSES}
            value={draft.status}
            onChange={(e) => change("status", e.target.value)}
          />
          {[
            "villageOrSite",
            "yearConstructed",
            "implementingOrganization",
            "fundingPartner",
            "contractorCompany",
            "search",
          ].map((k) => (
            <Field
              key={k}
              label={t(k)}
              type={k === "yearConstructed" ? "number" : "text"}
              min={k === "yearConstructed" ? 1800 : undefined}
              max={
                k === "yearConstructed"
                  ? new Date().getUTCFullYear()
                  : undefined
              }
              maxLength={k === "search" ? 100 : 200}
              value={draft[k] || ""}
              onChange={(e) => change(k, e.target.value)}
            />
          ))}
          <Field
            as="select"
            label={t("isActive")}
            value={String(draft.isActive ?? true)}
            onChange={(e) => change("isActive", e.target.value)}
          >
            <option value="true">{t("active")}</option>
            <option value="false">{t("inactive")}</option>
          </Field>
        </div>
        <div className="registry-actions">
          <button className="registry-primary">{t("apply")}</button>
          <button
            type="button"
            onClick={() => {
              setDraft({
                isActive: true,
                ...(fixedType ? { waterSourceType: fixedType } : {}),
              });
              onChange({
                isActive: true,
                ...(fixedType ? { waterSourceType: fixedType } : {}),
              });
            }}
          >
            {t("reset")}
          </button>
        </div>
      </form>
    </div>
  );
}

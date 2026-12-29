import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "./useRequest";
import Files from "./Files";
import { STATUSES, QUALITY, UNITS } from "./domain";
import {
  Field,
  SelectField,
  StatusBadge,
  ErrorState,
  LoadingState,
  EmptyState,
  Pagination,
  ConfirmDialog,
} from "./ui";
export default function Assessments({ point, onChanged }) {
  const { t } = useTranslation("registry");
  const [page, setPage] = useState(1);
  const req = useRequest(api.getAssessments, [point._id, { page, limit: 20 }]);
  const initial = {
    assessmentDate: "",
    status: "",
    waterQuality: "",
    yieldValue: "",
    yieldUnit: "",
    conditionNotes: "",
    maintenanceRequired: false,
    assessedByName: "",
  };
  const [form, setForm] = useState(initial);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const lock = useRef(false);
  const change = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  async function submit(e) {
    e.preventDefault();
    if (lock.current) return;
    if (form.yieldValue !== "" && !form.yieldUnit) {
      const invalid = new Error(t("yieldError"));
      invalid.fields = { yieldUnit: t("yieldError") };
      setError(invalid);
      return;
    }
    const body = Object.fromEntries(
      Object.entries(form).filter(([, v]) => v !== ""),
    );
    if (body.yieldValue !== undefined)
      body.yieldValue = Number(body.yieldValue);
    lock.current = true;
    setBusy(true);
    setError(null);
    try {
      const res = await api.createAssessment(point._id, body);
      setSaved(res.data);
      setForm(initial);
      setPage(1);
      req.reload();
    } catch (e) {
      setError(e);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  async function updateStatus() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError(null);
    try {
      await api.updateWaterPoint(point._id, { status: saved.status });
      setConfirm(false);
      setSaved(null);
      onChanged();
    } catch (e) {
      setError(e);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="mt-8 registry-assessments">
      <h2>{t("assessments")}</h2>
      <p className="mb-4">{t("noAutoStatus")}</p>
      {!point.isActive ? null : (
        <details className="registry-panel">
          <summary>{t("addAssessment")}</summary>
          <form className="registry-form" onSubmit={submit}>
            <div className="registry-grid mt-4">
              <Field
                label={t("assessmentDate")}
                error={error?.fields?.assessmentDate}
                type="date"
                required
                max={new Date().toISOString().slice(0, 10)}
                value={form.assessmentDate}
                onChange={(e) => change("assessmentDate", e.target.value)}
              />
              <SelectField
                label={t("status")}
                error={error?.fields?.status}
                options={STATUSES}
                required
                value={form.status}
                onChange={(e) => change("status", e.target.value)}
              />
              <SelectField
                label={t("waterQuality")}
                error={error?.fields?.waterQuality}
                options={QUALITY}
                value={form.waterQuality}
                onChange={(e) => change("waterQuality", e.target.value)}
              />
              <Field
                label={t("yieldValue")}
                error={error?.fields?.yieldValue}
                type="number"
                min="0"
                step="any"
                value={form.yieldValue}
                onChange={(e) => change("yieldValue", e.target.value)}
              />
              <SelectField
                label={t("yieldUnit")}
                error={error?.fields?.yieldUnit}
                options={UNITS}
                value={form.yieldUnit}
                onChange={(e) => change("yieldUnit", e.target.value)}
              />
              <Field
                label={t("assessedByName")}
                error={error?.fields?.assessedByName}
                maxLength={200}
                value={form.assessedByName}
                onChange={(e) => change("assessedByName", e.target.value)}
              />
              <Field
                as="textarea"
                label={t("conditionNotes")}
                error={error?.fields?.conditionNotes}
                maxLength={5000}
                value={form.conditionNotes}
                onChange={(e) => change("conditionNotes", e.target.value)}
              />
              <Field
                type="checkbox"
                label={t("maintenanceRequired")}
                error={error?.fields?.maintenanceRequired}
                checked={form.maintenanceRequired}
                onChange={(e) =>
                  change("maintenanceRequired", e.target.checked)
                }
              />
            </div>
            <button className="registry-primary" disabled={busy}>
              {busy ? t("saving") : t("save")}
            </button>
          </form>
        </details>
      )}
      <ErrorState error={error} />
      {saved && saved.status !== point.status && point.isActive && (
        <div className="registry-panel" role="status">
          <p>
            {t("statusNotice", {
              current: t("enum." + point.status),
              assessment: t("enum." + saved.status),
            })}
          </p>
          <button type="button" onClick={() => setConfirm(true)}>
            {t("updateStatus")}
          </button>
        </div>
      )}
      {confirm && (
        <ConfirmDialog
          title={t("updateStatus")}
          busy={busy}
          onClose={() => setConfirm(false)}
          onConfirm={updateStatus}
        >
          <p>{t("statusConfirm")}</p>
          <ErrorState error={error} />
        </ConfirmDialog>
      )}
      <ErrorState error={req.error} retry={req.reload} />
      {req.loading ? (
        <LoadingState />
      ) : req.data?.data.length ? (
        <div className="registry-timeline">
          {req.data.data.map((a) => (
            <article key={a._id} className="registry-panel">
              <h3 className="font-bold">
                {new Date(a.assessmentDate).toLocaleDateString()} ·{" "}
                <StatusBadge status={a.status} />
              </h3>
              <dl className="mt-4">
                {[
                  "waterQuality",
                  "yieldValue",
                  "yieldUnit",
                  "conditionNotes",
                  "maintenanceRequired",
                  "assessedByName",
                  "createdAt",
                ].map((k) => (
                  <div key={k}>
                    <dt>{t(k)}</dt>
                    <dd>
                      {k === "maintenanceRequired"
                        ? t(a[k] ? "yes" : "no")
                        : ["waterQuality", "yieldUnit"].includes(k) && a[k]
                          ? t("enum." + a[k])
                          : (a[k] ?? "—")}
                    </dd>
                  </div>
                ))}
              </dl>
              <Files
                parentId={a._id}
                assessment
                files={a.photos}
                archived={!point.isActive}
                onChanged={req.reload}
              />
            </article>
          ))}
          <Pagination meta={req.data.meta} page={page} onPage={setPage} />
        </div>
      ) : (
        !req.error && <EmptyState />
      )}
    </section>
  );
}

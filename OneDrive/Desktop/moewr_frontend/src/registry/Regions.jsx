import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { waterRegistryApi as api } from "../services/waterRegistryApi";
import useRequest from "./useRequest";
import { RegionSelect } from "./LocationSelect";
import {
  PageHeader,
  Field,
  LoadingState,
  EmptyState,
  ErrorState,
  Pagination,
  ConfirmDialog,
} from "./ui";
function Master({ district = false, masterVersion, onMasterChange }) {
  const { t } = useTranslation("registry");
  const [region, setRegion] = useState("");
  const [isActive, setActive] = useState(true);
  const [page, setPage] = useState(1);
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({
    name: "",
    code: "",
    region: "",
    isActive: true,
  });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [target, setTarget] = useState(null);
  const [revision, setRevision] = useState(0);
  const lock = useRef(false);
  const req = useRequest(district ? api.getDistricts : api.getRegions, [
    { page, limit: 50, isActive, ...(district && region ? { region } : {}) },
  ]);
  const change = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  async function submit(e) {
    e.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError(null);
    try {
      const body = {
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        isActive: form.isActive,
      };
      if (edit)
        await (district ? api.updateDistrict : api.updateRegion)(
          edit._id,
          body,
        );
      else
        await (district ? api.createDistrict : api.createRegion)({
          ...body,
          ...(district ? { region: form.region } : {}),
        });
      setEdit(null);
      setForm({ name: "", code: "", region: "", isActive: true });
      setRevision((v) => v + 1);
      onMasterChange();
      setPage(1);
      req.reload();
    } catch (e) {
      setError(e);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  async function toggle() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError(null);
    try {
      if (target.isActive)
        await (district ? api.deactivateDistrict : api.deactivateRegion)(
          target._id,
        );
      else
        await (district ? api.updateDistrict : api.updateRegion)(target._id, {
          isActive: true,
        });
      setTarget(null);
      setRevision((v) => v + 1);
      onMasterChange();
      setPage(1);
      req.reload();
    } catch (e) {
      setError(e);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="registry-master">
      <h2>{t(district ? "district" : "region")}</h2>
      <div className="registry-master-grid">
        <form
          className="registry-panel registry-master-form"
          aria-label={t(district ? "districtForm" : "regionForm")}
          onSubmit={submit}
        >
          <h3 className="font-semibold mb-3">
            {t(edit ? "edit" : "add")} {t(district ? "district" : "region")}
          </h3>
          <div className="registry-grid">
            {district && (
              <RegionSelect
                key={String(masterVersion) + revision}
                value={form.region}
                selectedLabel={edit?.region?.name}
                required
                disabled={Boolean(edit)}
                onChange={(v) => change("region", v)}
              />
            )}
            <Field
              label={t("name")}
              required
              maxLength={120}
              value={form.name}
              error={error?.fields?.name}
              onChange={(e) => change("name", e.target.value)}
            />
            <Field
              label={t("code")}
              maxLength={30}
              pattern="[A-Za-z0-9_-]*"
              value={form.code}
              error={error?.fields?.code}
              onChange={(e) => change("code", e.target.value)}
            />
          </div>
          {district && edit && <p>{t("districtLocked")}</p>}
          <div className="registry-actions">
            <button className="registry-primary" disabled={busy}>
              {busy ? t("saving") : t(district ? "saveDistrict" : "saveRegion")}
            </button>
            {edit && (
              <button
                disabled={busy}
                type="button"
                onClick={() => {
                  setEdit(null);
                  setForm({ name: "", code: "", region: "", isActive: true });
                  setError(null);
                }}
              >
                {t("cancel")}
              </button>
            )}
          </div>
          {!target && <ErrorState error={error} />}
        </form>
        <section
          className="registry-table-card"
          aria-label={t(district ? "districtTable" : "regionTable")}
        >
          <h3 className="font-semibold mb-3">
            {t(district ? "districtTable" : "regionTable")}
          </h3>
          <div className="registry-toolbar">
            {district && (
              <RegionSelect
                key={"filter" + masterVersion + revision}
                value={region}
                onChange={(v) => {
                  setRegion(v);
                  setPage(1);
                }}
              />
            )}
            <Field
              as="select"
              label={t("isActive")}
              value={String(isActive)}
              onChange={(e) => {
                setActive(e.target.value === "true");
                setPage(1);
              }}
            >
              <option value="true">{t("active")}</option>
              <option value="false">{t("inactive")}</option>
            </Field>
          </div>
          <ErrorState error={req.error} retry={req.reload} />
          {
            <>
              <div
                className="registry-table"
                role="region"
                aria-label={t(district ? "districtTable" : "regionTable")}
                tabIndex={0}
              >
                <table
                  aria-label={t(district ? "districtTable" : "regionTable")}
                >
                  <thead>
                    <tr>
                      {[
                        ...(district ? ["region"] : []),
                        "name",
                        "code",
                        "isActive",
                        ...(!district ? ["updatedAt"] : []),
                        "actions",
                      ].map((k) => (
                        <th scope="col" key={k}>
                          {t(k)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(req.loading || req.error || !req.data?.data.length) && (
                      <tr>
                        <td colSpan={5}>
                          {req.loading ? (
                            <LoadingState
                              label={
                                district ? "loadingDistricts" : "loadingRegions"
                              }
                            />
                          ) : req.error ? (
                            t("dataUnavailable")
                          ) : (
                            <EmptyState />
                          )}
                        </td>
                      </tr>
                    )}
                    {req.data?.data.map((r) => (
                      <tr key={r._id}>
                        {district && <td>{r.region?.name}</td>}
                        <td>{r.name}</td>
                        <td>{r.code || "—"}</td>
                        <td>
                          <span className="registry-badge">
                            {t(r.isActive ? "active" : "inactive")}
                          </span>
                        </td>
                        {!district && (
                          <td>
                            {r.updatedAt
                              ? new Date(r.updatedAt).toLocaleDateString()
                              : t("notRecorded")}
                          </td>
                        )}
                        <td>
                          <button
                            disabled={busy}
                            onClick={() => {
                              setEdit(r);
                              setError(null);
                              setForm({
                                name: r.name,
                                code: r.code || "",
                                region: r.region?._id || r.region || "",
                                isActive: r.isActive,
                              });
                            }}
                          >
                            {t("edit")}
                          </button>{" "}
                          <button
                            className={r.isActive ? "registry-danger" : ""}
                            disabled={busy}
                            onClick={() => {
                              setError(null);
                              setTarget(r);
                            }}
                          >
                            {t(r.isActive ? "deactivate" : "reactivate")}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination meta={req.data?.meta} page={page} onPage={setPage} />
            </>
          }
        </section>
      </div>
      {target && (
        <ConfirmDialog
          title={t(target.isActive ? "deactivate" : "reactivate")}
          busy={busy}
          onConfirm={toggle}
          onClose={() => setTarget(null)}
        >
          <p>{t("masterConfirm")}</p>
          <ErrorState error={error} />
        </ConfirmDialog>
      )}
    </section>
  );
}
export default function Regions() {
  const { t } = useTranslation("registry");
  const [masterVersion, setMasterVersion] = useState(0);
  const onMasterChange = () => setMasterVersion((v) => v + 1);
  return (
    <>
      <PageHeader title={t("regions")} description={t("regionsDescription")} />
      <Master masterVersion={masterVersion} onMasterChange={onMasterChange} />
      <Master
        district
        masterVersion={masterVersion}
        onMasterChange={onMasterChange}
      />
    </>
  );
}

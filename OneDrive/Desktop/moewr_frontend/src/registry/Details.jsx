import { useRef, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { waterRegistryApi as api } from "../services/waterRegistryApi";
import { getCurrentRole } from "../lib/auth";
import useRequest from "./useRequest";
import Files from "./Files";
import Assessments from "./Assessments";
import {
  PageHeader,
  LoadingState,
  ErrorState,
  StatusBadge,
  TypeBadge,
  ConfirmDialog,
} from "./ui";
import RegistryMap from "./SafeMap";
export default function Details() {
  const { id } = useParams();
  const { hash } = useLocation();
  const { t } = useTranslation("registry");
  const req = useRequest(api.getWaterPoint, [id]);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const lock = useRef(false);
  async function archive() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      await api.archiveWaterPoint(id);
      setConfirm(false);
      req.reload();
    } catch (e) {
      setError(e);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  if (req.loading)
    return (
      <>
        <PageHeader title={t("details")} />
        <LoadingState />
      </>
    );
  if (req.error)
    return (
      <>
        <PageHeader title={t("details")} />
        <ErrorState error={req.error} retry={req.reload} />
      </>
    );
  const p = req.data?.data;
  if (!p)
    return (
      <>
        <PageHeader title={t("details")} />
        <p>{t("empty")}</p>
      </>
    );
  return (
    <>
      <PageHeader
        title={p.waterPointCode + " · " + (p.waterPointName || t("details"))}
        description={t("detailsDescription")}
      >
        {p.isActive && (
          <div className="registry-actions">
            <Link className="registry-link" to="edit">
              {t("edit")}
            </Link>
            {getCurrentRole() === "admin" && (
              <button
                className="registry-danger"
                onClick={() => setConfirm(true)}
              >
                {t("archive")}
              </button>
            )}
          </div>
        )}
      </PageHeader>
      <div className="registry-actions">
        <TypeBadge type={p.waterSourceType} />
        <StatusBadge status={p.status} />
      </div>
      {!p.isActive && <p className="registry-panel">{t("archived")}</p>}
      <section className="registry-panel registry-detail-map">
        <h2>{t("location")}</h2>
        <dl>
          {[
            "waterSourceType",
            "region",
            "district",
            "villageOrSite",
            "status",
          ].map((k) => (
            <div key={k}>
              <dt>{t(k)}</dt>
              <dd>
                {k === "status" ? (
                  <StatusBadge status={p.status} />
                ) : k === "waterSourceType" ? (
                  t("enum." + p[k])
                ) : (
                  p[k]?.name ||
                  (typeof p[k] === "string" ? p[k] : t("notRecorded"))
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          {t("latitude")}: {p.location.coordinates[1]} · {t("longitude")}:{" "}
          {p.location.coordinates[0]}
        </p>
        <RegistryMap points={[p]} />
      </section>

      {["implementation", "technical", "beneficiaries"].map((g) => (
        <section className="registry-panel mt-4" key={g}>
          <h2>{t(g)}</h2>
          <dl>
            {{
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
            }[g].map((k) => {
              const v = p[g]?.[k];
              return (
                <div key={k}>
                  <dt>{t(k)}</dt>
                  <dd>
                    {v === null || v === undefined || v === ""
                      ? t("notRecorded")
                      : k === "completionDate"
                        ? new Date(v).toLocaleDateString()
                        : t("enum." + v, { defaultValue: String(v) })}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
      <section className="registry-panel">
        <h2>{t("notes")}</h2>
        <p className="whitespace-pre-wrap">{p.notes || t("notRecorded")}</p>
      </section>
      <Files
        parentId={id}
        files={p.photos}
        archived={!p.isActive}
        onChanged={req.reload}
      />
      <Files
        parentId={id}
        kind="documents"
        files={p.documents}
        archived={!p.isActive}
        onChanged={req.reload}
      />
      <section
        id="assessments"
        tabIndex={-1}
        ref={(node) => {
          if (node && hash === "#assessments") node.focus();
        }}
      >
        <Assessments point={p} onChanged={req.reload} />
      </section>
      {confirm && (
        <ConfirmDialog
          title={t("archive")}
          busy={busy}
          onClose={() => {
            setConfirm(false);
            setError(null);
          }}
          onConfirm={archive}
        >
          <p>{t("archiveConfirm")}</p>
          <ErrorState error={error} />
        </ConfirmDialog>
      )}
    </>
  );
}

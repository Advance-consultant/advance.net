import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import MoewrFooter from "../../pages/footer";
import { API_BASE_URL } from "/src/lib/apiConfig";
import { useTranslation } from "react-i18next";

const API_BASE = API_BASE_URL;

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleDateString();
};

const formatSize = (bytes) => {
  if (typeof bytes !== "number" || bytes < 0) return "-";
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const buildViewUrl = (doc) => {
  if (!doc) return "#";
  if (doc.fileUrl) return doc.fileUrl;
  if (doc.path && /^https?:\/\//i.test(doc.path)) return doc.path;
  if (doc.path) return `${API_BASE}/${String(doc.path).replace(/^\/+/, "")}`;
  return "#";
};

export default function AssessmentSingleDetails() {
  const { t } = useTranslation("common");
  const { id } = useParams();
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadDocument = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${API_BASE}/ReadAssess/DocumentFile/${id}`);
        const payload = res.data?.data || res.data;
        if (active) setDoc(payload);
      } catch {
        if (active) setError(t("detail.failedDocumentDetails"));
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) loadDocument();
    return () => {
      active = false;
    };
  }, [id, t]);

  if (loading) {
    return <p className="p-6 text-slate-500">{t("states.loading")}</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  if (!doc) {
    return <p className="p-6 text-slate-500">{t("detail.documentNotFound")}</p>;
  }

  const viewUrl = buildViewUrl(doc);
  const title = doc.title || doc.filename || t("detail.documentDetails");

  return (
    <>
      <main className="mx-auto max-w-5xl px-4 py-28">
        <Link
          to="/AssessmentsPost"
          className="inline-flex rounded border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
        >
          {t("detail.backToPublications")}
        </Link>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#2FA8E1]">
                {doc.category || t("docs.general")}
              </p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900">{title}</h1>
              <p className="mt-3 max-w-3xl text-slate-600">
                {doc.description || t("detail.noDescriptionProvided")}
              </p>
            </div>

            <a
              href={viewUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-[#2FA8E1] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#0A7FB8]"
            >
              {t("detail.openFile")}
            </a>
          </div>

          <dl className="mt-8 grid gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">{t("docs.filename")}</dt>
              <dd className="mt-1 break-words text-sm text-slate-800">
                {doc.filename || "-"}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">{t("detail.type")}</dt>
              <dd className="mt-1 text-sm text-slate-800">{doc.mimetype || "-"}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">{t("docs.size")}</dt>
              <dd className="mt-1 text-sm text-slate-800">{formatSize(doc.size)}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">{t("docs.updated")}</dt>
              <dd className="mt-1 text-sm text-slate-800">
                {formatDate(doc.updatedAt || doc.createdAt)}
              </dd>
            </div>
          </dl>
        </section>
      </main>
      <MoewrFooter />
    </>
  );
}

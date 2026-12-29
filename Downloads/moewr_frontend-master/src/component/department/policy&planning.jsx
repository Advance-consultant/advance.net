import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";

import img1 from "../../assets/man-writing-notebook.jpg";
import img2 from "../../assets/planbg.png";
import MoewrFooter from "../../pages/footer";
import Header from "../../pages/header";
import { API_BASE_URL } from "/src/lib/apiConfig";

const API_BASE = API_BASE_URL;
const LIST_URL = `${API_BASE.replace(/\/+$/, "")}/ReadAssess/DocumentFile`;

const fmtDate = (s) => {
  const d = new Date(s);
  return isNaN(d) ? "-" : d.toLocaleDateString();
};
const ext = (name = "") => String(name).toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] || "";
const badge = (name = "", mimetype = "") => {
  const e = ext(name);
  const mt = String(mimetype || "").toLowerCase();
  if (mt.includes("pdf") || e === "pdf") return "PDF";
  if (mt.includes("word") || ["doc", "docx"].includes(e)) return "Word";
  if (mt.includes("excel") || mt.includes("spreadsheet") || ["xls", "xlsx", "csv"].includes(e)) return "Excel";
  if (mt.includes("powerpoint") || mt.includes("presentation") || ["ppt", "pptx"].includes(e)) return "PPT";
  return e ? e.toUpperCase() : "FILE";
};
function fileUrlOf(doc = {}) {
  if (doc.fileUrl) return doc.fileUrl;
  if (doc.path && !/^https?:\/\//i.test(doc.path)) {
    return `${API_BASE.replace(/\/+$/, "")}/${String(doc.path).replace(/^\/+/, "")}`;
  }
  return doc.path || "#";
}

export default function PlanningPolicy() {
  const { t } = useTranslation("policyPlanning");
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const mandates = t("mandates.items", { returnObjects: true });
  const activities = t("activities.items", { returnObjects: true });

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const res = await axios.get(LIST_URL, { withCredentials: false, timeout: 20000 });
        const payload = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
        if (alive) setDocs(Array.isArray(payload) ? payload : []);
      } catch (e) {
        console.error("Fetch error:", e);
        if (alive) setErr(t("documents.failed"));
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [t]);

  const grouped = useMemo(() => {
    const out = {};
    docs.forEach((d) => {
      const cat = (d.category || "Uncategorized").trim();
      if (!out[cat]) out[cat] = [];
      out[cat].push(d);
    });
    return out;
  }, [docs]);

  return (
    <>
      <Header />
      <div className="[--brand:#2FA8E1] top-[120px] [--brand-dark:#0A7FB8]">
        <div className="relative p-10 bg-cover bg-center h-52 mb-10 mt-[80px]" style={{ backgroundImage: `url(${img1})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2FA8E1] to-[#0A7FB8] opacity-80"></div>
          <div className="relative flex items-center justify-center h-full">
            <h1 className="text-white text-3xl text-center font-bold">{t("hero.title")}</h1>
          </div>
        </div>

        <section id="intro" className="relative">
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2">
            <div className="h-[46vh] sm:h-[56vh] lg:h-[72vh] bg-[var(--brand)]/5">
              <img src={img2} alt={t("hero.alt")} className="w-full h-full object-cover" />
            </div>
            <div className="px-6 sm:px-8 lg:px-12 py-10 lg:py-16 flex items-center">
              <div>
                <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">{t("intro.title")}</h1>
                <p className="text-xl font-semibold">{t("intro.subtitle")}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-gray-700">{t("intro.text")}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="vm" className="py-14 sm:py-16 bg-[var(--brand)]/5">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid md:grid-cols-2 gap-6">
              <Panel title={t("vision.title")} text={t("vision.text")} />
              <Panel title={t("mission.title")} text={t("mission.text")} />
            </div>
          </div>
        </section>

        <section id="mandates" className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <SectionTitle title={t("mandates.title")} />
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {mandates.map(([title, text]) => <Panel key={title} title={title} text={text} />)}
            </div>
          </div>
        </section>

        <section id="activities" className="py-14 sm:py-16 bg-[var(--brand)]/5">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <SectionTitle title={t("activities.title")} />
            <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((text, i) => (
                <div key={text} className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[var(--brand)] flex items-center justify-center text-white text-sm font-bold">{i + 1}</span>
                    <p className="font-semibold text-slate-900">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="studies" className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <SectionTitle title={t("documents.title")} />
            {loading && <p className="mt-8 text-slate-500">{t("documents.loading")}</p>}
            {!loading && err && <p className="mt-8 text-red-600">{err}</p>}
            {!loading && !err && (Object.keys(grouped).length === 0 ? (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">{t("documents.empty")}</div>
            ) : Object.entries(grouped).map(([category, list]) => (
              <div key={category} className="mt-10">
                <h3 className="text-2xl font-semibold mb-4 capitalize">{category} Documents</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {list.map((doc) => <DocumentCard key={doc._id || doc.id || doc.filename} doc={doc} t={t} />)}
                </div>
              </div>
            )))}
          </div>
        </section>
      </div>
      <MoewrFooter />
    </>
  );
}

function SectionTitle({ title }) {
  return (
    <div className="flex items-end justify-between flex-wrap gap-4">
      <h2 className="text-3xl font-extrabold text-slate-900">{title}</h2>
      <span className="inline-flex h-2 w-28 rounded-full bg-[var(--brand)]" />
    </div>
  );
}

function Panel({ title, text }) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="font-semibold text-lg text-slate-900">{title}</h3>
      <p className="text-gray-700 text-[15px] mt-2">{text}</p>
    </div>
  );
}

function DocumentCard({ doc, t }) {
  const href = fileUrlOf(doc);
  const label = badge(doc.filename, doc.mimetype);
  const title = doc.title || doc.filename || t("documents.fallback");
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition">
      <svg className="w-10 h-10 text-[var(--brand)]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="4" y="3" width="16" height="18" rx="2" strokeWidth="1.5" />
        <path strokeWidth="1.5" d="M8 7h8M8 11h8M8 15h5" />
      </svg>
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="font-semibold text-slate-900 line-clamp-2">{title}</h3>
        <span className="text-[10px] px-2 py-1 bg-slate-100 rounded uppercase tracking-wide">{label}</span>
      </div>
      <p className="mt-2 text-sm text-slate-600 line-clamp-3">{doc.description || t("documents.noDescription")}</p>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500">
        <div><dt className="font-medium text-slate-700">{t("documents.category")}</dt><dd>{doc.category || "-"}</dd></div>
        <div><dt className="font-medium text-slate-700">{t("documents.updated")}</dt><dd>{fmtDate(doc.updatedAt || doc.createdAt)}</dd></div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={href} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-md bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand)]/90">{t("documents.view")}</a>
        <a href={href} download className="px-3 py-1.5 rounded-md border border-[var(--brand)] text-[var(--brand)] text-sm font-semibold hover:bg-[var(--brand)]/10">{t("documents.download")}</a>
      </div>
    </div>
  );
}


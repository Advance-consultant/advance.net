import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import img1 from "../../assets/home-g.jpg";
import MoewrFooter from "../../pages/footer";
import { API_BASE_URL } from "/src/lib/apiConfig";

const API_BASE = API_BASE_URL;
const LIST_URL = `${API_BASE}/ReadAssess/DocumentFile`;
const R2_PUBLIC_BASE = import.meta.env.VITE_R2_PUBLIC_BASE?.replace(/\/+$/, "");

const fmtSize = (bytes) => typeof bytes === "number" && bytes >= 0 ? (bytes / (1024 * 1024)).toFixed(2) + " MB" : "-";
const fmtDate = (s) => {
  const date = new Date(s);
  return isNaN(date) ? "-" : date.toLocaleDateString();
};
const extFromName = (name = "") => name.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] || "";
const typeBadge = (name = "", mimetype = "") => {
  const ext = extFromName(name);
  if (/pdf/.test(mimetype) || ext === "pdf") return "PDF";
  if (/word|officedocument.word|msword/.test(mimetype) || ["doc", "docx"].includes(ext)) return "Word";
  if (/excel|spreadsheet/.test(mimetype) || ["xls", "xlsx", "csv"].includes(ext)) return "Excel";
  if (/powerpoint|presentation/.test(mimetype) || ["ppt", "pptx"].includes(ext)) return "PowerPoint";
  return ext ? ext.toUpperCase() : "FILE";
};
function buildViewUrl(doc) {
  if (doc.fileUrl) {
    if (doc.fileUrl.startsWith("/r2/") && R2_PUBLIC_BASE) return `${R2_PUBLIC_BASE}${doc.fileUrl.replace(/^\/+/, "/")}`;
    return doc.fileUrl;
  }
  if (doc.path && !doc.path.startsWith("http")) return `${API_BASE}/${doc.path.replace(/^\/+/, "")}`;
  return doc.path || "#";
}

export default function AssessmentsPost() {
  const { t } = useTranslation("common");
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const res = await axios.get(LIST_URL, { withCredentials: false });
        if (alive) setDocs(res.data?.data || []);
      } catch (err) {
        console.error("Fetch error:", err);
        if (alive) setError(t("states.failedDocuments"));
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [t]);

  const categories = useMemo(() => {
    const by = (c) => (docs || []).filter((d) => (d.category || "").toLowerCase() === c);
    const lower = (s) => (s || "").toLowerCase();
    return {
      water: by("water"),
      energy: by("energy"),
      other: (docs || []).filter((d) => !["water", "energy"].includes(lower(d.category))),
    };
  }, [docs]);

  if (loading) return <p className="p-6 text-slate-500">{t("states.loading")}</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <>
      <div className="relative p-10 bg-cover bg-center h-52 mb-10 mt-[80px]" style={{ backgroundImage: `url(${img1})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-[#2FA8E1] to-[#0A7FB8] opacity-80"></div>
        <div className="relative flex items-center justify-center h-full"><h1 className="text-white text-3xl text-center font-bold">{t("pages.publications.hero")}</h1></div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-12">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">{t("pages.publications.title")}</h1>
          <small className="text-slate-500">{t("pages.publications.total", { count: docs.length })}</small>
        </header>
        <CategorySection title={t("pages.publications.waterReports")} items={categories.water} />
        <CategorySection title={t("pages.publications.energyReports")} items={categories.energy} />
        {categories.other.length > 0 && <CategorySection title={t("pages.publications.otherReports")} items={categories.other} />}
      </div>

      <section className="rounded-2xl border border-white/10 bg-white p-6 mt-10">
        <p className="text-center mb-5 text-xl">{t("pages.publications.dashboardsIntro")}<br /><span className="text-[#C14363] font-serif">{t("pages.publications.dashboardsHint")}</span></p>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <DashboardCard title={t("pages.publications.moewrDashboard")} desc={t("pages.publications.moewrDashboardDesc")} href="https://moewr-jss.shinyapps.io/Moewr_jss/" />
          <DashboardCard title={t("pages.publications.waterDashboard")} desc={t("pages.publications.waterDashboardDesc")} href="https://fy4z9s-mayow-cabdiqadir.shinyapps.io/jls_ws/" />
        </div>
      </section>
      <MoewrFooter />
    </>
  );
}

function CategorySection({ title, items }) {
  const { t } = useTranslation("common");
  return <section><h2 className="text-2xl font-semibold mb-4">{title}</h2>{items.length === 0 ? <p className="text-gray-500">{t("states.noDocuments")}</p> : <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((doc) => <DocCard key={doc._id || doc.id} doc={doc} />)}</div>}</section>;
}
function DashboardCard({ title, desc, href }) {
  const { t } = useTranslation("common");
  return <div className="cursor-pointer rounded-xl border border-white/10 bg-[#243C91] overflow-hidden shadow-lg hover:shadow-xl transition"><div className="p-6"><h4 className="text-xl font-semibold text-white">{title}</h4><p className="mt-2 text-sm text-white/80">{desc}</p><a href={href} className="mt-4 inline-block w-full rounded-lg bg-[#C14363] px-4 py-2 text-center text-sm font-semibold text-white">{t("actions.viewProject")}</a></div></div>;
}
function DocCard({ doc }) {
  const { t } = useTranslation("common");
  const viewHref = buildViewUrl(doc);
  const title = doc.title || doc.filename || t("docs.untitled");
  const description = doc.description || t("docs.noDescription");
  const badge = typeBadge(doc.filename, doc.mimetype);
  const onCopy = async () => {
    try { await navigator.clipboard.writeText(viewHref); alert(t("states.linkCopied")); }
    catch { alert(t("states.copyFailed")); }
  };
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm flex flex-col">
      <div className="flex items-start justify-between gap-3"><h3 className="font-semibold leading-tight">{title}</h3><span className="text-[10px] px-2 py-1 bg-slate-100 rounded uppercase tracking-wide">{badge}</span></div>
      <p className="text-sm text-gray-600 mt-2 line-clamp-3">{description}</p>
      <dl className="mt-3 text-xs text-gray-500 grid grid-cols-2 gap-x-4 gap-y-1">
        <div><dt className="font-medium text-gray-700">{t("docs.category")}</dt><dd>{doc.category || t("docs.general")}</dd></div>
        <div><dt className="font-medium text-gray-700">{t("docs.size")}</dt><dd>{fmtSize(doc.size)}</dd></div>
        <div><dt className="font-medium text-gray-700">{t("docs.updated")}</dt><dd>{fmtDate(doc.updatedAt || doc.createdAt)}</dd></div>
        <div><dt className="font-medium text-gray-700">{t("docs.filename")}</dt><dd title={doc.filename} className="truncate">{doc.filename || t("docs.emptyDash")}</dd></div>
      </dl>
      <div className="mt-4 flex gap-2"><a href={viewHref} target="_blank" rel="noreferrer" className="px-3 py-1.5 text-white bg-blue-600 rounded hover:bg-blue-700">{t("actions.view")}</a><a href={viewHref} target="_blank" rel="noreferrer" download className="px-3 py-1.5 border rounded hover:bg-gray-50">{t("actions.download")}</a><button onClick={onCopy} className="px-3 py-1.5 border rounded hover:bg-gray-50" type="button">{t("actions.copyLink")}</button><Link to={`/documents/${doc._id}`} className="ml-auto px-3 py-1.5 border rounded hover:bg-gray-50">{t("actions.details")}</Link></div>
    </div>
  );
}



import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MoewrFooter from "../../pages/footer";
import img1 from "../../assets/home-g.jpg";
import { API_BASE_URL, ASSET_BASE_URL } from "/src/lib/apiConfig";

export default function Eventproject() {
  const { t } = useTranslation("common");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(50);

  const API_BASE = API_BASE_URL;
  const ASSET_BASE = ASSET_BASE_URL;

  const toAssetUrl = useCallback((v) => {
    if (!v) return "";
    if (typeof v !== "string") v = String(v);
    if (/^https?:\/\//i.test(v)) return v;
    const cleaned = v.replace(/^\/?r2\//i, "").replace(/^\/+/, "");
    return `${ASSET_BASE}/${cleaned}`;
  }, [ASSET_BASE]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/readProjectEvent/Event?page=${page}&limit=${limit}`);
        const items = Array.isArray(res.data?.items) ? res.data.items : [];
        setData(items);
        setTotal(res.data?.total ?? 0);
        setLimit(res.data?.limit ?? 50);
      } catch (e) {
        console.error("Error fetching events:", e);
        setError(t("states.failedEvents"));
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [API_BASE, limit, page, t]);

  if (loading) return <p className="p-6 text-slate-500">{t("states.loading")}</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <>
      <div className="w-full">
        <div className="relative p-10 bg-cover bg-center h-52 mb-10 mt-[80px]" style={{ backgroundImage: `url(${img1})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2FA8E1] to-[#0A7FB8] opacity-80"></div>
          <div className="relative flex items-center justify-center h-full">
            <h1 className="text-white text-3xl text-center font-bold">{t("pages.events.hero")}</h1>
          </div>
        </div>

        <section id="projects" className="bg-white/70 border-y">
          <div className="max-w-7xl mx-auto px-4 py-16 lg:py-20">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-3xl font-bold tracking-tight" data-aos="fade-up">{t("pages.events.title")}</h2>
              <span className="text-sm text-slate-500">{t("pages.events.count", { shown: data.length, total })}</span>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {data.length === 0 ? (
                <p className="text-slate-500">{t("states.noProjects")}</p>
              ) : (
                data.map((item) => {
                  const imgSrc = toAssetUrl(item.coverImage);
                  return (
                    <article key={item._id || item.id} className="rounded-xl border bg-white p-6" data-aos="zoom-in" data-aos-delay="150">
                      {item.coverImage && <img src={imgSrc} alt={item.title} className="mb-4 h-40 w-full object-cover rounded-lg" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      {item.description && <p className="mt-2 text-sm text-slate-600 break-words overflow-hidden" style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", overflowWrap: "anywhere", wordBreak: "break-word" }}>{item.description}</p>}
                      <Link to={`/SingalProjectsEvent/${item._id || item.id}`} className="mt-10 inline-block px-3 py-2 rounded-md text-white bg-[#2FA8E1] hover:bg-[#0A7FB8]">{t("actions.readMore")}</Link>
                    </article>
                  );
                })
              )}
            </div>

            {total > limit && (
              <div className="mt-8 flex items-center gap-3">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-2 rounded border disabled:opacity-50">{t("actions.prev")}</button>
                <span className="text-sm text-slate-600">{t("pages.events.page", { page })}</span>
                <button onClick={() => { const maxPage = Math.max(1, Math.ceil(total / limit)); setPage((p) => Math.min(maxPage, p + 1)); }} disabled={page * limit >= total} className="px-3 py-2 rounded border disabled:opacity-50">{t("actions.next")}</button>
              </div>
            )}
          </div>
        </section>
      </div>
      <MoewrFooter />
    </>
  );
}



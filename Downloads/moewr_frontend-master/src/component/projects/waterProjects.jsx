import { useEffect, useState } from "react";
import axios from "axios";
import img1 from "../../assets/home-g.jpg";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MoewrFooter from "../../pages/footer";
import { API_BASE_URL } from "/src/lib/apiConfig";

export default function WaterProject() {
  const { t } = useTranslation("common");
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/readProjectWater/waterProject`)
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error fetching water data:", err));
  }, []);

  const filteredData = data.filter((item) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = item.title?.toLowerCase().includes(q) || item.desc?.toLowerCase().includes(q);
    const matchesCategory = category ? item.projectStage === category : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="top-[120px] w-full">
        <div className="relative p-10 bg-cover bg-center h-52 mb-10 mt-[80px]" style={{ backgroundImage: `url(${img1})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2FA8E1] to-[#0A7FB8] opacity-80"></div>
          <div className="relative flex items-center justify-center h-full">
            <h1 className="text-white text-3xl text-center font-bold">{t("pages.waterProjects.hero")}</h1>
          </div>
        </div>
        <section id="projects" className="bg-white/70 border-y">
          <div className="max-w-7xl mx-auto px-4 py-16 lg:py-20">
            <h2 className="text-3xl font-bold tracking-tight" data-aos="fade-up">{t("pages.waterProjects.title")}</h2>
            <ProjectFilters t={t} category={category} setCategory={setCategory} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
              {filteredData.map((item) => (
                <article key={item._id} className="rounded-xl border bg-white p-6 shadow-md box-shadow-slate-800 border-[var(--brand-dark)]" data-aos="zoom-in" data-aos-delay="150">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
                  <div className="flex justify-between">
                    <Link to={`/SingalProjectsWater/${item._id}`} className="mt-4 inline-block px-3 py-2 rounded-md text-white bg-[#2FA8E1] hover:bg-[#0A7FB8]">{t("actions.readMore")}</Link>
                    <button className={`mt-4 inline-block px-3 py-2 rounded-md text-white border font-semibold ${item.projectStage === "Project Completed" ? "bg-red-600 hover:bg-red-700 border-red-600" : item.projectStage === "Implementation Stage" || item.projectStage === "On-going Project" ? "bg-green-600 hover:bg-green-700 border-green-600" : "bg-gray-400 border-gray-400"}`}>
                      {t(`status.${statusKey(item.projectStage)}`, { defaultValue: item.projectStage })}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
      <MoewrFooter />
    </>
  );
}

function ProjectFilters({ t, category, setCategory, searchTerm, setSearchTerm }) {
  return (
    <div className="mt-6 mb-10 flex flex-col gap-4 md:flex-row md:justify-between">
      <input type="text" placeholder={t("filters.searchProjects")} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full md:w-1/2 border border-gray-900 rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2FA8E1]" />
      <div className="mr-5 space-x-4">
        <label><input name="category" type="radio" value="" onChange={() => setCategory("")} checked={category === ""} /> {t("filters.all")}</label>
        <label><input name="category" type="radio" value="Project Completed" onChange={() => setCategory("Project Completed")} checked={category === "Project Completed"} /> {t("filters.completed")}</label>
        <label><input name="category" type="radio" value="Implementation Stage" onChange={() => setCategory("Implementation Stage")} checked={category === "Implementation Stage"} /> {t("filters.ongoing")}</label>
      </div>
    </div>
  );
}
function statusKey(status = "") {
  return {
    "Project Completed": "projectCompleted",
    "Implementation Stage": "implementationStage",
    "On-going Project": "ongoingProject",
  }[status] || status;
}


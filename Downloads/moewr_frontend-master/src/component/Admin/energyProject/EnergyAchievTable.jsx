// WaterAchievementsTable.jsx
import { useCallback, useEffect, useState, useMemo } from "react";
import api from "../api"; // axios instance with baseURL=http://localhost:3000 (your case)
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "/src/lib/apiConfig";


export default function EnergyAchievementsTable() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [search, setSearch] = useState("");

  // If your backend uses an /api prefix, this will pick it up automatically.
  // Works for both:
  //   - http://localhost:3000/readProjectWater/waterProject
  //   - http://localhost:3000/api/readProjectWater/waterProject
  const PATHS = useMemo(
    () => ["/readProjectEnergy/EnergyProject", "/api/readProjectEnergy/EnergyProject"],
    []
  );
  // Try the first route; if that truly fails to connect or returns 404, try the second.
  const load = useCallback(async () => {
    setLoading(true);
    setErr(null);
    try {
      let res;
      let used = 0;
      try {
        res = await api.get(PATHS[0]);
        used = 0;
      } catch (e1) {
        // If first fails (network/404/CORS), try the second
        try {
          res = await api.get(PATHS[1]);
          used = 1;
        } catch (e2) {
          console.error("Both endpoints failed:", e1, e2);
          throw e2; // surface the second error
        }
      }

      const docs = Array.isArray(res.data) ? res.data : [];
      const flat = docs.flatMap((proj) => {
        const projectId = proj?._id;
        const projectName = proj?.title || proj?.name || projectId || "—";
        const achs = Array.isArray(proj?.achievements) ? proj.achievements : [];
        return achs.map((a, achIndex) => ({
          key: `${projectId}-${achIndex}`,
          projectId,
          achIndex,
          projectName,
          title: a?.title ?? "",
          detail: a?.detail ?? "",
          progress: Number.isFinite(Number(a?.progress)) ? Number(a.progress) : 0,
          _prefixIndex: used, // remember which prefix worked so actions use the same
        }));
      });

      setRows(flat);
    } catch (e) {
      console.error("Load error:", e?.message, e);
      const msg =
        e?.response?.data?.message ||
        e?.response?.data?.error ||
        e?.message ||
        "Failed to load achievements";
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }, [PATHS]);

  useEffect(() => {
    load();
  }, [load]);

// const handleDelete = async (projectId, index) => {
//   try {
//     const ok = window.confirm("Delete this achievement?");
//     if (!ok) return;

//     // Call your backend exactly as defined:
//     await axios.delete(`/DeleteEnergyAchiev/${projectId}/achievements/${index}`);

//     // Remove from state
//     setRows((prev) => prev.filter((r) => !(r.projectId === projectId && r.achIndex === index)));

//     alert("Achievement deleted");
//   } catch (e) {
//     console.error("Delete failed:", e);
//     alert(e?.response?.data?.message || e.message || "Delete failed");
//   }
// };

const handleDelete = async (projectId, index) => {
  try {
    const ok = window.confirm("Delete this achievement?");
    if (!ok) return;

    await axios.delete(
      `${API_BASE_URL}/DeleteEnergyAchiev/${projectId}/achievements/${index}`
    );

    setRows(prev => prev.filter(r => !(r.projectId === projectId && r.achIndex === index)));
    alert("Achievement deleted");
  } catch (e) {
    console.error("Delete failed:", e);
    alert(e?.response?.data?.message || e.message || "Delete failed");
  }
};

const filteredRows = useMemo(() => {
  const q = search.trim().toLowerCase();
  if (!q) return rows;
  return rows.filter((r) =>
    [r.projectName, r.title, r.detail, r.progress].some((value) =>
      String(value || "").toLowerCase().includes(q)
    )
  );
}, [rows, search]);


  // 🔐 Auth: token + role + isAdmin
  const [auth, setAuth] = useState({
    token: "",
    role: "",
    isAdmin: false,
  });

  // Read auth from localStorage once
  useEffect(() => {
    try {
      const stored = localStorage.getItem("admin"); // <-- NOT "admin"
      if (!stored) return;

      const parsed = JSON.parse(stored);
      const role =
        (parsed.role || parsed.user?.role || "").toString().toLowerCase();

      setAuth({
        token: parsed.token || "",
        role,
        isAdmin: role === "admin",
      });
    } catch (e) {
      console.error("Failed to parse auth from localStorage", e);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-24 md:ml-64 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Energy Achievements</h1>
            <p className="text-sm text-slate-500">Search, edit, and delete project achievements.</p>
          </div>
          <Link to={"/EnergyAchievementForm"}>
            <button className="w-full rounded-xl bg-blue-900 px-5 py-2 text-white sm:w-auto">
              Add Energy Achievement
            </button>
          </Link>
        </div>

        <div className="mb-4">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search project, title, detail, or progress..."
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-300 sm:max-w-md"
          />
        </div>

      <div className="hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block md:overflow-x-auto">
        <table className="min-w-[760px] w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Project Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Achievment Title</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Detail</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Progress</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-500">Loading…</td>
              </tr>
            ) : err ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-rose-600">{err}</td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                  No achievements yet.
                </td>
              </tr>
            ) : (
              filteredRows.map((r) => (
                <tr key={r.key} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-900 font-medium">{r.projectName}</td>
                  <td className="px-4 py-3 text-slate-700">{r.title || "—"}</td>
                  <td className="px-4 py-3 text-slate-600 break-words">{r.detail || "—"}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {r.progress}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                     {auth.isAdmin && (
          <div className="flex items-center gap-2">
                      <button
  onClick={() => handleDelete(r.projectId, r.achIndex)}
  className="inline-flex items-center rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
>
  <i className="fa-solid fa-trash mr-2" /> Delete
</button>
                     <Link to={`/EnergyAchievementUpdate/${r.projectId}/${r.achIndex}`}>
  <button
    className="inline-flex items-center rounded-lg bg-[#2FA8E1] px-3 py-1.5 text-sm font-semibold text-white hover:brightness-95"
  >
    <i className="fa-solid fa-pen-to-square mr-2" /> Edit
  </button>
</Link>
                    </div>
                     )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {loading ? (
          <p className="rounded-lg border border-slate-200 bg-white p-4 text-center text-slate-500">Loading...</p>
        ) : err ? (
          <p className="rounded-lg border border-rose-200 bg-white p-4 text-center text-rose-600">{err}</p>
        ) : filteredRows.length === 0 ? (
          <p className="rounded-lg border border-slate-200 bg-white p-4 text-center text-slate-500">No achievements yet.</p>
        ) : (
          filteredRows.map((r) => (
            <div key={r.key} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{r.title || "-"}</h3>
                  <p className="mt-1 text-sm text-slate-500">{r.projectName}</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  {r.progress}%
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{r.detail || "-"}</p>
              {auth.isAdmin && (
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => handleDelete(r.projectId, r.achIndex)}
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    Delete
                  </button>
                  <Link className="flex-1" to={`/EnergyAchievementUpdate/${r.projectId}/${r.achIndex}`}>
                    <button className="w-full rounded-lg bg-[#2FA8E1] px-3 py-2 text-sm font-semibold text-white hover:brightness-95">
                      Edit
                    </button>
                  </Link>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      </div>
    </div>
  );
}

import axios from "axios";
import { useMemo, useState } from "react";
import { API_URL } from "/src/lib/apiConfig";

export default function AchievementTable({ data, fetchData, setEditItem }) {
  const [search, setSearch] = useState("");

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;
    return data.filter((item) =>
      [item.title, item.description].some((value) =>
        String(value || "").toLowerCase().includes(q)
      )
    );
  }, [data, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    await axios.delete(`${API_URL}/sumaryachievements/${id}`);
    fetchData();
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-4 sm:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold text-gray-700">
          Achievements List
        </h2>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title or description..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 sm:max-w-xs"
        />
      </div>

      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-sm">
              <th className="p-3">Title</th>
              <th className="p-3">Description</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item) => (
              <tr key={item._id} className="border-b hover:bg-gray-50">
                
                <td className="p-3 font-semibold">{item.title}</td>
                <td className="p-3 text-sm text-gray-600">
                  {item.description}
                </td>

                <td className="p-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => setEditItem(item)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>

              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td colSpan="3" className="p-6 text-center text-sm text-slate-500">
                  No achievements found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {filteredData.map((item) => (
          <div key={item._id} className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setEditItem(item)}
                className="flex-1 rounded bg-yellow-400 px-3 py-2 text-sm text-white hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="flex-1 rounded bg-red-500 px-3 py-2 text-sm text-white hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {filteredData.length === 0 && (
          <p className="rounded-lg border border-slate-200 p-4 text-center text-sm text-slate-500">
            No achievements found.
          </p>
        )}
      </div>
    </div>
  );
}

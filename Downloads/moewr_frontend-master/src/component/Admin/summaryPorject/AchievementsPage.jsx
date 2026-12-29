import { useEffect, useState } from "react";
import axios from "axios";
import AchievementForm from "./summaryprojectForm";
import AchievementTable from "./AchievementTable";
import { API_URL } from "/src/lib/apiConfig";

export default function AchievementsPage() {
  const [data, setData] = useState([]);
  const [editItem, setEditItem] = useState(null);

  const fetchData = async () => {
    const res = await axios.get(`${API_URL}/sumaryachievements`);
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-24 md:ml-64">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[380px_1fr]">
        
        <AchievementForm 
          fetchData={fetchData} 
          editItem={null}
          setEditItem={() => {}}
        />

        <AchievementTable 
          data={data} 
          fetchData={fetchData}
          setEditItem={setEditItem}
        />
        
      </div>

      {editItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Update Achievement
                </h2>
                <p className="text-sm text-slate-500">
                  Edit the summary item and save changes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto p-5">
              <AchievementForm
                fetchData={fetchData}
                editItem={editItem}
                setEditItem={setEditItem}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

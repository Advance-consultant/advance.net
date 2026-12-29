// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function AchievementForm({ fetchData, editItem, setEditItem }) {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (editItem) {
//       setTitle(editItem.title);
//       setDescription(editItem.description);
//     }
//   }, [editItem]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (editItem) {
//         await axios.put(
//           `http://localhost:5000/api/achievements/${editItem._id}`,
//           { title, description }
//         );
//       } else {
//         await axios.post(`${API_URL}/sumaryachievements`, {
//           title,
//           description,
//         });
//       }

//       setTitle("");
//       setDescription("");
//       setEditItem(null);
//       fetchData();
//     } catch (err) {
//       console.error(err);
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="bg-white shadow-xl rounded-2xl p-6 absolute left-[300px] top-[100px]">
//       <h2 className="text-xl font-bold mb-4 text-gray-700">
//         {editItem ? "Edit Achievement" : "Add Achievement"}
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
        
//         <input
//           type="text"
//           placeholder="Title (e.g 2 MW)"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//           required
//         />

//         <textarea
//           placeholder="Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//           rows="4"
//           required
//         />

//         <button
//           disabled={loading}
//           className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition"
//         >
//           {loading ? "Saving..." : editItem ? "Update" : "Save"}
//         </button>
//       </form>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "/src/lib/apiConfig";

const BASE_URL = API_URL;

export default function AchievementForm({ fetchData, editItem, setEditItem }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Load data when editing
  useEffect(() => {
    if (editItem) {
      setTitle(editItem.title || "");
      setDescription(editItem.description || "");
    }
  }, [editItem]);

  // Submit (Create + Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editItem) {
        // UPDATE
        await axios.put(
          `${BASE_URL}/sumaryachievements/${editItem._id}`,
          { title, description }
        );
      } else {
        // CREATE
        await axios.post(
          `${BASE_URL}/sumaryachievements`,
          { title, description }
        );
      }

      // Reset form
      setTitle("");
      setDescription("");

      // Clear edit mode safely
      if (setEditItem) setEditItem(null);

      // Refresh table
      if (fetchData) fetchData();

    } catch {
      alert("Failed to save achievement summary");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full">
      <h2 className="text-xl font-bold mb-4 text-gray-700">
        {editItem ? "Edit Achievement" : "Add Achievement"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* TITLE */}
        <input
          type="text"
          placeholder="Title (e.g 2 MW)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        {/* DESCRIPTION */}
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          rows="4"
          required
        />

        {/* BUTTON */}
        <button
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition"
        >
          {loading ? "Saving..." : editItem ? "Update" : "Save"}
        </button>

        {editItem && (
          <button
            type="button"
            onClick={() => setEditItem(null)}
            className="w-full rounded-lg border border-slate-200 py-3 text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
        )}

      </form>
    </div>
  );
}

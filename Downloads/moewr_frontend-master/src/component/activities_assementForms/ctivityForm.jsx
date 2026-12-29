// src/components/ActivityForm.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "/src/lib/apiConfig";

const API_BASE_URL = `${API_URL}/activities`; // change for production

export default function ActivityForm() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    activityTitle: "",
    activityDate: "",
    reportType: "", // NEW
    submittedByName: "Abdisalan Haji Aden",
    submittedByPosition: "Energy Director",
    submittedByInstitution:
      "Ministry of Energy and Water Resources – Jubaland State",
    coverPhotoUrl: "",
    coverPhotoCaption: "",
    introduction: "",
    objectives: "",
    methodology: "",
    description: "",
    achievement: "",
    challenges: "",
    recommendations: "",
    conclusion: "",
    annexes: "",
  });

  // Fetch all activities
  const fetchActivities = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_BASE_URL);
      setActivities(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load activities");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      activityTitle: "",
      activityDate: "",
      reportType: "Activity Report",
      submittedByName: "Abdisalan Haji Aden",
      submittedByPosition: "Energy Director",
      submittedByInstitution:
        "Ministry of Energy and Water Resources – Jubaland State",
      coverPhotoUrl: "",
      coverPhotoCaption: "",
      introduction: "",
      objectives: "",
      methodology: "",
      description: "",
      achievement: "",
      challenges: "",
      recommendations: "",
      conclusion: "",
      annexes: "",
    });
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        // Update
        await axios.put(`${API_BASE_URL}/${editingId}`, formData);
      } else {
        // Create
        await axios.post(API_BASE_URL, formData);
      }

      await fetchActivities();
      resetForm();
    } catch (err) {
      console.error(err);
      setError("Failed to save activity. Check required fields.");
    }
  };

  const handleEdit = (activity) => {
    setEditingId(activity._id);
    setFormData({
      activityTitle: activity.activityTitle || "",
      activityDate: activity.activityDate
        ? activity.activityDate.slice(0, 10)
        : "",
      reportType: activity.reportType || "Activity Report",
      submittedByName: activity.submittedByName || "",
      submittedByPosition: activity.submittedByPosition || "",
      submittedByInstitution: activity.submittedByInstitution || "",
      coverPhotoUrl: activity.coverPhotoUrl || "",
      coverPhotoCaption: activity.coverPhotoCaption || "",
      introduction: activity.introduction || "",
      objectives: activity.objectives || "",
      methodology: activity.methodology || "",
      description: activity.description || "",
      achievement: activity.achievement || "",
      challenges: activity.challenges || "",
      recommendations: activity.recommendations || "",
      conclusion: activity.conclusion || "",
      annexes: activity.annexes || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this activity?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      await fetchActivities();
    } catch (err) {
      console.error(err);
      setError("Failed to delete activity.");
    }
  };

  const badgeColor = (type) => {
    switch (type) {
      case "Monthly Report":
        return "#0ea5e9";
      case "Quarter Report":
        return "#22c55e";
      case "Assessment Report":
        return "#f97316";
      default:
        return "#6366f1"; // Activity Report
    }
  };

  return (
    <div
      className="absolute left-[300px] top-10"
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "2rem",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          marginBottom: "1.5rem",
          padding: "1rem 1.25rem",
          borderRadius: "16px",
          background:
            "linear-gradient(135deg, rgba(37,99,235,0.9), rgba(16,185,129,0.85))",
          color: "white",
          boxShadow: "0 10px 25px rgba(15,23,42,0.25)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "800", margin: 0 }}>
            Reporting Form – MoEWR Jubaland
          </h1>
          <p style={{ margin: 0, marginTop: "0.3rem", fontSize: "0.9rem" }}>
            Activity, Monthly, Quarterly & Assessment reports – one unified form.
          </p>
        </div>
        <div
          style={{
            textAlign: "right",
            fontSize: "0.78rem",
            opacity: 0.9,
          }}
        >
          <div>Energy & Water Reporting System</div>
          <div style={{ opacity: 0.85 }}>
            Ministry of Energy and Water Resources
          </div>
        </div>
      </div>

      {error && (
        <div
          style={{
            background: "#fee2e2",
            padding: "0.75rem 1rem",
            marginBottom: "1rem",
            borderRadius: "10px",
            color: "#b91c1c",
            fontSize: "0.9rem",
          }}
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "1fr 1fr",
          background: "#f9fafb",
          padding: "1.75rem",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
          marginBottom: "2rem",
          border: "1px solid #e5e7eb",
        }}
      >
        {/* LEFT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          {/* Report Type */}
          <div>
            <label
              style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#374151",
              }}
            >
              Report Type
            </label>
            <select
              name="reportType"
              value={formData.reportType}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                background: "white",
              }}
            >
              <option>Activity Report</option>
              <option>Monthly Report</option>
              <option>Quarter Report</option>
              <option>Assessment Report</option>
            </select>
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Activity Title
            </label>
            <input
              type="text"
              name="activityTitle"
              value={formData.activityTitle}
              onChange={handleChange}
              required
              placeholder="e.g. Solar System Installation Training in Kismayo"
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Activity Date
            </label>
            <input
              type="date"
              name="activityDate"
              value={formData.activityDate}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Submitted By – Name
            </label>
            <input
              type="text"
              name="submittedByName"
              value={formData.submittedByName}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Submitted By – Position
            </label>
            <input
              type="text"
              name="submittedByPosition"
              value={formData.submittedByPosition}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Institution
            </label>
            <input
              type="text"
              name="submittedByInstitution"
              value={formData.submittedByInstitution}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Cover Photo URL
            </label>
            <input
              type="text"
              name="coverPhotoUrl"
              value={formData.coverPhotoUrl}
              onChange={handleChange}
              placeholder="https://..."
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Cover Photo Caption
            </label>
            <input
              type="text"
              name="coverPhotoCaption"
              value={formData.coverPhotoCaption}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
              }}
            />
          </div>
        </div>

        {/* RIGHT COLUMN – LONG TEXT AREAS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Introduction
            </label>
            <textarea
              name="introduction"
              value={formData.introduction}
              onChange={handleChange}
              required
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Objectives of the Activity
            </label>
            <textarea
              name="objectives"
              value={formData.objectives}
              onChange={handleChange}
              required
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Methodology
            </label>
            <textarea
              name="methodology"
              value={formData.methodology}
              onChange={handleChange}
              required
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>
        </div>

        {/* FULL-WIDTH TEXT SECTIONS */}
        <div style={{ gridColumn: "1 / -1", display: "grid", gap: "0.85rem" }}>
          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Description of the Activity
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Achievement of the Activity
            </label>
            <textarea
              name="achievement"
              value={formData.achievement}
              onChange={handleChange}
              required
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Challenges
            </label>
            <textarea
              name="challenges"
              value={formData.challenges}
              onChange={handleChange}
              required
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Recommendations
            </label>
            <textarea
              name="recommendations"
              value={formData.recommendations}
              onChange={handleChange}
              required
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Conclusion
            </label>
            <textarea
              name="conclusion"
              value={formData.conclusion}
              onChange={handleChange}
              required
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}
            >
              Annexes
            </label>
            <textarea
              name="annexes"
              value={formData.annexes}
              onChange={handleChange}
              placeholder="List annexes: photos, attendance sheets, agenda, etc."
              rows={3}
              style={{
                width: "100%",
                padding: "0.55rem 0.6rem",
                marginTop: "0.25rem",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              marginTop: "0.5rem",
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              onClick={resetForm}
              style={{
                padding: "0.5rem 1.1rem",
                borderRadius: "999px",
                border: "1px solid #d1d5db",
                background: "white",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              Clear
            </button>
            <button
              type="submit"
              style={{
                padding: "0.5rem 1.5rem",
                borderRadius: "999px",
                border: "none",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "0.95rem",
                color: "white",
                background:
                  "linear-gradient(135deg, rgba(79,70,229,1), rgba(16,185,129,1))",
                boxShadow: "0 10px 20px rgba(79,70,229,0.35)",
              }}
            >
              {editingId ? "Update Report" : "Save Report"}
            </button>
          </div>
        </div>
      </form>

      {/* LIST OF ACTIVITIES */}
      <h2
        style={{
          fontSize: "1.25rem",
          fontWeight: "bold",
          marginBottom: "0.75rem",
        }}
      >
        Saved Activities
      </h2>

      {loading ? (
        <p>Loading...</p>
      ) : activities.length === 0 ? (
        <p>No activities yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {activities.map((act) => (
            <div
              key={act._id}
              style={{
                padding: "1rem",
                borderRadius: "10px",
                border: "1px solid #e5e7eb",
                background: "white",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.5rem",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "1rem",
                        fontWeight: 600,
                      }}
                    >
                      {act.activityTitle}
                    </h3>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        borderRadius: "999px",
                        padding: "0.12rem 0.55rem",
                        color: "white",
                        background: badgeColor(act.reportType),
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {act.reportType || "Activity Report"}
                    </span>
                  </div>
                  <small>
                    {act.activityDate
                      ? new Date(act.activityDate).toLocaleDateString()
                      : ""}
                    {" • "}
                    {act.submittedByName} – {act.submittedByPosition}
                    {" • "}
                    {act.submittedByInstitution}
                  </small>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    onClick={() => handleEdit(act)}
                    style={{
                      padding: "0.25rem 0.75rem",
                      borderRadius: "999px",
                      border: "1px solid #d1d5db",
                      background: "#f3f4f6",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(act._id)}
                    style={{
                      padding: "0.25rem 0.75rem",
                      borderRadius: "999px",
                      border: "1px solid #fecaca",
                      background: "#fee2e2",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <p style={{ marginTop: "0.25rem", fontSize: "0.9rem" }}>
                <strong>Introduction:</strong>{" "}
                {act.introduction ? act.introduction.slice(0, 180) + "…" : ""}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

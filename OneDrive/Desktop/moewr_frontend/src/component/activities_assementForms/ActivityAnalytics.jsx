// // src/components/ActivityAnalytics.jsx
// import React, { useEffect, useState, useMemo } from "react";
// import axios from "axios";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   Legend,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   ResponsiveContainer,
// } from "recharts";
// import * as XLSX from "xlsx";
// import {
//   Document,
//   Packer,
//   Paragraph,
//   HeadingLevel,
// } from "docx";
// import { saveAs } from "file-saver";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// const API_BASE_URL = `${API_URL}/activities`;
// const COLORS = ["#6366f1", "#0ea5e9", "#22c55e", "#f97316", "#ef4444", "#14b8a6"];

// export default function ActivityAnalytics() {
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [selectedType, setSelectedType] = useState("All");

//   const fetchActivities = async () => {
//     try {
//       setLoading(true);
//       setError("");
//       const res = await axios.get(API_BASE_URL);
//       setActivities(res.data || []);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load activities");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchActivities();
//   }, []);

//   // FILTERED DATA
//   const filteredActivities = useMemo(() => {
//     if (selectedType === "All") return activities;
//     return activities.filter(
//       (a) => (a.reportType || "Activity Report") === selectedType
//     );
//   }, [activities, selectedType]);

//   // ACTIVITIES BY MONTH
//   const activitiesByMonth = useMemo(() => {
//     const counts = {};
//     for (const act of filteredActivities) {
//       if (!act.activityDate) continue;
//       const d = new Date(act.activityDate);
//       if (Number.isNaN(d.getTime())) continue;
//       const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
//       counts[key] = (counts[key] || 0) + 1;
//     }
//     return Object.entries(counts)
//       .sort((a, b) => (a[0] > b[0] ? 1 : -1))
//       .map(([month, count]) => ({ month, count }));
//   }, [filteredActivities]);

//   // PIE DATA BY reportType
//   const activitiesByType = useMemo(() => {
//     const counts = {};
//     for (const act of filteredActivities) {
//       const t = act.reportType || "Activity Report";
//       counts[t] = (counts[t] || 0) + 1;
//     }
//     return Object.entries(counts).map(([name, value]) => ({ name, value }));
//   }, [filteredActivities]);

//   // ------------------ EXPORTS – FULL DATA ------------------

//   const buildCommonRow = (act) => {
//     const safeDate = (d) =>
//       d ? new Date(d).toLocaleDateString() : "";

//     return {
//       "Report Type": act.reportType || "Activity Report",
//       "Activity Title": act.activityTitle || "",
//       "Activity Date": safeDate(act.activityDate),
//       "Submitted By Name": act.submittedByName || "",
//       "Submitted By Position": act.submittedByPosition || "",
//       "Submitted By Institution": act.submittedByInstitution || "",
//       "Cover Photo URL": act.coverPhotoUrl || "",
//       "Cover Photo Caption": act.coverPhotoCaption || "",
//       Introduction: act.introduction || "",
//       Objectives: act.objectives || "",
//       Methodology: act.methodology || "",
//       Description: act.description || "",
//       Achievement: act.achievement || "",
//       Challenges: act.challenges || "",
//       Recommendations: act.recommendations || "",
//       Conclusion: act.conclusion || "",
//       Annexes: act.annexes || "",
//       "Created At": safeDate(act.createdAt),
//       "Updated At": safeDate(act.updatedAt),
//     };
//   };

//   // EXCEL – full fields
//   const handleExportExcel = () => {
//     if (!filteredActivities.length) return;

//     const rows = filteredActivities.map(buildCommonRow);
//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(
//       wb,
//       ws,
//       selectedType === "All" ? "All Reports" : selectedType
//     );
//     XLSX.writeFile(
//       wb,
//       selectedType === "All"
//         ? "activities-all-types.xlsx"
//         : `activities-${selectedType.replace(/\s+/g, "-").toLowerCase()}.xlsx`
//     );
//   };

//   // WORD – full fields (block per activity)
//   const handleExportWord = async () => {
//     if (!filteredActivities.length) return;

//     const children = [];

//     children.push(
//       new Paragraph({
//         text:
//           selectedType === "All"
//             ? "Activity Reports – Full Details (All Types)"
//             : `Activity Reports – Full Details (${selectedType})`,
//         heading: HeadingLevel.TITLE,
//       }),
//     );

//     children.push(
//       new Paragraph({
//         text: `Total reports: ${filteredActivities.length}`,
//       }),
//     );

//     children.push(new Paragraph({ text: "" }));

//     filteredActivities.forEach((act, index) => {
//       const row = buildCommonRow(act);

//       children.push(
//         new Paragraph({
//           text: `Report #${index + 1}: ${row["Activity Title"] || "Untitled"}`,
//           heading: HeadingLevel.HEADING_2,
//         }),
//       );

//       Object.entries(row).forEach(([label, value]) => {
//         children.push(
//           new Paragraph({
//             children: [
//               // bold label
//               {
//                 text: `${label}: `,
//                 bold: true,
//               },
//               {
//                 text: value || "",
//               },
//             ],
//           }),
//         );
//       });

//       // blank line between reports
//       children.push(new Paragraph({ text: "" }));
//     });

//     const doc = new Document({
//       sections: [{ children }],
//     });

//     const blob = await Packer.toBlob(doc);
//     saveAs(
//       blob,
//       selectedType === "All"
//         ? "activities-full-details-all-types.docx"
//         : `activities-full-details-${selectedType
//             .replace(/\s+/g, "-")
//             .toLowerCase()}.docx`
//     );
//   };

//   // PDF – full fields (Field / Value rows grouped per activity)
//   const handleExportPDF = () => {
//     if (!filteredActivities.length) return;

//     const doc = new jsPDF("p", "mm", "a4");
//     doc.setFontSize(14);
//     doc.text(
//       selectedType === "All"
//         ? "Activity Reports – Full Details (All Types)"
//         : `Activity Reports – Full Details (${selectedType})`,
//       14,
//       16
//     );
//     doc.setFontSize(10);
//     doc.text(`Total reports: ${filteredActivities.length}`, 14, 22);

//     const tableHead = [["Field", "Value"]];
//     const body = [];

//     filteredActivities.forEach((act, index) => {
//       const row = buildCommonRow(act);

//       // Title row
//       body.push([
//         `#${index + 1} - ${row["Activity Title"] || "Untitled"}`,
//         "",
//       ]);

//       Object.entries(row).forEach(([label, value]) => {
//         body.push([label, value || ""]);
//       });

//       // blank separator row
//       body.push(["", ""]);
//     });

//     doc.autoTable({
//       head: tableHead,
//       body,
//       startY: 28,
//       styles: { fontSize: 8, cellWidth: "wrap" },
//       headStyles: { fillColor: [99, 102, 241] },
//       columnStyles: {
//         0: { cellWidth: 40 },
//         1: { cellWidth: 140 },
//       },
//     });

//     doc.save(
//       selectedType === "All"
//         ? "activities-full-details-all-types.pdf"
//         : `activities-full-details-${selectedType
//             .replace(/\s+/g, "-")
//             .toLowerCase()}.pdf`
//     );
//   };

//   // ------------------ TABLE / CHART UI ------------------

//   const thStyle = {
//     padding: "0.5rem",
//     textAlign: "left",
//     borderBottom: "1px solid #e5e7eb",
//     fontWeight: 600,
//     fontSize: "0.75rem",
//     position: "sticky",
//     top: 0,
//     background: "#f9fafb",
//     zIndex: 1,
//   };

//   const tdStyle = {
//     padding: "0.45rem 0.5rem",
//     borderBottom: "1px solid #f3f4f6",
//     verticalAlign: "top",
//     fontSize: "0.8rem",
//   };

//   const badgeColor = (type) => {
//     switch (type) {
//       case "Monthly Report":
//         return "#0ea5e9";
//       case "Quarter Report":
//         return "#22c55e";
//       case "Assessment Report":
//         return "#f97316";
//       default:
//         return "#6366f1";
//     }
//   };

//   const CustomBarTooltip = ({ active, payload, label }) => {
//     if (!active || !payload || !payload.length) return null;
//     return (
//       <div
//         style={{
//           background: "white",
//           border: "1px solid #e5e7eb",
//           padding: "0.4rem 0.6rem",
//           borderRadius: "0.4rem",
//           fontSize: "0.75rem",
//         }}
//       >
//         <div style={{ fontWeight: 600 }}>{label}</div>
//         <div>{payload[0].value} report(s)</div>
//       </div>
//     );
//   };

//   const CustomPieTooltip = ({ active, payload }) => {
//     if (!active || !payload || !payload.length) return null;
//     const d = payload[0];
//     return (
//       <div
//         style={{
//           background: "white",
//           border: "1px solid #e5e7eb",
//           padding: "0.4rem 0.6rem",
//           borderRadius: "0.4rem",
//           fontSize: "0.75rem",
//         }}
//       >
//         <div style={{ fontWeight: 600 }}>
//           {d.name.replace(" Report", "")}
//         </div>
//         <div>{d.value} report(s)</div>
//       </div>
//     );
//   };

//   return (
//     <div
//       className="absolute left-[300px] top-[520px]"
//       style={{
//         maxWidth: "1300px",
//         margin: "0 auto",
//         padding: "1.5rem",
//         fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
//       }}
//     >
//       {/* HEADER */}
//       <header
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           gap: "1rem",
//           marginBottom: "1rem",
//           flexWrap: "wrap",
//         }}
//       >
//         <div>
//           <h1
//             style={{
//               fontSize: "1.6rem",
//               fontWeight: 700,
//               marginBottom: "0.25rem",
//               color: "#111827",
//             }}
//           >
//             Activity Analytics & Export
//           </h1>
//           <p style={{ margin: 0, fontSize: "0.9rem", color: "#6b7280" }}>
//             Filter by report type, see charts, and export full detailed reports to
//             Excel, Word, and PDF.
//           </p>
//         </div>

//         <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
//           <select
//             value={selectedType}
//             onChange={(e) => setSelectedType(e.target.value)}
//             style={{
//               padding: "0.4rem 0.9rem",
//               borderRadius: "999px",
//               border: "1px solid #d1d5db",
//               background: "white",
//               fontSize: "0.85rem",
//             }}
//           >
//             <option value="All">All Report Types</option>
//             <option value="Activity Report">Activity Report</option>
//             <option value="Monthly Report">Monthly Report</option>
//             <option value="Quarter Report">Quarter Report</option>
//             <option value="Assessment Report">Assessment Report</option>
//           </select>

//           <button
//             onClick={fetchActivities}
//             style={{
//               padding: "0.4rem 0.9rem",
//               borderRadius: "999px",
//               border: "1px solid #e5e7eb",
//               background: "white",
//               cursor: "pointer",
//               fontSize: "0.85rem",
//             }}
//           >
//             {loading ? "Refreshing..." : "Refresh"}
//           </button>
//           <button
//             onClick={handleExportExcel}
//             style={{
//               padding: "0.4rem 0.9rem",
//               borderRadius: "999px",
//               border: "none",
//               background: "#22c55e",
//               color: "white",
//               fontSize: "0.85rem",
//               cursor: "pointer",
//             }}
//           >
//             Excel (full)
//           </button>
//           <button
//             onClick={handleExportWord}
//             style={{
//               padding: "0.4rem 0.9rem",
//               borderRadius: "999px",
//               border: "none",
//               background: "#0ea5e9",
//               color: "white",
//               fontSize: "0.85rem",
//               cursor: "pointer",
//             }}
//           >
//             Word (full)
//           </button>
//           <button
//             onClick={handleExportPDF}
//             style={{
//               padding: "0.4rem 0.9rem",
//               borderRadius: "999px",
//               border: "none",
//               background: "#ef4444",
//               color: "white",
//               fontSize: "0.85rem",
//               cursor: "pointer",
//             }}
//           >
//             PDF (full)
//           </button>
//         </div>
//       </header>

//       {error && (
//         <div
//           style={{
//             background: "#fee2e2",
//             color: "#b91c1c",
//             padding: "0.75rem",
//             borderRadius: "0.75rem",
//             marginBottom: "1rem",
//             fontSize: "0.9rem",
//           }}
//         >
//           {error}
//         </div>
//       )}

//       {/* SUMMARY CARDS */}
//       <section
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
//           gap: "0.75rem",
//           marginBottom: "1rem",
//         }}
//       >
//         <div
//           style={{
//             padding: "0.9rem",
//             borderRadius: "0.9rem",
//             background:
//               "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(16,185,129,0.06))",
//             border: "1px solid #e5e7eb",
//           }}
//         >
//           <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
//             Reports (current filter)
//           </div>
//           <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>
//             {filteredActivities.length}
//           </div>
//         </div>
//         <div
//           style={{
//             padding: "0.9rem",
//             borderRadius: "0.9rem",
//             background:
//               "linear-gradient(135deg, rgba(249,115,22,0.06), rgba(129,140,248,0.05))",
//             border: "1px solid #e5e7eb",
//           }}
//         >
//           <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
//             Months (current filter)
//           </div>
//           <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>
//             {activitiesByMonth.length}
//           </div>
//         </div>
//         <div
//           style={{
//             padding: "0.9rem",
//             borderRadius: "0.9rem",
//             background:
//               "linear-gradient(135deg, rgba(52,211,153,0.06), rgba(59,130,246,0.05))",
//             border: "1px solid #e5e7eb",
//           }}
//         >
//           <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
//             Total records (all types)
//           </div>
//           <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>
//             {activities.length}
//           </div>
//         </div>
//       </section>

//       {/* TABLE + CHARTS */}
//       <section
//         style={{
//           display: "grid",
//           gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1.3fr)",
//           gap: "1rem",
//           alignItems: "flex-start",
//         }}
//       >
//         {/* TABLE */}
//         <div
//           style={{
//             background: "white",
//             borderRadius: "0.9rem",
//             border: "1px solid #e5e7eb",
//             overflow: "hidden",
//           }}
//         >
//           <div
//             style={{
//               padding: "0.7rem 0.9rem",
//               borderBottom: "1px solid #e5e7eb",
//               fontWeight: 600,
//               fontSize: "0.9rem",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//             }}
//           >
//             <span>Reports Table (summary view)</span>
//             <span
//               style={{
//                 fontSize: "0.7rem",
//                 color: "#6b7280",
//               }}
//             >
//               Filter:{" "}
//               {selectedType === "All"
//                 ? "All Types"
//                 : selectedType.replace(" Report", "")}
//             </span>
//           </div>
//           <div style={{ maxHeight: "430px", overflow: "auto" }}>
//             <table
//               style={{
//                 width: "100%",
//                 borderCollapse: "collapse",
//               }}
//             >
//               <thead style={{ background: "#f9fafb", position: "sticky", top: 0 }}>
//                 <tr>
//                   <th style={thStyle}>Type</th>
//                   <th style={thStyle}>Title</th>
//                   <th style={thStyle}>Date</th>
//                   <th style={thStyle}>Submitted By</th>
//                   <th style={thStyle}>Department</th>
//                   <th style={thStyle}>Introduction (snippet)</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredActivities.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} style={{ padding: "0.75rem", textAlign: "center" }}>
//                       {loading ? "Loading..." : "No reports found for this filter"}
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredActivities.map((act) => (
//                     <tr key={act._id}>
//                       <td style={tdStyle}>
//                         <span
//                           style={{
//                             display: "inline-block",
//                             fontSize: "0.7rem",
//                             borderRadius: "999px",
//                             padding: "0.12rem 0.5rem",
//                             color: "white",
//                             background: badgeColor(act.reportType),
//                             textTransform: "uppercase",
//                             letterSpacing: "0.04em",
//                           }}
//                         >
//                           {(act.reportType || "Activity Report").replace(" Report", "")}
//                         </span>
//                       </td>
//                       <td style={tdStyle}>{act.activityTitle}</td>
//                       <td style={tdStyle}>
//                         {act.activityDate
//                           ? new Date(act.activityDate).toLocaleDateString()
//                           : ""}
//                       </td>
//                       <td style={tdStyle}>
//                         {act.submittedByName}
//                         <br />
//                         <span style={{ color: "#6b7280" }}>
//                           {act.submittedByPosition}
//                         </span>
//                       </td>
//                       <td style={tdStyle}>{act.submittedByInstitution}</td>
//                       <td style={tdStyle}>
//                         {(act.introduction || "").length > 140
//                           ? act.introduction.slice(0, 140) + "…"
//                           : act.introduction}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* CHARTS */}
//         <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//           {/* Bar chart */}
//           <div
//             style={{
//               background: "white",
//               borderRadius: "0.9rem",
//               border: "1px solid #e5e7eb",
//               padding: "0.7rem 0.9rem",
//               height: "220px",
//             }}
//           >
//             <div
//               style={{
//                 fontWeight: 600,
//                 fontSize: "0.9rem",
//                 marginBottom: "0.25rem",
//               }}
//             >
//               Reports per Month (
//               {selectedType === "All"
//                 ? "All Types"
//                 : selectedType.replace(" Report", "")}
//               )
//             </div>
//             <div style={{ width: "100%", height: "170px" }}>
//               <ResponsiveContainer>
//                 <BarChart data={activitiesByMonth}>
//                   <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
//                   <XAxis dataKey="month" fontSize={10} />
//                   <YAxis allowDecimals={false} fontSize={10} />
//                   <Tooltip content={<CustomBarTooltip />} />
//                   <Bar
//                     dataKey="count"
//                     radius={[6, 6, 0, 0]}
//                     fill="#6366f1"
//                     barSize={26}
//                   />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Pie chart */}
//           <div
//             style={{
//               background: "white",
//               borderRadius: "0.9rem",
//               border: "1px solid #e5e7eb",
//               padding: "0.7rem 0.9rem",
//               height: "220px",
//             }}
//           >
//             <div
//               style={{
//                 fontWeight: 600,
//                 fontSize: "0.9rem",
//                 marginBottom: "0.25rem",
//               }}
//             >
//               Distribution by Report Type (current filter scope)
//             </div>
//             <div style={{ width: "100%", height: "170px" }}>
//               <ResponsiveContainer>
//                 <PieChart>
//                   <Pie
//                     data={activitiesByType}
//                     dataKey="value"
//                     nameKey="name"
//                     outerRadius={70}
//                     innerRadius={32}
//                     paddingAngle={3}
//                     label={(entry) =>
//                       `${entry.name.replace(" Report", "")} (${entry.value})`
//                     }
//                   >
//                     {activitiesByType.map((entry, index) => (
//                       <Cell
//                         key={`cell-${index}`}
//                         fill={COLORS[index % COLORS.length]}
//                         stroke="#ffffff"
//                         strokeWidth={1}
//                       />
//                     ))}
//                   </Pie>
//                   <Tooltip content={<CustomPieTooltip />} />
//                   <Legend
//                     verticalAlign="bottom"
//                     align="center"
//                     layout="horizontal"
//                     iconSize={8}
//                     wrapperStyle={{ fontSize: "0.65rem" }}
//                   />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// src/components/activities_assementForms/ActivityAnalytics.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import * as XLSX from "xlsx";
import { Document, Packer, Paragraph, HeadingLevel } from "docx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { API_URL } from "/src/lib/apiConfig";

const API_BASE_URL = `${API_URL}/activities`;
const COLORS = ["#6366f1", "#0ea5e9", "#22c55e", "#f97316", "#ef4444", "#14b8a6"];

export default function ActivityAnalytics() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API_BASE_URL);
      setActivities(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  // ------------ FILTERED DATA ------------
  const filteredActivities = useMemo(() => {
    if (selectedType === "All") return activities;
    return activities.filter(
      (a) => (a.reportType || "Activity Report") === selectedType
    );
  }, [activities, selectedType]);

  // ------------ ACTIVITIES BY MONTH ------------
  const activitiesByMonth = useMemo(() => {
    const counts = {};
    for (const act of filteredActivities) {
      if (!act.activityDate) continue;
      const d = new Date(act.activityDate);
      if (Number.isNaN(d.getTime())) continue;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      counts[key] = (counts[key] || 0) + 1;
    }
    return Object.entries(counts)
      .sort((a, b) => (a[0] > b[0] ? 1 : -1))
      .map(([month, count]) => ({ month, count }));
  }, [filteredActivities]);

  // ------------ PIE DATA BY reportType ------------
  const activitiesByType = useMemo(() => {
    const counts = {};
    for (const act of filteredActivities) {
      const t = act.reportType || "Activity Report";
      counts[t] = (counts[t] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredActivities]);

  // ------------ EXPORT HELPERS (FULL DATA) ------------

  const buildCommonRow = (act) => {
    const safeDate = (d) => (d ? new Date(d).toLocaleDateString() : "");

    return {
      "Report Type": act.reportType || "Activity Report",
      "Activity Title": act.activityTitle || "",
      "Activity Date": safeDate(act.activityDate),
      "Submitted By Name": act.submittedByName || "",
      "Submitted By Position": act.submittedByPosition || "",
      "Submitted By Institution": act.submittedByInstitution || "",
      "Cover Photo URL": act.coverPhotoUrl || "",
      "Cover Photo Caption": act.coverPhotoCaption || "",
      Introduction: act.introduction || "",
      Objectives: act.objectives || "",
      Methodology: act.methodology || "",
      Description: act.description || "",
      Achievement: act.achievement || "",
      Challenges: act.challenges || "",
      Recommendations: act.recommendations || "",
      Conclusion: act.conclusion || "",
      Annexes: act.annexes || "",
      "Created At": safeDate(act.createdAt),
      "Updated At": safeDate(act.updatedAt),
    };
  };

  const handleExportExcel = () => {
    if (!filteredActivities.length) return;
    const rows = filteredActivities.map(buildCommonRow);
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      wb,
      ws,
      selectedType === "All" ? "All Reports" : selectedType
    );
    XLSX.writeFile(
      wb,
      selectedType === "All"
        ? "activities-all-types.xlsx"
        : `activities-${selectedType.replace(/\s+/g, "-").toLowerCase()}.xlsx`
    );
  };

  const handleExportWord = async () => {
    if (!filteredActivities.length) return;

    const children = [];

    children.push(
      new Paragraph({
        text:
          selectedType === "All"
            ? "Activity Reports – Full Details (All Types)"
            : `Activity Reports – Full Details (${selectedType})`,
        heading: HeadingLevel.TITLE,
      })
    );

    children.push(
      new Paragraph({
        text: `Total reports: ${filteredActivities.length}`,
      })
    );

    children.push(new Paragraph({ text: "" }));

    filteredActivities.forEach((act, index) => {
      const row = buildCommonRow(act);

      children.push(
        new Paragraph({
          text: `Report #${index + 1}: ${row["Activity Title"] || "Untitled"}`,
          heading: HeadingLevel.HEADING_2,
        })
      );

      Object.entries(row).forEach(([label, value]) => {
        children.push(
          new Paragraph({
            children: [
              { text: `${label}: `, bold: true },
              { text: value || "" },
            ],
          })
        );
      });

      children.push(new Paragraph({ text: "" }));
    });

    const doc = new Document({
      sections: [{ children }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(
      blob,
      selectedType === "All"
        ? "activities-full-details-all-types.docx"
        : `activities-full-details-${selectedType
            .replace(/\s+/g, "-")
            .toLowerCase()}.docx`
    );
  };

  const handleExportPDF = () => {
    if (!filteredActivities.length) return;

    const doc = new jsPDF("p", "mm", "a4");
    doc.setFontSize(14);
    doc.text(
      selectedType === "All"
        ? "Activity Reports – Full Details (All Types)"
        : `Activity Reports – Full Details (${selectedType})`,
      14,
      16
    );
    doc.setFontSize(10);
    doc.text(`Total reports: ${filteredActivities.length}`, 14, 22);

    const tableHead = [["Field", "Value"]];
    const body = [];

    filteredActivities.forEach((act, index) => {
      const row = buildCommonRow(act);

      body.push([`#${index + 1} - ${row["Activity Title"] || "Untitled"}`, ""]);

      Object.entries(row).forEach(([label, value]) => {
        body.push([label, value || ""]);
      });

      body.push(["", ""]);
    });

    autoTable(doc, {
      head: tableHead,
      body,
      startY: 28,
      styles: { fontSize: 8, cellWidth: "wrap" },
      headStyles: { fillColor: [99, 102, 241] },
      columnStyles: {
        0: { cellWidth: 40 },
        1: { cellWidth: 140 },
      },
    });

    doc.save(
      selectedType === "All"
        ? "activities-full-details-all-types.pdf"
        : `activities-full-details-${selectedType
            .replace(/\s+/g, "-")
            .toLowerCase()}.pdf`
    );
  };

  // ------------ Tailwind helpers for table ------------

  const thClass =
    "px-2 py-2 text-left text-black border border-gray-300 text-[11px] font-bold bg-gray-50 sticky top-0 z-10";
  const tdClass =
    "px-2 py-1 border border-gray-300 align-top text-xs text-gray-800 whitespace-pre-line";

  const badgeClass = (type) => {
    switch (type) {
      case "Monthly Report":
        return "bg-sky-500";
      case "Quarter Report":
        return "bg-emerald-500";
      case "Assessment Report":
        return "bg-orange-500";
      default:
        return "bg-indigo-500";
    }
  };

  const CustomBarTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;
    return (
      <div className="rounded-md border border-gray-200 bg-white px-2 py-1 text-[11px] shadow-sm">
        <div className="font-semibold text-gray-800">{label}</div>
        <div className="text-gray-600">{payload[0].value} report(s)</div>
      </div>
    );
  };

  const CustomPieTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
    const d = payload[0];
    return (
      <div className="rounded-md border border-gray-200 bg-white px-2 py-1 text-[11px] shadow-sm">
        <div className="font-semibold text-gray-800">
          {d.name.replace(" Report", "")}
        </div>
        <div className="text-gray-600">{d.value} report(s)</div>
      </div>
    );
  };

  // ------------ JSX RETURN ------------

  return (
    <div className="absolute left-[300px] top-[520px] max-w-[1300px] mx-auto p-6 font-sans bg-slate-50">
      {/* HEADER */}
      <header className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="mb-1 text-2xl font-bold text-gray-900">
            Activity Analytics &amp; Export
          </h1>
          <p className="text-sm text-gray-500">
            Filter by report type, analyse trends, and export full reports to Excel, Word, or PDF.
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Note: Files download through the browser. Choose any folder (e.g. <span className="font-mono">D:\Reports</span>) when saving.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Report Types</option>
            <option value="Activity Report">Activity Report</option>
            <option value="Monthly Report">Monthly Report</option>
            <option value="Quarter Report">Quarter Report</option>
            <option value="Assessment Report">Assessment Report</option>
          </select>

          <button
            onClick={fetchActivities}
            className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs text-gray-700 shadow-sm hover:bg-gray-50"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
          <button
            onClick={handleExportExcel}
            className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow hover:bg-emerald-600"
          >
            Download Excel
          </button>
          <button
            onClick={handleExportWord}
            className="rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-white shadow hover:bg-sky-600"
          >
            Download Word
          </button>
          <button
            onClick={handleExportPDF}
            className="rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow hover:bg-rose-600"
          >
            Download PDF
          </button>
        </div>
      </header>

      {error && (
        <div className="mb-4 rounded-lg bg-red-100 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* SUMMARY CARDS */}
      <section className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 px-4 py-3">
          <div className="text-xs text-gray-500">Reports (current filter)</div>
          <div className="text-2xl font-bold text-gray-900">
            {filteredActivities.length}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gradient-to-r from-orange-500/10 to-indigo-500/10 px-4 py-3">
          <div className="text-xs text-gray-500">Months (current filter)</div>
          <div className="text-2xl font-bold text-gray-900">
            {activitiesByMonth.length}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 px-4 py-3">
          <div className="text-xs text-gray-500">Total records (all types)</div>
          <div className="text-2xl font-bold text-gray-900">
            {activities.length}
          </div>
        </div>
      </section>

      {/* SUMMARY TABLE + CHARTS */}
      <section className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)] items-start">
        {/* SUMMARY TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2 text-sm font-semibold text-gray-800">
            <span>Reports Table (summary view)</span>
            <span className="text-[11px] font-normal text-gray-500">
              Filter:{" "}
              {selectedType === "All"
                ? "All Types"
                : selectedType.replace(" Report", "")}
            </span>
          </div>
          <div className="max-h-[430px] overflow-auto text-xs">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="text-[11px] text-gray-600">
                  <th className={thClass}>Type</th>
                  <th className={thClass}>Title</th>
                  <th className={thClass}>Date</th>
                  <th className={thClass}>Submitted By</th>
                  <th className={thClass}>Department</th>
                  <th className={thClass}>Introduction (snippet)</th>
                </tr>
              </thead>
              <tbody>
                {filteredActivities.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-3 py-3 text-center text-xs text-gray-500"
                    >
                      {loading ? "Loading..." : "No reports found for this filter"}
                    </td>
                  </tr>
                ) : (
                  filteredActivities.map((act) => (
                    <tr key={act._id} className="hover:bg-gray-50/70">
                      <td className={tdClass}>
                        <span
                          className={`inline-flex rounded-full px-2 py-[2px] text-[10px] font-semibold uppercase tracking-wide text-white ${badgeClass(
                            act.reportType
                          )}`}
                        >
                          {(act.reportType || "Activity Report").replace(
                            " Report",
                            ""
                          )}
                        </span>
                      </td>
                      <td className={tdClass}>{act.activityTitle}</td>
                      <td className={tdClass}>
                        {act.activityDate
                          ? new Date(act.activityDate).toLocaleDateString()
                          : ""}
                      </td>
                      <td className={tdClass}>
                        <div>{act.submittedByName}</div>
                        <div className="text-[10px] text-gray-500">
                          {act.submittedByPosition}
                        </div>
                      </td>
                      <td className={tdClass}>{act.submittedByInstitution}</td>
                      <td className={tdClass}>
                        {(act.introduction || "").length > 140
                          ? act.introduction.slice(0, 140) + "…"
                          : act.introduction}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* CHARTS */}
        <div className="flex flex-col gap-4">
          {/* Bar chart */}
          <div className="h-[220px] rounded-xl border border-gray-200 bg-white px-4 py-2">
            <div className="mb-1 text-sm font-semibold text-gray-800">
              Reports per Month (
              {selectedType === "All"
                ? "All Types"
                : selectedType.replace(" Report", "")}
              )
            </div>
            <div className="h-[170px] w-full">
              <ResponsiveContainer>
                <BarChart data={activitiesByMonth}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
                  <XAxis dataKey="month" fontSize={10} />
                  <YAxis allowDecimals={false} fontSize={10} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Bar
                    dataKey="count"
                    radius={[6, 6, 0, 0]}
                    fill="#6366f1"
                    barSize={26}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie chart */}
          <div className="h-[220px] rounded-xl border border-gray-200 bg-white px-4 py-2">
            <div className="mb-1 text-sm font-semibold text-gray-800">
              Distribution by Report Type (current filter scope)
            </div>
            <div className="h-[170px] w-full">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={activitiesByType}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={70}
                    innerRadius={32}
                    paddingAngle={3}
                    label={(entry) =>
                      `${entry.name.replace(" Report", "")} (${entry.value})`
                    }
                  >
                    {activitiesByType.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke="#ffffff"
                        strokeWidth={1}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                  <Legend
                    verticalAlign="bottom"
                    align="center"
                    layout="horizontal"
                    iconSize={8}
                    wrapperStyle={{ fontSize: "10px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* FULL DETAILS TABLE */}
      <section className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2 text-sm font-semibold text-gray-800">
          <span>Full Details Table (all fields)</span>
          <span className="text-[11px] font-normal text-gray-500">
            Current filter:{" "}
            {selectedType === "All"
              ? "All Types"
              : selectedType.replace(" Report", "")}
          </span>
        </div>

        <div className="max-h-[500px] overflow-auto text-xs">
          <table className="min-w-[1200px] border-collapse border border-gray-300">
            <thead>
              <tr className="text-[11px] text-gray-600">
                <th className={thClass}>Type</th>
                <th className={thClass}>Title</th>
                <th className={thClass}>Date</th>
                <th className={thClass}>Submitted By Name</th>
                <th className={thClass}>Position</th>
                <th className={thClass}>Institution</th>
                <th className={thClass}>Cover Photo URL</th>
                <th className={thClass}>Caption</th>
                <th className={thClass}>Introduction</th>
                <th className={thClass}>Objectives</th>
                <th className={thClass}>Methodology</th>
                <th className={thClass}>Description</th>
                <th className={thClass}>Achievement</th>
                <th className={thClass}>Challenges</th>
                <th className={thClass}>Recommendations</th>
                <th className={thClass}>Conclusion</th>
                <th className={thClass}>Annexes</th>
                <th className={thClass}>Created At</th>
                <th className={thClass}>Updated At</th>
              </tr>
            </thead>
            <tbody>
              {filteredActivities.length === 0 ? (
                <tr>
                  <td
                    colSpan={19}
                    className="px-3 py-3 text-center text-xs text-gray-500"
                  >
                    {loading ? "Loading..." : "No reports found for this filter"}
                  </td>
                </tr>
              ) : (
                filteredActivities.map((act) => (
                  <tr key={act._id} className="hover:bg-gray-50/70">
                    <td className={tdClass}>
                      {(act.reportType || "Activity Report").replace(" Report", "")}
                    </td>
                    <td className={tdClass}>{act.activityTitle}</td>
                    <td className={tdClass}>
                      {act.activityDate
                        ? new Date(act.activityDate).toLocaleDateString()
                        : ""}
                    </td>
                    <td className={tdClass}>{act.submittedByName}</td>
                    <td className={tdClass}>{act.submittedByPosition}</td>
                    <td className={tdClass}>{act.submittedByInstitution}</td>
                    <td className={tdClass}>{act.coverPhotoUrl}</td>
                    <td className={tdClass}>{act.coverPhotoCaption}</td>
                    <td className={tdClass}>{act.introduction}</td>
                    <td className={tdClass}>{act.objectives}</td>
                    <td className={tdClass}>{act.methodology}</td>
                    <td className={tdClass}>{act.description}</td>
                    <td className={tdClass}>{act.achievement}</td>
                    <td className={tdClass}>{act.challenges}</td>
                    <td className={tdClass}>{act.recommendations}</td>
                    <td className={tdClass}>{act.conclusion}</td>
                    <td className={tdClass}>{act.annexes}</td>
                    <td className={tdClass}>
                      {act.createdAt
                        ? new Date(act.createdAt).toLocaleDateString()
                        : ""}
                    </td>
                    <td className={tdClass}>
                      {act.updatedAt
                        ? new Date(act.updatedAt).toLocaleDateString()
                        : ""}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}




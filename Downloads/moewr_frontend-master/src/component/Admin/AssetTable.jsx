import { getAccessToken } from '../../lib/auth';


// import React, { useEffect, useMemo, useState } from "react";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun } from "docx";
// import { saveAs } from "file-saver";

// const API_BASE = API_BASE_URL;

// async function safeJson(res) {
//   const contentType = res.headers.get("content-type") || "";
//   if (contentType.includes("application/json")) return res.json();
//   const text = await res.text();
//   throw new Error(
//     `Backend did not return JSON (status ${res.status}). First 120 chars:\n${text.slice(0, 120)}`
//   );
// }

// function fmtDate(d) {
//   if (!d) return "-";
//   try {
//     return new Date(d).toLocaleDateString();
//   } catch {
//     return "-";
//   }
// }

// export default function AssetTable({ onEdit }) {
//   const [assets, setAssets] = useState([]);
//   const [q, setQ] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const filtered = useMemo(() => {
//     const s = q.trim().toLowerCase();
//     if (!s) return assets;
//     return assets.filter((a) =>
//       [
//         a.assetNo,
//         a.description,
//         a.tagNumber,
//         a.donor,
//         a.location,
//         a.department,
//         a.responsiblePerson,
//         a.remarks,
//       ]
//         .join(" ")
//         .toLowerCase()
//         .includes(s)
//     );
//   }, [assets, q]);

//   const fetchAssets = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await fetch(`${API_BASE}/api/assets`, { headers: { Authorization: `Bearer ${getAccessToken()}` } });
//       const data = await safeJson(res);
//       if (!res.ok) throw new Error(data?.message || "Failed to fetch assets");
//       setAssets(Array.isArray(data) ? data : data.assets || []);
//     } catch (e) {
//       setError(e.message || "Failed to fetch");
//       setAssets([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteAsset = async (id) => {
//     if (!window.confirm("Delete this asset?")) return;
//     setError("");
//     try {
//       const res = await fetch(`${API_BASE}/api/assets/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${getAccessToken()}` } });
//       const data = await safeJson(res);
//       if (!res.ok) throw new Error(data?.message || "Delete failed");
//       setAssets((prev) => prev.filter((x) => x._id !== id));
//     } catch (e) {
//       setError(e.message || "Delete failed");
//     }
//   };

//   // ---------- Export helpers ----------
//   const exportRows = useMemo(() => {
//     // export only what you show (filtered)
//     return filtered.map((a) => ({
//       assetNo: a.assetNo ?? "",
//       tagNumber: a.tagNumber ?? "",
//       description: a.description ?? "",
//       department: a.department ?? "",
//       location: a.location ?? "",
//       responsiblePerson: a.responsiblePerson ?? "",
//       deliveryDate: fmtDate(a.deliveryDate),
//     }));
//   }, [filtered]);

//   const downloadPDF = () => {
//     const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });

//     doc.setFontSize(14);
//     doc.text("Assets Table", 40, 40);

//     doc.setFontSize(10);
//     doc.text(`Generated: ${new Date().toLocaleString()}`, 40, 58);
//     doc.text(`Total rows: ${exportRows.length}`, 40, 74);

//     autoTable(doc, {
//       startY: 90,
//       head: [[
//         "Asset No",
//         "Tag",
//         "Description",
//         "Department",
//         "Location",
//         "Responsible",
//         "Delivery",
//       ]],
//       body: exportRows.map((r) => [
//         r.assetNo,
//         r.tagNumber,
//         r.description,
//         r.department,
//         r.location,
//         r.responsiblePerson,
//         r.deliveryDate,
//       ]),
//       styles: { fontSize: 9, cellPadding: 4 },
//       headStyles: { fillColor: [30, 41, 59] }, // slate-ish
//       didDrawPage: (data) => {
//         const pageCount = doc.getNumberOfPages();
//         doc.setFontSize(9);
//         doc.text(
//           `Page ${doc.getCurrentPageInfo().pageNumber} of ${pageCount}`,
//           doc.internal.pageSize.getWidth() - 120,
//           doc.internal.pageSize.getHeight() - 20
//         );
//       },
//     });

//     doc.save(`assets_${new Date().toISOString().slice(0, 10)}.pdf`);
//   };

//   const downloadWord = async () => {
//     const headerRow = new TableRow({
//       children: [
//         "Asset No",
//         "Tag",
//         "Description",
//         "Department",
//         "Location",
//         "Responsible",
//         "Delivery",
//       ].map(
//         (h) =>
//           new TableCell({
//             children: [new Paragraph({ children: [new TextRun({ text: h, bold: true })] })],
//           })
//       ),
//     });

//     const bodyRows = exportRows.map(
//       (r) =>
//         new TableRow({
//           children: [
//             r.assetNo,
//             r.tagNumber,
//             r.description,
//             r.department,
//             r.location,
//             r.responsiblePerson,
//             r.deliveryDate,
//           ].map(
//             (v) =>
//               new TableCell({
//                 children: [new Paragraph(String(v ?? ""))],
//               })
//           ),
//         })
//     );

//     const doc = new Document({
//       sections: [
//         {
//           children: [
//             new Paragraph({
//               children: [
//                 new TextRun({ text: "Assets Table", bold: true, size: 32 }),
//               ],
//             }),
//             new Paragraph({
//               children: [
//                 new TextRun({ text: `Generated: ${new Date().toLocaleString()}` }),
//               ],
//             }),
//             new Paragraph({ text: `Total rows: ${exportRows.length}` }),
//             new Paragraph({ text: "" }),
//             new Table({
//               rows: [headerRow, ...bodyRows],
//             }),
//           ],
//         },
//       ],
//     });

//     const blob = await Packer.toBlob(doc);
//     saveAs(blob, `assets_${new Date().toISOString().slice(0, 10)}.docx`);
//   };

//   useEffect(() => {
//     fetchAssets();
//   }, []);

//   return (
//     <div className="w-[70%] max-w-6xl absolute left-[300px] top-[100px] mx-auto rounded-2xl shadow-lg overflow-hidden bg-white">
//       <div className="bg-gradient-to-r from-blue-900 via-teal-700 to-green-700 px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
//         <div>
//           <h2 className="text-white text-xl font-bold">Assets Table</h2>
//           <p className="text-white/80 text-sm">View • Search • Edit • Delete • Download</p>
//         </div>

//         <div className="flex flex-wrap gap-3 items-center">
//           <input
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             placeholder="Search assets..."
//             className="w-72 max-w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-300"
//           />

//           {/* Update / Refresh */}
//           <button
//             onClick={fetchAssets}
//             className="rounded-xl bg-amber-50 px-5 py-2 font-semibold text-amber-700 hover:bg-amber-100"
//           >
//             {loading ? "Loading..." : "Let’s work (Update)"}
//           </button>

//           {/* Download PDF */}
//           <button
//             onClick={downloadPDF}
//             disabled={exportRows.length === 0}
//             className="rounded-xl bg-white/90 px-5 py-2 font-semibold text-slate-800 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
//             title={exportRows.length === 0 ? "No rows to export" : "Download PDF"}
//           >
//             Download PDF
//           </button>

//           {/* Download Word */}
//           <button
//             onClick={downloadWord}
//             disabled={exportRows.length === 0}
//             className="rounded-xl bg-white/90 px-5 py-2 font-semibold text-slate-800 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
//             title={exportRows.length === 0 ? "No rows to export" : "Download Word"}
//           >
//             Download Word
//           </button>
//         </div>
//       </div>

//       <div className="p-6">
//         {error && (
//           <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 whitespace-pre-wrap">
//             {error}
//           </div>
//         )}

//         <div className="overflow-x-auto rounded-xl border border-slate-200">
//           <table className="min-w-full text-sm">
//             <thead className="bg-slate-50 text-slate-700">
//               <tr>
//                 <th className="text-left p-3">Asset No</th>
//                 <th className="text-left p-3">Tag</th>
//                 <th className="text-left p-3">Description</th>
//                 <th className="text-left p-3">Department</th>
//                 <th className="text-left p-3">Location</th>
//                 <th className="text-left p-3">Responsible</th>
//                 <th className="text-left p-3">Delivery</th>
//                 <th className="text-left p-3">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filtered.length === 0 ? (
//                 <tr>
//                   <td className="p-4 text-slate-500" colSpan={8}>
//                     {loading ? "Loading..." : "No assets found."}
//                   </td>
//                 </tr>
//               ) : (
//                 filtered.map((a) => (
//                   <tr key={a._id} className="border-t">
//                     <td className="p-3">{a.assetNo}</td>
//                     <td className="p-3">{a.tagNumber}</td>
//                     <td className="p-3">{a.description}</td>
//                     <td className="p-3">{a.department}</td>
//                     <td className="p-3">{a.location}</td>
//                     <td className="p-3">{a.responsiblePerson}</td>
//                     <td className="p-3">{a.deliveryDate ? fmtDate(a.deliveryDate) : "-"}</td>
//                     <td className="p-3">
//                       <div className="flex gap-2">
//                         <button
//                           onClick={() => onEdit?.(a)}
//                           className="rounded-lg border border-slate-200 px-3 py-1 font-semibold text-slate-700 hover:bg-slate-50"
//                         >
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => deleteAsset(a._id)}
//                           className="rounded-lg bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         <div className="flex justify-between text-xs text-slate-500 pt-3">
//           <span>Total: {assets.length}</span>
//           <span>Showing: {filtered.length}</span>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun } from "docx";
import { saveAs } from "file-saver";
import { API_BASE_URL } from "/src/lib/apiConfig";

const API_BASE = API_BASE_URL;

async function safeJson(res) {
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) return res.json();
  const text = await res.text();
  throw new Error(
    `Backend did not return JSON (status ${res.status}). First 120 chars:\n${text.slice(0, 120)}`
  );
}

function fmtDate(d) {
  if (!d) return "-";
  try {
    return new Date(d).toLocaleDateString();
  } catch {
    return "-";
  }
}

export default function AssetTable() {
  const [assets, setAssets] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Inline edit state
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({});

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return assets;
    return assets.filter((a) =>
      [
        a.assetNo,
        a.description,
        a.tagNumber,
        a.donor,
        a.location,
        a.department,
        a.responsiblePerson,
        a.remarks,
      ]
        .join(" ")
        .toLowerCase()
        .includes(s)
    );
  }, [assets, q]);

  const fetchAssets = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/assets`, { headers: { Authorization: `Bearer ${getAccessToken()}` } });
      const data = await safeJson(res);
      if (!res.ok) throw new Error(data?.message || "Failed to fetch assets");
      setAssets(Array.isArray(data) ? data : data.assets || []);
    } catch (e) {
      setError(e.message || "Failed to fetch");
      setAssets([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteAsset = async (id) => {
    if (!window.confirm("Delete this asset?")) return;
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/assets/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${getAccessToken()}` } });
      const data = await safeJson(res);
      if (!res.ok) throw new Error(data?.message || "Delete failed");
      setAssets((prev) => prev.filter((x) => x._id !== id));
    } catch (e) {
      setError(e.message || "Delete failed");
    }
  };

  // ✅ REAL UPDATE
  const updateAsset = async (id, payload) => {
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/assets/${id}`, {
        method: "PUT", // change to PATCH if your backend uses PATCH
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getAccessToken()}` },
        body: JSON.stringify(payload),
      });
      const data = await safeJson(res);
      if (!res.ok) throw new Error(data?.message || "Update failed");

      // Some APIs return updated asset, others return {asset: ...}
      const updated = data?.asset || data;

      setAssets((prev) => prev.map((x) => (x._id === id ? { ...x, ...updated } : x)));
      setEditingId(null);
      setDraft({});
    } catch (e) {
      setError(e.message || "Update failed");
    }
  };

  const startEdit = (a) => {
    setEditingId(a._id);
    setDraft({
      assetNo: a.assetNo ?? "",
      tagNumber: a.tagNumber ?? "",
      description: a.description ?? "",
      department: a.department ?? "",
      location: a.location ?? "",
      responsiblePerson: a.responsiblePerson ?? "",
      deliveryDate: a.deliveryDate ? String(a.deliveryDate).slice(0, 10) : "", // yyyy-mm-dd
      remarks: a.remarks ?? "",
      donor: a.donor ?? "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft({});
  };

  // ---------- Export helpers ----------
  const exportRows = useMemo(() => {
    return filtered.map((a) => ({
      assetNo: a.assetNo ?? "",
      tagNumber: a.tagNumber ?? "",
      description: a.description ?? "",
      department: a.department ?? "",
      location: a.location ?? "",
      responsiblePerson: a.responsiblePerson ?? "",
      deliveryDate: fmtDate(a.deliveryDate),
    }));
  }, [filtered]);

  const downloadPDF = () => {
    const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
    doc.setFontSize(14);
    doc.text("Assets Table", 40, 40);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 40, 58);
    doc.text(`Total rows: ${exportRows.length}`, 40, 74);

    autoTable(doc, {
      startY: 90,
      head: [[ "Asset No", "Tag", "Description", "Department", "Location", "Responsible", "Delivery" ]],
      body: exportRows.map((r) => [
        r.assetNo, r.tagNumber, r.description, r.department, r.location, r.responsiblePerson, r.deliveryDate,
      ]),
      styles: { fontSize: 9, cellPadding: 4 },
    });

    doc.save(`assets_${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  const downloadWord = async () => {
    const headerRow = new TableRow({
      children: ["Asset No", "Tag", "Description", "Department", "Location", "Responsible", "Delivery"].map(
        (h) =>
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: h, bold: true })] })],
          })
      ),
    });

    const bodyRows = exportRows.map(
      (r) =>
        new TableRow({
          children: [
            r.assetNo,
            r.tagNumber,
            r.description,
            r.department,
            r.location,
            r.responsiblePerson,
            r.deliveryDate,
          ].map((v) => new TableCell({ children: [new Paragraph(String(v ?? ""))] })),
        })
    );

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({ children: [new TextRun({ text: "Assets Table", bold: true, size: 32 })] }),
            new Paragraph({ children: [new TextRun({ text: `Generated: ${new Date().toLocaleString()}` })] }),
            new Paragraph({ text: `Total rows: ${exportRows.length}` }),
            new Paragraph({ text: "" }),
            new Table({ rows: [headerRow, ...bodyRows] }),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `assets_${new Date().toISOString().slice(0, 10)}.docx`);
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-24 md:ml-64">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-white shadow-lg">
      <div className="bg-gradient-to-r from-blue-900 via-teal-700 to-green-700 px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-white text-xl font-bold">Assets Table</h2>
          
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search assets..."
            className="w-72 max-w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          />

          <button
            onClick={fetchAssets}
            className="rounded-xl bg-amber-50 px-5 py-2 font-semibold text-amber-700 hover:bg-amber-100"
          >
            {loading ? "Loading..." : "Let’s work (Update)"}
          </button>

          <button
            onClick={downloadPDF}
            disabled={exportRows.length === 0}
            className="rounded-xl bg-white/90 px-5 py-2 font-semibold text-slate-800 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Download PDF
          </button>

          <button
            onClick={downloadWord}
            disabled={exportRows.length === 0}
            className="rounded-xl bg-white/90 px-5 py-2 font-semibold text-slate-800 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Download Word
          </button>
        </div>
      </div>

      <div className="p-6">
        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 whitespace-pre-wrap">
            {error}
          </div>
        )}

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="text-left p-3">Asset No</th>
                <th className="text-left p-3">Tag</th>
                <th className="text-left p-3">Description</th>
                <th className="text-left p-3">Department</th>
                <th className="text-left p-3">Location</th>
                <th className="text-left p-3">Responsible</th>
                <th className="text-left p-3">Delivery</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td className="p-4 text-slate-500" colSpan={8}>
                    {loading ? "Loading..." : "No assets found."}
                  </td>
                </tr>
              ) : (
                filtered.map((a) => {
                  const isEditing = editingId === a._id;

                  return (
                    <tr key={a._id} className="border-t align-top">
                      <td className="p-3">
                        {isEditing ? (
                          <input
                            className="w-40 rounded-md border px-2 py-1"
                            value={draft.assetNo}
                            onChange={(e) => setDraft((d) => ({ ...d, assetNo: e.target.value }))}
                          />
                        ) : (
                          a.assetNo
                        )}
                      </td>

                      <td className="p-3">
                        {isEditing ? (
                          <input
                            className="w-36 rounded-md border px-2 py-1"
                            value={draft.tagNumber}
                            onChange={(e) => setDraft((d) => ({ ...d, tagNumber: e.target.value }))}
                          />
                        ) : (
                          a.tagNumber
                        )}
                      </td>

                      <td className="p-3">
                        {isEditing ? (
                          <input
                            className="w-72 rounded-md border px-2 py-1"
                            value={draft.description}
                            onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
                          />
                        ) : (
                          a.description
                        )}
                      </td>

                      <td className="p-3">
                        {isEditing ? (
                          <input
                            className="w-48 rounded-md border px-2 py-1"
                            value={draft.department}
                            onChange={(e) => setDraft((d) => ({ ...d, department: e.target.value }))}
                          />
                        ) : (
                          a.department
                        )}
                      </td>

                      <td className="p-3">
                        {isEditing ? (
                          <input
                            className="w-48 rounded-md border px-2 py-1"
                            value={draft.location}
                            onChange={(e) => setDraft((d) => ({ ...d, location: e.target.value }))}
                          />
                        ) : (
                          a.location
                        )}
                      </td>

                      <td className="p-3">
                        {isEditing ? (
                          <input
                            className="w-52 rounded-md border px-2 py-1"
                            value={draft.responsiblePerson}
                            onChange={(e) =>
                              setDraft((d) => ({ ...d, responsiblePerson: e.target.value }))
                            }
                          />
                        ) : (
                          a.responsiblePerson
                        )}
                      </td>

                      <td className="p-3">
                        {isEditing ? (
                          <input
                            type="date"
                            className="w-44 rounded-md border px-2 py-1"
                            value={draft.deliveryDate}
                            onChange={(e) => setDraft((d) => ({ ...d, deliveryDate: e.target.value }))}
                          />
                        ) : a.deliveryDate ? (
                          fmtDate(a.deliveryDate)
                        ) : (
                          "-"
                        )}
                      </td>

                      <td className="p-3">
                        {!isEditing ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => startEdit(a)}
                              className="rounded-lg border border-slate-200 px-3 py-1 font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteAsset(a._id)}
                              className="rounded-lg bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-700"
                            >
                              Delete
                            </button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateAsset(a._id, {
                                ...draft,
                                // convert deliveryDate back to ISO if needed
                                deliveryDate: draft.deliveryDate ? new Date(draft.deliveryDate).toISOString() : null,
                              })}
                              className="rounded-lg bg-emerald-600 px-3 py-1 font-semibold text-white hover:bg-emerald-700"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="rounded-lg border border-slate-200 px-3 py-1 font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between text-xs text-slate-500 pt-3">
          <span>Total: {assets.length}</span>
          <span>Showing: {filtered.length}</span>
        </div>
      </div>
      </div>
    </div>
  );
}

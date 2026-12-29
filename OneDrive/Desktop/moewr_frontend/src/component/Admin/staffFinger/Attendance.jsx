

// import { useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// const API = API_URL;
// const SOCKET_ENDPOINT = SOCKET_URL;

// export default function Attendance() {

//   const [attendance, setAttendance] = useState([]);
//   const [absentToday, setAbsentToday] = useState([]);
//   const [summary, setSummary] = useState([]);

//   const [search, setSearch] = useState("");
//   const [department, setDepartment] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [departments, setDepartments] = useState([]);

//   // ================= LOAD =================
//   const loadAttendance = async () => {
//     const res = await axios.get(`${API}/attendance/today`);
//     setAttendance(res.data.reverse());
//   };

//   const loadAbsent = async () => {
//     const res = await axios.get(`${API}/attendance/absent-today`);
//     setAbsentToday(res.data);
//   };

//   const loadReport = async () => {
//     const res = await axios.get(`${API}/attendance/report`, {
//       params: { startDate, endDate, name: search, department }
//     });
//     setAttendance(res.data.reverse());
//   };
//   const loadDepartments = async () => {
//   const res = await axios.get(`${API}/employees`);

//   const uniqueDepartments = [
//     ...new Set(res.data.map(e => e.department).filter(Boolean))
//   ];

//   setDepartments(uniqueDepartments);
// };

//   const loadSummary = async () => {
//     const res = await axios.get(`${API}/attendance/summary`, {
//       params: { startDate, endDate, department }
//     });
//     setSummary(res.data);
//   };

//   useEffect(() => {
//     loadAttendance();
//     loadAbsent();
//     loadDepartments(); 

//     const socket = io(SOCKET_ENDPOINT);
//     socket.on("attendance_update", () => {
//       loadAttendance();
//       loadAbsent();
//     });

//     return () => socket.disconnect();
//   }, []);

//   // ================= CALCULATIONS =================
//   const monthlyStats = useMemo(() => {
//     const map = {};

//     attendance.forEach(a => {
//       if (!a.checkOut) return;

//       const name = a.employee?.name;
//       const hours = (new Date(a.checkOut) - new Date(a.checkIn)) / 3600000;

//       if (!map[name]) {
//         map[name] = { total: 0, overtime: 0 };
//       }

//       map[name].total += hours;

//       if (hours > 8) {
//         map[name].overtime += (hours - 8);
//       }
//     });

//     return map;
//   }, [attendance]);

//   // ================= EXPORT =================
//   const exportExcel = () => {
//     const data = attendance.map(a => ({
//       Name: a.employee?.name,
//       Department: a.employee?.department,
//       Status: a.status,
//       CheckIn: new Date(a.checkIn).toLocaleString(),
//       CheckOut: a.checkOut ? new Date(a.checkOut).toLocaleString() : "-"
//     }));

//     const ws = XLSX.utils.json_to_sheet(data);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Attendance");

//     const file = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//     saveAs(new Blob([file]), "attendance.xlsx");
//   };

//   const exportPDF = async () => {
//     const input = document.getElementById("attendance-table");
//     const canvas = await html2canvas(input);
//     const img = canvas.toDataURL("image/png");

//     const pdf = new jsPDF();
//     pdf.addImage(img, "PNG", 10, 10, 190, 0);
//     pdf.save("attendance.pdf");
//   };

//   return (
//     <div className="p-6 space-y-6 bg-gray-100 min-h-screen">

//       {/* FILTER */}
    
// {/* FILTER */}
// <div className="bg-white p-4 rounded-xl shadow flex gap-3 flex-wrap items-center">

//   {/* NAME */}
//   <input
//     placeholder="Name"
//     className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
//     value={search}
//     onChange={(e)=>setSearch(e.target.value)}
//   />

//   {/* ✅ DEPARTMENT DROPDOWN */}
//   <select
//     className="border px-3 py-2 rounded-lg bg-white"
//     value={department}
//     onChange={(e)=>setDepartment(e.target.value)}
//   >
//     <option value="">All Departments</option>

//     {departments.map((dep, i) => (
//       <option key={i} value={dep}>
//         {dep}
//       </option>
//     ))}
//   </select>

//   {/* DATES */}
//   <input
//     type="date"
//     className="border px-3 py-2 rounded-lg"
//     onChange={(e)=>setStartDate(e.target.value)}
//   />

//   <input
//     type="date"
//     className="border px-3 py-2 rounded-lg"
//     onChange={(e)=>setEndDate(e.target.value)}
//   />

//   {/* BUTTONS */}
//   <button onClick={loadReport} className="bg-green-600 text-white px-4 py-2 rounded-lg">
//     Report
//   </button>

//   <button onClick={loadSummary} className="bg-purple-600 text-white px-4 py-2 rounded-lg">
//     Summary
//   </button>

//   <button onClick={exportExcel} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//     Excel
//   </button>

//   <button onClick={exportPDF} className="bg-red-600 text-white px-4 py-2 rounded-lg">
//     PDF
//   </button>

// </div>
//       {/* SUMMARY */}
//       <div className="bg-white p-4 rounded-xl shadow">
//         <h2 className="font-bold mb-2">Summary</h2>

//         <table className="w-full text-center text-sm">
//           <thead className="bg-gray-800 text-white">
//             <tr>
//               <th>Date</th>
//               <th>Present</th>
//               <th>Late</th>
//               <th>Absent</th>
//             </tr>
//           </thead>

//           <tbody>
//             {summary.map((s,i)=>(
//               <tr key={i} className="border-t">
//                 <td>{s.date}</td>
//                 <td>{s.present}</td>
//                 <td>{s.late}</td>
//                 <td>{s.absent}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* ATTENDANCE */}
//       <div id="attendance-table" className="bg-white rounded-xl shadow overflow-hidden">
//         <h2 className="p-4 font-bold">Attendance</h2>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-gray-900 text-white">
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Status</th>
//                 <th>Check In</th>
//                 <th>Check Out</th>
//                 <th>Hours</th>
//               </tr>
//             </thead>

//             <tbody>
//               {attendance.map((a,i)=>{
//                 const checkIn = new Date(a.checkIn);
//                 const checkOut = a.checkOut ? new Date(a.checkOut) : null;

//                 const hours = checkOut
//                   ? ((checkOut - checkIn)/3600000).toFixed(2)
//                   : null;

//                 return(
//                   <tr key={a._id} className={`border-t ${i%2===0?"bg-gray-50":""}`}>
//                     <td>{i+1}</td>
//                     <td>{a.employee?.name}</td>

//                     <td className={a.status==="Late"?"text-red-600":"text-green-600"}>
//                       {a.status}
//                     </td>

//                     <td>{checkIn.toLocaleTimeString()}</td>
//                     <td>{checkOut?checkOut.toLocaleTimeString():"-"}</td>
//                     <td>{hours?hours+"h":"-"}</td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MONTHLY */}
//       <div className="bg-white p-4 rounded-xl shadow">
//         <h2 className="font-bold mb-2">Monthly Hours</h2>

//         <table className="w-full text-sm text-center">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               <th>Name</th>
//               <th>Total Hours</th>
//               <th>Overtime</th>
//             </tr>
//           </thead>

//           <tbody>
//             {Object.keys(monthlyStats).map(name=>(
//               <tr key={name} className="border-t">
//                 <td>{name}</td>
//                 <td>{monthlyStats[name].total.toFixed(2)}h</td>
//                 <td className="text-red-600">
//                   {monthlyStats[name].overtime.toFixed(2)}h
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* ABSENT */}
      

//     </div>
//   );
// }

// import { useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// const API = API_URL;
// const SOCKET_ENDPOINT = SOCKET_URL;

// export default function Attendance() {

//   const [attendance, setAttendance] = useState([]);
//   const [absentToday, setAbsentToday] = useState([]);
//   const [summary, setSummary] = useState([]);

//   const [search, setSearch] = useState("");
//   const [department, setDepartment] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [departments, setDepartments] = useState([]);

//   // ================= LOAD =================
//   const loadAttendance = async () => {
//     const res = await axios.get(`${API}/attendance/today`);
//     setAttendance(res.data.reverse());
//   };

//   const loadAbsent = async () => {
//     const res = await axios.get(`${API}/attendance/absent-today`);
//     setAbsentToday(res.data);
//   };

//   const loadDepartments = async () => {
//     const res = await axios.get(`${API}/employees`);
//     const uniqueDepartments = [
//       ...new Set(res.data.map(e => e.department).filter(Boolean))
//     ];
//     setDepartments(uniqueDepartments);
//   };

//   // ✅ FIXED REPORT (SMART)
//   const loadReport = async () => {

//     // 👉 AUTO TODAY if no filters
//     if (!startDate && !endDate && !search && !department) {
//       return loadAttendance();
//     }

//     const res = await axios.get(`${API}/attendance/report`, {
//       params: {
//         ...(startDate && { startDate }),
//         ...(endDate && { endDate }),
//         ...(search && { name: search }),
//         ...(department && { department })
//       }
//     });

//     setAttendance(res.data.reverse());
//   };

//   const loadSummary = async () => {
//     const res = await axios.get(`${API}/attendance/summary`, {
//       params: {
//         ...(startDate && { startDate }),
//         ...(endDate && { endDate }),
//         ...(department && { department })
//       }
//     });
//     setSummary(res.data);
//   };

//   useEffect(() => {
//     loadAttendance();
//     loadAbsent();
//     loadDepartments();

//     const socket = io(SOCKET_ENDPOINT);
//     socket.on("attendance_update", () => {
//       loadAttendance();
//       loadAbsent();
//     });

//     return () => socket.disconnect();
//   }, []);

//   // ✅ AUTO FILTER (LIVE)
//   useEffect(() => {
//     loadReport();
//   }, [startDate, endDate, search, department]);

//   // ================= CALCULATIONS =================
//   const monthlyStats = useMemo(() => {
//     const map = {};

//     attendance.forEach(a => {
//       if (!a.checkOut) return;

//       const name = a.employee?.name;
//       const hours = (new Date(a.checkOut) - new Date(a.checkIn)) / 3600000;

//       if (!map[name]) {
//         map[name] = { total: 0, overtime: 0 };
//       }

//       map[name].total += hours;

//       if (hours > 8) {
//         map[name].overtime += (hours - 8);
//       }
//     });

//     return map;
//   }, [attendance]);

//   // ================= EXPORT =================
//   const exportExcel = () => {
//     const data = attendance.map(a => ({
//       Name: a.employee?.name,
//       Department: a.employee?.department,
//       Status: a.status,
//       CheckIn: new Date(a.checkIn).toLocaleString(),
//       CheckOut: a.checkOut ? new Date(a.checkOut).toLocaleString() : "-"
//     }));

//     const ws = XLSX.utils.json_to_sheet(data);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Attendance");

//     const file = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//     saveAs(new Blob([file]), "attendance.xlsx");
//   };

//   const exportPDF = async () => {
//     const input = document.getElementById("attendance-table");
//     const canvas = await html2canvas(input);
//     const img = canvas.toDataURL("image/png");

//     const pdf = new jsPDF();
//     pdf.addImage(img, "PNG", 10, 10, 190, 0);
//     pdf.save("attendance.pdf");
//   };

//   return (
//     <div className="p-6 space-y-6 bg-gray-100 min-h-screen">

//       {/* FILTER */}
//       <div className="bg-white p-4 rounded-xl shadow flex gap-3 flex-wrap items-center">

//         {/* NAME */}
//         <input
//           placeholder="Name"
//           className="border px-3 py-2 rounded-lg"
//           value={search}
//           onChange={(e)=>setSearch(e.target.value)}
//         />

//         {/* DEPARTMENT */}
//         <select
//           className="border px-3 py-2 rounded-lg bg-white"
//           value={department}
//           onChange={(e)=>setDepartment(e.target.value)}
//         >
//           <option value="">All Departments</option>
//           {departments.map((dep, i) => (
//             <option key={i} value={dep}>{dep}</option>
//           ))}
//         </select>

//         {/* ✅ FIXED DATES */}
//         <input
//           type="date"
//           value={startDate}
//           className="border px-3 py-2 rounded-lg"
//           onChange={(e)=>setStartDate(e.target.value)}
//         />

//         <input
//           type="date"
//           value={endDate}
//           className="border px-3 py-2 rounded-lg"
//           onChange={(e)=>setEndDate(e.target.value)}
//         />

//         {/* BUTTONS */}
//         <button onClick={loadReport} className="bg-green-600 text-white px-4 py-2 rounded-lg">
//           Report
//         </button>

//         <button onClick={loadSummary} className="bg-purple-600 text-white px-4 py-2 rounded-lg">
//           Summary
//         </button>

//         {/* ✅ RESET */}
//         <button
//           onClick={() => {
//             setSearch("");
//             setDepartment("");
//             setStartDate("");
//             setEndDate("");
//             loadAttendance();
//           }}
//           className="bg-gray-500 text-white px-4 py-2 rounded-lg"
//         >
//           Reset
//         </button>

//         <button onClick={exportExcel} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//           Excel
//         </button>

//         <button onClick={exportPDF} className="bg-red-600 text-white px-4 py-2 rounded-lg">
//           PDF
//         </button>

//       </div>

//       {/* SUMMARY */}
//       <div className="bg-white p-4 rounded-xl shadow">
//         <h2 className="font-bold mb-2">Summary</h2>

//         <table className="w-full text-center text-sm">
//           <thead className="bg-gray-800 text-white">
//             <tr>
//               <th>Date</th>
//               <th>Present</th>
//               <th>Late</th>
//               <th>Absent</th>
//             </tr>
//           </thead>

//           <tbody>
//             {summary.map((s,i)=>(
//               <tr key={i} className="border-t">
//                 <td>{s.date}</td>
//                 <td>{s.present}</td>
//                 <td>{s.late}</td>
//                 <td>{s.absent}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* ATTENDANCE */}
//       <div id="attendance-table" className="bg-white rounded-xl shadow overflow-hidden">
//         <h2 className="p-4 font-bold">Attendance</h2>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-gray-900 text-white">
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Status</th>
//                 <th>Check In</th>
//                 <th>Check Out</th>
//                 <th>Hours</th>
//               </tr>
//             </thead>

//             <tbody>
//               {attendance.map((a,i)=>{
//                 const checkIn = new Date(a.checkIn);
//                 const checkOut = a.checkOut ? new Date(a.checkOut) : null;

//                 const hours = checkOut
//                   ? ((checkOut - checkIn)/3600000).toFixed(2)
//                   : null;

//                 return(
//                   <tr key={a._id} className={`border-t ${i%2===0?"bg-gray-50":""}`}>
//                     <td>{i+1}</td>
//                     <td>{a.employee?.name}</td>

//                     <td className={a.status==="Late"?"text-red-600":"text-green-600"}>
//                       {a.status}
//                     </td>

//                     <td>{checkIn.toLocaleTimeString()}</td>
//                     <td>{checkOut?checkOut.toLocaleTimeString():"-"}</td>
//                     <td>{hours?hours+"h":"-"}</td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MONTHLY */}
//       <div className="bg-white p-4 rounded-xl shadow">
//         <h2 className="font-bold mb-2">Monthly Hours</h2>

//         <table className="w-full text-sm text-center">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               <th>Name</th>
//               <th>Total Hours</th>
//               <th>Overtime</th>
//             </tr>
//           </thead>

//           <tbody>
//             {Object.keys(monthlyStats).map(name=>(
//               <tr key={name} className="border-t">
//                 <td>{name}</td>
//                 <td>{monthlyStats[name].total.toFixed(2)}h</td>
//                 <td className="text-red-600">
//                   {monthlyStats[name].overtime.toFixed(2)}h
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// }

import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { API_URL, SOCKET_URL } from "/src/lib/apiConfig";

const API = API_URL;
const SOCKET_ENDPOINT = SOCKET_URL;

export default function Attendance() {

  const [attendance, setAttendance] = useState([]);
  const [, setAbsentToday] = useState([]);
  const [summary, setSummary] = useState([]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [departments, setDepartments] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ================= QUICK FILTERS =================
  const getDate = () => new Date().toISOString().split("T")[0];

  const setToday = () => {
    const d = getDate();
    setStartDate(d);
    setEndDate(d);
  };

  const setWeek = () => {
    const now = new Date();
    const first = new Date(now.setDate(now.getDate() - now.getDay()));
    const last = new Date(first);
    last.setDate(first.getDate() + 6);

    setStartDate(first.toISOString().split("T")[0]);
    setEndDate(last.toISOString().split("T")[0]);
  };

  const setMonth = () => {
    const now = new Date();
    const first = new Date(now.getFullYear(), now.getMonth(), 1);
    const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    setStartDate(first.toISOString().split("T")[0]);
    setEndDate(last.toISOString().split("T")[0]);
  };

  // real time
// useEffect(() => {
//   const socket = io(SOCKET_ENDPOINT, {
//     transports: ["websocket"],
//   });

//   socket.on("connect", () => {
//     console.log("✅ Socket connected");
//   });

//   socket.on("attendance_update", () => {
//     console.log("🔥 REALTIME UPDATE"); // 👈 THIS
//     loadAttendance();
//     loadAbsent();
//   });

//   return () => socket.disconnect();
// }, []);
  // ================= LOAD =================
  const loadAttendance = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/attendance/today`);
      setAttendance(res.data.reverse());
    } catch {
      setError("Failed to load attendance");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadAbsent = useCallback(async () => {
    const res = await axios.get(`${API}/attendance/absent-today`);
    setAbsentToday(res.data);
  }, []);

  const loadDepartments = useCallback(async () => {
    const res = await axios.get(`${API}/employees`);
    const unique = [...new Set(res.data.map(e => e.department).filter(Boolean))];
    setDepartments(unique);
  }, []);

  const loadReport = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!startDate && !endDate && !search && !department) {
        return loadAttendance();
      }

      const res = await axios.get(`${API}/attendance/report`, {
        params: {
          ...(startDate && { startDate }),
          ...(endDate && { endDate }),
          ...(search && { name: search }),
          ...(department && { department })
        }
      });

      setAttendance(res.data.reverse());
    } catch {
      setError("Filter failed");
    } finally {
      setLoading(false);
    }
  }, [department, endDate, loadAttendance, search, startDate]);

  const loadSummary = async () => {
    const res = await axios.get(`${API}/attendance/summary`, {
      params: {
        ...(startDate && { startDate }),
        ...(endDate && { endDate }),
        ...(department && { department })
      }
    });
    setSummary(res.data);
  };

useEffect(() => {
  const socket = io(SOCKET_ENDPOINT, {
    transports: ["polling", "websocket"], // fallback fix
  });

  socket.on("connect", () => {});

  socket.on("attendance_update", () => {
    loadAttendance();
    loadAbsent();
  });

  socket.on("disconnect", () => {});

  return () => socket.disconnect();
}, [loadAbsent, loadAttendance]);

  // useEffect(() => {
  //   loadAttendance();
  //   loadAbsent();
  //   loadDepartments();

  //   const socket = io(SOCKET_ENDPOINT);
  //   socket.on("attendance_update", () => {
  //     loadAttendance();
  //     loadAbsent();
  //   });

  //   return () => socket.disconnect();
  // }, []);

  useEffect(() => {
  loadAttendance();
  loadAbsent();
  loadDepartments();
}, [loadAbsent, loadAttendance, loadDepartments]);
  useEffect(() => {
    const t = setTimeout(loadReport, 300);
    return () => clearTimeout(t);
  }, [loadReport]);

  // ================= CALCULATIONS =================
  const monthlyStats = useMemo(() => {
    const map = {};
    attendance.forEach(a => {
      if (!a.checkOut) return;

      const name = a.employee?.name;
      const hrs = (new Date(a.checkOut) - new Date(a.checkIn)) / 3600000;

      if (!map[name]) map[name] = { total: 0, overtime: 0 };

      map[name].total += hrs;
      if (hrs > 8) map[name].overtime += (hrs - 8);
    });
    return map;
  }, [attendance]);

  // ================= EXPORT =================
  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(attendance);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance");
    const file = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([file]), "attendance.xlsx");
  };

  const exportPDF = async () => {
    const el = document.getElementById("attendance-table");
    const canvas = await html2canvas(el);
    const img = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    pdf.addImage(img, "PNG", 10, 10, 190, 0);
    pdf.save("attendance.pdf");
  };

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">

      {/* FILTER */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-3 items-center">

        <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Name" className="border px-3 py-2 rounded-lg"/>

        <select value={department} onChange={(e)=>setDepartment(e.target.value)} className="border px-3 py-2 rounded-lg">
          <option value="">All Departments</option>
          {departments.map((d,i)=><option key={i}>{d}</option>)}
        </select>

        <input type="date" value={startDate} onChange={(e)=>setStartDate(e.target.value)}/>
        <input type="date" value={endDate} onChange={(e)=>setEndDate(e.target.value)}/>

        {/* 🔵 QUICK FILTERS */}
        <button onClick={setToday} className="bg-indigo-600 text-white px-3 py-2 rounded">Today</button>
        <button onClick={setWeek} className="bg-indigo-500 text-white px-3 py-2 rounded">Week</button>
        <button onClick={setMonth} className="bg-indigo-400 text-white px-3 py-2 rounded">Month</button>

        {/* 🟢 ACTIONS */}
        <button onClick={loadReport} className="bg-green-600 text-white px-4 py-2 rounded">Report</button>
        <button onClick={loadSummary} className="bg-purple-600 text-white px-4 py-2 rounded">Summary</button>

        <button onClick={()=>{
          setSearch(""); setDepartment(""); setStartDate(""); setEndDate("");
          loadAttendance();
        }} className="bg-gray-500 text-white px-4 py-2 rounded">Reset</button>

        {/* 📦 EXPORT */}
        <button onClick={exportExcel} className="bg-blue-600 text-white px-4 py-2 rounded">Excel</button>
        <button onClick={exportPDF} className="bg-red-600 text-white px-4 py-2 rounded">PDF</button>

      </div>

      {/* STATUS */}
      {loading && <p className="text-blue-600">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* SUMMARY */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-bold mb-2">Summary</h2>
        <table className="w-full text-center text-sm">
          <thead className="bg-gray-800 text-white">
            <tr><th>Date</th><th>Present</th><th>Late</th><th>Absent</th></tr>
          </thead>
          <tbody>
            {summary.map((s,i)=>(
              <tr key={i}><td>{s.date}</td><td>{s.present}</td><td>{s.late}</td><td>{s.absent}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ATTENDANCE */}
      <div id="attendance-table" className="bg-white rounded-xl shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-900 text-white">
            <tr><th>#</th><th>Name</th><th>Status</th><th>Check In</th><th>Check Out</th><th>Hours</th></tr>
          </thead>
          <tbody>
            {attendance.map((a,i)=>{
              const ci=new Date(a.checkIn);
              const co=a.checkOut?new Date(a.checkOut):null;
              return(
                <tr key={a._id}>
                  <td>{i+1}</td>
                  <td>{a.employee?.name}</td>
                  <td>{a.status}</td>
                  <td>{ci.toLocaleTimeString()}</td>
                  <td>{co?.toLocaleTimeString()||"-"}</td>
                  <td>{co?((co-ci)/3600000).toFixed(2)+"h":"-"}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* MONTHLY */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-bold mb-2">Monthly Hours</h2>
        <table className="w-full text-sm text-center">
          <thead className="bg-blue-600 text-white">
            <tr><th>Name</th><th>Total</th><th>Overtime</th></tr>
          </thead>
          <tbody>
            {Object.keys(monthlyStats).map(n=>(
              <tr key={n}><td>{n}</td><td>{monthlyStats[n].total.toFixed(2)}h</td><td>{monthlyStats[n].overtime.toFixed(2)}h</td></tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";

// const API = API_URL;
// const SOCKET_ENDPOINT = SOCKET_URL;

// export default function Absent() {
//   const [absentToday, setAbsentToday] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ================= LOAD =================
//   const loadAbsent = async () => {
//     try {
//       const res = await axios.get(`${API}/attendance/absent-today`);
//       setAbsentToday(res.data);
//     } catch (err) {
//       console.log(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= SOCKET =================
//   useEffect(() => {
//     loadAbsent();

//     const socket = io(SOCKET_ENDPOINT);

//     socket.on("attendance_update", () => {
//       loadAbsent();
//     });

//     return () => socket.disconnect();
//   }, []);

//   return (
//     <div className="bg-white p-5 rounded-2xl shadow-lg">

//       <h2 className="font-bold text-lg mb-4 text-red-600">
//         🚫 Absent Today
//       </h2>

//       <div className="overflow-x-auto">
//         <table className="w-full text-sm">

//           {/* HEADER */}
//           <thead className="bg-gray-800 text-white">
//             <tr>
//               <th className="px-4 py-3 text-left">#</th>
//               <th className="px-4 py-3 text-left">Name</th>
//               <th className="px-4 py-3 text-left">Department</th>
//             </tr>
//           </thead>

//           {/* BODY */}
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan="3" className="py-6 text-center">
//                   ⏳ Loading...
//                 </td>
//               </tr>
//             ) : absentToday.length === 0 ? (
//               <tr>
//                 <td colSpan="3" className="py-6 text-center text-gray-500">
//                   ✅ All employees are present today
//                 </td>
//               </tr>
//             ) : (
//               absentToday.map((e, i) => (
//                 <tr
//                   key={e._id}
//                   className={`
//                     border-b hover:bg-red-50 transition
//                     ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}
//                   `}
//                 >
//                   {/* NUMBER */}
//                   <td className="px-4 py-3 font-medium text-gray-500">
//                     {i + 1}
//                   </td>

//                   {/* NAME */}
//                   <td className="px-4 py-3 font-semibold">
//                     {e.name}
//                   </td>

//                   {/* DEPARTMENT */}
//                   <td className="px-4 py-3 text-gray-600">
//                     {e.department || "-"}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//         </table>
//       </div>
//     </div>
//   );
// }

// import { useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";

// const API = API_URL;
// const SOCKET_ENDPOINT = SOCKET_URL;

// export default function Absent() {

//   const [data, setData] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [departments, setDepartments] = useState([]);

//   const [loading, setLoading] = useState(false);

//   const [search, setSearch] = useState("");
//   const [selectedName, setSelectedName] = useState("");
//   const [department, setDepartment] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // ================= LOAD EMPLOYEES =================
//   const loadEmployees = async () => {
//     const res = await axios.get(`${API}/employees`);
//     setEmployees(res.data);

//     const unique = [...new Set(res.data.map(e => e.department).filter(Boolean))];
//     setDepartments(unique);
//   };

//   // ================= LOAD REPORT =================
//   const loadReport = async () => {
//     if (!startDate || !endDate) {
//       alert("Select date range");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await axios.get(`${API}/attendance/absent-range`, {
//         params: {
//           startDate,
//           endDate,
//           name: selectedName,
//           department
//         }
//       });

//       setData(res.data);

//     } catch (err) {
//       console.log(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= SOCKET =================
//   useEffect(() => {
//     loadEmployees();

//     const socket = io(SOCKET_ENDPOINT);
//     socket.on("attendance_update", loadReport);

//     return () => socket.disconnect();
//   }, []);

//   // ================= FILTER (SEARCH ONLY) =================
//   const filtered = useMemo(() => {
//     return data.filter(e =>
//       e.name.toLowerCase().includes(search.toLowerCase())
//     );
//   }, [data, search]);

//   return (
//     <div className="bg-white p-5 rounded-2xl shadow-lg space-y-5">

//       <h2 className="font-bold text-lg text-red-600">
//         🚫 Absent Report System
//       </h2>

//       {/* ================= FILTER ================= */}
//       <div className="flex flex-wrap gap-3">

//         <input
//           placeholder="Search..."
//           className="border px-3 py-2 rounded-lg"
//           value={search}
//           onChange={(e)=>setSearch(e.target.value)}
//         />

//         <select
//           className="border px-3 py-2 rounded-lg"
//           value={selectedName}
//           onChange={(e)=>setSelectedName(e.target.value)}
//         >
//           <option value="">All Employees</option>
//           {employees.map(e=>(
//             <option key={e._id}>{e.name}</option>
//           ))}
//         </select>

//         <select
//           className="border px-3 py-2 rounded-lg"
//           value={department}
//           onChange={(e)=>setDepartment(e.target.value)}
//         >
//           <option value="">All Departments</option>
//           {departments.map((d,i)=>(
//             <option key={i}>{d}</option>
//           ))}
//         </select>

//         <input type="date" className="border px-3 py-2 rounded-lg"
//           value={startDate}
//           onChange={(e)=>setStartDate(e.target.value)} />

//         <input type="date" className="border px-3 py-2 rounded-lg"
//           value={endDate}
//           onChange={(e)=>setEndDate(e.target.value)} />

//         <button
//           onClick={loadReport}
//           className="bg-red-600 text-white px-4 py-2 rounded-lg"
//         >
//           Generate Report
//         </button>
//       </div>

//       {/* ================= SUMMARY ================= */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

//         <div className="bg-red-100 p-4 rounded-xl text-center">
//           <p className="text-sm">Total Absent</p>
//           <p className="text-xl font-bold">{data.length}</p>
//         </div>

//         <div className="bg-blue-100 p-4 rounded-xl text-center">
//           <p className="text-sm">Employees</p>
//           <p className="text-xl font-bold">{employees.length}</p>
//         </div>

//       </div>

//       {/* ================= TABLE ================= */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm">

//           <thead className="bg-gray-800 text-white">
//             <tr>
//               <th className="px-4 py-3">#</th>
//               <th className="px-4 py-3 text-left">Name</th>
//               <th className="px-4 py-3 text-left">Department</th>
//               <th className="px-4 py-3 text-center">Absent Count</th>
//             </tr>
//           </thead>

//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan="4" className="text-center py-6">
//                   ⏳ Loading...
//                 </td>
//               </tr>
//             ) : filtered.length === 0 ? (
//               <tr>
//                 <td colSpan="4" className="text-center py-6 text-gray-500">
//                   No data
//                 </td>
//               </tr>
//             ) : (
//               filtered.map((e, i) => (
//                 <tr
//                   key={e._id}
//                   className={`border-b ${i % 2 === 0 ? "bg-gray-50" : ""}`}
//                 >
//                   <td className="px-4 py-3">{i + 1}</td>

//                   <td className="px-4 py-3 font-semibold">
//                     {e.name}
//                   </td>

//                   <td className="px-4 py-3">
//                     {e.department || "-"}
//                   </td>

//                   <td className="px-4 py-3 text-center text-red-600 font-bold">
//                     {e.absentCount}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//         </table>
//       </div>

//     </div>
//   );
// }

import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { API_URL, SOCKET_URL } from "/src/lib/apiConfig";

const API = API_URL;
const SOCKET_ENDPOINT = SOCKET_URL;

export default function Absent() {

  const [data, setData] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const [department, setDepartment] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [calendarDate, setCalendarDate] = useState(new Date());

  // ================= LOAD =================
  const loadEmployees = async () => {
    const res = await axios.get(`${API}/employees`);
    setEmployees(res.data);

    const unique = [...new Set(res.data.map(e => e.department).filter(Boolean))];
    setDepartments(unique);
  };

  const loadReport = useCallback(async () => {
    if (!startDate || !endDate) return;

    try {
      setLoading(true);

      const res = await axios.get(`${API}/attendance/absent-range`, {
        params: { startDate, endDate, name: selectedName, department }
      });

      setData(res.data);

    } finally {
      setLoading(false);
    }
  }, [department, endDate, selectedName, startDate]);

  useEffect(() => {
    loadEmployees();

    const socket = io(SOCKET_ENDPOINT);
    socket.on("attendance_update", loadReport);

    return () => socket.disconnect();
  }, [loadReport]);

  // ================= FILTER =================
  const filtered = useMemo(() => {
    return data.filter(e =>
      e.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  // ================= CHART DATA =================
  const chartData = useMemo(() => {
    return filtered.map(e => ({
      name: e.name,
      absent: e.absentCount
    }));
  }, [filtered]);

  // ================= TOP ABSENTEES =================
  const topAbsentees = [...filtered]
    .sort((a, b) => b.absentCount - a.absentCount)
    .slice(0, 5);

  return (
    <div className="space-y-6 p-5 bg-gray-100 min-h-screen">

      <h2 className="text-xl font-bold text-red-600">
        🚫 HR Absence Dashboard
      </h2>

      {/* ================= FILTER ================= */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-3">

        <input
          placeholder="Search..."
          className="border px-3 py-2 rounded"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <select
          value={selectedName}
          onChange={(e)=>setSelectedName(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Employees</option>
          {employees.map(e => (
            <option key={e._id}>{e.name}</option>
          ))}
        </select>

        <select
          value={department}
          onChange={(e)=>setDepartment(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Departments</option>
          {departments.map((d,i)=>(
            <option key={i}>{d}</option>
          ))}
        </select>

        <input type="date" onChange={(e)=>setStartDate(e.target.value)} className="border px-3 py-2 rounded"/>
        <input type="date" onChange={(e)=>setEndDate(e.target.value)} className="border px-3 py-2 rounded"/>

        <button onClick={loadReport} className="bg-red-600 text-white px-4 py-2 rounded">
          Generate
        </button>
      </div>

      {/* ================= SUMMARY ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded shadow text-center">
          <p>Total Absent</p>
          <p className="text-xl font-bold">{filtered.length}</p>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <p>Employees</p>
          <p className="text-xl font-bold">{employees.length}</p>
        </div>
      </div>

      {/* ================= CHART ================= */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="font-bold mb-2">📊 Absent Trend</h3>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <XAxis dataKey="name"/>
            <YAxis/>
            <Tooltip/>
            <Bar dataKey="absent"/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ================= TOP ABSENTEES ================= */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="font-bold mb-2">📈 Top Absentees</h3>

        {topAbsentees.map((e,i)=>(
          <div key={i} className="flex justify-between border-b py-2">
            <span>{i+1}. {e.name}</span>
            <span className="text-red-600 font-bold">{e.absentCount}</span>
          </div>
        ))}
      </div>

      {/* ================= CALENDAR ================= */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="font-bold mb-2">📅 Calendar View</h3>

        <Calendar
          onChange={setCalendarDate}
          value={calendarDate}
        />
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">

          <thead className="bg-gray-800 text-white">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Department</th>
              <th>Absent</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr><td colSpan="4" className="text-center py-4">Loading...</td></tr>
            ) : filtered.map((e,i)=>(
              <tr key={e._id} className="border-t">
                <td>{i+1}</td>
                <td>{e.name}</td>
                <td>{e.department}</td>
                <td className="text-red-600 font-bold">{e.absentCount}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}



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

export default function AttendancePage() {

  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [summary, setSummary] = useState([]);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [absentToday, setAbsentToday] = useState([]);

  // load absent
  const loadAbsentToday = useCallback(async () => {
  const res = await axios.get(`${API}/attendance/absent-today`);
  setAbsentToday(res.data);
}, []);

  // ================= LOAD =================
  const loadEmployees = async () => {
    const res = await axios.get(`${API}/employees`);
    setEmployees(res.data);
  };


  const loadAttendance = async () => {
    const res = await axios.get(`${API}/attendance/today`);
    setAttendance(res.data.reverse());
  };

  const loadReport = useCallback(async () => {
    const res = await axios.get(`${API}/attendance/report`, {
      params: { startDate, endDate, name: search, department: departmentFilter }
    });
    setAttendance(res.data.reverse());
  }, [departmentFilter, endDate, search, startDate]);

  // 🔥 SUMMARY (NEW)
  const loadSummary = useCallback(async () => {
    const res = await axios.get(`${API}/attendance/summary`, {
      params: { startDate, endDate, department: departmentFilter }
    });
    setSummary(res.data);
  }, [departmentFilter, endDate, startDate]);

  // ================= REALTIME =================
  useEffect(() => {
    loadEmployees();
    loadAttendance();

    const socket = io(SOCKET_ENDPOINT);

    socket.on("attendance_update", () => {
      loadReport();
      loadSummary();
      loadAbsentToday(); 
    });

    return () => socket.disconnect();
  }, [loadAbsentToday, loadReport, loadSummary]);


  // absent
useEffect(() => {
  loadAbsentToday();
}, [loadAbsentToday]);
  // ================= EXPORT =================
  const exportExcel = () => {
    const data = attendance.map(a => ({
      Name: a.employee?.name,
      Department: a.employee?.department,
      Status: a.status,
      CheckIn: new Date(a.checkIn).toLocaleString(),
      CheckOut: a.checkOut ? new Date(a.checkOut).toLocaleString() : "-"
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");

    const file = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([file]), "report.xlsx");
  };

  const exportPDF = async () => {
    const input = document.getElementById("attendance-table");
    const canvas = await html2canvas(input);
    const img = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    pdf.addImage(img, "PNG", 10, 10, 190, 0);
    pdf.save("report.pdf");
  };

  // ================= FILTER =================
  const filteredEmployees = useMemo(() => {
    return employees.filter(e =>
      e.name.toLowerCase().includes(search.toLowerCase()) &&
      (departmentFilter ? e.department === departmentFilter : true)
    );
  }, [employees, search, departmentFilter]);

  return (
    <div className="min-h-screen space-y-6 bg-gray-100 px-4 py-24 md:ml-64 md:p-6">

      <h1 className="text-3xl font-bold text-blue-700">
        HR Attendance System
      </h1>

      {/* ================= FILTERS ================= */}
      <div className="bg-white p-4 rounded shadow flex flex-wrap gap-3">

        <input placeholder="Search"
          className="border p-2 rounded"
          value={search}
          onChange={(e)=>setSearch(e.target.value)} />

        <input placeholder="Department"
          className="border p-2 rounded"
          value={departmentFilter}
          onChange={(e)=>setDepartmentFilter(e.target.value)} />

        <input type="date"
          className="border p-2 rounded"
          value={startDate}
          onChange={(e)=>setStartDate(e.target.value)} />

        <input type="date"
          className="border p-2 rounded"
          value={endDate}
          onChange={(e)=>setEndDate(e.target.value)} />

        <button onClick={loadReport}
          className="bg-green-600 text-white px-3 py-2 rounded">
          Report
        </button>

        <button onClick={loadSummary}
          className="bg-purple-600 text-white px-3 py-2 rounded">
          Summary
        </button>

        <button onClick={exportExcel}
          className="bg-blue-600 text-white px-3 py-2 rounded">
          Excel
        </button>

        <button onClick={exportPDF}
          className="bg-red-600 text-white px-3 py-2 rounded">
          PDF
        </button>

      </div>

      {/* ================= SUMMARY TABLE ================= */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">📊 Daily Summary</h2>

        <table className="w-full border rounded overflow-hidden">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th>Date</th>
              <th>Present</th>
              <th>Late</th>
              <th>Absent</th>
            </tr>
          </thead>

          <tbody>
            {summary.map((s, i) => (
              <tr key={i} className="text-center border-t hover:bg-gray-100">
                <td>{s.date}</td>
                <td className="text-green-600 font-bold">{s.present}</td>
                <td className="text-red-500 font-bold">{s.late}</td>
                <td className="text-yellow-600 font-bold">{s.absent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ====================abssent============================== */}
      <div className="bg-white rounded-2xl shadow-lg border mt-6 overflow-hidden">

  <div className="px-6 py-4 bg-gradient-to-r from-red-500 to-pink-600 text-white">
    <h2 className="text-lg font-semibold">🚫 Absent Today</h2>
  </div>

  <table className="w-full text-sm">
    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
      <tr>
        <th className="px-6 py-3">Name</th>
        <th className="px-6 py-3">ID</th>
        <th className="px-6 py-3">Department</th>
      </tr>
    </thead>

    <tbody className="divide-y">
      {absentToday.map(e => (
        <tr key={e._id} className="hover:bg-gray-50">
          <td className="px-6 py-3 font-medium">{e.name}</td>
          <td className="px-6 py-3">{e.employeeId}</td>
          <td className="px-6 py-3">{e.department}</td>
        </tr>
      ))}
    </tbody>
  </table>

</div>

      {/* ================= ATTENDANCE ================= */}
      <div id="attendance-table" className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">Attendance Details</h2>

        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Status</th>
              <th>CheckIn</th>
              <th>CheckOut</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map(a => (
              <tr key={a._id} className="text-center border-t hover:bg-gray-100">
                <td>{a.employee?.name}</td>
                <td>{a.employee?.department}</td>
                <td className={a.status === "Late" ? "text-red-500" : "text-green-600"}>
                  {a.status}
                </td>
                <td>{new Date(a.checkIn).toLocaleString()}</td>
                <td>{a.checkOut ? new Date(a.checkOut).toLocaleString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     {/* ================= EMPLOYEES ================= */}
<div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">

  {/* HEADER */}
  <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
    <h2 className="text-lg font-semibold">👥 Employees</h2>
    <p className="text-sm opacity-80">All registered staff</p>
  </div>

  {/* TABLE */}
  <div className="overflow-x-auto">
    <table className="w-full text-sm text-left">

      {/* TABLE HEAD */}
      <thead className="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider">
        <tr>
          <th className="px-6 py-3">Employee</th>
          <th className="px-6 py-3">ID</th>
          <th className="px-6 py-3">Department</th>
        </tr>
      </thead>

      {/* TABLE BODY */}
      <tbody className="divide-y">

        {filteredEmployees.map((e) => (
          <tr
            key={e._id}
            className="hover:bg-gray-50 transition duration-200"
          >

            {/* NAME + AVATAR */}
            <td className="px-6 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                {e.name?.charAt(0)}
              </div>
              <span className="font-medium text-gray-800">
                {e.name}
              </span>
            </td>

            {/* EMPLOYEE ID */}
            <td className="px-6 py-4 text-gray-600">
              {e.employeeId}
            </td>

            {/* DEPARTMENT BADGE */}
            <td className="px-6 py-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                {e.department || "N/A"}
              </span>
            </td>

          </tr>
        ))}

      </tbody>
    </table>
  </div>

  {/* FOOTER */}
  <div className="px-6 py-3 bg-gray-50 text-sm text-gray-500">
    Total Employees: {filteredEmployees.length}
  </div>

</div>

    </div>
  );
}

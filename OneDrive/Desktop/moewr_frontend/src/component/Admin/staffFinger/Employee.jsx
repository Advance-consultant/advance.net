// import { useEffect, useMemo, useState } from "react";
// import axios from "axios";

// const API = API_URL;

// export default function Employee() {
//   const [employees, setEmployees] = useState([]);
//   const [departments, setDepartments] = useState([]);

//   const [search, setSearch] = useState("");
//   const [departmentFilter, setDepartmentFilter] = useState("");

//   // ================= LOAD =================
//   const loadEmployees = async () => {
//     const res = await axios.get(`${API}/employees`);
//     setEmployees(res.data);

//     // 🔥 extract departments
//     const unique = [
//       ...new Set(res.data.map((e) => e.department).filter(Boolean)),
//     ];
//     setDepartments(unique);
//   };

//   useEffect(() => {
//     loadEmployees();
//   }, []);

//   // ================= FILTER =================
//   const filteredEmployees = useMemo(() => {
//     return employees.filter(
//       (e) =>
//         e.name.toLowerCase().includes(search.toLowerCase()) &&
//         (departmentFilter ? e.department === departmentFilter : true)
//     );
//   }, [employees, search, departmentFilter]);

//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-5">

//       {/* HEADER */}
//       <h2 className="font-bold text-lg mb-4 text-blue-700">
//         👥 Employees
//       </h2>

//       {/* FILTERS */}
//       <div className="flex flex-wrap gap-3 mb-4">

//         {/* SEARCH */}
//         <input
//           className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
//           placeholder="Search employee..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         {/* DEPARTMENT DROPDOWN */}
//         <select
//           className="border px-3 py-2 rounded-lg bg-white"
//           value={departmentFilter}
//           onChange={(e) => setDepartmentFilter(e.target.value)}
//         >
//           <option value="">All Departments</option>
//           {departments.map((d, i) => (
//             <option key={i} value={d}>
//               {d}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* TABLE */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm border-collapse">

//           {/* HEADER */}
//           <thead className="bg-gray-800 text-white sticky top-0">
//             <tr>
//               <th className="px-4 py-3 text-left">#</th>
//               <th className="px-4 py-3 text-left">Name</th>
//               <th className="px-4 py-3 text-left">Employee ID</th>
//               <th className="px-4 py-3 text-left">fingerprint ID</th>
//               <th className="px-4 py-3 text-left">Department</th>
//             </tr>
//           </thead>

//           {/* BODY */}
//           <tbody>
//             {filteredEmployees.length === 0 ? (
//               <tr>
//                 <td colSpan="4" className="py-6 text-center text-gray-500">
//                   No employees found
//                 </td>
//               </tr>
//             ) : (
//               filteredEmployees.map((e, i) => (
//                 <tr
//                   key={e._id}
//                   className={`
//                     border-b transition hover:bg-blue-50
//                     ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}
//                   `}
//                 >
//                   {/* NUMBER */}
//                   <td className="px-4 py-3 text-gray-500 font-medium">
//                     {i + 1}
//                   </td>

//                   {/* NAME */}
//                   <td className="px-4 py-3 font-semibold">
//                     {e.name}
//                   </td>

//                   {/* ID */}
//                   <td className="px-4 py-3 text-gray-600">
//                     {e.employeeId}
//                   </td>

//                   {/* finger */}
//                   <td className="px-4 py-3 text-gray-600">
//   {e.fingerprintId}
// </td>

//                   {/* DEPARTMENT */}
//                   <td className="px-4 py-3">
//                     <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
//                       {e.department || "-"}
//                     </span>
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

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { API_URL } from "/src/lib/apiConfig";

const API = API_URL;

export default function Employee() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  // ================= LOAD =================
  const loadEmployees = async () => {
    const res = await axios.get(`${API}/employees`);
    setEmployees(res.data);

    const unique = [
      ...new Set(res.data.map((e) => e.department).filter(Boolean)),
    ];
    setDepartments(unique);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // ================= FILTER =================
  const filteredEmployees = useMemo(() => {
    return employees.filter(
      (e) =>
        e.name.toLowerCase().includes(search.toLowerCase()) &&
        (departmentFilter ? e.department === departmentFilter : true)
    );
  }, [employees, search, departmentFilter]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5">

      {/* HEADER */}
      <h2 className="font-bold text-lg mb-4 text-blue-700">
        👥 Employees
      </h2>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-3 mb-4">

        <input
          className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded-lg bg-white"
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="">All Departments</option>
          {departments.map((d, i) => (
            <option key={i} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">

          {/* HEADER */}
          <thead className="bg-gray-800 text-white sticky top-0">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Employee ID</th>
              <th className="px-4 py-3 text-left">Fingerprint ID</th>
              <th className="px-4 py-3 text-left">Department</th>
              <th className="px-4 py-3 text-left">Date Registered</th> {/* NEW */}
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-6 text-center text-gray-500">
                  No employees found
                </td>
              </tr>
            ) : (
              filteredEmployees.map((e, i) => (
                <tr
                  key={e._id}
                  className={`
                    border-b transition hover:bg-blue-50
                    ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  `}
                >
                  {/* NUMBER */}
                  <td className="px-4 py-3 text-gray-500 font-medium">
                    {i + 1}
                  </td>

                  {/* NAME */}
                  <td className="px-4 py-3 font-semibold">
                    {e.name}
                  </td>

                  {/* EMPLOYEE ID */}
                  <td className="px-4 py-3 text-gray-600">
                    {e.employeeId}
                  </td>

                  {/* FINGERPRINT */}
                  <td className="px-4 py-3 text-blue-600 font-medium">
                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                      {e.fingerprintId}
                    </span>
                  </td>

                  {/* DEPARTMENT */}
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
                      {e.department || "-"}
                    </span>
                  </td>

                  {/* DATE REGISTERED */}
                  <td className="px-4 py-3 text-gray-500">
                    {e.createdAt
                      ? new Date(e.createdAt).toLocaleDateString()
                      : "-"}
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}
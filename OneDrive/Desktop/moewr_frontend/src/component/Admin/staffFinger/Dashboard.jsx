import Employee from "./Employee";
import Attendance from "./Attendance";
import Absent from "./Absent";
import EmployeeForm from "./EmployeeForm";

export default function AttendanceDashboard() {
  return (
    <div className="min-h-screen space-y-6 bg-gray-100 px-4 py-24 md:ml-64 md:p-6">

      <h1 className="text-2xl md:text-3xl font-bold text-blue-700">
        HR Dashboard
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <EmployeeForm/>

        {/* LEFT */}
        <Attendance />
      <Absent/>
        {/* RIGHT */}
        <Employee />

      </div>

    </div>
  );
}

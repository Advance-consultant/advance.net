import { useState } from "react";
import axios from "axios";
import { API_URL } from "/src/lib/apiConfig";

const API = API_URL;

export default function EmployeeForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    fingerprintId: "",
    department: "",
  });

  const [loading, setLoading] = useState(false);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.employeeId || !form.fingerprintId) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${API}/employees`, form);

      alert("✅ Employee Registered");

      // reset
      setForm({
        name: "",
        employeeId: "",
        fingerprintId: "",
        department: "",
      });

      if (onSuccess) onSuccess();

    } catch (err) {
      alert(err.response?.data?.error || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg max-w-xl mx-auto">

      <h2 className="text-xl font-bold mb-4 text-blue-700">
        ➕ Register Employee
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* NAME */}
        <div>
          <label className="block text-sm mb-1">Full Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Enter name"
          />
        </div>

        {/* EMPLOYEE ID */}
        <div>
          <label className="block text-sm mb-1">Employee ID *</label>
          <input
            name="employeeId"
            value={form.employeeId}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="EMP001"
          />
        </div>

        {/* FINGERPRINT ID */}
        <div>
          <label className="block text-sm mb-1">Fingerprint ID *</label>
          <input
            name="fingerprintId"
            value={form.fingerprintId}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Device User ID (e.g. 7)"
          />
          <p className="text-xs text-gray-500 mt-1">
            ⚠️ This must match the ID inside the fingerprint machine
          </p>
        </div>

        {/* DEPARTMENT */}
        <div>
          <label className="block text-sm mb-1">Department</label>
          <input
            name="department"
            value={form.department}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="IT / HR / Finance"
          />
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Saving..." : "Save Employee"}
        </button>

      </form>
    </div>
  );
}
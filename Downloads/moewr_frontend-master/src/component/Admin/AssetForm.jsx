import React, { useEffect, useState } from "react";
import logo from "../../assets/tamarta.png";
import api from "./api";

const emptyForm = {
  assetNo: "",
  description: "",
  tagNumber: "",
  donor: "",
  location: "",
  department: "",
  responsiblePerson: "",
  deliveryDate: "",
  remarks: "",
};

export default function AssetForm({ onCreated, onUpdated, editingAsset, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editingAsset) return setForm(emptyForm);

    setForm({
      assetNo: editingAsset.assetNo ?? "",
      description: editingAsset.description ?? "",
      tagNumber: editingAsset.tagNumber ?? "",
      donor: editingAsset.donor ?? "",
      location: editingAsset.location ?? "",
      department: editingAsset.department ?? "",
      responsiblePerson: editingAsset.responsiblePerson ?? "",
      deliveryDate: editingAsset.deliveryDate ? editingAsset.deliveryDate.slice(0, 10) : "",
      remarks: editingAsset.remarks ?? "",
    });
  }, [editingAsset]);

  const handleChange = (e) => {
    setError("");
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!form.assetNo) return "Asset No is required";
    if (!form.description) return "Description is required";
    if (!form.tagNumber) return "Tag Number is required";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) return setError(msg);

    setLoading(true);
    setError("");

    try {
      const payload = {
        ...form,
        assetNo: Number(form.assetNo),
        deliveryDate: form.deliveryDate ? new Date(form.deliveryDate) : null,
      };

      let res;
      if (editingAsset) {
        // ✅ PUT /api/assets/:id
        res = await api.put(`/api/assets/${editingAsset._id}`, payload);
        onUpdated?.(res.data);
      } else {
        // ✅ POST /api/assets
        res = await api.post(`/api/assets`, payload);
        onCreated?.(res.data);
      }

      setForm(emptyForm);
    } catch (err) {
      const status = err?.response?.status;
      const backendMsg =
        err?.response?.data?.message ||
        (typeof err?.response?.data === "string" ? err.response.data : "");

      setError(
        backendMsg ||
          `Request failed${status ? ` (status ${status})` : ""}. Check backend route: GET/POST /api/assets`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-24 md:ml-64">
      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-lg">
      <div className="bg-gradient-to-r from-blue-900 via-teal-700 to-green-700 px-6 py-6 flex items-center gap-4">
        <div className="bg-white rounded-full p-2 shadow">
          <img src={logo} alt="MOEWR" className="h-10 w-10 object-contain" />
        </div>
        <div>
          <h2 className="text-white text-2xl font-bold">
            {editingAsset ? "Edit Asset" : "Add New Asset"}
          </h2>
          <p className="text-white/80 text-sm">Ministry of Energy & Water Resources</p>
        </div>
      </div>

      <div className="p-6">
        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 whitespace-pre-wrap">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700">Asset No *</label>
            <input
              name="assetNo"
              value={form.assetNo}
              onChange={handleChange}
              type="number"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="1"
              disabled={!!editingAsset}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Tag Number *</label>
            <input
              name="tagNumber"
              value={form.tagNumber}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="TAG-001"
              disabled={!!editingAsset}
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Description *</label>
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Book / Laptop / Generator..."
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Donor</label>
            <input
              name="donor"
              value={form.donor}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="UNICEF"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Department</label>
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Energy Department"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="MOEWR"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Responsible Person</label>
            <input
              name="responsiblePerson"
              value={form.responsiblePerson}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Name..."
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Delivery Date</label>
            <input
              name="deliveryDate"
              value={form.deliveryDate}
              onChange={handleChange}
              type="date"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Remarks</label>
            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              rows={3}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Any notes..."
            />
          </div>

          <div className="md:col-span-2 flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-emerald-600 px-6 py-2 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {loading ? "Saving..." : editingAsset ? "Update Asset" : "Create Asset"}
            </button>

            {editingAsset && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="rounded-xl border border-slate-200 px-6 py-2 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      </div>
    </div>
  );
}

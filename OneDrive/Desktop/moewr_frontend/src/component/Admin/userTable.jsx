



// import React, { useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { API_BASE_URL } from "/src/lib/apiConfig";

// export default function UserTable({ setName, setEmail, setroles, setPassword, setEditId }) {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");

//   const filteredUsers = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     if (!q) return users;
//     return users.filter((user) =>
//       [user.name, user.email, user.role].some((value) =>
//         String(value || "").toLowerCase().includes(q)
//       )
//     );
//   }, [search, users]);

//   // 🔹 Fetch Users
//   const getUsers = () => {
//     axios
//       .get(`${API_BASE_URL}/users`)
//       .then((res) => setUsers(res.data))
//       .catch(() => alert("Error fetching users"));
//   };

//   useEffect(() => {
//     getUsers();
//   }, []);

//   // 🔹 Delete User
//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure to delete?")) return;

//     axios
//       .delete(`${API_BASE_URL}/users/${id}`)
//       .then(() => {
//         alert("User deleted");
//         getUsers();
//       })
//       .catch(() => alert("Delete failed"));
//   };

//   // 🔹 Edit User (fill form)
//   const handleEdit = (user) => {
//     setEditId(user._id);
//     setName(user.name);
//     setEmail(user.email);
//     setroles(user.role);

//     // ✅ IMPORTANT: do NOT set hashed password
//     setPassword(""); // leave empty for new password input
//   };

//   return (
//     <div className="mt-8 rounded-2xl bg-[#0a243c]/60 p-4 text-white shadow-lg sm:p-6">
//       <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <h2 className="text-xl font-bold">Users List</h2>
//         <input
//           type="search"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search users..."
//           className="w-full rounded-lg border border-white/10 bg-white px-3 py-2 text-sm text-slate-900 outline-none sm:max-w-xs"
//         />
//       </div>

//       <div className="hidden overflow-x-auto rounded-xl border border-white/10 md:block">
//       <table className="w-full min-w-[640px]">
//         <thead>
//           <tr className="bg-gray-700 text-sm">
//             <th className="p-2">Name</th>
//             <th className="p-2">Email</th>
//             <th className="p-2">Role</th>
//             <th className="p-2">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {filteredUsers.length > 0 ? (
//             filteredUsers.map((user) => (
//               <tr key={user._id} className="text-center border-t border-white/10">
//                 <td className="p-2">{user.name}</td>
//                 <td className="p-2">{user.email}</td>
//                 <td className="p-2">{user.role}</td>

//                 <td className="p-2 space-x-2">
//                   <button
//                     onClick={() => handleEdit(user)}
//                     className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600"
//                   >
//                     Edit
//                   </button>

//                   <button
//                     onClick={() => handleDelete(user._id)}
//                     className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="4" className="p-4 text-center">
//                 No users found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//       </div>

//       <div className="space-y-3 md:hidden">
//         {filteredUsers.length > 0 ? (
//           filteredUsers.map((user) => (
//             <div key={user._id} className="rounded-lg border border-white/10 bg-white/5 p-4">
//               <h3 className="font-semibold">{user.name}</h3>
//               <p className="mt-1 break-words text-sm text-white/80">{user.email}</p>
//               <p className="mt-1 text-sm text-white/70">{user.role || "-"}</p>
//               <div className="mt-4 flex gap-2">
//                 <button
//                   onClick={() => handleEdit(user)}
//                   className="flex-1 rounded bg-blue-500 px-3 py-2 text-sm hover:bg-blue-600"
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => handleDelete(user._id)}
//                   className="flex-1 rounded bg-red-500 px-3 py-2 text-sm hover:bg-red-600"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="rounded-lg border border-white/10 p-4 text-center text-sm text-white/70">
//             No users found
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }



import { useEffect, useMemo, useState } from "react";

import axios from "./api";
import { API_BASE_URL } from "/src/lib/apiConfig";

/* ==========================================================================
   HELPERS
========================================================================== */

function roleLabel(role) {
  const labels = {
    admin: "Admin",
    energy: "Energy",
    water: "Water",
    "admin/hr": "Admin/HR",
    water_assessor: "Water Assessor",
  };

  return labels[role] || role || "—";
}

function getErrorMessage(error, fallback) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback
  );
}

/* ==========================================================================
   COMPONENT
========================================================================== */

export default function UserTable({
  setName,
  setEmail,
  setroles,
  setPassword,
  setEditId,
}) {
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [deletingId, setDeletingId] = useState("");

  /* ==========================================================================
     SEARCH
  ========================================================================== */

  const filteredUsers = useMemo(() => {
    const q = search
      .trim()
      .toLowerCase();

    if (!q) {
      return users;
    }

    return users.filter((user) =>
      [
        user.name,
        user.email,
        user.role,
        roleLabel(user.role),
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(q),
      ),
    );
  }, [search, users]);

  /* ==========================================================================
     FETCH USERS
  ========================================================================== */

  async function getUsers() {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `${API_BASE_URL}/users`,
      );

      /*
       * Support either:
       *
       * [
       *   {...}
       * ]
       *
       * OR
       *
       * {
       *   data: [...]
       * }
       */

      const data = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.data)
          ? response.data.data
          : [];

      setUsers(data);
    } catch (fetchError) {
      console.error(
        "Error fetching users:",
        fetchError,
      );

      setUsers([]);

      setError(
        getErrorMessage(
          fetchError,
          "Unable to load users.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  /* ==========================================================================
     INITIAL LOAD
  ========================================================================== */

  useEffect(() => {
    getUsers();
  }, []);

  /* ==========================================================================
     DELETE USER
  ========================================================================== */

  async function handleDelete(id) {
    if (!id || deletingId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(id);
    setError("");

    try {
      await axios.delete(
        `${API_BASE_URL}/users/${id}`,
      );

      /*
       * Update locally immediately.
       */

      setUsers((current) =>
        current.filter(
          (user) =>
            user._id !== id,
        ),
      );
    } catch (deleteError) {
      console.error(
        "Delete user failed:",
        deleteError,
      );

      setError(
        getErrorMessage(
          deleteError,
          "Unable to delete user.",
        ),
      );
    } finally {
      setDeletingId("");
    }
  }

  /* ==========================================================================
     EDIT USER
  ========================================================================== */

  function handleEdit(user) {
    setEditId(user._id);

    setName(user.name || "");

    setEmail(user.email || "");

    setroles(user.role || "");

    /*
     * Never copy password hashes
     * into the password field.
     */

    setPassword("");
  }

  /* ==========================================================================
     UI
  ========================================================================== */

  return (
    <section className="mt-8 rounded-2xl bg-[#0a243c]/90 p-4 text-white shadow-lg sm:p-6">

      {/* HEADER */}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 className="text-xl font-bold">
            Users List
          </h2>

          <p className="mt-1 text-xs text-white/60">
            Manage Ministry system users and staff roles.
          </p>
        </div>

        <div className="flex w-full gap-2 sm:w-auto">

          <input
            type="search"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value,
              )
            }
            placeholder="Search users..."
            className="w-full rounded-lg border border-white/10 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none sm:w-72"
          />

          <button
            type="button"
            onClick={getUsers}
            disabled={loading}
            className="rounded-lg border border-white/20 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-50"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* ERROR */}

      {error && (
        <div
          className="mb-5 rounded-xl border border-red-300/30 bg-red-500/10 p-4"
          role="alert"
        >
          <p className="text-sm font-semibold text-red-100">
            {error}
          </p>

          <button
            type="button"
            onClick={getUsers}
            className="mt-3 rounded-lg bg-white px-3 py-2 text-xs font-bold text-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* ================================================================
          DESKTOP TABLE
      ================================================================ */}

      <div className="hidden overflow-x-auto rounded-xl border border-white/10 md:block">

        <table className="w-full min-w-[700px]">

          <thead>
            <tr className="bg-slate-800 text-sm">

              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                Role
              </th>

              <th className="p-3 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {/* LOADING */}

            {loading && (
              <tr>
                <td
                  colSpan="4"
                  className="p-8 text-center text-sm text-white/60"
                >
                  Loading users...
                </td>
              </tr>
            )}

            {/* EMPTY */}

            {!loading &&
              filteredUsers.length ===
                0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="p-8 text-center"
                  >
                    <p className="font-semibold text-white/80">
                      No users found
                    </p>

                    <p className="mt-1 text-xs text-white/50">
                      {search
                        ? "No users match your search."
                        : "No user records are available."}
                    </p>
                  </td>
                </tr>
              )}

            {/* USERS */}

            {!loading &&
              filteredUsers.map(
                (user) => (
                  <tr
                    key={user._id}
                    className="border-t border-white/10 transition hover:bg-white/5"
                  >
                    <td className="p-3">

                      <p className="font-semibold text-white">
                        {user.name ||
                          "—"}
                      </p>
                    </td>

                    <td className="p-3">

                      <p className="break-all text-sm text-white/80">
                        {user.email ||
                          "—"}
                      </p>
                    </td>

                    <td className="p-3">

                      <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                        {roleLabel(
                          user.role,
                        )}
                      </span>
                    </td>

                    <td className="p-3">

                      <div className="flex justify-end gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(
                              user,
                            )
                          }
                          className="rounded-lg bg-blue-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-600"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          disabled={
                            deletingId ===
                            user._id
                          }
                          onClick={() =>
                            handleDelete(
                              user._id,
                            )
                          }
                          className="rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId ===
                          user._id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ),
              )}
          </tbody>
        </table>
      </div>

      {/* ================================================================
          MOBILE
      ================================================================ */}

      <div className="space-y-3 md:hidden">

        {loading && (
          <div className="rounded-xl border border-white/10 p-6 text-center text-sm text-white/60">
            Loading users...
          </div>
        )}

        {!loading &&
          filteredUsers.length ===
            0 && (
            <div className="rounded-xl border border-white/10 p-6 text-center">

              <p className="text-sm font-semibold text-white/80">
                No users found
              </p>

              <p className="mt-1 text-xs text-white/50">
                {search
                  ? "No users match your search."
                  : "No user records are available."}
              </p>
            </div>
          )}

        {!loading &&
          filteredUsers.map(
            (user) => (
              <article
                key={user._id}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >

                <div className="flex items-start justify-between gap-3">

                  <div className="min-w-0">

                    <h3 className="font-semibold text-white">
                      {user.name ||
                        "—"}
                    </h3>

                    <p className="mt-1 break-words text-sm text-white/80">
                      {user.email ||
                        "—"}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/80">
                    {roleLabel(
                      user.role,
                    )}
                  </span>
                </div>

                <div className="mt-4 flex gap-2">

                  <button
                    type="button"
                    onClick={() =>
                      handleEdit(
                        user,
                      )
                    }
                    className="flex-1 rounded-lg bg-blue-500 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    disabled={
                      deletingId ===
                      user._id
                    }
                    onClick={() =>
                      handleDelete(
                        user._id,
                      )
                    }
                    className="flex-1 rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-50"
                  >
                    {deletingId ===
                    user._id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </article>
            ),
          )}
      </div>

      {/* COUNT */}

      {!loading && (
        <div className="mt-4 border-t border-white/10 pt-4">

          <p className="text-xs text-white/50">
            Showing{" "}
            {filteredUsers.length}{" "}
            of {users.length} user
            {users.length === 1
              ? ""
              : "s"}
          </p>
        </div>
      )}
    </section>
  );
}

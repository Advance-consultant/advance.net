// import axios from "./api";
// import React from "react";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import AdminSidebar from "./Dashboard";
// import UserTable from "./userTable";
// import { API_BASE_URL } from "/src/lib/apiConfig";




// export default function AdminForm() {
//       const [Custname, setName] = useState("")
//       const [email, setEmail] = useState("")
//        const [roles, setroles] = useState("")
//       const [password, setPassword] = useState("")
//       const [editId, setEditId] = useState(null);
     
//      const navigate = useNavigate()
//       function handleInsert(e){

//           e.preventDefault()
//         axios.post(`${API_BASE_URL}/createAdmin`, {
//             name:Custname,
//             email:email,
//             role:roles,
//             password:password
//         }).then(() =>{
//               navigate("/AdminLogin")
//             alert("registered succes")
          
//         }).catch((error) =>{
//             if(error.res){
//                 alert(error.res.error)
//             }else{
//                  alert('server error')
//             }

//             if(error){
//                 alert("email or password is invalid")
//             }
//         })
//       }

//       const handleUpdate = (e) => {
//   e.preventDefault();

//   axios.put(
//     `${API_BASE_URL}/users/${editId}`,
//     {
//       name: Custname,
//       email: email,
//       role: roles,
//       password: password,
//     }
//   )
//   .then(() => {
//     alert("Updated successfully");

//     // reset form
//     setEditId(null);
//     setName("");
//     setEmail("");
//     setPassword("");
//     setroles("");
//   })
//   .catch(() => alert("Update failed"));
// };

// const clearEdit = () => {
//   setEditId(null);
//   setName("");
//   setEmail("");
//   setPassword("");
//   setroles("");
// };

//   return (
// <>
//  <AdminSidebar />
//  <main className="min-h-screen bg-slate-50 px-4 py-24 md:ml-64">
//     <section className="mx-auto w-full max-w-3xl text-slate-100">
//       <h1 className="mb-6 text-2xl font-bold text-slate-900">User Form</h1>
//       <form className="space-y-6 rounded-2xl border border-white/10 bg-[#0a243c]/60 p-6 shadow-lg">
//         <div>
//           <label className="mb-2 block text-sm text-slate-300">Full Name</label>
//           <input value={Custname} onChange={(e) => setName(e.target.value)}
//           required
//             type="text"
//             placeholder="Enter full name"
//             className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 ring-1 ring-white/10 focus:outline-none"
//           />
//         </div>
//         <div>
//           <label className="mb-2 block text-sm text-slate-300">Email</label>
//           <input value={email} onChange={(e) => setEmail(e.target.value)}
//             type="email"
//             placeholder="Enter email address"
//             className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 ring-1 ring-white/10 focus:outline-none"
//           />
//         </div>

     
        
       
//         <div>
//           <label className="mb-2 block text-sm text-slate-300">Pasword</label>
//           <input  value={password} onChange={(e) => setPassword(e.target.value)}
//             type="password"
//             placeholder="Enter postal code"
//             className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 ring-1 ring-white/10 focus:outline-none"
//           />
//         </div>
//         <div>
//   <label className="mb-2 block text-sm text-slate-300">Role</label>
//   <select 
//     value={roles} 
//     onChange={(e) => setroles(e.target.value)}
//     className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-black"
//   >
//     <option value="">Select Role</option>
//     <option value="admin">Admin</option>
//     <option value="energy">Energy</option>
//     <option value="water">Water</option>
//     <option value="admin/hr">Admin/HR</option>
//   </select>
// </div>
//         <div className="flex justify-end gap-3 pt-4">
//           <button type="reset" className="rounded-xl bg-white/5 px-5 py-2 text-sm font-semibold text-slate-200 ring-1 ring-white/10 hover:bg-white/10">Cancel</button>
//           {/* <button onClick={(e) => handleInsert(e)} type="submit"  className="rounded-xl bg-[#F59E0B] px-5 py-2 text-sm font-semibold text-white hover:brightness-110">Submit</button> */}
//           <button 
//     onClick={handleInsert} 
//     type="submit"
//     className="rounded-xl bg-[#F59E0B] px-5 py-2 text-sm font-semibold text-white"
//   >
//     Submit
//   </button>
//         </div>
//       </form>
//     </section>

//     {/* table */}

//     <UserTable
//      setName={setName}
//   setEmail={setEmail}
//   setroles={setroles}
//   setPassword={setPassword}
//   setEditId={setEditId}
//     />

//     {editId && (
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
//         <div className="w-full max-w-xl rounded-xl bg-white shadow-2xl">
//           <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">Update User</h2>
//               <p className="text-sm text-slate-500">
//                 Edit the user details and save changes.
//               </p>
//             </div>
//             <button
//               type="button"
//               onClick={clearEdit}
//               className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
//             >
//               Close
//             </button>
//           </div>

//           <form className="space-y-4 p-5" onSubmit={handleUpdate}>
//             <div>
//               <label className="mb-2 block text-sm text-slate-600">Full Name</label>
//               <input
//                 value={Custname}
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/40"
//               />
//             </div>
//             <div>
//               <label className="mb-2 block text-sm text-slate-600">Email</label>
//               <input
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 type="email"
//                 className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/40"
//               />
//             </div>
//             <div>
//               <label className="mb-2 block text-sm text-slate-600">
//                 New Password
//               </label>
//               <input
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 type="password"
//                 placeholder="Leave empty if unchanged"
//                 className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/40"
//               />
//             </div>
//             <div>
//               <label className="mb-2 block text-sm text-slate-600">Role</label>
//               <select
//                 value={roles}
//                 onChange={(e) => setroles(e.target.value)}
//                 className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900"
//               >
//                 <option value="">Select Role</option>
//                 <option value="admin">Admin</option>
//                 <option value="energy">Energy</option>
//                 <option value="water">Water</option>
//                 <option value="admin/hr">Admin/HR</option>
//               </select>
//             </div>

//             <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
//               <button
//                 type="button"
//                 onClick={clearEdit}
//                 className="rounded-xl border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="rounded-xl bg-[#F59E0B] px-5 py-2 text-sm font-semibold text-white"
//               >
//                 Update
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     )}
//   </main>
// </>
   
//   );
// }

import { useState } from "react";

import axios from "./api";

import AdminSidebar from "./Dashboard";
import UserTable from "./userTable";

import { API_BASE_URL } from "/src/lib/apiConfig";

/* ==========================================================================
   ROLE OPTIONS
========================================================================== */

const ROLE_OPTIONS = [
  {
    value: "admin",
    label: "Admin",
  },
  {
    value: "energy",
    label: "Energy",
  },
  {
    value: "water",
    label: "Water",
  },
  {
    value: "admin/hr",
    label: "Admin/HR",
  },
  {
    value: "water_assessor",
    label: "Water Assessor",
  },
];

/* ==========================================================================
   HELPERS
========================================================================== */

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

export default function AdminForm() {
  const [Custname, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setroles] = useState("");
  const [password, setPassword] = useState("");

  const [editId, setEditId] = useState(null);

  const [submitting, setSubmitting] = useState(false);

  const [message, setMessage] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  /* ==========================================================================
     RESET FORM
  ========================================================================== */

  function resetForm() {
    setEditId(null);
    setName("");
    setEmail("");
    setPassword("");
    setroles("");
    setErrorMessage("");
  }

  /* ==========================================================================
     CREATE USER
  ========================================================================== */

  async function handleInsert(e) {
    e.preventDefault();

    if (submitting) {
      return;
    }

    setMessage("");
    setErrorMessage("");

    const name = Custname.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!name) {
      setErrorMessage("Full name is required.");
      return;
    }

    if (!cleanEmail) {
      setErrorMessage("Email is required.");
      return;
    }

    if (!password) {
      setErrorMessage("Password is required.");
      return;
    }

    if (!roles) {
      setErrorMessage("Role is required.");
      return;
    }

    setSubmitting(true);

    try {
      await axios.post(`${API_BASE_URL}/createAdmin`, {
        name,
        email: cleanEmail,
        role: roles,
        password,
      });

      setMessage("User created successfully.");

      resetForm();

      /*
       * Stay on this page.
       *
       * Admin should be able to create several users
       * without being redirected to the login page.
       */
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          "Unable to create user.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  }

  /* ==========================================================================
     UPDATE USER
  ========================================================================== */

  async function handleUpdate(e) {
    e.preventDefault();

    if (submitting || !editId) {
      return;
    }

    setMessage("");
    setErrorMessage("");

    const name = Custname.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!name) {
      setErrorMessage("Full name is required.");
      return;
    }

    if (!cleanEmail) {
      setErrorMessage("Email is required.");
      return;
    }

    if (!roles) {
      setErrorMessage("Role is required.");
      return;
    }

    const payload = {
      name,
      email: cleanEmail,
      role: roles,
    };

    /*
     * Only send password during update
     * when the administrator actually entered one.
     */

    if (password.trim()) {
      payload.password = password;
    }

    setSubmitting(true);

    try {
      await axios.put(
        `${API_BASE_URL}/users/${editId}`,
        payload,
      );

      setMessage("User updated successfully.");

      resetForm();
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          "Unable to update user.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  }

  /* ==========================================================================
     CLEAR EDIT
  ========================================================================== */

  function clearEdit() {
    resetForm();
  }

  /* ==========================================================================
     PAGE
  ========================================================================== */

  return (
    <>
      <AdminSidebar />

      <main className="min-h-screen bg-slate-50 px-4 py-24 md:ml-64">

        {/* ================================================================
            CREATE USER
        ================================================================ */}

        <section className="mx-auto w-full max-w-3xl">

          <div className="mb-6">

            <p className="text-sm font-semibold text-[#2FA8E1]">
              User Management
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Create User
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Create Ministry staff accounts and assign the appropriate system role.
            </p>
          </div>

          {/* SUCCESS */}

          {message && (
            <div
              className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
              role="status"
            >
              <p className="text-sm font-semibold text-emerald-700">
                {message}
              </p>
            </div>
          )}

          {/* ERROR */}

          {errorMessage && !editId && (
            <div
              className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4"
              role="alert"
            >
              <p className="text-sm font-semibold text-red-700">
                {errorMessage}
              </p>
            </div>
          )}

          {/* CREATE FORM */}

          <form
            onSubmit={handleInsert}
            className="space-y-6 rounded-2xl border border-white/10 bg-[#0a243c]/90 p-6 shadow-lg"
          >
            {/* NAME */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Full Name
              </label>

              <input
                value={Custname}
                onChange={(e) => setName(e.target.value)}
                required
                type="text"
                autoComplete="name"
                placeholder="Enter full name"
                className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-[#2FA8E1]/40"
              />
            </div>

            {/* EMAIL */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Email
              </label>

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type="email"
                autoComplete="email"
                placeholder="Enter email address"
                className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-[#2FA8E1]/40"
              />
            </div>

            {/* PASSWORD */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Password
              </label>

              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type="password"
                autoComplete="new-password"
                placeholder="Enter password"
                className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-[#2FA8E1]/40"
              />
            </div>

            {/* ROLE */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Role
              </label>

              <select
                value={roles}
                onChange={(e) => setroles(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[#2FA8E1]/40"
              >
                <option value="">
                  Select Role
                </option>

                {ROLE_OPTIONS.map((role) => (
                  <option
                    key={role.value}
                    value={role.value}
                  >
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            {/* ACTIONS */}

            <div className="flex justify-end gap-3 pt-4">

              <button
                type="button"
                onClick={resetForm}
                disabled={submitting}
                className="rounded-xl bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 ring-1 ring-white/10 hover:bg-white/10 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Creating..."
                  : "Create User"}
              </button>
            </div>
          </form>
        </section>

        {/* ================================================================
            USERS TABLE
        ================================================================ */}

        <UserTable
          setName={setName}
          setEmail={setEmail}
          setroles={setroles}
          setPassword={setPassword}
          setEditId={setEditId}
        />

        {/* ================================================================
            UPDATE USER MODAL
        ================================================================ */}

        {editId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">

            <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">

              {/* MODAL HEADER */}

              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Update User
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Edit the user details and save changes.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={clearEdit}
                  disabled={submitting}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Close
                </button>
              </div>

              {/* MODAL FORM */}

              <form
                className="space-y-4 p-5"
                onSubmit={handleUpdate}
              >

                {/* ERROR */}

                {errorMessage && (
                  <div
                    className="rounded-xl border border-red-200 bg-red-50 p-4"
                    role="alert"
                  >
                    <p className="text-sm font-semibold text-red-700">
                      {errorMessage}
                    </p>
                  </div>
                )}

                {/* NAME */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-600">
                    Full Name
                  </label>

                  <input
                    value={Custname}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/40"
                  />
                </div>

                {/* EMAIL */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-600">
                    Email
                  </label>

                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    type="email"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/40"
                  />
                </div>

                {/* PASSWORD */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-600">
                    New Password
                  </label>

                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    autoComplete="new-password"
                    placeholder="Leave empty if unchanged"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/40"
                  />

                  <p className="mt-1.5 text-xs text-slate-500">
                    Leave this field empty if you do not want to change the user's password.
                  </p>
                </div>

                {/* ROLE */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-600">
                    Role
                  </label>

                  <select
                    value={roles}
                    onChange={(e) => setroles(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900"
                  >
                    <option value="">
                      Select Role
                    </option>

                    {ROLE_OPTIONS.map((role) => (
                      <option
                        key={role.value}
                        value={role.value}
                      >
                        {role.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ACTIONS */}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                  <button
                    type="button"
                    onClick={clearEdit}
                    disabled={submitting}
                    className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Updating..."
                      : "Update User"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
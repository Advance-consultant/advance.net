// import {saveAuth} from '../../lib/auth';
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { API_BASE_URL } from "/src/lib/apiConfig";

// export default function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState(null);
//   const [loading,setLoading]=useState(false);
//   const navigate = useNavigate();

//   const API = API_BASE_URL;

//   const handleInsert = async (e) => {
//     e.preventDefault();
//     setError(null);
//     if(loading)return;
//     setLoading(true);
//     try {
//       const res = await axios.post(`${API}/customerLogin`, { email, password });

//       alert("Login successfully");

//       const { token, user } = res.data;
//       const userRole = (user?.role || "").toLowerCase(); // 👈 normalize

//       // console.log("ROLE FROM DB ==>", userRole);
//       // console.log("USER FROM DB ==>", user);

//       if (!userRole) {
//         throw new Error("User role not found");
//       }

//       // save auth
//       saveAuth({token,user,role:userRole});

//       // redirect based on role
//       if (userRole === "admin") {
//         navigate("/Dashboard", { replace: true });       // 👈 use same path as your Route
//       } else if (userRole === "user") {
//         navigate("/Dashboard", { replace: true });  // 👈 adjust name to your route
//       }else if(userRole === "energy"){
//              navigate("/Dashboard", { replace: true });  // 👈 adjust name to your route
//       }else if(userRole === "admin/hr"){
//         navigate("/Dashboard", { replace: true });
//       }else if (userRole === "water"){
// navigate("/Dashboard", { replace: true });
//       } else {
//         console.warn("Unknown role:", userRole);
//         setError("You are not allowed to access this system.");
//       }
//     } catch {
//       setError("Email or password is invalid");
//     } finally {setLoading(false);}
//   };

//   return (
//     <section className="mx-auto flex min-h-screen max-w-md items-center justify-center px-4">
//       <div className="w-full rounded-2xl border border-black bg-[#2FA8E1]/60 p-8 shadow-lg text-white">
//         <h1 className="mb-6 text-center text-2xl font-bold text-black">
//           Login
//         </h1>

//         <form className="space-y-6" onSubmit={handleInsert}>
//           <div>
//             <label className="mb-2 block text-sm text-black">Email</label>
//             <input
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               type="email"
//               placeholder="Enter your email"
//               className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 ring-1 ring-white/10"
//               required
//             />
//           </div>

//           <div>
//             <label className="mb-2 block text-sm text-black">
//               Password
//             </label>
//             <input
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               type="password"
//               placeholder="Enter your password"
//               className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-100 ring-1 ring-white/10"
//               required
//             />
//           </div>

//           <button
//             disabled={loading}
//             type="submit"
//             className="w-full rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:brightness-110"
//           >
//             {loading ? "Signing in..." : "Login"}
//           </button>

//           {error && (
//             <p className="mt-3 text-center text-sm text-rose-400">{error}</p>
//           )}
//         </form>
//       </div>
//     </section>
//   );
// }




import React, {
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
} from "react-router-dom";

import {
  saveAuth,
} from "../../lib/auth";

import {
  API_BASE_URL,
} from "/src/lib/apiConfig";

export default function AdminLogin() {
  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [error, setError] =
    useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const navigate =
    useNavigate();

  const handleInsert =
    async (e) => {
      e.preventDefault();

      if (loading) {
        return;
      }

      setError("");
      setLoading(true);

      try {
        const res =
          await axios.post(
            `${API_BASE_URL}/customerLogin`,
            {
              email:
                email.trim(),
              password,
            },
          );

        const {
          token,
          user,
        } = res.data;

        const userRole =
          String(
            user?.role || "",
          )
            .trim()
            .toLowerCase();

        if (
          !token ||
          !user ||
          !userRole
        ) {
          throw new Error(
            "Invalid login response",
          );
        }

        /*
        |--------------------------------------------------------------------------
        | ALLOWED SYSTEM ROLES
        |--------------------------------------------------------------------------
        */

        const allowedRoles = [
          "admin",
          "water",
          "energy",
          "admin/hr",
          "water_assessor",
        ];

        if (
          !allowedRoles.includes(
            userRole,
          )
        ) {
          setError(
            "You are not allowed to access this system.",
          );

          return;
        }

        /*
        |--------------------------------------------------------------------------
        | SAVE AUTHENTICATED SESSION
        |--------------------------------------------------------------------------
        */

        saveAuth({
          token,

          user,

          role:
            userRole,
        });

        /*
        |--------------------------------------------------------------------------
        | ROLE-BASED REDIRECT
        |--------------------------------------------------------------------------
        |
        | water_assessor gets a separate,
        | limited Assessment Portal.
        |
        */

        if (
          userRole ===
          "water_assessor"
        ) {
          navigate(
            "/water-assessment",
            {
              replace:
                true,
            },
          );

          return;
        }

        /*
         * Existing ministry administrative
         * roles continue to the Admin Portal.
         */
        navigate(
          "/Dashboard",
          {
            replace:
              true,
          },
        );
      } catch (err) {
        console.error(
          "Login error:",
          err,
        );

        setError(
          err.response?.data
            ?.message ||
            "Email or password is invalid",
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <section className="mx-auto flex min-h-screen max-w-md items-center justify-center px-4">
      <div className="w-full rounded-2xl border border-black bg-[#2FA8E1]/60 p-8 text-white shadow-lg">

        <h1 className="mb-2 text-center text-2xl font-bold text-black">
          Staff Login
        </h1>

        <p className="mb-6 text-center text-sm text-slate-800">
          Ministry of Energy & Water
          Resources — Jubaland
        </p>

        <form
          className="space-y-6"
          onSubmit={
            handleInsert
          }
        >
          <div>
            <label
              htmlFor="staff-email"
              className="mb-2 block text-sm font-medium text-black"
            >
              Email
            </label>

            <input
              id="staff-email"
              value={email}
              onChange={(
                e,
              ) =>
                setEmail(
                  e.target
                    .value,
                )
              }
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
              required
            />
          </div>

          <div>
            <label
              htmlFor="staff-password"
              className="mb-2 block text-sm font-medium text-black"
            >
              Password
            </label>

            <input
              id="staff-password"
              value={
                password
              }
              onChange={(
                e,
              ) =>
                setPassword(
                  e.target
                    .value,
                )
              }
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
              required
            />
          </div>

          <button
            disabled={
              loading
            }
            type="submit"
            className="w-full rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Signing in..."
              : "Login"}
          </button>

          {error && (
            <p
              className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm font-medium text-red-700"
              role="alert"
            >
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

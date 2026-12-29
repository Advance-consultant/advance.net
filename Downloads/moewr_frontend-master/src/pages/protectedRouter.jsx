// import { useEffect } from "react";
// import { Navigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import useAuth from "../lib/useAuth";
// import { clearAuth } from "../lib/auth";
// export default function ProtectedRouter({ children, allowedRoles }) {
//   const auth = useAuth();
//   const { t } = useTranslation("registry");
//   useEffect(() => {
//     if (!auth) clearAuth();
//   }, [auth]);
//   if (!auth) return <Navigate to="/AdminLogin" replace />;
//   if (allowedRoles && !allowedRoles.includes(auth.role))
//     return (
//       <main className="p-8" role="alert">
//         <h1 className="text-2xl font-bold">{t("denied")}</h1>
//         <a href="/Dashboard">{t("back")}</a>
//       </main>
//     );
//   return children;
// }

import {
  useEffect,
} from "react";

import {
  Navigate,
} from "react-router-dom";

import {
  useTranslation,
} from "react-i18next";

import useAuth from "../lib/useAuth";

import {
  clearAuth,
} from "../lib/auth";

export default function ProtectedRouter({
  children,
  allowedRoles,
}) {
  const auth =
    useAuth();

  const { t } =
    useTranslation(
      "registry",
    );

  useEffect(() => {
    if (!auth) {
      clearAuth();
    }
  }, [auth]);

  /*
  |--------------------------------------------------------------------------
  | NOT AUTHENTICATED
  |--------------------------------------------------------------------------
  */

  if (!auth) {
    return (
      <Navigate
        to="/AdminLogin"
        replace
      />
    );
  }

  /*
  |--------------------------------------------------------------------------
  | ROLE CHECK
  |--------------------------------------------------------------------------
  */

  if (
    allowedRoles &&
    !allowedRoles.includes(
      auth.role,
    )
  ) {
    /*
     * water_assessor should never be sent
     * back into the full Admin Dashboard.
     */
    const backPath =
      auth.role ===
      "water_assessor"
        ? "/water-assessment"
        : "/Dashboard";

    return (
      <main
        className="flex min-h-screen items-center justify-center bg-slate-50 p-6"
        role="alert"
      >
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl">
            !
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            {t(
              "denied",
              {
                defaultValue:
                  "Access Denied",
              },
            )}
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Your account does not have
            permission to access this
            page.
          </p>

          <a
            href={
              backPath
            }
            className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
          >
            {t(
              "back",
              {
                defaultValue:
                  "Back",
              },
            )}
          </a>
        </div>
      </main>
    );
  }

  return children;
}
// import { useEffect, useRef, useState } from "react";
// import { NavLink, useLocation } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// export default function RegistryNavigation({ role, onLinkClick }) {
//   const { t } = useTranslation("registry");
//   const { pathname } = useLocation();
//   const [open, setOpen] = useState(true);
//   const active = useRef(null);
//   useEffect(() => {
//     if (pathname.startsWith("/water-registry")) {
//       setOpen(true);
//       active.current?.scrollIntoView?.({ block: "nearest" });
//     }
//   }, [pathname]);
//   if (!["admin", "water"].includes(role)) return null;
//   return (
//     <div
//       role="group"
//       aria-label={t("registryGroup")}
//       className="mt-3 border-t border-white/30 pt-2"
//     >
//       <button
//         type="button"
//         aria-expanded={open}
//         onClick={() => setOpen((v) => !v)}
//         className="w-full px-3 py-2 text-left text-xs font-bold uppercase tracking-wide text-white"
//       >
//         {t("registryGroup")} <span aria-hidden="true">{open ? "−" : "+"}</span>
//       </button>
//       {open && (
//         <div className="space-y-1">
//           {[
//             ["", "dashboard"],
//             ["water-points", "points"],
//             ["water-points/new", "newPoint"],
//             ["boreholes", "boreholes"],
//             ["shallow-wells", "shallowWells"],
//             ["gis", "gis"],
//             ["reports", "reportMenu"],
//             ["assessments", "assessmentMenu"],
//             ...(role === "admin" ? [["regions", "regions"]] : []),
//           ].map(([path, label]) => (
//             <NavLink
//               end
//               key={path}
//               to={"/water-registry" + (path ? "/" + path : "")}
//               onClick={onLinkClick}
//               ref={
//                 pathname === "/water-registry" + (path ? "/" + path : "")
//                   ? active
//                   : null
//               }
//               className={({ isActive }) =>
//                 "block rounded-lg px-3 py-2 text-sm whitespace-normal break-words " +
//                 (isActive
//                   ? "bg-white text-sky-900 font-bold"
//                   : "text-white hover:bg-white/15")
//               }
//             >
//               {t(label)}
//             </NavLink>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function RegistryNavigation({ role, onLinkClick }) {
  const { t } = useTranslation("registry");
  const { pathname } = useLocation();

  const [open, setOpen] = useState(true);
  const active = useRef(null);

  useEffect(() => {
    if (pathname.startsWith("/water-registry")) {
      setOpen(true);

      active.current?.scrollIntoView?.({
        block: "nearest",
      });
    }
  }, [pathname]);

  if (!["admin", "water"].includes(role)) {
    return null;
  }

  const links = [
    ["", "dashboard"],

    ["water-points", "points"],
    ["water-points/new", "newPoint"],

    ["boreholes", "boreholes"],
    ["shallow-wells", "shallowWells"],
    ["barkads", "barkads"],
    ["water-pans", "waterPans"],
    ["water-kiosks", "waterKiosks"],

    ["gis", "gis"],
    ["reports", "reportMenu"],
    ["assessments", "assessmentMenu"],

    ...(role === "admin"
      ? [["regions", "regions"]]
      : []),
  ];

  return (
    <div
      role="group"
      aria-label={t("registryGroup")}
      className="mt-3 border-t border-white/30 pt-2"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="w-full px-3 py-2 text-left text-xs font-bold uppercase tracking-wide text-white"
      >
        {t("registryGroup")}{" "}
        <span aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="space-y-1">
          {links.map(([path, label]) => {
            const url =
              "/water-registry" +
              (path ? "/" + path : "");

            return (
              <NavLink
                end
                key={path}
                to={url}
                onClick={onLinkClick}
                ref={
                  pathname === url
                    ? active
                    : null
                }
                className={({ isActive }) =>
                  "block rounded-lg px-3 py-2 text-sm whitespace-normal break-words " +
                  (isActive
                    ? "bg-white text-sky-900 font-bold"
                    : "text-white hover:bg-white/15")
                }
              >
                {t(label)}
              </NavLink>
            );
          })}
        </div>
      )}
    </div>
  );
}
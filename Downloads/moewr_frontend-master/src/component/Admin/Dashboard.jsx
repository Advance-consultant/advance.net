// import { useCallback, useState } from "react";
// import { Navigate, NavLink, useNavigate } from "react-router-dom";

// import useAuth from "../../lib/useAuth";
// import { clearAuth } from "../../lib/auth";
// import { useTranslation } from "react-i18next";

// import RegistryNavigation from "../../registry/RegistryNavigation";

// const sections = [
//   {
//     key: "water",
//     title: "Water",
//     icon: "fa-droplet",
//     roles: ["admin", "water"],
//     links: [
//       ["Water Projects", "/WaterProjectTable", "fa-droplet"],
//       ["Add Water Project", "/WaterProjectForm", "fa-plus"],
//       ["Water Achievements", "/WaterAchievementsTable", "fa-trophy"],
//       ["Add Water Achievement", "/WaterAchievementForm", "fa-plus"],
//       ["Water Photos", "/WaterProjectPhotosTable", "fa-image"],
//       ["Add Water Photos", "/WaterProjectPhotosForm", "fa-plus"],
//     ],
//   },
//   {
//     key: "energy",
//     title: "Energy",
//     icon: "fa-bolt",
//     roles: ["admin", "energy"],
//     links: [
//       ["Energy Projects", "/EnergyProjectTable", "fa-bolt"],
//       ["Add Energy Project", "/energyProjectForm", "fa-plus"],
//       ["Energy Achievements", "/EnergyAchievementsTable", "fa-award"],
//       ["Add Energy Achievement", "/EnergyAchievementForm", "fa-plus"],
//       ["Energy Photos", "/EnergyProjectPhotosTable", "fa-image"],
//       ["Add Energy Photos", "/EnergyProjectPhotosForm", "fa-plus"],
//     ],
//   },
//   {
//     key: "content",
//     title: "Content",
//     icon: "fa-newspaper",
//     roles: ["admin", "admin/hr", "energy", "water"],
//     links: [
//       ["Assessments", "/AssessmentDashsPost", "fa-file-lines"],
//       ["Add Document", "/DocumentManagerForm", "fa-plus"],
//       ["Events", "/EventTable", "fa-calendar-days"],
//       ["Add Event", "/EventCreateForm", "fa-plus"],
//       ["Summary Form", "/AchievementsumaryForm", "fa-chart-simple"],
//     ],
//   },
//   {
//     key: "operations",
//     title: "Operations",
//     icon: "fa-boxes-stacked",
//     roles: ["admin", "admin/hr"],
//     links: [
//       ["Warehouse", "/InventoryTable", "fa-warehouse"],
//       ["Add Inventory", "/InventoryCreateForm", "fa-plus"],
//       ["Assets", "/AssetTable", "fa-box"],
//       ["Add Asset", "/AssetForm", "fa-plus"],
//       ["Activity Analytics", "/ActivityAnalytics", "fa-chart-line"],
//       ["Add Activity", "/ActivityForm", "fa-plus"],
//     ],
//   },
//   {
//     key: "hr",
//     title: "HR",
//     icon: "fa-users",
//     roles: ["admin", "admin/hr", "energy"],
//     links: [
//       ["Attendance", "/AttendanceDashboard", "fa-clock"],
//       ["Attendance Form", "/attendance", "fa-clipboard-check"],
//       ["Fingerprint Screen", "/screen", "fa-fingerprint"],
//       ["Users", "/AdminForm", "fa-user-gear"],
//     ],
//   },
// ];

// function canSee(role, section) {
//   return section.roles.includes(role);
// }

// function MenuLink({ to, icon, children, onClick }) {
//   const { t } = useTranslation("registry");
//   return (
//     <NavLink
//       to={to}
//       onClick={onClick}
//       className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white"
//     >
//       <i className={`fa-solid ${icon} w-4 text-center text-sm`} />
//       <span className="truncate">
//         {children === "registryLink" ? t("title") : children}
//       </span>
//     </NavLink>
//   );
// }

// function SidebarSection({ section, open, onToggle, onLinkClick, role }) {
//   const { t } = useTranslation("registry");
//   return (
//     <div className="rounded-xl border border-white/10 bg-white/[0.04]">
//       <button
//         type="button"
//         aria-expanded={open}
//         onClick={onToggle}
//         className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm font-semibold text-white"
//       >
//         <span className="flex min-w-0 items-center gap-3">
//           <i className={`fa-solid ${section.icon} w-4 text-center`} />
//           <span className="truncate">{section.title}</span>
//         </span>
//         <i
//           className={`fa-solid fa-chevron-down text-xs transition ${
//             open ? "rotate-180" : ""
//           }`}
//         />
//       </button>

//       {open && (
//         <div className="space-y-1 border-t border-white/10 p-1.5">
//           {section.key === "water" && (
//             <p className="px-3 py-2 text-xs font-bold uppercase tracking-wide">
//               {t("projectGroup")}
//             </p>
//           )}
//           {section.links.map(([label, to, icon]) => (
//             <MenuLink
//               key={`${section.key}-${to}`}
//               to={to}
//               icon={icon}
//               onClick={onLinkClick}
//             >
//               {label}
//             </MenuLink>
//           ))}
//           {section.key === "water" && (
//             <RegistryNavigation role={role} onLinkClick={onLinkClick} />
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default function AdminSidebar({ compact = false, headerTools }) {
//   const [open, setOpen] = useState(false);
//   const [openSections, setOpenSections] = useState({
//     water: true,
//     energy: true,
//     content: true,
//     operations: false,
//     hr: false,
//   });
//   const navigate = useNavigate();

//   const admin = useAuth();
//   const role = admin?.role || "";
//   const isAdmin = role === "admin";
//   const handleLogOut = useCallback(() => {
//     clearAuth();
//     navigate("/AdminLogin", { replace: true });
//   }, [navigate]);
//   const visibleSections = sections
//     .filter((section) => canSee(role, section))
//     .map((section) => ({
//       ...section,
//       links: section.links.filter(([, to]) => to !== "/AdminForm" || isAdmin),
//     }));

//   const toggleSection = (key) => {
//     setOpenSections((current) => ({ ...current, [key]: !current[key] }));
//   };

//   const closeMobileMenu = () => setOpen(false);
//   if (!admin) return <Navigate to="/AdminLogin" replace />;

//   return (
//     <div
//       className={`${compact ? "registry-admin-chrome" : "min-h-screen"} bg-slate-50 text-slate-800`}
//     >
//       <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
//         <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={() => setOpen((s) => !s)}
//               className="inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-white text-[var(--ink,#002B5C)] hover:bg-slate-50 md:hidden"
//               aria-label="Toggle sidebar"
//               aria-expanded={open}
//             >
//               <i className="fa-solid fa-bars" />
//             </button>
//             <div className="hidden h-10 w-10 place-items-center rounded-xl bg-[#2FA8E1] font-bold text-white shadow-sm md:grid">
//               ME
//             </div>
//             <div className="leading-tight">
//               <p className="text-xs text-slate-500">
//                 Ministry of Energy & Water Resources - Jubaland
//               </p>
//               <h1 className="text-sm font-semibold text-[var(--ink,#002B5C)]">
//                 Admin Portal
//               </h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             {headerTools}
//             <div className="registry-account flex h-10 items-center gap-2 rounded-xl border bg-white px-3">
//               <span className="hidden text-sm font-medium md:inline">
//                 {admin?.user?.name || "Admin"}
//               </span>
//               <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
//                 {role || "user"}
//               </span>
//             </div>
//             <button
//               onClick={handleLogOut}
//               type="button"
//               className="rounded-xl bg-[#2FA8E1] px-4 py-2 text-white hover:bg-[#0A7FB8]"
//             >
//               Logout
//             </button>
//           </div>
//         </div>
//       </header>

//       <aside
//         data-open={open}
//         className={`fixed left-0 top-16 z-30 flex h-[calc(100vh-4rem)] w-64 flex-col bg-[#2FA8E1] text-white shadow-xl transition-transform duration-300 md:top-0 md:h-screen md:translate-x-0 ${
//           open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
//         }`}
//       >
//         <div className="hidden h-16 shrink-0 items-center justify-center bg-[#0A7FB8] text-lg font-semibold tracking-wide md:flex">
//           Menu
//         </div>

//         <nav className="flex-1 min-h-0 overflow-x-hidden overflow-y-auto px-3 py-4 [scrollbar-width:thin]">
//           <div className="space-y-2">
//             {/* {isAdmin && (
//               <MenuLink
//                 to="/DashboardCards"
//                 icon="fa-house"
//                 onClick={closeMobileMenu}
//               >
//                 Dashboard
//               </MenuLink>
//             )} */}
//             {isAdmin && (
//   <>
//     <MenuLink
//       to="/DashboardCards"
//       icon="fa-house"
//       onClick={closeMobileMenu}
//     >
//       Dashboard
//     </MenuLink>

//     <MenuLink
//       to="/WebsiteAnalytics"
//       icon="fa-chart-line"
//       onClick={closeMobileMenu}
//     >
//       Website Analytics
//     </MenuLink>
//   </>
// )}

//             {visibleSections.map((section) => (
//               <SidebarSection
//                 key={section.key}
//                 section={section}
//                 role={role}
//                 open={!!openSections[section.key]}
//                 onToggle={() => toggleSection(section.key)}
//                 onLinkClick={closeMobileMenu}
//               />
//             ))}
//           </div>
//         </nav>

//         <div className="shrink-0 border-t border-white/15 p-3">
//           <button
//             type="button"
//             className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-white/10"
//           >
//             <i className="fa-solid fa-gear w-4 text-center" />
//             <span>Settings</span>
//           </button>
//         </div>
//       </aside>
//     </div>
//   );
// }



import { useCallback, useState } from "react";
import {
  Navigate,
  NavLink,
  useNavigate,
} from "react-router-dom";

import useAuth from "../../lib/useAuth";
import { clearAuth } from "../../lib/auth";
import { useTranslation } from "react-i18next";

import RegistryNavigation from "../../registry/RegistryNavigation";

/* ==========================================================================
   SIDEBAR SECTIONS
========================================================================== */

const sections = [
  {
    key: "water",
    title: "Water",
    icon: "fa-droplet",
    roles: ["admin", "water"],

    links: [
      [
        "Water Projects",
        "/WaterProjectTable",
        "fa-droplet",
      ],
      [
        "Add Water Project",
        "/WaterProjectForm",
        "fa-plus",
      ],
      [
        "Water Achievements",
        "/WaterAchievementsTable",
        "fa-trophy",
      ],
      [
        "Add Water Achievement",
        "/WaterAchievementForm",
        "fa-plus",
      ],
      [
        "Water Photos",
        "/WaterProjectPhotosTable",
        "fa-image",
      ],
      [
        "Add Water Photos",
        "/WaterProjectPhotosForm",
        "fa-plus",
      ],
    ],
  },

  {
    key: "energy",
    title: "Energy",
    icon: "fa-bolt",
    roles: ["admin", "energy"],

    links: [
      [
        "Energy Projects",
        "/EnergyProjectTable",
        "fa-bolt",
      ],
      [
        "Add Energy Project",
        "/energyProjectForm",
        "fa-plus",
      ],
      [
        "Energy Achievements",
        "/EnergyAchievementsTable",
        "fa-award",
      ],
      [
        "Add Energy Achievement",
        "/EnergyAchievementForm",
        "fa-plus",
      ],
      [
        "Energy Photos",
        "/EnergyProjectPhotosTable",
        "fa-image",
      ],
      [
        "Add Energy Photos",
        "/EnergyProjectPhotosForm",
        "fa-plus",
      ],
    ],
  },

  {
    key: "content",
    title: "Content",
    icon: "fa-newspaper",
    roles: [
      "admin",
      "admin/hr",
      "energy",
      "water",
    ],

    links: [
      [
        "Assessments",
        "/AssessmentDashsPost",
        "fa-file-lines",
      ],
      [
        "Add Document",
        "/DocumentManagerForm",
        "fa-plus",
      ],
      [
        "Events",
        "/EventTable",
        "fa-calendar-days",
      ],
      [
        "Add Event",
        "/EventCreateForm",
        "fa-plus",
      ],
      [
        "Summary Form",
        "/AchievementsumaryForm",
        "fa-chart-simple",
      ],
    ],
  },

  {
    key: "operations",
    title: "Operations",
    icon: "fa-boxes-stacked",
    roles: [
      "admin",
      "admin/hr",
    ],

    links: [
      [
        "Warehouse",
        "/InventoryTable",
        "fa-warehouse",
      ],
      [
        "Add Inventory",
        "/InventoryCreateForm",
        "fa-plus",
      ],
      [
        "Assets",
        "/AssetTable",
        "fa-box",
      ],
      [
        "Add Asset",
        "/AssetForm",
        "fa-plus",
      ],
      [
        "Activity Analytics",
        "/ActivityAnalytics",
        "fa-chart-line",
      ],
      [
        "Add Activity",
        "/ActivityForm",
        "fa-plus",
      ],
    ],
  },

  {
    key: "hr",
    title: "HR",
    icon: "fa-users",
    roles: [
      "admin",
      "admin/hr",
      "energy",
    ],

    links: [
      [
        "Attendance",
        "/AttendanceDashboard",
        "fa-clock",
      ],
      [
        "Attendance Form",
        "/attendance",
        "fa-clipboard-check",
      ],
      [
        "Fingerprint Screen",
        "/screen",
        "fa-fingerprint",
      ],
      [
        "Users",
        "/AdminForm",
        "fa-user-gear",
      ],
    ],
  },
];

/* ==========================================================================
   WATER ASSESSMENT LINKS
========================================================================== */

const WATER_ASSESSMENT_LINKS = [
  [
    "Assessment Dashboard",
    "/water-assessment",
    "fa-chart-pie",
  ],

  [
    "Water Sources",
    "/water-assessment/sources",
    "fa-water",
  ],

  [
    "My Assessments",
    "/water-assessment/mine",
    "fa-clipboard-check",
  ],

  [
    "Assessment Reports",
    "/water-assessment/reports",
    "fa-chart-column",
  ],
];

/* ==========================================================================
   PERMISSIONS
========================================================================== */

function canSee(
  role,
  section,
) {
  return section.roles.includes(
    role,
  );
}

/* ==========================================================================
   MENU LINK
========================================================================== */

function MenuLink({
  to,
  icon,
  children,
  onClick,
}) {
  const { t } =
    useTranslation(
      "registry",
    );

  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({
        isActive,
      }) =>
        `flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
          isActive
            ? "bg-white/20 text-white"
            : "text-white/90 hover:bg-white/10 hover:text-white"
        }`
      }
    >
      <i
        className={`fa-solid ${icon} w-4 text-center text-sm`}
      />

      <span className="truncate">
        {children ===
        "registryLink"
          ? t("title")
          : children}
      </span>
    </NavLink>
  );
}

/* ==========================================================================
   MENU GROUP TITLE
========================================================================== */

function MenuGroupTitle({
  children,
}) {
  return (
    <div className="px-3 pb-1 pt-3">
      <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white/60">
        {children}
      </p>
    </div>
  );
}

/* ==========================================================================
   WATER ASSESSMENT NAVIGATION
========================================================================== */

function WaterAssessmentNavigation({
  role,
  onLinkClick,
}) {
  /*
   * This component only appears in the
   * Admin Portal for admin/water users.
   *
   * Assessment Reports are intentionally
   * limited to admin and water.
   */

  if (
    ![
      "admin",
      "water",
    ].includes(role)
  ) {
    return null;
  }

  return (
    <>
      <MenuGroupTitle>
        Water Assessments
      </MenuGroupTitle>

      <div className="space-y-1">
        {WATER_ASSESSMENT_LINKS.map(
          ([
            label,
            to,
            icon,
          ]) => (
            <MenuLink
              key={to}
              to={to}
              icon={icon}
              onClick={
                onLinkClick
              }
            >
              {label}
            </MenuLink>
          ),
        )}
      </div>
    </>
  );
}

/* ==========================================================================
   SIDEBAR SECTION
========================================================================== */

function SidebarSection({
  section,
  open,
  onToggle,
  onLinkClick,
  role,
}) {
  const { t } =
    useTranslation(
      "registry",
    );

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04]">

      {/* SECTION BUTTON */}

      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm font-semibold text-white"
      >
        <span className="flex min-w-0 items-center gap-3">

          <i
            className={`fa-solid ${section.icon} w-4 text-center`}
          />

          <span className="truncate">
            {section.title}
          </span>
        </span>

        <i
          className={`fa-solid fa-chevron-down text-xs transition ${
            open
              ? "rotate-180"
              : ""
          }`}
        />
      </button>

      {/* SECTION CONTENT */}

      {open && (
        <div className="space-y-1 border-t border-white/10 p-1.5">

          {/* WATER PROJECTS GROUP */}

          {section.key ===
            "water" && (
            <MenuGroupTitle>
              {t(
                "projectGroup",
              )}
            </MenuGroupTitle>
          )}

          {/* NORMAL LINKS */}

          {section.links.map(
            ([
              label,
              to,
              icon,
            ]) => (
              <MenuLink
                key={`${section.key}-${to}`}
                to={to}
                icon={icon}
                onClick={
                  onLinkClick
                }
              >
                {label}
              </MenuLink>
            ),
          )}

          {/* ==============================================================
              WATER SOURCE REGISTRY
          ============================================================== */}

          {section.key ===
            "water" && (
            <>
              <div className="my-2 border-t border-white/10" />

              <MenuGroupTitle>
                Water Source Registry
              </MenuGroupTitle>

              <RegistryNavigation
                role={role}
                onLinkClick={
                  onLinkClick
                }
              />
            </>
          )}

          {/* ==============================================================
              WATER ASSESSMENTS
          ============================================================== */}

          {section.key ===
            "water" && (
            <>
              <div className="my-2 border-t border-white/10" />

              <WaterAssessmentNavigation
                role={role}
                onLinkClick={
                  onLinkClick
                }
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   ADMIN SIDEBAR
========================================================================== */

export default function AdminSidebar({
  compact = false,
  headerTools,
}) {
  const [
    open,
    setOpen,
  ] = useState(false);

  const [
    openSections,
    setOpenSections,
  ] = useState({
    water: true,
    energy: true,
    content: true,
    operations: false,
    hr: false,
  });

  const navigate =
    useNavigate();

  const admin =
    useAuth();

  const role =
    admin?.role || "";

  const isAdmin =
    role === "admin";

  /* ==========================================================================
     LOGOUT
  ========================================================================== */

  const handleLogOut =
    useCallback(() => {
      clearAuth();

      navigate(
        "/AdminLogin",
        {
          replace: true,
        },
      );
    }, [navigate]);

  /* ==========================================================================
     VISIBLE SECTIONS
  ========================================================================== */

  const visibleSections =
    sections
      .filter((section) =>
        canSee(
          role,
          section,
        ),
      )
      .map(
        (section) => ({
          ...section,

          links:
            section.links.filter(
              ([, to]) =>
                to !==
                  "/AdminForm" ||
                isAdmin,
            ),
        }),
      );

  /* ==========================================================================
     TOGGLE
  ========================================================================== */

  const toggleSection = (
    key,
  ) => {
    setOpenSections(
      (current) => ({
        ...current,

        [key]:
          !current[key],
      }),
    );
  };

  const closeMobileMenu =
    () => setOpen(false);

  /* ==========================================================================
     AUTH
  ========================================================================== */

  if (!admin) {
    return (
      <Navigate
        to="/AdminLogin"
        replace
      />
    );
  }

  /* ==========================================================================
     UI
  ========================================================================== */

  return (
    <div
      className={`${
        compact
          ? "registry-admin-chrome"
          : "min-h-screen"
      } bg-slate-50 text-slate-800`}
    >

      {/* ================================================================
          HEADER
      ================================================================ */}

      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

          {/* LEFT */}

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() =>
                setOpen(
                  (state) =>
                    !state,
                )
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-white text-[var(--ink,#002B5C)] hover:bg-slate-50 md:hidden"
              aria-label="Toggle sidebar"
              aria-expanded={open}
            >
              <i className="fa-solid fa-bars" />
            </button>

            <div className="hidden h-10 w-10 place-items-center rounded-xl bg-[#2FA8E1] font-bold text-white shadow-sm md:grid">
              ME
            </div>

            <div className="leading-tight">

              <p className="text-xs text-slate-500">
                Ministry of Energy & Water Resources - Jubaland
              </p>

              <h1 className="text-sm font-semibold text-[var(--ink,#002B5C)]">
                Admin Portal
              </h1>
            </div>
          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-2">

            {headerTools}

            <div className="registry-account flex h-10 items-center gap-2 rounded-xl border bg-white px-3">

              <span className="hidden text-sm font-medium md:inline">
                {admin?.user
                  ?.name ||
                  "Admin"}
              </span>

              <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
                {role ||
                  "user"}
              </span>
            </div>

            <button
              onClick={
                handleLogOut
              }
              type="button"
              className="rounded-xl bg-[#2FA8E1] px-4 py-2 text-white hover:bg-[#0A7FB8]"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          SIDEBAR
      ================================================================ */}

      <aside
        data-open={open}
        className={`fixed left-0 top-16 z-30 flex h-[calc(100vh-4rem)] w-64 flex-col bg-[#2FA8E1] text-white shadow-xl transition-transform duration-300 md:top-0 md:h-screen md:translate-x-0 ${
          open
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >

        {/* DESKTOP MENU TITLE */}

        <div className="hidden h-16 shrink-0 items-center justify-center bg-[#0A7FB8] text-lg font-semibold tracking-wide md:flex">
          Menu
        </div>

        {/* NAVIGATION */}

        <nav className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-3 py-4 [scrollbar-width:thin]">

          <div className="space-y-2">

            {/* ADMIN DASHBOARD */}

            {isAdmin && (
              <>
                <MenuLink
                  to="/DashboardCards"
                  icon="fa-house"
                  onClick={
                    closeMobileMenu
                  }
                >
                  Dashboard
                </MenuLink>

                <MenuLink
                  to="/WebsiteAnalytics"
                  icon="fa-chart-line"
                  onClick={
                    closeMobileMenu
                  }
                >
                  Website Analytics
                </MenuLink>
              </>
            )}

            {/* SECTIONS */}

            {visibleSections.map(
              (section) => (
                <SidebarSection
                  key={
                    section.key
                  }
                  section={
                    section
                  }
                  role={role}
                  open={
                    !!openSections[
                      section.key
                    ]
                  }
                  onToggle={() =>
                    toggleSection(
                      section.key,
                    )
                  }
                  onLinkClick={
                    closeMobileMenu
                  }
                />
              ),
            )}
          </div>
        </nav>

        {/* ================================================================
            FOOTER
        ================================================================ */}

        <div className="shrink-0 border-t border-white/15 p-3">

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-white/10"
          >
            <i className="fa-solid fa-gear w-4 text-center" />

            <span>
              Settings
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
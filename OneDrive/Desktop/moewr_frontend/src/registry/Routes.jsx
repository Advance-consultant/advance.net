// import lazyRegistry from "./lazyRegistry";
// import { Route, Routes } from "react-router-dom";
// import ProtectedRouter from "../pages/protectedRouter";
// import RegistryLayout from "./Layout";
// import { EmptyState } from "./ui";
// import Summary from "./Summary";
// const Points = lazyRegistry(() => import("./Points"));
// const PointForm = lazyRegistry(() => import("./PointForm"));
// const Details = lazyRegistry(() => import("./Details"));
// const GIS = lazyRegistry(() => import("./GIS"));
// const Regions = lazyRegistry(() => import("./Regions"));
// export default function RegistryRoutes() {
//   return (
//     <ProtectedRouter allowedRoles={["admin", "water"]}>
//       <Routes>
//         <Route element={<RegistryLayout />}>
//           <Route index element={<Summary />} />
//           <Route path="water-points" element={<Points key="all" />} />
//           <Route
//             path="boreholes"
//             element={<Points key="boreholes" sourceType="BOREHOLE" />}
//           />
//           <Route
//             path="shallow-wells"
//             element={<Points key="shallow" sourceType="SHALLOW_WELL" />}
//           />
//           <Route
//             path="assessments"
//             element={<Points key="assessments" assessments />}
//           />
//           <Route path="water-points/new" element={<PointForm />} />
//           <Route path="water-points/:id" element={<Details />} />
//           <Route path="water-points/:id/edit" element={<PointForm />} />
//           <Route path="gis" element={<GIS />} />
//           <Route path="reports" element={<Summary reports />} />
//           <Route
//             path="regions"
//             element={
//               <ProtectedRouter allowedRoles={["admin"]}>
//                 <Regions />
//               </ProtectedRouter>
//             }
//           />
//           <Route path="*" element={<EmptyState />} />
//         </Route>
//       </Routes>
//     </ProtectedRouter>
//   );
// }

import lazyRegistry from "./lazyRegistry";
import { Route, Routes } from "react-router-dom";
import ProtectedRouter from "../pages/protectedRouter";
import RegistryLayout from "./Layout";
import { EmptyState } from "./ui";
import Summary from "./Summary";

const Points = lazyRegistry(() => import("./Points"));
const PointForm = lazyRegistry(() => import("./PointForm"));
const Details = lazyRegistry(() => import("./Details"));
const GIS = lazyRegistry(() => import("./GIS"));
const Regions = lazyRegistry(() => import("./Regions"));

export default function RegistryRoutes() {
  return (
    <ProtectedRouter allowedRoles={["admin", "water"]}>
      <Routes>
        <Route element={<RegistryLayout />}>
          {/* Registry Dashboard */}
          <Route index element={<Summary />} />

          {/* All Water Points */}
          <Route
            path="water-points"
            element={<Points key="all" />}
          />

          {/* Water Source Types */}
          <Route
            path="boreholes"
            element={
              <Points
                key="boreholes"
                sourceType="BOREHOLE"
              />
            }
          />

          <Route
            path="shallow-wells"
            element={
              <Points
                key="shallow-wells"
                sourceType="SHALLOW_WELL"
              />
            }
          />

          <Route
            path="barkads"
            element={
              <Points
                key="barkads"
                sourceType="BARKAD"
              />
            }
          />

          <Route
            path="water-pans"
            element={
              <Points
                key="water-pans"
                sourceType="WATER_PAN"
              />
            }
          />

          <Route
            path="water-kiosks"
            element={
              <Points
                key="water-kiosks"
                sourceType="WATER_KIOSK"
              />
            }
          />

          {/* Assessments */}
          <Route
            path="assessments"
            element={
              <Points
                key="assessments"
                assessments
              />
            }
          />

          {/* Water Point Create / Details / Edit */}
          <Route
            path="water-points/new"
            element={<PointForm />}
          />

          <Route
            path="water-points/:id"
            element={<Details />}
          />

          <Route
            path="water-points/:id/edit"
            element={<PointForm />}
          />

          {/* GIS */}
          <Route
            path="gis"
            element={<GIS />}
          />

          {/* Reports */}
          <Route
            path="reports"
            element={<Summary reports />}
          />

          {/* Region / District Management - Admin Only */}
          <Route
            path="regions"
            element={
              <ProtectedRouter allowedRoles={["admin"]}>
                <Regions />
              </ProtectedRouter>
            }
          />

          {/* Unknown Registry Route */}
          <Route
            path="*"
            element={<EmptyState />}
          />
        </Route>
      </Routes>
    </ProtectedRouter>
  );
}
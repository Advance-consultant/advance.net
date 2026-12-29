// import RegistryRoutes from './registry/Routes';
// import WaterOverview from './publicWater/WaterOverview';
// import WaterDirectory from './publicWater/WaterDirectory';
// import WaterPointDetail from './publicWater/WaterPointDetail';
// import MoewrFooter from './pages/footer';

// import { Route, Routes } from "react-router-dom";
// import Dashboard from "./component/home";
// import Ministry from "./component/about/ministry";
// import Minister from "./component/about/ministers";
// import Water from "./component/department/water";
// import Energy from "./component/department/Energy";
// import AdminFinace from "./component/department/adminFinanace";
// import PlanningPolicy from "./component/department/policy&planning";
// import EnergyProject from "./component/projects/energy";
// import Home from "./component/home";
// import AdminSidebar from "./component/Admin/Dashboard";
// import EnergyProjectFormUI from "./component/Admin/energyProject/energyProjectForm";
// import SingalProjectsEnergy from "./component/Admin/energyProject/energyProjectDetailts";
// import ProjectAchievementForm from "./component/Admin/acheivments";
// import TenderProgressCardUI from "./component/Admin/readAcheivments";
// import AdminForm from "./component/Admin/AdminForm";
// import AdminLogin from "./component/Admin/AdminLogin";
// import ProtectedRouter from "./pages/protectedRouter";
// import Header from "./pages/header";
// import WaterProject from "./component/projects/waterProjects";
// import WaterProjectFormUI from "./component/Admin/waterProject/waterProjectForm";
// import SingalProjectsWater from "./component/Admin/waterProject/waterProjectDetails";
// import WaterAchievementForm from "./component/Admin/waterProject/waterAchievments";

// import SingalProjectsEvent from "./component/Event/EventProjectDetails";
// import WaterAchievementsTable from "./component/Admin/waterProject/waterAchievmetTable";
// import EnergyProjectTable from "./component/Admin/energyProject/EnergyprojectTable";
// import EnergyProjectUpdate from "./component/Admin/energyProject/EnergyprojectUpdate";
// import WaterProjectTable from "./component/Admin/waterProject/waterProjectTable";
// import WaterProjectUpdate from "./component/Admin/waterProject/waterProjectUpdate";
// import DashboardCards from "./component/Admin/home";
// import WaterAchievementUpdate from "./component/Admin/waterProject/waterAcievUpdateForm";
// import EnergyAchievementsTable from "./component/Admin/energyProject/EnergyAchievTable";
// import EnergyAchievementForm from "./component/Admin/energyProject/EnergyAchievForm";
// import EnergyAchievementUpdate from "./component/Admin/energyProject/EnergyAchievUpdateForm";
// import Eventproject from "./component/Event/eventPost";
// import EventCreateForm from "./component/Event/EventForm";
// import EventTable from "./component/Event/EventTable";
// import EventUpdateForm from "./component/Event/EventUpdateForm";
// import AssessmentsPost from "./component/Assessments/assesmentPost";
// import DocumentManagerForm from "./component/Assessments/assessmentForm";
// import AssessmentDashsPost from "./component/Assessments/assessDashbaordPost";
// import AssessmentUpdateForm from "./component/Assessments/assessmentUpdate";
// import AssessmentSingleDetails from "./component/Assessments/assessmentSingalDetails";
// import EnergyProjectPhotosForm from "./component/Admin/energyProject/projectPhoto/EnergyPhotoForm";
// import EnergyProjectPhotosTable from "./component/Admin/energyProject/projectPhoto/EnergyPhotoTable";
// import WaterProjectPhotosTable from "./component/Admin/waterProject/waterprojectPhotos/WaterPhotoTable";
// import WaterProjectPhotosForm from "./component/Admin/waterProject/waterprojectPhotos/WaterPhotoForm";
// import Warehosue from "./component/department/warehouse";
// import WaterLabaratory from "./component/department/waterLabaratory";
// import InventoryCreateForm from "./component/department/wareHouse/InventoryCreateForm";
// import InventoryTable from "./component/department/wareHouse/InventoryTable";
// import UserDashboard from "./component/Admin/user_dashboard";
// import ActivityForm from "./component/activities_assementForms/ctivityForm";
// import ActivityAnalytics from "./component/activities_assementForms/ActivityAnalytics";
// import AssetForm from "./component/Admin/AssetForm";
// import AssetTable from "./component/Admin/AssetTable";

// import AchievementsPage from "./component/Admin/summaryPorject/AchievementsPage";
// import AttendancePage from "./component/Admin/staffFinger/AttendancePage";
// import FingerprintScreen from "./component/Admin/staffFinger/FingerprintScreen";
// import AttendanceDashboard from "./component/Admin/staffFinger/Dashboard";
// import Contact from "./pages/contact";

// import AnalyticsTracker from "./analytics/AnalyticsTracker";
// import AdminAnalytics from "./analytics/AdminAnalytics";







// // layout leh Dashboard (Energyproject form,achievments form,waterProject)

// function DashboardLayout({children}){
//   return (
//     <div>
//       <AdminSidebar />
//       {children}
//     </div>
//   )
// }


// // layout leh header leh
// // function MainLayout({children}){
// //   return (
// //     <div>
// //       <Header />
// //       {children}
// //     </div>
// //   )
// // }
// function MainLayout({ children }) {
//   return (
//     <div>
//       <AnalyticsTracker />
//       <Header />
//       {children}
//     </div>
//   );
// }


// function App() {
//   return (
//     <>
//       <Routes>
//         <Route path="/water-infrastructure" element={<MainLayout><main className="pt-[117px]"><WaterDirectory /></main><MoewrFooter /></MainLayout>} />
//         <Route path="/water-infrastructure/points/:code" element={<MainLayout><main className="pt-[117px]"><WaterPointDetail /></main><MoewrFooter /></MainLayout>} />
//         <Route path="/water-infrastructure/map" element={<MainLayout><main className="pt-[117px]"><WaterOverview page mapOnly /></main><MoewrFooter /></MainLayout>} />
//         <Route path="/water-registry/*" element={<ProtectedRouter allowedRoles={["admin","water"]}><RegistryRoutes/></ProtectedRouter>}/>
//         <Route path="/" element={<MainLayout><Home /></MainLayout> } />
//         <Route path="/Ministry" element={<MainLayout><Ministry /></MainLayout>} />
//         <Route path="/minister" element={<MainLayout> <Minister /> </MainLayout>} />
//         <Route path="/water" element={<MainLayout><Water /></MainLayout>} />
//         <Route path="/Energy" element={<MainLayout><Energy /></MainLayout>} />
//         <Route path="/Admin&finace" element={ <MainLayout><AdminFinace /> </MainLayout>} />
//         <Route path="/PlanningPolicy" element={<MainLayout><PlanningPolicy /></MainLayout>} />
//         <Route path="/EnergyProject" element={<MainLayout><EnergyProject /></MainLayout>} />
//         <Route path="/WaterProject" element={<MainLayout><WaterProject /></MainLayout>} />
//         <Route path="/EventPost" element={<MainLayout><Eventproject /></MainLayout>} />
//         <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
//         <Route path="/Dashboard" element={<ProtectedRouter><AdminSidebar /></ProtectedRouter>} />
//         <Route path="/dashboard" element={<ProtectedRouter><AdminSidebar /></ProtectedRouter>} />
//         <Route path="/user-dashboard" element={<ProtectedRouter><UserDashboard /></ProtectedRouter>} />
//         <Route path="/energyProjectForm" element={<ProtectedRouter><DashboardLayout><EnergyProjectFormUI /> </DashboardLayout></ProtectedRouter> } />
//         <Route path="/WaterProjectForm" element={<ProtectedRouter><DashboardLayout><WaterProjectFormUI /> </DashboardLayout></ProtectedRouter> } />
//         <Route path="/SingalProjectsEnergy/:id" element={<MainLayout><SingalProjectsEnergy /></MainLayout>} />
//         <Route path="/SingalProjectsEvent/:id" element={<MainLayout><SingalProjectsEvent /></MainLayout>} />
//         <Route path="/SingalProjectsWater/:id" element={<MainLayout><SingalProjectsWater /></MainLayout>} />
//         <Route path="/ProjectAchievementForm" element={<ProtectedRouter><DashboardLayout><ProjectAchievementForm /></DashboardLayout></ProtectedRouter>} />
//         <Route path="/WaterAchievementForm" element={<ProtectedRouter><DashboardLayout><WaterAchievementForm /></DashboardLayout></ProtectedRouter>} />
//         <Route path="/project/:id/achievements" element={<MainLayout><TenderProgressCardUI /></MainLayout>} />
//         <Route path="/AdminForm" element={<ProtectedRouter allowedRoles={["admin"]}><AdminForm /></ProtectedRouter>} />
//         <Route path="/AdminLogin" element={<AdminLogin />} />
//         <Route path="/WaterAchievementsTable" element={<DashboardLayout><WaterAchievementsTable /></DashboardLayout>} />
//         <Route path="/EnergyProjectTable" element={<DashboardLayout><EnergyProjectTable /></DashboardLayout>} />
//         <Route path="/WaterProjectTable" element={<DashboardLayout><WaterProjectTable /></DashboardLayout>} />
//         <Route path="/WaterProjectsTable" element={<DashboardLayout><WaterProjectTable /></DashboardLayout>} />
//         <Route path="/WaterProjectUpdate/:id" element={<DashboardLayout><WaterProjectUpdate /></DashboardLayout>} />
//         <Route path="/DashboardCards" element={<DashboardLayout><DashboardCards /></DashboardLayout>} />
//         <Route
//   path="/WebsiteAnalytics"
//   element={
//     <ProtectedRouter
//       allowedRoles={["admin"]}
//     >
//       <DashboardLayout>
//         <AdminAnalytics />
//       </DashboardLayout>
//     </ProtectedRouter>
//   }
// />
//         <Route path="/EnergyProjectUpdate/:id" element={<ProtectedRouter><DashboardLayout><EnergyProjectUpdate /></DashboardLayout></ProtectedRouter>} />
//         <Route path="/WaterAchievementUpdate/:id/:index" element={<DashboardLayout><WaterAchievementUpdate /></DashboardLayout>}/>
//         <Route path="/EnergyAchievementUpdate/:id/:index" element={<DashboardLayout><EnergyAchievementUpdate /></DashboardLayout>}/>
//         <Route path="/EnergyAchievementsTable" element={<DashboardLayout><EnergyAchievementsTable /></DashboardLayout>}/>
//         <Route path="/EnergyAchievementForm" element={<ProtectedRouter><DashboardLayout><EnergyAchievementForm /></DashboardLayout></ProtectedRouter>}/>
//         <Route path="/EventCreateForm" element={<DashboardLayout><EventCreateForm /></DashboardLayout>}/>
//         <Route path="/EventTable" element={<DashboardLayout><EventTable /></DashboardLayout>}/>
//         <Route path="/EventsTable" element={<DashboardLayout><EventTable /></DashboardLayout>}/>
//         <Route path="/EventUpdateForm/:id" element={<DashboardLayout><EventUpdateForm /></DashboardLayout>}/>
//         <Route path="/AssessmentsPost" element={<MainLayout><AssessmentsPost /></MainLayout>}/>
//         <Route path="/documents/:id" element={<MainLayout><AssessmentSingleDetails /></MainLayout>}/>
//         <Route path="/Warehouse" element={<MainLayout><Warehosue /></MainLayout>}/>
//         <Route path="/WaterLabaratory" element={<MainLayout><WaterLabaratory /></MainLayout>}/>
//         <Route path="/DocumentManagerForm" element={<DashboardLayout><DocumentManagerForm /></DashboardLayout>}/>
//         <Route path="/AssessmentDashsPost" element={<DashboardLayout><AssessmentDashsPost /></DashboardLayout>}/>
//         <Route path="/AssessmentUpdateForm/:id" element={<DashboardLayout><AssessmentUpdateForm /></DashboardLayout>}/>
//         <Route path="/ActivityForm" element={<DashboardLayout><ActivityForm /></DashboardLayout>}/>
//         <Route path="/ActivityAnalytics" element={<DashboardLayout><ActivityAnalytics /></DashboardLayout>}/>
//         <Route path="/AssetForm" element={<DashboardLayout><AssetForm /></DashboardLayout>}/>
//         <Route path="/AssetTable" element={<DashboardLayout><AssetTable /></DashboardLayout>}/>
//         <Route path="/attendance" element={<DashboardLayout><AttendancePage /></DashboardLayout>} />
//         <Route path="/screen" element={<DashboardLayout><FingerprintScreen /></DashboardLayout>} />
//         <Route path="/AttendanceDashboard" element={<DashboardLayout><AttendanceDashboard /></DashboardLayout>} />
        
//         <Route 
//   path="/AchievementsumaryForm" 
//   element={
//     <ProtectedRouter>
//       <DashboardLayout>
//         <AchievementsPage />
//       </DashboardLayout>
//     </ProtectedRouter>
//   } 
// />
        


// {/* energy project photo */}

// <Route path="/EnergyProjectPhotosForm" element={<DashboardLayout><EnergyProjectPhotosForm/></DashboardLayout>}/>
// <Route path="/EnergyProjectPhotosTable" element={<DashboardLayout><EnergyProjectPhotosTable/></DashboardLayout>}/>


// {/* water project phote route */}
// <Route path="/WaterProjectPhotosTable" element={<DashboardLayout><WaterProjectPhotosTable/></DashboardLayout>}/>
// <Route path="/WaterProjectPhotosForm" element={<DashboardLayout><WaterProjectPhotosForm/></DashboardLayout>}/>


// {/* ware house */}
// <Route path="/InventoryCreateForm" element={<DashboardLayout><InventoryCreateForm/></DashboardLayout>}/>
// <Route path="/InventoryTable" element={<DashboardLayout><InventoryTable/></DashboardLayout>}/>
 
//       </Routes>
     

//     </>
    
//   );
// }

// export default App


import RegistryRoutes from "./registry/Routes";

import WaterOverview from "./publicWater/WaterOverview";
import WaterDirectory from "./publicWater/WaterDirectory";
import WaterPointDetail from "./publicWater/WaterPointDetail";

import MoewrFooter from "./pages/footer";

import {
  Route,
  Routes,
} from "react-router-dom";

import Ministry from "./component/about/ministry";
import Minister from "./component/about/ministers";

import Water from "./component/department/water";
import Energy from "./component/department/Energy";

import AdminFinace from "./component/department/adminFinanace";

import PlanningPolicy from "./component/department/policy&planning";

import EnergyProject from "./component/projects/energy";

import Home from "./component/home";

import AdminSidebar from "./component/Admin/Dashboard";

import EnergyProjectFormUI from "./component/Admin/energyProject/energyProjectForm";

import SingalProjectsEnergy from "./component/Admin/energyProject/energyProjectDetailts";

import ProjectAchievementForm from "./component/Admin/acheivments";

import TenderProgressCardUI from "./component/Admin/readAcheivments";

import AdminForm from "./component/Admin/AdminForm";

import AdminLogin from "./component/Admin/AdminLogin";

import ProtectedRouter from "./pages/protectedRouter";

import Header from "./pages/header";

import WaterProject from "./component/projects/waterProjects";

import WaterProjectFormUI from "./component/Admin/waterProject/waterProjectForm";

import SingalProjectsWater from "./component/Admin/waterProject/waterProjectDetails";

import WaterAchievementForm from "./component/Admin/waterProject/waterAchievments";

import SingalProjectsEvent from "./component/Event/EventProjectDetails";

import WaterAchievementsTable from "./component/Admin/waterProject/waterAchievmetTable";

import EnergyProjectTable from "./component/Admin/energyProject/EnergyprojectTable";

import EnergyProjectUpdate from "./component/Admin/energyProject/EnergyprojectUpdate";

import WaterProjectTable from "./component/Admin/waterProject/waterProjectTable";

import WaterProjectUpdate from "./component/Admin/waterProject/waterProjectUpdate";

import DashboardCards from "./component/Admin/home";

import WaterAchievementUpdate from "./component/Admin/waterProject/waterAcievUpdateForm";

import EnergyAchievementsTable from "./component/Admin/energyProject/EnergyAchievTable";

import EnergyAchievementForm from "./component/Admin/energyProject/EnergyAchievForm";

import EnergyAchievementUpdate from "./component/Admin/energyProject/EnergyAchievUpdateForm";

import Eventproject from "./component/Event/eventPost";

import EventCreateForm from "./component/Event/EventForm";

import EventTable from "./component/Event/EventTable";

import EventUpdateForm from "./component/Event/EventUpdateForm";

import AssessmentsPost from "./component/Assessments/assesmentPost";

import DocumentManagerForm from "./component/Assessments/assessmentForm";

import AssessmentDashsPost from "./component/Assessments/assessDashbaordPost";

import AssessmentUpdateForm from "./component/Assessments/assessmentUpdate";

import AssessmentSingleDetails from "./component/Assessments/assessmentSingalDetails";

import EnergyProjectPhotosForm from "./component/Admin/energyProject/projectPhoto/EnergyPhotoForm";

import EnergyProjectPhotosTable from "./component/Admin/energyProject/projectPhoto/EnergyPhotoTable";

import WaterProjectPhotosTable from "./component/Admin/waterProject/waterprojectPhotos/WaterPhotoTable";

import WaterProjectPhotosForm from "./component/Admin/waterProject/waterprojectPhotos/WaterPhotoForm";

import Warehosue from "./component/department/warehouse";

import WaterLabaratory from "./component/department/waterLabaratory";

import InventoryCreateForm from "./component/department/wareHouse/InventoryCreateForm";

import InventoryTable from "./component/department/wareHouse/InventoryTable";

import UserDashboard from "./component/Admin/user_dashboard";

import ActivityForm from "./component/activities_assementForms/ctivityForm";

import ActivityAnalytics from "./component/activities_assementForms/ActivityAnalytics";

import AssetForm from "./component/Admin/AssetForm";

import AssetTable from "./component/Admin/AssetTable";

import AchievementsPage from "./component/Admin/summaryPorject/AchievementsPage";

import AttendancePage from "./component/Admin/staffFinger/AttendancePage";

import FingerprintScreen from "./component/Admin/staffFinger/FingerprintScreen";

import AttendanceDashboard from "./component/Admin/staffFinger/Dashboard";

import Contact from "./pages/contact";

import AnalyticsTracker from "./analytics/AnalyticsTracker";

import AdminAnalytics from "./analytics/AdminAnalytics";
import RegisterWaterSource from "./waterAssessment/RegisterWaterSource";


/*
|--------------------------------------------------------------------------
| WATER ASSESSMENT STAFF PORTAL
|--------------------------------------------------------------------------
*/

import StaffAssessmentDashboard from "./waterAssessment/StaffAssessmentDashboard";
import WaterSources from "./waterAssessment/WaterSources";
import NewAssessment from "./waterAssessment/NewAssessment";
import AssessmentDetails from "./waterAssessment/AssessmentDetails";
import MyAssessments from "./waterAssessment/MyAssessments";
import AssessmentHistory from "./waterAssessment/AssessmentHistory";
import AssessmentReports from "./waterAssessment/AssessmentReports";
import AssessmentLayout from "./waterAssessment/AssessmentLayout";
import PublicElNinoReport from "./publicWater/PublicElNinoReport";

/*water-assessment
|--------------------------------------------------------------------------
| ADMIN ROLES
|--------------------------------------------------------------------------
|
| These roles may enter the existing full
| ministry Dashboard.
|
| water_assessor is deliberately excluded.
|
*/

const ADMIN_PORTAL_ROLES = [
  "admin",
  "water",
  "energy",
  "admin/hr",
];

/*
|--------------------------------------------------------------------------
| DASHBOARD LAYOUT
|--------------------------------------------------------------------------
*/

function DashboardLayout({
  children,
}) {
  return (
    <div>
      <AdminSidebar />

      {children}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| PUBLIC WEBSITE LAYOUT
|--------------------------------------------------------------------------
*/

function MainLayout({
  children,
}) {
  return (
    <div>
      <AnalyticsTracker />

      <Header />

      {children}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| APP
|--------------------------------------------------------------------------
*/

function App() {
  return (
    <>
      <Routes>

        {/* ================================================================
            PUBLIC WATER INFRASTRUCTURE
        ================================================================ */}

        <Route
          path="/water-infrastructure"
          element={
            <MainLayout>
              <main className="pt-[117px]">
                <WaterDirectory />
              </main>

              <MoewrFooter />
            </MainLayout>
          }
        />

        <Route
          path="/water-infrastructure/points/:code"
          element={
            <MainLayout>
              <main className="pt-[117px]">
                <WaterPointDetail />
              </main>

              <MoewrFooter />
            </MainLayout>
          }
        />

        <Route
          path="/water-infrastructure/map"
          element={
            <MainLayout>
              <main className="pt-[117px]">
                <WaterOverview
                  page
                  mapOnly
                />
                
              </main>

              <MoewrFooter />
            </MainLayout>
          }
        />

        <Route
  path="/el-nino-report"
  element={
    <MainLayout>
      <main className="pt-[117px]">
        <PublicElNinoReport />
      </main>

      <MoewrFooter />
    </MainLayout>
  }
/>

        {/* ================================================================
            PRIVATE WATER REGISTRY
        ================================================================ */}

        <Route
          path="/water-registry/*"
          element={
            <ProtectedRouter
              allowedRoles={[
                "admin",
                "water",
              ]}
            >
              <RegistryRoutes />
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            WATER ASSESSMENT STAFF PORTAL
        ================================================================ */}
<Route
  path="/water-assessment"
  element={
    <ProtectedRouter
      allowedRoles={[
        "admin",
        "water",
        "water_assessor",
      ]}
    >
      <AssessmentLayout />
    </ProtectedRouter>
  }
>
  {/* DASHBOARD */}
  <Route
    index
    element={<StaffAssessmentDashboard />}
  />

  {/* WATER SOURCES */}
  <Route
    path="sources"
    element={<WaterSources />}
  />

  {/* REGISTER NEW WATER SOURCE */}
  <Route
    path="register-source"
    element={<RegisterWaterSource />}
  />

  {/* NEW ASSESSMENT */}
  <Route
    path="new/:waterPointId"
    element={<NewAssessment />}
  />

  {/* MY ASSESSMENTS */}
  <Route
    path="mine"
    element={<MyAssessments />}
  />

  {/* SOURCE ASSESSMENT HISTORY */}
  <Route
    path="sources/:waterPointId/history"
    element={<AssessmentHistory />}
  />

  {/* ASSESSMENT DETAILS + EVIDENCE */}
  <Route
    path="assessment/:assessmentId"
    element={<AssessmentDetails />}
  />

  {/* ADMIN / WATER REPORTS ONLY */}
  <Route
    path="reports"
    element={
      <ProtectedRouter
        allowedRoles={[
          "admin",
          "water",
          "water_assessor",

        ]}
      >
        <AssessmentReports />
      </ProtectedRouter>
    }
  />
</Route>


        {/* ================================================================
            PUBLIC WEBSITE
        ================================================================ */}

        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />

        <Route
          path="/Ministry"
          element={
            <MainLayout>
              <Ministry />
            </MainLayout>
          }
        />

        <Route
          path="/minister"
          element={
            <MainLayout>
              <Minister />
            </MainLayout>
          }
        />

        <Route
          path="/water"
          element={
            <MainLayout>
              <Water />
            </MainLayout>
          }
        />

        <Route
          path="/Energy"
          element={
            <MainLayout>
              <Energy />
            </MainLayout>
          }
        />

        <Route
          path="/Admin&finace"
          element={
            <MainLayout>
              <AdminFinace />
            </MainLayout>
          }
        />

        <Route
          path="/PlanningPolicy"
          element={
            <MainLayout>
              <PlanningPolicy />
            </MainLayout>
          }
        />

        <Route
          path="/EnergyProject"
          element={
            <MainLayout>
              <EnergyProject />
            </MainLayout>
          }
        />

        <Route
          path="/WaterProject"
          element={
            <MainLayout>
              <WaterProject />
            </MainLayout>
          }
        />

        <Route
          path="/EventPost"
          element={
            <MainLayout>
              <Eventproject />
            </MainLayout>
          }
        />

        <Route
          path="/contact"
          element={
            <MainLayout>
              <Contact />
            </MainLayout>
          }
        />

        {/* ================================================================
            AUTH
        ================================================================ */}

        <Route
          path="/AdminLogin"
          element={
            <AdminLogin />
          }
        />

        {/* ================================================================
            FULL ADMIN DASHBOARD
        ================================================================ */}

        <Route
          path="/Dashboard"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <AdminSidebar />
            </ProtectedRouter>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <AdminSidebar />
            </ProtectedRouter>
          }
        />

        <Route
          path="/user-dashboard"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <UserDashboard />
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            PROJECT ADMINISTRATION
        ================================================================ */}

        <Route
          path="/energyProjectForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyProjectFormUI />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterProjectForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterProjectFormUI />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/SingalProjectsEnergy/:id"
          element={
            <MainLayout>
              <SingalProjectsEnergy />
            </MainLayout>
          }
        />

        <Route
          path="/SingalProjectsEvent/:id"
          element={
            <MainLayout>
              <SingalProjectsEvent />
            </MainLayout>
          }
        />

        <Route
          path="/SingalProjectsWater/:id"
          element={
            <MainLayout>
              <SingalProjectsWater />
            </MainLayout>
          }
        />

        <Route
          path="/ProjectAchievementForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <ProjectAchievementForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterAchievementForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterAchievementForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/project/:id/achievements"
          element={
            <MainLayout>
              <TenderProgressCardUI />
            </MainLayout>
          }
        />

        {/* ================================================================
            USER MANAGEMENT
        ================================================================ */}

        <Route
          path="/AdminForm"
          element={
            <ProtectedRouter
              allowedRoles={[
                "admin",
              ]}
            >
              <AdminForm />
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            TABLES / DASHBOARD
        ================================================================ */}

        <Route
          path="/WaterAchievementsTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterAchievementsTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EnergyProjectTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyProjectTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterProjectTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterProjectTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterProjectsTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterProjectTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterProjectUpdate/:id"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterProjectUpdate />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/DashboardCards"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <DashboardCards />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            WEBSITE ANALYTICS
        ================================================================ */}

        <Route
          path="/WebsiteAnalytics"
          element={
            <ProtectedRouter
              allowedRoles={[
                "admin",
              ]}
            >
              <DashboardLayout>
                <AdminAnalytics />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            ENERGY / WATER MANAGEMENT
        ================================================================ */}

        <Route
          path="/EnergyProjectUpdate/:id"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyProjectUpdate />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterAchievementUpdate/:id/:index"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterAchievementUpdate />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EnergyAchievementUpdate/:id/:index"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyAchievementUpdate />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EnergyAchievementsTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyAchievementsTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EnergyAchievementForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyAchievementForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            EVENTS
        ================================================================ */}

        <Route
          path="/EventCreateForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EventCreateForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EventTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EventTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EventsTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EventTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EventUpdateForm/:id"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EventUpdateForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            ASSESSMENT DOCUMENT POSTS
            (Existing separate module)
        ================================================================ */}

        <Route
          path="/AssessmentsPost"
          element={
            <MainLayout>
              <AssessmentsPost />
            </MainLayout>
          }
        />

        <Route
          path="/documents/:id"
          element={
            <MainLayout>
              <AssessmentSingleDetails />
            </MainLayout>
          }
        />

        <Route
          path="/DocumentManagerForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <DocumentManagerForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/AssessmentDashsPost"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <AssessmentDashsPost />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/AssessmentUpdateForm/:id"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <AssessmentUpdateForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            DEPARTMENTS
        ================================================================ */}

        <Route
          path="/Warehouse"
          element={
            <MainLayout>
              <Warehosue />
            </MainLayout>
          }
        />

        <Route
          path="/WaterLabaratory"
          element={
            <MainLayout>
              <WaterLabaratory />
            </MainLayout>
          }
        />

        {/* ================================================================
            ACTIVITIES
        ================================================================ */}

        <Route
          path="/ActivityForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <ActivityForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/ActivityAnalytics"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <ActivityAnalytics />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            ASSETS
        ================================================================ */}

        <Route
          path="/AssetForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <AssetForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/AssetTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <AssetTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            ATTENDANCE
        ================================================================ */}

        <Route
          path="/attendance"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <AttendancePage />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/screen"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <FingerprintScreen />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/AttendanceDashboard"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <AttendanceDashboard />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            ACHIEVEMENT SUMMARY
        ================================================================ */}

        <Route
          path="/AchievementsumaryForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <AchievementsPage />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            PROJECT PHOTOS
        ================================================================ */}

        <Route
          path="/EnergyProjectPhotosForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyProjectPhotosForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/EnergyProjectPhotosTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <EnergyProjectPhotosTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterProjectPhotosTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterProjectPhotosTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/WaterProjectPhotosForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <WaterProjectPhotosForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        {/* ================================================================
            INVENTORY
        ================================================================ */}

        <Route
          path="/InventoryCreateForm"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <InventoryCreateForm />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

        <Route
          path="/InventoryTable"
          element={
            <ProtectedRouter
              allowedRoles={
                ADMIN_PORTAL_ROLES
              }
            >
              <DashboardLayout>
                <InventoryTable />
              </DashboardLayout>
            </ProtectedRouter>
          }
        />

      </Routes>
    </>
  );
}

export default App;
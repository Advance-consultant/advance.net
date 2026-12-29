import { Suspense, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "../component/Admin/Dashboard";
import LanguageSwitcher from "../component/LanguageSwitcher";
import "./registry.css";
import RegistryBoundary from "./RegistryBoundary";
import { LoadingState } from "./ui";
export default function RegistryLayout() {
  const location = useLocation();
  const [filters, setFilters] = useState({ isActive: true });
  return (
    <div className="registry">
      <AdminSidebar compact headerTools={<LanguageSwitcher />} />
      <div className="registry-content">
        <main id="registry-main">
          <RegistryBoundary key={location.pathname}>
            <Suspense fallback={<LoadingState label="loadingRegistry" />}>
              <Outlet context={{ filters, setFilters }} />
            </Suspense>
          </RegistryBoundary>
        </main>
      </div>
    </div>
  );
}

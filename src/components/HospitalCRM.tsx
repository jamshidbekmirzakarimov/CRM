import { useState } from "react";
import { HospitalSidebar } from "./HospitalSidebar";
import { HospitalHeader } from "./HospitalHeader";
import { HospitalDashboardPage } from "./HospitalDashboardPage";
import { HospitalPartnersPage } from "./HospitalPartnersPage";
import { HospitalReferralsPage } from "./HospitalReferralsPage";

interface HospitalCRMProps {
  onLogout: () => void;
}

export function HospitalCRM({ onLogout }: HospitalCRMProps) {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <HospitalDashboardPage />;
      case "partners":
        return <HospitalPartnersPage />;
      case "referrals":
        return <HospitalReferralsPage />;
      default:
        return <HospitalDashboardPage />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-white">
      <HospitalHeader activePage={activePage} />
      <div className="flex flex-1 overflow-hidden">
        <HospitalSidebar
          activeItem={activePage}
          onNavigate={setActivePage}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          onLogout={onLogout}
        />
        <main className="flex-1 overflow-auto">{renderPage()}</main>
      </div>
    </div>
  );
}

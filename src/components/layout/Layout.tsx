import React, { useState } from "react";
import { HospitalHeader } from "../HospitalHeader";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar/Sidebar";

const Layout = ({ onLogout }) => {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gradient-to-br from-blue-50 to-white">
      <HospitalHeader activePage={activePage} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeItem={activePage}
          onNavigate={setActivePage}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          onLogout={onLogout}
        />

        {/* Main qism scroll bo'lsin desang overflow-auto, bo'lmasin desang overflow-hidden */}
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;

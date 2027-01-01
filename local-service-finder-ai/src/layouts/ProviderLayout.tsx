
import { useState } from "react";
import { Outlet } from "react-router-dom";
import ProviderSidebar from "../components/provider/ProviderSidebar";
import ProviderNavbar from "../components/provider/ProviderNavbar";

function ProviderLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-light">

      {/* Sidebar */}
      <ProviderSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="min-h-screen lg:pl-64">

        {/* Navbar */}
        <ProviderNavbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default ProviderLayout;

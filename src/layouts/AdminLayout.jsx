import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

// =====================================================
// ADMIN LAYOUT
// =====================================================

function AdminLayout() {

  // ===================================================
  // MOBILE SIDEBAR STATE
  // ===================================================

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ===================================================
  // CLOSE SIDEBAR
  // ===================================================

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // ===================================================
  // OPEN SIDEBAR
  // ===================================================

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* =================================================
          SIDEBAR
      ================================================== */}

      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />


      {/* =================================================
          MAIN CONTENT AREA
      ================================================== */}

      <div
        className="
          min-h-screen
          lg:ml-[270px]
        "
      >

        {/* =================================================
            TOPBAR
        ================================================== */}

        <Topbar
          onMenuClick={openSidebar}
        />


        {/* =================================================
            PAGE CONTENT
        ================================================== */}

        <main
          className="
            min-h-[calc(100vh-70px)]
            p-4
            sm:p-6
            lg:p-8
          "
        >
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
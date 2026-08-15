import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../componentes/common/Sidebar";
import DashboardTopbar from "../componentes/common/DashboardTopbar";
import Footer from "../componentes/common/Footer";

export default function MainLayout() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-background">

      {/* Background blobs */}

      <div className="background-blob blob-1"></div>
      <div className="background-blob blob-2"></div>


      <div className="app-shell">

        <Sidebar
          mobileOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />


        <div className="app-main">

          <DashboardTopbar
            onMenuClick={() =>
              setSidebarOpen(true)
            }
          />


          <main className="app-content">
            <Outlet />
          </main>


          {/* <Footer /> */}

        </div>

      </div>

    </div>
  );
}
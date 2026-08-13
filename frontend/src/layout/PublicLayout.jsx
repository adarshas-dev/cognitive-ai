import { Outlet } from "react-router-dom";
import PublicNavbar from "../componentes/navbar/PublicNavbar";
import Footer from "../componentes/common/Footer";

export default function PublicLayout() {
  return (
    <div className="app-background">

      <div className="background-blob blob-1"></div>
      <div className="background-blob blob-2"></div>
{/* 
      <div className="dot-grid dots-left"></div>
      <div className="dot-grid dots-right"></div> */}

      <div className="app-layout">

        <PublicNavbar />

        <main className="app-content">
          <Outlet />
        </main>

        <Footer />

      </div>

    </div>
  );
}
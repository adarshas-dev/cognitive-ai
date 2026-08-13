import { Outlet } from "react-router-dom";

import Navbar from "../componentes/common/Navbar";
import Footer from "../componentes/common/Footer";

export default function MainLayout() {
  return (
    <div className="app-background">
      {/* Decorative Background */}
      <div className="background-blob blob-1"></div>
      <div className="background-blob blob-2"></div>
      <div className="background-blob blob-3"></div>
{/* 
      <div className="dot-grid dots-left"></div>
      <div className="dot-grid dots-right"></div> */}

      <div className="app-layout">
      <Navbar />

      <main className="app-content">
        <Outlet />
      </main>

      <Footer />
    </div>
    </div>
  );
}
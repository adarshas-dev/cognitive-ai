import { Outlet, Link } from "react-router-dom";
import { Brain } from "lucide-react";
import Footer from "../componentes/common/Footer";

export default function AuthLayout() {
  return (
    <div className="app-layout auth-layout">

      <div className="dot-grid dots-left"></div>
      <div className="dot-grid dots-right"></div>

      <div className="auth-brand">
        <Link to="/" className="auth-brand-link">

          <div className="logo-circle">
            <Brain size={28} />
          </div>

          <div>
            <h2>
              Cognitive <span>AI</span>
            </h2>

            <p>AI Powered Flashcard Generator</p>
          </div>

        </Link>
      </div>

      <main className="auth-content">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}
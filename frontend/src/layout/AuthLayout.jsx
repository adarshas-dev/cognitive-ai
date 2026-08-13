import { Outlet, Link } from "react-router-dom";
import logo from "../../src/assets/cogin-logo.png";
import Footer from "../componentes/common/Footer";

export default function AuthLayout() {
  return (
    <div className="app-layout auth-layout">

      {/* <div className="dot-grid dots-left"></div>
      <div className="dot-grid dots-right"></div> */}

      <div className="auth-brand">
        <Link to="/" className="auth-brand-link">

          <div className="logo-circle">
            <img src={logo} alt="Cogin logo" />
          </div>

          <div>
            <h2>
              Cog<span>in</span>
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
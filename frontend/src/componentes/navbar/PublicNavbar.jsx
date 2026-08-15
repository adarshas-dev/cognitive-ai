import { Link } from "react-router-dom";
import logo from "../../assets/cogin-logo.png";

export default function PublicNavbar() {
  return (
    <nav className="navbar">

      <div className="logo-section">

        <div className="logo-circle">
          <img src={logo} alt="Cogin logo" />
        </div>

        <div>
          <h2 className="brand-name">
            Cog<span className="accent">in</span>
          </h2>

          <p>
            AI Powered Flashcard Generation
          </p>
        </div>

      </div>


      <div className="right-icons">

        <Link
          className="btn btn-outline"
          to="/login"
        >
          Login
        </Link>

        <Link
          className="btn btn-primary"
          to="/register"
        >
          Get Started
        </Link>

      </div>

    </nav>
  );
}
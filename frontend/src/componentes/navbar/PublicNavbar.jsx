import { Brain } from "lucide-react";
import { Link } from "react-router-dom";

export default function PublicNavbar() {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <div className="logo-circle">
          <Brain size={28} />
        </div>

        <div>
          <h2>
            Cognitive <span>AI</span>
          </h2>

          <p>AI Powered Flashcard Generator</p>
        </div>
      </div>

      <div className="right-icons">
        <Link className="btn btn-outline" to="/login">
          Login
        </Link>

        <Link className="btn btn-primary" to="/register">
          Get Started
        </Link>
      </div>
    </nav>
  );
}
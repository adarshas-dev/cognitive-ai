import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import logo from "../../assets/cogin-logo.png";

import {
  LayoutDashboard,
  UploadCloud,
  FileText,
  BrainCircuit,
  ClipboardCheck,
  BarChart3,
  User,
  Settings,
  LogOut,
  Sun,
  Moon,
  X,
} from "lucide-react";

export default function Sidebar({ mobileOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`app-sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        {/* ================================
            BRAND
        ================================= */}

        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <img src={logo} alt="Cogin" />
          </div>

          <div className="sidebar-brand-text">
            <h2>
              Cog<span>in</span>
            </h2>

            <p>AI Powered Flashcard Generation</p>
          </div>

          <button className="sidebar-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* ================================
            NAVIGATION
        ================================= */}

        <nav className="sidebar-nav">
          <p className="sidebar-section-label">MENU</p>

          <Link
            to="/dashboard"
            onClick={onClose}
            className={`sidebar-link ${isActive("/dashboard") ? "active" : ""}`}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/upload"
            onClick={onClose}
            className={`sidebar-link ${isActive("/upload") ? "active" : ""}`}
          >
            <UploadCloud size={19} />
            <span>Upload</span>
          </Link>

          <Link
            to="/documents"
            onClick={onClose}
            className={`sidebar-link ${isActive("/documents") ? "active" : ""}`}
          >
            <FileText size={19} />
            <span>Documents</span>
          </Link>

          <Link
            to="/flashcards"
            onClick={onClose}
            className={`sidebar-link ${
              isActive("/flashcards") ? "active" : ""
            }`}
          >
            <BrainCircuit size={19} />
            <span>Flashcards</span>
          </Link>

          <Link
            to="/quizzes"
            onClick={onClose}
            className={`sidebar-link ${isActive("/quizzes") ? "active" : ""}`}
          >
            <ClipboardCheck size={19} />
            <span>Quizzes</span>
          </Link>

          {/* <div className="sidebar-link sidebar-disabled">
            <BarChart3 size={19} />
            <span>Results</span>
            <small>Soon</small>
          </div> */}

          <p className="sidebar-section-label sidebar-section-spaced">
            ACCOUNT
          </p>

          <Link
            to="/profile"
            onClick={onClose}
            className={`sidebar-link ${isActive("/profile") ? "active" : ""}`}
          >
            <User size={19} />
            <span>Profile</span>
          </Link>

          <Link
            to="/settings"
            onClick={onClose}
            className={`sidebar-link ${isActive("/settings") ? "active" : ""}`}
          >
            <Settings size={19} />
            <span>Settings</span>
          </Link>
        </nav>

        {/* ================================
            BOTTOM
        ================================= */}

        <div className="sidebar-bottom">
          {/* Theme */}

          <div className="sidebar-theme">
            <button
              className={theme === "light" ? "active" : ""}
              onClick={() => setTheme("light")}
            >
              <Sun size={17} />
            </button>

            <button
              className={theme === "dark" ? "active" : ""}
              onClick={() => setTheme("dark")}
            >
              <Moon size={17} />
            </button>
          </div>

          {/* User */}

          <div className="sidebar-user">
            <button
              className="sidebar-logout"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

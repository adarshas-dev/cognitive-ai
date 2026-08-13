import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/cogin-logo.png";

import {
  Brain,
  UploadCloud,
  BookOpen,
  Sun,
  Moon,
  Menu,
  X,
  User,
  LogOut,
  Settings,
  BrainCircuit,
  CloudBackup,
  CloudUpload,
  Book,
  LayoutDashboard,
  FileText,
  DownloadCloudIcon,
  Files,
} from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  const { logout } = useAuth();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="glass navbar">
      <div className="logo-section">
        <div className="logo-circle">
          <img src={logo} alt="Cogin logo" />
        </div>

        <div>
          <h2 className="brand-name">
            Cog<span className="accent">in</span>
          </h2>

          <p>AI Powered Flashcard Generation</p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="nav-links desktop-nav">
        <Link
          to="/dashboard"
          className={location.pathname === "/dashboard" ? "active" : ""}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link
          to="/upload"
          className={location.pathname === "/upload" ? "active" : ""}
        >
          <UploadCloud size={18} />
          Upload
        </Link>

        <Link
          to="/documents"
          className={location.pathname === "/documents" ? "active" : ""}
        >
          <FileText size={18} />
          Documents
        </Link>
      </nav>

      {/* Desktop Theme */}

      <div className="right-icons desktop-theme">
        <div className="profile-wrapper" ref={profileRef}>
          <button
            className="profile-button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
          >
            {user?.name ? (
              user.name.charAt(0).toUpperCase()
            ) : (
              <User size={18} />
            )}
          </button>

          {profileMenuOpen && (
            <div className="profile-dropdown">
              <div className="profile-user">
                <div className="profile-user-avatar">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>

                <div className="profile-user-info">
                  <h4>{user?.name}</h4>
                  <p className="profile-user-email">{user?.email}</p>
                </div>
              </div>

              <Link to="/profile" onClick={() => setProfileMenuOpen(false)}>
                <User size={18} />
                Profile
              </Link>

              <Link to="/settings" onClick={() => setProfileMenuOpen(false)}>
                <Settings size={18} />
                Settings
              </Link>

              <button
                className="logout"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Button */}

      <button
        className="mobile-menu-btn"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer */}

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/dashboard" ? "active" : ""}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link
            to="/upload"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/upload" ? "active" : ""}
          >
            <CloudUpload size={18} />
            Upload
          </Link>

          <Link
            to="/documents"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/documents" ? "active" : ""}
          >
            <FileText size={18} />
            Documents
          </Link>

          <div className="mobile-divider"></div>

          <Link
            to="/profile"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/profile" ? "active" : ""}
          >
            <User size={18} />
            Profile
          </Link>

          <Link
            to="/settings"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/settings" ? "active" : ""}
          >
            <Settings size={18} />
            Settings
          </Link>

          <button
            className="mobile-logout"
            onClick={() => {
              setMobileMenuOpen(false);
              logout();
              navigate("/login");
            }}
          >
            <LogOut size={18} />
            Logout
          </button>

          <div className="mobile-theme">
            <button
              onClick={() => setTheme("light")}
              className={theme === "light" ? "active-theme" : ""}
            >
              <Sun size={18} />
              Light
            </button>

            <button
              onClick={() => setTheme("dark")}
              className={theme === "dark" ? "active-theme" : ""}
            >
              <Moon size={18} />
              Dark
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

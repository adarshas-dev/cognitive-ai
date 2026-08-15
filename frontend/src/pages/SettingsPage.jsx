import { Sun, Moon, Wrench, Lock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="page content-page">

      {/* ==========================
          PAGE HEADER
      ========================== */}

      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your application preferences.</p>
      </div>


      {/* ==========================
          APPEARANCE
      ========================== */}

      <div className="glass settings-card">

        <h3>Appearance</h3>

        <p>Choose your preferred theme.</p>

        <div className="theme-selector">

          <button
            type="button"
            className={
              theme === "light"
                ? "theme-btn active"
                : "theme-btn"
            }
            onClick={() => setTheme("light")}
          >
            <Sun size={18} />
            <span>Light</span>
          </button>


          <button
            type="button"
            className={
              theme === "dark"
                ? "theme-btn active"
                : "theme-btn"
            }
            onClick={() => setTheme("dark")}
          >
            <Moon size={18} />
            <span>Dark</span>
          </button>

        </div>

      </div>


      {/* ==========================
          ACCOUNT
      ========================== */}

      <div className="glass settings-card">

        <h3>Account</h3>

        <p>Manage your account settings.</p>


        {/* Edit Profile */}

        <button
          type="button"
          className="setting-placeholder setting-button"
          onClick={() => navigate("/profile")}
        >
          <User size={20} />

          <span>Edit Profile</span>
        </button>


        {/* Change Password */}

        <button
          type="button"
          className="setting-placeholder setting-button disabled-setting"
          disabled
        >
          <Lock size={20} />

          <span>Change Password</span>

          <span className="coming-soon-label">
            Coming Soon
          </span>
        </button>


        {/* More Preferences */}

        <button
          type="button"
          className="setting-placeholder setting-button disabled-setting"
          disabled
        >
          <Wrench size={20} />

          <span>More Preferences</span>

          <span className="coming-soon-label">
            Coming Soon
          </span>
        </button>

      </div>

    </div>
  );
}
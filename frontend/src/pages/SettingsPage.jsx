import { Sun, Moon, Wrench, Lock, User } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="page">

      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your application preferences.</p>
      </div>

      {/* Appearance */}

      <div className="glass settings-card">
        <h3>Appearance</h3>

        <p>Choose your preferred theme.</p>

        <div className="theme-selector">
          <button
            className={theme === "light" ? "theme-btn active" : "theme-btn"}
            onClick={() => setTheme("light")}
          >
            <Sun size={18} />
            Light
          </button>

          <button
            className={theme === "dark" ? "theme-btn active" : "theme-btn"}
            onClick={() => setTheme("dark")}
          >
            <Moon size={18} />
            Dark
          </button>
        </div>
      </div>

      {/* Coming Soon */}

      <div className="glass settings-card">
        <h3>Coming Soon</h3>

        <div className="setting-placeholder">
          <User size={20} />
          <span>Edit Profile</span>
        </div>

        <div className="setting-placeholder">
          <Lock size={20} />
          <span>Change Password</span>
        </div>

        <div className="setting-placeholder">
          <Wrench size={20} />
          <span>More Preferences</span>
        </div>
      </div>

    </div>
  );
}
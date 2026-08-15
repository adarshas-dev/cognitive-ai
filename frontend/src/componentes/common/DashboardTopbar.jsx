import { Menu, Search, Bell } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useRef, useState } from "react";

export default function DashboardTopbar({ onMenuClick }) {
  const { user } = useAuth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="dashboard-topbar">
      {/* Mobile menu */}

      <button className="topbar-menu" onClick={onMenuClick}>
        <Menu size={22} />
      </button>

      {/* Search */}

      {/* <div className="topbar-search">
        <Search size={19} />

        <input type="text" placeholder="Search anything..." />
      </div> */}

      {/* Right side */}

      <div className="topbar-right">
        <div className="notification-wrapper" ref={notificationRef}>
          <button
            className={`topbar-icon ${notificationsOpen ? "active" : ""}`}
            onClick={() => setNotificationsOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
          >
            <Bell size={19} />
          </button>

          {notificationsOpen && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h3>Notifications</h3>
              </div>

              <div className="notification-empty">
                <div className="notification-empty-icon">
                  <Bell size={22} />
                </div>

                <h4>No notifications</h4>

                <p>You're all caught up.</p>
              </div>
            </div>
          )}
        </div>

        <div className="topbar-profile">
          <div className="topbar-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>

          <div className="topbar-profile-info">
            <strong>{user?.name || "User"}</strong>

            <span title={user?.email || ""}>{user?.email || ""}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

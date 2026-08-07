import { User, Mail, Calendar } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="page profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>

        <p>Manage your account information.</p>
      </div>

      <div className="glass profile-card">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>

        <div className="profile-name">
          <h2>{user?.name}</h2>

          <p>{user?.email}</p>
        </div>

        <div className="profile-info">
          <div className="profile-item">
            <div className="profile-icon">
              <User size={20} />
            </div>

            <div className="profile-details">
              <h4>Name</h4>

              <p>{user?.name}</p>
            </div>
          </div>

          <div className="profile-item">
            <div className="profile-icon">
              <Mail size={20} />
            </div>

            <div className="profile-details">
              <h4>Email</h4>

              <p>{user?.email}</p>
            </div>
          </div>

          <div className="profile-item">
            <div className="profile-icon">
              <Calendar size={20} />
            </div>

            <div className="profile-details">
              <h4>Status</h4>

              <p>Active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

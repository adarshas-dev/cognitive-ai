import { useState } from "react";
import { User, Mail, Calendar, Pencil, Check, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";


export default function ProfilePage() {
  const { user, setUser } = useAuth();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleEdit = () => {
    setName(user?.name || "");
    setError("");
    setSuccess("");
    setEditing(true);
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setError("");
    setEditing(false);
  };

 const handleSave = async () => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    setError("Name cannot be empty.");
    return;
  }

  if (trimmedName === user?.name) {
    setEditing(false);
    return;
  }

  try {
    setSaving(true);
    setError("");
    setSuccess("");

    const response = await api.put("/auth/profile", {
      name: trimmedName,
    });

    const updatedUser = {
      ...user,
      id: response.data.id,
      name: response.data.name,
      email: response.data.email,
      createdAt: response.data.createdAt,
    };

    setUser(updatedUser);

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setName(updatedUser.name);
    setEditing(false);
    setSuccess("Profile updated successfully.");

  } catch (err) {
    console.error(err);

    setError(
      err.response?.data?.message ||
      "Failed to update profile."
    );

  } finally {
    setSaving(false);
  }
};

  return (
    <div className="page profile-container content-page">

      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account information.</p>
      </div>

      <div className="glass profile-card">

        {/* Avatar */}
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>

        {/* Name + Email */}
        <div className="profile-name">
          <h2>{user?.name}</h2>
          <p>{user?.email}</p>
        </div>

        {/* Success */}
        {success && (
          <div className="profile-success">
            {success}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="profile-error">
            {error}
          </div>
        )}

        <div className="profile-info">

          {/* NAME */}
          <div className="profile-item">

            <div className="profile-icon">
              <User size={20} />
            </div>

            <div className="profile-details">

              <h4>Name</h4>

              {editing ? (
                <input
                  className="profile-edit-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                />
              ) : (
                <p>{user?.name}</p>
              )}

            </div>

            {!editing && (
              <button
                className="profile-edit-btn"
                onClick={handleEdit}
              >
                <Pencil size={16} />
                Edit
              </button>
            )}

          </div>

          {/* EMAIL */}
          <div className="profile-item">

            <div className="profile-icon">
              <Mail size={20} />
            </div>

            <div className="profile-details">
              <h4>Email</h4>
              <p>{user?.email}</p>
            </div>

          </div>

          {/* STATUS */}
          {/* MEMBER SINCE */}
<div className="profile-item">

  <div className="profile-icon">
    <Calendar size={20} />
  </div>

  <div className="profile-details">
    <h4>Member since</h4>
    <p>
      {user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "—"}
    </p>
  </div>

</div>

        </div>

        {/* EDIT ACTIONS */}
        {editing && (
          <div className="profile-actions">

            <button
              className="profile-cancel-btn"
              onClick={handleCancel}
              disabled={saving}
            >
              <X size={17} />
              Cancel
            </button>

            <button
              className="profile-save-btn"
              onClick={handleSave}
              disabled={saving}
            >
              <Check size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>
        )}

      </div>
    </div>
  );
}
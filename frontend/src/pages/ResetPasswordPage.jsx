import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Lock, CheckCircle } from "lucide-react";

import AuthCard from "../componentes/auth/AuthCard";
import AuthHeader from "../componentes/auth/AuthHeader";
import PasswordInput from "../componentes/auth/PasswordInput";

import { resetPassword } from "../api/authApi";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const resetToken = location.state?.resetToken;

  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resetToken) {
      setError(
        "Password reset session is invalid. Please start again."
      );
      return;
    }

    if (form.password.length < 8) {
      setError(
        "Password must be at least 8 characters."
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await resetPassword({
        resetToken,
        newPassword: form.password,
        confirmPassword: form.confirmPassword,
      });

      navigate("/login", {
        state: {
          message:
            "Password reset successfully. You can now login.",
        },
      });

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        "Failed to reset password."
      );

    } finally {
      setLoading(false);
    }
  };

  if (!resetToken) {
    return (
      <AuthCard>

        <AuthHeader
          title="Invalid Reset Session"
          subtitle="Please request a new password reset code."
        />

        <Link
          to="/forgot-password"
          className="btn btn-primary auth-button"
        >
          Request New Code
        </Link>

      </AuthCard>
    );
  }

  return (
    <AuthCard>

      <AuthHeader
        title="Create New Password"
        subtitle="Choose a new password for your Cogin account."
      />

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <PasswordInput
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="New password"
        />

        <PasswordInput
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm password"
        />

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary auth-button"
          disabled={loading}
        >
          {loading ? (
            "Resetting Password..."
          ) : (
            <>
              <CheckCircle size={18} />
              Reset Password
            </>
          )}
        </button>

      </form>

    </AuthCard>
  );
}
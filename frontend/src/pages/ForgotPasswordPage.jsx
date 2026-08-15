import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";

import AuthCard from "../componentes/auth/AuthCard";
import AuthHeader from "../componentes/auth/AuthHeader";
import AuthInput from "../componentes/auth/AuthInput";

import { forgotPassword } from "../api/authApi";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await forgotPassword({
        email: email.trim(),
      });

      navigate("/verify-reset-otp", {
        state: {
          email: email.trim(),
        },
      });

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        "Unable to send reset code."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard>

      <AuthHeader
        title="Forgot Password?"
        subtitle="Enter your registered email to reset your password."
      />

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <AuthInput
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          <Mail size={18} />

          {loading
            ? "Sending Code..."
            : "Send Reset Code"}
        </button>

      </form>


      <p className="auth-footer">

        <Link to="/login">
          <ArrowLeft size={15} />
          Back to Login
        </Link>

      </p>

    </AuthCard>
  );
}
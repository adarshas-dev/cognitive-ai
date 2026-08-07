import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";

import AuthCard from "../componentes/auth/AuthCard";
import AuthHeader from "../componentes/auth/AuthHeader";
import AuthInput from "../componentes/auth/AuthInput";
import PasswordInput from "../componentes/auth/PasswordInput";

import { register } from "../api/authApi";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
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

    setLoading(true);
    setError("");

    try {
      await register(form);

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard>
      <AuthHeader
        icon={UserPlus}
        title="Create Account"
        subtitle="Start generating AI-powered flashcards today"
      />

      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthInput
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <AuthInput
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <PasswordInput
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        {error && <p className="error-message">{error}</p>}

        <button className="btn btn-primary auth-button" disabled={loading}>
          {loading ? "Creating Account..." : "Register"}
        </button>
      </form>

      <p className="auth-footer">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthCard>
  );
}

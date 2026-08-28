import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";

import { login } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

export default function LoginForm({ onSuccess, redirect = true }) {
  const navigate = useNavigate();
  const { login: saveLogin } = useAuth();

  const [form, setForm] = useState({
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
      const res = await login(form);

      saveLogin(res.data);

      if (onSuccess) {
        onSuccess();
      }

      if (redirect) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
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

      <div className="forgot-password-row">
        <Link to="/forgot-password">Forgot password?</Link>
      </div>

      {error && <p className="error-message">{error}</p>}

      <button className="btn btn-primary auth-button" disabled={loading}>
        {loading ? "Signing In..." : "Login"}
      </button>
    </form>
  );
}

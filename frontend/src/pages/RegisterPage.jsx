import { useState } from "react";
import { Link } from "react-router-dom";

import AuthCard from "../componentes/auth/AuthCard";
import AuthHeader from "../componentes/auth/AuthHeader";
import AuthInput from "../componentes/auth/AuthInput";
import PasswordInput from "../componentes/auth/PasswordInput";

import { register, verifyOtp } from "../api/authApi";

export default function RegisterPage() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");

  const [verificationStep, setVerificationStep] = useState(false);

  const [loading, setLoading] = useState(false);

  const [verifying, setVerifying] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");


  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };


  const handleOtpChange = (e) => {

    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 6);

    setOtp(value);

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {

      await register(form);

      /*
       * Registration succeeded.
       * Stay on the same page and show OTP screen.
       */

      setVerificationStep(true);

      setSuccess(
        "Verification code sent to your email."
      );

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.message ||
        "Registration failed."
      );

    } finally {

      setLoading(false);

    }
  };


  const handleVerifyOtp = async (e) => {

    e.preventDefault();

    if (otp.length !== 6) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    setVerifying(true);
    setError("");
    setSuccess("");

    try {

      const response = await verifyOtp({
        email: form.email,
        otp: otp,
      });

      setSuccess(
        response.data?.message ||
        "Email verified successfully."
      );

      /*
       * Give the user a moment to see the success message,
       * then go to login.
       */

      setTimeout(() => {
        window.location.href = "/login";
      }, 1200);

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.message ||
        "Invalid verification code."
      );

    } finally {

      setVerifying(false);

    }
  };


  const handleBackToRegistration = () => {

    setVerificationStep(false);

    setOtp("");

    setError("");

    setSuccess("");

  };


  /*
   * ==========================
   * OTP VERIFICATION SCREEN
   * ==========================
   */

  if (verificationStep) {

    return (
      <AuthCard>

        <AuthHeader
          title="Verify Your Email"
          subtitle={`Enter the 6-digit code sent to ${form.email}`}
        />

        <form
          className="auth-form"
          onSubmit={handleVerifyOtp}
        >

          <div className="otp-input-wrapper">

            <input
              className="auth-input otp-input"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={handleOtpChange}
              autoFocus
            />

          </div>


          {success && (
            <p className="success-message">
              {success}
            </p>
          )}


          {error && (
            <p className="error-message">
              {error}
            </p>
          )}


          <button
            className="btn btn-primary auth-button"
            disabled={verifying || otp.length !== 6}
          >
            {verifying
              ? "Verifying..."
              : "Verify Email"}
          </button>


          <button
            type="button"
            className="otp-back-button"
            onClick={handleBackToRegistration}
            disabled={verifying}
          >
            Back to registration
          </button>

        </form>

      </AuthCard>
    );
  }


  /*
   * ==========================
   * REGISTRATION SCREEN
   * ==========================
   */

  return (
    <AuthCard>

      <AuthHeader
        title="Create Account"
        subtitle="Start generating AI-powered flashcards today"
      />


      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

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
  showRequirements={true}
/>


        {error && (
          <p className="error-message">
            {error}
          </p>
        )}


        <button
          className="btn btn-primary auth-button"
          disabled={loading}
        >
          {loading
            ? "Creating Account..."
            : "Register"}
        </button>

      </form>


      <p className="auth-footer">

        Already have an account?{" "}

        <Link to="/login">
          Login
        </Link>

      </p>

    </AuthCard>
  );
}
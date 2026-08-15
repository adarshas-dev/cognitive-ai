import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import AuthCard from "../componentes/auth/AuthCard";
import AuthHeader from "../componentes/auth/AuthHeader";

import { verifyResetOtp } from "../api/authApi";

export default function VerifyResetOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      navigate("/forgot-password");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the 6-digit OTP.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await verifyResetOtp({
        email,
        otp,
      });

      navigate("/reset-password", {
        state: {
          resetToken: res.data.resetToken,
        },
      });

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        "Invalid or expired OTP."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard>

      <AuthHeader
        title="Verify Your Email"
        subtitle={`Enter the 6-digit code sent to ${email}`}
      />

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <div className="reset-otp-icon">
          <ShieldCheck size={28} />
        </div>

        <input
          className="auth-input"
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) =>
            setOtp(
              e.target.value
                .replace(/\D/g, "")
                .slice(0, 6)
            )
          }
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
          {loading
            ? "Verifying..."
            : "Verify OTP"}
        </button>

      </form>

      <p className="auth-footer">
        <Link to="/forgot-password">
          <ArrowLeft size={15} />
          Change email
        </Link>
      </p>

    </AuthCard>
  );
}
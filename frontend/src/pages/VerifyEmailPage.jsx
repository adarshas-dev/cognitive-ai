import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import api from "../api/axios";

export default function VerifyEmailPage() {

  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {

    if (!token) {
      setStatus("error");
      setMessage("Verification link is missing or invalid.");
      return;
    }

    const verifyEmail = async () => {

      try {

        const response = await api.get(
          `/auth/verify?token=${encodeURIComponent(token)}`
        );

        setStatus("success");
        setMessage(response.data);

      } catch (err) {

        console.error("Email verification failed:", err);

        setStatus("error");

        setMessage(
          err.response?.data?.message ||
          "This verification link is invalid or has expired."
        );
      }
    };

    verifyEmail();

  }, [token]);

  return (
    <div className="verify-email-page">

      <div className="glass verify-email-card">

        {status === "loading" && (
          <>
            <div className="verify-icon loading">
              <Loader2 size={42} className="spin" />
            </div>

            <h1>Verifying your email...</h1>

            <p>
              Please wait while we verify your Cogin account.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="verify-icon success">
              <CheckCircle size={48} />
            </div>

            <h1>Email Verified!</h1>

            <p>
              {message}
            </p>

            <Link
              to="/login"
              className="btn btn-primary verify-button"
            >
              Go to Login
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <div className="verify-icon error">
              <XCircle size={48} />
            </div>

            <h1>Verification Failed</h1>

            <p>
              {message}
            </p>

            <Link
              to="/login"
              className="btn btn-primary verify-button"
            >
              Back to Login
            </Link>
          </>
        )}

      </div>

    </div>
  );
}
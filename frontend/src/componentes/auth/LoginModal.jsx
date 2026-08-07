import { Link } from "react-router-dom";
import { X } from "lucide-react";

import AuthHeader from "./AuthHeader";
import LoginForm from "./LoginForm";

export default function LoginModal({
  open,
  onClose,
  onLoginSuccess,
}) {
  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-card glass"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="modal-header">
          <AuthHeader
            title="Sign in to continue"
            subtitle="Login to generate AI flashcards."
          />
        </div>

        <LoginForm
          redirect={false}
          onSuccess={onLoginSuccess}
        />

        <div className="modal-divider">
          <span>or</span>
        </div>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link
            to="/register"
            onClick={onClose}
          >
            Sign up →
          </Link>
        </p>
      </div>
    </div>
  );
}
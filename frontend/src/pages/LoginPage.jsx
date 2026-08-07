import { Link } from "react-router-dom";

import AuthCard from "../componentes/auth/AuthCard";
import AuthHeader from "../componentes/auth/AuthHeader";
import LoginForm from "../componentes/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthCard>

      <AuthHeader
        title="Welcome Back"
        subtitle="Login to continue learning"
      />

      <LoginForm />

      <p className="auth-footer">
        Don't have an account?{" "}
        <Link to="/register">
          Register
        </Link>
      </p>

    </AuthCard>
  );
}
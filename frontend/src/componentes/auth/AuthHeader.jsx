import { Brain } from "lucide-react";

export default function AuthHeader({
  title,
  subtitle,
}) {
  return (
    <div className="auth-header">

      <div className="auth-logo">
        <Brain size={42} />
      </div>

      <h1 className="auth-title">
        {title}
      </h1>

      <p className="auth-subtitle">
        {subtitle}
      </p>

    </div>
  );
}
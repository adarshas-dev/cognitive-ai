import logo from "../../assets/cogin-logo.png";

export default function AuthHeader({
  title,
  subtitle,
}) {
  return (
    <div className="auth-header">

      <div className="auth-logo">
        <img src={logo} alt="Cogin logo" />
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
export default function AuthCard({ children }) {
  return (
    <div className="auth-page">
      <div className="glass auth-card">
        {children}
      </div>
    </div>
  );
}
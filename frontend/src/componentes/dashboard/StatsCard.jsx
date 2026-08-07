export default function StatsCard({
  title,
  value,
  icon,
  onClick,
}) {
  return (
    <div
      className="stats-card glass"
      onClick={onClick}
    >
      <div className="stats-icon">
        {icon}
      </div>

      <div className="stats-content">
        <h3>{value}</h3>
        <p>{title}</p>
      </div>
    </div>
  );
}
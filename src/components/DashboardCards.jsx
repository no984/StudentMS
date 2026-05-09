export default function DashboardCard({ title, value, icon, color }) {
  return (
    <div className="dash-card hover-lift" style={{ borderTopColor: color }}>
      <div className="dash-icon" style={{ background: color }}>{icon}</div>
      <div>
        <div className="dash-value">{value}</div>
        <div className="dash-title">{title}</div>
      </div>
    </div>
  );
}

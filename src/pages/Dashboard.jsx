import DashboardCard from '../components/DashboardCards.jsx';

export default function Dashboard({ students, loading }) {
  if (loading) return <div className="loading">Loading students from API...</div>;

  const total = students.length;
  const active = students.filter((s) => s.status === 'Active').length;
  const inactive = total - active;
  const gradeA = students.filter((s) => s.grade === 'A').length;

  return (
    <section>
      <h1 className="page-title">Dashboard</h1>
      <p className="muted">Overview of student data</p>
      <div className="dash-grid">
        <DashboardCard title="Total Students" value={total} icon="👥" color="#6366f1" />
        <DashboardCard title="Active" value={active} icon="✅" color="#10b981" />
        <DashboardCard title="Inactive" value={inactive} icon="⏸" color="#f59e0b" />
        <DashboardCard title="Grade A" value={gradeA} icon="🏆" color="#ef4444" />
      </div>
    </section>
  );
}

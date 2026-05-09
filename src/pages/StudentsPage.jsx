import { useMemo, useState } from 'react';
import StudentCard from '../components/StudentCard.jsx';

export default function StudentsPage({ students, loading, onDelete }) {
  const [search, setSearch] = useState('');
  const [grade, setGrade] = useState('All');

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchName = s.name.toLowerCase().includes(search.toLowerCase());
      const matchGrade = grade === 'All' || s.grade === grade;
      return matchName && matchGrade;
    });
  }, [students, search, grade]);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <section>
      <h1 className="page-title">Students</h1>
      <div className="toolbar">
        <input
          type="text"
          placeholder="🔍 Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={grade} onChange={(e) => setGrade(e.target.value)}>
          <option>All</option>
          <option>A</option><option>B</option><option>C</option><option>D</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="muted">No students found.</p>
      ) : (
        <div className="students-grid">
          {filtered.map((s) => (
            <StudentCard key={s.id} student={s} onDelete={onDelete} />
          ))}
        </div>
      )}
    </section>
  );
}

import { Link } from 'react-router-dom';

const gradeColors = {
  A: 'grade-a',
  B: 'grade-b',
  C: 'grade-c',
  D: 'grade-d',
};

export default function StudentCard({ student, onDelete }) {
  const initials = student.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="student-card hover-lift">
      <div className="student-card__header">
        <div className="student-card__avatar">
          {student.image ? (
            <img src={student.image} alt={student.name} loading="lazy" />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className="student-card__heading">
          <h3 className="student-card__name">{student.name}</h3>
          <p className="student-card__major">{student.major || 'Undeclared'}</p>
        </div>
        <span className={`badge ${gradeColors[student.grade] || ''}`}>{student.grade}</span>
      </div>

      <div className="student-card__meta">
        <div className="meta-row">
          <span className="meta-label">🎂 Age</span>
          <span>{student.age}</span>
        </div>
        <div className="meta-row">
          <span className="meta-label">📊 GPA</span>
          <span>{student.gpa ?? '—'}</span>
        </div>
        <div className="meta-row">
          <span className="meta-label">📅 Year</span>
          <span>{student.enrollmentYear ?? '—'}</span>
        </div>
        <div className="meta-row">
          <span className="meta-label">📍 Status</span>
          <span className={`status-pill ${student.status === 'Active' ? 'is-active' : 'is-inactive'}`}>
            {student.status}
          </span>
        </div>
      </div>

      {student.email && (
        <p className="student-card__email" title={student.email}>
          ✉ {student.email}
        </p>
      )}

      <div className="student-card__actions">
        <Link to={`/student/${student.id}`} className="btn btn-primary btn-sm">
          View
        </Link>
        <Link to={`/edit-student/${student.id}`} className="btn btn-secondary btn-sm">
          Edit
        </Link>
        <button onClick={() => onDelete(student.id)} className="btn btn-danger btn-sm">
          Delete
        </button>
      </div>
    </article>
  );
}

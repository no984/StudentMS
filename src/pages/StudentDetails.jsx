import { Link, useNavigate, useParams } from 'react-router-dom';

export default function StudentDetails({ students, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((s) => String(s.id) === String(id));

  if (!student) {
    return (
      <section>
        <h1 className="page-title">Student not found</h1>
        <Link to="/students" className="btn btn-primary">Back to list</Link>
      </section>
    );
  }

  const handleDelete = () => {
    if (confirm('Delete this student?')) {
      onDelete(student.id);
      navigate('/students');
    }
  };

  const Field = ({ label, value }) => (
    <div className="detail-field">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value || '—'}</span>
    </div>
  );

  return (
    <section className="details fade-in">
      <div className="details-hero">
        {student.image ? (
          <img src={student.image} alt={student.name} className="details-avatar" />
        ) : (
          <div className="details-avatar details-avatar--placeholder">
            {student.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
          </div>
        )}
        <div>
          <h1 className="page-title" style={{ marginBottom: '0.25rem' }}>{student.name}</h1>
          <p className="muted">{student.major || 'Undeclared'} · ID #{student.id}</p>
          <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
            <span className={`grade grade-${student.grade}`}>Grade {student.grade}</span>
            <span className={`status status-${student.status.toLowerCase()}`}>{student.status}</span>
          </div>
        </div>
      </div>

      <div className="details-grid">
        <Field label="Age" value={student.age} />
        <Field label="GPA" value={student.gpa} />
        <Field label="Enrollment Year" value={student.enrollmentYear} />
        <Field label="Email" value={student.email} />
        <Field label="Phone" value={student.phone} />
        <Field label="Address" value={student.address} />
      </div>

      <div className="details-card">
        <h3 style={{ marginTop: 0 }}>Notes</h3>
        <p style={{ margin: 0 }}>{student.notes || 'No notes available.'}</p>
      </div>

      <div className="card-actions">
        <Link to={`/edit-student/${student.id}`} className="btn btn-secondary">Edit</Link>
        <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        <Link to="/students" className="btn btn-primary">Back</Link>
      </div>
    </section>
  );
}

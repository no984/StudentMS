import { useNavigate, useParams, Link } from 'react-router-dom';
import StudentForm from '../components/StudentForm.jsx';

export default function EditStudent({ students, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((s) => String(s.id) === String(id));

  if (!student) {
    return (
      <section>
        <h1 className="page-title">Student not found</h1>
        <Link to="/students" className="btn btn-primary">Back</Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="page-title">Edit Student</h1>
      <StudentForm
        initial={student}
        submitLabel="Update Student"
        onSubmit={(data) => {
          onUpdate(student.id, data);
          navigate(`/student/${student.id}`);
        }}
      />
    </section>
  );
}

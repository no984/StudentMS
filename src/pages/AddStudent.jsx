import { useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm.jsx';

export default function AddStudent({ onAdd }) {
  const navigate = useNavigate();
  return (
    <section>
      <h1 className="page-title">Add Student</h1>
      <StudentForm
        submitLabel="Add Student"
        onSubmit={(data) => {
          onAdd(data);
          navigate('/students');
        }}
      />
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import AddStudent from './pages/AddStudent.jsx';
import EditStudent from './pages/EditStudent.jsx';
import StudentDetails from './pages/StudentDetails.jsx';
import NotFound from './pages/NotFound.jsx';
import localStudents from './data/students.json';

const STORAGE_KEY = 'students_data_v3';
// ⭐ Option 1: Public API (DummyJSON) — GET only
const API_URL = 'https://dummyjson.com/users?limit=12';

const grades = ['A', 'B', 'C', 'D'];
const statuses = ['Active', 'Inactive'];
const majors = [
  'Computer Science',
  'Business Administration',
  'Mechanical Engineering',
  'Graphic Design',
  'Architecture',
  'Pharmacy',
  'Medicine',
  'Law',
];

// Map DummyJSON user → student shape (GET request only — Add/Delete handled in React state)
function mapApiUserToStudent(u, idx) {
  return {
    id: u.id ?? Date.now() + idx,
    name: `${u.firstName} ${u.lastName}`,
    age: u.age || 18 + (idx % 10),
    grade: grades[idx % grades.length],
    status: statuses[idx % 2],
    email: u.email || `${u.username}@university.edu`,
    phone: u.phone || '+20 100 000 0000',
    major: majors[idx % majors.length],
    gpa: Number((2.5 + ((idx * 13) % 15) / 10).toFixed(2)),
    enrollmentYear: 2020 + (idx % 5),
    address: u.address ? `${u.address.city}, ${u.address.country || ''}`.trim() : 'N/A',
    notes: u.company?.title || 'Imported from DummyJSON API',
    image: u.image || `https://i.pravatar.cc/150?u=${u.id}`,
  };
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        setStudents(JSON.parse(cached));
        setLoading(false);
        return;
      } catch {}
    }
    // ⭐ Option 1: GET from public API
    fetch(API_URL)
      .then((r) => {
        if (!r.ok) throw new Error('API request failed');
        return r.json();
      })
      .then((data) => {
        const mapped = (data.users || []).map(mapApiUserToStudent);
        // Merge with Option 3: local students.json bundled with the project
        setStudents([...localStudents, ...mapped]);
      })
      .catch((e) => {
        // Fallback to bundled local JSON
        setError(`${e.message} — using local data`);
        setStudents(localStudents);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, loading]);

  const addStudent = (s) => setStudents((prev) => [{ ...s, id: Date.now() }, ...prev]);
  const deleteStudent = (id) => setStudents((prev) => prev.filter((s) => s.id !== id));
  const updateStudent = (id, updated) =>
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updated } : s)));

  const resetData = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  return (
    <div className="app">
      <Navbar onReset={resetData} />
      <main className="container fade-in">
        {error && <div className="alert">⚠ {error}</div>}
        <Routes>
          <Route path="/" element={<Dashboard students={students} loading={loading} />} />
          <Route
            path="/students"
            element={
              <StudentsPage students={students} loading={loading} onDelete={deleteStudent} />
            }
          />
          <Route path="/add-student" element={<AddStudent onAdd={addStudent} />} />
          <Route
            path="/edit-student/:id"
            element={<EditStudent students={students} onUpdate={updateStudent} />}
          />
          <Route
            path="/student/:id"
            element={<StudentDetails students={students} onDelete={deleteStudent} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

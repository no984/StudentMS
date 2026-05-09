import { useState } from 'react';

const empty = {
  name: '',
  age: '',
  grade: 'A',
  status: 'Active',
  email: '',
  phone: '',
  major: '',
  gpa: '',
  enrollmentYear: new Date().getFullYear(),
  address: '',
  notes: '',
  image: '',
};

export default function StudentForm({ initial, onSubmit, submitLabel = 'Save' }) {
  const [form, setForm] = useState({ ...empty, ...(initial || {}) });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Name must be at least 2 chars';
    const age = Number(form.age);
    if (!age || age < 16 || age > 60) e.age = 'Age must be between 16 and 60';
    if (!['A', 'B', 'C', 'D'].includes(form.grade)) e.grade = 'Invalid grade';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email';
    if (form.gpa !== '' && (Number(form.gpa) < 0 || Number(form.gpa) > 4)) e.gpa = 'GPA must be 0-4';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      age: Number(form.age),
      gpa: form.gpa === '' ? null : Number(form.gpa),
      enrollmentYear: Number(form.enrollmentYear) || new Date().getFullYear(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="student-form fade-in">
      <div className="form-grid">
        <label>
          Full Name *
          <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
          {errors.name && <span className="err">{errors.name}</span>}
        </label>

        <label>
          Age *
          <input type="number" name="age" value={form.age} onChange={handleChange} placeholder="20" />
          {errors.age && <span className="err">{errors.age}</span>}
        </label>

        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="student@email.com" />
          {errors.email && <span className="err">{errors.email}</span>}
        </label>

        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+20 100 000 0000" />
        </label>

        <label>
          Major
          <input name="major" value={form.major} onChange={handleChange} placeholder="Computer Science" />
        </label>

        <label>
          GPA (0-4)
          <input type="number" step="0.01" name="gpa" value={form.gpa} onChange={handleChange} placeholder="3.5" />
          {errors.gpa && <span className="err">{errors.gpa}</span>}
        </label>

        <label>
          Enrollment Year
          <input type="number" name="enrollmentYear" value={form.enrollmentYear} onChange={handleChange} />
        </label>

        <label>
          Grade
          <select name="grade" value={form.grade} onChange={handleChange}>
            <option>A</option><option>B</option><option>C</option><option>D</option>
          </select>
        </label>

        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </label>

        <label>
          Address
          <input name="address" value={form.address} onChange={handleChange} placeholder="City, Country" />
        </label>

        <label className="full">
          Image URL
          <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
        </label>

        <label className="full">
          Notes
          <textarea name="notes" value={form.notes} onChange={handleChange} rows="3" />
        </label>
      </div>

      <button type="submit" className="btn btn-primary">{submitLabel}</button>
    </form>
  );
}

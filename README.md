# Student Management System

a react app for managing students, fetches data from an api and lets you add/edit/delete students.

## what it does

- dashboard shows basic stats (total students, how many active, grades etc)
- list of all students with filter/sort
- add new students
- edit existing ones
- dark mode (why not)
- works on mobile too

## tech used

- React 18
- Vite
- React Router
- plain CSS

## how to run

```bash
npm install
npm run dev
```

opens on `http://localhost:5173`

for production build:

```bash
npm run build
npm run preview
```

## data

pulls from `https://dummyjson.com/users?limit=12` when the app loads, maps the response to the student model and saves it in localStorage.

if the api fails it just uses the local `students.json` file as backup.

add/delete/edit operations are only in react state — nothing gets saved to any server.

## project files

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── DashboardCards.jsx
│   ├── StudentCard.jsx
│   └── StudentForm.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── StudentsPage.jsx
│   ├── AddStudent.jsx
│   ├── EditStudent.jsx
│   ├── StudentDetails.jsx
│   └── NotFound.jsx
├── context/
│   └── ThemeContext.jsx
├── data/
│   └── students.json
├── App.jsx
├── App.css
└── main.jsx
```

## student object looks like this

```js
{
  (id,
    name,
    age,
    grade,
    status,
    email,
    phone,
    major,
    gpa,
    enrollmentYear,
    address,
    notes,
    image);
}
```

## notes

- no backend, everything is client side
- data resets if you clear localStorage
- localStorage key is `students_data_v3`
- 404 page for wrong routes

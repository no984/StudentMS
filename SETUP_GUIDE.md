# Student Management System v3 - Setup Guide

## Quick Start

### 1. Extract the Archive
```bash
# For Linux/Mac:
tar -xzf student-management-system-v3-final.tar.gz
cd v0-project

# For Windows (using 7-Zip or built-in extractor):
# Right-click → Extract All
# Navigate to v0-project folder
```

### 2. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 3. Start Development Server
```bash
npm run dev
# or
pnpm dev
```

The application will open at: **http://localhost:5173**

### 4. Build for Production
```bash
npm run build
# or
pnpm build
```

### 5. Preview Production Build
```bash
npm run preview
# or
pnpm preview
```

---

## Project Overview

### ⭐ Option 1: Public API (DummyJSON) - IMPLEMENTED

This is the recommended approach and is already configured in the application:

- **Data Source**: DummyJSON API (`https://dummyjson.com/users?limit=12`)
- **Request Method**: GET only (no POST/PUT/DELETE to API)
- **Data Handling**: Maps API response to student data model
- **Add/Delete Operations**: Handled entirely in React state (client-side)
- **Session Storage**: Uses browser localStorage for data caching
- **Fallback**: Uses bundled `students.json` if API fails

### How It Works

1. **App Loads**:
   - Checks browser localStorage for cached data
   - If found, displays cached data immediately

2. **First Load**:
   - Fetches 12 users from DummyJSON API
   - Maps each user to student data structure
   - Merges with bundled local students

3. **Add/Edit/Delete**:
   - All operations happen in React state only
   - Data is NOT sent back to the API
   - localStorage is updated for session persistence

4. **Network Issues**:
   - If API fails, falls back to bundled `students.json`
   - User sees error message but app continues working

---

## Project Structure

```
student-management-system-v3/
│
├── README.md                 # Complete project documentation
├── SETUP_GUIDE.md           # This file
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── index.html               # HTML entry point
│
├── src/
│   ├── App.jsx              # Main app with routing and API logic
│   ├── App.css              # Global styles
│   ├── main.jsx             # React DOM mount point
│   │
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx       # Top navigation with theme toggle
│   │   ├── DashboardCards.jsx  # Statistics display
│   │   ├── StudentCard.jsx  # Student list item
│   │   └── StudentForm.jsx  # Add/Edit form
│   │
│   ├── pages/               # Page components (route handlers)
│   │   ├── Dashboard.jsx    # Home/Dashboard page
│   │   ├── StudentsPage.jsx # Students list page
│   │   ├── AddStudent.jsx   # Add new student page
│   │   ├── EditStudent.jsx  # Edit student page
│   │   ├── StudentDetails.jsx # View single student
│   │   └── NotFound.jsx     # 404 page
│   │
│   ├── context/             # React context
│   │   └── ThemeContext.jsx # Dark/Light mode
│   │
│   └── data/
│       └── students.json    # Fallback student data
```

---

## API Integration Details

### DummyJSON Configuration

**Endpoint**: `https://dummyjson.com/users?limit=12`

**Request**:
```javascript
fetch('https://dummyjson.com/users?limit=12')
  .then(r => r.json())
  .then(data => console.log(data.users))
```

**Response Structure**:
```json
{
  "users": [
    {
      "id": 1,
      "firstName": "Emily",
      "lastName": "Johnson",
      "age": 28,
      "email": "emily.johnson@x.dummyjson.com",
      "phone": "+81 965-431-3024",
      "address": { "city": "New York", "country": "USA" },
      "image": "https://dummyjson.com/icon/emilys/128"
    },
    ...
  ]
}
```

### Data Mapping

DummyJSON users are mapped to Student model:

| DummyJSON Field | Student Field |
|-----------------|---------------|
| id              | id            |
| firstName + lastName | name      |
| age             | age           |
| email           | email         |
| phone           | phone         |
| address.city    | address       |
| image           | image         |
| (generated)     | grade (A-D)   |
| (generated)     | status (Active/Inactive) |
| (generated)     | major (CS, Business, etc.) |
| (generated)     | gpa (2.5-4.0) |
| (generated)     | enrollmentYear (2020-2024) |

---

## Features

### Dashboard
- **Total Students**: Count of all students
- **Active Students**: Students with "Active" status
- **Inactive Students**: Students with "Inactive" status
- **Grade A Students**: Count of students with "A" grade
- Real-time stats updates

### Student Management
- **View All**: Browse students in grid/list format
- **Add New**: Create new student records
- **Edit**: Update existing student information
- **View Details**: See comprehensive student profile
- **Delete**: Remove student from list

### User Experience
- **Dark Mode**: Theme toggle in navbar
- **Loading States**: Shows loading indicator while fetching data
- **Error Handling**: Graceful fallback if API fails
- **Responsive Design**: Works on desktop, tablet, mobile
- **Fast Navigation**: React Router for instant page transitions

---

## Troubleshooting

### Issue: "npm run dev" doesn't work
**Solution**: Make sure you're in the project directory
```bash
cd student-management-system-v3
npm run dev
```

### Issue: "Cannot find module" errors
**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: API not loading data
**Solution**: The app should fall back to bundled data. Check:
- Your internet connection
- DummyJSON API status (https://dummyjson.com)
- Browser console for error messages

### Issue: Port 5173 already in use
**Solution**: Use a different port
```bash
npm run dev -- --port 3000
```

### Issue: Styles not loading
**Solution**: Clear cache and rebuild
```bash
npm run build
npm run preview
```

---

## Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.3.1 | UI framework |
| React DOM | 18.3.1 | DOM rendering |
| React Router | 6.28.0 | Routing |
| Vite | 5.4.10 | Build tool |
| Vitejs Plugin React | 4.3.3 | Vite plugin |
| Node.js | 18+ | Runtime |
| npm | 10+ | Package manager |

---

## Configuration Files

### package.json
Defines project dependencies and scripts:
- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build

### vite.config.js
Vite bundler configuration with React plugin

### index.html
HTML entry point with root div for React mount

---

## Best Practices

1. **Always run `npm install`** after extracting the archive
2. **Use `npm run dev`** for development (HMR enabled)
3. **Check console** for any API or React errors
4. **Test all pages** after setup
5. **Verify API connectivity** if data doesn't load

---

## Performance Tips

- Development build uses HMR for instant updates
- Production build is optimized with code splitting
- localStorage caches API responses for faster loads
- Images use external CDN (Gravatar) for smaller bundle

---

## API Alternatives

If you want to use a different public API instead of DummyJSON:

### JSONPlaceholder
```javascript
// JSONPlaceholder doesn't have user profiles with full data
// but can be adapted for posts/todos
const API_URL = 'https://jsonplaceholder.typicode.com/users';
```

### Local Fallback
The app includes bundled `students.json` which is used if:
- API request fails
- Network is unavailable
- API response is invalid

---

## Next Steps

1. ✅ Extract the archive
2. ✅ Run `npm install`
3. ✅ Run `npm run dev`
4. ✅ Open http://localhost:5173
5. ✅ Test all features
6. ✅ Build for production: `npm run build`

---

## Support & Documentation

- **Full Documentation**: See `README.md` in project root
- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **React Router**: https://reactrouter.com
- **DummyJSON**: https://dummyjson.com

---

**Version**: 3.0.0  
**Last Updated**: May 2026  
**API**: DummyJSON (Public API - GET requests only)

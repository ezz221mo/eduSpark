# eduSpark — Project Guide

## Stack

| Layer | Tech |
|-------|------|
| Framework | React 19.2.4 + Vite 8 |
| Language | TypeScript 5 |
| Routing | React Router DOM v7 (BrowserRouter, `<Link>`, `useNavigate`) |
| Styling | CSS Modules (`src/assets/css/*.module.css`) |
| Icons | Font Awesome 7 (CDN), react-icons 5 |
| HTTP | Axios (`src/api/axios.js`) |
| Charts | Chart.js 4 |
| Auth | @react-oauth/google, js-cookie |
| API | zed.techcrafter.dev |

## Dev Server

```bash
npm run dev      # Vite dev server
npm run build    # tsc + vite build
npm run lint     # ESLint
```

## Directory Layout

```
src/
├── api/            # axios.js — base API config
├── assets/css/     # CSS Modules (one per page/component)
├── components/     # React components, organized by feature
├── config/         # App config
├── data/           # Static data
├── hooks/          # Custom React hooks
├── pages/          # Page components
├── Routes/
│   └── AppRoutes.jsx  # All routes (BrowserRouter + Routes)
├── services/       # API service functions
├── types/          # TypeScript types
├── App.tsx
└── main.tsx
```

## Routing

All routes are in `src/Routes/AppRoutes.jsx`. Key routes:

| Path | Page |
|------|------|
| `/` | AdminDashboard |
| `/AdminDashboard` | AdminDashboard |
| `/Courses` | Courses |
| `/CoursesAdmin` | CoursesAdmin |
| `/CreateLesson` | CreateLesson |
| `/courseBuilder` | CourseBuilder |
| `/CourseDetail` | CourseDetail |
| `/StudentHome` | StudentHomePage |
| `/TeacherDashboard` | TeacherDashboard |
| `/TeachersAdmin` | TeacherAdminPage |
| `/TeachersPage` | TeachersPage |
| `/StudentsPage` | StudentsPage |
| `/UsersAdmin` | UsersAdmin |
| `/Reports` | ReportsPage |
| `/Payments` | PaymentsPage |
| `/Schedule` | Schedule |
| `/Settings` | Settings |
| `/SystemLogs` | SystemLogs |
| `/CourseApprovalsPage` | CourseApprovalsPage |
| `/Messages` | Messages |
| `/Sparky` | Sparky |
| `/ParentDashboard` | ParentDashboard |
| `/ProfileAdmin` | ProfileAdmin |
| `/login` | LoginPage |
| `/Register` | RegisterPage |
| `/ForgotPassword` | ForgotPassword |

## Navigation Rules

**Always use React Router — never `<a href>` or `window.location.href` for internal routes.**

```tsx
// Links
import { Link } from "react-router-dom";
<Link to="/Courses">الكورسات</Link>

// Programmatic navigation
import { useNavigate } from "react-router-dom";
const navigate = useNavigate();
navigate('/TeacherDashboard');
```

The project previously had hardcoded `.html` hrefs (e.g. `href="courses.html"`) — these have all been replaced with `<Link to="...">`. Do not reintroduce `.html` links.

## CSS Modules

Each component uses a dedicated CSS module:

```tsx
import styles from "../../assets/css/admin.module.css";
<div className={styles["card"]}>...</div>
```

## API

Base config in `src/api/axios.js`. Services in `src/services/`. Remote API: `zed.techcrafter.dev`.

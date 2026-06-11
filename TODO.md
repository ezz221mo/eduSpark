# eduSpark — TODO

## Project Summary

Multi-role LMS (Learning Management System) built with **React 19 + Vite + TypeScript** (mostly JSX).  
Backend API: `https://zed.techcrafter.dev/api/v1`  
Auth: JWT via `localStorage`, Google OAuth (not yet configured).  
CSS: per-feature CSS Modules under `src/assets/css/`.

### Roles & Pages
| Role    | Key Pages |
|---------|-----------|
| Admin   | AdminDashboard, UsersAdmin, CoursesAdmin, StudentsPage, TeachersPage, CourseApprovalsPage, ReportsPage, RolePage |
| Teacher | TeacherDashboard, TeacherCourses, CourseBuilder, CourseEdit, CreateLesson, StudentTeacher, profileTeacher |
| Student | StudentHome, DashboardPage, CourseStudent, CourseDetail, Cart, CheckoutPage, Courses |
| Parent  | ParentDashboard |
| Public  | IndexPage (landing), LoginPage, RegisterPage, ForgotPassword, Sparky (AI chat), VoicePage |

---

## 🔴 Critical

- [ ] **No auth guards / protected routes** — all routes are publicly accessible; `/` goes straight to AdminDashboard. Add role-based route protection.
- [ ] **Google OAuth `clientId` is placeholder** — `App.tsx` has `"YOUR_GOOGLE_CLIENT_ID"`. Replace with real client ID or disable GoogleOAuthProvider until ready.
- [ ] **Empty files** — `src/config/roles.js`, `src/services/aiService.js`, `src/hooks/useLogin.js` are 1-line blank files. Implement or remove.
- [x] **`teacherAdmin` page has no route** — Added `/TeachersAdmin` route in `AppRoutes.jsx`, fixed `class`→`className` in page.

---

## 🟠 High Priority

- [ ] **Inconsistent axios usage** — `coursesApi.js` and `userService.js` import bare `axios` and manually attach tokens. Migrate all API calls to the configured `axiosInstance` from `src/api/axios.js` which already handles auth headers and 401 redirects.
- [ ] **Mock data still wired into components** — `src/data/` contains static JS files (courses.js, students.js, teachers.js, usersData.js, etc.). Audit which components still read from these and replace with real API calls.
- [ ] **Register flow incomplete** — `authService.js` has `signupUser` but the Register page components (StudentForm, TeacherForm, ParentForm) need verification that they call this correctly and handle role assignment.
- [ ] **`RolePage` / role manager** — `src/config/roles.js` is empty; the RoleManager components reference roles but have no source of truth. Define roles and wire to backend.
- [ ] **Sparky AI chat** — `src/services/aiService.js` is empty. Implement AI service calls or integrate with backend AI endpoint.
- [ ] **VoicePage** — `MicSection` component exists but voice-to-text / speech recognition logic needs implementing.

---

## 🟡 Medium Priority

- [ ] **No global state** — no Redux/Zustand/Context. Each hook manages local state. Consider a lightweight auth context to share `user`, `role`, and `token` across components.
- [ ] **Course flow not end-to-end** — CourseBuilder → CreateLesson → CourseEdit exist as separate pages with no clear navigation path between them. Define and implement the full teacher course creation flow.
- [ ] **Cart & Checkout** — `useCart.js` hook exists; verify it integrates with a backend cart/order API and not just local state. Payment gateway integration is absent.
- [ ] **`forgotPassword` in authService** has a hardcoded full URL instead of using the axiosInstance base URL. Fix to use relative path `/auth/forgot-password`.
- [ ] **Mixed JS / TSX** — entry file is `.tsx` but all pages and components are `.jsx` with no type annotations. Gradually migrate to TypeScript or at minimum add PropTypes.
- [ ] **Naming inconsistencies** — page files use mixed casing (`Courese-student.jsx`, `course_approvals-admin.jsx`). Standardize to PascalCase.

---

## 🟢 Nice to Have / Polish

- [ ] Add a shared `<ProtectedRoute role={...}>` wrapper component.
- [ ] Centralise all API base URLs — currently some files hardcode `https://zed.techcrafter.dev/api/v1` inline instead of reading from env var (`VITE_API_BASE_URL`).
- [ ] Add loading skeletons / error boundaries to all data-fetching pages.
- [ ] Dark-mode support — `useTheme.js` hook exists but theme toggling is not wired into the CSS Module styles.
- [ ] Responsive audit — confirm all dashboards work on mobile (`useMobileMenu` hook exists but not all pages import it).
- [ ] Replace hardcoded Arabic date strings in `AdminDashboard.jsx` with dynamic `Date` formatting.
- [ ] Write at least smoke tests for auth flow (login → redirect → protected page).

---

## Done ✅

- Vite + React 19 project scaffold
- React Router v7 routing with all main pages registered
- Axios instance with JWT interceptor and 401 auto-redirect
- Auth service: login, signup, forgot-password
- Per-feature CSS Modules structure
- Chart.js integration (BarChart, DonutChart, HealthBars)
- Multi-role Register form (Student / Teacher / Parent tabs)
- Course detail, course student view, course builder UI shells
- Admin dashboard stats, charts, users table, activity feed
- Teacher dashboard with grading table, performance chart
- Parent dashboard with learning chart, assignments, feedback

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import MainLayout from "../components/layout/MainLayout";
import AdminLayout from "../components/layout/AdminLayout";
import TeacherLayout from "../components/layout/TeacherLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";

import AdminDashboard from "../pages/AdminDashboard";
import Cart from "../pages/Cart";
import ChangePassword from "../pages/ChangePassword";
import CourseApprovalsPage from "../pages/course_approvals-admin";
import CourseStudent from "../pages/Courese-student";
import CourseBuilder from "../pages/CourseBuilder";
import TeacherCoursesPage from "../pages/courses-teacher";
import CoursesAdmin from "../pages/courses-admin";
import Courses from "../pages/Courses";
import CreateLesson from "../pages/create-lesson";
import DashboardPage from "../pages/DashboardPage";
import ForgotPassword from "../pages/ForgotPassword";
import IndexPage from "../pages/indexPage";
import ParentDashboard from "../pages/ParentDashboard";
import CheckoutPage from "../pages/CheckoutPage";
import TeacherProfilePage from "../pages/profileTeacher";
import RegisterPage from "../pages/Register";
import ReportsPage from "../pages/reportAdmin";
import LoginPage from "../pages/LoginPage";
import Sparky from "../pages/sparky";
import StudentsPage from "../pages/studentAdmin";
import StudentTeacher from "../pages/studentTeacher";
import StudentHomePage from "../pages/student";
import TeacherDashboard from "../pages/TeacherDashboard";
import TeacherAdminPage from "../pages/teacherAdmin";
import TeachersPage from "../pages/TeachersPage";
import ProfileAdmin from "../pages/ProfileAdmin";
import SystemLogs from "../pages/SystemLogs";
import Settings from "../pages/Settings";
import Schedule from "../pages/Schedule";
import Messages from "../pages/Messages";
import Library from "../pages/Library";
import UsersAdmin from "../pages/UsersAdmin";
import PaymentsPage from "../pages/PaymentsPage";
import VoicePage from "../pages/VoicePage";
import AboutUs from "../pages/AboutUs";
import CourseDetail from "../pages/Course-detail";
import CourseEdit from "../pages/course-editor-teacher";
import UnauthorizedPage from "../pages/UnauthorizedPage";
import NotFoundPage from "../pages/NotFoundPage";

const { STUDENT, PARENT, TEACHER, ADMIN } = {
  STUDENT: "student",
  PARENT: "parent",
  TEACHER: "teacher",
  ADMIN: "admin",
};

function RedirectByRole() {
  const { role, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  const map = {
    student: "/StudentHome",
    parent: "/ParentDashboard",
    teacher: "/TeacherDashboard",
    admin: "/AdminDashboard",
  };
  return <Navigate to={map[role] || "/"} replace />;
}

export default function AppRoutes() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>

        {/* ── Public (MainLayout) ── */}
        <Route element={<MainLayout />}>
          <Route path="/"           element={<IndexPage />} />
          <Route path="/courses"    element={<Courses />} />
          <Route path="/teachers"   element={<TeachersPage />} />
          <Route path="/teacher/:id" element={<TeacherProfilePage />} />
          <Route path="/voice"      element={<VoicePage />} />
          <Route path="/about"      element={<AboutUs />} />
          <Route path="/course-detail/:id" element={<CourseDetail />} />
          <Route path="/course-detail" element={<CourseDetail />} />

          {/* Student-protected under main layout */}
          <Route path="/DashboardPage" element={
            <ProtectedRoute roles={[STUDENT]}>
              <DashboardPage />
            </ProtectedRoute>
          } />
          <Route path="/StudentHome" element={
            <ProtectedRoute roles={[STUDENT]}>
              <StudentHomePage />
            </ProtectedRoute>
          } />
          <Route path="/CourseStudent" element={
            <ProtectedRoute roles={[STUDENT, TEACHER, ADMIN]}>
              <CourseStudent />
            </ProtectedRoute>
          } />
          <Route path="/cart" element={
            <ProtectedRoute roles={[STUDENT]}>
              <Cart />
            </ProtectedRoute>
          } />
          <Route path="/CheckoutPage" element={
            <ProtectedRoute roles={[STUDENT]}>
              <CheckoutPage />
            </ProtectedRoute>
          } />
          <Route path="/sparky" element={
            <ProtectedRoute roles={[STUDENT, TEACHER, ADMIN]}>
              <Sparky />
            </ProtectedRoute>
          } />

          {/* Parent */}
          <Route path="/ParentDashboard" element={
            <ProtectedRoute roles={[PARENT, ADMIN]}>
              <ParentDashboard />
            </ProtectedRoute>
          } />
        </Route>

        {/* ── Auth Routes ── */}
        <Route path="/login"          element={<LoginPage />} />
        <Route path="/register"       element={<RegisterPage />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
        <Route path="/ChangePassword" element={<ChangePassword />} />

        {/* ── Admin Layout ── */}
        <Route element={
          <ProtectedRoute roles={[ADMIN]}>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route path="/AdminDashboard"      element={<AdminDashboard />} />
          <Route path="/CoursesAdmin"        element={<CoursesAdmin />} />
          <Route path="/students"            element={<StudentsPage />} />
          <Route path="/CourseApprovalsPage" element={<CourseApprovalsPage />} />
          <Route path="/reports"             element={<ReportsPage />} />
          <Route path="/TeachersAdmin"       element={<TeacherAdminPage />} />
          <Route path="/ProfileAdmin"        element={<ProfileAdmin />} />
          <Route path="/SystemLogs"          element={<SystemLogs />} />
          <Route path="/payments"            element={<PaymentsPage />} />
          <Route path="/users"               element={<UsersAdmin />} />
          <Route path="/AboutUs"             element={<AboutUs />} />
        </Route>

        {/* ── Teacher Layout ── */}
        <Route element={
          <ProtectedRoute roles={[TEACHER, ADMIN]}>
            <TeacherLayout />
          </ProtectedRoute>
        }>
          <Route path="/TeacherDashboard" element={<TeacherDashboard />} />
          <Route path="/TeacherCourses"   element={<TeacherCoursesPage />} />
          <Route path="/studentTeacher"   element={<StudentTeacher />} />
          <Route path="/schedule"         element={<Schedule />} />
          <Route path="/messages"         element={<Messages />} />
          <Route path="/library"          element={<Library />} />
          <Route path="/settings"         element={<Settings />} />
        </Route>

        {/* ── Teacher standalone routes ── */}
        <Route path="/courseBuilder" element={
          <ProtectedRoute roles={[TEACHER, ADMIN]}>
            <CourseBuilder />
          </ProtectedRoute>
        } />
        <Route path="/CreateLesson" element={
          <ProtectedRoute roles={[TEACHER, ADMIN]}>
            <CreateLesson />
          </ProtectedRoute>
        } />
        <Route path="/CourseEdit" element={
          <ProtectedRoute roles={[TEACHER, ADMIN]}>
            <CourseEdit />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute roles={[TEACHER, ADMIN]}>
            <TeacherProfilePage />
          </ProtectedRoute>
        } />

        {/* ── Utility ── */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/dashboard"    element={<RedirectByRole />} />
        <Route path="*"             element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

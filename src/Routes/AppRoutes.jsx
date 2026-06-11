import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminDashboard from "../pages/AdminDashboard";
import Cart from "../pages/Cart";
import ChangePassword from "../pages/ChangePassword";
import CourseApprovalsPage from "../pages/course_approvals-admin";
import CourseStudent from "../pages/Courese-student";
import CourseDetail from "../pages/Course-detail";
import CourseBuilder from "../pages/CourseBuilder";
import CourseEdit from "../pages/course-editor-teacher";
import TeacherCoursesPage from "../pages/courses-teacher";
import CoursesAdmin from "../pages/courses-admin";
import Courses from "../pages/Courses";
import CreateLesson from "../pages/create-lesson";
import DashboardPage from "../pages/DashboardPage";
import ForgotPassword from "../pages/ForgotPassword";
import IndexPage from "../pages/indexPage";
import RolePage from "../pages/RolePage";
import ParentDashboard from "../pages/ParentDashboard";
import CheckoutPage from "../pages/CheckoutPage";
import TeacherPage from "../pages/profileTeacher";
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
// import Users from "../pages/Users";
// import Courses from "../pages/Courses";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<AdminDashboard />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/ChangePassword" element={<ChangePassword/>} />
        <Route path="/CourseStudent" element={<CourseStudent />}/>
        <Route path="/CourseApprovalsPage" element={<CourseApprovalsPage/>}/>
        <Route path="/courseBuilder" element={<CourseBuilder />} />
        <Route path="/CourseDetail" element={<CourseDetail />} />
        <Route path="/CourseEdit" element={<CourseEdit />} />
        <Route path="/CoursesAdmin" element={<CoursesAdmin />} />
        <Route path="/TeacherCourses" element={<TeacherCoursesPage />}/>
        <Route path="/Courses" element={<Courses />}/>
        <Route path="/CreateLesson" element={<CreateLesson />} />
        <Route path="/DashboardPage" element={<DashboardPage />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
        <Route path="/index" element={<IndexPage />} />
        <Route path="/RolePage" element={<RolePage />} />
        <Route path="/ParentDashboard" element={<ParentDashboard />} />
        <Route path="/CheckoutPage" element={<CheckoutPage />} />
        <Route path="/TeacherPage" element={<TeacherPage />} />
        <Route path="/Register" element={<RegisterPage />} />
        <Route path="/Reports" element={<ReportsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/Sparky" element={<Sparky />} />
        <Route path="/StudentsPage" element={<StudentsPage />} />
        <Route path="/studentTeacher" element={<StudentTeacher />} />
        <Route path="/StudentHome" element={<StudentHomePage />} />
        <Route path="/TeacherDashboard" element={<TeacherDashboard />} />
        <Route path="/TeachersPage" element={<TeachersPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/TeachersAdmin" element={<TeacherAdminPage />} />
        <Route path="/UsersAdmin" element={<UsersAdmin />} />
        <Route path="/VoicePage" element={<VoicePage/>}/>
        <Route path="/ProfileAdmin" element={<ProfileAdmin />} />
        <Route path="/SystemLogs" element={<SystemLogs />} />
        <Route path="/Settings" element={<Settings />} />
        <Route path="/Schedule" element={<Schedule />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/Payments" element={<PaymentsPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/course_approvals" element={<CourseApprovalsPage />} />
        <Route path="/Messages" element={<Messages />} />
        <Route path="/Library" element={<Library />} />
        <Route path="/AboutUs" element={<AboutUs />} />

        {/* ── lowercase / alternate-name aliases ── */}
        <Route path="/users"         element={<UsersAdmin />} />
        <Route path="/courses"       element={<Courses />} />
        <Route path="/sparky"        element={<Sparky />} />
        <Route path="/voice"         element={<VoicePage />} />
        <Route path="/dashboard"     element={<TeacherDashboard />} />
        <Route path="/signup"        element={<RegisterPage />} />
        <Route path="/sign"          element={<RegisterPage />} />
        <Route path="/sing"          element={<RegisterPage />} />
        <Route path="/course-detail" element={<CourseDetail />} />
        <Route path="/messages"      element={<Messages />} />
        <Route path="/library"       element={<Library />} />
        <Route path="/settings"      element={<Settings />} />
        <Route path="/profile"       element={<TeacherPage />} />
        <Route path="/assignments"   element={<TeacherDashboard />} />
        <Route path="/learning-path" element={<TeacherDashboard />} />
        <Route path="/privacy"       element={<Settings />} />
        <Route path="/terms"         element={<Settings />} />
        <Route path="/cookies"       element={<Settings />} />

      </Routes>
    </BrowserRouter>
  );
}
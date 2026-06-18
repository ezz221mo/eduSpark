import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import AdminLayout from "../components/layout/AdminLayout";
import TeacherLayout from "../components/layout/TeacherLayout";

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
// import RolePage from "../pages/RolePage";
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
        <Route element={<MainLayout />}>
          <Route path="/"             element={<IndexPage />} />
          <Route path="/voice"        element={<VoicePage />} />
          <Route path="/courses"      element={<Courses />}/>
          <Route path="/sparky"       element={<Sparky />} />
          <Route path="/voice"        element={<VoicePage/>}/>
          <Route path="/teachers"     element={<TeachersPage />} />
          <Route path="/DashboardPage" element={<DashboardPage />} />
          <Route path="/TeachersPage" element={<TeachersPage />} />
          <Route path="/TeacherPage" element={<TeacherPage />} />

          <Route path="/cart" element={<Cart/>} />
          <Route path="/ParentDashboard" element={<ParentDashboard />} />
          <Route path="/CheckoutPage" element={<CheckoutPage />} />
          <Route path="/StudentHome" element={<StudentHomePage />} />
          <Route path="/CourseStudent" element={<CourseStudent />}/>
          <Route path="/CourseDetail" element={<CourseStudent />} />
        </Route>


        {/* auth */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/ChangePassword" element={<ChangePassword/>} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
        <Route path="/login" element={<LoginPage />} />

        {/* admin */}
        <Route element={<AdminLayout />}>
          <Route path="/AdminDashboard" element={<AdminDashboard />} />
          <Route path="/CoursesAdmin" element={<CoursesAdmin />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/CourseApprovalsPage" element={<CourseApprovalsPage />} />
          <Route path="/Reports" element={<ReportsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/TeachersAdmin" element={<TeacherAdminPage />} />
          <Route path="/ProfileAdmin" element={<ProfileAdmin />} />
          <Route path="/SystemLogs" element={<SystemLogs />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/Settings" element={<Settings />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/users" element={<UsersAdmin />} />
          <Route path="/UsersAdmin" element={<UsersAdmin />} />
          <Route path="/AboutUs" element={<AboutUs />} />
        </Route>

        {/* teacher */}
        <Route element={<TeacherLayout />}>
          <Route path="/TeacherCourses" element={<TeacherCoursesPage />}/>
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/TeacherDashboard" element={<TeacherDashboard />} />
          <Route path="/dashboard"     element={<TeacherDashboard />} />
          <Route path="/assignments"   element={<TeacherDashboard />} />
          <Route path="/learning-path" element={<TeacherDashboard />} />
          <Route path="/messages"      element={<Messages />} />
          <Route path="/library"       element={<Library />} />
          <Route path="/studentTeacher" element={<StudentTeacher />} />
        </Route>
        <Route path="/courseBuilder" element={<CourseBuilder />} />
        <Route path="/CreateLesson" element={<CreateLesson />} />
        <Route path="/profile"       element={<TeacherPage />} />

      {/* all */}
        {/* not found */}
        <Route path="/course-detail" element={<CourseStudent />} />
        {/* <Route path="/CourseEdit" element={<CourseEdit />} /> */}
        {/* <Route path="/CourseDetail" element={<CourseDetail />} /> */}
        {/* <Route path="/course-detail" element={<CourseDetail />} /> */}
        {/* <Route path="/RolePage" element={<RolePage />} /> */}

      </Routes>
    </BrowserRouter>
  );
}
import { useState } from "react";
import Sidebar from "../components/courses-admin/Sidebar";
import Topbar from "../components/courses-admin/Topbar";
import StatsMini from "../components/courses-admin/StatsMini";
import FiltersBar from "../components/courses-admin/FiltersBar";
import CoursesGrid from "../components/courses-admin/CoursesGrid";
import styles from "../assets/css/courses-admin.module.css";

const CoursesAdmin = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      ></div>

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div className={styles["main"]}>
        <Topbar onMenuClick={openSidebar} />

        <div className={styles["content"]}>
          <StatsMini />
          <FiltersBar />
          <CoursesGrid />
        </div>

        <footer
          style={{
            background: "var(--surface)",
            borderTop: "1px solid var(--border)",
            padding: "18px 30px",
            textAlign: "center",
            fontSize: "13px",
            color: "var(--muted)",
          }}
        >
          © 2025 EVOLVE. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
};

export default CoursesAdmin;
import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import styles from "../../assets/css/CourseApprovalsPage.module.css";

export default function Layout({ children }) {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // دالة الإغلاق
  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  // دالة الفتح (لو احتجتها)
  function openSidebar() {
    setIsSidebarOpen(true);
  }

  return (
    <>
      {/* Overlay يظهر فقط لما السايدبار مفتوح */}
      {isSidebarOpen && (
        <div
          className={styles["sidebar-overlay"]}
          onClick={closeSidebar}
        ></div>
      )}

      {/* نمرر الحالة للسايدبار */}
      <Sidebar isOpen={isSidebarOpen} />

      <div className={styles["main"]}>
        {/* نمرر دالة الفتح للتوب بار */}
        <Topbar onMenuClick={openSidebar} />
        {children}
      </div>
    </>
  );
}
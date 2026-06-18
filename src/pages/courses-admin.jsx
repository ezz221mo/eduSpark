import styles from "../assets/css/courses-admin.module.css";
import CoursesGrid from "../components/courses-admin/CoursesGrid";
import FiltersBar from "../components/courses-admin/FiltersBar";
import StatsMini from "../components/courses-admin/StatsMini";
import Topbar from "../components/courses-admin/Topbar";
import { useOutletContext } from "react-router-dom";

const CoursesAdmin = () => {
  const { open } = useOutletContext();

  return (
    <>

      <div className={styles["main"]}>
        <Topbar onMenuClick={open} />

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
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
};

export default CoursesAdmin;

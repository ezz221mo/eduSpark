import { useMemo, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/teacherAdmin/Topbar";
import StatsMini from "../components/teacherAdmin/StatsMini";
import FiltersBar from "../components/teacherAdmin/FiltersBar";
import TeachersGrid from "../components/teacherAdmin/TeachersGrid";
import { teachers as initialTeachers } from "../data/teachers";
import styles from "../assets/css/teacherAdmin.module.css"


export default function TeachersPage() {
  const [teachers] = useState(initialTeachers);

  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return teachers.filter((t) => {
      return (
        (subject === "all" || t.subject === subject) &&
        (status === "all" || t.status === status) &&
        t.name.includes(search)
      );
    });
  }, [teachers, search, subject, status]);

  const stats = [
    { icon: "👨‍🏫", value: 519, label: "إجمالي المعلمين", bg: "#e0e7ff" },
    { icon: "✅", value: 487, label: "نشط", bg: "#d1fae5" },
    { icon: "⏳", value: 24, label: "في الانتظار", bg: "#fef3c7" },
    { icon: "📚", value: 1340, label: "كورس منشور", bg: "#eff6ff" }
  ];

  return (<>
    <div class={styles["sidebar-overlay"]} id="overlay" onclick="closeSidebar()"></div>

      <Sidebar />

      <div className={styles["main"]}>
        <Topbar />
<div class={styles["content"]}>
        <StatsMini stats={stats} />

        <FiltersBar
          search={search}
          setSearch={setSearch}
          subject={subject}
          setSubject={setSubject}
          status={status}
          setStatus={setStatus}
        />

        <TeachersGrid teachers={filtered} />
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
}
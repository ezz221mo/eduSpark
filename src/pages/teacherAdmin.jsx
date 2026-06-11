import { useMemo, useState } from "react";
import styles from "../assets/css/teacherAdmin.module.css";
import Sidebar from "../components/layout/Sidebar";
import FiltersBar from "../components/teacherAdmin/FiltersBar";
import StatsMini from "../components/teacherAdmin/StatsMini";
import TeachersGrid from "../components/teacherAdmin/TeachersGrid";
import Topbar from "../components/teacherAdmin/Topbar";
import { teachersData as initialTeachers } from "../data/teachers";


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
    { icon: "👨‍🏫", value: teachers.length, label: "إجمالي المعلمين", bg: "#e0e7ff" },
    { icon: "✅", value: teachers.filter((t) => t.status === "active").length, label: "نشط", bg: "#d1fae5" },
    { icon: "⏳", value: teachers.filter((t) => t.status === "pending").length, label: "في الانتظار", bg: "#fef3c7" },
    { icon: "📑", value: teachers.reduce((sum, t) => sum + (t.courses ?? 0), 0), label: "كورس منشور", bg: "#eff6ff" },
  ];

  return (<>
    <div className={styles["sidebar-overlay"]} id="overlay"></div>

      <Sidebar />

      <div className={styles["main"]}>
        <Topbar />
<div className={styles["content"]}>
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
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
       </div>
    </>
  );
}

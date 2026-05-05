import { useState } from "react";
import Sidebar from "../components/studentAdmin/Sidebar";
import Topbar from "../components/studentAdmin/Topbar";
import StatsMini from "../components/studentAdmin/StatsMini";
import FiltersBar from "../components/studentAdmin/FiltersBar";
import StudentsTable from "../components/studentAdmin/StudentsTable";
import { students as initialStudents } from "../data/students";
import styles from "../assets/css/StudentsPage.module.css"

export default function StudentsPage() {
  const [data] = useState(initialStudents);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filtered = data.filter((s) => {
    const matchStatus = filter === "all" || s.status === filter;
    const matchSearch =
      s.name.includes(search) || s.email.includes(search);

    return matchStatus && matchSearch;
  });

  return (
    <>
      <div
        className={`sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className={styles["main"]}>
        <Topbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className={styles["content"]}>
          <StatsMini students={data} />

          <FiltersBar
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
          />

          <StudentsTable students={filtered} />
        </div>

        <footer className={styles["footer"]}>
          © 2025 EVOLVE. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}
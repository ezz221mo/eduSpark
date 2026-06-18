import { useState } from "react";
import styles from "../assets/css/StudentsPage.module.css";
import FiltersBar from "../components/studentAdmin/FiltersBar";
import StatsMini from "../components/studentAdmin/StatsMini";
import StudentsTable from "../components/studentAdmin/StudentsTable";
import Topbar from "../components/studentAdmin/Topbar";
import { students as initialStudents } from "../data/students";
import { useOutletContext } from "react-router-dom";

export default function StudentsPage() {
  const [data] = useState(initialStudents);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const { open: openSidebar } = useOutletContext();

  const filtered = data.filter((s) => {
    const matchStatus = filter === "all" || s.status === filter;
    const matchSearch =
      s.name.includes(search) || s.email.includes(search);

    return matchStatus && matchSearch;
  });

  return (
    <>
      <div className={styles["main"]}>
        <Topbar onMenuClick={openSidebar} />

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
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}

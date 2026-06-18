import { useMemo, useState } from "react";

import Topbar from "../components/studentTeacher/Topbar";
import { useOutletContext } from "react-router-dom";
import FiltersBar from "../components/studentTeacher/FiltersBar";
import StudentsTable from "../components/studentTeacher/StudentsTable";
import StudentsCards from "../components/studentTeacher/StudentsCards";
import ProfileModal from "../components/studentTeacher/ProfileModal";
import StudentModal from "../components/studentTeacher/StudentModal";
import styles from "../assets/css/studentTeacher.module.css"

import { students as initialStudents } from "../data/students";
import Footer from "../components/studentTeacher/Footer";

export default function StudentTeacher() {
  const [students] = useState(initialStudents);

  // ===== Filters =====
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");
  const [view, setView] = useState("table");

  const { open: openSidebar } = useOutletContext();

  // ===== Profile Modal =====
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // ===== Add Student Modal =====
  const [isAddOpen, setIsAddOpen] = useState(false);

  // ===== Filtered Data =====
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchSearch =
        s.name.includes(search) || s.class.includes(search);

      const matchClass =
        classFilter === "all" || s.class === classFilter;

      const matchRisk =
        riskFilter === "all" || s.risk === riskFilter;

      return matchSearch && matchClass && matchRisk;
    });
  }, [students, search, classFilter, riskFilter]);

  // ===== Profile Handlers =====
  function openProfile(student) {
    setSelectedStudent(student);
    setIsProfileOpen(true);
  }

  function closeProfile() {
    setSelectedStudent(null);
    setIsProfileOpen(false);
  }

  return (
    <>
      <div className={styles["main"]}>
        <Topbar onMenuClick={openSidebar} />

        <div className={styles["content"]}>

          {/* Filters */}
          <FiltersBar
            search={search}
            setSearch={setSearch}
            classFilter={classFilter}
            setClassFilter={setClassFilter}
            riskFilter={riskFilter}
            setRiskFilter={setRiskFilter}
            view={view}
            setView={setView}
          />

          {/* View */}
          {view === "table" ? (
            <StudentsTable
              students={filteredStudents}
              onSelect={openProfile}
            />
          ) : (
            <StudentsCards
              students={filteredStudents}
              onSelect={openProfile}
            />
          )}

        </div>
        <Footer />
      </div>

      {/* ===== Profile Modal ===== */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={closeProfile}
        student={selectedStudent}
      />

      {/* ===== Add Student Modal ===== */}
      <StudentModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
      />
    </>
  );
}
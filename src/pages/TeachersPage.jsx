// pages/TeachersPage.jsx
import { useState } from "react";
import TeachersGrid from "../components/TeachersPage/TeachersGrid";
import SearchFilter from "../components/TeachersPage/SearchFilter";
import Navbar from "../components/TeachersPage/Navbar";
import Footer from "../components/TeachersPage/Footer";
import styles from "../assets/css/style.module.css"
import { teachersData } from "../data/teachers";
export default function TeachersPage() {
  const [filtered, setFiltered] = useState(teachersData);

  const handleSearch = (query) => {
    const result = teachersData.filter((t) =>
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.subject.toLowerCase().includes(query.toLowerCase())
    );

    setFiltered(result);
  };

  return (
    <>
    <Navbar />
    <div className={styles["container"]}>
      {/* Header */}
      <div className={styles["page-header"]}>
        <h1>Meet Our Teachers</h1>
            <p>Selected from the top 1% of applicants, our teachers aren't just experts—they're mentors who care about your child's growth.</p>
      </div>

      {/* Search */}
      <SearchFilter onSearch={handleSearch} />

      {/* Grid */}
      <TeachersGrid teachers={filtered} />
    </div>
    <Footer />
    </>
  );
}
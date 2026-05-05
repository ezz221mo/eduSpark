import styles from "../../assets/css/StudentsPage.module.css"
const FiltersBar = ({ search, setSearch, grade, setGrade, status, setStatus }) => {

  const grades = [
    "كل الصفوف",
    "الصف العاشر",
    "الصف الحادي عشر",
    "الصف الثاني عشر"
  ];

  const statuses = [
    "كل الحالات",
    "نشط",
    "في خطر",
    "موقوف"
  ];

  return (
    <div className={styles["filters-bar"]}>

      {/* Search */}
      <div className={styles["search-box"]}>
        <i className="fas fa-search"></i>

        <input
          type="text"
          placeholder="ابحث بالاسم أو المعرف..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Grade Filter */}
      <select
        className={styles["filter-select"]}
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      >
        {grades.map((g, i) => (
          <option key={i} value={g}>
            {g}
          </option>
        ))}
      </select>

      {/* Status Filter */}
      <select
        className={styles["filter-select"]}
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        {statuses.map((s, i) => (
          <option key={i} value={s}>
            {s}
          </option>
        ))}
      </select>

      {/* Export */}
      <div className={styles["filters-right"]}>
        <button className={styles["export-btn"]}>
          📥 تصدير
        </button>
      </div>

    </div>
  );
};

export default FiltersBar;
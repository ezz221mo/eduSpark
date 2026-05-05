import styles from  "../../assets/css/studentTeacher.module.css"
export default function FiltersBar({
  search,
  setSearch,
  classFilter,
  setClassFilter,
  riskFilter,
  setRiskFilter,
  view,
  setView,
}) {
  return (
    <div className={styles["top-bar"]}>

      {/* LEFT TITLE */}
      <div className={styles["top-bar-left"]}>
        <h1>جميع الطلاب</h1>
      </div>

      {/* CONTROLS */}
      <div className={styles["controls"]}>

        {/* SEARCH */}
        <div className={styles["search-wrap"]}>
          <span className={styles["search-icon"]}>🔍</span>

          <input
            className={styles["search-input"]}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث بالاسم أو الصف..."
          />
        </div>

        {/* FILTERS */}
        <div className={styles["filter-row"]}>

          <select
            className={styles["filter-select"]}
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="all">جميع الصفوف</option>
            <option value="7A">الصف السابع أ</option>
            <option value="7B">الصف السابع ب</option>
            <option value="8A">الصف الثامن أ</option>
            <option value="8B">الصف الثامن ب</option>
          </select>

          <select
            className={styles["filter-select"]}
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
          >
            <option value="all">جميع الحالات</option>
            <option value="high">خطر عالٍ</option>
            <option value="medium">متوسط</option>
            <option value="low">على المسار</option>
          </select>

        </div>

        {/* VIEW TOGGLE */}
        <div className={styles["view-toggle"]}>

          <button
            className={view === "table" ? "view-btn active" : "view-btn"}
            onClick={() => setView("table")}
          >
            ☰ جدول
          </button>

          <button
            className={view === "cards" ? "view-btn active" : "view-btn"}
            onClick={() => setView("cards")}
          >
            ⊞ بطاقات
          </button>

        </div>

      </div>
    </div>
  );
}
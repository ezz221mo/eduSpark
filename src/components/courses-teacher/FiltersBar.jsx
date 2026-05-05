import styles from "../../assets/css/courses-teacher.module.css"

const FiltersBar = ({ setFilter, setSearch }) => {
  return (
    <>
      <div className={styles["filters-bar"]}>
        <h1>جميع الكورسات</h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {/* Search */}
          <input
            className={styles["search-input"]}
            placeholder="🔍 ابحث عن كورس..."
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Filters */}
          <div className={styles["filter-group"]}>
            <button
              className="filter-btn active"
              onClick={() => setFilter("all")}
            >
              الكل
            </button>

            <button
              className={styles["filter-btn"]}
              onClick={() => setFilter("science")}
            >
              العلوم
            </button>

            <button
              className={styles["filter-btn"]}
              onClick={() => setFilter("math")}
            >
              الرياضيات
            </button>

            <button
              className={styles["filter-btn"]}
              onClick={() => setFilter("english")}
            >
              الإنجليزية
            </button>

            <button
              className={styles["filter-btn"]}
              onClick={() => setFilter("art")}
            >
              الفنون
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FiltersBar;
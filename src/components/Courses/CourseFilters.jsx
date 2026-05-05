import React from "react";
import styles from "../../assets/css/style.module.css";

export default function CourseFilters({ onSearch, onFilter, activeCategory }) {
  const categories = [
    "all",
    "Science",
    "Mathematics",
    "Technology",
    "History",
    "Art",
    "Languages"
  ];

  return (
    <>
            <div className={styles["search-filter-section"]}>

      <div className={styles["search-box"]}>
        <input
          type="text"
          id="courseSearch"
          placeholder="ابحث باسم الكورس..."
          onChange={(e) => onSearch(e.target.value)}
        />

        <span className={styles["search-icon"]}>
          <i className={`${styles["fas"]} ${styles["fa-search"]}`}></i>
        </span>
      </div>

      <button className={styles["filter-btn"]}>
        <i className="fas fa-sliders-h"></i>
        تصفية
      </button>
</div>
      <div className={styles["category-filters"]} id="categoryTabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`${styles["category-btn"]} ${
              activeCategory === cat ? "active" : ""
            }`}
            onClick={() => onFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </>
  );
}
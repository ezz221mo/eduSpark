import { useState } from "react";
import styles from "../../assets/css/style.module.css"

export default function SearchFilter({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (value) => {
    setQuery(value);
    onSearch(value); // 🔥 تمرير البحث للأب مباشرة
  };

  return (
    <div className={styles["search-filter-section"]}>
      <div className={styles["search-box"]}>
        <input
          type="text"
          placeholder="Search by name or subject..."
          value={query}
          onChange={(e) => handleChange(e.target.value)}
        />

        <span className={styles["search-icon"]}>🔍</span>
      </div>

      <button className={styles["filter-btn"]}>
        <span>⚙️</span>
        Filter
      </button>
    </div>
  );
}
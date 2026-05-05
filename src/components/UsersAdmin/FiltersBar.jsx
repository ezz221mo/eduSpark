import styles from "../../assets/css/users.module.css";

const FiltersBar = ({
  onSearch,
  onRoleFilter,
  onStatusFilter
}) => {

  return (
    <div className={styles["filters-bar"]}>

      {/* Search */}
      <div className={styles["search-box"]}>
        <i className="fas fa-search"></i>

        <input
          type="text"
          placeholder="ابحث بالاسم أو البريد..."
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      {/* Role Filter (IMPORTANT: backend values) */}
      <select
        className={styles["filter-select"]}
        onChange={(e) => onRoleFilter(e.target.value)}
      >
        <option value="">كل الأدوار</option>
        <option value="Student">Student</option>
        <option value="Parent">Parent</option>
        <option value="Instructor">Instructor</option>
        <option value="Manager">Manager</option>
        <option value="Admin">Admin</option>
      </select>

      {/* Status Filter (mapped to boolean) */}
      <select
        className={styles["filter-select"]}
        onChange={(e) => onStatusFilter(e.target.value)}
      >
        <option value="">كل الحالات</option>
        <option value="active">نشط</option>
        <option value="inactive">غير نشط</option>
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
import styles from "../../assets/css/courses-admin.module.css";

const FiltersBar = () => (
  <div className={styles["filters-bar"]}>
    <div className={styles["search-box"]}>
      <i className="fas fa-search"></i>
      <input type="text" placeholder="ابحث بعنوان الدورة..." />
    </div>
    <select className={styles["filter-select"]}>
      <option>كل المواد</option>
      <option>رياضيات</option>
      <option>علوم</option>
      <option>لغات</option>
      <option>تاريخ</option>
    </select>
    <select className={styles["filter-select"]}>
      <option>كل الحالات</option>
      <option>منشورة</option>
      <option>مسودة</option>
      <option>معلّقة</option>
    </select>
    <div className={styles["filters-right"]}>
      <button className={styles["export-btn"]}>📥 تصدير</button>
    </div>
  </div>
);

export default FiltersBar;
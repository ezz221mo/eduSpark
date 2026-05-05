import styles from "../../assets/css/teacherAdmin.module.css"
export default function FiltersBar({
  search,
  setSearch,
  subject,
  setSubject,
  status,
  setStatus
}) {
  return (
     <div class={styles["filters-bar"]}>
            <div class={styles["search-box"]}><i class="fas fa-search"></i><input type="text" placeholder="ابحث بالاسم أو التخصص..."/></div>
            <select class={styles["filter-select"]}>
                <option>كل التخصصات</option>
                <option>رياضيات</option>
                <option>علوم</option>
                <option>لغة عربية</option>
                <option>لغة إنجليزية</option>
                <option>تاريخ</option>
            </select>
            <select class={styles["filter-select"]}>
                <option>كل الحالات</option>
                <option>نشط</option>
                <option>في الانتظار</option>
                <option>موقوف</option>
            </select>
            <div class={styles["filters-right"]}>
                <button class={styles["export-btn"]}>📥 تصدير</button>
            </div>
        </div>
  );
}
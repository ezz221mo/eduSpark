import styles from "../../assets/css/TeacherDashboard.module.css"

export default function Greeting() {
  return (
    <div className={styles["greeting"]}>
      <div className={styles["greeting-text"]}>
        <h1>لوحة تحكم المعلم 👋</h1>
        <p>صباح الخير، أستاذ محمد! لديك 3 حصص اليوم.</p>
      </div>

      <div className={styles["greeting-badge"]}>
        <span>📅</span> الأربعاء، 5 مارس
      </div>
    </div>
  );
}
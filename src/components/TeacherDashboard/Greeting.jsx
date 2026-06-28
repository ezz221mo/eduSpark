import { useAuth } from "../../context/AuthContext";
import ProfileCard from "../common/ProfileCard";
import styles from "../../assets/css/TeacherDashboard.module.css";

export default function Greeting() {
  const { user } = useAuth();
  const name = user?.name || "المعلم";

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "صباح الخير" : hour < 17 ? "مساء الخير" : "مساء النور";

  const today = new Date().toLocaleDateString("ar-EG", {
    weekday: "long", day: "numeric", month: "long",
  });

  return (
    <>
      <ProfileCard />
      <div className={styles["greeting"]}>
        <div className={styles["greeting-text"]}>
          <h1>لوحة تحكم المعلم 👨‍🏫</h1>
          <p>{greeting}، أستاذ {name}! لديك 3 حصص اليوم.</p>
        </div>
        <div className={styles["greeting-badge"]}>
          <span>📅</span> {today}
        </div>
      </div>
    </>
  );
}

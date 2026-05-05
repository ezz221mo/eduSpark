import StatCard from "./StatCard";
import { statsData } from "../../data/dashboardData";
import styles from "../../assets/css/admin.module.css";

export default function StatsRow() {
  return (
    <div className={styles["stats-row"]}>
      {statsData.map(stat => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </div>
  );
}
import Footer from "../components/layout/Footer";
import Topbar from "../components/layout/Topbar";

import ActivityFeed from "../components/dashboard/ActivityFeed";
import Alerts from "../components/dashboard/Alerts";
import BarChart from "../components/dashboard/Charts/BarChart";
import DonutChart from "../components/dashboard/Charts/DonutChart";
import HealthBars from "../components/dashboard/Charts/HealthBars";
import QuickActions from "../components/dashboard/QuickActions";
import StatsRow from "../components/dashboard/StatsRow";
import UsersTable from "../components/dashboard/UsersTable";
import ProfileCard from "../components/common/ProfileCard";

import { Fragment } from "react/jsx-runtime";
import { useOutletContext } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "../assets/css/admin.module.css";

export default function AdminDashboard() {
  const { toggle } = useOutletContext();
  const { user } = useAuth();
  const name = user?.name || "المسؤول";

  const today = new Date().toLocaleDateString("ar-EG", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  return (
    <Fragment>
      <div className={styles["main"]}>
        <Topbar toggleSidebar={toggle} />

        <div className={styles["content"]}>
          <ProfileCard />

          <div className={styles["greeting"]}>
            <div className={styles["greeting-text"]}>
              <h1>لوحة تحكم الإدارة 🛡️</h1>
              <p>مرحباً، {name}! النظام يعمل بشكل طبيعي.</p>
            </div>
            <div className={styles["greeting-badges"]}>
              <div className={styles["greeting-badge"]}><span>📅</span> {today}</div>
              <div className={`${styles["greeting-badge"]} ${styles["info-badge"]}`}><span>🟢</span> النظام يعمل</div>
            </div>
          </div>

          <StatsRow />

          <div className={styles["three-col"]}>
            <BarChart />
            <DonutChart />
            <HealthBars />
          </div>

          <div className={styles["two-col"]}>
            <UsersTable />
            <div className={styles["right-stack"]} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <ActivityFeed />
              <QuickActions />
            </div>
          </div>

          <Alerts />
        </div>

        <Footer />
      </div>
    </Fragment>
  );
}

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import Footer from "../components/layout/Footer";

import StatsRow from "../components/dashboard/StatsRow";
import BarChart from "../components/dashboard/Charts/BarChart";
import DonutChart from "../components/dashboard/Charts/DonutChart";
import HealthBars from "../components/dashboard/Charts/HealthBars";
import UsersTable from "../components/dashboard/UsersTable";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import Alerts from "../components/dashboard/Alerts";
import QuickActions from "../components/dashboard/QuickActions";

import { useSidebar } from "../hooks/useSidebar";

import styles from "../assets/css/admin.module.css";
import { Fragment } from "react/jsx-runtime";
export default function AdminDashboard() {
  const { isOpen, toggleSidebar, closeSidebar } = useSidebar();
  return (
    <Fragment>
      <Sidebar isOpen={isOpen} closeSidebar={closeSidebar} />

      <div className={styles["main"]}>
        <Topbar toggleSidebar={toggleSidebar} />

        <div className={styles["content"]}>
          {/* Greeting */}
          <div className={styles["greeting"]}>
            <div className={styles["greeting-text"]}>
              <h1>لوحة تحكم الإدارة 🛡️</h1>
              <p>مرحباً، أحمد! النظام يعمل بشكل طبيعي. لديك 7 تنبيهات تحتاج إلى مراجعة.</p>
            </div>
            <div className={styles["greeting-badges"]}>
              <div className={styles["greeting-badge"]}><span>📅</span> الأربعاء، 5 مارس 2025</div>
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
import { useState } from "react";
import Sidebar from "../components/reportAdmin/Sidebar";
import Topbar from "../components/reportAdmin/Topbar";
import StatsCards from "../components/reportAdmin/StatsCards";
import RevenueChart from "../components/reportAdmin/RevenueChart";
import UsersChart from "../components/reportAdmin/UsersChart";
import CoursesTable from "../components/reportAdmin/CoursesTable";
import UsersGrowthChart from "../components/reportAdmin/UsersGrowthChart";
import styles from "../assets/css/ReportsPage.module.css";

export default function ReportsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      ></div>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className={styles["main"]}>
        <Topbar onMenuClick={openSidebar} />

        <div className={styles["content"]}>

          {/* Period header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: "900" }}>
                تقرير شهر مارس 2025
              </h1>

              <p
                style={{
                  fontSize: "13px",
                  color: "var(--muted)",
                  marginTop: "3px",
                }}
              >
                آخر تحديث: اليوم، 9:00 صباحاً
              </p>
            </div>

            <div className={styles["period-tabs"]}>
              <button className={styles["tab-btn"]}>يومي</button>
              <button className={styles["tab-btn"]}>أسبوعي</button>
              <button className="tab-btn active">شهري</button>
              <button className={styles["tab-btn"]}>سنوي</button>
            </div>
          </div>

          <StatsCards />

          <div className={styles["charts-row"]}>
            <RevenueChart />
            <UsersChart />
          </div>

          <div className={styles["two-col"]}>
            <UsersGrowthChart />
            <CoursesTable />
          </div>
        </div>

        <footer
          style={{
            background: "var(--surface)",
            borderTop: "1px solid var(--border)",
            padding: "18px 30px",
            textAlign: "center",
            fontSize: "13px",
            color: "var(--muted)",
            width: "calc(80vw - var(--sidebar-w))",

          }}
        >
          © 2025 EVOLVE. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}
import styles from "../assets/css/ReportsPage.module.css";
import CoursesTable from "../components/reportAdmin/CoursesTable";
import RevenueChart from "../components/reportAdmin/RevenueChart";
import StatsCards from "../components/reportAdmin/StatsCards";
import Topbar from "../components/reportAdmin/Topbar";
import UsersChart from "../components/reportAdmin/UsersChart";
import UsersGrowthChart from "../components/reportAdmin/UsersGrowthChart";
import { useOutletContext } from "react-router-dom";

export default function ReportsPage() {
  const { open } = useOutletContext();

  return (
    <>
      <div className={styles["main"]}>
        <Topbar onMenuClick={open} />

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
                تقرير شهر مارس 2026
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
          }}
        >
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}

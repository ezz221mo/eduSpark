import Topbar from "../components/TeacherDashboard/Topbar";
import { useOutletContext } from "react-router-dom";
import Footer from "../components/TeacherDashboard/Footer";

import Greeting from "../components/TeacherDashboard/Greeting";
import StatsRow from "../components/TeacherDashboard/StatsRow";
import PerformanceChart from "../components/TeacherDashboard/PerformanceChart";
import AttentionList from "../components/TeacherDashboard/AttentionList";
import GradingTable from "../components/TeacherDashboard/GradingTable";
import Upcoming from "../components/TeacherDashboard/Upcoming";
import QuickActions from "../components/TeacherDashboard/QuickActions";

import styles from "../assets/css/TeacherDashboard.module.css";

export default function TeacherDashboard() {
  const { toggle } = useOutletContext();

  return (
    <>

      <div className={styles["main"]}>
        <Topbar onToggleSidebar={toggle} />

        <div className={styles["content"]}>
          <Greeting />

          <StatsRow />

          <div className={styles["two-col"]}>
            <PerformanceChart />
            <AttentionList />
          </div>

          <div className={styles["bottom-row"]}>
            <GradingTable />

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <Upcoming />
              <QuickActions />
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
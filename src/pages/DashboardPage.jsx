import { useState } from "react";

import DashboardLayout from "../components/DashboardPage/layout/DashboardLayout";
import DashboardTab from "../components/DashboardPage/tabs/DashboardTab";
import CoursesTab from "../components/DashboardPage/tabs/CoursesTab";
import AchievementsTab from "../components/DashboardPage/tabs/AchievementsTab";

import styles from "../assets/css/dashboard.module.css";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderTab = () => {
    switch (activeTab) {
      case "dashboard":    return <DashboardTab />;
      case "courses":      return <CoursesTab />;
      case "achievements": return <AchievementsTab />;
      default:             return <DashboardTab />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderTab()}
    </DashboardLayout>
  );
}

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "../../../components/layout/Footer";
import MobileMenu from "./MobileMenu";
import styles from "../../../assets/css/dashboard.module.css";

export default function DashboardLayout({ children }) {
  return (
    <>
      <Navbar />
      <MobileMenu />

      <div className={styles["dashboard-container"]}>
        <Sidebar />
        <main className={styles["main-content"]}>{children}</main>
      </div>

      <Footer />
    </>
  );
}
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import styles from "../../../assets/css/dashboard.module.css";

const navItems = [
  { to: "/",             icon: "fa-home",                label: "الرئيسية"      },
  { to: "/courses",      icon: "fa-book",                label: "الكورسات"      },
  { to: "/sparky",       icon: "fa-robot",               label: "مساعد الذكاء"  },
  { to: "/voice",        icon: "fa-microphone",          label: "المساعد الصوتي" },
  { to: "/DashboardPage",icon: "fa-chart-bar",           label: "لوحة التحكم"   },
];

export default function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <nav className={styles["navbar"]}>
      <Link to="/" className={styles["logo-wrap"]}>
        <span className={styles["logo-box"]}>Z</span> ZED
      </Link>

      <button className={styles["menu-toggle"]} aria-label="فتح القائمة">
        <i className="fas fa-bars"></i>
      </button>

      <ul className={styles["nav-links"]}>
        {navItems.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className={location.pathname === item.to ? "active" : ""}
            >
              <i className={`fas ${item.icon}`}></i> {item.label}
            </Link>
          </li>
        ))}
        <li>
          <button
            className={styles["nav-ask-sparky"]}
            onClick={() => (window.location.href = "/sparky")}
          >
            🤖 اسأل سباركي
          </button>
        </li>
      </ul>
    </nav>
  );
}

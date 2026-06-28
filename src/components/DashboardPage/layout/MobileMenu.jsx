import { Link, useLocation } from "react-router-dom";
import styles from "../../../assets/css/dashboard.module.css";

const mobileLinks = [
  { to: "/",              icon: "fa-home",       label: "الرئيسية"      },
  { to: "/courses",       icon: "fa-book",       label: "الكورسات"      },
  { to: "/sparky",        icon: "fa-robot",      label: "مساعد الذكاء"  },
  { to: "/voice",         icon: "fa-microphone", label: "المساعد الصوتي" },
  { to: "/DashboardPage", icon: "fa-chart-bar",  label: "لوحة التحكم"   },
];

export default function MobileMenu() {
  const location = useLocation();
  return (
    <>
      <div className={styles["mobile-nav-overlay"]} id="mobileOverlay"></div>
      <ul className={styles["nav-links-mobile"]} id="navLinksMobile">
        {mobileLinks.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className={location.pathname === item.to ? styles["active"] : ""}
            >
              <i className={`fas ${item.icon}`}></i> {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

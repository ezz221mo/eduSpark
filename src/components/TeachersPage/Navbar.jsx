import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/style.module.css"

const links = [
  { label: "الرئيسية", path: "/", icon: "fas fa-home" },
  { label: "الصوت", path: "/VoicePage", icon: "fas fa-microphone" },
  { label: "الدورات", path: "/Courses", icon: "fas fa-book" },
  { label: "المساعد الذكي", path: "/Sparky", icon: "fas fa-robot" },
  { label: "المعلمون", path: "/teachers" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className={styles["navbar"]}>
      {/* Logo */}
      <a className={styles["logo"]} onClick={() => navigate("/")}>
        <span className={styles["logo-box"]}>Z</span> ZED
      </a>

      {/* Mobile Toggle */}
      <div className={styles["menu-toggle"]} onClick={() => setOpen(!open)}>
        <i className="fas fa-bars"></i>
      </div>

      {/* Links */}
      <div className={`${styles["nav-links"]} ${open ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.label}
            onClick={() => navigate(link.path)}
          >
            {link.icon && <i className={link.icon}></i>} {link.label}
          </a>
        ))}

        {/* Special Button */}
        <button
          className={styles["voice-btn"]}
          onClick={() => navigate("/VoicePage")}
        >
          <i className="fas fa-microphone"></i> المساعد الصوتي
        </button>

        <a className="get-started" onClick={() => navigate("/Register")}>
          ابدأ الآن
        </a>
      </div>
    </nav>
  );
}
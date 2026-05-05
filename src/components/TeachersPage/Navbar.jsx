import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/style.module.css"

const links = [
  { label: "Home", path: "/", icon: "fas fa-home" },
  { label: "Voice", path: "/voice", icon: "fas fa-microphone" },
  { label: "Courses", path: "/courses", icon: "fas fa-book" },
  { label: "AI Assistant", path: "/sparky", icon: "fas fa-robot" },
  { label: "Teachers", path: "/teachers" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className={styles["navbar"]}>
      {/* Logo */}
      <a className={styles["logo"]} onClick={() => navigate("/")}>
        <span className={styles["logo-box"]}>E</span> EVOLVE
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
          onClick={() => navigate("/voice")}
        >
          <i className="fas fa-microphone"></i> Voice Assistant
        </button>

        <a className="get-started" onClick={() => navigate("/sing")}>
          Get Started
        </a>
      </div>
    </nav>
  );
}
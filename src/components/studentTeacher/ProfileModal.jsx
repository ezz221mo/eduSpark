import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/studentTeacher.module.css"

export default function ProfileModal({
  isOpen,
  onClose,
  student
}) {
  const navigate = useNavigate();
  if (!isOpen || !student) return null;

  const initials = student.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  const riskStyle = {
    high: { bg: "#FEE2E2", color: "#DC2626", label: "خطر عالٍ" },
    medium: { bg: "#FEF3C7", color: "#D97706", label: "متوسط" },
    low: { bg: "#D1FAE5", color: "#059669", label: "على المسار" }
  }[student.risk];

  return (
    <div className={styles["modal-overlay"]} onClick={onClose}>
      <div className={styles["modal"]} onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className={styles["modal-header"]}>
          <span className={styles["modal-title"]}>👤 ملف الطالب</span>
          <button className={styles["modal-close"]} onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className={styles["modal-body"]}>

          {/* Profile header */}
          <div className={styles["profile-section"]}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 800 }}>
                {student.name}
              </div>

              <div style={{ fontSize: 12, color: "var(--muted)" }}>
                صف {student.class} · #{student.id}
              </div>

              <div style={{ marginTop: 8 }}>
                <span
                  style={{
                    background: riskStyle.bg,
                    color: riskStyle.color,
                    padding: "4px 10px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 700
                  }}
                >
                  {riskStyle.label}
                </span>
              </div>
            </div>

            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                background: student.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                color: "#fff"
              }}
            >
              {initials}
            </div>
          </div>

          {/* Stats */}
          <div className={styles["stats-grid-3"]}>
            <div className={styles["stat-mini"]}>
              <div className={styles["stat-mini-val"]}>{student.gradeNum}%</div>
              <div className={styles["stat-mini-lbl"]}>الدرجة</div>
            </div>

            <div className={styles["stat-mini"]}>
              <div className={styles["stat-mini-val"]}>{student.attendance}%</div>
              <div className={styles["stat-mini-lbl"]}>الحضور</div>
            </div>

            <div className={styles["stat-mini"]}>
              <div className={styles["stat-mini-val"]}>{student.assignments}</div>
              <div className={styles["stat-mini-lbl"]}>الواجبات</div>
            </div>
          </div>

          {/* Activity */}
          <div style={{ marginTop: 15, fontWeight: 800 }}>
            📋 النشاط الأخير
          </div>

          <div className={styles["activity-list"]}>
            {student.activity?.map((a, i) => (
              <div key={i} className={styles["activity-item"]}>
                • {a}
              </div>
            ))}
          </div>

        </div>

        {/* Footer */}
        <div className={styles["modal-footer"]}>
          <button
            className={styles["btn-submit"]}
            onClick={() =>
              navigate(`/messages?to=${encodeURIComponent(student.name)}`)
            }
          >
            💬 مراسلة
          </button>

          <button className={styles["btn-cancel"]} onClick={onClose}>
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
}
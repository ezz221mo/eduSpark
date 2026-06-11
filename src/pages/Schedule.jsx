import { useState } from "react";
import styles from "../assets/css/TeacherDashboard.module.css";
import Sidebar from "../components/TeacherDashboard/Sidebar";
import Topbar from "../components/TeacherDashboard/Topbar";

const DAYS = ["الخميس", "الأربعاء", "الثلاثاء", "الاثنين", "الأحد"];
const HOURS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];

const EVENTS = [
  { day: "الأحد",    start: "08:00", end: "09:00", title: "رياضيات — الصف الأول",   color: "#d1fae5", border: "#10b981" },
  { day: "الأحد",    start: "11:00", end: "12:00", title: "فيزياء — الصف الثاني",   color: "#dbeafe", border: "#3b82f6" },
  { day: "الاثنين",  start: "09:00", end: "10:00", title: "رياضيات — الصف الثاني",  color: "#d1fae5", border: "#10b981" },
  { day: "الاثنين",  start: "13:00", end: "14:00", title: "مراجعة اختبارات",        color: "#fef3c7", border: "#f59e0b" },
  { day: "الثلاثاء", start: "10:00", end: "11:00", title: "فيزياء — الصف الأول",    color: "#dbeafe", border: "#3b82f6" },
  { day: "الأربعاء", start: "08:00", end: "09:00", title: "رياضيات — الصف الثالث",  color: "#d1fae5", border: "#10b981" },
  { day: "الأربعاء", start: "14:00", end: "15:00", title: "ساعة مكتبية",            color: "#ede9fe", border: "#8b5cf6" },
  { day: "الخميس",   start: "09:00", end: "10:00", title: "فيزياء — الصف الثالث",   color: "#dbeafe", border: "#3b82f6" },
  { day: "الخميس",   start: "11:00", end: "12:00", title: "اختبار الوحدة الثالثة",  color: "#fee2e2", border: "#ef4444" },
];

const LEGEND = [
  { color: "#d1fae5", border: "#10b981", label: "رياضيات"    },
  { color: "#dbeafe", border: "#3b82f6", label: "فيزياء"     },
  { color: "#fef3c7", border: "#f59e0b", label: "مراجعة"     },
  { color: "#fee2e2", border: "#ef4444", label: "اختبارات"   },
  { color: "#ede9fe", border: "#8b5cf6", label: "ساعة مكتبية" },
];

export default function Schedule() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={styles["app-layout"]}>
      <Sidebar />

      <div className={styles["main"]}>
        <Topbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />

        <div className={styles["content"]}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 900 }}>الجدول الدراسي 📅</h1>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>الأسبوع الحالي — مارس 2026</p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "9px 18px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>
                ◀ الأسبوع السابق
              </button>
              <button style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "9px 18px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>
                الأسبوع القادم ▶
              </button>
            </div>
          </div>

          {/* Grid */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden", boxShadow: "var(--shadow)", direction: "ltr", width: "100%" }}>
            {/* Header row */}
            <div style={{ display: "grid", gridTemplateColumns: "70px repeat(5, minmax(0, 1fr))", borderBottom: "2px solid var(--border)" }}>
              <div style={{ padding: "12px 8px", background: "var(--soft)" }} />
              {DAYS.map((d) => (
                <div key={d} style={{ padding: "12px 8px", textAlign: "center", fontWeight: 800, fontSize: 13, background: "var(--soft)", borderRight: "1px solid var(--border)" }}>
                  {d}
                </div>
              ))}
            </div>

            {/* Time rows */}
            {HOURS.map((hour) => (
              <div key={hour} style={{ display: "grid", gridTemplateColumns: "70px repeat(5, minmax(0, 1fr))", borderBottom: "1px solid var(--border)", minHeight: 58 }}>
                <div style={{ padding: "8px 6px", textAlign: "center", fontSize: 11, color: "var(--muted)", fontWeight: 700, borderLeft: "1px solid var(--border)", background: "var(--soft)" }}>
                  {hour}
                </div>
                {DAYS.map((day) => {
                  const ev = EVENTS.find((e) => e.day === day && e.start === hour);
                  return (
                    <div key={day} style={{ borderRight: "1px solid var(--border)", padding: 4, position: "relative" }}>
                      {ev && (
                        <div style={{ background: ev.color, borderRight: `3px solid ${ev.border}`, borderRadius: 8, padding: "6px 10px", fontSize: 11, fontWeight: 700, color: "#1f2937", height: "100%" }}>
                          {ev.title}
                          <div style={{ fontSize: 10, fontWeight: 400, color: "#6b7280", marginTop: 2 }}>
                            {ev.start} - {ev.end}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
            {LEGEND.map((l) => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700 }}>
                <span style={{ width: 12, height: 12, borderRadius: 3, background: l.color, border: `2px solid ${l.border}`, display: "inline-block" }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "18px 30px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </div>
  );
}

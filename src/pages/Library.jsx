import { useState } from "react";
import styles from "../assets/css/TeacherDashboard.module.css";
import Topbar from "../components/TeacherDashboard/Topbar";
import { useOutletContext } from "react-router-dom";

const RESOURCES = [
  { id: 1, type: "video",    title: "شرح المعادلات التفاضلية",    subject: "رياضيات", size: "245 MB", date: "2025-02-10", icon: "🎬" },
  { id: 2, type: "pdf",      title: "ملخص قوانين الفيزياء",       subject: "فيزياء",  size: "3.2 MB", date: "2025-02-14", icon: "📄" },
  { id: 3, type: "exercise", title: "تمارين الوحدة الثالثة",      subject: "رياضيات", size: "1.1 MB", date: "2025-02-20", icon: "📝" },
  { id: 4, type: "video",    title: "تجربة الموجات الضوئية",      subject: "فيزياء",  size: "380 MB", date: "2025-02-22", icon: "🎬" },
  { id: 5, type: "pdf",      title: "كتاب الكيمياء العضوية",      subject: "كيمياء",  size: "18 MB",  date: "2025-03-01", icon: "📄" },
  { id: 6, type: "exercise", title: "اختبار تجريبي — الفيزياء",   subject: "فيزياء",  size: "0.8 MB", date: "2025-03-03", icon: "📝" },
  { id: 7, type: "video",    title: "مقدمة في التفاضل والتكامل",  subject: "رياضيات", size: "195 MB", date: "2025-03-04", icon: "🎬" },
  { id: 8, type: "pdf",      title: "المراجع العلمية — الكيمياء", subject: "كيمياء",  size: "7.4 MB", date: "2025-03-05", icon: "📄" },
];

const typeColor = {
  video:    { bg: "#dbeafe", color: "#1d4ed8", label: "فيديو"   },
  pdf:      { bg: "#fee2e2", color: "#dc2626", label: "PDF"      },
  exercise: { bg: "#d1fae5", color: "#065f46", label: "تمارين"  },
};

const SUBJECTS = ["الكل", "رياضيات", "فيزياء", "كيمياء"];
const TYPES    = ["الكل", "video", "pdf", "exercise"];
const typeLabel = { الكل: "الكل", video: "فيديو", pdf: "PDF", exercise: "تمارين" };

export default function Library() {
  const [subject, setSubject] = useState("الكل");
  const [type, setType]       = useState("الكل");
  const [search, setSearch]   = useState("");
  const { toggle } = useOutletContext();

  const visible = RESOURCES.filter((r) => {
    const matchSubject = subject === "الكل" || r.subject === subject;
    const matchType    = type    === "الكل" || r.type    === type;
    const matchSearch  = r.title.includes(search);
    return matchSubject && matchType && matchSearch;
  });

  return (
    <>
      <div className={styles["main"]}>
        <Topbar onToggleSidebar={toggle} />

        <div className={styles["content"]}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 900 }}>المكتبة 📖</h1>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>
                {RESOURCES.length} مورد تعليمي
              </p>
            </div>
            <button style={{ background: "var(--primary)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
              + رفع مورد
            </button>
          </div>

          {/* Filters */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20, alignItems: "center" }}>
            <div style={{ display: "flex", gap: 8 }}>
              {SUBJECTS.map((s) => (
                <button key={s} onClick={() => setSubject(s)}
                  style={{ padding: "7px 16px", borderRadius: 20, border: "1px solid var(--border)", background: subject === s ? "var(--primary)" : "var(--surface)", color: subject === s ? "#fff" : "var(--text)", fontWeight: 700, cursor: "pointer", fontSize: 12 }}>
                  {s}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {TYPES.map((t) => (
                <button key={t} onClick={() => setType(t)}
                  style={{ padding: "7px 16px", borderRadius: 20, border: "1px solid var(--border)", background: type === t ? "var(--accent)" : "var(--surface)", color: type === t ? "#fff" : "var(--text)", fontWeight: 700, cursor: "pointer", fontSize: 12 }}>
                  {typeLabel[t]}
                </button>
              ))}
            </div>
            <input
              placeholder="🔍 ابحث في المكتبة..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ marginRight: "auto", padding: "8px 16px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text)", fontSize: 13, outline: "none", width: 220 }}
            />
          </div>

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {visible.map((r) => (
              <div key={r.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 20, boxShadow: "var(--shadow)", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 32 }}>{r.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, lineHeight: 1.4 }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{r.subject}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ background: typeColor[r.type].bg, color: typeColor[r.type].color, borderRadius: 20, padding: "3px 12px", fontSize: 11, fontWeight: 700 }}>
                    {typeColor[r.type].label}
                  </span>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>{r.size}</span>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  <button style={{ flex: 1, padding: "8px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--soft)", color: "var(--text)", fontWeight: 700, cursor: "pointer", fontSize: 12 }}>
                    👁 معاينة
                  </button>
                  <button style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: "var(--primary)", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 12 }}>
                    ⬇️ تحميل
                  </button>
                </div>
              </div>
            ))}
            {visible.length === 0 && (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: 60, color: "var(--muted)", fontSize: 15 }}>
                📭 لا توجد موارد تطابق البحث
              </div>
            )}
          </div>
        </div>

        <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "18px 30px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>
          © 2025 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}

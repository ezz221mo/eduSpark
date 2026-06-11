import { useState } from "react";
import styles from "../assets/css/admin.module.css";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { useSidebar } from "../hooks/useSidebar";

const LOGS = [
  { id: 1,  time: "2026-03-05 09:14", level: "info",    user: "أحمد الإداري",  action: "تسجيل دخول ناجح",                ip: "192.168.1.10" },
  { id: 2,  time: "2026-03-05 09:20", level: "warning", user: "محمد المعلم",   action: "محاولة رفع ملف بامتداد غير مسموح", ip: "192.168.1.22" },
  { id: 3,  time: "2026-03-05 09:35", level: "info",    user: "سارة الطالبة",  action: "تسجيل في كورس جديد",              ip: "10.0.0.4" },
  { id: 4,  time: "2026-03-05 10:02", level: "error",   user: "النظام",        action: "فشل الاتصال بقاعدة البيانات",      ip: "—" },
  { id: 5,  time: "2026-03-05 10:15", level: "info",    user: "خالد الإداري",  action: "حذف مستخدم #442",                 ip: "192.168.1.10" },
  { id: 6,  time: "2026-03-05 10:40", level: "warning", user: "النظام",        action: "استهلاك الذاكرة تجاوز 80%",        ip: "—" },
  { id: 7,  time: "2026-03-05 11:00", level: "info",    user: "ليلى المعلمة",  action: "نشر كورس جديد",                   ip: "10.0.0.9" },
  { id: 8,  time: "2026-03-05 11:22", level: "error",   user: "النظام",        action: "خطأ في خدمة الإشعارات",            ip: "—" },
  { id: 9,  time: "2026-03-05 11:45", level: "info",    user: "يوسف الطالب",   action: "إتمام اختبار الوحدة الثالثة",      ip: "172.16.0.3" },
  { id: 10, time: "2026-03-05 12:00", level: "info",    user: "أحمد الإداري",  action: "تغيير دور مستخدم #115",            ip: "192.168.1.10" },
];

const levelColor = {
  info:    { bg: "#d1fae5", color: "#065f46" },
  warning: { bg: "#fef3c7", color: "#92400e" },
  error:   { bg: "#fee2e2", color: "#991b1b" },
};

const levelLabel = { info: "معلومات", warning: "تحذير", error: "خطأ" };

export default function SystemLogs() {
  const { isOpen, toggleSidebar, closeSidebar } = useSidebar();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const visible = LOGS.filter((l) => {
    const matchLevel = filter === "all" || l.level === filter;
    const matchSearch = l.action.includes(search) || l.user.includes(search);
    return matchLevel && matchSearch;
  });

  return (
    <>
      <Sidebar isOpen={isOpen} closeSidebar={closeSidebar} />

      <div className={styles["main"]}>
        <Topbar toggleSidebar={toggleSidebar} />

        <div className={styles["content"]}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 900 }}>سجلات النظام 📋</h1>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>
                مراقبة جميع أحداث المنصة في الوقت الفعلي
              </p>
            </div>
            <button
              style={{ background: "var(--primary)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}
            >
              ⬇️ تصدير CSV
            </button>
          </div>

          {/* Summary badges */}
          <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
            {[
              { level: "all",     label: "الكل",      count: LOGS.length,                                  bg: "var(--soft)",  color: "var(--text)" },
              { level: "info",    label: "معلومات",   count: LOGS.filter(l => l.level === "info").length,    ...levelColor.info },
              { level: "warning", label: "تحذيرات",  count: LOGS.filter(l => l.level === "warning").length, ...levelColor.warning },
              { level: "error",   label: "أخطاء",     count: LOGS.filter(l => l.level === "error").length,   ...levelColor.error },
            ].map((b) => (
              <button
                key={b.level}
                onClick={() => setFilter(b.level)}
                style={{
                  background: filter === b.level ? b.bg : "var(--surface)",
                  color: filter === b.level ? b.color : "var(--muted)",
                  border: `1px solid ${filter === b.level ? "transparent" : "var(--border)"}`,
                  borderRadius: 10,
                  padding: "8px 18px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                {b.label} ({b.count})
              </button>
            ))}

            <input
              placeholder="🔍 ابحث في السجلات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                marginRight: "auto",
                padding: "8px 16px",
                borderRadius: 10,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--text)",
                fontSize: 13,
                outline: "none",
                width: 220,
              }}
            />
          </div>

          {/* Table */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden", boxShadow: "var(--shadow)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--soft)", borderBottom: "1px solid var(--border)" }}>
                  {["الوقت", "المستوى", "المستخدم", "الحدث", "IP"].map((h) => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontWeight: 700, color: "var(--muted)", whiteSpace: "nowrap" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((log, i) => (
                  <tr key={log.id} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "var(--surface)" : "var(--soft)" }}>
                    <td style={{ padding: "11px 16px", color: "var(--muted)", whiteSpace: "nowrap" }}>{log.time}</td>
                    <td style={{ padding: "11px 16px" }}>
                      <span style={{
                        background: levelColor[log.level].bg,
                        color: levelColor[log.level].color,
                        borderRadius: 20,
                        padding: "3px 12px",
                        fontWeight: 700,
                        fontSize: 12,
                      }}>
                        {levelLabel[log.level]}
                      </span>
                    </td>
                    <td style={{ padding: "11px 16px", fontWeight: 600 }}>{log.user}</td>
                    <td style={{ padding: "11px 16px" }}>{log.action}</td>
                    <td style={{ padding: "11px 16px", color: "var(--muted)", fontFamily: "monospace" }}>{log.ip}</td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>
                      لا توجد سجلات تطابق البحث
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "18px 30px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}

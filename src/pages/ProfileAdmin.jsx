import { useState } from "react";
import styles from "../assets/css/admin.module.css";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { useSidebar } from "../hooks/useSidebar";

const stats = [
  { icon: "👥", label: "المستخدمون", value: "2,340" },
  { icon: "📚", label: "الدورات",    value: "184"   },
  { icon: "✅", label: "الموافقات",  value: "57"    },
  { icon: "📊", label: "التقارير",   value: "12"    },
];

export default function ProfileAdmin() {
  const { isOpen, toggleSidebar, closeSidebar } = useSidebar();
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name:  "أحمد الإداري",
    email: "admin@zed.com",
    phone: "+966 50 000 1234",
    role:  "مسؤول النظام",
    bio:   "مسؤول منصة ZED التعليمية. أشرف على جميع العمليات والمستخدمين.",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <>
      <Sidebar isOpen={isOpen} closeSidebar={closeSidebar} />

      <div className={styles["main"]}>
        <Topbar toggleSidebar={toggleSidebar} />

        <div className={styles["content"]}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 900 }}>الملف الشخصي 👤</h1>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>إدارة معلومات حسابك</p>
            </div>
            <button
              onClick={() => setEditMode((v) => !v)}
              style={{
                background: editMode ? "var(--danger)" : "var(--primary)",
                color: "#fff", border: "none", borderRadius: 10,
                padding: "10px 20px", fontWeight: 700, cursor: "pointer", fontSize: 14,
              }}
            >
              {editMode ? "إلغاء" : "✏️ تعديل"}
            </button>
          </div>

          {/* Profile Card */}
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 20 }}>

            {/* Avatar side */}
            <div style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: 28, textAlign: "center", boxShadow: "var(--shadow)" }}>
              <div style={{ width: 90, height: 90, borderRadius: "50%", background: "var(--primary)", color: "#fff", fontSize: 32, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                أد
              </div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{form.name}</div>
              <div style={{ display: "inline-block", marginTop: 6, background: "var(--primary-light)", color: "var(--primary-dark)", borderRadius: 20, padding: "3px 14px", fontSize: 12, fontWeight: 700 }}>
                {form.role}
              </div>
              <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 14, lineHeight: 1.7 }}>{form.bio}</p>
              <div style={{ marginTop: 20, borderTop: "1px solid var(--border)", paddingTop: 16, fontSize: 13, color: "var(--muted)", textAlign: "right" }}>
                <div style={{ marginBottom: 6 }}>📧 {form.email}</div>
                <div>📱 {form.phone}</div>
              </div>
            </div>

            {/* Form side */}
            <div style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: 28, boxShadow: "var(--shadow)" }}>
              <h3 style={{ fontWeight: 800, marginBottom: 20, fontSize: 15 }}>البيانات الشخصية</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { label: "الاسم الكامل",       name: "name"  },
                  { label: "البريد الإلكتروني",  name: "email" },
                  { label: "رقم الهاتف",         name: "phone" },
                  { label: "الدور الوظيفي",      name: "role"  },
                ].map((f) => (
                  <div key={f.name}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", display: "block", marginBottom: 6 }}>
                      {f.label}
                    </label>
                    <input
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      disabled={!editMode}
                      style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border)", background: editMode ? "var(--bg)" : "var(--soft)", color: "var(--text)", fontSize: 14, outline: "none" }}
                    />
                  </div>
                ))}
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", display: "block", marginBottom: 6 }}>
                    نبذة مختصرة
                  </label>
                  <textarea
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    disabled={!editMode}
                    rows={3}
                    style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border)", background: editMode ? "var(--bg)" : "var(--soft)", color: "var(--text)", fontSize: 14, resize: "none", outline: "none" }}
                  />
                </div>
              </div>
              {editMode && (
                <button
                  onClick={() => setEditMode(false)}
                  style={{ marginTop: 20, background: "var(--primary)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 28px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}
                >
                  💾 حفظ التغييرات
                </button>
              )}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 20 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "18px 20px", boxShadow: "var(--shadow)", display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 26 }}>{s.icon}</span>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 20 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "18px 30px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>
          © 2025 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}

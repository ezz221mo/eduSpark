import { useState } from "react";
import styles from "../assets/css/admin.module.css";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { useSidebar } from "../hooks/useSidebar";

const Section = ({ title, icon, children }) => (
  <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 24, boxShadow: "var(--shadow)", marginBottom: 20 }}>
    <h3 style={{ fontWeight: 800, fontSize: 15, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
      <span>{icon}</span> {title}
    </h3>
    {children}
  </div>
);

const Field = ({ label, type = "text", value, onChange, options }) => (
  <div>
    <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", display: "block", marginBottom: 6 }}>{label}</label>
    {type === "select" ? (
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 14, outline: "none" }}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 14, outline: "none" }}
      />
    )}
  </div>
);

const Toggle = ({ label, desc, checked, onChange }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
    <div>
      <div style={{ fontWeight: 700, fontSize: 14 }}>{label}</div>
      {desc && <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{desc}</div>}
    </div>
    <button
      onClick={() => onChange(!checked)}
      style={{
        width: 46, height: 26, borderRadius: 13,
        background: checked ? "var(--primary)" : "var(--border)",
        border: "none", cursor: "pointer", position: "relative", transition: "background .2s",
      }}
    >
      <span style={{
        position: "absolute", top: 3,
        right: checked ? 3 : 20,
        width: 20, height: 20, borderRadius: "50%",
        background: "#fff", transition: "right .2s",
      }} />
    </button>
  </div>
);

export default function Settings() {
  const { isOpen, toggleSidebar, closeSidebar } = useSidebar();
  const [general, setGeneral] = useState({ siteName: "ZED", lang: "ar", timezone: "Asia/Riyadh" });
  const [notif, setNotif] = useState({ email: true, push: true, newUser: false, newCourse: true });
  const [sec, setSec] = useState({ twoFactor: false, sessionTimeout: "30", loginAlert: true });
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <Sidebar isOpen={isOpen} closeSidebar={closeSidebar} />

      <div className={styles["main"]}>
        <Topbar toggleSidebar={toggleSidebar} />

        <div className={styles["content"]}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 900 }}>الإعدادات ⚙️</h1>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>تخصيص إعدادات المنصة</p>
            </div>
            <button
              onClick={save}
              style={{ background: saved ? "#10b981" : "var(--primary)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontWeight: 700, cursor: "pointer", fontSize: 14, transition: "background .3s" }}
            >
              {saved ? "✅ تم الحفظ" : "💾 حفظ الإعدادات"}
            </button>
          </div>

          {/* General */}
          <Section title="الإعدادات العامة" icon="🌐">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              <Field label="اسم المنصة" value={general.siteName} onChange={(v) => setGeneral(p => ({ ...p, siteName: v }))} />
              <Field label="اللغة الافتراضية" type="select" value={general.lang} onChange={(v) => setGeneral(p => ({ ...p, lang: v }))}
                options={[{ value: "ar", label: "العربية" }, { value: "en", label: "English" }, { value: "fr", label: "Français" }]}
              />
              <Field label="المنطقة الزمنية" type="select" value={general.timezone} onChange={(v) => setGeneral(p => ({ ...p, timezone: v }))}
                options={[{ value: "Asia/Riyadh", label: "الرياض (UTC+3)" }, { value: "Africa/Cairo", label: "القاهرة (UTC+2)" }, { value: "Asia/Dubai", label: "دبي (UTC+4)" }]}
              />
            </div>
          </Section>

          {/* Notifications */}
          <Section title="الإشعارات" icon="🔔">
            <Toggle label="إشعارات البريد الإلكتروني" desc="استقبال التنبيهات عبر البريد"        checked={notif.email}     onChange={(v) => setNotif(p => ({ ...p, email: v }))} />
            <Toggle label="الإشعارات الفورية"          desc="إشعارات داخل المنصة"                checked={notif.push}      onChange={(v) => setNotif(p => ({ ...p, push: v }))} />
            <Toggle label="مستخدم جديد"               desc="إشعار عند تسجيل مستخدم جديد"        checked={notif.newUser}   onChange={(v) => setNotif(p => ({ ...p, newUser: v }))} />
            <Toggle label="كورس جديد"                 desc="إشعار عند إنشاء كورس يتطلب موافقة"  checked={notif.newCourse} onChange={(v) => setNotif(p => ({ ...p, newCourse: v }))} />
          </Section>

          {/* Security */}
          <Section title="الأمان" icon="🔒">
            <Toggle label="المصادقة الثنائية"        desc="طبقة حماية إضافية عند تسجيل الدخول"  checked={sec.twoFactor}   onChange={(v) => setSec(p => ({ ...p, twoFactor: v }))} />
            <Toggle label="تنبيه تسجيل الدخول"       desc="إشعار عند تسجيل دخول من جهاز جديد"  checked={sec.loginAlert}  onChange={(v) => setSec(p => ({ ...p, loginAlert: v }))} />
            <div style={{ marginTop: 16 }}>
              <Field
                label="انتهاء الجلسة (بالدقائق)"
                type="number"
                value={sec.sessionTimeout}
                onChange={(v) => setSec(p => ({ ...p, sessionTimeout: v }))}
              />
            </div>
          </Section>
        </div>

        <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "18px 30px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>
    </>
  );
}

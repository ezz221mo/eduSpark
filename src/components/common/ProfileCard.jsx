import { useAuth } from "../../context/AuthContext";

const ROLE_META = {
  student: { icon: "🎓", label: "طالب",    color: "#667eea" },
  teacher: { icon: "👨‍🏫", label: "معلم",    color: "#10b981" },
  parent:  { icon: "👪", label: "ولي أمر", color: "#f59e0b" },
  admin:   { icon: "🛡️", label: "مسؤول",   color: "#ef4444" },
};

function formatDate(iso) {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleDateString("ar-EG", {
      year: "numeric", month: "long", day: "numeric",
    });
  } catch { return null; }
}

export default function ProfileCard({ style = {} }) {
  const { user, role } = useAuth();
  if (!user) return null;

  const meta = ROLE_META[role] || ROLE_META.student;
  const name        = user.name  || user.email?.split("@")[0] || "—";
  const email       = user.email || "—";
  const birthdate   = formatDate(user.birthdate);
  const registeredAt = formatDate(user.registeredAt);

  return (
    <div style={{
      background: "#fff",
      borderRadius: 20,
      padding: "28px 32px",
      boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
      marginBottom: 24,
      direction: "rtl",
      ...style,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
        <div style={{
          width: 72, height: 72,
          borderRadius: "50%",
          background: `${meta.color}18`,
          border: `3px solid ${meta.color}40`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, flexShrink: 0,
        }}>
          {meta.icon}
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#1f2937" }}>{name}</h2>
          <span style={{
            display: "inline-block", marginTop: 6,
            background: `${meta.color}18`,
            color: meta.color,
            fontWeight: 700, fontSize: 13,
            padding: "3px 14px", borderRadius: 20,
          }}>
            {meta.icon} {meta.label}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <InfoRow icon="fa-envelope" label="البريد الإلكتروني" value={email} />
        {birthdate   && <InfoRow icon="fa-cake-candles"  label="تاريخ الميلاد"   value={birthdate} />}
        {registeredAt && <InfoRow icon="fa-calendar-plus" label="تاريخ التسجيل"  value={registeredAt} />}
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#374151" }}>
      <i className={`fas ${icon}`} style={{ color: "#9ca3af", width: 16, textAlign: "center" }}></i>
      <span style={{ color: "#9ca3af", minWidth: 120 }}>{label}:</span>
      <span style={{ fontWeight: 600 }}>{value}</span>
    </div>
  );
}

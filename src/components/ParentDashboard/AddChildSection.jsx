import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { findStudentByEmail, addChildToParent } from "../../services/mockUserStore";
import { validateEmail } from "../../utils/authValidation";
import styles from "../../assets/css/ParentDashboard.module.css";

export default function AddChildSection() {
  const { user, login } = useAuth();
  const { addToast } = useToast();
  const [email, setEmail]     = useState("");
  const [loading, setLoading] = useState(false);
  const [found, setFound]     = useState(null);
  const [searched, setSearched] = useState(false);

  const children = user?.children || [];

  function handleSearch(e) {
    e.preventDefault();
    const err = validateEmail(email.trim());
    if (err) { addToast(err, "warning"); return; }

    setLoading(true);
    setSearched(true);
    setTimeout(() => {
      const student = findStudentByEmail(email.trim());
      if (!student) {
        const msg = email.trim().toLowerCase() === email.trim().toLowerCase()
          ? "لم يتم العثور على حساب طالب بهذا البريد. تحقق أن البريد مسجل كطالب."
          : "لم يتم العثور على حساب طالب.";
        setFound(null);
        addToast(msg, "warning");
      } else {
        setFound(student);
      }
      setLoading(false);
    }, 600);
  }

  function handleAddChild() {
    if (!found || !user?.email) return;
    const already = children.includes(found.email.toLowerCase());
    if (already) {
      addToast("هذا الطالب مرتبط بحسابك بالفعل.", "info");
      return;
    }
    addChildToParent(user.email, found.email);
    login({ ...user, children: [...children, found.email.toLowerCase()] });
    addToast(`تم ربط الطالب ${found.name || found.email} بنجاح! ✅`, "success");
    setEmail("");
    setFound(null);
    setSearched(false);
  }

  return (
    <div style={{
      background: "#fff",
      borderRadius: 20,
      padding: "24px 28px",
      boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
      marginBottom: 24,
      direction: "rtl",
    }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 17, fontWeight: 700, color: "#1f2937", display: "flex", alignItems: "center", gap: 8 }}>
        <i className="fas fa-user-plus" style={{ color: "#10b981" }}></i> ربط طالب بالحساب
      </h3>

      <form onSubmit={handleSearch} style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setFound(null); setSearched(false); }}
          placeholder="أدخل البريد الإلكتروني للطالب"
          style={{
            flex: 1, minWidth: 220,
            padding: "11px 16px",
            border: "2px solid #e5e7eb",
            borderRadius: 12,
            fontSize: 14,
            fontFamily: "inherit",
            direction: "rtl",
          }}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !email.trim()}
          style={{
            padding: "11px 22px",
            background: "linear-gradient(135deg,#667eea,#764ba2)",
            color: "#fff",
            border: "none",
            borderRadius: 12,
            fontWeight: 700,
            fontSize: 14,
            cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "inherit",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "جاري البحث..." : "🔍 بحث"}
        </button>
      </form>

      {found && (
        <div style={{
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          borderRadius: 12,
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 28 }}>🎓</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: "#065f46" }}>{found.name || "—"}</div>
              <div style={{ fontSize: 13, color: "#059669" }}>{found.email}</div>
            </div>
          </div>
          <button
            onClick={handleAddChild}
            style={{
              padding: "9px 20px",
              background: "#10b981",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            ✅ ربط الطالب
          </button>
        </div>
      )}

      {children.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#6b7280", marginBottom: 10 }}>
            <i className="fas fa-users" style={{ marginLeft: 6 }}></i> الطلاب المرتبطون ({children.length})
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {children.map((ch, i) => {
              const student = findStudentByEmail(ch);
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  background: "#f9fafb", borderRadius: 10,
                  padding: "10px 14px", fontSize: 14,
                }}>
                  <span>🎓</span>
                  <span style={{ fontWeight: 600, color: "#1f2937" }}>
                    {student?.name || ch}
                  </span>
                  <span style={{ color: "#9ca3af", fontSize: 13 }}>{ch}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

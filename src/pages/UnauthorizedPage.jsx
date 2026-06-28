import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function UnauthorizedPage() {
  const { ROLE_HOME, role } = useAuth();
  const home = ROLE_HOME[role] || "/";

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg-main, #f9f8f3)",
      padding: "40px 20px",
      textAlign: "center",
      fontFamily: "'Cairo', sans-serif",
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ fontSize: 80, marginBottom: 16 }}>🔒</div>
        <h1 style={{ fontSize: 36, fontWeight: 900, color: "#2d3436", marginBottom: 8 }}>403 – غير مصرح</h1>
        <p style={{ fontSize: 16, color: "#6b7280", marginBottom: 32, maxWidth: 400 }}>
          ليس لديك صلاحية للوصول إلى هذه الصفحة. إذا كنت تعتقد أن هذا خطأ، يرجى التواصل مع المسؤول.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to={home} style={{
            background: "#89b084",
            color: "#fff",
            padding: "12px 28px",
            borderRadius: 25,
            fontWeight: 700,
            fontSize: 15,
            textDecoration: "none",
          }}>
            العودة للرئيسية
          </Link>
          <Link to="/login" style={{
            background: "#f3f4f6",
            color: "#374151",
            padding: "12px 28px",
            borderRadius: 25,
            fontWeight: 700,
            fontSize: 15,
            textDecoration: "none",
            border: "1px solid #e5e7eb",
          }}>
            تسجيل الدخول بحساب آخر
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

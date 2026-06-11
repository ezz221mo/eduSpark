import Sidebar from "../components/layout/Sidebar";

const PAYMENTS = [
  { id: "#PAY-001", user: "أحمد محمد", course: "رياضيات — الصف الأول", amount: "150 ريال", date: "2026-03-01", status: "مكتمل" },
  { id: "#PAY-002", user: "سارة علي",  course: "فيزياء — الصف الثاني",  amount: "200 ريال", date: "2026-03-03", status: "مكتمل" },
  { id: "#PAY-003", user: "خالد يوسف", course: "كيمياء — الصف الثالث", amount: "180 ريال", date: "2026-03-05", status: "معلق" },
  { id: "#PAY-004", user: "نورة حسن",  course: "لغة عربية",            amount: "120 ريال", date: "2026-03-07", status: "مكتمل" },
  { id: "#PAY-005", user: "عمر فيصل",  course: "تاريخ",                amount: "100 ريال", date: "2026-03-09", status: "مرفوض" },
];

const statusColor = { "مكتمل": "#10b981", "معلق": "#f59e0b", "مرفوض": "#ef4444" };

export default function PaymentsPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg, #f9f8f3)", fontFamily: "'Cairo', sans-serif" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "32px 28px" }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 22, fontWeight: 900 }}>المدفوعات 💳</h1>
          <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>إدارة وتتبع جميع المعاملات المالية</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
          {[
            { label: "إجمالي الإيرادات", value: "750 ريال", color: "#10b981" },
            { label: "معاملات معلقة",    value: "1",        color: "#f59e0b" },
            { label: "معاملات مكتملة",   value: "3",        color: "#3b82f6" },
          ].map((s) => (
            <div key={s.label} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, padding: "20px 22px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                {["رقم العملية", "المستخدم", "الدورة", "المبلغ", "التاريخ", "الحالة"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontWeight: 700, color: "#374151" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PAYMENTS.map((p, i) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                  <td style={{ padding: "12px 16px", color: "#6b7280", fontWeight: 600 }}>{p.id}</td>
                  <td style={{ padding: "12px 16px", fontWeight: 700 }}>{p.user}</td>
                  <td style={{ padding: "12px 16px", color: "#374151" }}>{p.course}</td>
                  <td style={{ padding: "12px 16px", fontWeight: 800, color: "#10b981" }}>{p.amount}</td>
                  <td style={{ padding: "12px 16px", color: "#6b7280" }}>{p.date}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ background: statusColor[p.status] + "22", color: statusColor[p.status], borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

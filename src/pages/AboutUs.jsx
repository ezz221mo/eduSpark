import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import Footer from "../components/layout/Footer";
import { useSidebar } from "../hooks/useSidebar";
import styles from "../assets/css/admin.module.css";

const Card = ({ icon, title, children }) => (
  <div style={{
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: 28,
    boxShadow: "var(--shadow)",
  }}>
    <h3 style={{ fontWeight: 800, fontSize: 15, marginBottom: 16, display: "flex", alignItems: "center", gap: 8, color: "var(--text)" }}>
      <span>{icon}</span> {title}
    </h3>
    {children}
  </div>
);

const values = [
  { icon: "🎯", title: "الجودة أولاً", desc: "نقدم محتوى تعليمياً احترافياً معتمداً من خبراء في كل مجال." },
  { icon: "🤝", title: "الشراكة", desc: "نبني علاقات طويلة المدى مع المعلمين والطلاب والمؤسسات." },
  { icon: "🚀", title: "الابتكار", desc: "نستخدم أحدث التقنيات كالذكاء الاصطناعي لتحسين تجربة التعلم." },
  { icon: "🌍", title: "الوصول للجميع", desc: "نؤمن بأن التعليم حق للجميع بغض النظر عن المكان أو الإمكانات." },
];

const team = [
  { name: "أ. أحمد الإداري", role: "المؤسس والرئيس التنفيذي", avatar: "أأ" },
  { name: "د. سارة المنصوري", role: "مدير المحتوى التعليمي", avatar: "سم" },
  { name: "م. خالد البرمجي", role: "مدير التقنية", avatar: "خب" },
  { name: "أ. نورة التميمي", role: "مدير تجربة المستخدم", avatar: "نت" },
];

const stats = [
  { value: "+12,000", label: "طالب مسجّل" },
  { value: "+350", label: "دورة تعليمية" },
  { value: "+80", label: "معلم متخصص" },
  { value: "7", label: "سنوات خبرة" },
];

export default function AboutUs() {
  const { isOpen, toggleSidebar, closeSidebar } = useSidebar();

  return (
    <div className={styles["app-layout"]}>
      <Sidebar isOpen={isOpen} closeSidebar={closeSidebar} />

      <div className={styles["main"]}>
        <Topbar toggleSidebar={toggleSidebar} />

        <div className={styles["content"]} style={{ display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg, var(--primary, #89b084), var(--primary-dark, #6e9b73))",
            borderRadius: "var(--radius)",
            padding: "48px 32px",
            color: "#fff",
            textAlign: "center",
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎓</div>
            <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>عن ZED</h1>
            <p style={{ fontSize: 15, opacity: 0.9, maxWidth: 560, margin: "0 auto" }}>
              منصة تعليمية متكاملة تجمع الطلاب والمعلمين في بيئة تفاعلية ذكية،
              بهدف رفع جودة التعليم وتحقيق نتائج حقيقية.
            </p>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
            {stats.map((s) => (
              <div key={s.label} style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "24px 16px",
                textAlign: "center",
                boxShadow: "var(--shadow)",
              }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: "var(--primary, #89b084)" }}>{s.value}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Mission & Vision */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Card icon="🏆" title="رسالتنا">
              <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8 }}>
                نسعى إلى توفير تجربة تعليمية استثنائية تجمع بين الجودة والمرونة، من خلال محتوى منظّم
                ومعلمين متمكنين وأدوات ذكية تُعين الطالب على التقدم بسرعة وثقة.
              </p>
            </Card>
            <Card icon="🔭" title="رؤيتنا">
              <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8 }}>
                أن نكون المنصة التعليمية الرائدة في الوطن العربي، ونُمكّن ملايين المتعلمين من الوصول
                إلى أفضل المعرفة والمهارات في كل المجالات.
              </p>
            </Card>
          </div>

          {/* Values */}
          <Card icon="💡" title="قيمنا">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {values.map((v) => (
                <div key={v.title} style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 16,
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{v.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: "var(--text)" }}>{v.title}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{v.desc}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Team */}
          <Card icon="👥" title="فريق العمل">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
              {team.map((m) => (
                <div key={m.name} style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 20,
                  textAlign: "center",
                }}>
                  <div style={{
                    width: 60, height: 60, borderRadius: "50%",
                    background: "var(--primary, #89b084)",
                    color: "#fff", fontWeight: 800, fontSize: 18,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 12px",
                  }}>{m.avatar}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{m.role}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Contact */}
          <Card icon="📬" title="تواصل معنا">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
              {[
                { icon: "✉️", label: "البريد الإلكتروني", value: "support@eduspark.com" },
                { icon: "📞", label: "الهاتف", value: "+966 50 000 0000" },
                { icon: "📍", label: "العنوان", value: "الرياض، المملكة العربية السعودية" },
              ].map((c) => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{c.label}</div>
                    <div style={{ fontSize: 14, color: "var(--text)", fontWeight: 700 }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>

        <Footer />
      </div>
    </div>
  );
}

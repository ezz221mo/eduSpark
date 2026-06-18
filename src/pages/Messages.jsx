import { useState } from "react";
import Topbar from "../components/TeacherDashboard/Topbar";
import { useOutletContext } from "react-router-dom";
import styles from "../assets/css/TeacherDashboard.module.css";

const CONVERSATIONS = [
  { id: 1, name: "أحمد الطالب",   avatar: "أح", last: "شكراً أستاذ على الشرح!",             time: "09:14", unread: 2 },
  { id: 2, name: "سارة الطالبة",  avatar: "سر", last: "هل يمكنني إعادة الاختبار؟",           time: "أمس",   unread: 0 },
  { id: 3, name: "يوسف الطالب",   avatar: "يو", last: "متى موعد تسليم الواجب؟",             time: "أمس",   unread: 1 },
  { id: 4, name: "ليلى الطالبة",  avatar: "لي", last: "تم إرسال المهمة.",                   time: "الإثنين", unread: 0 },
  { id: 5, name: "إدارة المنصة",  avatar: "إد", last: "تمت الموافقة على كورسك الجديد.",     time: "الأحد", unread: 0 },
];

const MESSAGES = {
  1: [
    { from: "أحمد الطالب",  text: "مرحباً أستاذ، هل يمكنني الحصول على شرح إضافي للوحدة الثانية؟", time: "09:00", mine: false },
    { from: "أنت",          text: "بالتأكيد! سأرسل لك رابط الشرح الإضافي غداً.",                    time: "09:05", mine: true  },
    { from: "أحمد الطالب",  text: "شكراً أستاذ على الشرح!",                                          time: "09:14", mine: false },
  ],
  2: [
    { from: "سارة الطالبة", text: "أستاذ، هل يمكنني إعادة الاختبار؟ كنت مريضة.",                    time: "أمس 14:00", mine: false },
    { from: "أنت",          text: "سأنظر في الأمر وأرد عليكِ قريباً.",                               time: "أمس 14:20", mine: true  },
  ],
  3: [
    { from: "يوسف الطالب",  text: "مساء الخير أستاذ.",                                               time: "أمس 18:00", mine: false },
    { from: "يوسف الطالب",  text: "متى موعد تسليم الواجب؟",                                          time: "أمس 18:01", mine: false },
  ],
  4: [{ from: "ليلى الطالبة", text: "تم إرسال المهمة.", time: "الإثنين 10:00", mine: false }],
  5: [{ from: "إدارة المنصة", text: "تمت الموافقة على كورسك الجديد. مبروك!", time: "الأحد 09:00", mine: false }],
};

export default function Messages() {
  const [active, setActive] = useState(CONVERSATIONS[0]);
  const [input, setInput] = useState("");
  const [threads, setThreads] = useState(MESSAGES);
  const { toggle } = useOutletContext();

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setThreads((prev) => ({
      ...prev,
      [active.id]: [...(prev[active.id] || []), { from: "أنت", text, time: "الآن", mine: true }],
    }));
    setInput("");
  };

  return (
    <>
      <div className={styles["main"]}>
        <Topbar onToggleSidebar={toggle} />

        <div className={styles["content"]} style={{ padding: 0 }}>
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", height: "calc(100vh - 66px - 57px)" }}>

            {/* Conversations list */}
            <div style={{ borderLeft: "1px solid var(--border)", overflowY: "auto", background: "var(--surface)" }}>
              <div style={{ padding: "16px 20px", fontWeight: 900, fontSize: 16, borderBottom: "1px solid var(--border)" }}>
                💬 الرسائل
              </div>
              {CONVERSATIONS.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setActive(c)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "14px 20px", cursor: "pointer",
                    background: active.id === c.id ? "var(--soft)" : "transparent",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: "var(--primary)", color: "#fff", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {c.avatar}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: 700, fontSize: 13 }}>{c.name}</span>
                      <span style={{ fontSize: 11, color: "var(--muted)" }}>{c.time}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {c.last}
                    </div>
                  </div>
                  {c.unread > 0 && (
                    <span style={{ background: "var(--primary)", color: "#fff", borderRadius: "50%", width: 20, height: 20, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {c.unread}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Chat area */}
            <div style={{ display: "flex", flexDirection: "column", background: "var(--bg)" }}>
              {/* Chat header */}
              <div style={{ padding: "14px 20px", background: "var(--surface)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--primary)", color: "#fff", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {active.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{active.name}</div>
                  <div style={{ fontSize: 11, color: "var(--primary)" }}>متصل</div>
                </div>
              </div>

              {/* Messages */}
              <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                {(threads[active.id] || []).map((msg, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: msg.mine ? "flex-start" : "flex-end" }}>
                    <div style={{
                      maxWidth: "65%",
                      background: msg.mine ? "var(--primary)" : "var(--surface)",
                      color: msg.mine ? "#fff" : "var(--text)",
                      borderRadius: msg.mine ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      padding: "10px 14px",
                      fontSize: 13,
                      boxShadow: "var(--shadow)",
                    }}>
                      {msg.text}
                      <div style={{ fontSize: 10, opacity: .7, marginTop: 4, textAlign: "left" }}>{msg.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div style={{ padding: "12px 20px", background: "var(--surface)", borderTop: "1px solid var(--border)", display: "flex", gap: 10 }}>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="اكتب رسالة..."
                  style={{ flex: 1, padding: "10px 16px", borderRadius: 24, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 13, outline: "none" }}
                />
                <button
                  onClick={send}
                  style={{ background: "var(--primary)", color: "#fff", border: "none", borderRadius: 24, padding: "10px 22px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}
                >
                  إرسال ↑
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

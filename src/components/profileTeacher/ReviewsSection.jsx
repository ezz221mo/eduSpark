import { useState } from "react";
import styles from "../../assets/css/TeacherPage.module.css"

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "إيمان ر.",
      text: "أ. علي يجعل البرمجة ممتعة جداً! بنيت موقعي الأول في أسبوعين فقط.",
      stars: 5,
      time: "منذ 4 أيام",
      avatar: "إ",
      color: "linear-gradient(135deg,#f59e0b,#ef4444)",
    },
    {
      id: 2,
      name: "محمد ت.",
      text: "شرح رائع وصبر كبير على الأسئلة. أنصح به بشدة.",
      stars: 5,
      time: "منذ أسبوع",
      avatar: "م",
      color: "linear-gradient(135deg,#8b5cf6,#3b82f6)",
    },
  ]);

  const [text, setText] = useState("");
  const [stars, setStars] = useState(0);
  const [open, setOpen] = useState(false);

  const addReview = () => {
    if (!text.trim()) return;

    const newReview = {
      id: Date.now(),
      name: "أنت",
      text,
      stars,
      time: "الآن",
      avatar: "أ",
      color: "linear-gradient(135deg,#06b6d4,#0ea5e9)",
    };

    setReviews([newReview, ...reviews]);

    setText("");
    setStars(0);
    setOpen(false);
  };

  const Star = ({ index }) => (
    <span
      onClick={() => setStars(index)}
      style={{
        fontSize: "20px",
        cursor: "pointer",
        color: index <= stars ? "#f59e0b" : "#d1d5db",
      }}
    >
      ★
    </span>
  );

  return (
    <section className={styles["card"]}>

      {/* Header */}
      <div className={styles["card-header"]}>
        <h2>آراء الطلاب</h2>

        <button className={styles["view-all"]} onClick={() => setOpen(!open)}>
          {open ? "✕ إغلاق" : "+ اكتب تقييماً"}
        </button>
      </div>

      {/* Review Form */}
      {open && (
        <div className={styles["review-form"]}>

          <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
            شاركنا تجربتك مع أ. علي الشيخ
          </p>

          {/* Stars */}
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: "#666" }}>التقييم:</span>

            <div style={{ display: "flex", gap: 4 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} index={i} />
              ))}
            </div>
          </div>

          {/* Textarea */}
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="اكتب تقييمك هنا..."
          />

          {/* Actions */}
          <div className={styles["review-form-footer"]}>
            <button
              className={styles["btn-cancel"]}
              onClick={() => {
                setText("");
                setStars(0);
                setOpen(false);
              }}
            >
              إلغاء
            </button>

            <button className={styles["btn-submit"]} onClick={addReview}>
              إرسال التقييم
            </button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div>
        {reviews.map((r) => (
          <div className="review-item" key={r.id}>

            <div className="review-header">
              <div
                className="r-avatar"
                style={{ background: r.color }}
              >
                {r.avatar}
              </div>

              <div>
                <div className="r-name">{r.name}</div>

                <div className="stars" style={{ fontSize: 12, color: "#f59e0b" }}>
                  {"★".repeat(r.stars)}
                  {"☆".repeat(5 - r.stars)}
                </div>
              </div>

              <div className="r-time">{r.time}</div>
            </div>

            <div className="r-text">"{r.text}"</div>

          </div>
        ))}
      </div>

    </section>
  );
}
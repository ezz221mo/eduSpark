import styles from "../../assets/css/CourseApprovalsPage.module.css";
import { useState } from "react";

export default function RejectModal({
  rejectId,
  onClose,
  onConfirm
}) {
  const [notes, setNotes] = useState("");
  const [reasons, setReasons] = useState([]);

  if (!rejectId) return null;

  const toggleReason = (reason) => {
    setReasons(prev =>
      prev.includes(reason)
        ? prev.filter(r => r !== reason)
        : [...prev, reason]
    );
  };

  const handleSubmit = () => {
    onConfirm(rejectId, { reasons, notes });
  };

  return (
    <div className={styles["modal-overlay"]}>
      <div className={styles["modal"]}>

        {/* Header */}
        <div className={styles["modal-header"]}>
          <span className={styles["modal-title"]}>❌ رفض الكورس</span>
          <button className={styles["modal-close"]} onClick={onClose}>✕</button>
        </div>

        <p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "16px" }}>
          سيتم إرسال إشعار للمعلم مع سبب الرفض لإمكانية التعديل وإعادة التقديم.
        </p>

        {/* Reasons */}
        <div className={styles["form-group"]}>
          <label className={styles["form-label"]}>أسباب الرفض الشائعة</label>

          <div className={styles["reasons-list"]}>
            
            {[
              "المحتوى غير مناسب للمستوى الدراسي",
              "جودة الفيديو غير كافية",
              "معلومات ناقصة أو غير دقيقة",
              "تعارض مع المنهج الدراسي المعتمد",
              "وصف الكورس غير كافٍ",
            ].map((reason, i) => (
              <div className={styles["reason-item"]} key={i}>
                <input
                  type="checkbox"
                  id={`r${i}`}
                  checked={reasons.includes(reason)}
                  onChange={() => toggleReason(reason)}
                />
                <label htmlFor={`r${i}`}>{reason}</label>
              </div>
            ))}

          </div>
        </div>

        {/* Notes */}
        <div className={styles["form-group"]}>
          <label className={styles["form-label"]}>ملاحظات إضافية للمعلم</label>

          <textarea
            className={styles["form-input"]}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="اكتب ملاحظات تفصيلية لمساعدة المعلم..."
          />
        </div>

        {/* Footer */}
        <div className={styles["modal-footer"]}>
          <button className={styles["btn-cancel"]} onClick={onClose}>
            إلغاء
          </button>

          <button className={styles["btn-send-reject"]} onClick={handleSubmit}>
            إرسال الرفض
          </button>
        </div>

      </div>
    </div>
  );
}
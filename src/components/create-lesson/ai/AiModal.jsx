import React from "react";
import styles from "../../../assets/css/create-lesson.module.css" 
export default function AiModal({
  open,
  icon,
  title,
  body,
  loading = false,
  footerVisible = false,
  onClose,
  onApply,
}) {
  if (!open) return null;

  const stop = (e) => e.stopPropagation();

  return (
    <div className={styles["ai-modal-overlay"]} onClick={onClose}>
      <div className={styles["ai-modal"]} onClick={stop}>
        
        {/* Header */}
        <div className={styles["ai-modal-head"]}>
          <div className={styles["ai-modal-head-icon"]}>{icon || "🤖"}</div>
          <h3>{title || "مقترح سباركي"}</h3>
          <button className={styles["ai-modal-close"]} onClick={onClose}>
            ×
          </button>
        </div>

        {/* Body */}
        <div className={styles["ai-modal-body"]}>
          {loading ? (
            <div className={styles["ai-modal-loading"]}>
              <div className={styles["ai-modal-loading-dots"]}>
                <span></span><span></span><span></span>
              </div>
              <p>سباركي يفكر...</p>
            </div>
          ) : (
            body
          )}
        </div>

        {/* Footer */}
        {footerVisible && (
          <div className={styles["ai-modal-foot"]}>
            <button className="btn btn-ghost" onClick={onClose}>
              إلغاء
            </button>
            <button className="btn btn-primary" onClick={onApply}>
              ✅ تطبيق الكل
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
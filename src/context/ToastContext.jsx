import { createContext, useContext, useState, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "../assets/css/toast.module.css";

const ToastContext = createContext(null);

const ICONS = {
  error:   { cls: styles.errorIcon,   fa: "fa-circle-exclamation" },
  success: { cls: styles.successIcon, fa: "fa-circle-check" },
  warning: { cls: styles.warningIcon, fa: "fa-triangle-exclamation" },
  info:    { cls: styles.infoIcon,    fa: "fa-circle-info" },
};

const TYPE_CLS = {
  error:   styles.error,
  success: styles.success,
  warning: styles.warning,
  info:    styles.info,
};

let _id = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.map((t) => t.id === id ? { ...t, exiting: true } : t));
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 320);
  }, []);

  const addToast = useCallback((message, type = "error") => {
    const id = ++_id;
    setToasts((prev) => [...prev, { id, message, type, exiting: false }]);
    timers.current[id] = setTimeout(() => removeToast(id), 4500);
  }, [removeToast]);

  const handleClose = (id) => {
    clearTimeout(timers.current[id]);
    removeToast(id);
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {createPortal(
        <div className={styles.container}>
          {toasts.map((t) => {
            const icon = ICONS[t.type] || ICONS.error;
            return (
              <div
                key={t.id}
                className={[
                  styles.toast,
                  TYPE_CLS[t.type] || styles.error,
                  t.exiting ? styles.toastExiting : "",
                ].join(" ")}
              >
                <i className={`fas ${icon.fa} ${styles.icon} ${icon.cls}`}></i>
                <span className={styles.message}>{t.message}</span>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => handleClose(t.id)}
                >
                  <i className="fas fa-xmark"></i>
                </button>
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}

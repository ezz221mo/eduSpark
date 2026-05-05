import "../../assets/css/Checkout.module.css"

export default function Toast({ message, show }) {
  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "var(--text)",
        color: "var(--bg)",
        padding: "13px 22px",
        borderRadius: "12px",
        fontSize: "14px",
        fontWeight: "700",
        zIndex: 9999,
        whiteSpace: "nowrap",
        boxShadow: "0 8px 32px rgba(0,0,0,.2)",
      }}
    >
      {message}
    </div>
  );
}
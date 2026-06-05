import { useState } from "react";

export const Button = ({
  label = "Click Me",
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon = null,
  onClick = () => {},
}) => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  const sizes = {
    sm: { padding: "8px 16px", fontSize: 13, borderRadius: 6, gap: 6 },
    md: { padding: "11px 22px", fontSize: 14, borderRadius: 8, gap: 8 },
    lg: { padding: "14px 28px", fontSize: 16, borderRadius: 10, gap: 10 },
  };

  const variants = {
    primary: {
      background: hovered ? "#111" : "#1a1a1a",
      color: "#fff",
      border: "1.5px solid transparent",
      boxShadow: pressed ? "none" : hovered ? "0 6px 20px rgba(0,0,0,0.25)" : "0 2px 8px rgba(0,0,0,0.15)",
    },
    secondary: {
      background: hovered ? "#f5f5f5" : "#fff",
      color: "#1a1a1a",
      border: "1.5px solid #d0d0d0",
      boxShadow: pressed ? "none" : hovered ? "0 4px 12px rgba(0,0,0,0.08)" : "0 1px 4px rgba(0,0,0,0.05)",
    },
    danger: {
      background: hovered ? "#c0392b" : "#e74c3c",
      color: "#fff",
      border: "1.5px solid transparent",
      boxShadow: pressed ? "none" : hovered ? "0 6px 20px rgba(231,76,60,0.4)" : "0 2px 8px rgba(231,76,60,0.25)",
    },
    ghost: {
      background: hovered ? "rgba(0,0,0,0.06)" : "transparent",
      color: "#1a1a1a",
      border: "1.5px solid transparent",
      boxShadow: "none",
    },
  };

  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  const handleClick = (e) => {
    if (disabled || loading) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((r) => [...r, { id, x, y }]);
    setTimeout(() => setRipples((r) => r.filter((rip) => rip.id !== id)), 600);
    onClick(e);
  };

  const baseStyle = {
    position: "relative",
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    padding: s.padding,
    fontSize: s.fontSize,
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 500,
    letterSpacing: "0.01em",
    borderRadius: s.borderRadius,
    border: v.border,
    background: disabled ? "#e0e0e0" : v.background,
    color: disabled ? "#aaa" : v.color,
    boxShadow: disabled ? "none" : v.boxShadow,
    cursor: disabled || loading ? "not-allowed" : "pointer",
    transform: pressed && !disabled ? "scale(0.97)" : "scale(1)",
    transition: "background 0.15s ease, box-shadow 0.2s ease, transform 0.1s ease, color 0.15s ease",
    userSelect: "none",
    outline: "none",
    WebkitTapHighlightColor: "transparent",
  };

  const rippleStyle = (r) => ({
    position: "absolute",
    left: r.x - 60,
    top: r.y - 60,
    width: 120,
    height: 120,
    borderRadius: "50%",
    background: variant === "primary" || variant === "danger" ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.08)",
    animation: "ripple 0.6s ease-out forwards",
    pointerEvents: "none",
  });

  const spinnerStyle = {
    width: s.fontSize,
    height: s.fontSize,
    border: `2px solid ${variant === "primary" || variant === "danger" ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.15)"}`,
    borderTopColor: variant === "primary" || variant === "danger" ? "#fff" : "#1a1a1a",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
    flexShrink: 0,
  };

  return (
    <>
      <style>{`
        @keyframes ripple { to { transform: scale(3.5); opacity: 0; } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
      <button
        style={baseStyle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setPressed(false); }}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        onClick={handleClick}
        disabled={disabled}
        aria-disabled={disabled || loading}
      >
        {ripples.map((r) => (
          <span key={r.id} style={rippleStyle(r)} />
        ))}
        {loading ? <span style={spinnerStyle} /> : icon && <span style={{ display: "flex", alignItems: "center" }}>{icon}</span>}
        <span>{loading ? "Loading…" : label}</span>
      </button>
    </>
  );
};

export default function App() {
  const [loadingId, setLoadingId] = useState(null);

  const simulate = (id) => {
    setLoadingId(id);
    setTimeout(() => setLoadingId(null), 2000);
  };

  const StarIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );

  const row = { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f3", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, padding: 48 }}>
      <div style={row}>
        <Button label="Primary" variant="primary" onClick={() => simulate("a")} loading={loadingId === "a"} />
        <Button label="Secondary" variant="secondary" onClick={() => simulate("b")} loading={loadingId === "b"} />
        <Button label="Danger" variant="danger" onClick={() => simulate("c")} loading={loadingId === "c"} />
        <Button label="Ghost" variant="ghost" onClick={() => simulate("d")} loading={loadingId === "d"} />
      </div>
      <div style={row}>
        <Button label="Small" size="sm" variant="primary" />
        <Button label="Medium" size="md" variant="primary" />
        <Button label="Large" size="lg" variant="primary" />
      </div>
      <div style={row}>
        <Button label="With Icon" variant="secondary" icon={<StarIcon />} />
        <Button label="Disabled" variant="primary" disabled />
      </div>
    </div>
  );
}
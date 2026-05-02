import { STATUS_COLORS, PRIORITY_COLORS } from "../data/seed.js";

// Avatar with colour
export const AV_COLORS = ["#3b82f6","#7c3aed","#f59e0b","#22c55e","#ef4444","#ec4899"];
export const avColor = (id) => AV_COLORS[(id - 1) % AV_COLORS.length];

export function Avatar({ user, size = 30 }) {
  return (
    <div className="av" style={{ width: size, height: size, background: avColor(user.id), fontSize: size * 0.33 }}>
      {user.avatar}
    </div>
  );
}

export function StatusBadge({ status, onClick }) {
  const color = STATUS_COLORS[status] || "#94a3b8";
  return (
    <span className="badge" style={{ background: color + "18", color, cursor: onClick ? "pointer" : "default" }} onClick={onClick} title={onClick ? "Click to change" : ""}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: color, display: "inline-block" }} />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const color = PRIORITY_COLORS[priority] || "#94a3b8";
  return <span style={{ fontSize: 11, fontWeight: 700, color }}>{priority}</span>;
}

export function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">{title}</div>
        {children}
      </div>
    </div>
  );
}

export function EmptyRow({ cols, msg = "Nothing here yet." }) {
  return (
    <tr><td colSpan={cols} style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontSize: 12 }}>{msg}</td></tr>
  );
}

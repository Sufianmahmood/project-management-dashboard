import { Avatar } from "./UI.jsx";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "tasks",     label: "Tasks",     icon: "☰" },
  { id: "projects",  label: "Projects",  icon: "▦" },
  { id: "members",   label: "Members",   icon: "◉" },
];

export default function Sidebar({ user, page, onNav, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="logo">📋 TaskFlow</div>

      {NAV.map(n => (
        <button key={n.id} className={`nav-link ${page === n.id ? "active" : ""}`} onClick={() => onNav(n.id)}>
          <span>{n.icon}</span> {n.label}
        </button>
      ))}

      <div className="sidebar-spacer" />

      <div className="user-tile">
        <Avatar user={user} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</div>
          <div style={{ fontSize: 10, color: "#94a3b8" }}>{user.role}</div>
        </div>
        <button className="btn btn-outline btn-sm" onClick={onLogout} title="Log out">⏻</button>
      </div>
    </aside>
  );
}

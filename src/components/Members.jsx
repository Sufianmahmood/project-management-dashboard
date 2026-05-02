import { USERS } from "../data/seed.js";
import { Avatar } from "./UI.jsx";

export default function Members({ tasks }) {
  return (
    <div>
      {USERS.map(u => {
        const myTasks = tasks.filter(t => t.assignee === u.id);
        const done    = myTasks.filter(t => t.status === "Done").length;
        return (
          <div key={u.id} className="mem-row">
            <Avatar user={u} size={36} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{u.name}</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>{u.email}</div>
            </div>
            <span style={{
              padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
              background: u.role === "Admin" ? "#eff6ff" : "#f8fafc",
              color: u.role === "Admin" ? "#3b82f6" : "#64748b",
            }}>{u.role}</span>
            <div style={{ fontSize: 11, color: "#94a3b8", textAlign: "right", minWidth: 70 }}>
              {done}/{myTasks.length} tasks
            </div>
          </div>
        );
      })}
    </div>
  );
}

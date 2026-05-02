import { StatusBadge, PriorityBadge, Avatar, EmptyRow, avColor } from "./UI.jsx";
import { USERS, PROJECTS } from "../data/seed.js";

const getUser    = id => USERS.find(u => u.id === id);
const getProject = (projects, id) => projects.find(p => p.id === id);
const isOverdue  = (due, status) => status !== "Done" && new Date(due) < new Date();

export default function Dashboard({ user, tasks, projects }) {
  const mine = tasks.filter(t => t.assignee === user.id);
  const all  = tasks;

  const stats = [
    { label: "Total Tasks",  value: all.length,                                     color: "#3b82f6" },
    { label: "In Progress",  value: all.filter(t => t.status === "In Progress").length, color: "#f59e0b" },
    { label: "Completed",    value: all.filter(t => t.status === "Done").length,        color: "#22c55e" },
    { label: "Overdue",      value: all.filter(t => isOverdue(t.due, t.status)).length, color: "#ef4444" },
  ];

  return (
    <>
      {/* Stats */}
      <div className="stat-grid">
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{ "--c": s.color }}>
            <div className="stat-num">{s.value}</div>
            <div className="stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* My tasks mini-table */}
      <div className="card">
        <div style={{ fontWeight: 700, marginBottom: 12 }}>My Tasks ({mine.length})</div>
        <table className="tbl">
          <thead>
            <tr><th>Task</th><th>Project</th><th>Status</th><th>Priority</th><th>Due</th></tr>
          </thead>
          <tbody>
            {mine.length === 0 ? <EmptyRow cols={5} msg="No tasks assigned to you." /> :
              mine.map(t => {
                const proj = getProject(projects, t.projectId);
                const overdue = isOverdue(t.due, t.status);
                return (
                  <tr key={t.id}>
                    <td>{t.title}{overdue && <span style={{ marginLeft: 6, fontSize: 10, color: "#ef4444" }}>⚠ Overdue</span>}</td>
                    <td>{proj && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: proj.color, display: "inline-block" }} />{proj.name}</span>}</td>
                    <td><StatusBadge status={t.status} /></td>
                    <td><PriorityBadge priority={t.priority} /></td>
                    <td style={{ fontSize: 11, color: overdue ? "#ef4444" : "#94a3b8" }}>{t.due}</td>
                  </tr>
                );
              })
            }
          </tbody>
        </table>
      </div>
    </>
  );
}

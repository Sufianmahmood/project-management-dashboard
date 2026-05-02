import { useState } from "react";
import { USERS } from "../data/seed.js";
import { StatusBadge, PriorityBadge, Avatar, Modal, EmptyRow } from "./UI.jsx";

const isOverdue = (due, status) => status !== "Done" && new Date(due) < new Date();
const today = () => new Date().toISOString().split("T")[0];
const STATUS_ORDER = ["Todo", "In Progress", "Done"];

function TaskForm({ initial, projects, users, onSave, onClose }) {
  const [f, setF] = useState(initial || {
    title: "", projectId: projects[0]?.id || 1,
    assignee: users[0]?.id || 1, status: "Todo", priority: "Medium", due: today()
  });
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));

  return (
    <Modal title={initial ? "Edit Task" : "New Task"} onClose={onClose}>
      <div className="form-group">
        <label className="form-lbl">Title</label>
        <input className="form-ctrl" value={f.title} onChange={e => set("title", e.target.value)} placeholder="Task title..." />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-lbl">Project</label>
          <select className="form-ctrl" value={f.projectId} onChange={e => set("projectId", +e.target.value)}>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-lbl">Assignee</label>
          <select className="form-ctrl" value={f.assignee} onChange={e => set("assignee", +e.target.value)}>
            {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-lbl">Status</label>
          <select className="form-ctrl" value={f.status} onChange={e => set("status", e.target.value)}>
            {STATUS_ORDER.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-lbl">Priority</label>
          <select className="form-ctrl" value={f.priority} onChange={e => set("priority", e.target.value)}>
            {["High","Medium","Low"].map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-lbl">Due Date</label>
        <input className="form-ctrl" type="date" value={f.due} onChange={e => set("due", e.target.value)} />
      </div>
      <div className="modal-actions">
        <button className="btn btn-outline" onClick={onClose}>Cancel</button>
        <button className="btn btn-blue" onClick={() => f.title.trim() && onSave(f)}>{initial ? "Save" : "Create"}</button>
      </div>
    </Modal>
  );
}

export default function Tasks({ user, tasks, projects, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [filterStatus, setFS]   = useState("All");
  const [filterProject, setFP]  = useState("All");

  const visible = tasks.filter(t => {
    if (filterStatus  !== "All" && t.status     !== filterStatus)         return false;
    if (filterProject !== "All" && t.projectId  !== +filterProject)       return false;
    return true;
  });

  const cycle = t => onUpdate(t.id, { status: STATUS_ORDER[(STATUS_ORDER.indexOf(t.status) + 1) % 3] });
  const getUser = id => USERS.find(u => u.id === id);
  const getProj = id => projects.find(p => p.id === id);

  return (
    <>
      {/* Filter bar */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <select className="form-ctrl" style={{ width: "auto" }} value={filterStatus} onChange={e => setFS(e.target.value)}>
          {["All","Todo","In Progress","Done"].map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="form-ctrl" style={{ width: "auto" }} value={filterProject} onChange={e => setFP(e.target.value)}>
          <option value="All">All Projects</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <span style={{ fontSize: 11, color: "#94a3b8", alignSelf: "center" }}>{visible.length} tasks</span>
        {user.role === "Admin" && (
          <button className="btn btn-blue btn-sm" style={{ marginLeft: "auto" }} onClick={() => setShowForm(true)}>+ Add Task</button>
        )}
      </div>

      <div className="card">
        <table className="tbl">
          <thead>
            <tr><th>Task</th><th>Project</th><th>Assignee</th><th>Status</th><th>Priority</th><th>Due</th>
              {user.role === "Admin" && <th></th>}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? <EmptyRow cols={7} /> :
              visible.map(t => {
                const u = getUser(t.assignee);
                const p = getProj(t.projectId);
                const od = isOverdue(t.due, t.status);
                return (
                  <tr key={t.id}>
                    <td>
                      {t.title}
                      {od && <span style={{ marginLeft: 6, fontSize: 10, color: "#ef4444" }}>⚠</span>}
                    </td>
                    <td>{p && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: p.color, display: "inline-block" }} />{p.name}</span>}</td>
                    <td>{u && <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Avatar user={u} size={22} /><span>{u.name}</span></div>}</td>
                    <td><StatusBadge status={t.status} onClick={() => cycle(t)} /></td>
                    <td><PriorityBadge priority={t.priority} /></td>
                    <td style={{ fontSize: 11, color: od ? "#ef4444" : "#94a3b8" }}>{t.due}</td>
                    {user.role === "Admin" && (
                      <td>
                        <div style={{ display: "flex", gap: 4 }}>
                          <button className="btn btn-outline btn-sm" onClick={() => setEditing(t)}>Edit</button>
                          <button className="btn btn-red btn-sm" onClick={() => onDelete(t.id)}>Del</button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            }
          </tbody>
        </table>
      </div>

      {showForm && <TaskForm projects={projects} users={USERS} onSave={d => { onAdd(d); setShowForm(false); }} onClose={() => setShowForm(false)} />}
      {editing   && <TaskForm initial={editing} projects={projects} users={USERS} onSave={d => { onUpdate(editing.id, d); setEditing(null); }} onClose={() => setEditing(null)} />}
    </>
  );
}

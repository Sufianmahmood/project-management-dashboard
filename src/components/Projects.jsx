import { useState } from "react";
import { USERS } from "../data/seed.js";
import { Modal } from "./UI.jsx";

const progress = (tasks, projectId) => {
  const t = tasks.filter(t => t.projectId === projectId);
  return t.length ? Math.round(t.filter(t => t.status === "Done").length / t.length * 100) : 0;
};

const COLORS = ["#3b82f6","#7c3aed","#f59e0b","#22c55e","#ef4444","#ec4899"];

function ProjectForm({ onSave, onClose }) {
  const [name, setName]       = useState("");
  const [color, setColor]     = useState(COLORS[0]);
  const [members, setMembers] = useState([1]);

  const toggle = id => setMembers(m => m.includes(id) ? m.filter(x => x !== id) : [...m, id]);

  return (
    <Modal title="New Project" onClose={onClose}>
      <div className="form-group">
        <label className="form-lbl">Name</label>
        <input className="form-ctrl" value={name} onChange={e => setName(e.target.value)} placeholder="Project name..." />
      </div>
      <div className="form-group">
        <label className="form-lbl">Color</label>
        <div style={{ display: "flex", gap: 8 }}>
          {COLORS.map(c => (
            <div key={c} onClick={() => setColor(c)} style={{
              width: 24, height: 24, borderRadius: "50%", background: c, cursor: "pointer",
              outline: color === c ? "2px solid #1e293b" : "none", outlineOffset: 2
            }} />
          ))}
        </div>
      </div>
      <div className="form-group">
        <label className="form-lbl">Members</label>
        {USERS.map(u => (
          <label key={u.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", cursor: "pointer", fontSize: 12 }}>
            <input type="checkbox" checked={members.includes(u.id)} onChange={() => toggle(u.id)} style={{ accentColor: "#3b82f6" }} />
            {u.name} <span style={{ fontSize: 10, color: "#94a3b8" }}>({u.role})</span>
          </label>
        ))}
      </div>
      <div className="modal-actions">
        <button className="btn btn-outline" onClick={onClose}>Cancel</button>
        <button className="btn btn-blue" onClick={() => name.trim() && onSave({ name, color, members })}>Create</button>
      </div>
    </Modal>
  );
}

export default function Projects({ user, projects, tasks, onAdd }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      {user.role === "Admin" && (
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
          <button className="btn btn-blue" onClick={() => setShowForm(true)}>+ New Project</button>
        </div>
      )}

      <div className="proj-grid">
        {projects.map(p => {
          const pt  = tasks.filter(t => t.projectId === p.id);
          const pct = progress(tasks, p.id);
          const members = USERS.filter(u => p.members.includes(u.id));
          return (
            <div key={p.id} className="proj-card" style={{ "--c": p.color }}>
              <div className="proj-name">{p.name}</div>
              <div style={{ display: "flex", gap: 16, fontSize: 11, color: "#94a3b8" }}>
                <span><strong style={{ color: "#1e293b" }}>{pt.length}</strong> tasks</span>
                <span><strong style={{ color: "#1e293b" }}>{pt.filter(t => t.status === "Done").length}</strong> done</span>
                <span><strong style={{ color: p.color }}>{pct}%</strong></span>
              </div>
              <div className="prog-bar">
                <div className="prog-fill" style={{ width: `${pct}%`, background: p.color }} />
              </div>
              <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
                {members.map(u => (
                  <div key={u.id} title={u.name} style={{
                    width: 26, height: 26, borderRadius: 6, fontSize: 9, fontWeight: 700,
                    background: p.color + "22", color: p.color,
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>{u.avatar}</div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {showForm && <ProjectForm onSave={d => { onAdd(d); setShowForm(false); }} onClose={() => setShowForm(false)} />}
    </>
  );
}

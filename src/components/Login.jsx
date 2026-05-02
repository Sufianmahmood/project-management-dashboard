import { useState } from "react";
import { USERS } from "../data/seed.js";

export default function Login({ onLogin }) {
  const [email, setEmail]   = useState("alex@demo.com");
  const [pass, setPass]     = useState("demo123");
  const [err, setErr]       = useState("");

  const submit = () => {
    const u = USERS.find(u => u.email === email && u.password === pass);
    u ? onLogin(u) : setErr("Wrong email or password.");
  };

  return (
    <div className="login-wrap">
      <div className="login-box">
        <div className="login-title">📋 TaskFlow</div>
        <div className="login-sub">Team Task Manager</div>

        <div className="form-group">
          <label className="form-lbl">Email</label>
          <input className="form-ctrl" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-lbl">Password</label>
          <input className="form-ctrl" type="password" value={pass}
            onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === "Enter" && submit()} />
        </div>
        {err && <div className="err">{err}</div>}

        <button className="btn btn-blue" style={{ width: "100%", justifyContent: "center", marginTop: 8 }} onClick={submit}>
          Sign In →
        </button>

        <div className="hint">
          <strong>Demo logins:</strong><br />
          alex@demo.com / demo123 — Admin<br />
          jamie@demo.com / demo123 — Member
        </div>
      </div>
    </div>
  );
}

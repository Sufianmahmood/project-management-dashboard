export const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #f0f4ff;
    --card: #ffffff;
    --border: #e2e8f0;
    --text: #1e293b;
    --muted: #94a3b8;
    --accent: #3b82f6;
    --font: 'Outfit', sans-serif;
  }
  body { background: var(--bg); color: var(--text); font-family: var(--font); }

  .app { display: flex; height: 100vh; overflow: hidden; }

  /* Sidebar */
  .sidebar {
    width: 200px; flex-shrink: 0;
    background: var(--card); border-right: 1px solid var(--border);
    display: flex; flex-direction: column; padding: 20px 12px;
  }
  .logo { font-size: 18px; font-weight: 700; padding: 4px 8px 20px; border-bottom: 1px solid var(--border); margin-bottom: 12px; }
  .nav-link {
    display: flex; align-items: center; gap: 8px;
    padding: 9px 10px; border-radius: 8px; font-size: 13px;
    color: var(--muted); cursor: pointer; transition: all 0.15s;
    border: none; background: none; width: 100%; text-align: left;
  }
  .nav-link:hover { background: var(--bg); color: var(--text); }
  .nav-link.active { background: #eff6ff; color: var(--accent); font-weight: 600; }
  .sidebar-spacer { flex: 1; }
  .user-tile {
    display: flex; align-items: center; gap: 8px;
    padding: 10px; background: var(--bg); border-radius: 10px; font-size: 12px;
  }

  /* Avatar */
  .av {
    width: 30px; height: 30px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 700; color: #fff; flex-shrink: 0;
  }

  /* Main */
  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .topbar {
    height: 54px; background: var(--card); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between; padding: 0 20px;
  }
  .topbar-title { font-size: 16px; font-weight: 700; }
  .content { flex: 1; overflow-y: auto; padding: 20px; }

  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 7px 14px; border-radius: 8px; font-size: 12px; font-weight: 600;
    cursor: pointer; border: 1px solid transparent; font-family: var(--font); transition: all 0.15s;
  }
  .btn-blue   { background: var(--accent); color: #fff; }
  .btn-blue:hover { background: #2563eb; }
  .btn-outline { background: transparent; color: var(--muted); border-color: var(--border); }
  .btn-outline:hover { color: var(--text); background: var(--bg); }
  .btn-red    { background: transparent; color: #ef4444; border-color: #fecaca; }
  .btn-red:hover { background: #fef2f2; }
  .btn-sm { padding: 4px 10px; font-size: 11px; }

  /* Cards */
  .card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
  .stat-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-bottom: 20px; }
  .stat-card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; border-top: 3px solid var(--c, var(--accent)); }
  .stat-num  { font-size: 26px; font-weight: 700; color: var(--c, var(--accent)); }
  .stat-lbl  { font-size: 11px; color: var(--muted); margin-top: 2px; }

  /* Table */
  .tbl { width: 100%; border-collapse: collapse; }
  .tbl th { text-align:left; padding: 8px 12px; font-size: 11px; font-weight: 600; color: var(--muted); border-bottom: 1px solid var(--border); }
  .tbl td { padding: 10px 12px; font-size: 12px; border-bottom: 1px solid var(--border); vertical-align: middle; }
  .tbl tr:last-child td { border-bottom: none; }
  .tbl tr:hover td { background: var(--bg); }

  /* Badges */
  .badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 20px; font-size: 11px; font-weight: 500; }

  /* Project cards */
  .proj-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .proj-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 18px;
    cursor: pointer; transition: all 0.15s; border-top: 3px solid var(--c);
  }
  .proj-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); transform: translateY(-1px); }
  .proj-name { font-size: 14px; font-weight: 700; margin-bottom: 10px; }
  .prog-bar { height: 4px; background: #e2e8f0; border-radius: 4px; overflow: hidden; margin-top: 10px; }
  .prog-fill { height: 100%; border-radius: 4px; }

  /* Modal */
  .overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.35);
    display: flex; align-items: center; justify-content: center; z-index: 50;
  }
  .modal { background: var(--card); border-radius: 14px; padding: 24px; width: 420px; max-width: 95vw; }
  .modal-title { font-size: 16px; font-weight: 700; margin-bottom: 18px; }
  .form-lbl { font-size: 11px; font-weight: 600; color: var(--muted); margin-bottom: 5px; display: block; text-transform: uppercase; letter-spacing: 0.5px; }
  .form-ctrl {
    width: 100%; padding: 8px 11px; border: 1px solid var(--border);
    border-radius: 8px; font-size: 12px; font-family: var(--font);
    outline: none; transition: border 0.15s; background: var(--bg); color: var(--text);
  }
  .form-ctrl:focus { border-color: var(--accent); background: #fff; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .form-group { margin-bottom: 12px; }
  .modal-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 18px; }

  /* Login */
  .login-wrap { min-height:100vh; display:flex; align-items:center; justify-content:center; background: var(--bg); }
  .login-box { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 32px; width: 360px; }
  .login-title { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
  .login-sub { font-size: 12px; color: var(--muted); margin-bottom: 22px; }
  .hint { background: #f8fafc; border-radius: 8px; padding: 10px 12px; font-size: 11px; color: var(--muted); margin-top: 14px; line-height: 1.7; }
  .err { color: #ef4444; font-size: 11px; margin-top: 4px; }

  /* Members */
  .mem-row { display:flex; align-items:center; gap:12px; padding:12px 14px; background: var(--card); border:1px solid var(--border); border-radius:10px; margin-bottom:8px; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius:4px; }
`;

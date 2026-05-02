import { useState } from "react";
import "./styles/global.css";
import { PROJECTS, TASKS } from "./data/seed.js";
import Login     from "./components/Login.jsx";
import Sidebar   from "./components/Sidebar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Tasks     from "./components/Tasks.jsx";
import Projects  from "./components/Projects.jsx";
import Members   from "./components/Members.jsx";

const PAGE_TITLE = { dashboard: "Dashboard", tasks: "Tasks", projects: "Projects", members: "Members" };
let nextId = 200;

export default function App() {
  const [user, setUser]         = useState(null);
  const [page, setPage]         = useState("dashboard");
  const [projects, setProjects] = useState(PROJECTS);
  const [tasks, setTasks]       = useState(TASKS);

  const addTask    = data    => setTasks(p => [...p, { ...data, id: nextId++ }]);
  const updateTask = (id, d) => setTasks(p => p.map(t => t.id === id ? { ...t, ...d } : t));
  const deleteTask = id      => setTasks(p => p.filter(t => t.id !== id));
  const addProject = data    => setProjects(p => [...p, { ...data, id: nextId++ }]);

  if (!user) return <Login onLogin={setUser} />;

  const visibleProjects = user.role === "Admin" ? projects : projects.filter(p => p.members.includes(user.id));
  const visibleTasks    = user.role === "Admin" ? tasks    : tasks.filter(t => visibleProjects.find(p => p.id === t.projectId));

  return (
    <div className="app">
      <Sidebar user={user} page={page} onNav={setPage} onLogout={() => setUser(null)} />
      <main className="main">
        <div className="topbar">
          <div className="topbar-title">{PAGE_TITLE[page]}</div>
        </div>
        <div className="content">
          {page === "dashboard" && <Dashboard user={user} tasks={visibleTasks} projects={visibleProjects} />}
          {page === "tasks"     && <Tasks     user={user} tasks={visibleTasks} projects={visibleProjects} onAdd={addTask} onUpdate={updateTask} onDelete={deleteTask} />}
          {page === "projects"  && <Projects  user={user} projects={visibleProjects} tasks={visibleTasks} onAdd={addProject} />}
          {page === "members"   && <Members   tasks={tasks} />}
        </div>
      </main>
    </div>
  );
}

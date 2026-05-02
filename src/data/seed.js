export const USERS = [
  { id: 1, name: "Alex Rivera", email: "alex@demo.com", password: "demo123", role: "Admin", avatar: "AR" },
  { id: 2, name: "Jamie Chen",  email: "jamie@demo.com", password: "demo123", role: "Member", avatar: "JC" },
  { id: 3, name: "Morgan Lee",  email: "morgan@demo.com", password: "demo123", role: "Member", avatar: "ML" },
];

export const PROJECTS = [
  { id: 1, name: "Brand Redesign", color: "#3b82f6", members: [1, 2] },
  { id: 2, name: "Mobile App v2",  color: "#f59e0b", members: [1, 3] },
];

export const TASKS = [
  { id: 1, projectId: 1, title: "Design new logo",     assignee: 2, status: "In Progress", priority: "High",   due: "2026-05-10" },
  { id: 2, projectId: 1, title: "Update color palette", assignee: 2, status: "Todo",        priority: "Medium", due: "2026-05-15" },
  { id: 3, projectId: 1, title: "Typography audit",     assignee: 1, status: "Done",         priority: "Low",    due: "2026-04-30" },
  { id: 4, projectId: 2, title: "Auth flow screens",    assignee: 3, status: "In Progress", priority: "High",   due: "2026-05-08" },
  { id: 5, projectId: 2, title: "API integration",      assignee: 1, status: "Todo",        priority: "High",   due: "2026-05-20" },
];

export const STATUS_COLORS = {
  "Todo":        "#64748b",
  "In Progress": "#f59e0b",
  "Done":        "#22c55e",
};

export const PRIORITY_COLORS = {
  "High":   "#ef4444",
  "Medium": "#f59e0b",
  "Low":    "#64748b",
};

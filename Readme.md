# Project Management Dashboard

A simple **Project Management Dashboard** built with **React.js** for managing tasks, projects, and team members with role-based access.

## Features

- User Login System
- Role-based access control
  - **Admin**
    - View all projects and tasks
    - Add new tasks
    - Update tasks
    - Delete tasks
    - Add projects
  - **Members**
    - View only assigned projects
    - View related tasks
- Dashboard overview
- Task management
- Project management
- Team members section
- Logout functionality

## Tech Stack

- React.js
- JavaScript (ES6+)
- CSS3
- Vite / React Environment

## Project Structure

```bash
src/
│
├── components/
│   ├── Login.jsx
│   ├── Sidebar.jsx
│   ├── Dashboard.jsx
│   ├── Tasks.jsx
│   ├── Projects.jsx
│   └── Members.jsx
│
├── data/
│   └── seed.js
│
├── styles/
│   └── global.css
│
├── App.jsx
└── main.jsx
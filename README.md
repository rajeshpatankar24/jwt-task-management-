# Task Management App

A simple full-stack task management application with JWT authentication.

## Features

- User registration and login with JWT authentication
- Create, edit, delete tasks with priorities and due dates
- Overdue task detection and highlighting
- Search tasks with regex support
- Filter tasks by status (Pending, In Progress, Completed, Overdue)
- Responsive design

## Tech Stack

**Frontend:** React, React Router, Axios, CSS3  
**Backend:** Express.js, JWT, bcryptjs

## Quick Start

### 1. Install Dependencies
```bash
# Frontend
npm install

# Backend
cd server && npm install
```

### 2. Run the Application
```bash
# Start backend (Terminal 1)
cd server && npm run dev

# Start frontend (Terminal 2)
npm run dev
```

### 3. Access the App
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Usage

1. Create an account or login
2. Add tasks with titles, descriptions, due dates, and priorities
3. Use search to find tasks (supports regex patterns)
4. Filter tasks by status or view overdue tasks
5. Edit or delete tasks as needed

## Project Structure

```
├── src/
│   ├── components/     # React components
│   ├── services/       # API calls
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── server/
│   ├── routes/         # API routes
│   ├── middleware/     # Auth middleware
│   └── server.js       # Express server
└── package.json
```

Simple, clean, and functional task management for personal use.
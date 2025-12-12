# Task Management App

A full-stack task management application with JWT authentication, built with React and Express.js.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected routes
- Automatic logout on token expiration

### Task Management
- Create, read, update, and delete tasks
- Task priorities (Low, Medium, High)
- Due dates with overdue detection
- Task status tracking (Pending, In Progress, Completed)
- Regex-based search functionality

### Advanced Features
- Overdue task detection and highlighting
- Filter tasks by status and priority
- Real-time task status updates
- Responsive design for mobile and desktop

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies for both frontend and backend:

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Running the Application

#### Option 1: Run both frontend and backend together
```bash
npm start
```

#### Option 2: Run separately
```bash
# Terminal 1 - Backend server (runs on port 5000)
npm run server

# Terminal 2 - Frontend development server (runs on port 5173)
npm run dev
```

### Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Create a new account using the signup form
3. Login with your credentials
4. Start creating and managing your tasks!

### API Endpoints

#### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

#### Tasks
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/tasks/search?q=query` - Search tasks with regex support
- `GET /api/tasks/overdue` - Get overdue tasks

### Search Functionality

The search feature supports regex patterns for advanced searching:
- Basic text: `meeting`
- Multiple terms: `urgent|important`
- Start of line: `^Task`
- Case-insensitive by default

### Technology Stack

#### Frontend
- React 19
- React Router DOM
- Date-fns for date formatting
- CSS3 with responsive design

#### Backend
- Express.js
- JSON Web Tokens (JWT)
- bcryptjs for password hashing
- Express Validator for input validation

### Project Structure

```
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskForm.jsx
│   │   ├── SearchBar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── App.jsx
│   └── main.jsx
├── server/
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── middleware/
│   │   └── auth.js
│   └── server.js
└── package.json
```

### Security Features

- Password hashing with bcryptjs
- JWT token validation
- Protected API routes
- Input validation and sanitization
- CORS configuration

### Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- Email notifications for overdue tasks
- Task categories and tags
- File attachments
- Team collaboration features
- Task comments and history
# 📝 TaskMaster – Full Stack Productivity Dashboard

A full-stack productivity and task management application built with **HTML, CSS, JavaScript, Node.js, Express.js and MongoDB**. TaskMaster provides secure user authentication, personalized task management, CRUD operations and an interactive analytics dashboard.

Built to demonstrate practical full-stack development, backend integration, containerization and DevOps fundamentals.

## 🌐 Live Demo

- **Frontend:** https://taskmaster-fullstack-app.vercel.app
- **Backend API:** https://taskmaster-backend-9ggm.onrender.com
- **GitHub Repository:** https://github.com/Chahat201/taskmaster-fullstack-app

## ✨ Features

### 🔐 User Authentication
- User registration and login.
- Backend-connected authentication.
- User ID-based session handling using Local Storage.
- Personalized task data for individual users.

### 📋 Task Management
- Create, edit and delete tasks.
- Mark tasks as completed.
- Filter tasks by All, Pending and Completed.
- Clear completed tasks.
- Delete all tasks.

### 📊 Productivity Dashboard
- Real-time task statistics.
- Total, Completed and Pending task counters.
- Doughnut chart for task distribution.
- Weekly productivity line chart.
- Responsive dashboard interface.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Data Visualization | Chart.js |
| API Integration | REST APIs, Fetch API |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Container Orchestration / Testing | Kubernetes, Kind |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

**Data Flow:**

User → Frontend → Express.js REST API → MongoDB → API Response → Dashboard UI

The frontend communicates with the backend through REST API requests. The backend processes authentication and task operations, interacts with MongoDB and returns user-specific data to the frontend.

## 🔑 Authentication Flow

1. New users register through the signup page.
2. Existing users log in using their credentials.
3. The backend validates the login request.
4. The returned user ID is stored in Local Storage.
5. Users are redirected to the productivity dashboard.
6. Task operations use the associated user ID to retrieve personalized data.

## 📂 Project Structure

```text
taskmaster-fullstack-app/
│
├── backend/
│   ├── models/
│   │   ├── Todo.js
│   │   └── User.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── front-end/
│   ├── index.html
│   ├── signup.html
│   ├── dashboard.html
│   ├── auth.js
│   ├── script.js
│   └── style.css
│
├── .github/
│   └── workflows/
│
└── README.md
```

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Chahat201/taskmaster-fullstack-app.git
cd taskmaster-fullstack-app
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Use your own MongoDB connection string. Never commit credentials or environment secrets to GitHub.

### 4. Start the backend

```bash
node server.js
```

### 5. Run the frontend

Open the `front-end` folder in VS Code and launch `index.html` using Live Server.

The login page will open first. After successful authentication, users can access the dashboard.

## 🐳 DevOps & Deployment

TaskMaster also explores containerization and DevOps practices.

- **Docker:** Containerization of the application.
- **GitHub Actions:** Automated workflow integration.
- **Kubernetes:** Container orchestration concepts and local testing using Kind.
- **Vercel:** Frontend deployment.
- **Render:** Backend deployment.
- **Git & GitHub:** Source code management and version control.

### Deployment Architecture

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Control | GitHub |

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/signup` | Register a new user |
| POST | `/login` | Authenticate a user |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos/:userId` | Fetch user-specific tasks |
| POST | `/todos` | Create a task |
| PUT | `/todos/:id` | Update a task |
| DELETE | `/todos/:id` | Delete a task |
| DELETE | `/todos/completed` | Delete completed tasks |

## 🧠 Challenges & Learnings

- Integrating frontend authentication with backend APIs.
- Managing user-specific task data.
- Implementing complete CRUD functionality.
- Connecting MongoDB with Express.js.
- Building dynamic charts using Chart.js.
- Containerizing applications with Docker.
- Exploring CI/CD workflows and Kubernetes fundamentals.
- Deploying and connecting frontend and backend services in production.

## 🚀 Future Improvements

- JWT-based authentication.
- Password hashing and enhanced security.
- Dark mode.
- Task priority and deadline reminders.
- Drag-and-drop task management.
- Further mobile UI optimization.

## 👩‍💻 Author

**Chahat**

Computer Science Engineering Student | Full Stack Developer | Exploring DevOps & AI/ML

## 🔗 Connect & Explore
- 🌐 Live Demo : https://taskmaster-fullstack-app.vercel.app
- GitHub: https://github.com/Chahat201/
- LinkedIn: https://www.linkedin.com/in/chahat1/
- 🌐Portfolio: https://chahat-portfolio-three.vercel.app/
---

⭐ If you find this project useful, consider giving it a star!

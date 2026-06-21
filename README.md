# 📝 TaskMaster – Full Stack Productivity Dashboard

🚀 A modern full-stack To-Do application built using MERN-style architecture with authentication, CRUD operations, filtering system, and analytics dashboard.

This project is designed as a **real-world productivity system**, not just a basic to-do list.

---

## 🌐 Live Demo
Frontend: https://your-frontend-link.vercel.app  
Backend API: https://your-backend-link.onrender.com  

---

## 🌟 Overview
TaskMaster helps users manage daily tasks with a clean dashboard UI and real-time productivity insights using charts.

---

## ⚡ Features
- User Signup & Login system  
- User-specific task management  
- Create, edit, delete tasks  
- Mark tasks as completed  
- Filter tasks (All / Pending / Completed)  
- Clear completed tasks  
- Dashboard analytics (Total / Completed / Pending)  
- Doughnut chart for task distribution  
- Weekly productivity line chart  
- Fully responsive UI  

---

## 🛠️ Tech Stack
Frontend: HTML, CSS, JavaScript, Chart.js  
Backend: Node.js, Express.js  
Database: MongoDB, Mongoose  

---

## 🔐 Authentication Flow
User signs up or logs in → userId stored in localStorage → all API requests use userId → backend returns user-specific tasks → UI updates dynamically.

---

## 🔄 Data Flow
User → Frontend → Express API → MongoDB → Response → UI Update

---

## 📂 Project Structure
backend/  
├── models/ (Todo.js, User.js)  
├── server.js  
├── .env  
└── package.json  

frontend/  
├── index.html  
├── login.html  
├── signup.html  
├── script.js  
└── style.css  

---

## 🚀 How to Run Locally
1. Clone repo: git clone https://github.com/Chahat201/taskmaster  
2. Install backend dependencies: npm install  
3. Add .env file with MONGO_URI  
4. Run backend: node server.js  
5. Open frontend: open index.html in browser  

---

## 🌍 Deployment
Frontend: Vercel / Netlify → https://your-frontend-link.vercel.app  
Backend: Render / Railway → https://your-backend-link.onrender.com  

---

## 🧠 Challenges Faced
Handling user-specific authentication using userId  
Managing frontend-backend integration  
Designing responsive dashboard UI  
Implementing charts with dynamic data  
Structuring full-stack architecture  

---

## 📡 API Endpoints
Auth: POST /signup, POST /login  
Tasks: GET /todos/:userId, POST /todos, PUT /todos/:id, DELETE /todos/:id, DELETE /todos/completed  

---

## 📈 Highlights
- Dashboard-style UI with charts  
- Full CRUD functionality  
- User-based data handling  
- Real-world full-stack architecture  
- Interactive and responsive design  

---

## 🚀 Future Improvements
JWT Authentication ,bcrypt password hashing, 
dark mode
task priority system
drag & drop tasks
mobile optimization

---

## 👩‍💻 Author
Chahat– Full Stack Developer (Learning Phase)

⭐ If you like this project, give it a star!

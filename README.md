# 🚀 TaskForge - Project Management Tool

A modern full-stack **Project Management Tool** built with **Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript**. TaskForge helps teams organize projects, manage tasks, assign work, track progress, and collaborate efficiently through comments.

> Developed as **Task 3** for the **CodeAlpha Full Stack Development Internship**.

---


# ✨ Features

## 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Logout

---

## 📁 Project Management

- Create Project
- Edit Project
- Delete Project
- Project Description
- Project Statistics

---

## ✅ Task Management

- Create Task
- Edit Task
- Delete Task
- Assign Tasks to Users
- Task Priority (Low / Medium / High)
- Due Dates
- Task Status
  - To Do
  - In Progress
  - Completed

---

## 💬 Collaboration

- Add Comments
- View Comments
- Scrollable Comments Section

---

## 📊 Dashboard

- Welcome Dashboard
- Dashboard Statistics
- Project Overview
- Responsive Layout
- Modern Project Modal
- Custom Delete Confirmation

---

# 🛠 Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication

- JWT (JSON Web Token)
- bcrypt.js

---

# 📂 Project Structure

```
TaskForge/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   └── index.html
│
├── package.json
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/muzammilsarfraz/CodeAlpha_TaskForge_ProjectManagementTool.git
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create a **.env** file inside the backend folder.

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## Start Server

```bash
npm start
```

or

```bash
npm run dev
```

---

Open:

```
http://localhost:3000
```

---

# 📚 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/users/register | Register User |
| POST | /api/users/login | Login User |

---

## Projects

| Method | Endpoint |
|---------|----------|
| GET | /api/projects |
| POST | /api/projects |
| PUT | /api/projects/:id |
| DELETE | /api/projects/:id |

---

## Tasks

| Method | Endpoint |
|---------|----------|
| GET | /api/tasks |
| GET | /api/tasks/project/:projectId |
| POST | /api/tasks |
| PUT | /api/tasks/:id |
| DELETE | /api/tasks/:id |

---

## Comments

| Method | Endpoint |
|---------|----------|
| GET | /api/comments/:taskId |
| POST | /api/comments |

---

# 🎯 Highlights

✔ Secure Authentication

✔ Project Management

✔ Task Assignment

✔ Task Priorities

✔ Due Dates

✔ Comments

✔ Dashboard Statistics

✔ Responsive UI

✔ Modern User Interface

✔ Custom Delete Confirmation Modal

---

# 🚀 Future Improvements

- Drag & Drop Tasks
- Email Notifications
- File Attachments
- Project Search
- Dark Mode
- Activity Timeline
- User Avatars
- Team Invitations

---



# 👨‍💻 Author

**Muhammad Muzammil Sarfraz**

BS Information Technology Student

University of Education, Lahore (Faisalabad Campus)

GitHub: https://github.com/muzammilsarfraz

LinkedIn: https://linkedin.com/in/muzammil-sarfraz-55800o0

---

# 🙏 Acknowledgements

This project was developed as part of the **CodeAlpha Full Stack Development Internship** to demonstrate practical skills in building a modern full-stack web application using the MERN ecosystem.

---

⭐ If you found this project useful, don't forget to star the repository.
# 📚 BroskiesHub Java Internship - Task 8

A full-stack **Task Management App** built using **Spring Boot (backend)** and **HTML/JavaScript (frontend)**. This project allows users to create, read, update, and delete tasks with real-time updates and REST API integration.

---

## 📝 Task Description

Build a **Task Management Application** with:
- A Spring Boot backend exposing RESTful APIs.
- A basic web-based frontend using HTML, Bootstrap, and JavaScript.
- Full CRUD functionality: Create, Read, Update, Delete tasks.

---

## 🎯 Objective

Understand and implement:
- 🧠 Spring Boot for REST APIs
- 🗃️ Spring Data JPA for data access
- 🔗 Frontend-to-backend interaction via `fetch` API
- ⚙️ CRUD operations from both backend & frontend
- 🌐 Cross-Origin Resource Sharing (CORS) configuration

---

## 🌐 Live Features

- ✅ Create Task
- 📋 View all Tasks
- 🔍 View Task by ID
- 🖊️ Edit Task
- ❌ Delete Task
- 💡 Dynamic UI updates using Bootstrap modals

---

## 🔧 Backend CRUD API Endpoints

| Method | Endpoint                | Description       |
| ------ | ----------------------- | ----------------- |
| POST   | `/api/task/create`      | Create a new task |
| GET    | `/api/task/get-all`     | Get all tasks     |
| GET    | `/api/task/get/{id}`    | Get task by ID    |
| PUT    | `/api/task/update/{id}` | Update task       |
| DELETE | `/api/task/delete/{id}` | Delete task       |

---

## ⚙️ Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL (or H2)
- Jackson (for JSON)
- Postman (for testing)

### Frontend
- HTML5
- CSS3 (Bootstrap 5)
- JavaScript (Vanilla)
- Bootstrap Modal for Task creation/editing

---

## 📦 Project Structure

```plaintext
Task-8/
│
├── backend/
│   └── src/main/java/com/rabi/Task/
│       ├── controller/TaskController.java
│       ├── entity/Task.java
│       ├── repo/TaskRepo.java
│       ├── service/TaskService.java
│       ├── config/WebConfig.java
│       └── TaskApplication.java
│
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

---

## 🛠️ Backend Setup

 1- Clone the Repository
  ```bash
  git clone https://github.com/rabi-09/BroskiesHub-Task-8.git
  cd BroskiesHub-Task-8/backend
  ```
2- Configure Database
  Update application.properties:

3- Build & Run
  ```bash
  mvn clean install
  mvn spring-boot:run
  ```

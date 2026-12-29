# Experiment 10: GitHub-Ready MongoDB + Express Project

A clean, production-structured REST API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** demonstrating GitHub best practices: modular MVC layout, `.gitignore`, `.env.example`, centralized error handling, graceful shutdown, and full documentation.

## Folder Structure
```text
Experiment-10-GitHub-Ready-Project/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup & Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `MONGO_URI` with your local MongoDB or MongoDB Atlas connection string.
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints
Base URL: `http://localhost:3000` (also mounted at `/api/students` and `/students`)

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Service & DB health check | `200` |
| `POST` | `/api/students` | Create a new student | `201`, `400` |
| `GET` | `/api/students` | List students (`?minAge=20&course=CSE`) | `200`, `400` |
| `GET` | `/api/students/:id` | Get a student by ObjectId | `200`, `400`, `404` |
| `PUT` | `/api/students/:id` | Update student details using `$set` | `200`, `400`, `404` |
| `DELETE` | `/api/students/:id` | Delete a student by ID | `200`, `400`, `404` |

## Sample cURL Commands
```bash
# Create
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rashmi Rajput","email":"rashmi@example.com","age":20,"course":"B.Tech CSE"}'

# Read all (with filter)
curl "http://localhost:3000/api/students?minAge=19"

# Health check
curl http://localhost:3000/health
```

## GitHub Readiness Checklist
- [x] Proper `README.md` with setup steps and API documentation
- [x] `.gitignore` excludes `node_modules/`, `.env`, logs, and OS metadata
- [x] `.env.example` documents required environment variables without leaking secrets
- [x] Clean MVC folder structure (`config`, `models`, `controllers`, `routes`, `middleware`)
- [x] Input validation, duplicate-key handling, and graceful shutdown

## Git Push Commands
```bash
git status
git add .
git commit -m "feat(exp-10): add GitHub-ready Express + MongoDB Student API"
git push origin main
```

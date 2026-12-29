# Assignment 5: Student Records REST API with MongoDB

## Objective
Build a complete persistent Student Record Management REST API using **Node.js**, **Express.js**, and **MongoDB (Mongoose)**, supporting full CRUD operations, validation, duplicate-email protection, and a clean GitHub-ready folder structure.

## Project Structure
```text
Assignment-05-Student-Records-REST-API-MongoDB/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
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

## Student Schema (MongoDB)
| Field | Type | Constraints |
| :--- | :--- | :--- |
| `name` | `String` | Required |
| `email` | `String` | Required, Unique |
| `age` | `Number` | Required, `min: 18` |
| `course` | `String` | Required |
| `enrollmentDate` | `Date` | Default: `Date.now` |

## API Routes
| Method | Route | Operation | Status Codes |
| :--- | :--- | :--- | :--- |
| `POST` | `/students` | Add a new student record | `201`, `400` |
| `GET` | `/students` | Get all students (optional `?minAge=20`) | `200`, `400` |
| `GET` | `/students/:id` | Fetch a student by ID | `200`, `400`, `404` |
| `PUT` | `/students/:id` | Update a student's age or details (using `$set`) | `200`, `400`, `404` |
| `DELETE` | `/students/:id` | Delete a student from the database | `200`, `400`, `404` |

## Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example` and set your MongoDB URI (local `mongod` or Atlas):
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm start
   ```

## Sample cURL Commands
```bash
# Create student (201)
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rashmi Rajput","email":"rashmi@example.com","age":20,"course":"B.Tech CSE"}'

# Get all students with minimum age 20
curl "http://localhost:3000/students?minAge=20"

# Get by ID
curl http://localhost:3000/students/<OBJECT_ID>

# Update using $set
curl -X PUT http://localhost:3000/students/<OBJECT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'

# Delete
curl -X DELETE http://localhost:3000/students/<OBJECT_ID>
```

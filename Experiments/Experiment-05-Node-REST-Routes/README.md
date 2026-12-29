# Experiment 5: GET, POST, PUT, DELETE Routes in Node.js

## Objective
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` HTTP methods in Node.js.

Includes both:
- **`server.js`** — Express.js REST API (`/students`)
- **`http-server.js`** — Pure built-in Node.js `http` module REST API (`/items`)

## How to Run
```bash
npm install
npm start       # Express server on http://localhost:3000
npm run http    # Pure Node http server on http://localhost:3001
```

## Express Endpoints (`/students`)
| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/students` | Get all students |
| `GET` | `/students/:id` | Get a single student by ID |
| `POST` | `/students` | Add a new student (`name`, `branch`, `age`) |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

## Test with cURL
```bash
curl http://localhost:3000/students
curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d "{\"name\":\"Neha\",\"branch\":\"CSE\",\"age\":20}"
curl -X PUT http://localhost:3000/students/1 -H "Content-Type: application/json" -d "{\"age\":21}"
curl -X DELETE http://localhost:3000/students/2
```

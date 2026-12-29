# FSD Workshop-I — Backend Development (`25VA351`)

B.Tech III Semester · **FSD Workshop-I (25VA351)** — Complete lab experiments (1–10) and assignments (1–5) built with **Node.js**, **Express.js**, **GraphQL**, and **MongoDB (Mongoose)**.

---

## Repository Structure

```text
FSD-Backend-CSE26/
├── Experiments/
│   ├── Experiment-01-EventEmitter-and-EventLoop/
│   ├── Experiment-02-FS-CRUD/
│   ├── Experiment-03-HTTP-Server/
│   ├── Experiment-04-GraphQL-API/
│   ├── Experiment-05-Node-REST-Routes/
│   ├── Experiment-06-Express-HTML-Routes/
│   ├── Experiment-07-MongoDB-Setup/
│   ├── Experiment-08-MongoDB-CRUD/
│   ├── Experiment-09-Express-MongoDB-REST-API/
│   └── Experiment-10-GitHub-Ready-Project/
├── Assignments/
│   ├── Assignment-01-Product-Management-REST-API/
│   ├── Assignment-02-Library-Management-System/
│   ├── Assignment-03-Static-File-Custom-Header-Server/
│   ├── Assignment-04-Railway-Ticket-Booking-GraphQL-API/
│   └── Assignment-05-Student-Records-REST-API-MongoDB/
├── .gitignore
└── README.md
```

> Existing classroom practice folders (`activity/`, `FS Module/`, `HTTP Server/`, `Promises/`, `exp5/`, `Products(exp5additional)/`, and root JS/HTML files) are preserved as-is.

---

## Experiments (PDF Syllabus: 1–10)

| Exp. | Folder | Topic | Run Command |
| :--- | :--- | :--- | :--- |
| 1 | [`Experiment-01-EventEmitter-and-EventLoop`](./Experiments/Experiment-01-EventEmitter-and-EventLoop) | Custom EventEmitter (`greet`/`exit`), DOM-like events, Event Loop (`setTimeout`, `setImmediate`, `process.nextTick`) | `node index.js` |
| 2 | [`Experiment-02-FS-CRUD`](./Experiments/Experiment-02-FS-CRUD) | CRUD operations on files using `fs` module (sync & async) | `node sync-crud.js` / `node async-crud.js` |
| 3 | [`Experiment-03-HTTP-Server`](./Experiments/Experiment-03-HTTP-Server) | Basic HTTP server using `http.createServer()` with "Hello World", headers & status code | `node server.js` |
| 4 | [`Experiment-04-GraphQL-API`](./Experiments/Experiment-04-GraphQL-API) | Basic GraphQL API using `express` and `express-graphql` with GraphiQL | `npm install && npm start` |
| 5 | [`Experiment-05-Node-REST-Routes`](./Experiments/Experiment-05-Node-REST-Routes) | Routes handling `GET`, `POST`, `PUT`, `DELETE` in Node.js (Express & raw HTTP) | `npm install && npm start` |
| 6 | [`Experiment-06-Express-HTML-Routes`](./Experiments/Experiment-06-Express-HTML-Routes) | Express.js server serving separate HTML files via `fs` for `/`, `/about`, `/contact` | `npm install && npm start` |
| 7 | [`Experiment-07-MongoDB-Setup`](./Experiments/Experiment-07-MongoDB-Setup) | MongoDB setup guide + script creating `studentDB` database and `students` collection | `npm install && npm start` |
| 8 | [`Experiment-08-MongoDB-CRUD`](./Experiments/Experiment-08-MongoDB-CRUD) | MongoDB CRUD on `studentDB.students`: insert 5, find `age > 20`, update with `$set`, delete 1 | `npm install && npm start` |
| 9 | [`Experiment-09-Express-MongoDB-REST-API`](./Experiments/Experiment-09-Express-MongoDB-REST-API) | REST API using Express + MongoDB (`POST`, `GET`, `PUT /:id`, `DELETE /:id` on `/students`) | `npm install && npm start` |
| 10 | [`Experiment-10-GitHub-Ready-Project`](./Experiments/Experiment-10-GitHub-Ready-Project) | Clean, GitHub-ready MongoDB + Express project with MVC structure, `.gitignore`, `.env.example`, and full docs | `npm install && npm start` |

---

## Assignments (1–5)

| # | Folder | Title | Tech Stack |
| :--- | :--- | :--- | :--- |
| 1 | [`Assignment-01-Product-Management-REST-API`](./Assignments/Assignment-01-Product-Management-REST-API) | Product Management REST API (CRUD + category filter) | Node.js, Express.js |
| 2 | [`Assignment-02-Library-Management-System`](./Assignments/Assignment-02-Library-Management-System) | Library Management System (Full-stack Web App) | HTML, CSS, JS, Node.js, Express.js |
| 3 | [`Assignment-03-Static-File-Custom-Header-Server`](./Assignments/Assignment-03-Static-File-Custom-Header-Server) | Static File & Custom Header Server | Node.js (`http` module) |
| 4 | [`Assignment-04-Railway-Ticket-Booking-GraphQL-API`](./Assignments/Assignment-04-Railway-Ticket-Booking-GraphQL-API) | Railway Ticket Booking GraphQL API | Express.js, `express-graphql`, GraphQL |
| 5 | [`Assignment-05-Student-Records-REST-API-MongoDB`](./Assignments/Assignment-05-Student-Records-REST-API-MongoDB) | Student Records REST API with MongoDB | Node.js, Express.js, MongoDB (Mongoose) |

---

## Prerequisites

- **Node.js** v18+ (tested on v26.15.0)
- **npm** v9+
- **MongoDB** (local Community Server or MongoDB Atlas URI) — required for Experiments 7–10 and Assignment 5

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/rashmi604/FSD-Backend-CSE26.git
   cd FSD-Backend-CSE26
   ```
2. Navigate into any experiment or assignment folder.
3. If it contains a `package.json`, install dependencies:
   ```bash
   npm install
   ```
4. If it contains a `.env.example`, copy it to `.env` and update values as needed:
   ```bash
   cp .env.example .env
   ```
5. Run the project using the command listed in that folder's `README.md`.

## Author

- **Rashmi Rajput** — [@rashmi604](https://github.com/rashmi604)

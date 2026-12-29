# Assignment 3: Static File & Custom Header Server in Node.js

## Objective
Build a Node.js HTTP server using the built-in `http.createServer()` module that serves plain text, HTML, and JSON responses with proper HTTP status codes (`200`, `201`, `404`) and custom response headers (`Content-Type`, `Cache-Control`, `X-Server-Name`, `X-Powered-By`).

## Routes
| Method | Route | Status | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | `200 OK` | Plain text greeting |
| `GET` | `/about` | `200 OK` | HTML page with custom headers |
| `GET` | `/info` | `200 OK` | Server & request metadata as JSON |
| `POST` | `/message` | `201 Created` | Accepts payload and returns `201` confirmation JSON |
| `ANY` | `/*` | `404 Not Found` | JSON error message |

## How to Run
```bash
npm start
# or
node server.js
```

## Test with cURL
```bash
curl -i http://localhost:3000/
curl -i http://localhost:3000/about
curl -i http://localhost:3000/info
curl -i -X POST http://localhost:3000/message -H "Content-Type: application/json" -d '{"text":"Hello"}'
curl -i http://localhost:3000/unknown
```

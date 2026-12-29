# Experiment 3: Basic HTTP Server

## Objective
Create a basic HTTP server using Node.js `http.createServer()`, respond with `"Hello World"`, and return appropriate HTTP headers and status codes.

## How to Run
```bash
npm start
# or
node server.js
```

## Endpoints
| Method | Route | Status | Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | `200 OK` | Plain text `"Hello World"` with custom headers |
| `GET` | `/headers` | `200 OK` | JSON containing request headers and status metadata |
| `ANY` | `/*` | `404 Not Found` | JSON error message |

## Test with cURL
```bash
curl -i http://localhost:3000/
curl -i http://localhost:3000/headers
```

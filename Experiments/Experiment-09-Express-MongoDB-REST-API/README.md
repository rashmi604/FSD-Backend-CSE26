# Experiment 9: Express + MongoDB REST API

## Objective
Create a REST API using Express.js and MongoDB (Mongoose) with the following routes:
- `POST /students` — Add a new student
- `GET /students` — Retrieve all students
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student

## Setup & Run
```bash
npm install
cp .env.example .env
npm start
```

## Example Request Body (`POST /students`)
```json
{
  "name": "Rashmi Rajput",
  "email": "rashmi@example.com",
  "age": 20,
  "course": "B.Tech CSE"
}
```

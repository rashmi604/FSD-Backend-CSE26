const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let nextId = 4;
let students = [
  { id: 1, name: "Rahul Verma", branch: "CSE", age: 20 },
  { id: 2, name: "Aman Singh", branch: "IT", age: 21 },
  { id: 3, name: "Priya Nair", branch: "ECE", age: 20 },
];

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Experiment 5 — Node.js CRUD Routes API",
    routes: [
      "GET    /students",
      "GET    /students/:id",
      "POST   /students",
      "PUT    /students/:id",
      "DELETE /students/:id",
    ],
  });
});

// GET — Retrieve all students
app.get("/students", (req, res) => {
  res.json(students);
});

// GET — Retrieve a student by ID
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Student ID must be a valid number" });
  }

  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: `Student with ID ${id} not found` });
  }

  res.json(student);
});

// POST — Create a new student
app.post("/students", (req, res) => {
  const { name, branch, age } = req.body || {};

  if (!name || !branch || age === undefined) {
    return res.status(400).json({
      message: "Fields 'name', 'branch', and 'age' are required",
    });
  }

  const parsedAge = Number(age);
  if (Number.isNaN(parsedAge) || parsedAge < 15) {
    return res.status(400).json({ message: "Field 'age' must be a valid number >= 15" });
  }

  const newStudent = {
    id: nextId++,
    name: String(name).trim(),
    branch: String(branch).trim(),
    age: parsedAge,
  };

  students.push(newStudent);
  res.status(201).json({
    message: "Student created successfully",
    student: newStudent,
  });
});

// PUT — Update an existing student by ID
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Student ID must be a valid number" });
  }

  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: `Student with ID ${id} not found` });
  }

  const { name, branch, age } = req.body || {};
  if (name !== undefined) student.name = String(name).trim();
  if (branch !== undefined) student.branch = String(branch).trim();
  if (age !== undefined) {
    const parsedAge = Number(age);
    if (Number.isNaN(parsedAge) || parsedAge < 15) {
      return res.status(400).json({ message: "Field 'age' must be a valid number >= 15" });
    }
    student.age = parsedAge;
  }

  res.json({
    message: "Student updated successfully",
    student,
  });
});

// DELETE — Remove a student by ID
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Student ID must be a valid number" });
  }

  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: `Student with ID ${id} not found` });
  }

  const [deletedStudent] = students.splice(index, 1);
  res.json({
    message: "Student deleted successfully",
    student: deletedStudent,
  });
});

// 404 handler (Express 5 safe)
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
  console.log(`Express CRUD server running at http://localhost:${PORT}`);
});

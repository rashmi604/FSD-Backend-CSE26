const mongoose = require("mongoose");
const Student = require("../models/Student");

// Helper to handle common Mongoose errors cleanly
const handleError = (res, err) => {
  if (err.code === 11000) {
    return res.status(400).json({
      message: "A student with this email already exists. Email must be unique.",
    });
  }
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      message: "Validation failed",
      errors,
    });
  }
  if (err.name === "CastError") {
    return res.status(400).json({
      message: `Invalid ${err.path} value: '${err.value}'`,
    });
  }
  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
};

// POST /students — Add a new student record (201 Created)
const createStudent = async (req, res) => {
  try {
    const { name, email, age, course, enrollmentDate } = req.body || {};

    // Check duplicate email explicitly for clear 400 response
    if (email) {
      const existing = await Student.findOne({ email: String(email).toLowerCase().trim() });
      if (existing) {
        return res.status(400).json({
          message: `Student with email '${email}' already exists`,
        });
      }
    }

    const student = await Student.create({
      name,
      email,
      age,
      course,
      enrollmentDate,
    });

    return res.status(201).json({
      message: "Student created successfully",
      student,
    });
  } catch (err) {
    return handleError(res, err);
  }
};

// GET /students — Get all students (with optional query ?minAge=20)
const getAllStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ message: "Query parameter 'minAge' must be a valid number" });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    return res.json({
      count: students.length,
      students,
    });
  } catch (err) {
    return handleError(res, err);
  }
};

// GET /students/:id — Fetch a student by ID (404 if not found)
const getStudentById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid MongoDB ObjectId format" });
  }

  try {
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: `Student with ID '${id}' not found` });
    }
    return res.json(student);
  } catch (err) {
    return handleError(res, err);
  }
};

// PUT /students/:id — Update a student's age or details (using $set)
const updateStudent = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid MongoDB ObjectId format" });
  }

  const allowedFields = ["name", "email", "age", "course", "enrollmentDate"];
  const updatePayload = {};
  for (const field of allowedFields) {
    if (req.body && req.body[field] !== undefined) {
      updatePayload[field] = req.body[field];
    }
  }

  if (Object.keys(updatePayload).length === 0) {
    return res.status(400).json({
      message: "Provide at least one field ('name', 'email', 'age', 'course', 'enrollmentDate') to update",
    });
  }

  try {
    const student = await Student.findByIdAndUpdate(
      id,
      { $set: updatePayload },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: `Student with ID '${id}' not found` });
    }

    return res.json({
      message: "Student updated successfully",
      student,
    });
  } catch (err) {
    return handleError(res, err);
  }
};

// DELETE /students/:id — Delete a student from the database
const deleteStudent = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid MongoDB ObjectId format" });
  }

  try {
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ message: `Student with ID '${id}' not found` });
    }

    return res.json({
      message: "Student deleted successfully",
      student,
    });
  } catch (err) {
    return handleError(res, err);
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};

const mongoose = require("mongoose");
const Student = require("../models/Student");

// POST /students — Add a new student
const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({
      message: "Student created successfully",
      data: student,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "A student with this email already exists" });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// GET /students — Retrieve all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ count: students.length, data: students });
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// PUT /students/:id — Update a student by ID
const updateStudent = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid student ID format" });
  }

  try {
    const student = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({
      message: "Student updated successfully",
      data: student,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email is already in use by another student" });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// DELETE /students/:id — Delete a student by ID
const deleteStudent = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid student ID format" });
  }

  try {
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({
      message: "Student deleted successfully",
      data: student,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
};

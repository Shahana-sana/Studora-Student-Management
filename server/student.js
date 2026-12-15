
import express from "express";
import db from "./database.js";

const router = express.Router();

// GET all students
router.get("/", async (req, res) => {
  try {
  
const [students] = await db.execute(
  `SELECT id, name, email, course, department, phone
   FROM students
   ORDER BY id DESC`
);
 
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch students." });
  }
});

// ADD student
router.post("/", async (req, res) => {
  try {
    const { name, email, course, department, phone } = req.body;

    if (!name || !email || !course || !department || !phone) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const [result] = await db.execute(
      "INSERT INTO students (name, email, course, department, phone) VALUES (?, ?, ?, ?, ?)",
      [name, email, course, department, phone]
    );

    res.status(201).json({
      message: "Student registered successfully!",
      id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to register student." });
  }
});

// UPDATE student
router.put("/:id", async (req, res) => {
  try {
    const { name, email, course, department, phone } = req.body;

    const [result] = await db.execute(
      "UPDATE students SET name=?, email=?, course=?, department=?, phone=? WHERE id=?",
      [name, email, course, department, phone, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json({ message: "Student updated successfully!" });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to update student." });
  }
});

// DELETE student
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.execute(
      "DELETE FROM students WHERE id=?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json({ message: "Student deleted successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete student." });
  }
});

export default router;

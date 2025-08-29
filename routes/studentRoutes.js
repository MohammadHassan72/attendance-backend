// routes/studentRoutes.js

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs'); // Import bcryptjs
const Student = require('../models/Student');

// POST route to register a new student
router.post('/register', async (req, res) => {
  try {
    const { name, rollNumber, email, password } = req.body;

    // Check if the student already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student with this email already exists' });
    }

    // Hash the password before saving it
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newStudent = new Student({
      name,
      rollNumber,
      email,
      password: hashedPassword // Save the hashed password
    });

    await newStudent.save();
    res.status(201).json({ message: 'Student registered successfully!' });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST route to log in a student
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if the student exists
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Compare the plain text password with the hashed password in the database
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // You would typically generate a JWT token here
    res.status(200).json({ message: 'Login successful!', studentId: student._id });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

// ... (your existing code for studentRoutes.js) ...

// GET route to get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find({});
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
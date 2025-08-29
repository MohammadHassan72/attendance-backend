const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// POST route to mark attendance for a student (single hour)
router.post('/mark', async (req, res) => {
  try {
    const { studentId, date, status, className, subject, time } = req.body;

    const existingAttendance = await Attendance.findOne({ 
      student: studentId, 
      date: new Date(date), 
      subject: subject,
      time: time
    });

    if (existingAttendance) {
      return res.status(400).json({ message: 'Attendance for this class has already been marked today.' });
    }

    const newAttendance = new Attendance({
      student: studentId,
      date, 
      status, 
      className, 
      subject,
      time
    });

    await newAttendance.save();
    res.status(201).json({ message: 'Attendance marked successfully!', attendance: newAttendance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST route to mark attendance for a two-hour lecture
router.post('/mark-two-hour', async (req, res) => {
  try {
    const { studentId, date, status, className, subject, time } = req.body;

    // A check for duplicate entries for two-hour classes
    const existingAttendance = await Attendance.findOne({
      student: studentId,
      date: new Date(date),
      subject: subject,
      time: time
    });
    if (existingAttendance) {
      return res.status(400).json({ message: 'Attendance for this two-hour class has already been marked today.' });
    }

    const newAttendance1 = new Attendance({
      student: studentId,
      date, 
      status, 
      className, 
      subject,
      time
    });
    const newAttendance2 = new Attendance({
      student: studentId,
      date: new Date(date).setHours(new Date(date).getHours() + 1), // This is a placeholder for the second hour
      status, 
      className, 
      subject,
      time
    });

    await newAttendance1.save();
    await newAttendance2.save();

    res.status(201).json({ message: 'Attendance marked successfully for two hours!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET route to get attendance records for a student
router.get('/:studentId', async (req, res) => {
  try {
    const studentAttendance = await Attendance.find({ student: req.params.studentId });
    if (!studentAttendance) {
      return res.status(404).json({ message: 'No attendance records found for this student.' });
    }
    res.status(200).json(studentAttendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE route to remove an attendance record
router.delete('/:id', async (req, res) => {
  try {
    const attendanceRecord = await Attendance.findByIdAndDelete(req.params.id);
    if (!attendanceRecord) {
      return res.status(404).json({ message: 'Attendance record not found.' });
    }
    res.status(200).json({ message: 'Attendance record deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
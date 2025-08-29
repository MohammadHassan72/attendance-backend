const express = require('express');
const router = express.Router();
const timetable = require('../data/timetable.json');

router.get('/', (req, res) => {
  res.status(200).json(timetable);
});

module.exports = router;
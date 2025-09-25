const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const { createHabit, getMyHabits } = require('../controllers/habitController');

router.use(protect);
router.post('/', createHabit);
router.get('/', getMyHabits);

module.exports = router;
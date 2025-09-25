const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const { checkin } = require('../controllers/checkinController');

router.use(protect);
router.post('./:habitId', checkin);

module.exports = router;


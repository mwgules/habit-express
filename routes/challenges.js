const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const { createChallenge, joinChallenge, getChallengeLeaderboard } = require('../controllers/challengeController');

router.use(protect);
router.post('/', createChallenge);
router.post('/:id/join',joinChallenge)
router.get('/:id/leaderboard', getChallengeLeaderboard);

module.exports = router;
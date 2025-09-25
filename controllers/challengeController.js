const Challenge = require('../models/Challenge');

exports.createChallenge = async (req, res, next) => {
    try {
        const { title, habitId, endsAt } = req.body;
        const challenge = await Challenge.create({
            title,
            owner: req.user._id,
            habit: habitId || null,
            participants: [req.user._id],
            endsAt
        });
        res.status(201).json(challenge);
    } catch (error) {
        next(error)
    }
};

exports.joinChallenge = async (req, res, next) => {
    try {
        const { id } = req.params;
        const challenge = await Challenge.findById(id);
        if(!challenge) return res.status(404).json({message: "not found"});
        if(!challenge.participants.includes(req.user._id)){
            challenge.participants.push(req.user._id);
            await challenge.save();
        }
        res.json(challenge);
    } catch (error) {
        next(error)
    }
};

exports.getChallengeLeaderboard = async (req, res, next) => {
    try {
    const { id } = req.params;
    const challenge = await Challenge.findById(id).populate('participants', 'username avatarUrl');
    if (!challenge) return res.status(404).json({ message: 'Not found' });
    // Very simple leaderboard: count of checkins in challenge time window for participants
    const Checkin = require('../models/Checkin');
    const from = challenge.startsAt || new Date(0);
    const to = challenge.endsAt || new Date();
    const agg = await Checkin.aggregate([
        { $match: { user: { $in: challenge.participants }, date: { $gte: from, $lte: to } } },
        { $group: { _id: '$user', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
    ]);
    // map to user info
    const leaderboard = agg.map(a => {
        const user = challenge.participants.find(p => p._id.equals(a._id));
        return { userId: a._id, username: user?.username || 'Unknown', avatarUrl: user?.avatarUrl || '', count: a.count };
    });
    res.json({ leaderboard });
    } catch (err) { next(err); }
};
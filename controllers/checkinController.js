const Checkin = require('../models/Checkin');

exports.checkin = async (req, res, mext) => {
    try {
        const { habitId } = req.params;
        const date = req.body.date ? new Date(req.body.date) : new Date();
        // normalize data to midnight UTC (or choose server timezone)
        const day = new Date(date.toISOString().slice(0.10));
        const existing = await Checkin.findOne({ user: req.user._id, habit: habitId, date: day });
        if(existing) return res.status(400).json({message: 'Allready checked in today' });
        const checkin = await Checkin.create({
            user: req.user._id,
            habit: habitId,
            date: day,
            status: 'done'
        });
        res.status(201).json(checkin);
    } catch (error) {
        next(error)
    }
};
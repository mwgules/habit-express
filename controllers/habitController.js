const Habit = require('../models/Habit');

exports.createHabit = async (req, res, next) => {
    try {
        const {title, frequency, meta } = req.body;
        const habit = await Habit.create({
            owner: req.user._id,
            title,
            frequency,
            meta
        });
        res.status(201).json(habit);
    } catch (error) {
        next(error)
    }
};

exports.getMyHabits = async (req, res, next) => {
    try {
        const habits = await Habit.find({ owner: req.user._id});
        res.json(habits);
    } catch (error) {
        next(error)
    }
};
const mongoose = require('mongoose');

const checkinSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    habit: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true },
    date: { type: Date, required: true },
    status: { type: String, enum:['done', 'missed'], default: 'done' },
    createdAt: { type: Date, default: Date.now }
});

checkinSchema.index({ user: 1, habit: 1, date: 1 }, { unique: true })

module.exports = mongoose.model('Checkin', checkinSchema);
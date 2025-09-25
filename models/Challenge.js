const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema({
    title:{ type: String, requred: true},
    owner:{ type: mongoose.Schema.Types.ObjectId, ref: 'Habit'},  // Optional: challenge linked a habit
    participants:[{ type: mongoose.Schema.Types.ObjectId, ref: 'User'}],
    invites:[{type: String}],  // invite tokens or emails
    startsAt:{ type: Date, default: Date.now},
    endsAt:{ type: Date},
    createdAt:{type: Date, default: Date.now}
});

module.exports = mongoose.model('Challenge', challengeSchema);

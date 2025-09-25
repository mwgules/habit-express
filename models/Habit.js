const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
    owner:{type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    title:{type: String, required: true},
    frequency:{type: String, enum: ['daily', 'weekly', 'custom'], default: 'daily'},
    meta:{type:Object, default: {} },
    createdAt:{type: Date, default: Date.now}
});
module.exports = mongoose.model('Habit', habitSchema);
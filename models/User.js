const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {type: String, default: ""},
    username:{type: String, required: true, unique: true},
    email: {type: String, required: true, unique: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Geçersiz email']
    },
    password: {type: String, required: true, minLength: 6},
    avatarUrl:{type: String, default:""},
    createdAt:{type: Date, default: Date.now},
});

// hash password before save 
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.method.matchPassword = async function(plain){
    return await bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model('User', userSchema)
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generaToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN || '7d'});
};

exports.register = async (req, res, next) => {
    try {
        const { name, email, username, password } = req.body;
        if (!email || !password || !username) return res.status(400).json({message: 'Missing fields'});
        const exists = await User.findOne({$or: [{email}, {username}] });
        if(exists) return res.status(400).json({message: 'User exists'});

        const user = await User.create({name, email, password, username});
        res.status(201).json({
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
                avatarUrl: user.avatarUrl
            },
            token: generaToken(user._id)
        });
    } catch (error) { next(error) }
};

exports.login = async (req, res, next) => {
    try {
        const {emailOrUsername, password} = req.body;
        const user = await User.findOne({
            $or: [{email: emailOrUsername}, {username: emailOrUsername}]
        });
        if(!user) return res.status(401).json({message: 'invalid credentials'});
        const match = await user.matchPassword(password);
        if(!match) return res.status(401).json({message: 'invalid credentials'});
        res.json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                username: user.username,
                avatarUrl: user.avatarUrl
            },
            token: generaToken(user._id)
        });
    } catch (error) { next(error) }
};
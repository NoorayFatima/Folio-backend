const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const registerUser = async (req,res) => {
    const {username, email, password} = req.body;

    try{
        const userExists = await User.findOne({$or: [{email}, {username}]});
        if(userExists) return res.status(400).json({message: 'User or email already exists'});
        const user = await User.create({username, email, password});

        if(user){
            res.status(201).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id),
            });
        }
    }
    catch(error){
        res.status(400).json({message: error.message});
    }
};

const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

const loginUser = async(req, res) =>{
    const {email, password} = req.body;
    const user = await User.findOne({email});

    if(user && (await bcrypt.compare(password, user.password))){
        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id),
        });
    }
    else{
        res.status(401).json({message: 'Invalid email or password'});
    }
};

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {loginUser, registerUser, getMe};
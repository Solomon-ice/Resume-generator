import User from '../models/User.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const signup = async (req, res, next) => {
    try{
        const {firstName, lastName, email, password, role} = req.body;
        const userExist = await User.findOne({email});

        if (userExist) return res.status(400).json({message: 'Email already exist'})

        const user = new User({firstName, lastName, email, password, role: role || 'user'});
        await user.save();

        const token = jwt.sign ({id: user._id }, process.env.JWT_SECRET, {expiresIn: '7d'});
        res.status(201).json({message: 'User registered successfully', user, token});
    } catch(error) {
        next(error);
    }
};

export const login = async (req,res,next) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        
        if (!user) return res.status(400).json({message: 'Invalid email or password'});

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({message: 'Invalid email or password'});

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.json({ user, token });
    } catch(err){
        next(err);
    }
};
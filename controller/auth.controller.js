import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { JWT_SECRET, JWT_EXPIRATION } from '../config/env.js';




export const signup=async (req, res, next) => {

    const session=await mongoose.startSession();
    session.startTransaction();

    try {
       const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email }).session(session);
        if (existingUser) {
           const error = new Error('User already exists with this email');
            error.statusCode = 409;
            throw error;
        }
        const salt= await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUsers = await User.create([{
            name,
            email,
            password: hashedPassword
        }], { session } );


        const token= jwt.sign({ id: newUsers[0]._id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
        await session.commitTransaction();
        session.endSession();
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: {
                user: newUsers[0],
                token
            }
        });


    } catch (error) {
        await session.abortTransaction();
        session.endSession(); 
        next(error);
    };

};
export const signin=async (req, res, next) => {
try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        const error = new Error('User not found with this email');
        error.statusCode = 404;
        throw error;
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        const error = new Error('Invalid password');
        error.statusCode = 401;
        throw error;
    }   
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
    res.status(200).json({
        success: true,
        message: 'User signed in successfully',
        data: {
            user,
            token
        }
    });
}
catch (error) {
    next(error);

}
};

export const signout=async (req, res, next) => {
    try {
        res.clearCookie('token'); // Assuming you set the token in a cookie
        res.status(200).json({
            success: true,
            message: 'User signed out successfully'
        });
    } catch (error) {
        next(error);
    }
};


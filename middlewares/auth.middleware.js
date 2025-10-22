import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env.js';
import User from '../models/user.model.js';
export const authorize=async (req, res, next) => {
try{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }   
    if(!token) {
        const error = new Error('Not authorized, no token');
        error.statusCode = 401;
        throw error;
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    if(!user) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized, user not found'
        });
       
    }
     req.user=user;
   
    next();

}
catch(error) {
    res.status(401).json({
        success: false, 
        message: 'Unauthorized access',
        error: error.message
    });

}
}
export default authorize;
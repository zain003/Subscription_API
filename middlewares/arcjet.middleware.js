import aj from '../config/arcjet.js';
// Arcjet is not detecting rate limits on continuous requests


const arcjetMiddleware = async(req, res, next) => {
    
    try{
      
const decision=await aj.protect(req, {requested: 1});
if(decision.isDenied()){
    
    if(decision.reason.isRateLimit()){
        return res.status(429).json({
            success: false,
            message: 'Rate limit exceeded. Please try again later.'
        });}
        if(decision.reason.isBot()){
            return res.status(403).json({
                success: false,
                message: 'Access denied for bots.'
            });
        }
        if(decision.reason.isAttack()){
            return res.status(403).json({
                success: false,
                message: 'Access denied due to suspicious activity.'
            });
        }
        return res.status(403).json({
            success: false,
            message: 'Access denied.'
        });
}
        next();
    }
    catch(error){
console.error("Arcjet Middleware Error:", error);
next(error);
}
    }
export default arcjetMiddleware;
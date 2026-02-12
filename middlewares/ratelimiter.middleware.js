import rateLimit from "express-rate-limit"; 
export const apilimiter = rateLimit({   
    windowMs: 1 * 60 * 1000, // 1 minutes
    max: 2,
    message:{
    success: false,
    message: "Too many requests, please try again later."
},
standardHeaders: true,
legacyHeaders: false
})
export default ratelimit;
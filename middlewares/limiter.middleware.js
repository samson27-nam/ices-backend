import rateLimit from "express-rate-limit";

const limiterMiddleware = rateLimit({
    windowMs: 5 * 60 * 1000, //15 minutes
    max: 20, //limiting each IP to 100 requests per window
    message: {
        error: "Too many requests, please try again later"
    },
    standardHeaders: true,
    legacyHeaders: false,
})

export default limiterMiddleware;

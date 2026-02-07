import express from 'express';
import { PORT } from './config/env.js';
import connectToDatabase from './database/mongodb.js';
import cookieParser from 'cookie-parser';
import logger from 'morgan';

//middlewares
import limiterMiddleware from './middlewares/limiter.middleware.js';
import errorMiddleware from './middlewares/error.middleware.js';

//routers
import authRouter from './routes/auth.route.js';
import userRouter from './routes/user.route.js';
import eventRouter from './routes/event.route.js';

const app = express();

//global middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(limiterMiddleware);
app.use(errorMiddleware);

//routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/events', eventRouter);

app.get("/", (req, res) => {
    res.send("Welcome to the ICES backend API");
})

app.listen(PORT, async ()=>{
    console.log(`ICES backend running on http://localhost:${PORT}`);
    await connectToDatabase();

})
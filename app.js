import express from 'express';
import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import connectToDatabase from './database/mongodb.js';
import errorMiddleware from './middlewares/error.middleware.js';
import cookieParser from 'cookie-parser';
import arcjetMiddleware from './middlewares/arcjet.middleware.js';
import { PORT } from './config/env.js';
import workflowRouter from './routes/workflow.routes.js';

// ... other imports

const app = express();
app.set('trust proxy', true); // Ensure Express trusts proxy headers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(arcjetMiddleware);
// ... rest of the app

app.use('/api/v1/users', userRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);
app.use('/api/v1/workflows', workflowRouter);
app.use(errorMiddleware);
app.get('/',(req, res)=>{
res.send('Welcome to the Subscription Tracker API!');

});

app.listen(PORT, async()=>{
    console.log(`Subscription Tracker API is running on http://localhost:${PORT}`);
   await connectToDatabase(); // Assuming you have a function to connect to your database
});
export default app;
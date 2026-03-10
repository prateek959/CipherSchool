import express from 'express';
import cors from 'cors';
import "dotenv/config";
import assignmentRouter from './routes/assignment.route.js';
import testRouter from './routes/test.route.js';
import connectDB from './config/mongo.js';

const app = express();
app.use(express.json());
app.use(cors({
    origin:"*",
    credentials:true,
}));


app.use('/assignments',assignmentRouter);
app.use('/test',testRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, async() => {
    await connectDB();
    console.log(`Server is running on port ${PORT}`);
});
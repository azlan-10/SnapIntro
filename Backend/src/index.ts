import express from "express";
import dotenv from 'dotenv';
import cors from 'cors';
import MainRouter from './routes/MainRouter.js';  
import path from "path";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));
app.use("/final-videos", express.static(path.join(process.cwd(), "FinalVideo")));
app.use('/api/v1', MainRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server running at http://localhost:${process.env.PORT}`);
});

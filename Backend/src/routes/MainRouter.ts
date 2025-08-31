import { Router } from "express";
import { UploadRouter } from './UploadRouter.js';  

const MainRouter = Router();


MainRouter.use('/uploads', UploadRouter);

export default MainRouter;

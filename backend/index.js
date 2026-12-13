import express from'express';
import cookieParser from 'cookie-parser';
import cors from'cors'
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
import userRoutes from './routes/userRoutes.js';
import comapnyRoutes from './routes/companyRoutes.js';
import JobRoutes from "./routes/jobsRoutes.js";
import applicationRoute from "./routes/applicationRoute.js";
import path from "path";


dotenv.config({});
const app=express();

const _dirname=path.resolve();


//middleWare
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
const corsOption={
    origin:'https://hirehub-project-44mp.onrender.com',
    credentials:true
}
app.use(cors(corsOption))

http://localhost:5173


//All Apis
app.use("/api/v1/user",userRoutes);
app.use("/api/v1/company",comapnyRoutes);
app.use("/api/v1/job",JobRoutes);
app.use("/api/v1/application",applicationRoute);

app.use(express.static(path.join(_dirname,"/frontend/dist")));
app.get('/{*splat}',(req,res)=>{
    res.sendFile(path.resolve(_dirname,"frontend","dist","index.html"));

});





let PORT= process.env.PORT || 3000;

app.listen(PORT,()=>{
    connectDB();
    console.log(`The Server Listen At port${PORT}`)
})
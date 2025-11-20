import express from 'express';
import bodyParser from 'body-parser';
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();

const port=process.env.PORT || 4000;

const app = express();

app.use(bodyParser.json());

authRoutes(app);

taskRoutes(app);

app.listen(port ,  ()=>{
    console.log(`tourne sur ${port}`);
    
});


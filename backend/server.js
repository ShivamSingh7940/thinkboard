import dotenv from "dotenv"
dotenv.config();

import express from "express"
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";




const app = express();
const PORT = process.env.PORT || 5001

connectDB()

app.use(rateLimiter)
app.use(express.json())


app.use((req,res,next)=>{
console.log("Hey");
next()
})
app.use("/api/notes",notesRoutes);

app.listen(5002,()=>{
    console.log("Your Server is Running")
})


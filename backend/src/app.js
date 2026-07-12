import express from "express"; 
import {createServer} from "node:http"; 

import {Server} from "socket.io"; 
import mongoose from "mongoose"; 
import cors from "cors"; 

import {connectToSocket} from "./controllers/socketmanager.js";
import userRoutes from "./routes/users.routes.js"; 


const app = express(); 

const server = createServer(app); 
const io = connectToSocket(server); 

app.set("port" , (process.env.PORT || 8000)); 
app.use(cors());
app.use(express.json({limit : "40kb"})); 
app.use(express.urlencoded({limit : "40kb" , extended : true })); 




app.get("/" , (req , res)=>{
    return res.json({
        message : "working", 
    }); 

}); 

app.use("/api/v1/users" , userRoutes); 

const start = async()=>{

    const connectionDB = async()=>{
        await mongoose.connect("mongodb://127.0.0.1:27017/ZoomClone"); 
        console.log(`mongodb connected `);

    }

    connectionDB(); 

    server.listen(app.get("port") , ()=>{
        console.log("App starting on Port 8000"); 
    }); 
}

start(); 
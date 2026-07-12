import express from "express"; 
import {createServer} from "node:http"; 

import {Server} from "socket.io"; 
import mongoose from "mongoose"; 
import cors from "cors"; 

import {connectToSocket} from "./controllers/socketmanager.js";

const app = express(); 

const server = createServer(app); 
const io = connectToSocket(server); 

app.set("port" , (process.env.PORT || 8000)); 

app.get("/" , (req , res)=>{
    return res.json({
        message : "working", 
    }); 

}); 

const start = async()=>{

    const connectionDB = async()=>{
        await mongoose.connect("mongodb://127.0.0.1/27017/Zoom_Clone"); 
        console.log(`mongodb connected `);

    }

    connectionDB(); 

    server.listen(app.get("port") , ()=>{
        console.log("App starting on Port 8000"); 
    }); 
}

start(); 
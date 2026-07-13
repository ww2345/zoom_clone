import { Server } from "socket.io"

export const connectToSocket = (server) => {
    const io = new Server(server); 

    let connections = {} ; 
    let messages = {} ; 
    let timeOnline = {} ; 

    io.on("connection" , (socket)=>{
        
        socket.on("join-call" , (path)=>{

            if(connections[path] === undefined){
                connections[path] = []; 
            }

            connections[path].push(socket.id); 
            timeOnline[socket.id] = new Date(); 

        }); 

        socket.on("signal" , (toId , message)=>{

        }); 

        socket.on("chat-message" , (data , sender)=>{

        }); 

        socket.on("disconnect" , ()=>{

        }); 
    })

    return io ; 
}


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

            for (let i = 0 ; i < connections[path].length ; i++){
                io.to(connections[path][a]).emit("user-joined" , socket.id , connections[path]);  
            }

            if(messages[path] !== undefined){
                io.to(socket.id).emit("chat-message" , messages[path][a]['data'] , messages[path][a]['sender'] , messages[path][a]['socket-id-sender']); 
      
            }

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


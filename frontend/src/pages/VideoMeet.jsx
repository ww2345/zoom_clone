import React, { useEffect, useRef, useState } from 'react'
import { TextField  , Button} from '@mui/material'
import {io} from 'socket.io-client'; 
import "../style/videoComponent.css"; 


const server_url = "http://localhost:8000"; 

var connections = {}; 

const peerConfigConnections = {
    "iceServers" : [
        {"urls" : "stun:stun.l.google.com:19302"}
    ]
}

function VideoMeetComponent() {

    var socketRef = useRef(); 
    let socketIdRef = useRef(); 

    let localVideoRef = useRef(); 

    let[videoAvailable , setVideoAvailable] = useState(true);
    let[audioAvailable , setAudioAvailable ] = useState(true); 
    
    let [video ,setVideo ] = useState([]); 
    let [audio , setAudio] = useState([]); 

    let [screen , setScreen ] = useState(); 

    let [showModle , setModle ] = useState(); 

    let[screenAvailable , setScreenAvailable ] = useState(); 

    let [messages , setMessages] = useState([]); 
    let [message , setMessage ] = useState(""); 
    
    let [newMessages , setNewMessages] = useState(0); 

    let[askForUsername , setAskForUsername ] = useState(true); 

    let [username , setUsername ] = useState(""); 
    const videoRef = useRef([]); 

    let [videos , setVideos] = useState([]); 

    const getPermissions = async ()=>{
        try{
            const videoPermission = await navigator.mediaDevices.getUserMedia({video : true }); 
            if(videoPermission){
                setVideoAvailable(true); 
            }else{
                setVideoAvailable(false); 
            }
            const audioPermission = await navigator.mediaDevices.getUserMedia({audio : true }); 

            if(audioPermission){
                setAudioAvailable(true); 
            }else{
                setAudioAvailable(false); 
            }

            if(navigator.mediaDevices.getDisplayMedia){
                setScreenAvailable(true); 
            }else{
                setScreenAvailable(false); 
            }

            if(videoAvailable || audioAvailable){
                const userMediaStream = await navigator.mediaDevices.getUserMedia({video : videoAvailable , audio : audioAvailable}); 

                if(userMediaStream){
                    window.localStream = userMediaStream; 

                    if(localVideoRef.current){
                        localVideoRef.current.srcObject = userMediaStream; 
                    }
                }
            }
        }catch(err){
            console.log(err); 
        }
    }

    useEffect(()=>{
        getPermissions(); 
    },[]); 

    let getUserMediaSuccess = (stream)=>{

    }

    let getUserMedia = ()=>{
        if((video && videoAvailable) || (audio && audioAvailable)){
            navigator.mediaDevices.getUserMedia({video : video , audio : audio })
            .then(getUserMediaSuccess())
            .then((stream)=>{})
            .catch((e)=>console.log(e)); 

        }
        else{
            try{
                let track = localVideoRef.current.srcObject.getTracks(); 
                track.forEach(track=>track.stop()); 
            }
            catch (e){
                console.log(e); 
            }
        }
    }

    useEffect(()=>{
        if(video !== undefined && audio !== undefined){
            getUserMedia(); 
        }
    },[video , audio]); 

    let gotMessageFromServer = (fromId , message )=>{

    }

    let addMessage = ()=>{

    }

    let connectToSocketServer = ()=>{
        socketRef.current = io.connect(server_url , {secure : false }); 
        
        socketRef.current.on('signal' , gotMessageFromServer); 
        socketRef.current.on('connect' , ()=>{
            socketRef.current.emit("join-call" , window.location.href); 
            socketIdRef.current = socketRef.current.id;
            
            socketRef.current.on("chat-message" , addMessage); 

            socketRef.current.on("user-left" , (id)=>{
                setVideo((videos)=>videos.filter((video)=>video.socketIdRef !== id ))
            }); 

            socketRef.current.on("user-joined" , (id , clients )=>{
                clients.forEach((socketListId)=>{
                    connections[socketListId] = new RTCPeerConnection(peerConfigConnections); 

                    connections[socketListId].onicecandidate = (event) =>{
                        if(event.candidate !== null ){
                            socketRef.current.emit("signal" , socketListId , JSON.stringify({"ice" : event.candidate}))
                        }
                        
                    }

                })
            })
        })
        
    }

    let getMedia = ()=>{
        setVideo(videoAvailable); 
        setAudio(audioAvailable); 
        connectToSocketServer(); 
    }

  return (
    <div>
        {askForUsername === true ? 
            <div>
                <h2>Enter into Lobby</h2>

               <TextField id="outlined-basic" label="Username" variant="outlined" value={username} onChange={e => setUsername(e.target.value) }  />
                <Button variant="contained" onClick={connectToSocketServer} >Connect</Button>

                <div>
                    <video ref={localVideoRef} autoPlay muted ></video>
                </div>
            </div> : 
            <>

            </>
        }
    </div>
  )
}

export default VideoMeetComponent
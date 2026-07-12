import { User } from "../models/usermodel.js"
import httpStatus from "http-status"
import bcrypt , {hash} from "bcrypt"
import crypto from "crypto"


const login = async (req , res)=>{
    const {username , password } = req.body ; 
    const user = await User.findOne({ username });

    if (!username || !password){
        return res.status(400).json({message : "Please enter username and password "}); 
    }

    try {
        if(!user){
            res.status(httpStatus.NOT_FOUND).json({message : "Username Not Found "}); 
        }
        
        if (bcrypt.compare(password , user.password )){
            let token = crypto.randomBytes(20).toString("hex"); 

            user.token = token ; 
            await user.save(); 

            res.status(httpStatus.OK ).json({token : token}); 
        }
        
        
    }catch(e){
        res.status(httpStatus.NOT_FOUND).json({message : `Something went wrong ${e}`}); 
    }
}



const register = async (req , res )=>{
    const {name , username , email , password } = req.body;

    try{
        const existingUser = await User.findOne({username}); 
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message : "user already exists"}) ; 
        }

        const hashedPassword = await bcrypt.hash(password , 10 ); 

        const newUser = new User({
            name : name , 
            username : username , 
            password : hashedPassword , 
        }); 

        await newUser.save(); 

        res.status(httpStatus.CREATED).json({message : "Accound Created Successfull "}); 

    }catch (e){
        res.json ({message : `Something went Wrong ${e}`}); 
    }
}

export {login , register}; 
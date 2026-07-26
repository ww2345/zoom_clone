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
            return res.status(httpStatus.NOT_FOUND).json({message : "Username Not Found "}); 
        }
        
        const passwordMatches = await bcrypt.compare(password, user.password);
        if (!passwordMatches) {
            return res.status(httpStatus.UNAUTHORIZED).json({message : "Invalid username or password"}); 
        }

        const token = crypto.randomBytes(20).toString("hex"); 
        user.token = token; 
        await user.save(); 

        return res.status(httpStatus.OK).json({token}); 
    } catch(e) {
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({message : `Something went wrong ${e}`}); 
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
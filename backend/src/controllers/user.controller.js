import { User } from "../models/usermodel"
import httpStatus from "http-status"
import bcrypt , {hash} from "bcrypt"

const register = async (req , res )=>{
    const {username , email , password } = req.body;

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
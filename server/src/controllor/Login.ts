import *as express from 'express';
import { Request, Response } from 'express';
import connectDB from '../model/ConnectDb';
import user from '../model/userSchema';
import * as bcrypt from 'bcryptjs';
import generateToken from '../token';

export const Login = async (req: Request, res: Response) => {
    try {
        await connectDB();
        const {  password,  email } = req.body;
        console.log(password,email)

        if ( !email || !password ) {
            return res.status(400).json({ error: "Please provide all required fields" });
        }

        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!regex.test(email)) {
            return res.status(400).json({ error: "Invalid email format" });
        }

        const users=await user.findOne({email});
        if(!users){
            return res.status(401).json({message:"user not found"})
        }
        const validpassword=await bcrypt.compare(password,users.password);
        console.log(validpassword)
        if(!validpassword){
            return res.status(401).json({message:"incorrect password"})
        }
        const token=generateToken(users._id,res)
       
        return res.status(200).json({
            message: "login succesfully",
            users,
            jwt:token,  
        });

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });

    }
    
};

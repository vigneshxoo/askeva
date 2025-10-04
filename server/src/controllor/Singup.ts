import *as express from 'express';
import { Request, Response } from 'express';
import connectDB from '../model/ConnectDb';
import user from '../model/userSchema';
import * as bcrypt from 'bcryptjs';
import generateToken from '../token';

export const Signup = async (req: Request, res: Response) => {
    console.log("calling")
    try {
        await connectDB();
        const { name, password,  email } = req.body;

        console.log(name,password,email)
        

        if (!name || !email || !password) {
            return res.status(400).json({ error: "Please provide all required fields" });
        }

        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!regex.test(email)) {
            return res.status(400).json({ error: "Invalid email format" });
        }
        const checkEmail = await user.findOne({ email });
        const checkUsername = await user.findOne({ email });
        if (checkEmail || checkUsername) {
            return res.status(400).json({ error: "Already exising email " });
        }
        if (password.length < 6) {
            return res.status(400).json({ error: "Password is too short" });
        }
       
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new user({
            name,
            email,
            password: hashedPassword,
            
        });

        await newUser.save();

       
        const token = generateToken(newUser._id, res);

        return res.status(200).json({
            message: "User created successfully",
            user: newUser,
            token,  
        });

    } catch (error) {
        console.error("Error during login:", error);
        return res.status(500).json({ message: "Internal server error" });

    }
   
};

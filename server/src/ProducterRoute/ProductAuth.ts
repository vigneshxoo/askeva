import * as express from "express";
import { NextFunction, Request, Response } from "express";
import * as jwt from "jsonwebtoken";
import { JwtPayload } from "jsonwebtoken";

import user from "../model/userSchema";
import connectDB from "../model/ConnectDb";

import { Users } from "../model/userSchema";
interface AuthenticatedRequest extends Request {
    user?:Users ;
}


export const ProductRouter = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    
    const secretKey=process.env.SCERET_KEY || ""
    try {
   
        const token = req.cookies.jwt;
        

        if (!token) {
            console.log("No token provided");
            return res.status(401).json({ message: "Unauthorized: No token provided" });

        }

        if (!secretKey) {
            return res.status(400).json({ message: "Error: SECRET_KEY is missing" });
        }

        const decoded = jwt.verify(token, secretKey) as JwtPayload;
      


        if (!decoded || !decoded.userid) {
            return res.status(401).json({ message: "Token unauthorized" });
        }
       await connectDB()
        const userp = await user.findOne({ _id: decoded.userid }).select('-password')
        if (!userp) {
            return res.status(404).json({ message: "User not found" });
        }
        req.user = userp
        next()

        console.log("Product route called");
       
    } catch (error) {
      
        res.status(500).json({ error: "Internal server error" });
    }
}


import { Request,Response } from "express";


 export const Dash=async(Req:Request,Res:Response)=>{
    try {

        return Res.status(200).json({message:"welcome to dashborad"})
        
    } catch (error) {
        console.log(error)
        
    }

}
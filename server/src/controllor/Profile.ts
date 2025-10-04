import { response } from "express";
import *as express from "express";
import { Request, Response } from "express";
import user from "../model/userSchema";

interface AuthenticatedRequest extends Request {
    user?: {
        _id: string;
    };
}
export const Profile = async (req: AuthenticatedRequest, res: Response): Promise<any> => {
    try {
        const userid = (req.user?._id)

        const userAccounts = await user.find({ _id: userid }).select('-password')
        if (!userAccounts) return res.status(404).json({ message: "Account not found" });
        return res.status(200).json({ userAccounts });
    } catch (error) {

       console.log(error)
    }
}


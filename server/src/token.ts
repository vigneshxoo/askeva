
import * as jwt from "jsonwebtoken";

const generateToken = (userId: any, res: any) => {
    const secretKey = process.env.SCERET_KEY || ""

    if (!secretKey) {
        return res.status(500).json({ message: "Jwt scretkey missing" });
    }
    const token = jwt.sign({ userid: userId }, secretKey, { expiresIn: "15d" });

    res.cookie("jwt", token, {
        httpOnly: true,
        secure: true,           
        sameSite: "none",       
        maxAge: 15 * 24 * 60 * 60 * 1000
    });

    return token;
};

export default generateToken;

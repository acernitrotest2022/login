import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protectedRoute = (req, res, next) => {
    try {
        const authHeader = req.headers[`authorization`];
        const token = authHeader && authHeader.split(" ")[1];

        if(!token){
            return res.status(401).json({message: `Khong tim thay access token`})
        }
        jwt.verify(token, process.env.JWT_SECRET, async(error, decodeUser) => {
            if(error){
                console.error(err);
                return res.status(403).json({message: `Access token het han hoac khong dung`})
            }

            const user = await User.findById(decodeUser.userId).select("-hashPassword");
            if(!user){
                return res.status(404).json({message: `Nguoi dung khong ton tai`});

            }
            req.user = user;
            next();

        })

    } catch (error) {
        console.error(`Loi JWT`, error);
        return res.status(500).json({message: `Loi he thong`})
    }
}

